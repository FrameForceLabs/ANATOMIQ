# Stimme — spricht einen fertigen Sprechertext mit der Kanalstimme über VoiceStudio (Engine VoxCPM2, Apache-2.0).
#
#   python stimme.py --text sprechertext.json --out <projektordner> [--url http://127.0.0.1:3900]
#                    [--ref kanalstimme.wav --ref-json kanalstimme.json] [--asr <parakeet-ordner>] [--only h1,a2]
#   python stimme.py --vorwaermen --out <ordner>      → lädt nur das Sprachmodell (spart später etwa 4 Minuten Warten)
#
# sprechertext.json = data des DB-Dokuments sprechertexte/<thema> (Felder zeilen, aussprache).
# Ablauf je Zeile: Text vorbereiten (Lexikon) → VoiceStudio /generate mit Referenz der Kanalstimme (Klonen, gleiche Stimme
# in jeder Folge) → Ränder kürzen → Parakeet-Spracherkennung → bei schlechter Verständlichkeit neuer Versuch mit anderem
# Seed → bester Versuch. Danach: Tempo angleichen, Wortzeiten (für Untertitel und Bild-Takt), Klangkette, Zusammensetzen.
# Schreibt <out>/tts/script.json, <out>/tts/cache/<id>.wav|.json, <out>/audio/voice.wav (48 kHz mono),
# <out>/tts/timing.json, <out>/web/timing.js (falls <out>/web existiert) und <out>/tts/stimme_bericht.json.
import argparse, difflib, json, os, re, subprocess, sys, time
import numpy as np, soundfile as sf
from scipy.signal import resample_poly

HERE = os.path.dirname(os.path.abspath(__file__))
ap = argparse.ArgumentParser()
ap.add_argument("--text", default="")
ap.add_argument("--out", required=True)
ap.add_argument("--vorwaermen", action="store_true", help="nur das Sprachmodell laden (ein kurzer Satz), dann Ende")
ap.add_argument("--url", default=os.environ.get("VOICESTUDIO_URL", "http://127.0.0.1:3900"))
ap.add_argument("--ref", default=f"{HERE}/kanalstimme.wav")
ap.add_argument("--ref-json", default=f"{HERE}/kanalstimme.json")
ap.add_argument("--asr", default=os.environ.get("PARAKEET_DIR", "/opt/werkstatt/parakeet"))
ap.add_argument("--only", default="")
ap.add_argument("--tries", type=int, default=3)
ap.add_argument("--ziel-wpm", type=float, default=None)
A = ap.parse_args()
if not A.text and not A.vorwaermen: ap.error("--text fehlt")

SR = 48000
DOC = {"zeilen": []} if A.vorwaermen else json.load(open(A.text))
ZEILEN = DOC["zeilen"]
REF = json.load(open(A.ref_json))
GUIDE = float(REF.get("guidance", 2.5))
ZIEL_WPM = A.ziel_wpm or float(REF.get("ziel_wpm", 150))
KETTE = REF.get("klangkette", "handy")
HINTS = [h.get("wort", "") for h in DOC.get("aussprache", []) if h.get("wort")]
import hashlib
VOICE_ID = hashlib.sha1(open(A.ref, "rb").read() + json.dumps([REF.get("text"), GUIDE] + ([True] if REF.get("z_als_ts") else []), ensure_ascii=False).encode()).hexdigest()[:12]
LEX = {k: v for k, v in json.load(open(f"{HERE}/lexikon_tts.json")).items() if not k.startswith("_")}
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
    if REF.get("z_als_ts"):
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

# ---------- Spracherkennung (Parakeet, sherpa-onnx) ----------
_rec = None
def recognizer():
    global _rec
    if _rec is None:
        import sherpa_onnx
        M = A.asr
        _rec = sherpa_onnx.OfflineRecognizer.from_transducer(
            encoder=f"{M}/encoder.int8.onnx", decoder=f"{M}/decoder.int8.onnx", joiner=f"{M}/joiner.int8.onnx",
            tokens=f"{M}/tokens.txt", model_type="nemo_transducer", num_threads=4)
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

