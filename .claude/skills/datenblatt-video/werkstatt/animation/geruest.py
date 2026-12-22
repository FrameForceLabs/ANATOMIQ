#!/usr/bin/env python3
# Gerüst für ein neues Video im Stil „Datenblatt Körper“.
#   python3 geruest.py --prj <projektordner> [--nr 07] [--force]
# Erwartet im Projektordner: sprechertext.json (aus der Redaktion) und tts/timing.json (vom Agenten Stimme).
# Legt <prj>/web/ an: Engine-Dateien, timing.js, config.js, plan.json und – falls noch nicht vorhanden – cells.js
# mit einer lauffähigen Grundfassung (Tafeln, Kamera, Abschnitte, Merke, Quellen). Der Agent Animation ersetzt
# danach die Platzhalter in cells.js durch echte Zeichnungen (siehe ANIMATION.md, STIL.md, API.md).
import argparse, json, math, os, re, shutil

HERE = os.path.dirname(os.path.abspath(__file__))
ENGINE = os.path.join(HERE, "engine")
ap = argparse.ArgumentParser()
ap.add_argument("--prj", required=True)
ap.add_argument("--nr", default="")
ap.add_argument("--zeiten", default="", help="andere Zeitdatei als tts/timing.json (z. B. geschätzte Zeiten, solange die Stimme noch rechnet)")
ap.add_argument("--force", action="store_true", help="cells.js und config.js überschreiben")
A = ap.parse_args()
PRJ = os.path.abspath(A.prj)
DOC = json.load(open(f"{PRJ}/sprechertext.json"))
TM = json.load(open(A.zeiten or f"{PRJ}/tts/timing.json"))
SEG = {s["id"]: s for s in TM["segments"]}
WEB = f"{PRJ}/web"
os.makedirs(WEB, exist_ok=True)

# ---------- Engine kopieren (immer aktuell aus der Werkstatt) ----------
for f in ["engine.js", "lib.js", "kit.js", "kit_lab.js", "kit_bib.js", "index.html", "paper.png", "render.js",
          "export_sfx.js", "pruefen.js", "_server.js"]:
    shutil.copy2(f"{ENGINE}/{f}", f"{WEB}/{f}")
shutil.copytree(f"{ENGINE}/fonts", f"{WEB}/fonts", dirs_exist_ok=True)
open(f"{WEB}/timing.js", "w").write("window.TIMING=" + json.dumps(TM, ensure_ascii=False) + ";\n")

js = lambda s: json.dumps(s, ensure_ascii=False)
clean = lambda w: re.sub(r"[.,:;!?–„“\"()]", "", w)

# ---------- feste Texte im Bild ----------
EN = DOC.get("sprache") == "en"
TX = dict(merke="REMEMBER", quellen="SOURCES", auswahl="SOURCES (SELECTION)", blatt="DATA SHEET", kanal="DATENBLATT KÖRPER · EPISODE", teil="Part", meinung="What do you think?",
          komm="!{↓ Comments}", cta="NEXT VIDEO · YOU DECIDE", disc="For education only · not medical advice") if EN else \
     dict(merke="MERKE", quellen="QUELLEN", auswahl="QUELLEN (AUSWAHL)", blatt="DATENBLATT", kanal="DATENBLATT KÖRPER · FOLGE", teil="Teil", meinung="Deine Meinung?",
          komm="!{↓ Kommentare}", cta="NÄCHSTES VIDEO · DU ENTSCHEIDEST", disc="Nur Aufklärung · keine Anleitung · kein Arztersatz")

# ---------- Zeilen je Szene ----------
ZEILEN = [z for z in DOC["zeilen"] if z["id"] in SEG]
SZ = {s["scene"]: s for s in DOC.get("szenen", [])}
scenes = []
for z in ZEILEN:
    if not scenes or scenes[-1]["scene"] != z["scene"]:
        scenes.append({"scene": z["scene"], "lines": []})
    scenes[-1]["lines"].append(z)
dur = lambda z: SEG[z["id"]]["end"] - SEG[z["id"]]["start"]

# ---------- Tafeln planen: Hook = 1 Tafel, je Abschnitt Tafeln mit ≤ 3 Zeilen / ≤ 24 s, Schluss = Merke + Quellen ----------
cells = []
def add_cell(scene, lines, role):
    cells.append({"scene": scene, "lines": [z["id"] for z in lines], "role": role})
