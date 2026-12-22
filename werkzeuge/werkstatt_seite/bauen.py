# Erzeugt werkstatt/index.json (Dateiliste für die Cloud-Läufe) und werkstatt/index.html (Übersicht).
import os, json, html, datetime, sys
W = sys.argv[1] if len(sys.argv) > 1 else "/home/user/raas-video/werkstatt"
skip_dirs = {"__pycache__", "node_modules", "varianten"}   # varianten: alte Stimmen, in der Cloud nicht nötig
files = []
for root, ds, fs in os.walk(W):
    ds[:] = sorted(d for d in ds if d not in skip_dirs)
    for f in sorted(fs):
        rel = os.path.relpath(os.path.join(root, f), W)
        if rel in ("index.html", "index.json") or f.endswith(".pyc"): continue
        files.append((rel, os.path.getsize(os.path.join(root, f))))
files.sort()
stand = datetime.date.today().isoformat()
json.dump({"name": "Werkstatt Datenblatt Körper", "stand": stand,
           "hinweis": "Alle Pfade aus 'dateien' mit dem Werkzeug Artifact (read, paths, out_dir) nach $HOME/werk/werkstatt laden.",
           "dateien": [p for p, _ in files], "bytes": sum(s for _, s in files)},
          open(os.path.join(W, "index.json"), "w"), ensure_ascii=False, indent=1)

ZWECK = {
 "PRODUKTION.md": "alter Auftrag der früheren Agenten-Kette, nicht mehr benutzt",
 "einrichten.sh": "richtet Python-Umgebung, VoxCPM2 und Parakeet in einer frischen Sitzung ein",
 "laden.py": "lädt die Modelle in vielen Stücken gleichzeitig und prüft sie",
 "redakteur.py": "alle Schritte als Befehle: start, dossier, text, tafeln, film, fertig",
 "stimme/sprecher.py": "rechnet alle Zeilen gemeinsam mit VoxCPM2",
 "stimme/stimme.py": "spricht den Text Zeile für Zeile, prüft jede Zeile per Spracherkennung",
 "stimme/kanalstimme.wav": "Referenz der Kanalstimme: freigegebene KI-Stimme des Nutzers, Musik und Effekte entfernt",
 "stimme/kanalstimme.json": "Einstellungen und Herkunft der Kanalstimme (Modus, Aussprache-Regeln, Klangkette)",
 "stimme/lexikon_tts.json": "Aussprache-Lexikon (Fachwörter, Abkürzungen)",
 "animation/ANIMATION.md": "Arbeitsanleitung des Agenten Animation",
 "animation/STIL.md": "Stilregeln der Folgen 1–6",
 "animation/API.md": "alle Bausteine der Engine",
 "animation/geruest.py": "legt Projekt-Web, Tafelplan und lauffähige Grundfassung an",
 "animation/engine/engine.js": "Kamera, HUD, Untertitel, Takt (unverändert aus Folge 6)",
 "animation/engine/kit_bib.js": "34 gezeichnete Piktogramme aus den Folgen 1–6",
 "animation/engine/pruefen.js": "prüft Fehler, Überstände, Überlappungen; macht Kontaktbögen",
 "animation/engine/render.js": "rendert das stumme Video (1080 × 1920, 30 fps)",
 "pruefer/pruefen.py": "Prüfer: misst Technik, Ton, Bilder und Inhalt; Kontaktbögen und Bericht",
 "pruefer/PRUEFER.md": "Arbeitsanleitung des Agenten Prüfer (Sichtprüfung gegen Text und Dossier)",
 "mix/mischen.py": "Musik, Geräusche, Lautheit −14 LUFS, Schnitt, Vorschau, Cover",
 "comfy/musik_ace.py": "Musik mit ACE-Step 1.5 über einen ComfyUI-Server",
 "comfy/comfy.py": "kleiner Client für die ComfyUI-Schnittstelle",
}
def kb(n): return f"{n/1048576:.1f} MB" if n >= 1048576 else f"{max(1, round(n/1024))} KB"
groups = {}
for p, s in files:
    g = p.split("/")[0] if "/" in p else "·"
    groups.setdefault(g, []).append((p, s))
rows = []
for g in sorted(groups, key=lambda x: (x != "·", x)):
    lst = groups[g]
    rows.append(f'<tr class="g"><th colspan="3">{html.escape("Wurzel" if g=="·" else g+"/")} <span>{len(lst)} Dateien · {kb(sum(s for _,s in lst))}</span></th></tr>')
    for p, s in lst:
        z = ZWECK.get(p, "")
        rows.append(f'<tr><td><code>{html.escape(p)}</code></td><td>{html.escape(z)}</td><td class="n">{kb(s)}</td></tr>')
total = kb(sum(s for _, s in files))
page = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "vorlage.html"), encoding="utf-8").read()
page = page.replace("{{ROWS}}", "\n".join(rows)).replace("{{N}}", str(len(files))).replace("{{TOTAL}}", total).replace("{{STAND}}", stand)
open(os.path.join(W, "index.html"), "w", encoding="utf-8").write(page)
print(len(files), "Dateien,", total)
