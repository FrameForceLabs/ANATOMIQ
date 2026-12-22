#!/usr/bin/env python3
# Ein Programm für den ganzen Ablauf „Thema → fertiges TikTok-Video“ (Kanal Datenblatt Körper).
#   python3 <skill>/scripts/video.py einrichten <arbeitsordner>    einmal je Umgebung: kopiert die Werkstatt, prüft Voraussetzungen
# Danach immer die Kopie im Arbeitsordner benutzen (V = python3 <arbeitsordner>/video.py):
#   V neu <nr> "<Thema>" [--notiz "…"] [--sprache en|de] [--ohne-song]      Folge anlegen
#   V neu <nr> --db <ordner> --id <themen-id>                               Folge aus der Redaktions-Datenbank anlegen
#   V <nr> dossier | text | stimme | tafeln | bild 12.3 45 | film           Schritte prüfen und rechnen
#   V <nr> song <song.mp3>                                                  fertiges Video mit dem Song probehören (messen)
#   V <nr> fertig --video ID --vorschau ID --cover ID --urteil bestanden --text "…"    Einträge für die Redaktionsseite
#   V <nr> aufraeumen                                                       große Zwischendateien dieser Folge löschen
#   V song <song.mp3>                                                       neuen Song ausmessen (Tempo, Startsekunde, Wechsel)
#   V stand                                                                 Übersicht über alle Folgen
import glob, json, os, re, shutil, subprocess, sys
HIER = os.path.dirname(os.path.abspath(__file__)); WERK = os.environ.get("WERK") or os.path.expanduser("~/werk")
def ende(t, c=1): print(t); sys.exit(c)
def lies(p, d=None):
    try:
        with open(p, encoding="utf-8") as f: return json.load(f)
    except (OSError, ValueError): return d
def schreib(p, o):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, "w", encoding="utf-8") as f: json.dump(o, f, ensure_ascii=False, indent=1)

def einrichten(a):
    skill = os.path.dirname(HIER)
    if not os.path.isdir(f"{skill}/werkstatt"): ende("„einrichten“ nur mit der Datei im Skill-Ordner aufrufen (scripts/video.py).")
    if not a: ende("Aufruf: einrichten <arbeitsordner>")
    ziel = os.path.abspath(a[0]); os.makedirs(ziel, exist_ok=True)
    shutil.copytree(f"{skill}/werkstatt", f"{ziel}/werkstatt", dirs_exist_ok=True); shutil.copytree(f"{skill}/beispiel", f"{ziel}/beispiel", dirs_exist_ok=True)
    for f in ("video.py", "song.py"): shutil.copy2(f"{HIER}/{f}", f"{ziel}/{f}")
    if not os.path.exists(f"{ziel}/song.json"): shutil.copy2(f"{HIER}/song.json", f"{ziel}/song.json")
    fehlt = [x for x in ("ffmpeg", "ffprobe", "node", "uv") if not shutil.which(x)]
    if "node" not in fehlt and subprocess.run(["node", "-e", "require('playwright')"], capture_output=True, cwd=ziel).returncode: fehlt.append("playwright (node)")
    da = os.path.exists(f"{WERK}/tools/umgebung.sh"); frei = shutil.disk_usage(ziel).free / 1e9
    print(f"Arbeitsordner {ziel}\nStimme und Spracherkennung: " + ("schon eingerichtet" if da else "werden mit der ersten Folge im Hintergrund geladen (rund 6 GB)") + f"\nFreier Platz: {frei:.1f} GB")
    if fehlt: ende("FEHLT: " + ", ".join(fehlt) + ". Ohne diese Programme entsteht kein Video.")
    if frei < (1 if da else 14): ende("ZU WENIG PLATZ: " + ("je Folge rund 0,5 GB" if da else "für die erste Einrichtung rund 14 GB") + " nötig.")
    print(f"BEREIT. Ab jetzt: python3 {ziel}/video.py neu <nr> \"<Thema>\"")

def argumente(a):
    o, rest, i = {}, [], 0
    while i < len(a):
        if a[i] == "--ohne-song": o["ohne-song"] = True
        elif a[i].startswith("--"):
            if i + 1 >= len(a): ende(f"{a[i]} braucht einen Wert")
            o[a[i][2:]] = a[i + 1]; i += 1
        else: rest.append(a[i])
        i += 1
    return o, rest