last = scenes[-1]
cta_line = last["lines"][-1] if "?" in last["lines"][-1]["text"] and len(last["lines"]) > 1 else None
for k, sc in enumerate(scenes):
    ls = sc["lines"]
    if k == 0:
        add_cell(sc["scene"], ls, "hook"); continue
    if sc is last:
        body = ls[:-1] if cta_line else ls
        if body: add_cell(sc["scene"], body, "merke")
        if cta_line: add_cell(sc["scene"], [cta_line], "quellen")
        continue
    total = sum(dur(z) for z in ls)
    n = max(1, math.ceil(len(ls) / 3), math.ceil(total / 24))
    per = math.ceil(len(ls) / n)
    for i in range(0, len(ls), per):
        add_cell(sc["scene"], ls[i:i + per], "inhalt" if i == 0 else "fortsetzung")
for i, c in enumerate(cells):
    c["c"], c["r"] = i % 2, i // 2
    c["code"] = chr(65 + c["r"]) + str(c["c"] + 1)
ROWS = math.ceil(len(cells) / 2)
NSEC = len(scenes) - 1
SECNO = {sc["scene"]: k for k, sc in enumerate(scenes)}
kap = lambda s: (SZ.get(s, {}).get("kapitel") or f"{TX['teil']} {s}").strip()

def title_for(c):
    if c["role"] == "hook": return kap(c["scene"]).upper()
    if c["role"] == "merke": return TX["merke"]
    if c["role"] == "quellen": return TX["quellen"]
    t = kap(c["scene"]).upper()
    return t if c["role"] == "inhalt" else t + " · II"
for c in cells: c["title"] = title_for(c)

# ---------- config.js ----------
vt = (DOC.get("videotitel") or DOC.get("titel") or "").strip()
m = re.match(r"^(.*?)(:|\?)\s*(.*)$", vt)
h1, h2 = (m.group(1) + ("?" if m.group(2) == "?" else ""), m.group(3)) if m else (vt, "")
w = h1.split()
hook_l1 = ("!{" + w[0].upper() + "}" + (" " + " ".join(w[1:]).upper() if len(w) > 1 else "")) if w else ""
if m and m.group(2) == ":" and not hook_l1.endswith("?"): hook_l1 += "?"
emph = []
for z in ZEILEN:
    for x in re.findall(r"\*([^*]+)\*", z["text"]):
        for y in x.split():
            if clean(y) and clean(y) not in emph: emph.append(clean(y))
WARN0 = {"kein", "keine", "keinen", "nicht", "gar", "unklar", "offen", "Mythos", "begrenzt", "wenige", "einzeln", "kleinen",
         "kleine", "steigt", "sinkt", "Risiko", "schlechter", "falsch", "Gefahr", "Schaden", "Schäden"}
EVID0 = {"Studie", "Studien", "Meta-Analyse", "Placebo", "Leitlinie", "Merke", "Prozent", "belegt", "Daten", "Messungen"}
if EN:
    WARN0 = {"no", "not", "none", "unclear", "myth", "limited", "few", "less", "risk", "worse", "wrong", "danger", "damage", "falls", "rises", "drops"}
    EVID0 = {"study", "studies", "trial", "trials", "meta-analysis", "placebo", "guideline", "remember", "percent", "proven", "data"}
    IMMER = ({"no", "not", "unclear", "myth"}, {"study", "Study", "studies", "trial", "placebo", "Remember", "percent"})
else: IMMER = ({"kein", "keine", "nicht", "unklar", "offen", "Mythos"}, {"Studie", "Studien", "Meta-Analyse", "Placebo", "Merke", "Prozent"})
warn = sorted({e for e in emph if e in WARN0 or e.lower() in WARN0} | IMMER[0])
evid = sorted({e for e in emph if e in EVID0 or EN and e.lower() in EVID0} | IMMER[1])
words_all = " ".join(clean(x) for z in ZEILEN for x in z["text"].replace("*", "").split())
for ab in re.findall(r"\b[A-ZÄÖÜ]{2,6}\b", words_all):
    if ab not in evid and ab not in ("ATP", "ADP", "DNA"): evid.append(ab)
