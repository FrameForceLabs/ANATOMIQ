# TTS for video 2, voice v2: Thorsten-high (piper) + livelier prosody (Praat PSOLA: wider pitch range, a bit higher,
# slightly brighter), more expressive sampling, tighter pauses; best-of-N per segment judged by Whisper round-trip.
# usage: python3 gen_tts2.py [length_scale] [redo_ids_comma|all]
import json, re, wave, numpy as np, sys, os, difflib
from piper_tts import PiperVoice, SynthesisConfig
import parselmouth
from parselmouth.praat import call
R = "/home/user/raas-video"; B = f"{R}/anabolika"
v = PiperVoice.load(f"{R}/models/vits-piper-de_DE-thorsten-high/de_DE-thorsten-high.onnx")
LS = float(sys.argv[1]) if len(sys.argv) > 1 else 0.84
NS, NW = 0.75, 0.85                       # more intonation / timing variety than the defaults (.667/.8)
FORMANT, MEDIAN_K, RANGE = 1.035, 1.07, 1.5  # PSOLA: brighter, a bit higher, +50 % pitch range
REPL = [
 (r"HDL-Cholesterin", "HDL-[[ koːlɛsteːrˈiːn ]]"), (r"Cholesterin", "[[ koːlɛsteːrˈiːn ]]"),
 (r"Testosteron", "[[ tˌɛstoːsteːrˈoːn ]]"), (r"Placebo", "[[ plaːtsˈeːboː ]]"),
 (r"Androgenrezeptor", "[[ androːɡˈeːnreːtsˌɛptoːɾ ]]"), (r"Aromatase", "[[ aːroːmaːtˈaːzə ]]"),
 (r"5-Alpha-Reduktase", "[[ fˈʏnf ʔˈalfa reːdʊktˈaːzə ]]"), (r"Anabolika", "[[ anaːbˈoːliːkaː ]]"),
 (r"\bFSH\b", "[[ ˈɛf ˈɛs hˈaː ]]"), (r"Steroidhormon", "[[ ʃteːroːˈiːthɔɾmoːn ]]"),
 (r"hochdosiertes", "hoch-dosiertes"), (r"\b43\b", "dreiundvierzig"), (r"Langzeitnutzer", "Langzeit-Nutzer"), (r" – ", ", "),
]
def say(t):
    for a, b in REPL: t = re.sub(a, b, t)
    return t
SR = 22050
def lively(a):
    s = parselmouth.Sound(a.astype(np.float64), SR)
    f = s.to_pitch(0.01, 70, 350).selected_array['frequency']; f = f[f > 0]
    if len(f) < 5: return a
    return call(s, "Change gender", 70, 350, FORMANT, float(np.median(f)) * MEDIAN_K, RANGE, 1.0).values[0].astype(np.float32)
def synth(t):
    a = np.concatenate([c.audio_float_array for c in v.synthesize(t, syn_config=SynthesisConfig(length_scale=LS, noise_scale=NS, noise_w_scale=NW))])
    a = lively(a)
    idx = np.where(np.abs(a) > 0.01)[0]
    s = max(0, idx[0] - int(0.06 * SR)); e = min(len(a), idx[-1] + int(0.06 * SR))
    return a[s:e]
def wcount(w):
    ph = sum(v.phonemize(w), []) if w.strip() else []
    return max(1, len([p for p in ph if p not in "ˈˌ "]))
_rec = None
def asr(a):
    global _rec
    if _rec is None:
        import sherpa_onnx
        M = f"{R}/models/sherpa-onnx-whisper-small"
        _rec = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=f"{M}/small-encoder.int8.onnx", decoder=f"{M}/small-decoder.int8.onnx", tokens=f"{M}/small-tokens.txt", language="de", task="transcribe", num_threads=4)
    pad = np.zeros(int(.25 * SR), np.float32); st = _rec.create_stream()
    st.accept_waveform(SR, np.concatenate([pad, a.astype(np.float32), pad])); _rec.decode_stream(st); return st.result.text.strip()
