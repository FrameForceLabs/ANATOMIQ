# Legt die gesprochenen Zeilen auf das Taktraster eines Songs, den der Nutzer später selbst unter das Video legt.
# sprechertext.json bekommt dafür das Feld "musik":
#   {"titel": "…", "bpm": 148, "start": 45.413,           Sekunde im Song, an der das Video beginnt (muss ein Taktanfang sein)
#    "einsatz": 4, "ruhe": 36,                            Takte ab Videobeginn: Song wird laut / wieder leise
#    "anker": {"a1": 4, "d1": 36}}                        diese Zeilen beginnen genau auf diesem Takt
# Regeln: Neue Szenen beginnen auf einem Taktanfang oder der Taktmitte, alle anderen Zeilen auf einer Achtel.
# Zwischen zwei Ankern wird das Sprechtempo leicht angepasst (Tonhöhe bleibt), übrige Zeit wandert in die Pausen vor neuen Szenen.
import math
VOR = 0.04                                  # so viel Stille lässt stimme.py vor dem ersten Laut
TEMPO = [1 + s * k / 100 for k in range(0, 15) for s in (1, -1) if k and (s > 0 or k <= 4) or (k == 0 and s > 0)]

def raster(musik):
    schlag = 60 / float(musik["bpm"]); return schlag, 4 * schlag, schlag / 2      # Schlag, Takt, Achtel

def legen(zeilen, dauern, musik):
    """zeilen: Sprechertext-Zeilen, dauern: Sekunden je Zeile. Rückgabe: (Startzeiten der Aufnahmen, Tempo je Zeile, Gesamtlänge, Hinweise)."""
    schlag, takt, achtel = raster(musik); n = len(zeilen); anker = {i: int(round(musik["anker"][z["id"]] * 8)) for i, z in enumerate(zeilen) if z["id"] in musik.get("anker", {})}
    neu = [i == 0 or z["scene"] != zeilen[i - 1]["scene"] for i, z in enumerate(zeilen)]
    grenzen = [0] + sorted(a for a in anker if a) + [n]; pos, tempo, hin = [0] * n, [1.0] * n, []
    def pause(i):                                                                 # kleinste Pause vor Zeile i
        v = zeilen[i - 1]; p = .22 if neu[i] else .12 if v["text"].rstrip().endswith((".", "!", "?", ":")) else .06
        return p + float(v.get("hold", 0))
    def block(a, b, f, extra, start):
        P = [start]
        for i in range(a + 1, b):
            t = P[-1] * achtel + dauern[i - 1] / f + pause(i); k = math.ceil(t / achtel - 1e-6) + extra.get(i, 0)
            P.append(math.ceil(k / 4) * 4 if neu[i] else k)
        e = P[-1] * achtel + dauern[b - 1] / f + (pause(b) if b < n else 0)
        return P, e
    for a, b in zip(grenzen, grenzen[1:]):
        start = anker.get(a, 0 if a else 1); ziel = anker.get(b) if b < n else None
        if ziel is None: f = 1.0; P, _ = block(a, b, f, {}, start)
        else:
            gut = [(f, *block(a, b, f, {}, start)) for f in TEMPO]; gut = [x for x in gut if x[2] <= ziel * achtel + 1e-6]
            if not gut:
                f = max(TEMPO); P, e = block(a, b, f, {}, start); hin.append(f"zu lang: {zeilen[a]['id']} bis {zeilen[b - 1]['id']} um {e - ziel * achtel:.1f} s, Text kürzen")
                d = math.ceil((e - ziel * achtel) / achtel); 
                for i in [i for i in anker if i >= b]: anker[i] += math.ceil(d / 8) * 8
            else:
                f, P, e = min(gut, key=lambda x: abs(x[0] - 1)); extra = {}
                # übrige Achtel verteilen: neue Szenen auf volle Takte, dann reihum auf die Pausen vor Sätzen (höchstens 2 Achtel je Pause)
                def probe(x):
                    Q, q = block(a, b, f, x, start); return (Q, q) if q <= ziel * achtel + 1e-6 else None
                for i in range(a + 1, b):
                    if neu[i] and P[i - a] % 8:
                        x = {**extra, i: extra.get(i, 0) + 4}; r = probe(x)
                        if r and not r[0][i - a] % 8: extra, (P, e) = x, r
                for _ in range(2):
                    for i in sorted(range(a + 1, b), key=lambda i: not neu[i]):
                        if not neu[i] and probe({**extra, i: extra.get(i, 0) + 1}): extra = {**extra, i: extra.get(i, 0) + 1}; P, e = probe(extra)
                if ziel * achtel - e > 1.2: hin.append(f"zu kurz: vor {zeilen[b]['id']} bleiben {ziel * achtel - e:.1f} s Pause")
        for i, p in zip(range(a, b), P): pos[i], tempo[i] = p, f
    starts = [p * achtel - VOR for p in pos]
    ende = starts[-1] + dauern[-1] / tempo[-1] + 2.4
    halb = takt / 2; return starts, tempo, math.ceil(ende / halb - .15) * halb, hin      # Schluss auf einem halben Takt: sonst bis zu 4 s Stille am Ende

def fuer_timing(musik):
    """Angaben für die Animation (timing.js → TIMING.takt)."""
    schlag, takt, _ = raster(musik); return {"schlag": round(schlag, 6), "einsatz": round(musik["einsatz"] * takt, 4) if musik.get("einsatz") is not None else None, "ruhe": round(musik["ruhe"] * takt, 4) if musik.get("ruhe") else None}
