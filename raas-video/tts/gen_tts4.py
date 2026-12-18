# Stimme v4 (TikTok) — wie v3, aber schneller, kürzere Pausen, kräftigere Betonung, Handy-Klang
# Basis: Piper „Thorsten-high“ mit
#   1) Aussprache-Lexikon (/home/user/raas-video/tts/lexikon.json, gilt für alle Videos)
#   2) exakten Wortzeiten aus Piper-Alignments (für Untertitel und Betonung)
#   3) Betonung: Tonhöhenakzent + etwas Länge + etwas Lautstärke auf *markierten* Wörtern
#   4) lebendigerer Satzmelodie (Tonumfang, etwas höher/heller) — alles in EINEM PSOLA-Durchgang
#   5) Auswahl je Satz aus mehreren Versuchen: Verständlichkeit (Parakeet-ASR) zuerst, dann Lebendigkeit
#   6) Klangkette (Hochpass, Entdröhnen, Präsenz, Kompressor)
# Aufruf: python3 gen_tts4.py <projektordner> [ids,kommagetrennt|all]   (ohne 2. Argument: alles neu)
# Liest <projekt>/tts/script.json ([{id, scene, text}], *Wort* = Betonung), schreibt
#   <projekt>/audio/voice.wav, <projekt>/tts/timing.json, <projekt>/web/timing.js
import json, re, sys, os, wave, difflib
import numpy as np, parselmouth
from parselmouth.praat import call
from piper_tts import PiperVoice, SynthesisConfig

R = "/home/user/raas-video"
PRJ = sys.argv[1].rstrip("/")
LEX = {k: v for k, v in json.load(open(f"{R}/tts/lexikon.json")).items() if not k.startswith("_")}
SR = 22050
E_ = lambda k, d: float(os.environ.get(k, d))
LS, NS, NW = E_("V4_LS", 0.74), E_("V4_NS", 0.75), E_("V4_NW", 0.80)   # Tempo (v3: 0.84), Intonations-/Timing-Varianz
FORMANT, MEDIAN_K, RANGE = 1.035, E_("V4_MK", 1.09), E_("V4_RANGE", 1.5)  # heller, etwas höher, +50 % Tonumfang
EMPH_ST, EMPH_SIG, EMPH_DUR, EMPH_DB = E_("V4_EST", 3.4), 0.08, 1.10, E_("V4_EDB", 2.2)   # Akzent: +3,4 Halbtöne, 10 % länger, +2,2 dB
TEMPO = E_("V4_TEMPO", 0.95)                 # zusätzliche Straffung im PSOLA-Durchgang (1 = aus)
GAP_SENT = E_("V4_GS", 0.07)                  # Pause zwischen zwei Sätzen innerhalb eines Segments (v3: 0.14)
GAP_SCENE, GAP_END, GAP_MID = E_("V4_GSC", 0.26), E_("V4_GE", 0.09), E_("V4_GM", 0.05)   # zwischen Segmenten (v3: .40/.16/.10)
PUN = set(".,:;!?…\"'()–")
VOW = set("aeiouyɑɛɪɔʊʏœøəɜɐæʌ")
NUM = {"2020": "zweitausendzwanzig", "180": "hundertachtzig", "38": "achtunddreißig", "54": "vierundfünfzig", "30": "dreißig", "90": "neunzig",
       "17": "siebzehn", "10": "zehn", "4": "vier", "3": "drei", "1": "eins", "5": "fünf", "8": "acht", "6": "sechs", "9": "neun", "2": "zwei"}

_voice = None
def voice():
    global _voice
    if _voice is None:
        _voice = PiperVoice.load(f"{R}/models/vits-piper-de_DE-thorsten-high/de_DE-thorsten-high.onnx", include_alignments=True)
    return _voice