phys = sorted({e for e in emph if (e[:1].isupper() or EN and len(e) > 4) and e not in evid and e not in warn})
drug = sorted({h.get("wort", "") for h in DOC.get("aussprache", []) if h.get("wort") and h["wort"] not in evid and h["wort"] not in phys})
rx = lambda xs: "/^(" + "|".join(re.escape(x).replace("\\-", "-") for x in xs if x) + ")$/"
last_id = ZEILEN[-1]["id"]
AU = DOC.get("aufbau") or {}                             # Übersetzung einer alten Folge: Reihen, Abschnitte und Schluss wie im Original
ROWS, NSEC, OUTRO, CTAID = AU.get("rows", ROWS), AU.get("nsec", NSEC), AU.get("outro", last_id), AU.get("cta", last_id)
cta_q = (cta_line or ZEILEN[-1])["text"].replace("*", "")
cw = cta_q.split()
cta_l1 = cta_q if len(cta_q) <= 22 else TX["meinung"]   # Agent: kurze Frage passend zur letzten Zeile (≤ 22 Zeichen)
cta_l2 = TX["komm"]
config = f"""// {DOC.get('titel', '')} — Einstellungen für Engine/HUD (erzeugt von geruest.py; Agent Animation darf alles anpassen)
window.ROWS = {ROWS};
window.NSEC = {NSEC};
window.OUTRO_ID = {js(OUTRO)}; window.CTA_ID = {js(CTAID)};
window.HOOK = {{ l1: {js(hook_l1)}, l2: {js(h2)} }};   // l1 ≤ 24 Zeichen, l2 ≤ 34 Zeichen (sonst s1/s2 kleiner setzen)
window.CTA = {{ head: {js(TX['cta'])}, l1: {js(cta_l1)}, l2: {js(cta_l2.strip())} }};
window.DISC = {js(TX['disc'])};{chr(10) + "window.LANG = 'en';" if EN else ''}
window.KW = {{   // Farben der Untertitel-Wörter: phys = Körper (rost), drug = Stoff (blau), warn = Warnung (rot), evid = Beleg (grün)
  phys: {rx(phys)},
  drug: {rx(drug)},
  warn: {rx(warn)},
  evid: {rx(evid)},
}};
"""
if A.force or not os.path.exists(f"{WEB}/config.js"):
    open(f"{WEB}/config.js", "w").write(config)

# ---------- plan.json (für den Agenten) ----------
plan = {"titel": DOC.get("titel"), "videotitel": vt, "dauer": TM["total"], "rows": ROWS, "nsec": NSEC, "tafeln": []}
for c in cells:
    sz = SZ.get(c["scene"], {})
    plan["tafeln"].append({"code": c["code"], "c": c["c"], "r": c["r"], "rolle": c["role"], "titel": c["title"],
        "szene": c["scene"], "kapitel": sz.get("kapitel"), "bild": sz.get("bild"), "einblendung": sz.get("einblendung"),
        "zeilen": [{"id": i, "start": round(SEG[i]["start"], 2), "ende": round(SEG[i]["end"], 2),
                    "text": next(z["text"] for z in ZEILEN if z["id"] == i)} for i in c["lines"]]})
json.dump(plan, open(f"{WEB}/plan.json", "w"), ensure_ascii=False, indent=1)

# ---------- cells.js (Grundfassung) ----------
def word_vars(zid):
    z = next(z for z in ZEILEN if z["id"] == zid)
    out = []
    for x in re.findall(r"\*([^*]+)\*", z["text"]):
        first = clean(x.split()[0])
        if first: out.append(first)
    return z, out

def fit(text, size, width):
    """Schriftgröße so, dass Plex Cond Bold (≈ 0,56 em je Zeichen, Versalien + Sperrung) in die Breite passt."""
    return int(min(size, width / max(1, len(text) * 0.62)))

def line_comment(zid):
    z = next(z for z in ZEILEN if z["id"] == zid)
    return f"  // {zid} ({SEG[zid]['start']:.1f}–{SEG[zid]['end']:.1f} s): „{z['text']}“"

nr = A.nr or "NN"
quellen = [q.get("t", "") for q in DOC.get("quellen", [])][:5]
out = [f"// =============== {DOC.get('titel', '')} — Tafeln (Grundfassung von geruest.py) ===============",
       "// Jede Tafel: CELLS.push({ c, r, code, title, build(g, A) { … } }). Zeiten nur über S(id), W(id, 'Wort'), WE(…).",
       "// Platzhalter (PLATZHALTER) durch echte Zeichnungen ersetzen – Stil: STIL.md, Bausteine: API.md + katalog_*.jpg.",
       "window.CELLS = window.CELLS || [];",
       "window.FLASH = [];   // optionale Kapitel-Karten: { t0, t1, text, col, size }",
       ""]
