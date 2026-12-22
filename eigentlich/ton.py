# Ton für Eigentlich: Stimme + selbst erzeugte Geräusche, keine Musik.
# python3 ton.py <voice.wav> <klang.json aus render.js> <ziel.wav>
import json, sys, subprocess, re, os
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR = 48000; VOICE, PLAN, ZIEL = sys.argv[1:4]; K = json.load(open(PLAN)); N = int(K["total"] * SR); rng = np.random.default_rng(7)
def tt(d): return np.arange(int(d * SR)) / SR
def flt(x, f, art, o=2): return sosfilt(butter(o, f, btype=art, fs=SR, output="sos"), x)
def bp(x, a, b): return flt(x, [a, b], "band")
def ns(n): return rng.standard_normal(int(n))
def ton(f, t): return np.sin(2 * np.pi * np.cumsum(np.broadcast_to(f, t.shape)) / SR)
def weich(x, a=.005, b=.02): n, m = int(a * SR), int(b * SR); x = x.copy(); x[:n] *= np.linspace(0, 1, n); x[-m:] *= np.linspace(1, 0, m); return x
def reihe(d, zeiten, f):                                    # viele kleine Geräusche nacheinander
    o = np.zeros(int(d * SR))
    for z in zeiten:
        g = f(); i = int(z * SR); g = g[:max(0, len(o) - i)]; o[i:i + len(g)] += g
    return o
def plus(a, b): o = np.zeros(max(len(a), len(b))); o[:len(a)] += a; o[:len(b)] += b; return o
def klopf(f0, d=.25, dec=.05, hell=.5): t = tt(d); return ton(f0 * (1 + 1.2 * np.exp(-t / .012)), t) * np.exp(-t / dec) + hell * bp(ns(len(t)), 500, 3500) * np.exp(-t / .008)
def wisch(d=.35, a=500, b=3500): t = tt(d); return bp(ns(len(t)), a, b) * np.sin(np.pi * t / d) ** 2
def klick(f=3000, dec=.004): t = tt(.05); return bp(ns(len(t)), f * .6, min(f * 1.7, 20000)) * np.exp(-t / dec)
def taste(): return klick(rng.uniform(1700, 2600), .006) + .5 * klopf(rng.uniform(170, 220), .05, .012, 0)
def glocke(f, d=.7, dec=.18): t = tt(d); return (ton(f, t) + .35 * ton(2.76 * f, t) * np.exp(-t / .05)) * np.exp(-t / dec) * np.clip(t / .002, 0, 1)
def seufzer():                                              # Luftstrom mit fallenden Formanten: Haaach
    d = 1.25; t = tt(d); x = t / d; n = ns(len(t)); o = np.zeros(len(t)); b = int(.02 * SR); w = np.hanning(2 * b)
    for i in range(0, len(t) - 2 * b, b):
        u = i / len(t); s = n[max(0, i - b):i + 2 * b]
        g = bp(s, 780 - 260 * u, 1150 - 380 * u) + .55 * bp(s, 1500 - 420 * u, 2100 - 600 * u) + .16 * bp(s, 3200, 6000)
        o[i:i + 2 * b] += g[-2 * b:] * w
    f = 215 - 75 * x; st = sum(ton(f * k, t) / k ** 1.4 for k in range(1, 7)); st = flt(st, 1100, "low")
    return (o + .1 * st * np.clip(1 - x * 1.4, 0, 1)) * np.clip(t / .16, 0, 1) * (1 - x) ** 1.3
def herz():
    s = lambda: klopf(52, .3, .07, .05); return reihe(1.9, [0, .24, .95, 1.19], s)
