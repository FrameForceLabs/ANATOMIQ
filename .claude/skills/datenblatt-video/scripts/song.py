# Song des Nutzers ausmessen oder unter ein fertiges Video legen (nur zum Messen, der Song kommt nie ins Video).
#   python song.py messen <song>                      Tempo, Lautstärkewechsel auf dem Taktraster, Vorschlag für song.json
#   python song.py probe <song> <projekt> <video>     Bleibt die Stimme mit Song verständlich? Liegen die Wechsel richtig?
import difflib, json, os, subprocess, sys, tempfile
import numpy as np, soundfile as sf
HIER = os.path.dirname(os.path.abspath(__file__)); dB = lambda x: 20 * np.log10(np.sqrt(np.mean(np.square(x))) + 1e-9)
def ton(datei, sr, *vor):
    with tempfile.TemporaryDirectory() as t:
        subprocess.run(["ffmpeg", "-v", "error", "-y", *vor, "-i", datei, "-vn", "-ar", str(sr), "-ac", "1", f"{t}/x.wav"], check=True); return sf.read(f"{t}/x.wav", dtype="float32")[0]

def messen(song):
    from scipy.signal import butter, sosfiltfilt
    sr = 22050; y = ton(song, sr); h = 0.004; n = int(sr * h); h = n / sr
    def huelle(lo, hi):
        x = sosfiltfilt(butter(3, [lo, hi], btype="band", fs=sr, output="sos"), y); k = len(x) // n; return np.sqrt((x[:k * n].reshape(k, n) ** 2).mean(1) + 1e-12)
    ein = 0
    for lo, hi in ((35, 120), (1500, 5000), (6000, 10500)):                         # Bass, Snare, Becken: Anstiege zählen
        l = np.log(huelle(lo, hi) + 1e-4); d = np.zeros_like(l); d[3:] = np.maximum(0, l[3:] - l[:-3]); ein = ein + d / (d.mean() + 1e-9)
    t = np.arange(len(ein)) * h; w = ein - ein.mean(); staerke = lambda b: abs((w * np.exp(-2j * np.pi * t * b / 60)).sum())
    grob = np.arange(70, 180, .05); s = np.array([staerke(b) + .5 * staerke(2 * b) for b in grob]); g = grob[s.argmax()]
    fein = np.arange(g - .1, g + .1, .005); bpm = fein[np.argmax([staerke(b) for b in fein])]
    if abs(bpm - round(bpm)) < .12: bpm = float(round(bpm))
    T = 240 / bpm; k = int(.01 * sr); lv = np.sqrt((y[:len(y) // k * k].reshape(-1, k) ** 2).mean(1)); D = 20 * np.log10(lv + 1e-5)
    c = np.concatenate([[0], np.cumsum(D)]); N = len(D); f = int(T * 100)                 # Pegel ein Takt danach gegen einen Takt davor
    sprung = np.array([(c[min(N, i + f)] - c[i]) / f - (c[i] - c[i - f]) / f if f <= i <= N - f else 0 for i in range(N)])
    kurz = np.array([D[i:i + 12].mean() - D[max(0, i - 30):i].mean() if 30 <= i < N - 12 else 0 for i in range(N)])
    fein_k = int(.002 * sr); F = np.array([np.abs(y[i:i + fein_k]).max() for i in range(0, len(y) - fein_k, fein_k)]); fs = sr / fein_k
    def genau(j):                                                                 # erster Augenblick, in dem der neue Pegel wirklich da ist
        z = j / 100; a, b = int((z - .3) * fs), int((z + .1) * fs)
        if a < 0 or sprung[min(j, N - 1)] < 0: return z
        vor, nach = F[max(0, a - int(.1 * fs)):a].max(), F[int(z * fs):int((z + .3) * fs)].max(); hit = np.nonzero(F[a:b] > vor + .35 * (nach - vor))[0]
        return round((a + hit[0]) / fs, 3) if len(hit) and nach > vor * 1.3 else z
    stellen, q = [], np.abs(sprung).copy()
    while q.max() > 3 and len(stellen) < 14:
        i = int(q.argmax()); a, b = max(0, i - 40), min(N, i + 40); j = a + int(np.argmax(np.sign(sprung[i]) * kurz[a:b])); stellen.append((genau(j), float(sprung[i]))); q[max(0, i - f):i + f] = 0
    laut = [x for x in stellen if x[1] > 0]
    print(f"Tempo {bpm:.2f} Schläge je Minute · 1 Takt = {T:.3f} s · Länge {len(y) / sr:.0f} s")
    if not laut: print("Kein deutlicher Einsatz gefunden. Song ohne Wechsel: Startsekunde frei wählen, auf einen Taktanfang legen."); return
    e0 = max(laut, key=lambda x: x[1])[0]
    print("Wechsel (Takte gezählt ab dem stärksten Einsatz bei %.2f s):" % e0)
    for z, p in sorted(stellen): print(f"  {z:7.2f} s  {'lauter ' if p > 0 else 'leiser '} {p:+5.1f} dB  Takt {(z - e0) / T:+7.2f}")
    print("Vorschläge (Hook 4 Takte vor dem Einsatz, dann laut bis zum nächsten Wechsel nach unten):")
    for z, p in sorted(laut):
        start = z - 4 * T; ab = [round((x - z) / T) for x, d in sorted(stellen) if d < 0 and x > z and abs((x - z) / T - round((x - z) / T)) < .15 and 16 <= (x - z) / T <= 44]
        if start < 0 or not ab: continue
        print("  " + json.dumps({"titel": os.path.splitext(os.path.basename(song))[0], "bpm": round(bpm, 2), "start": round(start, 2), "einsatz": 4, "ruhe": 4 + ab[0]}, ensure_ascii=False) + f"   Stück im Video: laut {4 * T:.1f} s, ruhiger {(4 + ab[0]) * T:.1f} s")
    print("Gewählten Vorschlag nach song.json im Arbeitsordner schreiben (Titel anpassen). Krumme Taktzahlen in der Liste heißen: Tempo oder Einsatz nachprüfen.")

def probe(song, prj, video):
    import re, sherpa_onnx; sys.path.insert(0, f"{HIER}/werkstatt"); from regeln import norm_en
    doc = json.load(open(f"{prj}/sprechertext.json")); mu = doc.get("musik"); T = json.load(open(f"{prj}/tts/timing.json"))
    if not mu: sys.exit("Diese Folge ist ohne Song gebaut.")
    norm = norm_en if doc.get("sprache") == "en" else lambda s: re.sub(r"[^\wäöüß ]", " ", s.lower()).split()
    takt = 240 / mu["bpm"]; W = [mu["einsatz"] * takt, mu["ruhe"] * takt]; sr = 16000; v = ton(video, sr); m = ton(song, sr, "-ss", str(mu["start"]), "-t", "200"); n = min(len(v), len(m)); v, m = v[:n], m[:n]
    M = f"{os.environ.get('WERK') or os.path.expanduser('~/werk')}/tools/parakeet"
    R = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=f"{M}/encoder.int8.onnx", decoder=f"{M}/decoder.int8.onnx", joiner=f"{M}/joiner.int8.onnx", tokens=f"{M}/tokens.txt", model_type="nemo_transducer", num_threads=4)
    stimme = dB(np.concatenate([v[int(s["start"] * sr):int(s["end"] * sr)] for s in T["segments"]])); laut = m[int((W[0] + .5) * sr):int((W[1] - 1) * sr)]
    for g in (0, .15, .2, .3):
        x, sc = v + g * m, []
        for s in T["segments"]:
            a = x[max(0, int((s["start"] - .08) * sr)):int((s["end"] + .12) * sr)]; st = R.create_stream(); st.accept_waveform(sr, np.concatenate([np.zeros(4000, "f"), a, np.zeros(4000, "f")])); R.decode_stream(st)
            sc.append(difflib.SequenceMatcher(None, norm(st.result.text), norm(s["cap"]), autojunk=False).ratio())
        print(f"Song {round(g * 100):2d} %: Verständlichkeit {np.mean(sc):.3f}, schwächste Zeile {min(sc):.3f}" + (f", Song {stimme - dB(g * laut):.0f} dB unter der Stimme" if g else ""))
    for t, w in zip(W, ("lauter", "leiser")):
        a, b = dB(m[int((t - .4) * sr):int((t - .03) * sr)]), dB(m[int(t * sr):int((t + .4) * sr)]); print(f"Wechsel bei {t:.2f} s: vorher {a:.1f}, nachher {b:.1f} dB → " + ("richtig" if (b > a + 3 if w == "lauter" else b < a - 3) else f"NICHT {w}, Startsekunde oder Takte prüfen"))

if __name__ == "__main__":
    {"messen": messen, "probe": probe}[sys.argv[1]](*sys.argv[2:])
