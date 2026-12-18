# Hörproben: Ränder kürzen, Klangkette wie stimme.py, optional Tempo, Lautheit −16 LUFS, MP3.
import sys, subprocess, numpy as np, soundfile as sf
from scipy.signal import resample_poly
from pedalboard import Pedalboard, HighpassFilter, PeakFilter, LowShelfFilter, Compressor, Gain, Limiter
SR = 48000
def chain(a):
    board = Pedalboard([HighpassFilter(90), LowShelfFilter(160, -1.0, 0.7), PeakFilter(300, -2.0, 1.0), PeakFilter(3000, 2.5, 0.8),
                        PeakFilter(6500, -1.5, 2.5), Compressor(threshold_db=-22, ratio=2.8, attack_ms=4, release_ms=80),
                        Gain(2.5), Limiter(threshold_db=-1.5, release_ms=60)])
    return board(a.astype(np.float32)[None, :], SR)[0]
src, dst, tempo = sys.argv[1], sys.argv[2], float(sys.argv[3]) if len(sys.argv) > 3 else 1.0
y, sr = sf.read(src, dtype="float32")
if y.ndim > 1: y = y.mean(1)
if sr != SR: y = resample_poly(y, SR, sr).astype(np.float32)
idx = np.where(np.abs(y) > 0.012)[0]; y = y[max(0, idx[0] - 2000): idx[-1] + 4000]
y = np.concatenate([np.zeros(int(0.25 * SR), np.float32), chain(y), np.zeros(int(0.6 * SR), np.float32)])
tmp = dst + ".tmp.wav"; sf.write(tmp, y, SR, subtype="PCM_16")
af = (f"atempo={tempo:.4f}," if abs(tempo - 1) > 0.005 else "") + "loudnorm=I=-16:TP=-1.5:LRA=11"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp, "-af", af, "-ar", "44100", "-ac", "1", "-c:a", "libmp3lame", "-b:a", "192k", dst], check=True)
import os; os.remove(tmp); print("ok", dst)