NUM = {"43": "dreiundvierzig", "5": "fünf"}
def norm(x):
    x = x.lower().replace("-", " ")
    for k, w in NUM.items(): x = re.sub(rf"\b{k}\b", w, x)
    return re.sub(r"\s+", " ", re.sub(r"[^a-z0-9äöüß ]", " ", x)).strip()
def score(hyp, ref): return difflib.SequenceMatcher(None, norm(hyp), norm(ref)).ratio()
HARD = {"h2": 7, "a1": 8, "a2": 7, "b2": 6, "b3": 8, "b4": 8, "c1": 6, "d1": 8, "d3": 12, "f3": 6, "f4": 8, "g1": 6}
def synth_best(sid, cap, sy):
    k = HARD.get(sid, 4); best = None
    for j in range(k):
        a = synth(sy); h = asr(a); sc = score(h, cap)
        if best is None or sc > best[0]: best = (sc, a, h)
        if sc > 0.97: break
    print(f"   [{sid}] best {best[0]:.2f}: {best[2]}", flush=True)
    return best[1], best[0], best[2]
CD = f"{B}/tts/cache2"; os.makedirs(CD, exist_ok=True)
REDO = None if len(sys.argv) < 3 else (None if sys.argv[2] == "all" else set(sys.argv[2].split(",")))
script = json.load(open(f"{B}/tts/script.json"))
out = []; t = 0.12; prev = 0; audio = [np.zeros(int(t * SR), np.float32)]
for i, s in enumerate(script):
    if i > 0:
        if s["scene"] != prev: gap = 0.45
        else: gap = 0.16 if script[i - 1]["cap"].rstrip().endswith((".", "!", "?", ":")) else 0.1
        audio.append(np.zeros(int(gap * SR), np.float32)); t += gap
    prev = s["scene"]
    sy = say(s["cap"]); cf = f"{CD}/{s['id']}.npy"
    if os.path.exists(cf) and (REDO is None or s["id"] not in REDO) and len(sys.argv) >= 3:
        a = np.load(cf); meta = json.load(open(cf[:-4] + ".json"))
    else:
        a, sc, h = synth_best(s["id"], s["cap"], sy); meta = {"say": sy, "score": round(sc, 3), "asr": h}
        np.save(cf, a); json.dump(meta, open(cf[:-4] + ".json", "w"), ensure_ascii=False)
    d = len(a) / SR
    words = s["cap"].split()
    wc = [wcount(re.sub(r"[^\wäöüÄÖÜß\-]", "", w).replace("-", " ")) + (3 if w.endswith((",", ":", "–")) else 0) for w in words]
    # dashes are separate tokens in captions: give them a small pause weight, merge later in JS
    tot = sum(wc); acc = 0; wt = []
    for w, c in zip(words, wc):
        wt.append([w, round(t + d * acc / tot, 3), round(t + d * (acc + c) / tot, 3)]); acc += c
    out.append(dict(id=s["id"], scene=s["scene"], cap=s["cap"], say=meta["say"], score=meta.get("score"), asr=meta.get("asr"), start=round(t, 3), end=round(t + d, 3), words=wt))
    audio.append(a.astype(np.float32)); t += d
    print(f'{s["id"]} {d:5.2f}s @{out[-1]["start"]:6.2f}  score={meta.get("score")}', flush=True)
audio.append(np.zeros(int(3.2 * SR), np.float32)); t += 3.2
full = np.concatenate(audio)
with wave.open(f"{B}/audio/voice.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(full, -1, 1) * 32767).astype(np.int16).tobytes())
json.dump(dict(total=round(t, 3), segments=out), open(f"{B}/tts/timing.json", "w"), ensure_ascii=False, indent=1)
open(f"{B}/web/timing.js", "w").write("window.TIMING=" + json.dumps(dict(total=round(t, 3), segments=out), ensure_ascii=False) + ";\n")
print("TOTAL", round(t, 2))