E = {
 "knack": lambda: reihe(.4, [0, .035], lambda: plus(klick(2200, .012), .7 * klopf(120, .2, .03))),
 "wisch": wisch, "plopp": lambda: ton(300 + 650 * np.exp(-tt(.12) / .012), tt(.12)) * np.exp(-tt(.12) / .035),
 "flackern": lambda: reihe(.7, [0, .09, .2], lambda: klick(4200, .003)) + weich(ton(100, tt(.7)) + .6 * ton(200, tt(.7)) + .4 * ton(400, tt(.7)), .2, .3) * .16,
 "treffer": lambda: klopf(74, .5, .12, .6), "zettel": lambda: reihe(.45, [0], lambda: wisch(.16, 1500, 7000)) + reihe(.45, [.08], lambda: klopf(190, .2, .03, .5)),
 "laufen": lambda: reihe(1.6, np.arange(0, 1.5, .24), lambda: klopf(rng.uniform(80, 100), .15, .03, .8)), "fenster": lambda: reihe(1.4, .1 + np.sort(rng.random(16)) * 1.0, lambda: klick(rng.uniform(2000, 3800), .005)),
 "kette": lambda: reihe(.9, np.arange(0, .85, .045), lambda: klick(4500, .003) * rng.uniform(.6, 1)), "bremse": lambda: weich(ton(1500 + 260 * tt(.38) / .38 + 25 * np.sin(2 * np.pi * 38 * tt(.38)), tt(.38)), .04, .1) * .5 + wisch(.38, 1200, 5000),
 "sturz": lambda: reihe(1.5, [0], lambda: klopf(66, .5, .1, 1.1)) + reihe(1.5, [.05, .17, .32, .5, .74], lambda: glocke(rng.uniform(900, 2300), .5, .09) * .45) + reihe(1.5, [.05], lambda: wisch(.5, 700, 5000) * .7),
 "seufzer": seufzer, "schlag": lambda: np.tanh(1.5 * klopf(62, .4, .1, .9)), "aermel": lambda: wisch(.5, 900, 5000) * (.6 + .4 * np.sin(tt(.5) * 60)),
 "piep": lambda: reihe(.7, [0, .2, .4], lambda: weich(ton(2100, tt(.09)))), "tuerauf": lambda: reihe(.9, [0, .05], lambda: klick(1500, .012) * 1.3) + reihe(.9, [.12], lambda: weich(np.sign(ton(95 + 45 * tt(.6), tt(.6))) * .12, .1, .2)),
 "tuerzu": lambda: reihe(.8, [0], lambda: klopf(70, .5, .1, 1)) + reihe(.8, [.06], lambda: klick(1400, .012)), "senden": lambda: weich(ton(520 + 900 * tt(.16) / .16, tt(.16)), .01, .08) * .7,
 "frost": lambda: reihe(1.2, [0, .07, .15, .24, .36], lambda: glocke(rng.uniform(2300, 4200), .7, .2) * .6), "stempel": lambda: np.tanh(1.4 * klopf(92, .35, .08, 1)),
 "papier": lambda: reihe(.6, [0, .16, .27], lambda: wisch(.2, 2000, 9000)), "stift": lambda: wisch(.36, 1800, 7000) * (.6 + .4 * np.sin(tt(.36) * 190)),
 "nachricht": lambda: reihe(.9, [0], lambda: glocke(988)) + reihe(.9, [.1], lambda: glocke(1319)), "tippen": lambda: reihe(2.0, np.cumsum(rng.uniform(.06, .13, 19)), taste), "tippenkurz": lambda: reihe(.5, np.arange(0, .42, .07), taste),
 "loeschen": lambda: reihe(1.1, np.arange(0, 1, .045), lambda: klick(2900, .004)), "scrollen": lambda: reihe(2.8, np.cumsum(np.linspace(.03, .2, 23))[:23], lambda: klick(3400, .003)),
 "schalter": lambda: reihe(.3, [0, .045], lambda: plus(klick(2000, .008), .4 * klopf(150, .1, .02, 0))), "dunkel": lambda: weich(ton(70 - 22 * tt(1.6) / 1.6, tt(1.6)) + .5 * flt(ns(1.6 * SR), 160, "low"), .5, .8),
 "klirr": lambda: reihe(.8, [0, .03], lambda: glocke(rng.uniform(2500, 3300), .7, .11) + .4 * glocke(rng.uniform(4200, 5200), .7, .06)), "schrubben": lambda: reihe(1.3, np.arange(0, 1.1, .2), lambda: wisch(.2, 1200, 6500)), "tropfen": lambda: reihe(.9, [0], lambda: weich(ton(900 + 900 * tt(.09) / .09, tt(.09)), .002, .05)) + reihe(.9, [.04], lambda: glocke(1500, .6, .08) * .3),
 "vogel": lambda: reihe(1.5, [0, .16, .32, .8, .95], lambda: weich(ton(3000 + 900 * np.sin(2 * np.pi * 14 * tt(.12)), tt(.12)), .02, .05)), "rollen": lambda: weich(bp(ns(2.4 * SR), 120, 900) * (.65 + .35 * np.sign(np.sin(tt(2.4) * 2 * np.pi * 9))), .2, .9), "zaehlen": lambda: reihe(1.5, np.arange(0, 1.3, .32), lambda: plus(klick(2300, .01), .5 * klopf(210, .12, .02, 0))),
 "knarren": lambda: weich(flt(np.sign(ton(62 + 40 * tt(.8), tt(.8))), [300, 1400], "band"), .1, .3), "seilfall": lambda: plus(wisch(.4, 400, 2500), np.pad(klopf(95, .3, .06, .7), (int(.2 * SR), 0))),
 "vibrieren": lambda: reihe(2.2, [0, .75, 1.5], lambda: weich((ton(155, tt(.5)) + .5 * ton(310, tt(.5)) + .3 * ton(465, tt(.5))) * (.7 + .3 * np.sin(tt(.5) * 2 * np.pi * 26)), .03, .06)), "vibkurz": lambda: weich((ton(155, tt(.55)) + .5 * ton(310, tt(.55)) + .3 * ton(465, tt(.55))) * (.7 + .3 * np.sin(tt(.55) * 2 * np.pi * 26)), .03, .06),
 "platsch": lambda: plus(wisch(.5, 500, 4000), np.pad(reihe(.5, [0, .09, .2], lambda: weich(ton(500 + 700 * tt(.08) / .08, tt(.08)), .005, .04) * .5), (int(.1 * SR), 0))), "ticken": lambda: reihe(1.7, np.arange(0, 1.6, .11), lambda: klick(2600, .008)), "stille": lambda: weich(ton(110 * np.exp(-tt(.9) * 1.4), tt(.9)), .02, .5),
 # Geschichten (Folge 4 bis 8)
 "zisch": lambda: bp(ns(1.1 * SR), 2500, 9000) * np.exp(-tt(1.1) / .35) * np.clip(tt(1.1) / .02, 0, 1), "blubb": lambda: reihe(1.2, np.sort(rng.random(7)) * .9, lambda: weich(ton(rng.uniform(180, 320) + 500 * tt(.1) / .1, tt(.1)), .005, .05)),
 "sprung": lambda: weich(ton(170 + 420 * (tt(.28) / .28) ** 2, tt(.28)), .01, .1) * .8 + .3 * wisch(.28, 500, 3000), "donner": lambda: flt(ns(2.6 * SR), 220, "low") * np.exp(-tt(2.6) / .7) * np.clip(tt(2.6) / .03, 0, 1) * (1 + .6 * np.sin(tt(2.6) * 23)),
 "krach": lambda: reihe(1.6, [0, .06, .1, .19, .24, .33, .42], lambda: plus(klick(rng.uniform(900, 2400), .02), klopf(rng.uniform(90, 200), .2, .04, 1))) + reihe(1.6, [.75], lambda: 1.6 * klopf(48, .7, .2, .9)), "stein": lambda: plus(klopf(150, .22, .035, 1), .5 * klick(2600, .015)),
 "abbruch": lambda: reihe(1.2, [0, .04], lambda: plus(klick(1700, .03), klopf(120, .3, .05, 1))) + reihe(1.2, [.35, .52, .63, .7], lambda: .35 * klick(rng.uniform(2000, 3600), .012)), "fluegel": lambda: reihe(1.5, [0, .45, .9], lambda: wisch(.36, 160, 1100)), "boe": lambda: weich(bp(ns(2.2 * SR), 250, 1100) * np.sin(np.pi * tt(2.2) / 2.2) ** 2, .1, .3),
 "galopp": lambda: reihe(1.9, [a + b for a in (0, .46, .92, 1.38) for b in (0, .1, .2)], lambda: klopf(rng.uniform(75, 105), .16, .035, .9)), "metall": lambda: reihe(1.3, [0], lambda: sum(glocke(f, 1.3, d) * a for f, d, a in ((410, .3, 1), (1130, .22, .7), (2270, .16, .5), (3900, .1, .4)))), "schnitt": lambda: plus(wisch(.16, 3000, 11000), .35 * glocke(3300, .5, .12)),
 "druck": lambda: weich(flt(np.sign(ton(44 + 26 * tt(1.1), tt(1.1))), [120, 800], "band") * (.6 + .4 * np.sin(tt(1.1) * 50)), .15, .3), "riss": lambda: reihe(.35, [0], lambda: wisch(.14, 1800, 9000)) + reihe(.35, [.1], lambda: .4 * klick(1800, .01)), "zug": lambda: weich(bp(ns(1.6 * SR), 300, 2400) * (tt(1.6) / 1.6) ** 2.2, .1, .03),
 "umblaettern": lambda: reihe(.3, [0], lambda: wisch(.18, 1500, 7000)) + reihe(.3, [.13], lambda: .6 * klopf(230, .1, .02, .8)), "massband": lambda: weich(bp(ns(.7 * SR), 2500, 8000) * (.5 + .5 * np.sign(np.sin(tt(.7) * 2 * np.pi * 42))), .03, .06), "giessen": lambda: weich(bp(ns(1.8 * SR), 700, 5200) * (.7 + .3 * rng.random(int(1.8 * SR))), .2, .5),
 "herz": herz, "schritt": lambda: reihe(.8, [0, .36], lambda: klopf(88, .2, .04, .7)),
}
# Spitzenpegel je Geräusch in dB, dazu überall +4; die Stimme liegt bei -3 dB
DB = dict(knack=-12, wisch=-22, plopp=-17, flackern=-18, treffer=-10, zettel=-17, laufen=-15, fenster=-18, kette=-22, bremse=-19, sturz=-8, seufzer=-12, schlag=-9, aermel=-20, piep=-23, tuerauf=-17, tuerzu=-9, senden=-20, frost=-21, stempel=-10, papier=-20, stift=-18, nachricht=-16, tippen=-17, tippenkurz=-17, loeschen=-19, scrollen=-21, schalter=-13, dunkel=-15, herz=-9, schritt=-15, klirr=-15, schrubben=-19, tropfen=-15, vogel=-22, rollen=-19, zaehlen=-16, knarren=-20, seilfall=-13, vibrieren=-13, vibkurz=-13, platsch=-16, ticken=-17, stille=-14, zisch=-18, blubb=-17, sprung=-15, donner=-8, krach=-6, stein=-9, abbruch=-8, fluegel=-16, boe=-17, galopp=-13, metall=-18, schnitt=-16, druck=-15, riss=-16, zug=-18, umblaettern=-18, massband=-20, giessen=-22)
spur = np.zeros((N, 2)); raum = np.zeros((N, 2))
for c in K["effekte"]:
    g = E[c["art"]](); g = g / np.abs(g).max() * 10 ** ((DB[c["art"]] + 4) / 20) * c["laut"]; i = int(c["t"] * SR); g = g[:max(0, N - i)]; p = rng.uniform(-.2, .2)
    spur[i:i + len(g)] += np.stack([g * (1 - max(0, p)), g * (1 + min(0, p))], 1)
