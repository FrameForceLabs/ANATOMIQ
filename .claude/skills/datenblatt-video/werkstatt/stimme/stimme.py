# Stimme — spricht einen fertigen Sprechertext mit der Kanalstimme (VoxCPM2, Apache-2.0, mit den Bausteinen von VoiceStudio).
#
#   python stimme.py --text sprechertext.json --out <projektordner>
#                    [--ref kanalstimme.wav --ref-json kanalstimme.json] [--asr <parakeet-ordner>] [--only h1,a2]
#
# sprechertext.json = data des DB-Dokuments sprechertexte/<thema> (Felder zeilen, aussprache).
# Ablauf: Text vorbereiten (Lexikon) → sprecher.py rechnet alle Zeilen gemeinsam mit der Referenz der Kanalstimme (Klonen,
# gleiche Stimme in jeder Folge) → Klangschritte wie im VoiceStudio-Server → Ränder kürzen → Parakeet-Spracherkennung → bei schlechter
# Verständlichkeit neuer Versuch mit anderem Seed → bester Versuch. Danach: Tempo angleichen, Wortzeiten (für Untertitel und
# Bild-Takt), Klangkette, Zusammensetzen.
# Hat der Text ein Feld „musik“, liegen alle Zeilen auf dem Taktraster dieses Songs (takt.py).
# Schreibt <out>/tts/script.json, <out>/tts/cache/<id>.wav|.json, <out>/audio/voice.wav (48 kHz mono),
# <out>/tts/timing.json, <out>/web/timing.js (falls <out>/web existiert) und <out>/tts/stimme_bericht.json.
import argparse, difflib, json, os, re, subprocess, sys, time
import numpy as np, soundfile as sf
from scipy.signal import resample_poly

HERE = os.path.dirname(os.path.abspath(__file__))
ap = argparse.ArgumentParser()
ap.add_argument("--text", required=True)
ap.add_argument("--out", required=True)
ap.add_argument("--teile", default=os.environ.get("VOICESTUDIO_TEILE", ""), help="Ordner mit den Dateien aus VoiceStudio")
ap.add_argument("--ref", default=f"{HERE}/kanalstimme.wav")
ap.add_argument("--ref-json", default=f"{HERE}/kanalstimme.json")
ap.add_argument("--asr", default=os.environ.get("PARAKEET_DIR", "/opt/werkstatt/parakeet"))
ap.add_argument("--only", default="")
ap.add_argument("--tries", type=int, default=3)
ap.add_argument("--ziel-wpm", type=float, default=None)
A = ap.parse_args()

SR = 48000
DOC = json.load(open(A.text))
ZEILEN = DOC["zeilen"]
REF = json.load(open(A.ref_json))
GUIDE = float(REF.get("guidance", 2.5))
ZIEL_WPM = A.ziel_wpm or float(REF.get("ziel_wpm", 150))
EN = DOC.get("sprache") == "en"                       # englische Folge: kein deutsches Lexikon, kein „Ts“ für Z, englische Zahlwörter
KETTE = REF.get("klangkette", "handy")
HINTS = [h.get("wort", "") for h in DOC.get("aussprache", []) if h.get("wort")]
import hashlib
VOICE_ID = hashlib.sha1(open(A.ref, "rb").read() + json.dumps([REF.get("text"), GUIDE] + ([True] if REF.get("z_als_ts") else []), ensure_ascii=False).encode()).hexdigest()[:12]
LEX = {"NAION": "nay-on", "T-REx": "T-Rex", "e.g.": "for example", "NAD+": "N-A-D plus", "NMN": "N-M-N", "GGT": "G-G-T", "ApoB": "Apo B", "Lp(a)": "L-P little A", "17α": "seventeen alpha", "PGC-1α": "P-G-C one alpha", "CD38": "C-D thirty-eight", "4PY": "four-P-Y", "NAMPT": "Nampt", "ONTARGET": "On Target", "Aliskiren": "Aliss-kai-ren", "aliskiren": "aliss-kai-ren", "bradykinin": "brady-kye-nin", "Bradykinin": "Brady-kye-nin"} if EN else {k: v for k, v in json.load(open(f"{HERE}/lexikon_tts.json")).items() if not k.startswith("_")}
OUT = A.out.rstrip("/")
CD = f"{OUT}/tts/cache"
os.makedirs(CD, exist_ok=True); os.makedirs(f"{OUT}/audio", exist_ok=True)
ONLY = set(x for x in A.only.split(",") if x)