for c in cells:
    sz = SZ.get(c["scene"], {})
    L = c["lines"]
    out.append(f"// ---------------- {c['code']}: {c['title']} ----------------")
    if sz.get("bild"): out.append(f"// BILD-IDEE (Skript): {sz['bild']}")
    out.append(f"CELLS.push({{ c: {c['c']}, r: {c['r']}, code: {js(c['code'])}, title: {js(c['title'])}, build(g, A) {{")
    for zid in L: out.append(line_comment(zid))
    poster_t = (DOC.get('videotitel') or DOC.get('titel') or '').split(':')[0].upper()
    head_t = ((sz.get('einblendung') or kap(c['scene'])) if c['role'] == 'inhalt' else kap(c['scene'])).upper()
    if c["role"] == "hook":
        out += [f"  section(0, 0, {js(c['title'])});",
                "  sfx(0, 'boom', 1); shake(.03, 7, .45);",
                "  const poster = G(g);",
                f"  T(poster, 80, 200, {js(poster_t)}, {{ size: {fit(poster_t, 100, 900)}, weight: 700, ls: 4 }});",
                f"  T(poster, 84, 250, {js(h2 or kap(c['scene']))}, {{ size: 33, font: F.serif, italic: true, fill: C.ink2 }});",
                f"  T(poster, 1000, 120, '{TX['blatt']} {nr}', {{ size: 26, font: F.mono, weight: 600, anchor: 'end', ls: 3 }});",
                "  el('line', { x1: 80, y1: 274, x2: 1000, y2: 274, stroke: C.ink, 'stroke-width': 3 }, poster);",
                f"  A.fade(poster, S({js(L[-1])}) + .5, .5);",
                "  // PLATZHALTER: Hook-Bild (groß, sofort ab t = 0 sichtbar, Wörter aus h1/h2 als Auslöser)"]
        for zid in L:
            z, ws = word_vars(zid)
            for i, wd in enumerate(ws):
                out.append(f"  {{ const t = W({js(zid)}, {js(wd)}) - .2, k = G(g); Token(k, {300 + 480 * (L.index(zid))}, {460 + 120 * i}, {js(wd)}, {{ size: 44, fill: C.ochreL }}); A.pop(k, t, .35, {300 + 480 * (L.index(zid))}, {460 + 120 * i}); sfx(t + .05, 'pop', .7); }}")
        out += ["  shot(0, 0, 0, 540, 521, 1.0, { d: .01 });"]
    elif c["role"] == "merke":
        out += [f"  section(S({js(L[0])}) - .3, {SECNO[c['scene']]}, {js(f'{SECNO[c['scene']]:02d} · ' + TX['merke'])});",
                f"  const t0 = S({js(L[0])}) - .2;",
                f"  const cd = G(g); Card(cd, 70, 100, 940, 700, {js(TX['merke'])}, {{ th: 66, tsize: 36 }});",
                "  A.fade(cd, t0, .35); sfx(t0 + .1, 'stamp', .8);",
                "  // PLATZHALTER: 2–3 Merke-Zeilen mit Mark(✓/✗) wie in beispiele/niere (E1). Kurz, groß, Wort-genau einblenden."]
        y = 260
        for zid in L:
            z, ws = word_vars(zid)
            for wd in ws[:3]:
                out.append(f"  {{ const t = W({js(zid)}, {js(wd)}) - .2, r = G(g); Badge(r, 150, {y - 18}, '•'); T(r, 214, {y}, {js(wd)}, {{ size: 62, weight: 700 }}); A.pop(r, t, .35, 540, {y - 20}); sfx(t + .05, 'chime', .6); }}")
                y += 180
        out += [f"  shot(S({js(L[0])}) - .25, {c['c']}, {c['r']}, 540, 450, 1.08, {{ d: .8 }});"]
    elif c["role"] == "quellen":
        import textwrap                                   # langer Videotitel: zwei Zeilen statt abschneiden
        zeilen = textwrap.wrap(DOC.get('videotitel') or DOC.get('titel') or '', 36)[:2]
        groesse, hoehen = (52, [250]) if len(zeilen) < 2 else (44, [232, 290])
        out += [f"  const t0 = S({js(L[0])}) - .4;",
                "  const sr = G(g);",
                f"  T(sr, 80, 150, {js(TX['kanal'] + ' ' + nr)}, {{ size: 26, font: F.mono, weight: 600, fill: C.rust, ls: 2 }});",
                *[f"  T(sr, 80, {y}, {js(z)}, {{ size: {groesse}, weight: 700 }});" for y, z in zip(hoehen, zeilen)],
                "  A.fade(sr, t0, .4);",
                f"  const q = G(g); Box(q, 60, 662, 960, 262, {{ title: {js(TX['auswahl'])}, th: 36, tsize: 20 }});",
                f"  {js(quellen)}.forEach((s, i) => T(q, 82, 730 + i * 38, s.length > 70 ? s.slice(0, 68) + '…' : s, {{ size: 21, font: F.mono, fill: C.ink2 }}));",
                "  A.fade(q, t0, .4);",
                f"  shot(S({js(L[0])}) - .45, {c['c']}, {c['r']}, 540, 521, 1.0, {{ d: .6 }});   // muss vor der CTA-Karte ankommen",
                f"  sfx(S({js(L[0])}) - .45, 'whoosh', .8);"]
    else:
        if c["role"] == "inhalt":
            out.append(f"  section(S({js(L[0])}) - .3, {SECNO[c['scene']]}, {js(f'{SECNO[c['scene']]:02d} · ' + kap(c['scene']).upper())});")
        out += [f"  const t0 = S({js(L[0])}) - .25;",
                f"  const ti = T(g, 80, 205, {js(head_t)}, {{ size: {fit(head_t, 84, 900)}, weight: 700, ls: 3, fill: C.rust }});",
                "  A.pop(ti, t0 + .1, .4, 380, 170); sfx(t0 + .15, 'boom', .5);",
                "  // PLATZHALTER: Zeichnung nach BILD-IDEE; Elemente auf Schlüsselwörter einblenden (A.pop/A.fade/A.draw + sfx)"]
        y = 360
        for zid in L:
            z, ws = word_vars(zid)
            for i, wd in enumerate(ws[:2]):
                x = 300 + 440 * i
                out.append(f"  {{ const t = W({js(zid)}, {js(wd)}) - .2, k = G(g); Token(k, {x}, {y}, {js(wd)}, {{ size: 40, fill: C.ochreL }}); A.pop(k, t, .35, {x}, {y}); sfx(t + .05, 'pop', .6); }}")
            y += 190
        ys = [300, 521, 700][:max(1, len(L))]
        for zid, yy in zip(L, ys):
            out.append(f"  shot(S({js(zid)}) - .25, {c['c']}, {c['r']}, 540, {yy}, 1.12, {{ d: .8 }});")
    out.append("}});")
    out.append("")