def raumton(art, n):                                        # leise Umgebung je Szene (RMS in dB)
    t = np.arange(n) / SR; w = [ns(n), ns(n)]; f = {"strasse": (90, 500, -42), "roentgen": (100, 240, -46), "praxis": (200, 900, -50), "nacht": (150, 700, -47), "abend": (300, 2500, -47), "kueche": (120, 700, -46), "laptop": (400, 1600, -48), "kopf": (50, 170, -40), "lampe": (90, 260, -46), "still": (150, 700, -54), "bad": (300, 1400, -50), "garten": (400, 2600, -46), "uhr": (150, 700, -52), "see": (200, 1100, -42), "wohnzimmer": (100, 500, -48), "kochen1": (90, 400, -50), "kochen2": (90, 500, -45), "kochen3": (90, 700, -40), "sturm": (130, 900, -33), "wind": (200, 1000, -40), "buero": (100, 400, -47)}[art]
    o = np.stack([bp(x, f[0], f[1]) for x in w], 1); o *= 10 ** (f[2] / 20) / np.sqrt((o ** 2).mean() + 1e-12)
    if art == "strasse": o += (.011 * flt(np.sign(ton(np.where((t % 1.5) < .75, 440, 585), t)), 900, "low"))[:, None]      # Martinshorn, weit weg
    if art.startswith("kochen"):                                                                                               # je heißer, desto dichter die Blasen
        q = int(art[-1]); o += reihe(n / SR + 1, np.sort(rng.random(int(n / SR * (3, 9, 22)[q - 1]))) * n / SR, lambda: weich(ton(rng.uniform(150, 300) + 420 * tt(.08) / .08, tt(.08)), .005, .04))[:n, None] * (.012, .018, .026)[q - 1]
    if art in ("sturm", "wind"): o *= (.62 + .38 * np.sin(2 * np.pi * t / 2.7 + np.sin(t * .9)))[:, None]
    if art == "see": o *= (.6 + .4 * np.sin(2 * np.pi * t / 3.4))[:, None]                                                     # Wellen
    if art in ("uhr", "wohnzimmer"): o += reihe(n / SR + 1, np.arange(.1, n / SR, .5), lambda: klick(2100, .006))[:n, None] * (.03 if art == "uhr" else .012)
    if art == "kueche": o += reihe(n / SR + 1, np.arange(.2, n / SR, 1.0), lambda: klick(2400, .006))[:n, None] * .02          # Küchenuhr
    if art in ("lampe", "roentgen"): o += (.0025 * (ton(100., t) + .5 * ton(200., t)))[:, None]
    return o
