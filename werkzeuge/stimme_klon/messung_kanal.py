# Misst Tonhöhe, Tempo und Sprecher-Ähnlichkeit einer fertigen Vertonung im Vergleich zur Vorlage.
# Aufruf: python messung_kanal.py <vorlage.wav> <datei.wav> [<datei2.wav> ...]
import sys, os, re, numpy as np, soundfile as sf, sherpa_onnx, parselmouth
from scipy.signal import resample_poly

M = "/home/user/raas-video/models/dl_parakeet/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8"
rec = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=f"{M}/encoder.int8.onnx", decoder=f"{M}/decoder.int8.onnx",
        joiner=f"{M}/joiner.int8.onnx", tokens=f"{M}/tokens.txt", model_type="nemo_transducer", num_threads=4)
cfg = sherpa_onnx.SpeakerEmbeddingExtractorConfig(model="/tmp/claude-0/s/174053081317/scratchpad/spk/wespeaker_en_voxceleb_resnet34.onnx", num_threads=4)
ex = sherpa_onnx.SpeakerEmbeddingExtractor(cfg)

def load(f):
    y, sr = sf.read(f, dtype="float32")
    if y.ndim > 1: y = y.mean(1)
    if sr != 48000: y = resample_poly(y, 48000, sr).astype(np.float32); sr = 48000
    return y, sr

def f0(y, sr):
    p = parselmouth.Sound(y.astype(np.float64), sr).to_pitch_ac(time_step=0.01, pitch_floor=60, pitch_ceiling=400).selected_array["frequency"]
    return p[p > 0]

def sprechzeit(y, sr):
    """Sekunden mit Sprache (20-ms-Fenster lauter als Spitze - 35 dB); Pausen zählen nicht."""
    n = int(0.02 * sr); k = len(y) // n
    rms = np.sqrt(np.mean(y[:k * n].reshape(k, n) ** 2, 1) + 1e-12)
    db = 20 * np.log10(rms); return float(np.sum(db > db.max() - 35)) * 0.02

def silben(text):
    return len(re.findall(r"[aeiouyäöü]+", text.lower()))

def asr(y, sr):
    a = resample_poly(y, 16000, sr).astype(np.float32)
    s = rec.create_stream(); s.accept_waveform(16000, np.concatenate([np.zeros(4000, np.float32), a, np.zeros(8000, np.float32)]))
    rec.decode_stream(s); return s.result.text.strip()

def emb(y, sr):
    a = resample_poly(y, 16000, sr).astype(np.float32)
    s = ex.create_stream(); s.accept_waveform(16000, a); s.input_finished(); e = np.array(ex.compute(s)); return e / np.linalg.norm(e)

ref, sr = load(sys.argv[1]); er = emb(ref, sr)
for f in sys.argv[1:]:
    y, sr = load(f); p = f0(y, sr); sp = sprechzeit(y, sr); txt = asr(y, sr)
    w = len(txt.split()); sil = silben(txt)
    print(f"{os.path.basename(f):34s} Länge {len(y)/sr:5.1f}s  Sprechzeit {sp:5.1f}s  "
          f"F0 Median {np.median(p):4.0f} Hz (10–90 %: {np.percentile(p,10):.0f}–{np.percentile(p,90):.0f})  "
          f"{w/sp*60:4.0f} Wörter/min  {sil/sp:4.1f} Silben/s  Ähnlichkeit {float(np.dot(er, emb(y, sr))):.3f}")