# ---------- Text ----------
def cap_words(text):
    return [w.replace("*", "") for w in text.split()]

def tts_text(text):
    """Sprechfassung: Betonungs-Sternchen weg, Lexikon (ganze Wörter, auch in Bindestrich-Wörtern).
    Mit "z_als_ts" in kanalstimme.json wird ein Z am Wortanfang als "Ts" geschrieben: Eine Kanalstimme mit englischer
    Vorlage spricht das deutsche Z sonst oft wie S ("Sucker" statt "Zucker"); als "Tsucker" kommt es richtig."""
    t = text.replace("*", "")
    for k in sorted(LEX, key=len, reverse=True):
        t = re.sub(rf"(?<![\wÄÖÜäöüß]){re.escape(k)}(?![\wÄÖÜäöüß])", LEX[k], t)
    if REF.get("z_als_ts") and not EN:
        t = re.sub(r"(?<![\wÄÖÜäöüß])Z(?=[a-zäöüß])", "Ts", t)
        t = re.sub(r"(?<![\wÄÖÜäöüß])z(?=[a-zäöüß])", "ts", t)
    return re.sub(r"\s+", " ", t).strip()

ZAHL = {0: "null", 1: "eins", 2: "zwei", 3: "drei", 4: "vier", 5: "fünf", 6: "sechs", 7: "sieben", 8: "acht", 9: "neun", 10: "zehn",
        11: "elf", 12: "zwölf", 16: "sechzehn", 17: "siebzehn", 20: "zwanzig", 30: "dreißig", 40: "vierzig", 50: "fünfzig",
        60: "sechzig", 70: "siebzig", 80: "achtzig", 90: "neunzig"}
def zahl(n):
    if n in ZAHL: return ZAHL[n]
    if n < 20: return ZAHL[n - 10].rstrip("s") + "zehn"
    if n < 100:
        e, z = n % 10, n - n % 10
        return ("ein" if e == 1 else ZAHL[e]) + "und" + ZAHL[z]
    if n < 1000:
        h, r = divmod(n, 100)
        return ("ein" if h == 1 else ZAHL[h]) + "hundert" + (zahl(r) if r else "")
    if n < 10000:
        t, r = divmod(n, 1000)
        return ("ein" if t == 1 else ZAHL[t]) + "tausend" + (zahl(r) if r else "")
    return str(n)

def norm(x):
    x = x.lower().replace("%", " prozent").replace("+", " plus")
    x = re.sub(r"\d+", lambda m: zahl(int(m.group())), x)
    return re.sub(r"[^a-zäöüß]", "", x)

if EN:
    sys.path.insert(0, os.path.dirname(HERE)); from regeln import norm_en as norm

# ---------- Spracherkennung (Parakeet, sherpa-onnx) ----------
_rec = None
def recognizer():
    global _rec
    if _rec is None:
        import sherpa_onnx
        M = A.asr
        _rec = sherpa_onnx.OfflineRecognizer.from_transducer(
            encoder=f"{M}/encoder.int8.onnx", decoder=f"{M}/decoder.int8.onnx", joiner=f"{M}/joiner.int8.onnx",
            tokens=f"{M}/tokens.txt", model_type="nemo_transducer", num_threads=2)
    return _rec

