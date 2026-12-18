# Sprecher-Ähnlichkeit (Kosinus der Sprecher-Einbettung, WeSpeaker ResNet34) jeder Datei zur Original-Vorlage.
import sys, os, numpy as np, soundfile as sf, sherpa_onnx
from scipy.signal import resample_poly
cfg = sherpa_onnx.SpeakerEmbeddingExtractorConfig(model="/tmp/claude-0/s/174053081317/scratchpad/spk/wespeaker_en_voxceleb_resnet34.onnx", num_threads=4)
ex = sherpa_onnx.SpeakerEmbeddingExtractor(cfg)
def emb(f):
    y, sr = sf.read(f, dtype="float32"); y = y.mean(1) if y.ndim > 1 else y
    y = resample_poly(y, 16000, sr).astype(np.float32)
    s = ex.create_stream(); s.accept_waveform(16000, y); s.input_finished(); e = np.array(ex.compute(s)); return e / np.linalg.norm(e)
r = emb(sys.argv[1])
for f in sys.argv[2:]:
    print(f"{os.path.basename(f):26s} Ähnlichkeit {float(np.dot(r, emb(f))):.3f}")
