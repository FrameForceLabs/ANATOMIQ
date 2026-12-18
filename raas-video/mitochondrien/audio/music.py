# Generative underscore for video 3 (Mitochondrien / NAD+), four parts:
# Section A (hook → ageing): felt-piano arps, pads, sub, soft kick, 16th ticks, riser into a stop.
# Section B ("Und Anabolika?"): darker chords, low heartbeat pulse, sparse low piano.
# Section A2 (NAD+ → studies → myths → law): back to the main progression, intensity rising, then easing.
# Section C (Fazit/outro): resolving progression, gentle arps, fade-out.
import numpy as np, json, wave
from scipy.signal import fftconvolve, butter, sosfilt
SR = 44100
TM = json.load(open("/home/user/raas-video/mitochondrien/tts/timing.json"))
SEG = {s["id"]: s for s in TM["segments"]}
T = TM["total"] + 0.5
N = int(T * SR); L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(11)
BPM = 96; beat = 60 / BPM; bar = 4 * beat
T_PREIS = SEG["c1"]["start"]          # drop into the dark section (Anabolika)
T_BEND = SEG["d1"]["start"]           # end of the dark section (NAD+ auffüllen)
T_OUT = SEG["g2"]["start"]            # outro (Fazit)
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
def add(sig, start, pan=0.0, gain=1.0, until=None):
    i = int(start * SR)
    if i < 0: sig = sig[-i:]; i = 0
    j = min(N, i + len(sig))
    if until is not None: j = min(j, int(until * SR))
    if i >= N or j <= i: return
    s = sig[:j - i] * gain
    k = min(len(s), int(0.03 * SR))          # click-free cut when truncated
    if until is not None and j == int(until * SR): s[-k:] *= np.linspace(1, 0, k)
    L[i:j] += s * np.cos((pan + 1) * np.pi / 4); R[i:j] += s * np.sin((pan + 1) * np.pi / 4)
def env_adsr(n, a, d, s, r, total):
    t = np.arange(n) / SR; e = np.ones(n) * s
    e[t < a] = t[t < a] / a
    m = (t >= a) & (t < a + d); e[m] = 1 - (1 - s) * (t[m] - a) / d
    rel = t > total - r; e[rel] *= np.clip((total - t[rel]) / r, 0, 1)
    return e
def pad(m, dur, att=1.4, bright=9):
    n = int((dur + 0.1) * SR); t = np.arange(n) / SR; f = mtof(m); sig = np.zeros(n)
    for det in (-0.07, 0.0, 0.08):
        ff = f * 2 ** (det / 12); ph = rng.random() * 6.28
        for h in range(1, bright):
            if ff * h > 5000: break
            sig += np.sin(2 * np.pi * ff * h * t + ph * h) / (h ** 1.6)
    sig *= env_adsr(n, att, 1.0, 0.8, 2.0, dur + 0.1) * (1 + 0.12 * np.sin(2 * np.pi * 0.18 * t + rng.random() * 6))
    return sig / 6
def piano(m, dur=2.6, vel=1.0):
    n = int(dur * SR); t = np.arange(n) / SR; f = mtof(m); sig = np.zeros(n)
    B = 0.00025
    for h in range(1, 11):
        fh = f * h * np.sqrt(1 + B * h * h)
        if fh > 9000: break
        amp = (1 / h ** 1.15) * (0.9 if h == 1 else 1) * (vel ** (0.5 + 0.15 * h))
        dec = 0.9 / (1 + 0.55 * (h - 1)) * (440 / f) ** 0.25
        sig += amp * np.sin(2 * np.pi * fh * t) * np.exp(-t / dec)
    att = np.clip(t / 0.006, 0, 1)
    thump = sosfilt(butter(2, 900, fs=SR, output='sos'), np.exp(-t / 0.02) * rng.standard_normal(n) * 0.04)
    out = (sig * att + thump) * vel
    out[-int(0.05 * SR):] *= np.linspace(1, 0, int(0.05 * SR))
    return out * 0.35
def sub(m, dur):
    n = int(dur * SR); t = np.arange(n) / SR; f = mtof(m)
    s = np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 2 * f * t)
    return s * env_adsr(n, 0.3, 0.5, 0.85, 0.8, dur) * 0.5
def kick(g=1.0):
    n = int(0.35 * SR); t = np.arange(n) / SR
    f = 46 + 80 * np.exp(-t / 0.035)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.13)
    s += sosfilt(butter(2, 2500, fs=SR, output='sos'), rng.standard_normal(n)) * np.exp(-t / 0.004) * 0.15
    return s * 0.55 * g
