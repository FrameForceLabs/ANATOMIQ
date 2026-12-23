# Song des Nutzers unter ein fertiges Video legen. Stimme, Geräusche und Bild bleiben, wie sie sind.
#   python mit_song.py <song> <projekt> [--abstand 10] [--ziel datei.mp4] [--quelle video.mp4] [--pruefen]
# Startstelle, Tempo, „einsatz“ und „ruhe“ stehen im Feld „musik“ des Sprechertexts. --abstand: so viele dB liegt der laute Teil unter der Stimme.
import argparse, difflib, json, os, re, subprocess, sys, tempfile
import numpy as np, soundfile as sf
ap = argparse.ArgumentParser(); ap.add_argument("song"); ap.add_argument("prj"); ap.add_argument("--abstand", type=float, default=10)
ap.add_argument("--ziel"); ap.add_argument("--quelle"); ap.add_argument("--pruefen", action="store_true"); A = ap.parse_args()
PRJ = os.path.abspath(A.prj); VID = os.path.basename(PRJ); Q = A.quelle or f"{PRJ}/out/{VID}_tiktok.mp4"; Z = A.ziel or f"{PRJ}/out/{VID}_song.mp4"
DOC = json.load(open(f"{PRJ}/sprechertext.json")); MU = DOC.get("musik"); SEG = json.load(open(f"{PRJ}/tts/timing.json"))["segments"]
if not MU: sys.exit("Diese Folge ist ohne Song gebaut.")
SR = 48000; TAKT = 240 / MU["bpm"]; E, R = MU["einsatz"] * TAKT, MU["ruhe"] * TAKT
tmp = tempfile.TemporaryDirectory(); T = tmp.name
def ff(*a): return subprocess.run(["ffmpeg", "-hide_banner", "-y", *a], capture_output=True, text=True, check=True).stderr
def lade(d, *vor, sr=SR, ch=2):
    ff(*vor, "-i", d, "-vn", "-ar", str(sr), "-ac", str(ch), "-c:a", "pcm_f32le", f"{T}/x.wav"); return sf.read(f"{T}/x.wav", dtype="float32", always_2d=True)[0]
dB = lambda x: 10 * np.log10(np.mean(np.square(x)) + 1e-12)
def glatt(g, vor, nach, h):                     # Regler: schnell runter (vor), langsam wieder hoch (nach)
    o = np.empty_like(g); s = g[0]; a, b = np.exp(-h / vor), np.exp(-h / nach)
    for i, x in enumerate(g): k = a if x < s else b; s = k * s + (1 - k) * x; o[i] = s
    return o
v = lade(Q); n = len(v); t = np.arange(n) / SR
m = lade(A.song, "-ss", f"{MU['start']:.3f}", "-t", f"{n / SR + 1:.3f}")[:n]
sprich = np.zeros(n, bool)
for s in SEG: sprich[int(s["start"] * SR):int(s["end"] * SR)] = True
i0, i1 = int((E + .5) * SR) if E > 0 else 0, int((R - 1) * SR)
grund = dB(v[sprich]) - A.abstand - dB(m[i0:i1])
# leise Teile des Songs etwas anheben, damit er auch im Hook hörbar ist; der Sprung am Einsatz bleibt deutlich
reg = np.full(n, 0.0); reg[t < E - .02] = 6; reg[t >= R] = 3
# in Sprechpausen 3 dB lauter
h = .01; k = int(SR * h); ruf = np.array([0.0 if sprich[i:i + k].any() else 3.0 for i in range(0, n, k)]); duck = np.interp(t, np.arange(len(ruf)) * h, glatt(ruf, .06, .35, h))
aus = np.clip((n / SR - t) / 2.0, 0, 1) ** 1.5; ein = np.clip(t / .15, 0, 1)
m = m * (10 ** ((grund + reg + duck) / 20) * aus * ein)[:, None]
sf.write(f"{T}/mix.wav", v + m, SR, subtype="FLOAT")
miss = lambda d: json.loads(re.findall(r"\{[^{}]*\"input_i\"[^{}]*\}", ff("-i", d, "-vn", "-af", "loudnorm=I=-14:TP=-1.5:print_format=json", "-f", "null", "-"), re.S)[-1])
gain = -14 - float(miss(f"{T}/mix.wav")["input_i"])
ff("-i", Q, "-i", f"{T}/mix.wav", "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-af", f"volume={gain + .2:.2f}dB,aresample=192000,alimiter=limit=0.70:attack=4:release=60:level=disabled,aresample=48000",
   "-c:a", "aac", "-b:a", "192k", "-t", f"{n / SR:.3f}", "-movflags", "+faststart", Z)
e = miss(Z); r = {"folge": VID, "song_start": MU["start"], "laut_ab": round(E, 2), "ruhig_ab": round(R, 2), "abstand_db": A.abstand, "lufs": float(e["input_i"]), "spitze": float(e["input_tp"]), "mb": round(os.path.getsize(Z) / 1e6, 1)}
# Wechsel im fertigen Video am Bass messen: dort ist kaum Stimme
from scipy.signal import butter, sosfiltfilt
f = lade(Z, ch=1, sr=8000)[:, 0]; b = sosfiltfilt(butter(4, 110, "lowpass", fs=8000, output="sos"), f); L = lambda x, y: dB(b[max(0, int(x * 8000)):int(y * 8000)])
if E > 0: r["sprung_laut_db"] = round(L(E, E + 1.6) - L(E - 1.6, E - .05), 1)
r["sprung_ruhig_db"] = round(L(R, R + 1.6) - L(R - 1.6, R - .05), 1); r["laenge"] = [round(n / SR, 2), round(len(f) / 8000, 2)]
if A.pruefen:
    import sherpa_onnx; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); from regeln import norm_en
    norm = norm_en if DOC.get("sprache") == "en" else lambda s: re.sub(r"[^\wäöüß ]", " ", s.lower()).split()
    M = f"{os.environ.get('WERK') or os.path.expanduser('~/werk')}/tools/parakeet"
    P = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=f"{M}/encoder.int8.onnx", decoder=f"{M}/decoder.int8.onnx", joiner=f"{M}/joiner.int8.onnx", tokens=f"{M}/tokens.txt", model_type="nemo_transducer", num_threads=2)
    x = lade(Z, ch=1, sr=16000)[:, 0]; sc = []
    for s in SEG:
        a = x[max(0, int((s["start"] - .08) * 16000)):int((s["end"] + .12) * 16000)]; st = P.create_stream(); st.accept_waveform(16000, np.concatenate([np.zeros(4000, "f"), a, np.zeros(4000, "f")])); P.decode_stream(st)
        sc.append((round(difflib.SequenceMatcher(None, norm(st.result.text), norm(s["cap"]), autojunk=False).ratio(), 3), s["id"], st.result.text))
    r["verstaendlich"] = round(float(np.mean([c[0] for c in sc])), 3); r["schwaechste"] = min(sc)
print(json.dumps(r, ensure_ascii=False))
