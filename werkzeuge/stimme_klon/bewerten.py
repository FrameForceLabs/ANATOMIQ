# Bewertung der Stimmentwürfe: Dauer, Tempo, Tonhöhe, Verständlichkeit (Parakeet), Spitzenpegel.
import sys, glob, os, re, difflib, numpy as np, soundfile as sf, sherpa_onnx, parselmouth
from scipy.signal import resample_poly
TXT = "Kreatinin zu hoch. Sind deine Nieren kaputt? Bei Kraftsportlern lügt dieser Wert oft. Und manchmal versteckt er echte Schäden. Merke: Bei viel Muskeln sagen Cystatin C und Eiweiß im Urin mehr als Kreatinin."
M = "/home/user/raas-video/models/dl_parakeet/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8"
rec = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=f"{M}/encoder.int8.onnx", decoder=f"{M}/decoder.int8.onnx",
        joiner=f"{M}/joiner.int8.onnx", tokens=f"{M}/tokens.txt", model_type="nemo_transducer", num_threads=2)
norm = lambda x: re.sub(r"[^a-zäöüß]", "", x.lower().replace("zystatin", "cystatin"))
nw = len(TXT.split())
for f in sys.argv[1:]:
    y, sr = sf.read(f, dtype="float32")
    if y.ndim > 1: y = y.mean(1)
    idx = np.where(np.abs(y) > 0.01)[0]; y = y[idx[0]:idx[-1]] if len(idx) else y
    d = len(y) / sr
    a = resample_poly(y, 16000, sr).astype(np.float32)
    s = rec.create_stream(); s.accept_waveform(16000, np.concatenate([np.zeros(4000, np.float32), a, np.zeros(4000, np.float32)])); rec.decode_stream(s)
    hyp = s.result.text.strip()
    sc = difflib.SequenceMatcher(None, norm(hyp), norm(TXT), autojunk=False).ratio()
    p = parselmouth.Sound(y.astype(np.float64), sr).to_pitch_ac(time_step=0.01, pitch_floor=60, pitch_ceiling=400).selected_array["frequency"]; p = p[p > 0]
    print(f"{os.path.basename(f):22s} {d:5.2f}s {nw/d*60:4.0f} W/min  F0 {np.median(p):4.0f} Hz ({np.percentile(p,10):.0f}–{np.percentile(p,90):.0f})  ASR {sc:.3f}  | {hyp}")