# ---------- text → Einheiten (ein Untertitel-Wort je Einheit) ----------
def lex(w):
    if w in LEX: return f"[[ {LEX[w]} ]]"
    if "-" in w:
        parts = w.split("-")
        if any(p in LEX for p in parts):
            return " ".join(f"[[ {LEX[p]} ]]" if p in LEX else p for p in parts if p)
    return w

def units(text):
    out = []
    for tok in text.split():
        emph = "*" in tok
        cap = tok.replace("*", "")
        pre, core, post = re.match(r"^([„\"(]*)(.*?)([.,:;!?\")]*)$", cap).groups()
        say = lex(core)
        # Satzzeichen direkt nach einem Lautschrift-Block gehen in Piper verloren → in den Block hinein
        if post and say.endswith("]]"): say = say[:-2].rstrip() + post.replace('"', "").replace(")", "") + " ]]"
        else: say += post
        out.append(dict(cap=cap, say=say, emph=emph, end=bool(re.search(r"[.!?]$", cap))))
    return out

SKIP = set("ˈˌ ") | PUN
def pchars(say):  # erwartete Lautzeichen einer Einheit (ohne Betonung, Leerzeichen, Satzzeichen)
    s = ""
    for p in re.split(r"(\[\[.*?\]\])", say):
        if p.startswith("[["): s += p[2:-2]
        elif re.sub(r"[^\wäöüÄÖÜß]", "", p): s += " ".join("".join(x) for x in voice().phonemize(p.strip()))
    return "".join(c for c in s if c not in SKIP)

# ---------- Synthese mit Alignments: jeder Satz einzeln (verhindert verschluckte Satzgrenzen) ----------
def synth_raw(U):
    v = voice(); audio = []; al = []; off = 0
    cfg = SynthesisConfig(length_scale=LS, noise_scale=NS, noise_w_scale=NW)
    sents, cur = [], []
    for u in U:
        cur.append(u["say"])
        if u["end"]: sents.append(" ".join(cur)); cur = []
    if cur: sents.append(" ".join(cur))
    for si, sent in enumerate(sents):
        for ch in v.synthesize(sent, syn_config=cfg, include_alignments=True):
            if off:
                g = np.zeros(int(GAP_SENT * SR), np.float32); audio.append(g); al.append(("_", off, off + len(g))); off += len(g)
            a = ch.audio_float_array.astype(np.float32); audio.append(a); pos = off
            for x in ch.phoneme_alignments or []:
                al.append((x.phoneme, pos, pos + int(x.num_samples))); pos += int(x.num_samples)
            off += len(a)
    return np.concatenate(audio), al

def unit_spans(U, al):
    """Zeitbereich (Samples) je Einheit über Lautvergleich erwartete ↔ tatsächliche Lautfolge."""
    E, rngs = "", []
    for u in U:
        pc = pchars(u["say"]); rngs.append((len(E), len(E) + len(pc))); E += pc
    A, amap = "", []
    for k, (ph, s, e) in enumerate(al):
        if ph in ("^", "$", "_") or all(c in SKIP for c in ph): continue
        for c in ph: A += c; amap.append(k)
    m = {}
    for a, b, n in difflib.SequenceMatcher(None, E, A, autojunk=False).get_matching_blocks():
        for j in range(n): m[a + j] = b + j
    spans = []
    for (u0, u1) in rngs:
        hit = [m[i] for i in range(u0, u1) if i in m]
        spans.append((al[amap[hit[0]]][1], al[amap[hit[-1]]][2]) if hit else None)
    # Lücken auffüllen (zwischen Nachbarn)
    for i, sp in enumerate(spans):
        if sp is None:
            a = spans[i - 1][1] if i and spans[i - 1] else (al[0][1] if not i else None)
            b = next((x[0] for x in spans[i + 1:] if x), al[-1][2])
            spans[i] = (a if a is not None else b, b)
    return spans

