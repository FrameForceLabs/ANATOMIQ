# Sprecher — rechnet alle Zeilen gemeinsam in einem Durchgang mit VoxCPM2 (Apache-2.0).
# Läuft ohne Server. Modell, Seeds und Regler sind dieselben wie in VoiceStudio (generation_kwargs aus dessen main.py).
#
#   <python> sprecher.py --engine <voicestudio_teile>/voxcpm2_subprocess --modell <voxcpm2> --ref kanalstimme.wav --ref-json kanalstimme.json
#
# Warum das schneller ist, ohne den Klang zu verändern:
#   1. Die Stimmvorlage wird nur einmal eingelesen (früher bei jeder Zeile, 5–8 s) und als kanalstimme_vorlage.bin aufgehoben.
#   2. Die Zeilen laufen als Stapel durch das Modell. Die Gewichte (4,6 GB) wandern je Schritt nur einmal durch den Speicher statt je Zeile.
#   3. Der Zwischenspeicher wird nur so weit gelesen, wie er gefüllt ist (früher immer 8192 Plätze).
# Die Schritte folgen VoxCPM2Model._inference (voxcpm 2.0.3); nur Stapel und Positionen je Zeile sind neu. Jede Zeile hat ihren eigenen
# Zufallsstrom aus ihrem Seed, unabhängig davon, was sonst im Stapel liegt.
# Aufträge: je Zeile JSON {"id", "text", "seed", "out"} auf stdin. Antworten: je Zeile JSON {"id", "s"} auf stdout, sobald sie fertig ist.
# Leere Eingabe (Ende von stdin) beendet das Programm nach der letzten Zeile.
import argparse, contextlib, hashlib, json, os, queue, sys, threading, time
ap = argparse.ArgumentParser()
ap.add_argument("--engine", required=True); ap.add_argument("--ref", required=True); ap.add_argument("--ref-json", required=True)
ap.add_argument("--modell", default=os.environ.get("VOXCPM_DIR", "")); ap.add_argument("--prompt", default="")
ap.add_argument("--nur-vorlage", action="store_true", help="nur kanalstimme_vorlage.bin bauen")
A = ap.parse_args()
AUS = os.fdopen(os.dup(1), "w"); os.dup2(2, 1)             # Bibliotheken drucken auf stdout: umleiten, stdout gehört den Antworten
def sag(o): AUS.write(json.dumps(o, ensure_ascii=False) + "\n"); AUS.flush()
import numpy as np, torch
import torch.nn.functional as F
sys.path.insert(0, A.engine)
import main as VS
from voxcpm import VoxCPM
from voxcpm.modules.minicpm4.model import rotate_half
R = json.load(open(A.ref_json)); GUIDE = float(R.get("guidance", 2.5))
PLAETZE, STAPEL = 1024, 24                                 # Vorlage + Text + Sprache einer Zeile; so viele Zeilen höchstens gleichzeitig

def vorlage(t):
    """Eingelesene Stimmvorlage: aus der Datei, wenn sie zu Stimme und Modell passt, sonst neu rechnen und aufheben."""
    key = hashlib.sha1(open(A.ref, "rb").read() + R["text"].encode() + VS._DEFAULT_CHECKPOINT_REVISION.encode()).hexdigest()
    p = A.prompt or os.path.join(os.path.dirname(os.path.abspath(A.ref)), "kanalstimme_vorlage.bin")
    with contextlib.suppress(Exception):
        d = torch.load(p, weights_only=True)
        if d["key"] == key: return d["prompt"]
    kw = VS.generation_kwargs("x", ref_audio=A.ref, ref_text=R["text"])       # leerer Text = „nur Referenz“ (siehe kanalstimme.json, modus)
    c = t.build_prompt_cache(**{k: kw[k] for k in ("prompt_text", "prompt_wav_path", "reference_wav_path")})
    if c["mode"] != "reference": raise SystemExit(f"Der Sprecher kann nur den Modus „reference“, nicht {c['mode']}")
    c = {k: (v.contiguous().clone() if torch.is_tensor(v) else v) for k, v in c.items()}
    with contextlib.suppress(OSError): torch.save({"key": key, "prompt": c}, p)
    return c