PAD = 0.25
def asr(y):
    """Text und Zeichen-Zeitpunkte (Sekunden relativ zu y)."""
    a16 = resample_poly(y, 16000, SR).astype(np.float32)
    pad = np.zeros(int(PAD * 16000), np.float32)
    st = recognizer().create_stream(); st.accept_waveform(16000, np.concatenate([pad, a16, pad])); recognizer().decode_stream(st)
    r = st.result
    toks, ts = list(r.tokens), [t - PAD for t in r.timestamps]
    chars = []  # (normierter Buchstabe, Zeit)
    for i, tok in enumerate(toks):
        t0 = ts[i]; t1 = ts[i + 1] if i + 1 < len(ts) else min(len(y) / SR, t0 + 0.3)
        n = norm(tok)
        for j, c in enumerate(n):
            chars.append((c, t0 + (t1 - t0) * j / max(1, len(n))))
    return r.text.strip(), chars

def laut(x):
    """Gleich klingende Schreibweisen angleichen (Creatin = Kreatin), sonst gilt richtig Gesprochenes als Fehler."""
    return re.sub(r"c(?!h)", "k", norm(x)).replace("kk", "k").replace("ph", "f").replace("th", "t")

def score(hyp, cap):
    return difflib.SequenceMatcher(None, laut(hyp), laut(cap), autojunk=False).ratio()

def word_times(words, chars, dur):
    """Start/Ende je Untertitel-Wort: Abgleich Soll-Buchstaben ↔ erkannte Buchstaben, Lücken interpoliert."""
    E, rng = "", []
    for w in words:
        n = norm(w); rng.append((len(E), len(E) + len(n))); E += n
    H = "".join(c for c, _ in chars)
    m = {}
    for a, b, n in difflib.SequenceMatcher(None, E, H, autojunk=False).get_matching_blocks():
        for j in range(n): m[a + j] = b + j
    out = []
    for (u0, u1) in rng:
        hit = [m[i] for i in range(u0, u1) if i in m]
        if hit and len(hit) >= max(1, (u1 - u0) // 3):
            s = chars[hit[0]][1]; e = chars[hit[-1]][1] + 0.07
            out.append([s, e])
        else:
            out.append(None)
    # Lücken: anteilig nach Buchstaben zwischen den Nachbarn verteilen
    i = 0
    while i < len(out):
        if out[i] is not None: i += 1; continue
        j = i
        while j < len(out) and out[j] is None: j += 1
        a = out[i - 1][1] if i > 0 else 0.03
        b = out[j][0] if j < len(out) else dur - 0.03
        L = [max(1, rng[k][1] - rng[k][0]) for k in range(i, j)]; tot = sum(L); t = a
        for k, l in zip(range(i, j), L):
            d = (b - a) * l / tot; out[k] = [t, t + d]; t += d
        i = j
    # glätten: monoton, Mindestdauer, kein Überlappen
    prev = 0.0
    for k, w in enumerate(out):
        s = max(prev, min(w[0], dur)); e = max(s + 0.06, min(w[1], dur))
        if k + 1 < len(out) and out[k + 1] and e > out[k + 1][0] > s + 0.06: e = out[k + 1][0]
        out[k] = [round(s, 3), round(e, 3)]; prev = s + 0.04
    return out

# ---------- Synthese ----------
sys.path.insert(0, A.teile)
import torch; torch.set_num_threads(1)                    # die Kerne gehören dem Sprecher
import audio_dsp                                    # audio_dsp.py aus VoiceStudio
def klang(y):
    """Dieselben Schritte wie VoiceStudio nach dem Rechnen (Voreinstellung „broadcast“; VoxCPM2 braucht dort kein Mastering)."""
    t = torch.from_numpy(np.nan_to_num(y)).reshape(1, -1)
    t = audio_dsp.trim_speech_padding(audio_dsp.trim_trailing_silence(t, SR), SR)
    kette = audio_dsp.get_effect_chain("broadcast")
    if kette: t = audio_dsp.apply_effects_chain(t, sample_rate=SR, chain=kette)
    return audio_dsp.normalize_audio(t, target_dBFS=-2.0).reshape(-1).numpy().astype(np.float32)

class Sprecher:
    """sprecher.py im Hintergrund: Aufträge rein, fertige Aufnahmen in beliebiger Reihenfolge raus."""
    def __init__(self):
        self.p = subprocess.Popen([sys.executable, f"{HERE}/sprecher.py", "--engine", f"{A.teile}/voxcpm2_subprocess", "--ref", A.ref, "--ref-json", A.ref_json], stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=open(f"{CD}/_sprecher.log", "w"), text=True)
        print("Sprecher", self.antwort(), flush=True)
    def antwort(self):
        z = self.p.stdout.readline()
        r = json.loads(z) if z else {"fehler": "Sprecher beendet"}
        if "fehler" in r:
            self.p.kill(); raise RuntimeError(f"{r['fehler']}\n" + open(f"{CD}/_sprecher.log", errors="replace").read()[-1500:])
        return r
    def auftrag(self, i, text, seed):
        self.p.stdin.write(json.dumps({"id": i, "text": text, "seed": seed, "out": f"{CD}/_{i}.npy"}, ensure_ascii=False) + "\n"); self.p.stdin.flush()
    def ende(self):
        self.p.stdin.close(); self.p.wait(30)

def trim(y, thr=0.012, keep=0.04):
    idx = np.where(np.abs(y) > thr)[0]
    if not len(idx): return y
    a = max(0, idx[0] - int(keep * SR)); b = min(len(y), idx[-1] + int((keep + 0.03) * SR))
    y = y[a:b].copy(); f = int(0.008 * SR)
    y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f)
    return y

