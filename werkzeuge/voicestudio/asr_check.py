# Prüft WAV-Dateien mit Parakeet (sherpa-onnx): erkannter Text, Ähnlichkeit zum Soll-Text, Sprechtempo, Tonhöhe.
# Aufruf: python3 asr_check.py "<solltext>" datei1.wav [datei2.wav ...]
import sys, re, difflib, numpy as np, soundfile as sf, parselmouth
import sherpa_onnx
from scipy.signal import resample_poly

M = "/home/user/raas-video/models/dl_parakeet/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8"
rec = sherpa_onnx.OfflineRecognizer.from_transducer(
    encoder=f"{M}/encoder.int8.onnx", decoder=f"{M}/decoder.int8.onnx", joiner=f"{M}/joiner.int8.onnx",
    tokens=f"{M}/tokens.txt", model_type="nemo_transducer", num_threads=4)

def norm(x):
    return re.sub(r"[^a-zäöüß]", "", x.lower())

ref = sys.argv[1]
for p in sys.argv[2:]:
    a, sr = sf.read(p, dtype="float32")
    if a.ndim > 1: a = a.mean(1)
    a16 = resample_poly(a, 16000, sr).astype(np.float32)
    st = rec.create_stream(); st.accept_waveform(16000, np.concatenate([np.zeros(4000, np.float32), a16, np.zeros(4000, np.float32)]))
    rec.decode_stream(st); hyp = st.result.text.strip()
    sc = difflib.SequenceMatcher(None, norm(hyp), norm(ref)).ratio()
    dur = len(a) / sr
    words = len(ref.split())
    snd = parselmouth.Sound(a.astype(np.float64), sr)
    f = snd.to_pitch(0.01, 60, 400).selected_array["frequency"]; f = f[f > 0]
    med = float(np.median(f)) if len(f) else 0
    sd = float(np.std(12 * np.log2(f / med))) if len(f) > 5 else 0
    peak = float(np.max(np.abs(a)))
    print(f"{p.split('/')[-1]:28} {dur:5.2f}s  {words / dur * 60:5.0f} W/min  F0 {med:5.0f} Hz  Melodie ±{sd:4.2f} HT  Peak {peak:.2f}  ASR {sc:.3f} | {hyp}")