def folge(nr): return f"{HIER}/s{int(nr):02d}"
def stand(nr): return lies(f"{folge(nr)}/stand.json", {}) or {}

def neu(a):
    o, r = argumente(a)
    if not r or not r[0].isdigit(): ende("Aufruf: neu <nr> \"<Thema>\"  oder  neu <nr> --db <ordner> --id <themen-id>")
    nr = f"{int(r[0]):02d}"; F = folge(nr)
    if os.path.exists(f"{F}/stand.json"): ende(f"Folge {nr} gibt es schon in {F}. Weiter mit: video.py {nr} …")
    if o.get("db"):
        tid, ein = o.get("id") or ende("--id <themen-id> fehlt"), os.path.abspath(o["db"]); t = None
        for p in glob.glob(f"{ein}/**/themen/{tid}.json", recursive=True): t = lies(p); break
        if not t: ende(f"themen/{tid}.json nicht in {ein} gefunden")
        neu_ein = f"{F}/eingang"; shutil.copytree(ein, neu_ein, dirs_exist_ok=True)
        for p in glob.glob(f"{neu_ein}/**/themen/{tid}.json", recursive=True): t = lies(p); break
        kern = t["data"] if isinstance(t.get("data"), dict) else t; schreib(f"{neu_ein}/themen/{tid}.json", kern)
    else:
        if len(r) < 2: ende("Das Thema fehlt: neu <nr> \"<Thema>\"")
        tid, neu_ein = f"folge-{nr}", f"{F}/eingang"; kern = {"titel": r[1], "status": "freigegeben", "notiz": o.get("notiz", "")}      # der Nutzer hat das Thema selbst genannt
    kern.update(folge=nr, sprache=o.get("sprache") or kern.get("sprache") or "en")
    if not o.get("ohne-song") and not kern.get("musik"): kern["musik"] = lies(f"{HIER}/song.json")
    if o.get("ohne-song"): kern.pop("musik", None)
    schreib(f"{neu_ein}/themen/{tid}.json", kern); os.makedirs(f"{F}/db", exist_ok=True); schreib(f"{F}/quelle.json", {"db": bool(o.get("db"))})
    redakteur(nr, ["start", "VIDEO", tid, neu_ein])