def hint_ok(hyp, cap):
    """Schwierige Wörter (Aussprache-Hinweise von Skript), die in der Zeile vorkommen, müssen erkannt werden."""
    H = laut(hyp); bad = []
    for w in HINTS:
        n = laut(w)
        if n and n in laut(cap):
            m = difflib.SequenceMatcher(None, n, H, autojunk=False).find_longest_match(0, len(n), 0, len(H))
            if m.size < max(3, int(len(n) * 0.8)): bad.append(w)
    return bad

def sprechen(zeilen, tries):
    """Alle Zeilen sprechen lassen, jede prüfen. Undeutliche bekommen neue Versuche (zwei auf einmal, das kostet im Stapel kaum mehr); der beste zählt."""
    if not zeilen: return
    seed = lambda z, k: 1000 + 37 * k + sum(map(ord, z["id"]))
    Z = {z["id"]: z for z in zeilen}; best, log, los = {}, {i: [] for i in Z}, {i: 1 for i in Z}
    S = Sprecher()
    for z in zeilen: S.auftrag(f"{z['id']}.0", tts_text(z["text"]), seed(z, 0))
    offen = len(Z)
    while offen:
        r = S.antwort(); i, k = r["id"].rsplit(".", 1); z, k = Z[i], int(k)
        cap = " ".join(cap_words(z["text"])); say = tts_text(z["text"])
        y = trim(klang(np.load(f"{CD}/_{r['id']}.npy"))); os.unlink(f"{CD}/_{r['id']}.npy")
        hyp, chars = asr(y); sc = score(hyp, cap); bad = hint_ok(hyp, cap)
        eff = sc - 0.05 * len(bad)            # undeutliches Fachwort zählt wie ein Fehler
        log[i].append(dict(seed=seed(z, k), score=round(sc, 3), unklar=bad, dauer=round(len(y) / SR, 2), asr=hyp))
        print(f"  {i} Versuch {k + 1}: asr {sc:.3f} {('unklar: ' + ','.join(bad)) if bad else ''} {len(y) / SR:.2f}s  | {hyp}", flush=True)
        if i not in best or eff > best[i][0]: best[i] = (eff, y, hyp, sc, chars)
        if len(log[i]) < los[i]: continue                  # der zweite Versuch des Paares rechnet noch
        _, y, hyp, sc, chars = best[i]
        if best[i][0] >= 0.95 and not hint_ok(hyp, cap) or los[i] >= tries:
            offen -= 1
            ablegen(i, y, dict(id=i, say=say, cap=cap, score=round(sc, 3), asr=hyp, versuche=log[i], stimme=VOICE_ID, zeichen=chars,
                               emph=[w.replace("*", "") for w in z["text"].split() if "*" in w]))
        else:
            for n in range(los[i], min(tries, los[i] + 2)): S.auftrag(f"{i}.{n}", say, seed(z, n))
            los[i] = min(tries, los[i] + 2)
    S.ende()

