#!/usr/bin/env python3
# Baut die zwei Archive, die der Redakteur zu Beginn jedes Laufs lädt:  python3 packen.py <zielordner>
#   werkstatt-1.zip  Programme, Anleitungen, Bilder, Schriften   (ändert sich oft)
#   werkstatt-2.zip  Papier-Hintergrund und Kanalstimme          (ändert sich selten)
# Gleicher Inhalt ergibt immer dieselbe Datei (feste Zeitstempel). Entpackt entsteht ein Ordner werkstatt/.
import glob, hashlib, os, re, subprocess, sys, tempfile, zipfile
H = os.path.dirname(os.path.abspath(__file__)); ziel = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else "paket"); os.makedirs(ziel, exist_ok=True)
GROSS = ["animation/engine/paper.png", "stimme/kanalstimme.wav"]
WEG = {"animation/engine/make_bg.py", "animation/engine/katalog.html", "animation/engine/katalog.js", "animation/engine/katalog_draw.js", "animation/engine/still.js"} | set(GROSS)
MUSTER = ["redakteur.py", "regeln.py", "einrichten.sh", "laden.py", "anleitung/*", "stimme/stimme.py", "stimme/sprecher.py", "stimme/takt.py", "stimme/kanalstimme_vorlage.bin", "stimme/kanalstimme.json", "stimme/lexikon_tts.json", "animation/geruest.py", "animation/engine/*", "animation/engine/fonts/*",
          "mix/*.py", "pruefer/pruefen.py"]
subprocess.run(["node", f"{H}/animation/engine/bausteine.js", f"{H}/anleitung/bausteine.md"], check=True)      # Kurzreferenz passt immer zum Code
klein = sorted({os.path.relpath(p, H) for m in MUSTER for p in glob.glob(f"{H}/{m}") if os.path.isfile(p)} - WEG)
for name, dateien in (("werkstatt-1.zip", klein), ("werkstatt-2.zip", GROSS)):
    p = f"{ziel}/{name}"
    with zipfile.ZipFile(p, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for d in dateien:
            i = zipfile.ZipInfo("werkstatt/" + d, (2026, 1, 1, 0, 0, 0)); i.external_attr = (0o755 if d.endswith((".sh", ".py")) else 0o644) << 16; i.compress_type = zipfile.ZIP_DEFLATED
            with open(f"{H}/{d}", "rb") as f: z.writestr(i, f.read())
    print(f"{name}: {len(dateien)} Dateien, {os.path.getsize(p) / 1e6:.2f} MB, sha1 {hashlib.sha1(open(p, 'rb').read()).hexdigest()[:10]}")
# Probe: entpacken und alle Programme übersetzen, damit nie ein kaputtes Archiv hochgeladen wird
with tempfile.TemporaryDirectory() as t:
    for n in (1, 2): zipfile.ZipFile(f"{ziel}/werkstatt-{n}.zip").extractall(t)
    for p in glob.glob(f"{t}/werkstatt/**/*.py", recursive=True): compile(open(p, encoding="utf-8").read(), p, "exec")
    for p in glob.glob(f"{t}/werkstatt/animation/engine/*.js") + glob.glob(f"{t}/werkstatt/anleitung/*.js"): subprocess.run(["node", "--check", p], check=True)
    subprocess.run(["bash", "-n", f"{t}/werkstatt/einrichten.sh"], check=True)
    # Jede Datei, die geruest.py in ein Projekt kopiert, muss im Archiv sein (am 22.12. fehlte still.js und hielt einen Lauf auf)
    liste = re.search(r"for f in \[(.*?)\]:", open(f"{t}/werkstatt/animation/geruest.py", encoding="utf-8").read(), re.S).group(1)
    fehlt = [f for f in re.findall(r'"([^"]+)"', liste) if not os.path.exists(f"{t}/werkstatt/animation/engine/{f}")]
    if fehlt or not os.path.exists(f"{t}/werkstatt/stimme/kanalstimme_vorlage.bin"): sys.exit(f"Im Archiv fehlt: {fehlt or 'kanalstimme_vorlage.bin'}")
print("Archive geprüft.")