bl = int(.12 * SR); i = 0; S = K["schnitte"]
while i < len(S):                                           # gleiche Umgebung über mehrere Schnitte durchlaufen lassen
    j = i
    while j + 1 < len(S) and S[j + 1]["raum"] == S[i]["raum"]: j += 1
    a, b = int(S[i]["von"] * SR), min(N, int(S[j]["bis"] * SR) + bl); r = raumton(S[i]["raum"], b - a); h = np.ones(b - a); h[:bl] = np.linspace(0, 1, bl); h[-bl:] = np.minimum(h[-bl:], np.linspace(1, 0, bl)); raum[a:b] += r * h[:, None]; i = j + 1
v, sr = sf.read(VOICE); assert sr == SR and v.ndim == 1; v = np.pad(v, (0, max(0, N - len(v))))[:N]; v *= 10 ** (-3 / 20) / np.abs(v).max()
h = np.convolve(np.abs(v), np.ones(4800) / 4800, "same"); duck = 1 - .35 * np.clip(h / .05, 0, 1)                             # Geräusche unter der Stimme etwas leiser
mix = v[:, None] + spur * duck[:, None] + raum; aus = int(.4 * SR); mix[-aus:] *= np.linspace(1, 0, aus)[:, None]
tmp = ZIEL + ".roh.wav"; sf.write(tmp, mix, SR, subtype="FLOAT")
def lufs(p): return json.loads(re.search(r"\{[^{}]*\}\s*$", subprocess.run(["ffmpeg", "-hide_banner", "-i", p, "-af", "loudnorm=I=-14:TP=-1.5:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr).group())
gain = -14 - float(lufs(tmp)["input_i"])
for _ in range(3):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp, "-af", f"volume={gain:.2f}dB,alimiter=limit=0.80:attack=4:release=60:level=disabled", "-ar", str(SR), "-c:a", "pcm_s16le", ZIEL], check=True); m = lufs(ZIEL); gain += -14 - float(m["input_i"])
os.remove(tmp); R = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
print("Lautheit", m["input_i"], "LUFS, Spitze", m["input_tp"], "dBTP | Stimme", round(R(v), 1), "Effekte", round(R(spur), 1), "Raum", round(R(raum), 1), "dB")