def heart(g=1.0):  # lub-dub, very low
    out = np.zeros(int(0.6 * SR))
    for k, (dt, a) in enumerate(((0, 1.0), (0.19, 0.7))):
        n = int(0.3 * SR); t = np.arange(n) / SR
        f = 38 + 30 * np.exp(-t / 0.03)
        s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.09) * a
        i = int(dt * SR); out[i:i + n] += s
    return out * 0.75 * g
def tick(acc):
    n = int(0.05 * SR); t = np.arange(n) / SR
    s = sosfilt(butter(2, [5000, 11000], btype='band', fs=SR, output='sos'), rng.standard_normal(n) * np.exp(-t / 0.006))
    return s * (0.05 if acc else 0.025)
def riser(dur):
    n = int(dur * SR); t = np.arange(n) / SR; x = t / dur
    noise = rng.standard_normal(n); out = np.zeros(n); blk = int(0.02 * SR)
    for i in range(0, n, blk):           # sweeping band-pass, block-wise
        fc = 400 * (12 ** x[i]); sos = butter(2, [fc * 0.7, min(fc * 1.4, 20000)], btype='band', fs=SR, output='sos')
        out[i:i + blk] = sosfilt(sos, noise[i:i + blk])
    tone = np.sin(2 * np.pi * np.cumsum(220 * 2 ** (2 * x)) / SR) * 0.25
    return (out * 0.6 + tone) * x ** 2.2 * 0.6

# chord tables: (bass, pad notes, arp notes)
MAIN = [(38, [57, 60, 64, 65], [62, 65, 69, 72, 76, 69]),     # Dm9
        (34, [58, 62, 65, 69], [58, 62, 65, 69, 72, 65]),     # Bbmaj7
        (41, [57, 60, 64, 67], [65, 69, 72, 76, 79, 72]),     # F
        (36, [55, 60, 64, 67], [60, 67, 72, 74, 76, 72])]     # C
DARK = [(38, [50, 57, 60, 65], [50, 57, 62]),                  # Dm
        (34, [50, 53, 58, 62], [46, 53, 58]),                  # Bb
        (31, [50, 55, 58, 62], [43, 50, 55]),                  # Gm
        (33, [49, 52, 57, 61], [45, 52, 57])]                  # A (dominant tension)
OUTRO = [(41, [57, 60, 64, 69], [65, 69, 72, 76, 72, 69]),    # F
         (36, [55, 60, 64, 67], [60, 64, 67, 72, 67, 64]),    # C
         (38, [57, 60, 62, 65], [62, 65, 69, 74, 69, 65]),    # Dm
         (34, [58, 62, 65, 69], [58, 65, 70, 74, 70, 65])]    # Bb

def intensity(t):
    if t < SEG["a1"]["start"]: return 0      # hook
    if t < SEG["b1"]["start"]: return 1      # das Kraftwerk
    if t < SEG["b4"]["start"]: return 2      # Altern
    if t < T_PREIS: return 3                  # build to the drop
    if t < SEG["e1"]["start"]: return 1      # NAD+ auffüllen
    if t < SEG["f1"]["start"]: return 2      # Studienlage
    if t < SEG["g1"]["start"]: return 3      # Mythos & Risiko
    return 2                                  # Rechtslage

# ---- section A: 0 → T_PREIS, and A2: T_BEND → T_OUT ----
chord_len = 2 * bar
def section_a(t, T_END, k, first):
  while t < T_END:
      bass, padn, arp = MAIN[k % 4]
      dur = chord_len
      for i, m in enumerate(padn): add(pad(m, dur + 0.6, att=0.25 if (t == 0 and first) else 1.2), t, pan=-0.5 + i / 3, gain=0.5, until=T_END - 0.3)
      add(sub(bass, dur), t, gain=0.45, until=T_END - 0.3)
      step = beat / 2
      for s in range(int(dur / step)):
          st = t + s * step
          if st >= T_END - 0.45: break
          sec = intensity(st)
          if sec == 0 and s % 2: continue
          if sec == 1 and s % 8 in (5, 7): continue
          m = arp[(s + (k % 2)) % len(arp)] + (12 if (sec == 2 and s % 8 == 6) else 0)
          vel = 0.55 + 0.25 * (s % 4 == 0) + 0.1 * rng.random()
          add(piano(m, 2.4, vel), st + rng.normal(0, 0.004), pan=(0.35 if s % 2 else -0.35), gain=0.5 if sec else 0.42, until=T_END - 0.3)
      for s in range(int(dur / beat)):          # kick: beats 1 + 3 (hook: every beat, softer)
          st = t + s * beat
          if st >= T_END - 0.5: break
          sec = intensity(st)
          if sec == 0 or (sec in (1, 2) and s % 2 == 0) or (sec == 3 and s % 4 == 0):
              add(kick(0.6 if sec == 0 else (0.85 if sec == 2 else 0.7)), st)
      for s in range(int(dur / (beat / 4))):    # 16th ticks
          st = t + s * beat / 4
          if st >= T_END - 0.45: break
          if intensity(st) >= 1 or s % 2 == 0: add(tick(s % 4 == 0), st, pan=0.25, gain=0.9)
      t += chord_len; k += 1
  return k
