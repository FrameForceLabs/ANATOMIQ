# untertitel.py <NN> <ziel.srt>: Untertiteldatei aus timing.js, ein Eintrag je Satz (lange Sätze geteilt)
import json, os, re, sys
T = json.loads(re.sub(r"^window\.TIMING=|;\s*$", "", open(f"{os.path.dirname(os.path.abspath(__file__))}/folge{sys.argv[1]}/timing.js").read()))
z = lambda s: "%02d:%02d:%02d,%03d" % (s // 3600, s // 60 % 60, s % 60, round(s % 1 * 1000) % 1000)
E = []
for g in T["segments"]:
    q = []
    for i, (w, a, b) in enumerate(g["words"]):
        q.append((w, a, b)); rest = len(g["words"]) - i - 1; l = len(" ".join(x[0] for x in q))
        if re.search(r"[.!?:]“?,?$", w) or not rest or (l > 34 and rest > 1): E.append([q[0][1], q[-1][2], " ".join(x[0] for x in q)]); q = []
for i, e in enumerate(E): e[1] = min(e[1] + .35, E[i + 1][0] - .02) if i + 1 < len(E) else e[1] + .8
open(sys.argv[2], "w").write("\n".join(f"{i}\n{z(a)} --> {z(b)}\n{t}\n" for i, (a, b, t) in enumerate(E, 1)))
