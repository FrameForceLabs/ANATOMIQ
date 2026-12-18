# Synthesises the sound-effect track from the cue list the page registers (sfx_cues.json, see web/export_sfx.js).
import numpy as np, json, wave
from scipy.signal import butter, sosfilt
SR = 48000
import os
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TM = json.load(open(f"{B}/tts/timing.json"))
CUES = json.load(open(f"{B}/audio/sfx_cues.json"))
T = TM["total"] + 0.5
N = int(T * SR); L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(5)
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, min(hi, SR / 2 - 100)], btype='band', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, btype='high', fs=SR, output='sos'), x)
def tt(d): return np.arange(int(d * SR)) / SR
def place(sig, t0, gain=1.0, pan=0.0, panR=None):
    i = int(t0 * SR)
    if i < 0: sig = sig[-i:] if sig.ndim == 1 else sig[-i:]; i = 0
    j = min(N, i + len(sig))
    if j <= i: return
    s = sig[:j - i] * gain
    if panR is None: p = np.full(j - i, pan)
    else: p = np.linspace(pan, panR, j - i)
    L[i:j] += s * np.cos((p + 1) * np.pi / 4); R[i:j] += s * np.sin((p + 1) * np.pi / 4)

def boom():
    t = tt(2.2)
    f = 36 + 70 * np.exp(-t / 0.08)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.55)
    hit = lp(rng.standard_normal(len(t)), 1800) * np.exp(-t / 0.03) * 0.6
    rumble = lp(rng.standard_normal(len(t)), 120, 4) * np.exp(-t / 0.7) * 2.5
    return np.tanh(1.6 * (body + hit + rumble)) * 0.9
def rise(d=0.55):
    t = tt(d); x = t / d
    tone = np.sin(2 * np.pi * np.cumsum(260 * 2 ** (1.6 * x)) / SR) * 0.35
    air = bp(rng.standard_normal(len(t)), 1500, 7000) * 0.25
    env = np.sin(np.pi * np.clip(x, 0, 1)) ** 1.5
    return (tone + air) * env
def pop():
    t = tt(0.12)
    f = 300 + 650 * np.exp(-t / 0.012)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.035)
    return s * np.clip(t / 0.002, 0, 1) * 0.7
def whoosh(d=0.8):
    t = tt(d); x = t / d
    n = rng.standard_normal(len(t)); out = np.zeros(len(t)); blk = int(0.01 * SR)
    for i in range(0, len(t), blk):
        fc = 500 + 2600 * np.sin(np.pi * x[i]) ** 2
        out[i:i + blk] = bp(n[max(0, i - 2 * blk):i + blk], fc * 0.6, fc * 1.6)[-len(out[i:i + blk]):]
    env = np.sin(np.pi * x) ** 2.2
    return out * env * 0.55
def stamp():
    t = tt(0.3)
    thud = np.sin(2 * np.pi * np.cumsum(95 + 90 * np.exp(-t / 0.01)) / SR) * np.exp(-t / 0.07)
    slap = bp(rng.standard_normal(len(t)), 600, 4000) * np.exp(-t / 0.012) * 0.8
    return np.tanh(1.3 * (thud + slap)) * 0.8
def tick():
    t = tt(0.04)
    return bp(rng.standard_normal(len(t)), 2500, 7000) * np.exp(-t / 0.004) * 0.9
def whip():
    t = tt(0.22); x = t / 0.22
    n = rng.standard_normal(len(t)); out = np.zeros(len(t)); blk = int(0.005 * SR)
    for i in range(0, len(t), blk):
        fc = 6000 * (0.15 ** x[i]) + 400
        out[i:i + blk] = bp(n[max(0, i - 2 * blk):i + blk], fc * 0.7, fc * 1.5)[-len(out[i:i + blk]):]
    return out * np.sin(np.pi * x) ** 1.2 * 0.6
def plot(d=1.2):  # pen plotter: little scratches at ~22 Hz
    t = tt(d); out = np.zeros(len(t))
    k = 0.0
    while k < d - 0.03:
        i = int(k * SR); n = int(0.025 * SR)
        g = 0.5 + 0.5 * rng.random()
        out[i:i + n] += bp(rng.standard_normal(n), 1800, 6500) * np.exp(-np.arange(n) / SR / 0.006) * g
        k += 1 / 22 + rng.normal(0, 0.006)
    hiss = bp(rng.standard_normal(len(t)), 3000, 9000) * 0.06
    x = t / d
    return (out * 0.5 + hiss) * np.clip(x / 0.08, 0, 1) * np.clip((1 - x) / 0.15, 0, 1)
def chime():
    t = tt(2.6); out = np.zeros(len(t))
    for f0, dt in ((880, 0), (1318.5, 0.11)):
        tt0 = np.clip(t - dt, 0, None); on = (t >= dt)
        for ratio, a, dec in ((1, 1, 1.4), (2.76, .35, .5), (5.4, .15, .22)):
            out += on * a * np.sin(2 * np.pi * f0 * ratio * tt0) * np.exp(-tt0 / dec)
    return out * np.clip(t / 0.003, 0, 1) * 0.25

GEN = {"boom": lambda c: boom(), "rise": lambda c: rise(c.get("dur") or .55), "pop": lambda c: pop(),
       "whoosh": lambda c: whoosh(c.get("dur") or .8), "stamp": lambda c: stamp(), "tick": lambda c: tick(),
       "whip": lambda c: whip(), "plot": lambda c: plot(c.get("dur") or 1.2), "chime": lambda c: chime()}
# levels calibrated against the voice (p90 of 100 ms RMS ≈ -11.8 dBFS): boom -3 dB, stamp -11, chime -12,
# rise -14, pop -15, whip -18, whoosh -19, tick -20, plot -22 (relative to the voice, at cue gain 1)
LEVEL = {"boom": .279, "rise": .188, "pop": .229, "whoosh": .141, "stamp": .204, "tick": .447, "whip": .174, "plot": .316, "chime": .263}
last = {}
for c in CUES:
    ty = c["type"]; g = (c.get("gain") or 1) * LEVEL[ty]
    if ty in last and c["t"] - last[ty] < 0.08: g *= 0.5      # avoid stacking identical hits
    last[ty] = c["t"]
    sig = GEN[ty](c)
    if ty == "whoosh": place(sig, c["t"], g, pan=-0.45, panR=0.45)
    elif ty == "whip": place(sig, c["t"], g, pan=0.4, panR=-0.4)
    else: place(sig, c["t"], g, pan=float(rng.uniform(-0.2, 0.2)) if ty in ("pop", "tick") else 0.0)
st = np.stack([L, R], 1)
st = hp(st.T, 30).T
pk = np.max(np.abs(st))
if pk > .98: st *= .98 / pk          # no normalisation: levels stay calibrated to the voice
with wave.open(f"{B}/audio/sfx.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st * 32767).astype(np.int16).tobytes())
print("sfx", len(CUES), "cues, peak before norm", round(float(pk), 3))