section_a(0.0, T_PREIS, 0, True)
add(riser(2.3), T_PREIS - 2.6, gain=0.55, until=T_PREIS - 0.33)

# ---- section B: T_PREIS → T_BEND (dark) ----
t = T_PREIS; k = 0
while t < T_BEND:
    bass, padn, arp = DARK[k % 4]
    dur = chord_len
    for i, m in enumerate(padn): add(pad(m, dur + 0.6, att=0.08 if k == 0 else 1.0, bright=6), t, pan=-0.5 + i / 3, gain=0.55, until=T_BEND + 0.6)
    add(sub(bass, dur), t, gain=0.5, until=T_BEND + 0.4)
    for s in range(int(dur / beat)):
        st = t + s * beat
        if st >= T_BEND - 0.1: break
        if s % 2 == 0: add(heart(0.9), st)
        if s % 4 == 0: add(piano(arp[(s // 4 + k) % 3], 2.6, 0.7), st, pan=-0.2, gain=0.55)
        if s % 4 == 2: add(piano(arp[(s // 4 + k + 1) % 3] + 12, 2.0, 0.45), st, pan=0.3, gain=0.4)
        add(tick(True), st, pan=0.2, gain=0.6)
    t += chord_len; k += 1

# ---- section A2: T_BEND → T_OUT ----
section_a(T_BEND, T_OUT, 2, False)

# ---- section C: T_OUT → end ----
t = T_OUT; k = 0
while t < T - 0.5:
    bass, padn, arp = OUTRO[k % 4]
    dur = min(chord_len, T - t)
    for i, m in enumerate(padn): add(pad(m, dur + 0.6, att=0.6), t, pan=-0.5 + i / 3, gain=0.5)
    add(sub(bass, dur), t, gain=0.35)
    step = beat / 2
    for s in range(int(dur / step)):
        if s % 2: continue
        st = t + s * step
        add(piano(arp[(s // 2 + k) % len(arp)], 2.6, 0.6 + 0.2 * (s % 4 == 0)), st, pan=(0.3 if s % 4 else -0.3), gain=0.45)
    t += chord_len; k += 1

# ---- reverb + master ----
irn = int(3.0 * SR); ti = np.arange(irn) / SR
def ir(seed):
    r = np.random.default_rng(seed).standard_normal(irn) * np.exp(-ti / 0.7)
    return sosfilt(butter(1, 4500, fs=SR, output='sos'), r)
irl, irr = ir(1), ir(2); irl /= np.sqrt((irl ** 2).sum()); irr /= np.sqrt((irr ** 2).sum())
wl = fftconvolve(L, irl)[:N]; wr = fftconvolve(R, irr)[:N]
L2 = 0.75 * L + 0.5 * wl; R2 = 0.75 * R + 0.5 * wr
sos = butter(2, 32, btype='high', fs=SR, output='sos'); L2 = sosfilt(sos, L2); R2 = sosfilt(sos, R2)
# the stop before "Der Preis": short gap, then the dark section hits with the boom
g = np.ones(N); tt = np.arange(N) / SR
a, b, c = T_PREIS - 0.40, T_PREIS - 0.32, T_PREIS - 0.005
m = (tt >= a) & (tt < b); g[m] = np.linspace(1, 0, m.sum())
g[(tt >= b) & (tt < c)] = 0
fi = int(0.25 * SR); fo = int(4.0 * SR)
for ch in (L2, R2):
    ch *= g
    ch[:fi] *= np.linspace(0, 1, fi); ch[-fo:] *= np.linspace(1, 0, fo) ** 1.5
st = np.stack([L2, R2], 1); st /= np.max(np.abs(st)) * 1.12
with wave.open("/home/user/raas-video/mitochondrien/audio/music.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st * 32767).astype(np.int16).tobytes())
print("music", round(T, 2), "s · drop at", T_PREIS, "· dark until", T_BEND, "· outro at", T_OUT)
