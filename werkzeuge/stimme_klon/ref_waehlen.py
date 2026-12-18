# Sucht im getrennten Gesangs-Stem das sauberste zusammenhängende Stück als Klon-Vorlage.
# Aufruf: python3 ref_waehlen.py <vocals.wav> <no_vocals.wav> <parakeet-ordner> <ausgabeordner>
# Misst je 50-ms-Fenster: Stimmpegel (Stem) gegen Restpegel (Begleit-Stem) = Trennabstand.
# Wählt Fenster von 8–15 s, die an Satzgrenzen in einer Pause beginnen und enden, mit bestem Trennabstand.
import sys, json, os, numpy as np, soundfile as sf, sherpa_onnx
from scipy.signal import resample_poly

voc_p, acc_p, M, OUT = sys.argv[1:5]
os.makedirs(OUT, exist_ok=True)
v, sr = sf.read(voc_p, dtype="float32"); a, _ = sf.read(acc_p, dtype="float32")
if v.ndim > 1: v = v.mean(1)
if a.ndim > 1: a = a.mean(1)
dur = len(v) / sr
hop = int(0.05 * sr); n = len(v) // hop
rv = np.array([np.sqrt(np.mean(v[i*hop:(i+1)*hop] ** 2)) + 1e-9 for i in range(n)])
ra = np.array([np.sqrt(np.mean(a[i*hop:(i+1)*hop] ** 2)) + 1e-9 for i in range(n)])
dv, da = 20 * np.log10(rv), 20 * np.log10(ra)
print(f"Dauer {dur:.2f}s  Stimme P90 {np.percentile(dv,90):.1f} dB  Begleitung P50 {np.percentile(da,50):.1f} dB  P90 {np.percentile(da,90):.1f} dB")
# Restgeräusch im Stimm-Stem in Pausen (wo Stimme leise ist)
quiet = dv < np.percentile(dv, 90) - 30
print(f"Stimm-Stem in Pausen: P50 {np.median(dv[quiet]) if quiet.any() else float('nan'):.1f} dB  (Anteil Pausenfenster {quiet.mean():.2f})")

rec = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=f"{M}/encoder.int8.onnx", decoder=f"{M}/decoder.int8.onnx",
        joiner=f"{M}/joiner.int8.onnx", tokens=f"{M}/tokens.txt", model_type="nemo_transducer", num_threads=4)
v16 = resample_poly(v, 16000, sr).astype(np.float32)
s = rec.create_stream(); s.accept_waveform(16000, np.concatenate([v16, np.zeros(8000, np.float32)])); rec.decode_stream(s)
r = s.result
words, cur, t0 = [], "", None
for tok, t in zip(r.tokens, r.timestamps):
    if tok.startswith(" ") or tok.startswith("▁") or cur == "":
        if cur: words.append([cur, t0])
        cur, t0 = tok.strip().lstrip("▁"), t
    else:
        cur += tok
if cur: words.append([cur, t0])
# Wortende ≈ Beginn des nächsten Worts; letztes Wort: bis Stimmpegel fällt
for i, w in enumerate(words):
    w.append(words[i + 1][1] if i + 1 < len(words) else dur)
print("TEXT:", r.text)

# Sprechabschnitte aus dem Pegel (Stimme > Schwelle), Pausen ≥ 120 ms
thr = np.percentile(dv, 90) - 26
act = dv > thr
def pause_at(t, need=0.12):
    """Liegt um t eine Pause von mindestens need Sekunden?"""
    i = int(t / 0.05); k = int(need / 0.05)
    lo, hi = max(0, i - k), min(n, i + k + 1)
    run = 0; best = 0
    for j in range(lo, hi):
        run = run + 1 if not act[j] else 0; best = max(best, run)
    return best >= k
# Satzgrenzen: Wörter, die mit . ! ? enden (Parakeet setzt Satzzeichen)
ends = [i for i, w in enumerate(words) if w[0].endswith((".", "!", "?"))]
starts = [0] + [i + 1 for i in ends if i + 1 < len(words)]
cands = []
for si in starts:
    for ei in ends:
        if ei < si: continue
        t_a = words[si][1] - 0.04; t_b = words[ei][2]
        # echtes Ende: letzter Stimm-Frame nach Wortbeginn
        j = int(words[ei][1] / 0.05)
        while j < n and (act[j] or (j + 1 < n and act[j + 1])): j += 1
        t_b = min(t_b, j * 0.05 + 0.05)
        L = t_b - t_a
        if not (7.5 <= L <= 15.5): continue
        i0, i1 = int(max(0, t_a) / 0.05), int(t_b / 0.05)
        seg_v, seg_a = dv[i0:i1], da[i0:i1]
        sp = seg_v > thr
        if sp.sum() < 10: continue
        snr = seg_v[sp] - seg_a[sp]
        cands.append(dict(von=round(max(0, t_a), 2), bis=round(t_b, 2), dauer=round(L, 2),
                          snr_p10=round(float(np.percentile(snr, 10)), 1), snr_med=round(float(np.median(snr)), 1),
                          begl_max=round(float(np.max(seg_a)), 1), pause_vorn=pause_at(max(0, t_a)), pause_hinten=pause_at(t_b),
                          text=" ".join(w[0] for w in words[si:ei + 1])))
cands.sort(key=lambda c: (-(c["pause_vorn"] and c["pause_hinten"]), -c["snr_p10"]))
for c in cands[:8]:
    print(json.dumps(c, ensure_ascii=False))
json.dump(dict(words=words, kandidaten=cands, text=r.text), open(f"{OUT}/ref_analyse.json", "w"), ensure_ascii=False, indent=1)
# Begleitpegel-Verlauf (1-s-Mittel) zum Ansehen
print("Begleitung je Sekunde (dB):", " ".join(f"{np.mean(da[i:i+20]):.0f}" for i in range(0, n, 20)))
print("Stimme   je Sekunde (dB):", " ".join(f"{np.mean(dv[i:i+20]):.0f}" for i in range(0, n, 20)))