class Speicher:
    """Zwischenspeicher eines Sprachmodells für viele Zeilen mit eigener Länge je Zeile."""
    def __init__(s, lm, dtype):
        c = lm.config; s.lm, s.kopf = lm, c.kv_channels or c.hidden_size // c.num_attention_heads
        s.kv = torch.zeros(c.num_hidden_layers, 2, STAPEL, c.num_key_value_heads, PLAETZE, s.kopf, dtype=dtype)
    def umziehen(s, von, nach, n): s.kv[:, :, nach, :, :n] = s.kv[:, :, von, :, :n]
    def rechnen(s, x, pos, ab=0):
        """Wie MiniCPMModel.forward_step, aber für B Zeilen × T Stücke an eigenen Positionen: x (B, T, Breite), pos (B) = Platz des ersten Stücks.
        Schreibt in die Zeilen ab … ab+B. Was hinter der Position einer Zeile steht, ist ausgeblendet und wird später überschrieben."""
        lm, (B, T, _) = s.lm, x.shape; P = pos[:, None] + torch.arange(T)[None]; L = int(P.max()) + 1; z = torch.arange(ab, ab + B)[:, None]
        maske = (torch.arange(L)[None, None] <= P[:, :, None])[:, None]
        if lm.rope_emb is not None: cos, sin = (e.view(B, 1, T, -1) for e in lm.rope_emb(P))
        def drehen(q): return (q.float() * cos + rotate_half(q).float() * sin).to(q.dtype)
        for i, l in enumerate(lm.layers):
            a = l.self_attn; h = l.input_layernorm(x)
            q = a.q_proj(h).view(B, T, a.num_heads, s.kopf).transpose(1, 2)
            k, v = (p(h).view(B, T, a.num_key_value_heads, s.kopf).transpose(1, 2) for p in (a.k_proj, a.v_proj))
            if lm.rope_emb is not None: q, k = drehen(q), drehen(k)
            K, V = s.kv[i, 0], s.kv[i, 1]; K[z, :, P] = k.transpose(1, 2); V[z, :, P] = v.transpose(1, 2)
            h = F.scaled_dot_product_attention(q, K[ab:ab + B, :, :L], V[ab:ab + B, :, :L], attn_mask=maske, enable_gqa=True)
            x = x + a.o_proj(h.transpose(1, 2).reshape(B, T, -1)); x = x + l.mlp(l.post_attention_layernorm(x))
        return lm.norm(x)
    def schritt(s, x, pos): return s.rechnen(x[:, None], pos)[:, 0]