def peak_time(al, s0, s1):  # Mitte des ersten betonten Vokals im Bereich (sonst erster Vokal)
    seg = [(ph, s, e) for ph, s, e in al if s >= s0 - 2 and e <= s1 + 2]
    idx = next((i for i, (ph, s, e) in enumerate(seg) if ph == "ˈ"), None)
    for ph, s, e in (seg[idx + 1:] if idx is not None else seg):
        if ph and ph[0] in VOW: return (s + e) / 2 / SR
    return (s0 + s1) / 2 / SR

# ---------- Prosodie in einem PSOLA-Durchgang ----------
def prosody(x, emph, rng=RANGE, est=EMPH_ST):
    k = FORMANT
    snd = parselmouth.Sound(x.astype(np.float64), SR)
    f = snd.to_pitch(0.005, 70, 350).selected_array["frequency"]; fv = f[f > 0]
    if len(fv) < 5: return x, (lambda t: t)
    med = float(np.median(fv))
    acc = lambda t: sum(est * np.exp(-0.5 * ((t - p) / EMPH_SIG) ** 2) for (_, _, p) in emph)
    snd2 = parselmouth.Sound(x.astype(np.float64), SR * k)        # Formanten ×k (Dauer ÷k)
    man = call(snd2, "To Manipulation", 0.005, 70 * k, 350 * k)
    pt = call(man, "Extract pitch tier")
    new = call("Create PitchTier", "p", snd2.xmin, snd2.xmax)
    for i in range(1, int(call(pt, "Get number of points")) + 1):
        t2 = call(pt, "Get time from index", i); fo = call(pt, "Get value at index", i) / k
        st = 12 * np.log2(fo / med) * rng + 12 * np.log2(MEDIAN_K) + acc(t2 * k)
        call(new, "Add point", t2, med * 2 ** (st / 12))
    call([man, new], "Replace pitch tier")
    # Dauer: Grundfaktor k (stellt Länge wieder her), betonte Wörter länger
    kt = k * TEMPO
    pts_ = [(snd2.xmin, kt)]
    for (t0, t1, _) in emph:
        a, b = t0 / k, t1 / k
        pts_ += [(a - .012, kt), (a + .012, kt * EMPH_DUR), (b - .012, kt * EMPH_DUR), (b + .012, kt)]
    pts_.append((snd2.xmax, kt)); pts_.sort()
    dt = call("Create DurationTier", "d", snd2.xmin, snd2.xmax)
    for t_, v_ in pts_: call(dt, "Add point", max(snd2.xmin, min(snd2.xmax, t_)), v_)
    call([man, dt], "Replace duration tier")
    out = call(call(man, "Get resynthesis (overlap-add)"), "Resample", SR, 50)
    y = out.values[0].astype(np.float32)
    # Zeitabbildung Eingang → Ausgang (Integral der Dauerkurve)
    tt = np.array([p[0] for p in pts_]); vv = np.array([p[1] for p in pts_])
    grid = np.linspace(snd2.xmin, snd2.xmax, max(2, int((snd2.xmax - snd2.xmin) * 2000)))
    cum = np.concatenate([[0], np.cumsum(np.interp(grid[:-1], tt, vv) * np.diff(grid))])
    tmap = lambda t: float(np.interp(t / k, grid, cum))
    # Lautstärke-Akzent
    if emph and EMPH_DB:
        env = np.zeros(len(y), np.float32); n = np.arange(len(y)) / SR
        for (t0, t1, _) in emph:
            a, b = tmap(t0), tmap(t1)
            env = np.maximum(env, np.clip(np.minimum((n - a + .03) / .03, (b + .03 - n) / .03), 0, 1))
        y = y * (10 ** (EMPH_DB * env / 20))
    return y, tmap

# ---------- Verständlichkeit (Parakeet) ----------
_rec = None
def asr(a):
    global _rec
    if _rec is None:
        import sherpa_onnx
        M = f"{R}/models/dl_parakeet/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8"
        _rec = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=f"{M}/encoder.int8.onnx", decoder=f"{M}/decoder.int8.onnx",
                                                             joiner=f"{M}/joiner.int8.onnx", tokens=f"{M}/tokens.txt",
                                                             model_type="nemo_transducer", num_threads=4)
    pad = np.zeros(int(.25 * SR), np.float32); st = _rec.create_stream()
    st.accept_waveform(SR, np.concatenate([pad, a.astype(np.float32), pad])); _rec.decode_stream(st)
    return st.result.text.strip()

