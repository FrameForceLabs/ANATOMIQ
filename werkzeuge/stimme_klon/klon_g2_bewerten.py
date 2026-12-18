# Bewertet die zweite Generation: Verständlichkeit gegen den deutschen Text, Tonhöhe, Klangabstand zur ORIGINAL-Vorlage (Reel).
import sys, os, re, difflib, numpy as np, soundfile as sf, sherpa_onnx, parselmouth
from scipy.signal import resample_poly, welch
T = {"h1": "Kreatin kennst du für Muskeln.", "h2": "Aber dein Gehirn nutzt denselben Energie-Puffer.",
     "kr": "Kreatinin zu hoch. Sind deine Nieren kaputt? Bei Kraftsportlern lügt dieser Wert oft. Und manchmal versteckt er echte Schäden. Merke: Bei viel Muskeln sagen Zystatin C und Eiweiß im Urin mehr als Kreatinin."}
M = "/home/user/raas-video/models/dl_parakeet/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8"
rec = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=f"{M}/encoder.int8.onnx", decoder=f"{M}/decoder.int8.onnx",
        joiner=f"{M}/joiner.int8.onnx", tokens=f"{M}/tokens.txt", model_type="nemo_transducer", num_threads=4)
norm = lambda x: re.sub(r"[^a-zäöüß]", "", x.lower().replace("cystatin", "zystatin").replace("creatin", "kreatin"))
def load(f):
    y, sr = sf.read(f, dtype="float32"); y = y.mean(1) if y.ndim > 1 else y
    if sr != 48000: y = resample_poly(y, 48000, sr).astype(np.float32); sr = 48000
    idx = np.where(np.abs(y) > 0.01)[0]; return (y[idx[0]:idx[-1]] if len(idx) else y), sr
def ltas(y, sr):
    f, p = welch(y, sr, nperseg=4096); bands = [100 * 2 ** (i / 3) for i in range(20)]
    v = np.array([10 * np.log10(np.mean(p[(f >= b / 2 ** (1 / 6)) & (f < b * 2 ** (1 / 6))]) + 1e-20) for b in bands]); return v - v.mean()
def f0(y, sr):
    p = parselmouth.Sound(y.astype(np.float64), sr).to_pitch_ac(time_step=0.01, pitch_floor=60, pitch_ceiling=400).selected_array["frequency"]; return p[p > 0]
ref, sr = load(sys.argv[1]); Lr = ltas(ref, sr)
for f in sys.argv[2:]:
    key = re.search(r"(h1|h2|kr)", os.path.basename(f)).group(1); y, sr = load(f); d = len(y) / sr
    a = resample_poly(y, 16000, sr).astype(np.float32); s = rec.create_stream()
    s.accept_waveform(16000, np.concatenate([np.zeros(4000, np.float32), a, np.zeros(8000, np.float32)])); rec.decode_stream(s); hyp = s.result.text.strip()
    sc = difflib.SequenceMatcher(None, norm(hyp), norm(T[key]), autojunk=False).ratio(); p = f0(y, sr)
    print(f"{os.path.basename(f):14s} {d:5.2f}s  F0 {np.median(p):4.0f} Hz  Klangabstand zum Original {np.sqrt(np.mean((ltas(y, sr) - Lr) ** 2)):4.1f} dB  ASR {sc:.3f} | {hyp}")