def score(hyp, cap):
    return difflib.SequenceMatcher(None, norm(hyp), norm(cap), autojunk=False).ratio()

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
def synth(text, seed):
    cmd = ["curl", "-s", "-m", "900", "-H", "Expect:", "-X", "POST", f"{A.url}/generate",
           "--form-string", "engine=voxcpm2", "--form-string", "language=German",
           "-F", f"ref_audio=@{A.ref}", "--form-string", f"ref_text={REF['text']}",
           "--form-string", f"text={text}", "--form-string", f"seed={seed}", "--form-string", f"guidance_scale={GUIDE}",
           "-D", f"{CD}/_h.txt", "-o", f"{CD}/_take.wav"]
    t0 = time.time()
    r = subprocess.run(cmd, capture_output=True, text=True)
    head = open(f"{CD}/_h.txt").read() if os.path.exists(f"{CD}/_h.txt") else ""
    status = [l for l in head.splitlines() if l.startswith("HTTP/")]   # letzte Statuszeile zählt (vorher evtl. "100 Continue")
    if r.returncode or not status or " 200 " not in status[-1] + " ":
        raise RuntimeError(f"VoiceStudio /generate fehlgeschlagen ({r.returncode}): {head[:200]} {open(f'{CD}/_take.wav', 'rb').read(300)!r}")
    y, sr = sf.read(f"{CD}/_take.wav", dtype="float32")
    if y.ndim > 1: y = y.mean(1)
    if sr != SR: y = resample_poly(y, SR, sr).astype(np.float32)
    return y, time.time() - t0

def trim(y, thr=0.012, keep=0.04):
    idx = np.where(np.abs(y) > thr)[0]
    if not len(idx): return y
    a = max(0, idx[0] - int(keep * SR)); b = min(len(y), idx[-1] + int((keep + 0.03) * SR))
    y = y[a:b].copy(); f = int(0.008 * SR)
    y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f)
    return y

def hint_ok(hyp, cap):
    """Schwierige Wörter (Aussprache-Hinweise von Skript), die in der Zeile vorkommen, müssen erkannt werden."""
    H = norm(hyp); bad = []
    for w in HINTS:
        n = norm(w)
        if n and n in norm(cap):
            m = difflib.SequenceMatcher(None, n, H, autojunk=False).find_longest_match(0, len(n), 0, len(H))
            if m.size < max(3, int(len(n) * 0.8)): bad.append(w)
    return bad

def line(z, tries):
    words = cap_words(z["text"]); cap = " ".join(words); say = tts_text(z["text"])
    best = None; log = []
    for k in range(tries):
        seed = 1000 + 37 * k + sum(map(ord, z["id"]))
        y, gt = synth(say, seed); y = trim(y)
        hyp, chars = asr(y); sc = score(hyp, cap); bad = hint_ok(hyp, cap)
        eff = sc - 0.05 * len(bad)            # undeutliches Fachwort zählt wie ein Fehler
        log.append(dict(seed=seed, score=round(sc, 3), unklar=bad, dauer=round(len(y) / SR, 2), rechenzeit=round(gt, 1), asr=hyp))
        print(f"  {z['id']} Versuch {k + 1}: asr {sc:.3f} {('unklar: ' + ','.join(bad)) if bad else ''} {len(y) / SR:.2f}s  ({gt:.0f}s)  | {hyp}", flush=True)
        if best is None or eff > best[0]: best = (eff, y, hyp, chars, sc)
        if sc >= 0.95 and not bad: break
    _, y, hyp, chars, sc = best
    return y, dict(id=z["id"], say=say, cap=cap, score=round(sc, 3), asr=hyp, versuche=log,
                   emph=[w.replace("*", "") for w in z["text"].split() if "*" in w])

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

if __name__ == "__main__" and A.vorwaermen:
    y, sek = synth("Das ist ein kurzer Satz zum Aufwärmen.", 1)
    print(f"Sprachmodell geladen ({sek:.0f} s)"); sys.exit(0)