class Stapel:
    def __init__(s, m):
        s.t = t = m.tts_model; s.m = m
        if t.config.lm_config.use_mup: raise SystemExit("use_mup wird nicht unterstützt")
        s.prompt = vorlage(t); s.d = t._dtype(); s.base, s.res = Speicher(t.base_lm, s.d), Speicher(t.residual_lm, s.d)
        for lm in (t.base_lm, t.residual_lm): lm.kv_cache = None                 # die eingebauten Speicher (8192 Plätze) braucht niemand
        s.z = []; s.lm = s.rh = s.cond = None
        # Die Stimmvorlage steht bei jeder Zeile am Anfang: einmal rechnen, danach nur noch kopieren
        tok, feat, tm, fm = t._make_ref_prefix(s.prompt["ref_audio_feat"], torch.device("cpu")); s.nv = n = len(tok); null = torch.zeros(1, dtype=torch.long)
        fe = t.enc_to_lm_proj(t.feat_encoder(feat[None].to(s.d))); tm, fm = tm[None, :, None], fm[None, :, None]
        h = s.base.rechnen(tm * t.base_lm.embed_tokens(tok[None]) + fm * fe, null); h = t.fsq_layer(h) * fm + h * tm
        s.res.rechnen(t.fusion_concat_proj(torch.cat((h, fm * fe), -1)), null)
        s.v = [sp.kv[:, :, 0, :, :n].clone() for sp in (s.base, s.res)]
    def aufnehmen(s, neue):
        """Neue Zeilen: Vorlage einkopieren, Texte gemeinsam einlesen (rechts aufgefüllt; das Auffüllen sieht keine Zeile)."""
        t = s.t; X = []; ab, B = len(s.z), len(neue)
        for a in neue:
            kw = VS.generation_kwargs(a["text"], ref_audio=A.ref, ref_text=R["text"], guidance_scale=GUIDE)
            tok = torch.LongTensor(t.text_tokenizer(" ".join(kw["text"].split()))); n = len(tok); X.append(torch.cat([tok, torch.tensor([t.audio_start_token])]))
            a.update(n=0, t0=time.time(), g=torch.Generator().manual_seed(int(a["seed"])), max=min(n * 6 + 10, kw["max_len"]), cfg=kw["cfg_value"],
                     schritte=kw["inference_timesteps"], feats=[], pos=s.nv + n + 1)
            if a["pos"] + a["max"] > PLAETZE: raise SystemExit(f"Zeile {a['id']} ist zu lang")
        for sp, v in zip((s.base, s.res), s.v): sp.kv[:, :, ab:ab + B, :, :s.nv] = v[:, :, None]
        text = torch.nn.utils.rnn.pad_sequence(X, batch_first=True); pos = torch.full((B,), s.nv); e = t.base_lm.embed_tokens(text)
        h = s.base.rechnen(e, pos, ab); r = s.res.rechnen(t.fusion_concat_proj(torch.cat((h, torch.zeros_like(h)), -1)), pos, ab)
        ix = torch.arange(B), torch.tensor([len(x) for x in X]) - 1; s.z += neue
        for k, v in (("lm", h[ix]), ("rh", r[ix]), ("cond", torch.zeros(B, t.patch_size, t.audio_vae.latent_dim, dtype=s.d))):
            alt = getattr(s, k); setattr(s, k, v if alt is None else torch.cat([alt, v]))
    def schritt(s):
        """Ein Tonstück (0,16 s) für jede Zeile. Gibt die fertigen Zeilen zurück."""
        t, z = s.t, s.z; fd = t.feat_decoder; mu = torch.cat((t.lm_to_dit_proj(s.lm), t.res_to_dit_proj(s.rh)), -1)
        x = torch.cat([torch.randn((1, fd.in_channels, t.patch_size), dtype=mu.dtype, generator=a["g"]) for a in z])
        ts = torch.linspace(1, 0, z[0]["schritte"] + 1, dtype=mu.dtype); ts = ts + (torch.cos(torch.pi / 2 * ts) - 1 + ts)
        feat = fd.solve_euler(x=x, t_span=ts, mu=mu, cond=s.cond.transpose(1, 2).contiguous(), cfg_value=z[0]["cfg"]).transpose(1, 2)
        ce = t.enc_to_lm_proj(t.feat_encoder(feat.unsqueeze(1)))[:, 0]
        stop = t.stop_head(t.stop_actn(t.stop_proj(s.lm))).argmax(-1).tolist(); fertig = []
        for i, a in enumerate(z):
            a["feats"].append(feat[i].clone())
            if (a["n"] > 2 and stop[i] == 1) or a["n"] + 1 >= a["max"]: fertig.append(i)
            a["n"] += 1
        weg = [z[i] for i in fertig]; ordnung = list(range(len(z)))
        for i in reversed(fertig):                         # Lücke mit der letzten Zeile füllen
            j = len(z) - 1
            if i != j: s.base.umziehen(j, i, z[j]["pos"]); s.res.umziehen(j, i, z[j]["pos"]); z[i] = z[j]; ordnung[i] = ordnung[j]
            z.pop(); ordnung.pop()
        o = torch.tensor(ordnung, dtype=torch.long); s.cond, ce = feat[o], ce[o]
        if z:
            pos = torch.tensor([a["pos"] for a in z]); s.lm = t.fsq_layer(s.base.schritt(ce, pos))
            s.rh = s.res.schritt(t.fusion_concat_proj(torch.cat((s.lm, ce), -1)), pos)
            for a in z: a["pos"] += 1
        else: s.lm = s.rh = s.cond = None
        return weg
    def ton(s, a):
        t = s.t; lat = torch.cat(a["feats"]).T[None].to(torch.float32)          # (1, Kanäle, Zeit)
        return VS._at_engine_rate(t.audio_vae.decode(lat).reshape(-1).cpu().numpy(), VS._sample_rate(s.m)).astype(np.float32)

@torch.inference_mode()
def lauf():
    t0 = time.time(); pfad = A.modell or VS._with_retries(lambda: VS._checkpoint_path(VS._DEFAULT_CHECKPOINT))
    with VS._checkpoint_precision(pfad, "cpu"): m = VoxCPM.from_pretrained(pfad, load_denoiser=False, optimize=False, device="cpu")
    if A.nur_vorlage: vorlage(m.tts_model); return
    S = Stapel(m); sag({"bereit": round(time.time() - t0, 1), "kerne": torch.get_num_threads()})
    Q = queue.Queue()
    def lesen():
        for z in sys.stdin:
            if z.strip(): Q.put(json.loads(z))
        Q.put(None)
    threading.Thread(target=lesen, daemon=True).start()
    offen = True
    while offen or S.z:
        neue = []
        while offen and len(S.z) + len(neue) < STAPEL:
            try: a = Q.get(timeout=None if not S.z and not neue else (.15 if neue and not S.z else 0.0001))
            except queue.Empty: break
            if a is None: offen = False
            else: neue.append(a)
        if neue: S.aufnehmen(neue)
        if S.z:
            for a in S.schritt():
                y = S.ton(a); np.save(a["out"], y); sag({"id": a["id"], "s": round(time.time() - a["t0"], 1)})
if __name__ == "__main__": lauf()