def norm(x):
    x = x.lower().replace("nad+", "nad plus").replace("α", " alpha").replace("%", " prozent")
    for k_, w in NUM.items(): x = re.sub(rf"(?<!\d){k_}(?!\d)", w, x)
    return re.sub(r"[^a-zäöüß]", "", x)
def score(hyp, ref): return difflib.SequenceMatcher(None, norm(hyp), norm(ref)).ratio()

def pitch_sd(a):
    f = parselmouth.Sound(a.astype(np.float64), SR).to_pitch(0.01, 70, 350).selected_array["frequency"]; f = f[f > 0]
    return float(np.std(12 * np.log2(f / np.median(f)))) if len(f) > 5 else 0.0

# ---------- ein Segment ----------
def segment(seg, tries):
    U = units(seg["text"]); say = " ".join(u["say"] for u in U); cap = " ".join(u["cap"] for u in U)
    cands = []
    for j in range(tries):
        x, al = synth_raw(U)
        cands.append((score(asr(x), cap), pitch_sd(x), x, al))
    best_sc = max(c[0] for c in cands)
    sc, sd, x, al = max((c for c in cands if c[0] >= best_sc - .015), key=lambda c: c[1])
    spans = unit_spans(U, al)
    emph = [(s / SR, e / SR, peak_time(al, s, e)) for (s, e), u in zip(spans, U) if u["emph"]]
    best = None
    for rng, est in ((RANGE, EMPH_ST), (1.25, 2.2), (1.0, 1.5)):   # bei Verständlichkeitsverlust stufenweise milder nachbearbeiten
        y, tmap = prosody(x, emph, rng, est)
        idx = np.where(np.abs(y) > 0.01)[0]
        a0 = max(0, idx[0] - int(.05 * SR)); a1 = min(len(y), idx[-1] + int(.06 * SR)); y = y[a0:a1]
        h = asr(y); fsc = score(h, cap)
        if best is None or fsc > best[0] + .02: best = (fsc, y, tmap, a0, h, rng)
        if fsc >= sc - .03: break
    fsc, y, tmap, a0, h, rng = best
    off = a0 / SR; dur = len(y) / SR
    words = [[u["cap"], round(max(0.0, tmap(s / SR) - off), 3), round(min(dur, tmap(e / SR) - off), 3)] for (s, e), u in zip(spans, U)]
    return y, dict(say=say, score=round(fsc, 3), raw_score=round(sc, 3), sd_raw=round(sd, 2), sd=round(pitch_sd(y), 2), asr=h, words=words,
                   emph=[u["cap"] for u in U if u["emph"]], tries=tries, range=rng)

# ---------- Klangkette ----------
def chain(a):
    """Handy-tauglich: Rumpeln weg, Mitten entdröhnen, Präsenz für kleine Lautsprecher, S-Laute zähmen, dichter komprimieren."""
    try:
        from pedalboard import Pedalboard, HighpassFilter, PeakFilter, HighShelfFilter, LowShelfFilter, Compressor, Gain, Limiter
    except ImportError:
        return a
    x = a.astype(np.float32)
    board = Pedalboard([HighpassFilter(95), LowShelfFilter(160, -1.5, 0.7), PeakFilter(280, -2.5, 1.0), PeakFilter(2900, 3.0, 0.8),
                        PeakFilter(6300, -2.0, 2.5), HighShelfFilter(9000, 1.0, 0.7),
                        Compressor(threshold_db=-23, ratio=3.2, attack_ms=3, release_ms=70), Gain(3.0), Limiter(threshold_db=-1.5, release_ms=60)])
    y = board(x[None, :], SR)[0]
    # weicher De-Esser: 5–9-kHz-Band nur dort absenken, wo es dominiert
    try:
        from scipy.signal import butter, sosfiltfilt
        sos = butter(4, [5000, 9500], btype="band", fs=SR, output="sos"); hi = sosfiltfilt(sos, y)
        n = int(.01 * SR); k = np.ones(n) / n
        eh = np.sqrt(np.convolve(hi ** 2, k, "same")) + 1e-6; ea = np.sqrt(np.convolve(y ** 2, k, "same")) + 1e-6
        red = np.clip((eh / ea - 0.45) / 0.35, 0, 1) * 0.45        # bis −5 dB auf dem Zischband
        y = y - hi * red
    except ImportError:
        pass
    return y.astype(np.float32)