def ablegen(i, y, meta):
    sf.write(f"{CD}/{i}.wav", y, SR, subtype="FLOAT")
    with open(f"{CD}/{i}.json", "w") as f: json.dump(meta, f, ensure_ascii=False, indent=1)

def vorhanden(z):
    try: m = json.load(open(f"{CD}/{z['id']}.json"))
    except (OSError, ValueError): return False
    return os.path.exists(f"{CD}/{z['id']}.wav") and m.get("cap") == " ".join(cap_words(z["text"])) and m.get("stimme") == VOICE_ID

def atempo(y, f):
    if abs(f - 1) < 0.01: return y
    p = f"{CD}/_t"
    sf.write(p + "_in.wav", y, SR, subtype="PCM_16")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", p + "_in.wav", "-af", f"atempo={f:.4f}", p + "_out.wav"], check=True)
    z, _ = sf.read(p + "_out.wav", dtype="float32")
    return z

def chain(a):
    """Klangkette. "handy" (Standard, wie Stimme v4): Rumpeln weg, Mitten entdröhnen, Präsenz, sanft komprimieren.
    "neutral" (kanalstimme.json "klangkette"): Klang der Vorlage unverändert lassen, nur Rumpeln unter 60 Hz und Spitzen begrenzen."""
    try:
        from pedalboard import Pedalboard, HighpassFilter, PeakFilter, HighShelfFilter, LowShelfFilter, Compressor, Gain, Limiter
    except ImportError:
        return a
    if KETTE == "neutral":
        board = Pedalboard([HighpassFilter(60), Limiter(threshold_db=-1.0, release_ms=80)])
        return board(a.astype(np.float32)[None, :], SR)[0].astype(np.float32)
    board = Pedalboard([HighpassFilter(90), LowShelfFilter(160, -1.0, 0.7), PeakFilter(300, -2.0, 1.0), PeakFilter(3000, 2.5, 0.8),
                        PeakFilter(6500, -1.5, 2.5), Compressor(threshold_db=-22, ratio=2.8, attack_ms=4, release_ms=80),
                        Gain(2.5), Limiter(threshold_db=-1.5, release_ms=60)])
    return board(a.astype(np.float32)[None, :], SR)[0].astype(np.float32)