def redakteur(nr, a):
    """Ruft das Hauptwerkzeug für eine Folge auf. Ohne Datenbank fällt die Speicherliste weg."""
    F = folge(nr); db = (lies(f"{F}/quelle.json") or {}).get("db")
    r = subprocess.run([sys.executable, f"{HIER}/werkstatt/redakteur.py", *a], env=dict(os.environ, FILM=F, WERK=WERK), stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    aus, weg = [], False
    for z in r.stdout.splitlines():
        if z.startswith("SPEICHERN") and not db: weg = True; continue
        if weg and z.startswith("["): weg = False; continue
        if not db and z.startswith("WEITER in einer Antwort"): z = "Jetzt den Bogen ansehen (Read). Erst wenn er in Ordnung ist, das Video schicken."
        if not db and z.startswith("Hochladen:"): z = "Dateien:" + z[10:]
        aus.append(z.replace(f"{HIER}/werkstatt/redakteur.py", f"{HIER}/video.py {nr}").replace("redakteur.py ", f"video.py {nr} "))
    print("\n".join(aus)); 
    if r.returncode: sys.exit(r.returncode)
    return r.stdout

def schritt(nr, a):
    st = stand(nr)
    if not st.get("prj"): ende(f"Folge {nr} gibt es noch nicht. Zuerst: video.py neu {nr} \"<Thema>\"")
    prj, was = st["prj"], a[0]; cells, alt = f"{prj}/web/cells.js", f"{prj}/web/cells_alt.js"
    if was == "text":
        redakteur(nr, a)
        if os.path.exists(alt) and not os.path.exists(cells): shutil.copy2(alt, cells); print("Die bisherige Zeichnung liegt wieder in web/cells.js. Nur anpassen, was der neue Text ändert.")
    elif was == "tafeln":
        if os.path.exists(cells):
            src = open(cells, encoding="utf-8").read(); h = open(f"{HIER}/werkstatt/animation/helfer.js", encoding="utf-8").read()
            if h[:40] not in src: open(cells, "w", encoding="utf-8").write(h + "\n" + src)       # Zeichenhelfer gehören vor die Tafeln
        redakteur(nr, a)
    elif was == "film":
        t = redakteur(nr, a)
        if "FILM fertig" in t: nutzer(nr)
    elif was == "song":
        if len(a) < 2: ende("Aufruf: <nr> song <song.mp3>")
        subprocess.run([python_(), f"{HIER}/song.py", "probe", os.path.abspath(a[1]), prj, f"{prj}/out/{st['kurz']}_tiktok.mp4"], env=dict(os.environ, WERK=WERK), check=False)
    elif was == "nutzer": nutzer(nr)
    elif was == "aufraeumen":
        n = 0
        for f in ("out/video_noaudio.mp4", "out/klein_noaudio.mp4", "audio/music.wav", "audio/sfx.wav"):
            if os.path.exists(f"{prj}/{f}"): n += os.path.getsize(f"{prj}/{f}"); os.remove(f"{prj}/{f}")
        for f in glob.glob(f"{prj}/out/stuecke/*"):
            if os.path.isfile(f): n += os.path.getsize(f); os.remove(f)
        print(f"{n / 1e6:.0f} MB frei. Video, Ton, Text und Zeichnung bleiben.")
    elif was in ("dossier", "stimme", "bild", "fertig", "fehler", "status"): redakteur(nr, a)
    else: ende("Schritte: dossier, text, stimme, tafeln, bild, film, song, nutzer, fertig, aufraeumen")

def nutzer(nr):
    """Alles, was der Nutzer zum Hochladen auf TikTok braucht."""
    st = stand(nr); d = lies(f"{st['prj']}/sprechertext.json", {}); m = d.get("musik")
    print(f"\nFÜR DEN NUTZER\nVideo: {st['prj']}/out/{st['kurz']}_tiktok.mp4\nTitel: {d.get('videotitel')}\nBeschreibung: {d.get('beschreibung')}\nHashtags: " + " ".join("#" + t for t in d.get("tags", [])))
    if m:
        T = 240 / m["bpm"]; print(f"Song „{m['titel']}“ bei Sekunde {m['start']:.1f} zusammen mit dem Video starten (im Video laut ab {m['einsatz'] * T:.1f} s, ruhiger ab {m['ruhe'] * T:.1f} s). Der Song ist nicht im Video.")
def python_():
    p = f"{WERK}/tools/py/bin/python"; return p if os.path.exists(p) else ende("Die Werkzeuge sind noch nicht geladen. Sie kommen mit der ersten Folge; danach noch einmal versuchen.")
def uebersicht():
    for p in sorted(glob.glob(f"{HIER}/s[0-9]*/stand.json")):
        s = lies(p, {}); j = {n: (lies(f"{os.path.dirname(p)}/jobs/{n}.json") or {}).get("stand", "-") for n in ("stimme", "film")}
        print(f"Folge {s.get('folge')} · {s.get('titel')} · Stimme {j['stimme']} · Film {j['film']}")

if __name__ == "__main__":
    a = sys.argv[1:]
    if a and a[0] not in ("einrichten",) and not os.path.isdir(f"{HIER}/werkstatt"): ende("Zuerst: python3 <skill>/scripts/video.py einrichten <arbeitsordner>, danach die Kopie dort benutzen.")
    if a and a[0] == "einrichten": einrichten(a[1:])
    elif a and a[0] == "neu": neu(a[1:])
    elif a and a[0] == "stand": uebersicht()
    elif len(a) > 1 and a[0] == "song": sys.exit(subprocess.run([python_(), f"{HIER}/song.py", "messen", os.path.abspath(a[1])]).returncode)
    elif len(a) > 1 and a[0].isdigit(): schritt(f"{int(a[0]):02d}", a[1:])
    else: ende("Befehle: einrichten, neu, stand, song, <nr> <schritt>. Übersicht steht oben in dieser Datei.")