if __name__ == "__main__":
    script = json.load(open(f"{PRJ}/tts/script.json"))
    HARD = json.load(open(f"{PRJ}/tts/hard.json")) if os.path.exists(f"{PRJ}/tts/hard.json") else {}
    CD = f"{PRJ}/tts/cache4"; os.makedirs(CD, exist_ok=True)
    REDO = None if len(sys.argv) < 3 else (None if sys.argv[2] == "all" else set(sys.argv[2].split(",")))
    out = []; t = 0.12; prev = None; audio = [np.zeros(int(t * SR), np.float32)]
    for i, s in enumerate(script):
        if i:
            if s["scene"] != prev: gap = GAP_SCENE
            else: gap = GAP_END if script[i - 1]["text"].rstrip().endswith((".", "!", "?", ":")) else GAP_MID
            gap += float(script[i - 1].get("hold", 0))   # optionale Haltezeit nach einem Satz (z. B. damit eine Merke-Karte lesbar bleibt)
            audio.append(np.zeros(int(gap * SR), np.float32)); t += gap
        prev = s["scene"]
        cf = f"{CD}/{s['id']}.npy"
        if os.path.exists(cf) and len(sys.argv) >= 3 and (REDO is None or s["id"] not in REDO):
            y = np.load(cf); meta = json.load(open(cf[:-4] + ".json"))
        else:
            y, meta = segment(s, HARD.get(s["id"], 5)); np.save(cf, y); json.dump(meta, open(cf[:-4] + ".json", "w"), ensure_ascii=False)
        d = len(y) / SR
        out.append(dict(id=s["id"], scene=s["scene"], cap=s["text"].replace("*", ""), say=meta["say"], score=meta["score"], asr=meta["asr"],
                        emph=meta["emph"], start=round(t, 3), end=round(t + d, 3), words=[[w, round(t + a, 3), round(t + b, 3)] for w, a, b in meta["words"]]))
        audio.append(y.astype(np.float32)); t += d
        print(f'{s["id"]} {d:5.2f}s @{out[-1]["start"]:6.2f}  asr={meta["score"]:.3f} (roh {meta["raw_score"]:.3f})  sd {meta["sd_raw"]:.2f}→{meta["sd"]:.2f}  | {meta["asr"]}', flush=True)
    audio.append(np.zeros(int(2.6 * SR), np.float32)); t += 2.6
    full = chain(np.concatenate(audio))
    pk = float(np.max(np.abs(full))); full = full * (0.89 / pk) if pk > 0.89 else full
    os.makedirs(f"{PRJ}/audio", exist_ok=True)
    with wave.open(f"{PRJ}/audio/voice.wav", "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(full, -1, 1) * 32767).astype(np.int16).tobytes())
    T = dict(total=round(t, 3), segments=out)
    json.dump(T, open(f"{PRJ}/tts/timing.json", "w"), ensure_ascii=False, indent=1)
    if os.path.isdir(f"{PRJ}/web"): open(f"{PRJ}/web/timing.js", "w").write("window.TIMING=" + json.dumps(T, ensure_ascii=False) + ";\n")
    print("TOTAL", round(t, 2), "| min asr", min(o["score"] for o in out))