cells_js = "\n".join(out)
if A.force or not os.path.exists(f"{WEB}/cells.js"):
    open(f"{WEB}/cells.js", "w").write(cells_js)
# ---------- Tafelplan als lesbarer Text (für den Agenten) ----------
print(f"TAFELPLAN {len(cells)} Tafeln · {ROWS} Reihen · {NSEC} Abschnitte · {TM['total']:.1f} s · letzte Zeile {last_id}")
for c in cells:
    sz = SZ.get(c["scene"], {})
    sec = f" · section(S('{c['lines'][0]}') - .3, {SECNO[c['scene']]}, '{SECNO[c['scene']]:02d} · KAPITEL')" if c["role"] in ("inhalt", "merke") else (" · section(0, 0, 'TITEL')" if c["role"] == "hook" else "")
    print(f"{c['code']} {c['role']} „{c['title']}“ · c {c['c']}, r {c['r']}{sec}")
    if c["role"] in ("hook", "inhalt") and (sz.get("bild") or sz.get("einblendung")):
        print("   Bild: " + (sz.get("bild") or "–") + (f" · Einblendung: {sz['einblendung']}" if sz.get("einblendung") else ""))
    for i in c["lines"]: print(f"   {i} {SEG[i]['start']:.1f}–{SEG[i]['end']:.1f}  {next(z['text'] for z in ZEILEN if z['id'] == i)}")