if __name__ == "__main__":
    t_start = time.time()
    json.dump([{"id": z["id"], "scene": z["scene"], "text": z["text"], **({"hold": z["hold"]} if z.get("hold") else {})} for z in ZEILEN],
              open(f"{OUT}/tts/script.json", "w"), ensure_ascii=False, indent=1)
    takes = {}
    for z in ZEILEN:
        cf = f"{CD}/{z['id']}"
        if os.path.exists(cf + ".wav") and os.path.exists(cf + ".json") and z["id"] not in ONLY and \
                json.load(open(cf + ".json")).get("cap") == " ".join(cap_words(z["text"])) and \
                json.load(open(cf + ".json")).get("stimme") == VOICE_ID:
            y, _ = sf.read(cf + ".wav", dtype="float32"); meta = json.load(open(cf + ".json"))
        else:
            y, meta = line(z, A.tries); meta["stimme"] = VOICE_ID
            sf.write(cf + ".wav", y, SR, subtype="FLOAT"); json.dump(meta, open(cf + ".json", "w"), ensure_ascii=False, indent=1)
        takes[z["id"]] = (y, meta)
    # Tempo: ganze Folge auf das Ziel-Sprechtempo bringen (Tonhöhe bleibt)
    nw = sum(len(cap_words(z["text"])) for z in ZEILEN); sp = sum(len(takes[z["id"]][0]) for z in ZEILEN) / SR
    wpm = nw / sp * 60; f = float(np.clip(ZIEL_WPM / wpm, 1.0, 1.12))
    print(f"Sprechtempo {wpm:.0f} W/min → Faktor {f:.3f}", flush=True)
    # Zusammensetzen
    out, audio, t, prev = [], [np.zeros(int(0.12 * SR), np.float32)], 0.12, None
    for i, z in enumerate(ZEILEN):
        y, meta = takes[z["id"]]
        y = atempo(y, f)
        if i:
            if z["scene"] != prev: gap = 0.30
            else: gap = 0.10 if ZEILEN[i - 1]["text"].rstrip().endswith((".", "!", "?", ":")) else 0.05
            gap += float(ZEILEN[i - 1].get("hold", 0))
            audio.append(np.zeros(int(gap * SR), np.float32)); t += gap
        prev = z["scene"]
        hyp, chars = asr(y)                      # Wortzeiten auf der endgültigen (getempoten) Fassung
        d = len(y) / SR
        wt = word_times(cap_words(z["text"]), chars, d)
        out.append(dict(id=z["id"], scene=z["scene"], cap=meta["cap"], say=meta["say"], score=meta["score"], asr=meta["asr"], emph=meta["emph"],
                        start=round(t, 3), end=round(t + d, 3), words=[[w, round(t + a, 3), round(t + b, 3)] for w, (a, b) in zip(cap_words(z["text"]), wt)]))
        audio.append(y.astype(np.float32)); t += d
        print(f"{z['id']} {d:5.2f}s @{out[-1]['start']:6.2f}  asr {meta['score']:.3f}  | {meta['asr']}", flush=True)
    audio.append(np.zeros(int(2.6 * SR), np.float32)); t += 2.6
    full = chain(np.concatenate(audio))
    pk = float(np.max(np.abs(full))); full = full * (0.89 / pk) if pk > 0.89 else full
    sf.write(f"{OUT}/audio/voice.wav", np.clip(full, -1, 1), SR, subtype="PCM_16")
    T = dict(total=round(t, 3), segments=out)
    json.dump(T, open(f"{OUT}/tts/timing.json", "w"), ensure_ascii=False, indent=1)
    if os.path.isdir(f"{OUT}/web"): open(f"{OUT}/web/timing.js", "w").write("window.TIMING=" + json.dumps(T, ensure_ascii=False) + ";\n")
    bad = [o["id"] for o in out if o["score"] < 0.85]
    rep = dict(dauer=round(t, 2), zeilen=len(out), min_asr=min(o["score"] for o in out), mittel_asr=round(float(np.mean([o["score"] for o in out])), 3),
               wpm_roh=round(wpm, 1), tempo_faktor=round(f, 3), schwach=bad, rechenzeit_s=round(time.time() - t_start),
               stimme=REF.get("name"), klangkette=KETTE, engine="VoiceStudio / VoxCPM2")
    json.dump(rep, open(f"{OUT}/tts/stimme_bericht.json", "w"), ensure_ascii=False, indent=1)
    print("BERICHT", json.dumps(rep, ensure_ascii=False))
