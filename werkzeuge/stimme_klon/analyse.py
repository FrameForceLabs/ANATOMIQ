# Analyse der Aufnahme: Pegel, Rauschboden, Sprechabschnitte, Transkript mit Wortzeiten (Parakeet).
import sys, json, numpy as np, soundfile as sf, sherpa_onnx
p48, p16, M = sys.argv[1], sys.argv[2], sys.argv[3]
y, sr = sf.read(p48, dtype="float32")
fr = int(0.03 * sr); n = len(y) // fr
rms = np.array([np.sqrt(np.mean(y[i*fr:(i+1)*fr] ** 2)) + 1e-9 for i in range(n)])
db = 20 * np.log10(rms)
floor = np.percentile(db, 10); speech = np.percentile(db, 90)
print(f"Dauer {len(y)/sr:.2f}s  Spitze {20*np.log10(np.max(np.abs(y))+1e-9):.1f} dBFS  Rauschboden(P10) {floor:.1f} dB  Sprache(P90) {speech:.1f} dB  Abstand {speech-floor:.1f} dB")
st, _ = sf.read(sys.argv[4], dtype="float32")
if st.ndim == 2:
    L, R = st[:, 0], st[:, 1]
    print(f"Stereo: Korrelation L/R {np.corrcoef(L, R)[0,1]:.3f}  Pegel L {20*np.log10(np.sqrt(np.mean(L**2))+1e-9):.1f}  R {20*np.log10(np.sqrt(np.mean(R**2))+1e-9):.1f} dB")
rec = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=f"{M}/encoder.int8.onnx", decoder=f"{M}/decoder.int8.onnx",
        joiner=f"{M}/joiner.int8.onnx", tokens=f"{M}/tokens.txt", model_type="nemo_transducer", num_threads=4)
a, _ = sf.read(p16, dtype="float32")
s = rec.create_stream(); s.accept_waveform(16000, a); rec.decode_stream(s)
r = s.result
print("TEXT:", r.text)
# Wörter mit Zeiten (Tokens mit führendem Leerzeichen beginnen ein Wort)
words, cur, t0 = [], "", None
for tok, t in zip(r.tokens, r.timestamps):
    if tok.startswith(" ") or tok.startswith("▁") or cur == "":
        if cur: words.append((cur, t0))
        cur, t0 = tok.strip().lstrip("▁"), t
    else:
        cur += tok
if cur: words.append((cur, t0))
line = []
for w, t in words:
    line.append(f"{t:5.2f} {w}")
print("\n".join(line))