if __name__ == "__main__":
    t_start = time.time()
    json.dump([{"id": z["id"], "scene": z["scene"], "text": z["text"], **({"hold": z["hold"]} if z.get("hold") else {})} for z in ZEILEN],
              open(f"{OUT}/tts/script.json", "w"), ensure_ascii=False, indent=1)
    sprechen([z for z in ZEILEN if z["id"] in ONLY or not vorhanden(z)], A.tries)
    takes = {}
    for z in ZEILEN:
        with open(f"{CD}/{z['id']}.json") as f: takes[z["id"]] = (sf.read(f"{CD}/{z['id']}.wav", dtype="float32")[0], json.load(f))
    # Tempo: ganze Folge auf das Ziel-Sprechtempo bringen (Tonhöhe bleibt)
    nw = sum(len(cap_words(z["text"])) for z in ZEILEN); sp = sum(len(takes[z["id"]][0]) for z in ZEILEN) / SR
    wpm = nw / sp * 60; f = float(np.clip(ZIEL_WPM / wpm, 1.0, 1.12))
    print(f"Sprechtempo {wpm:.0f} W/min → Faktor {f:.3f}", flush=True)
    musik = DOC.get("musik")
    if musik:                                                 # Zeilen auf das Taktraster des Songs legen
        import takt
        starts, tempi, gesamt, hin = takt.legen(ZEILEN, [len(takes[z["id"]][0]) / SR / f for z in ZEILEN], musik)
        for h in hin: print("TAKT " + h, flush=True)
    # Zusammensetzen
    out, audio, t, prev = [], [np.zeros(int(0.12 * SR), np.float32)], 0.12, None
    for i, z in enumerate(ZEILEN):
        y, meta = takes[z["id"]]
        fz = f * tempi[i] if musik else f; y = atempo(y, fz)
        if musik:
            gap = starts[i] - (t if i else .12)
            if i: audio.append(np.zeros(max(0, int(gap * SR)), np.float32)); t += gap
            else: audio = [np.zeros(int(starts[0] * SR), np.float32)]; t = starts[0]
        elif i:
            if z["scene"] != prev: gap = 0.30
            else: gap = 0.10 if ZEILEN[i - 1]["text"].rstrip().endswith((".", "!", "?", ":")) else 0.05
            gap += float(ZEILEN[i - 1].get("hold", 0))
            audio.append(np.zeros(int(gap * SR), np.float32)); t += gap
        prev = z["scene"]
        chars = meta.get("zeichen") if abs(fz - 1) < 0.01 else None
        if not chars: _, chars = asr(y)          # Wortzeiten auf der endgültigen (getempoten) Fassung
        d = len(y) / SR
        wt = word_times(cap_words(z["text"]), chars, d)
        out.append(dict(id=z["id"], scene=z["scene"], cap=meta["cap"], say=meta["say"], score=meta["score"], asr=meta["asr"], emph=meta["emph"],
                        start=round(t, 3), end=round(t + d, 3), words=[[w, round(t + a, 3), round(t + b, 3)] for w, (a, b) in zip(cap_words(z["text"]), wt)]))
        audio.append(y.astype(np.float32)); t += d
        print(f"{z['id']} {d:5.2f}s @{out[-1]['start']:6.2f}  asr {meta['score']:.3f}  | {meta['asr']}", flush=True)
    rest = gesamt - t if musik else 2.6
    audio.append(np.zeros(int(rest * SR), np.float32)); t += rest
    full = chain(np.concatenate(audio))
    pk = float(np.max(np.abs(full))); full = full * (0.89 / pk) if pk > 0.89 else full
    sf.write(f"{OUT}/audio/voice.wav", np.clip(full, -1, 1), SR, subtype="PCM_16")
    T = dict(total=round(t, 3), segments=out)
    if musik: T["takt"] = takt.fuer_timing(musik)
    json.dump(T, open(f"{OUT}/tts/timing.json", "w"), ensure_ascii=False, indent=1)
    if os.path.isdir(f"{OUT}/web"): open(f"{OUT}/web/timing.js", "w").write("window.TIMING=" + json.dumps(T, ensure_ascii=False) + ";\n")
    bad = [o["id"] for o in out if o["score"] < 0.85]
    rep = dict(dauer=round(t, 2), zeilen=len(out), min_asr=min(o["score"] for o in out), mittel_asr=round(float(np.mean([o["score"] for o in out])), 3),
               wpm_roh=round(wpm, 1), tempo_faktor=round(f, 3), schwach=bad, rechenzeit_s=round(time.time() - t_start),
               **({"takt": dict(tempo=sorted({round(x, 2) for x in tempi}), hinweise=hin)} if musik else {}),
               stimme=REF.get("name"), klangkette=KETTE, engine="VoxCPM2 (VoiceStudio)")
    json.dump(rep, open(f"{OUT}/tts/stimme_bericht.json", "w"), ensure_ascii=False, indent=1)
    print("BERICHT", json.dumps(rep, ensure_ascii=False))
