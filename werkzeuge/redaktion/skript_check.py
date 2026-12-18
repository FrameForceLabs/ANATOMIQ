import json, re, sys
p = f"/tmp/skript_{sys.argv[1]}.json"; d = json.load(open(p)); ok = set(int(x) for x in sys.argv[2].split(','))
Z = d["zeilen"]; E = []; W = []
plain = lambda t: re.sub(r"\*", "", t)
w = sum(len(plain(z["text"]).split()) for z in Z)
d["woerter"] = w; d["dauer"] = round(w / 3.05 + sum(z.get("hold", 0) for z in Z))
sc = sorted(set(z["scene"] for z in Z)); pre = "habcdef"
if sc != list(range(len(sc))) or not 5 <= len(sc) <= 7: E.append(f"Szenen {sc}")
if not 16 <= len(Z) <= 24: E.append(f"{len(Z)} Zeilen")
if not 190 <= w <= 245: E.append(f"{w} Wörter")
for i, z in enumerate(Z):
    if not re.fullmatch(pre[z["scene"]] + r"\d+", z["id"]): E.append("id " + z["id"])
    if len(z["text"]) > 170: E.append("lang " + z["id"])
    if z["text"].count("*") % 2: E.append("Sternchen " + z["id"])
    if not set(z.get("q", [])) <= ok: E.append("q " + z["id"])
    if re.search(r"\d\s?(mg|µg|mcg|ml|IE|I\.E\.|g)\b|pro Woche|pro Tag|Zyklus|Kur\b|Stack", plain(z["text"])): W.append("Menge? " + z["id"] + ": " + z["text"])
if sum(1 for z in Z if z.get("hold")) != 1: E.append("genau eine Merke-Zeile mit hold")
if len(d["szenen"]) != len(sc): E.append("szenen passt nicht zu zeilen")
if not d["beschreibung"].endswith("Nur Aufklärung: keine Anleitung, keine Dosierungen, kein Arztersatz."): E.append("Schluss der Beschreibung")
if len(d["beschreibung"]) > 700 or len(d["videotitel"]) > 60 or len(d["hook"]) > 160: E.append("Länge Titel/Hook/Beschreibung")
json.dump(d, open(p, "w"), ensure_ascii=False)
print("FEHLER", E); print("WARNUNG", W); print("woerter", w, "dauer", d["dauer"])