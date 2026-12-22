#!/usr/bin/env python3
# Werkzeugkasten des Redakteurs: ein Agent, alle Schritte nacheinander. Jeder Befehl gibt nur das Nötigste aus.
#
#   python3 werkstatt/redakteur.py start THEMEN <ordner>              Themensuche beginnen (Sperre prüfen, bekannte Themen zeigen)
#   python3 werkstatt/redakteur.py themen [datei]                     Vorschläge prüfen, Dokumente bauen (Standard: themen.json)
#   python3 werkstatt/redakteur.py start VIDEO <id> [NEU] <ordner>    Video beginnen oder weitermachen
#   python3 werkstatt/redakteur.py dossier | text                     dossier.json / sprechertext.json im Projektordner prüfen
#   python3 werkstatt/redakteur.py tafeln | film                      Zeichnung prüfen, Film rechnen (jeder Aufruf wartet höchstens 9,5 Minuten)
#   python3 werkstatt/redakteur.py bild <sek> [<sek> …]               Einzelbilder ansehen (höchstens 6, auf einem Blatt)
#   python3 werkstatt/redakteur.py stimme                             nur bei Bedarf: auf die Stimme warten und ihren Bericht zeigen
#   python3 werkstatt/redakteur.py fertig --video ID --vorschau ID --cover ID --urteil bestanden|nacharbeit --text "…"
#   python3 werkstatt/redakteur.py fehler "<Grund>"                   Abbruch sauber eintragen
#   python3 werkstatt/redakteur.py status "<Nachricht>"               Lebenszeichen neu schreiben
#
# <ordner> = Ordner, in den die Datenbank-Dokumente geladen wurden (<ordner>/<sammlung>/<id>.json).
# Alles liegt unter FILM (Ordner über werkstatt/): <kurz>/ = Projekt, db/ = fertige Dokumente zum Speichern, jobs/ = Rechenschritte.
# In die Datenbank schreibt dieses Skript nichts. Es druckt nach jedem Schritt die Liste, die der Agent speichert.
import datetime, difflib, glob, hashlib, json, os, re, shutil, subprocess, sys, tempfile, time
from concurrent.futures import ThreadPoolExecutor
from zoneinfo import ZoneInfo

HIER = os.path.dirname(os.path.abspath(__file__))
FILM = os.environ.get("FILM") or os.path.dirname(HIER)
WERK = os.environ.get("WERK") or os.path.expanduser("~/werk")
DB, JOBS, STAND = f"{FILM}/db", f"{FILM}/jobs", f"{FILM}/stand.json"
sys.path[:0] = [HIER, f"{HIER}/stimme"]
import regeln, takt

SPERRE_MIN = 40          # so lange gilt ein Lauf ohne Lebenszeichen noch als aktiv
WARTEN_S = 565           # ein Bash-Aufruf darf höchstens 10 Minuten dauern
SCHRITTE = ["", "recherche", "text", "stimme", "animation", "schnitt", "pruefung", "fertig"]
SAGT = ["", "Ich suche Studien und prüfe die Fakten …", "Ich schreibe den Sprechertext …", "Ich spreche den Text ein …", "Ich zeichne die Szenen, nebenbei spreche ich den Text ein …",
        "Ich füge Bild, Stimme und Musik zusammen …", "Ich prüfe das fertige Video …", "Fertig!"]
KATEGORIEN = ["Körperfunktion", "Medikament", "Hormone & Anabolika", "Blutwerte", "Supplements", "Training & Ernährung"]
ARTEN = ["Meta-Analyse", "RCT", "Kohorte", "Fall-Kontrolle", "Querschnitt", "Fallserie", "Tierstudie", "Zellstudie", "Review", "Leitlinie", "Behörde", "Fachbuch", "Presse"]
SCHLUSS = "Nur Aufklärung: keine Anleitung, keine Dosierungen, kein Arztersatz."

SCHLUSS_EN = "For education only: no instructions, no dosing, not medical advice."
ENGLISCH = """SPRACHE: Englisch. Dieses Video ist für ein englisches Publikum:
- Jedes sichtbare Wort im Bild ist englisch (US-Schreibweise): Titel, Kästen, Etiketten, HOOK, CTA. Dezimalpunkt statt Komma (3.57 kg). „schematic“ statt schematisch, „observational“ statt Beobachtung.
- Feste Texte: CTA head 'NEXT VIDEO · YOU DECIDE', l2 mit '!{↓ Comments}' · Merke-Tafel 'REMEMBER' · Quellen 'SOURCES (SELECTION)' · 'DATA SHEET <Folge>'. window.KW mit englischen Wörtern.
- Vorgaben (vorbild.js, Bildideen) sind deutsch: Aufbau übernehmen, Texte übersetzen. Membran u. ä.: eigene Beschriftung setzen (top, bottom, title), sonst steht dort Deutsch.
- Der Name des Kanals bleibt „Datenblatt Körper“. Deine Nachrichten an den Nutzer (--text, Meldung) bleiben deutsch."""
jetzt = lambda: datetime.datetime.now(datetime.timezone.utc)
iso = lambda: jetzt().strftime("%Y-%m-%dT%H:%M:%S.000Z")
def lies(p, d=None):
    try:
        with open(p, encoding="utf-8") as f: return json.load(f)
    except (OSError, ValueError): return d
def schreib(p, o):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p + ".tmp", "w", encoding="utf-8") as f: json.dump(o, f, ensure_ascii=False, indent=1)
    os.replace(p + ".tmp", p); return p
def ende(text, code=1): print(text); sys.exit(code)
def sha(*xs): return hashlib.sha1("\0".join(xs).encode()).hexdigest()

ST = lies(STAND, {}) or {}
def merken(): schreib(STAND, ST)
def braucht_video():
    if ST.get("aufgabe") != "VIDEO": ende("Erst „start VIDEO <id> <ordner>“ ausführen.")

# ---------------------------------------------------------------- Dokumente zum Speichern
def agent_doc(schritt, zustand="arbeitet", nachricht=None, **mehr):
    d = {"name": "Redakteur", "art": "agent", "zustand": zustand, "aufgabe": ST["aufgabe"], "thema": ST.get("id"), "titel": ST.get("titel"), "schritt": schritt,
         "nachricht": nachricht or (SAGT[schritt] if ST["aufgabe"] == "VIDEO" else "Ich suche neue Themen …"), "gestartet": ST["start"], "aktualisiert": iso(), "lauf": ST["lauf"], **mehr}
    ST["schritt"] = schritt; merken()
    return ("agenten", "redakteur", schreib(f"{DB}/agent-{schritt}-{zustand}.json", d))
def produktion_doc(schritt, **mehr):
    p = ST["prod"]; p.update(schritt=SCHRITTE[schritt], aktualisiert=iso(), **mehr); merken()
    return ("produktion", ST["id"], schreib(f"{DB}/produktion-{schritt}.json", p))
def speichern(*eintraege):
    """Druckt die Schreibliste für einen einzigen ArtifactData-Aufruf (action batch)."""
    da = set(ST.get("vorhanden", [])); w = []
    for sammlung, did, pfad in eintraege:
        e = {"collection": sammlung, "doc_id": did, "op": "set", "file_path": pfad}
        if f"{sammlung}/{did}" in da: e["if_version"] = "<letzte Version>"
        da.add(f"{sammlung}/{did}"); w.append(e)
    ST["vorhanden"] = sorted(da); merken()
    print("SPEICHERN (ein ArtifactData-Aufruf, action batch, writes):\n" + json.dumps(w, ensure_ascii=False))
def lauf_doc(ergebnis, satz, **mehr):
    return ("laeufe", f"redakteur-{ST['lauf']}", schreib(f"{DB}/lauf.json", {"agent": "redakteur", "art": ST["aufgabe"], "start": ST["start"], "ende": iso(), "ergebnis": ergebnis, "zusammenfassung": satz,
            **({"thema": ST["id"], "titel": ST["titel"], "zeiten": lies(f"{JOBS}/zeiten.json", {})} if ST["aufgabe"] == "VIDEO" else {}), **mehr}))

# ---------------------------------------------------------------- Rechenschritte im Hintergrund (überleben einen abgebrochenen Aufruf)
def lebt(pid):
    try:
        with open(f"/proc/{pid}/stat") as f: return f.read().rsplit(")", 1)[1].split()[0] != "Z"
    except (OSError, IndexError): return False
def job_stand(name):
    s = lies(f"{JOBS}/{name}.json", {}) or {}
    if s.get("stand") == "laeuft" and not lebt(s.get("pid")) and time.time() - s.get("t0", 0) > 5:
        s = lies(f"{JOBS}/{name}.json", {}) or {}                      # gerade eben fertig geworden?
        if s.get("stand") == "laeuft": s.update(stand="fehler", text="Der Rechenschritt ist abgebrochen.\n" + log_ende(name)); schreib(f"{JOBS}/{name}.json", s)
    return s
def log_ende(name, n=12):
    try:
        with open(f"{JOBS}/{name}.log", encoding="utf-8", errors="replace") as f: return "\n".join(l[:220] for l in f.read().splitlines()[-n:])
    except OSError: return ""
def job_starten(name, key, *args):
    os.makedirs(JOBS, exist_ok=True)
    with open(f"{JOBS}/{name}.log", "w") as log:
        p = subprocess.Popen([sys.executable, os.path.abspath(__file__), "_job", name, *args], stdout=log, stderr=log, stdin=subprocess.DEVNULL, start_new_session=True)
    schreib(f"{JOBS}/{name}.json", {"stand": "laeuft", "pid": p.pid, "key": key, "t0": time.time()})
def job_stoppen(name):
    """Beendet einen eigenen Rechenschritt samt seinen Unterprogrammen (sie laufen alle in seiner Prozessgruppe)."""
    s = lies(f"{JOBS}/{name}.json", {}) or {}
    if s.get("stand") != "laeuft" or not lebt(s.get("pid")): return
    for sig, sek in ((15, 6), (9, 2)):                            # Nachzügler der Gruppe bekommen noch das harte Signal
        try: os.killpg(s["pid"], sig)
        except OSError: break
        t0 = time.time()
        while time.time() - t0 < sek:
            try: os.killpg(s["pid"], 0)
            except OSError: break
            if not lebt(s["pid"]) and time.time() - t0 > 1.5: break
            time.sleep(.1)
    schreib(f"{JOBS}/{name}.json", dict(s, stand="gestoppt"))
def fortschritt(name, text): schreib(f"{JOBS}/{name}.fortschritt.json", {"t": text})
def job(name, key, *args):
    """Startet den Schritt oder hängt sich an einen laufenden an; wartet bis zum Ende oder WARTEN_S."""
    s = job_stand(name)
    if s.get("stand") == "laeuft" and s.get("key") != key: job_stoppen(name); s = {}      # rechnet noch an einer alten Fassung
    neu = s.get("stand") == "fehler" and s.get("key") == key and not s.get("gemeldet")     # im Hintergrund gescheitert: erst melden, nicht noch einmal rechnen
    if not neu and s.get("stand") != "laeuft" and not (s.get("stand") == "fertig" and s.get("key") == key): job_starten(name, key, *args)
    t0 = time.time()
    while time.time() - t0 < WARTEN_S:
        s = job_stand(name)
        if s.get("stand") in ("fertig", "fehler"): break
        time.sleep(1.5)
    if s.get("stand") == "laeuft": ende(f"LÄUFT NOCH: {(lies(f'{JOBS}/{name}.fortschritt.json') or {}).get('t', name)}. Denselben Befehl noch einmal ausführen (er wartet weiter).", 0)
    if s.get("stand") != "fertig": schreib(f"{JOBS}/{name}.json", dict(s, gemeldet=True)); ende(f"FEHLER im Schritt {name}:\n{s.get('text', '')}\nVolles Protokoll: {JOBS}/{name}.log. Derselbe Befehl startet den Schritt neu.")
    return s.get("daten") or {}
def lauf(cmd, **kw):
    # Ausgabe in eine Datei statt in eine Pipe: Dienste, die ein Skript im Hintergrund startet, halten eine Pipe sonst endlos offen.
    with tempfile.TemporaryFile("w+", encoding="utf-8", errors="replace") as aus:
        rc = subprocess.run(cmd, stdout=aus, stderr=subprocess.STDOUT, stdin=subprocess.DEVNULL, **kw).returncode
        aus.seek(0); text = aus.read()
    print(f"$ {' '.join(map(str, cmd))[:200]}\n{text[-4000:]}", flush=True)
    if rc: raise RuntimeError(f"{os.path.basename(str(cmd[1] if len(cmd) > 1 else cmd[0]))} ist gescheitert:\n{text[-1500:].strip()}")
    return text
def umgebung():
    """Variablen aus der Einrichtung (umgebung.sh) als Umgebung für die Rechenschritte."""
    e = dict(os.environ, WERK=WERK)
    try:
        for z in open(f"{WERK}/tools/umgebung.sh"):
            for k, v in re.findall(r"(\w+)=(\S*)", z.replace("export ", "")):
                if v and not v.startswith("$"): e[k] = v
    except OSError: raise RuntimeError("Die Werkzeuge sind noch nicht eingerichtet (umgebung.sh fehlt).")
    return e
def job_einrichten():
    e = dict(os.environ, WERK=WERK); fortschritt("einrichten", "Werkzeuge werden eingerichtet")
    lauf(["bash", f"{HIER}/einrichten.sh"], env=e, timeout=1800)
    return {}
def warte_auf(was, name):
    """Wartet innerhalb des Schritts „name“ auf einen anderen Hintergrundschritt; startet ihn nach einem Fehler einmal neu."""
    versuch = 0; t0 = time.time()
    while time.time() - t0 < 2700:
        s = job_stand(was)
        if s.get("stand") == "fertig": return
        if s.get("stand") != "laeuft":
            if versuch >= 1: raise RuntimeError(f"Der Schritt {was} ist gescheitert:\n" + s.get("text", ""))
            versuch += 1; job_starten(was, s.get("key") or "1")
        fortschritt(name, (lies(f"{JOBS}/{was}.fortschritt.json") or {}).get("t", was)); time.sleep(1)
    raise RuntimeError(f"Der Schritt {was} dauert zu lange.")
def job_stimme():
    prj = ST["prj"]; doc = lies(f"{prj}/sprechertext.json"); n = len(doc["zeilen"])
    warte_auf("einrichten", "stimme"); e = umgebung()
    cmd = [e["PY"], f"{HIER}/stimme/stimme.py", "--text", f"{prj}/sprechertext.json", "--out", prj, "--asr", e["PARAKEET_DIR"]]
    def sprechen(extra, was):
        p = subprocess.Popen(cmd + extra, env=e, stdout=sys.stdout, stderr=sys.stderr); t1 = time.time()
        while p.poll() is None:
            k = sum(os.path.getmtime(f) >= t1 for f in glob.glob(f"{prj}/tts/cache/*.json")) if extra else len(glob.glob(f"{prj}/tts/cache/*.json"))
            fortschritt("stimme", f"{was}: {k} von {len(extra[1].split(',')) if extra else n} Zeilen"); time.sleep(3)
        if p.returncode: raise RuntimeError("stimme.py ist gescheitert:\n" + log_ende("stimme"))
        return lies(f"{prj}/tts/stimme_bericht.json")
    r = sprechen([], "gesprochen")
    if r.get("schwach"): r = sprechen(["--only", ",".join(r["schwach"]), "--tries", "5"], "undeutliche Zeilen noch einmal")
    return {"bericht": r}
def geschaetzt(doc):
    """Zeiten schätzen, solange die Stimme noch rechnet (aus alten Folgen: im Schnitt 0,4 s je Zeile daneben). Die Zeichnung hängt an Wörtern, nicht an Sekunden."""
    t, prev, seg = .12, None, []
    for i, z in enumerate(doc["zeilen"]):
        ws = [w.replace("*", "") for w in z["text"].split()]
        if i: t += (.3 if z["scene"] != prev else .1) + float(doc["zeilen"][i - 1].get("hold", 0))
        prev = z["scene"]; g = [len(re.sub(r"\W", "", w)) + (3 if w[-1] in ".,:;!?" else 0) + 1.5 for w in ws]
        d = .39 + .051 * sum(len(re.sub(r"\W", "", w)) for w in ws) + .15 * sum(w[-1] in ".,:;!?" for w in ws); x, wt = t, []
        for w, k in zip(ws, g): e = d * k / sum(g); wt.append([w, round(x, 3), round(x + e * .95, 3)]); x += e
        seg.append({"id": z["id"], "scene": z["scene"], "cap": " ".join(ws), "say": " ".join(ws), "score": 1, "emph": [w.replace("*", "") for w in z["text"].split() if "*" in w],
                    "start": round(t, 3), "end": round(t + d, 3), "words": wt}); t += d
    if doc.get("musik"):                                              # Song des Nutzers: dieselbe Verteilung auf die Takte wie bei der echten Stimme
        starts, tempi, gesamt, hin = takt.legen(doc["zeilen"], [s["end"] - s["start"] for s in seg], doc["musik"])
        for s, a, f in zip(seg, starts, tempi):
            s0 = s["start"]; um = lambda x: round(a + (x - s0) / f, 3); s["words"] = [[w, um(x), um(y)] for w, x, y in s["words"]]; s["end"] = um(s["end"]); s["start"] = round(a, 3)
        for h in hin: print("TAKT (geschätzt) " + h)
        return {"total": round(gesamt, 3), "segments": seg, "takt": takt.fuer_timing(doc["musik"]), "geschaetzt": True}
    return {"total": round(t + 2.6, 3), "segments": seg, "geschaetzt": True}
def vorbereiten():
    """Sobald der Text steht: Stimme im Hintergrund sprechen lassen und sofort den Tafelplan drucken (mit geschätzten Zeiten)."""
    prj = ST["prj"]; doc = lies(f"{prj}/sprechertext.json"); key = text_hash(doc); s = job_stand("stimme")
    if s.get("key") != key or s.get("stand") not in ("laeuft", "fertig"):
        if s.get("stand") == "laeuft":                                    # spricht noch einen alten Text
            try: os.killpg(s["pid"], 15)
            except OSError: pass
        for f in (f"{prj}/tts/timing.json", f"{prj}/tts/stimme_bericht.json"):
            if os.path.exists(f): os.remove(f)
        job_starten("stimme", key)
    if ST.get("geruest") != key:
        web = f"{prj}/web"; os.makedirs(f"{prj}/tts", exist_ok=True)
        if os.path.exists(f"{web}/cells.js"): os.replace(f"{web}/cells.js", f"{web}/cells_alt.js")
        g = subprocess.run([sys.executable, f"{HIER}/animation/geruest.py", "--prj", prj, "--nr", ST["folge"], "--force", "--zeiten", schreib(f"{prj}/tts/zeiten_geschaetzt.json", geschaetzt(doc))], capture_output=True, text=True)
        if g.returncode: ende("FEHLER beim Gerüst:\n" + g.stderr[-1500:])
        os.replace(f"{web}/cells.js", f"{web}/grundfassung.js"); schreib(f"{web}/tafelplan.json", {"text": g.stdout}); ST["geruest"] = key; merken()
        if os.path.exists(f"{prj}/zeichnung.js"): shutil.copy2(f"{prj}/zeichnung.js", f"{web}/cells.js")
    print("Die Stimme wird im Hintergrund gesprochen (rund 4 Minuten). Nicht darauf warten.")
    if os.path.exists(f"{prj}/web/cells.js"): print("Die Zeichnung aus dem letzten Lauf liegt schon in web/cells.js.\nWEITER mit Schritt 4: redakteur.py tafeln (nur nacharbeiten, was dort als Fehler steht).")
    else: print((lies(f"{prj}/web/tafelplan.json") or {}).get("text", "").strip() + f"\nDie Sekunden im Plan sind geschätzt.\nWEITER mit Schritt 4 (Animation): {HIER}/anleitung/zeichnen.md lesen, dann {prj}/web/cells.js neu schreiben.")
def echte_zeiten():
    """Übernimmt die Zeiten der gesprochenen Stimme in die Animation, sobald es sie gibt. Rückgabe: Kennung der Zeiten, die jetzt gelten."""
    prj = ST["prj"]; js = f"{prj}/web/timing.js"; tm = lies(f"{prj}/tts/timing.json")
    if tm and job_stand("stimme").get("stand") == "fertig":
        neu = "window.TIMING=" + json.dumps(tm, ensure_ascii=False) + ";\n"
        if open(js, encoding="utf-8").read() != neu:
            with open(js, "w", encoding="utf-8") as f: f.write(neu)
    return sha(open(js, encoding="utf-8").read())
def pruefe_tafeln():
    """Misst die Tafeln (pruefen.js) und die Regeln im Bildtext. Rückgabe: in Ordnung?, Ausgabe."""
    prj = ST["prj"]; zeiten = echte_zeiten(); src = open(f"{prj}/web/cells.js", encoding="utf-8").read()
    r = subprocess.run(["node", "pruefen.js"], cwd=f"{prj}/web", capture_output=True, text=True, timeout=400); aus = [(r.stdout + r.stderr[-800:]).strip()]
    rep = lies(f"{prj}/pruefung/bericht.json", {}) or {}; doc, dos = lies(f"{prj}/sprechertext.json"), lies(f"{prj}/dossier.json", {})
    f, w, _ = regeln.inhalt({"zeilen": [], "sprache": doc.get("sprache")}, src, None); w = [x for x in w if "dossier.json" not in x["was"]]
    _, w2, _ = regeln.inhalt(doc, src, dos or None); w += [x for x in w2 if str(x.get("wo", "")).startswith("Bild")]
    aus += [f"- FEHLER {x['wo']}: {x['was']}" for x in f] + [f"- Hinweis {x['wo']}: {x['was']}" for x in {(x['wo'], x['was']): x for x in w}.values()]
    ok = bool(rep.get("ok")) and not f; rep.update(inhalt=[x["was"] for x in f], ok=ok, zeiten=zeiten); schreib(f"{prj}/pruefung/bericht.json", rep)
    return ok, "\n".join(aus)
def job_film(trotzdem=False, vorab=False):
    """Alles, was nicht aufeinander wartet, läuft gleichzeitig: Bilder rechnen, Ton mischen, Tafeln mit den echten Zeiten nachprüfen.
    „tafeln“ startet diesen Schritt schon im Hintergrund, während der Redakteur noch die Bögen ansieht. vorab = die Tafeln haben noch Fehler:
    nur Bilder rechnen; was sich danach nicht ändert, liegt dann schon im Stück-Speicher."""
    prj = ST["prj"]; web = f"{prj}/web"; schritt = lambda t: fortschritt("film", t); t0 = time.time()
    warte_auf("stimme", "film"); e = umgebung(); zeiten = echte_zeiten(); uhr = {"warten": round(time.time() - t0)}; os.makedirs(f"{prj}/out", exist_ok=True)
    src = open(f"{web}/cells.js", encoding="utf-8").read(); bild = sha(src, zeiten, open(f"{web}/config.js", encoding="utf-8").read()); rep = lies(f"{prj}/pruefung/bericht.json", {}) or {}
    musik = "bibliothek" if glob.glob(f"{HIER}/mix/bibliothek/*.*") else "synth"
    def mischen(nur, pegel=.5): lauf([sys.executable, f"{HIER}/mix/mischen.py", "--prj", prj, "--id", ST["kurz"], "--py", e["PY"], "--musik", musik, "--musik-pegel", str(pegel), "--nur", nur], env=e)
    def ton():
        lauf(["node", "export_sfx.js"], cwd=web); lies_b = lambda f: open(f, "rb").read()
        k = hashlib.sha1(b"|".join([lies_b(f) for f in [f"{prj}/audio/sfx_cues.json", f"{prj}/audio/voice.wav", f"{prj}/tts/timing.json", *sorted(glob.glob(f"{HIER}/mix/*.py"))]]
                                   + [json.dumps((lies(f"{prj}/sprechertext.json") or {}).get("musik"), sort_keys=True).encode(), musik.encode()])).hexdigest()
        if (lies(f"{prj}/audio/ton_stand.json") or {}).get("sha") != k or not os.path.exists(f"{prj}/audio/mix.m4a"):      # gleiche Töne, gleiche Stimme: nicht neu mischen
            mischen("ton"); schreib(f"{prj}/audio/ton_stand.json", {"sha": k})
        uhr["ton"] = round(time.time() - t0)
    def tafeln():
        if rep.get("zeiten") == zeiten: return
        ok, text = pruefe_tafeln(); uhr["tafeln"] = round(time.time() - t0)
        if not ok and not trotzdem: raise RuntimeError("Mit den echten Sprechzeiten stimmt die Zeichnung noch nicht ganz:\n" + text + "\nIn cells.js beheben, dann „tafeln“ und „film“.")
    p = None
    with ThreadPoolExecutor(2) as P:
        neben = [] if vorab else [P.submit(ton), P.submit(tafeln)]
        try:
            if (lies(f"{prj}/out/bild.json") or {}).get("sha") != bild:    # gleiche Zeichnung, gleiche Zeiten: Bilder nicht noch einmal rechnen
                p = subprocess.Popen(["node", "render.js", "--out", "../out/video_noaudio.mp4", "--klein", "../out/klein_noaudio.mp4", "--speicher", "../out/stuecke"], cwd=web, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
                schritt("Bilder werden gerechnet")
                for z in p.stdout:
                    print(z, end="", flush=True); m = re.match(r"(\d+)/(\d+) ", z)
                    if m: schritt(f"Bilder werden gerechnet: {round(100 * int(m.group(1)) / int(m.group(2)))} %")
                    for n in neben:
                        if n.done(): n.result()                            # Fehler sofort melden statt erst nach dem Rechnen
                if p.wait(): raise RuntimeError("render.js ist gescheitert:\n" + log_ende("film"))
                schreib(f"{prj}/out/bild.json", {"sha": bild}); uhr["bild"] = round(time.time() - t0)
            for n in neben: n.result()
        except BaseException:
            if p and p.poll() is None: p.terminate()
            raise
    if vorab: return {"vorab": True}
    rep = lies(f"{prj}/pruefung/bericht.json", {}) or {}
    schreib(f"{prj}/animation_bericht.json", {"ok": True, "tafeln": [{"code": c, "titel": t} for c, t in re.findall(r"code:\s*'([^']+)',\s*title:\s*['\"]([^'\"]*)", src)],
            "hinweise": ["trotz gemeldeter Tafelfehler übernommen"] if trotzdem and not rep.get("ok") else [], "pruefung": {k: v for k, v in rep.items() if k not in ("boegen", "sha", "zeiten")}})
    def messen():
        mischen("bild"); schritt("Das Video wird gemessen")
        lauf([e["PY"], f"{HIER}/pruefer/pruefen.py", "--prj", prj, "--asr", e["PARAKEET_DIR"], "--video", f"{prj}/out/{ST['kurz']}_tiktok.mp4", "--bilder", "12"], env=e)
        return lies(f"{prj}/pruefer/pruefer_bericht.json")
    schritt("Bild und Ton werden zusammengefügt"); r = messen()
    if any(f.get("an") == "mix" and "verständlich" in f["was"] for f in r["fehler"]): schritt("Musik wird leiser gemischt"); mischen("ton", .32); os.remove(f"{prj}/audio/ton_stand.json"); r = messen()
    uhr["gesamt"] = round(time.time() - t0)
    return {"urteil": r["urteil"], "zeiten": uhr}
def cmd__job(a):
    name = a[0]; t0 = time.time(); s = lies(f"{JOBS}/{name}.json", {}) or {}
    for _ in range(50):                                        # der Starter trägt die Prozessnummer kurz nach dem Start ein
        if s.get("pid") == os.getpid(): break
        time.sleep(.1); s = lies(f"{JOBS}/{name}.json", {}) or {}
    try:
        d = {"einrichten": job_einrichten, "stimme": job_stimme, "film": lambda: job_film("trotzdem" in a[1:], "vorab" in a[1:])}[name]()
        s.update(stand="fertig", daten=d)
    except Exception as ex: s.update(stand="fehler", text=f"{ex}"[:1800])
    s["dauer"] = round(time.time() - t0)
    if s["stand"] == "fertig": z = lies(f"{JOBS}/zeiten.json", {}) or {}; z[name] = s["dauer"]; schreib(f"{JOBS}/zeiten.json", z)
    schreib(f"{JOBS}/{name}.json", s)

# ---------------------------------------------------------------- start
def dok(ordner, sammlung, did):
    for p in [f"{ordner}/{sammlung}/{did}.json"] + glob.glob(f"{ordner}/**/{sammlung}/{did}.json", recursive=True):
        d = lies(p)
        if isinstance(d, dict): return d["data"] if isinstance(d.get("data"), dict) and "version" in d else d
def alle(ordner, sammlung):
    out = {}
    for p in sorted(glob.glob(f"{ordner}/**/{sammlung}/*.json", recursive=True)):
        did = os.path.basename(p)[:-5]; out[did] = dok(ordner, sammlung, did)
    return {k: v for k, v in out.items() if v}
def kurzname(titel):
    t = titel.lower()
    for a, b in (("ä", "ae"), ("ö", "oe"), ("ü", "ue"), ("ß", "ss")): t = t.replace(a, b)
    fuell = {"dein", "deine", "deinen", "deiner", "warum", "wieso", "wirklich", "eine", "einer", "einen", "oder", "nach", "beim", "gegen", "durch", "macht", "sind", "wird", "kann", "ohne", "mehr", "viel", "wenn", "dich", "diese", "dieser", "fuers", "ueber", "unter", "welche", "wann"}
    return next((w for w in re.findall(r"[a-z0-9]+", t) if len(w) >= 4 and w not in fuell), "video")
def text_hash(doc): return sha(*[f"{z['id']}|{z['scene']}|{z['text']}|{z.get('hold', '')}" for z in doc["zeilen"]], *([json.dumps(doc["musik"], sort_keys=True)] if doc.get("musik") else []))
def cmd_start(a):
    global ST
    art = (a[0] if a else "").upper(); ordner = a[-1] if len(a) > 1 else ""
    if art not in ("THEMEN", "VIDEO") or not os.path.isdir(ordner): ende("Aufruf: start THEMEN <ordner>  oder  start VIDEO <id> [NEU] <ordner>")
    ag = dok(ordner, "agenten", "redakteur") or {}
    if ag.get("zustand") == "arbeitet" and ag.get("aktualisiert"):
        alt = (jetzt() - datetime.datetime.fromisoformat(ag["aktualisiert"].replace("Z", "+00:00"))).total_seconds() / 60
        if alt < SPERRE_MIN: ende(f"GESPERRT: Ein anderer Lauf arbeitet gerade an „{ag.get('titel') or 'neuen Themen'}“ (letztes Lebenszeichen vor {alt:.0f} Minuten). Nichts schreiben, sofort beenden.", 3)
    berlin = datetime.datetime.now(ZoneInfo("Europe/Berlin"))
    ST = {"aufgabe": art, "lauf": berlin.strftime("%Y%m%d-%H%M"), "start": iso(), "ordner": os.path.abspath(ordner), "vorhanden": ["agenten/redakteur"] if ag else []}
    if art == "THEMEN":
        T = alle(ordner, "themen"); g = {}
        for d in T.values(): g.setdefault(d.get("status") or "neu", []).append(d)
        print(f"BEREIT · Lauf {ST['lauf']} · heute {berlin:%d.%m.%Y} · {len(T)} bekannte Themen. Keines davon und keine Variante davon noch einmal vorschlagen:")
        for s, wort in (("freigegeben", "gewollt"), ("produziert", "gewollt, Video fertig"), ("neu", "noch offen"), ("verborgen", "NICHT gewollt, auch nichts Ähnliches")):
            if g.get(s): print(f"[{wort}] " + " | ".join(d.get("titel", "?") + (f" (Notiz des Nutzers: {' '.join(d['notiz'].split())[:160]})" if d.get("notiz") else "") for d in g[s]))
        merken(); speichern(agent_doc(1)); return
    tid = a[1]; neu = any(x.upper() == "NEU" for x in a[2:-1])
    t = dok(ordner, "themen", tid); prod = dok(ordner, "produktion", tid) or {}
    if not t: ende(f"Das Thema {tid} gibt es nicht (Datei themen/{tid}.json fehlt).")
    if t.get("status") not in ("freigegeben", "produziert"): ende(f"„{t.get('titel')}“ ist nicht bestätigt (Status {t.get('status')}). Kein Video machen.")
    if prod.get("stand") == "fertig" and not neu: ende(f"„{t.get('titel')}“ hat schon ein fertiges Video. Nichts tun.")
    folge = prod.get("folge") or t.get("folge") or f"{max([6] + [int(p['folge']) for p in alle(ordner, 'produktion').values() if str(p.get('folge', '')).isdigit()]) + 1:02d}"
    dos, spr, zei = dok(ordner, "dossiers", tid), dok(ordner, "sprechertexte", tid), dok(ordner, "zeichnungen", tid)
    # Alle Videos sind englisch (Wunsch des Nutzers, 22.12.2026). Alte deutsche Texte dienen als Vorlage; nur die Überarbeitung eines fertigen deutschen Videos bleibt deutsch.
    war = (spr or {}).get("sprache") or "de"; sprache = t.get("sprache") or (war if spr and prod.get("stand") == "fertig" else "en"); alt = spr if spr and (neu or war != sprache) else None
    if war != sprache: spr = zei = None
    kurz = f"folge{folge}_{kurzname((spr or {}).get('videotitel') or t.get('titel') or tid)}"; prj = f"{FILM}/{kurz}"
    ST.update(id=tid, titel=(spr or {}).get("videotitel") or t.get("titel"), folge=str(folge), sprache=sprache, kurz=kurz, prj=prj, neu=neu)
    ST["vorhanden"] += [f"{s}/{tid}" for s, d in (("produktion", prod), ("dossiers", dos), ("sprechertexte", spr or alt), ("zeichnungen", dok(ordner, "zeichnungen", tid)), ("videos", dok(ordner, "videos", tid))) if d]
    ST["prod"] = {**{k: v for k, v in prod.items() if k not in ("angefragt", "text", "grundfassung")}, "thema": tid, "titel": ST["titel"], "stand": "laeuft", "folge": str(folge), "lauf": ST["lauf"], "gestartet": ST["start"], "hinweis": None}
    os.makedirs(prj, exist_ok=True)
    if dos: schreib(f"{prj}/dossier.json", dos)
    if alt: schreib(f"{prj}/sprechertext_alt.json", alt)
    elif spr: schreib(f"{prj}/sprechertext.json", spr)
    if zei and spr and not neu and zei.get("text") == text_hash(spr):
        with open(f"{prj}/zeichnung.js", "w", encoding="utf-8") as f: f.write(zei["cells"])
    if job_stand("einrichten").get("stand") not in ("laeuft", "fertig"): job_starten("einrichten", "1")
    schritt = 1 if not dos else (2 if neu or not spr else 3)
    print(f"BEREIT · Folge {folge} · Projektordner {prj}\nTHEMA „{t.get('titel')}“ · {t.get('kategorie', '')}")
    if ST["sprache"] == "en": print(ENGLISCH)
    if schritt < 3 or neu:
        for k, w in (("hook", "Hook"), ("warum", "Warum"), ("evidenz", "Evidenz")):
            if t.get(k): print(f"{w}: {t[k]}")
        for p in t.get("punkte") or []: print(f"- {p}")
        for q in t.get("quellen") or []: print(f"Quelle: {q.get('t')} {q.get('u')}")
    if t.get("musik"): print("MUSIK: Der Nutzer legt später selbst einen Song darunter. Als Feld „musik“ in sprechertext.json übernehmen und „anker“ ergänzen (skript.md, „Song des Nutzers“): " + json.dumps(t["musik"], ensure_ascii=False))
    if t.get("notiz"): print(f"Notiz des Nutzers: {t['notiz'][:600]}")
    print("Fertig: " + (", ".join([n for n, d in (("Recherche", dos), ("Text", spr and not neu), ("Zeichnung", os.path.exists(f"{prj}/zeichnung.js"))) if d]) or "noch nichts"))
    print({1: f"WEITER mit Schritt 1 (Recherche): {HIER}/anleitung/recherche.md lesen.", 2: f"WEITER mit Schritt 2 (Text): {HIER}/anleitung/skript.md und {prj}/dossier.json lesen" + (f", dazu den alten Text {prj}/sprechertext_alt.json." + (" Er ist deutsch und geprüft: gleiche Aussagen und Quellen, auf Englisch neu geschrieben." if war != sprache else "") if alt else "."),
           3: "Text ist fertig."}[schritt])
    merken()
    if schritt == 3: vorbereiten(); schritt = 4
    speichern(agent_doc(schritt), produktion_doc(schritt))

# ---------------------------------------------------------------- Themen
def cmd_themen(a):
    if ST.get("aufgabe") != "THEMEN": ende("Erst „start THEMEN <ordner>“ ausführen.")
    X = lies(a[0] if a else f"{FILM}/themen.json"); E, W = [], []
    if isinstance(X, dict): X = X.get("themen")
    if not isinstance(X, list) or not X: ende("themen.json fehlt oder ist kein gültiges JSON (Liste mit bis zu 10 Themen).")
    alt = [d for d in alle(ST["ordner"], "themen").values()]; kat = {}
    for i, x in enumerate(X, 1):
        n = f"{i} „{str(x.get('titel'))[:40]}“"
        for k, m in (("titel", 70), ("hook", 120), ("warum", 220), ("evidenz", 160)):
            if not x.get(k): E.append(f"{n}: {k} fehlt")
            elif len(x[k]) > m: E.append(f"{n}: {k} hat {len(x[k])} statt höchstens {m} Zeichen")
        if not 2 <= len(x.get("punkte") or []) <= 4 or any(len(p) > 110 for p in x.get("punkte") or []): E.append(f"{n}: 2 bis 4 punkte mit je höchstens 110 Zeichen")
        if x.get("kategorie") not in KATEGORIEN: E.append(f"{n}: kategorie muss eine von {KATEGORIEN} sein")
        kat[x.get("kategorie")] = kat.get(x.get("kategorie"), 0) + 1
        if not 1 <= len(x.get("quellen") or []) <= 3 or any(not str(q.get("u", "")).startswith("https://") or not q.get("t") for q in x.get("quellen") or []): E.append(f"{n}: 1 bis 3 quellen mit t und https-Link u")
        if not isinstance(x.get("score"), int) or not 1 <= x["score"] <= 10: E.append(f"{n}: score 1 bis 10")
        for y in alt + X[:i - 1]:
            if difflib.SequenceMatcher(None, str(x.get("titel")).lower(), str(y.get("titel")).lower()).ratio() > .72: W.append(f"{n} klingt wie „{y.get('titel')}“ – wirklich neu?")
        alles = " ".join([str(x.get(k, "")) for k in ("titel", "hook", "warum", "evidenz")] + list(x.get("punkte") or []))
        for r, w in ((regeln.DOSIS, "Dosierung"), (regeln.QUELLE, "Bezugsquelle")):
            if r.search(alles): E.append(f"{n}: {w} „{r.search(alles).group(0).strip()}“ ist verboten")
    if len(X) > 10: E.append(f"{len(X)} Themen, höchstens 10")
    if max(kat.values()) > 3 and len(X) > 5: E.append(f"höchstens 3 Themen je Kategorie: {kat}")
    if len(kat) < 4 and len(X) >= 8: E.append("mindestens 4 verschiedene Kategorien")
    for w in W: print("HINWEIS " + w)
    if E: ende("FEHLER (korrigieren, dann noch einmal prüfen):\n- " + "\n- ".join(E))
    ein = []
    for i, x in enumerate(X, 1):
        tid = f"n{ST['lauf']}-{i:02d}"
        ein.append(("themen", tid, schreib(f"{DB}/{tid}.json", {**{k: x[k] for k in ("titel", "hook", "warum", "punkte", "kategorie", "evidenz", "quellen", "score")}, "status": "neu", "von": "redakteur", "lauf": ST["lauf"], "erstellt": ST["start"], "notiz": ""})))
    satz = f"{len(X)} neue Themen gefunden"
    print(f"OK · {satz}")
    speichern(*ein, lauf_doc("fertig", satz, gewaehlt=len(X), themen=[e[1] for e in ein]), agent_doc(1, "fertig", f"{len(X)} neue Themen für dich!", zuletzt=iso()))

# ---------------------------------------------------------------- Dossier und Text
def lang(E, wo, s, m, spiel=1.12):
    if not isinstance(s, str) or not s.strip(): E.append(f"{wo} fehlt")
    elif len(s) > m * spiel: E.append(f"{wo}: {len(s)} statt höchstens {m} Zeichen")
def cmd_dossier(a):
    braucht_video(); p = f"{ST['prj']}/dossier.json"; d = lies(p); E, W = [], []
    if not isinstance(d, dict): ende(f"{p} fehlt oder ist kein gültiges JSON.")
    Q = {q.get("n"): q for q in d.get("quellen") or []}
    if d.get("urteil") not in ("solide", "gemischt", "duenn"): E.append("urteil: solide, gemischt oder duenn")
    lang(E, "fazit", d.get("fazit"), 400); lang(E, "kernbotschaft", d.get("kernbotschaft"), 140)
    for k, u, o in (("check", 1, 9), ("befunde", 4, 8), ("zahlen", 2, 6), ("ablauf", 3, 6), ("mythen", 0, 3), ("grenzen", 2, 5), ("bildideen", 2, 4), ("offen", 0, 4), ("quellen", 4, 12)):
        d.setdefault(k, [])
        if not isinstance(d[k], list) or not u <= len(d[k]) <= o: E.append(f"{k}: {u} bis {o} Einträge")
    for i, x in enumerate(d["check"], 1):
        if x.get("ergebnis") not in ("bestaetigt", "praezisiert", "korrigiert", "nicht_belegt"): E.append(f"check {i}: ergebnis bestaetigt | praezisiert | korrigiert | nicht_belegt")
        lang(E, f"check {i} aussage", x.get("aussage"), 200); lang(E, f"check {i} hinweis", x.get("hinweis"), 240)
    for i, x in enumerate(d["befunde"], 1):
        if x.get("status") not in ("belegt", "teilweise", "unklar", "widerlegt"): E.append(f"befunde {i}: status belegt | teilweise | unklar | widerlegt")
        lang(E, f"befunde {i} aussage", x.get("aussage"), 200); lang(E, f"befunde {i} beleg", x.get("beleg"), 260)
        if not x.get("q"): E.append(f"befunde {i}: q (Quellennummern) fehlt")
    for i, x in enumerate(d["zahlen"], 1): lang(E, f"zahlen {i} wert", x.get("wert"), 60); lang(E, f"zahlen {i} bedeutung", x.get("bedeutung"), 140)
    for i, x in enumerate(d["ablauf"], 1): lang(E, f"ablauf {i}", x, 160)
    for q in d["quellen"]:
        if not str(q.get("u", "")).startswith("https://") or not q.get("t"): E.append(f"Quelle {q.get('n')}: t und https-Link u nötig")
        if q.get("art") not in ARTEN: E.append(f"Quelle {q.get('n')}: art muss eine von {', '.join(ARTEN)} sein")
        if q.get("gelesen") not in ("volltext", "abstract", "suchergebnis", "presse"): E.append(f"Quelle {q.get('n')}: gelesen volltext | abstract | suchergebnis | presse")
    if len(Q) != len(d["quellen"]): E.append("Quellen brauchen eindeutige Nummern n")
    for k in ("check", "befunde", "zahlen", "mythen"):
        for i, x in enumerate(d[k], 1):
            if not set(x.get("q") or []) <= set(Q): E.append(f"{k} {i}: q verweist auf unbekannte Quelle")
    alles = json.dumps({k: v for k, v in d.items() if k != "quellen"}, ensure_ascii=False)
    for m in regeln.DOSIS.finditer(alles): W.append(f"Menge „{m.group(0).strip()}“: Mengen aus Studien nur in Worten beschreiben")
    if E: ende("FEHLER (korrigieren, dann noch einmal prüfen):\n- " + "\n- ".join(E[:20]))
    for w in W[:6]: print("HINWEIS " + w)
    d.update(thema=ST["id"], titel=ST["prod"]["titel"], lauf=ST["lauf"], aktualisiert=iso()); schreib(p, d)
    korr = sum(x["ergebnis"] in ("korrigiert", "nicht_belegt") for x in d["check"])
    print(f"OK · Dossier: {d['urteil']}, {len(d['befunde'])} Befunde, {len(Q)} Quellen, {korr} Korrekturen\nWEITER mit Schritt 2 (Text): {HIER}/anleitung/skript.md lesen.")
    speichern(("dossiers", ST["id"], p), agent_doc(2), produktion_doc(2, recherche={"urteil": d["urteil"], "fazit": d["fazit"][:300], "nq": len(Q), "korrekturen": korr, "aktualisiert": d["aktualisiert"]}))
def cmd_text(a):
    braucht_video(); p = f"{ST['prj']}/sprechertext.json"; d = lies(p); dos = lies(f"{ST['prj']}/dossier.json", {}); E, W = [], []
    if not isinstance(d, dict) or not isinstance(d.get("zeilen"), list): ende(f"{p} fehlt oder ist kein gültiges JSON mit „zeilen“.")
    Q = {q["n"]: q for q in dos.get("quellen", [])}; en = ST.get("sprache") == "en"; merke, schluss = ("Remember", SCHLUSS_EN) if en else ("Merke", SCHLUSS); Z = d["zeilen"]; d.update({"sprache": "en"} if en else {}); roh = lambda t: t.replace("*", ""); vor = "habcdef"
    w = sum(len(roh(z["text"]).split()) for z in Z); sc = sorted({z["scene"] for z in Z})
    if sc != list(range(len(sc))) or not 5 <= len(sc) <= 7: E.append(f"5 bis 7 Szenen, durchnummeriert ab 0 (jetzt {sc})")
    if [z["scene"] for z in Z] != sorted(z["scene"] for z in Z): E.append("Zeilen müssen nach Szenen sortiert sein")
    if not 16 <= len(Z) <= 24: E.append(f"16 bis 24 Zeilen (jetzt {len(Z)})")
    if not 190 <= w <= 245: E.append(f"190 bis 245 Wörter (jetzt {w})")
    nr = {}
    for z in Z:
        nr[z["scene"]] = nr.get(z["scene"], 0) + 1; soll = (vor[z["scene"]] if z["scene"] < 7 else "?") + str(nr[z["scene"]])
        if z["id"] != soll: E.append(f"Zeile {z['id']} muss {soll} heißen")
        if len(z["text"]) > 170: E.append(f"{z['id']}: {len(z['text'])} statt höchstens 170 Zeichen")
        if z["text"].count("*") % 2: E.append(f"{z['id']}: ungerade Zahl von Sternchen")
        if len(re.findall(r"\*[^*]+\*", z["text"])) > 3: W.append(f"{z['id']}: sehr viele betonte Wörter")
        if not set(z.get("q") or []) <= set(Q): E.append(f"{z['id']}: q verweist auf unbekannte Quelle")
        for m in re.finditer(r"\d\s?(?:mg|µg|mcg|ml|IE|I\.E\.|g)\b", roh(z["text"])): E.append(f"{z['id']}: Menge „{m.group(0)}“ – Mengen nur in Worten beschreiben")
    if sum(bool(z.get("hold")) for z in Z) != 1 or not any(z.get("hold") and z["text"].startswith(merke) and z["scene"] == sc[-1] for z in Z): E.append(f"genau eine Zeile „{merke}: …“ in der letzten Szene mit \"hold\": 1.6")
    if "?" not in Z[-1]["text"]: E.append("die letzte Zeile muss eine Frage an die Zuschauer sein")
    S = d.get("szenen") or []
    if [s.get("scene") for s in S] != sc: E.append("szenen: genau ein Eintrag je Szene, in Reihenfolge")
    for s in S: lang(E, f"Szene {s.get('scene')} kapitel", s.get("kapitel"), 24, 1); lang(E, f"Szene {s.get('scene')} bild", s.get("bild"), 220)
    for s in S:
        if len(s.get("einblendung") or "") > 40: E.append(f"Szene {s['scene']} einblendung: höchstens 40 Zeichen")
    lang(E, "videotitel", d.get("videotitel"), 60, 1); lang(E, "beschreibung", d.get("beschreibung"), 700, 1)
    if not str(d.get("beschreibung", "")).endswith(schluss): E.append(f"beschreibung muss enden mit: {schluss}")
    d["tags"] = [re.sub(r"[#\s]", "", str(x)).lower() for x in d.get("tags") or []]
    if not 4 <= len(d["tags"]) <= 7: E.append("4 bis 7 tags")
    if not 1 <= len(d.get("vorsicht") or []) <= 4: E.append("vorsicht: 1 bis 4 Punkte")
    if len(d.setdefault("aussprache", [])) > 8: E.append("aussprache: höchstens 8 Einträge")
    d["hook"] = " ".join(roh(z["text"]) for z in Z if z["scene"] == 0)
    if len(d["hook"]) > 160: E.append(f"Hook (Szene 0) hat {len(d['hook'])} statt höchstens 160 Zeichen")
    mu = d.get("musik")
    if mu:
        if not all(isinstance(mu.get(k), (int, float)) for k in ("bpm", "start", "einsatz", "ruhe")) or not mu.get("titel"): E.append("musik: titel, bpm, start, einsatz, ruhe nötig")
        erste = {next(z["id"] for z in Z if z["scene"] == s) for s in sc}
        if not mu.get("anker") or not set(mu["anker"]) <= (erste if not d.get("aufbau") else {z["id"] for z in d["zeilen"]}): E.append("musik.anker: nur erste Zeilen einer Szene, z. B. {\"a1\": 4}")
    if d.get("aufbau"): E = [x for x in E if x.startswith(("musik", "beschreibung", "videotitel")) or "Menge" in x]      # Übersetzung einer Folge 1 bis 6: Aufbau wie im Original, andere Länge und Schlusszeile sind gewollt
    f, hin, _ = regeln.inhalt(d, "", dos); E += [f"{x['wo']}: {x['was']}" for x in f]; W += [f"{x.get('wo', '')}: {x['was']}" for x in hin]
    if E: ende("FEHLER (korrigieren, dann noch einmal prüfen):\n- " + "\n- ".join(E[:20]))
    for x in W[:10]: print("HINWEIS " + x)
    benutzt = sorted({n for z in Z for n in z.get("q") or []})
    d.update(thema=ST["id"], titel=lies(f"{ST['ordner']}/themen/{ST['id']}.json", {}).get("titel") or ST["titel"], lauf=ST["lauf"], aktualisiert=iso(), dossier=dos.get("aktualisiert"),
             quellen=[{"n": n, "t": Q[n]["t"], "u": Q[n]["u"]} for n in benutzt], woerter=w, dauer=round(w / 3.05 + sum(z.get("hold", 0) for z in Z)))
    vorher = lies(f"{ST['prj']}/sprechertext_alt.json") or {}
    if en and vorher.get("zeilen") and vorher.get("sprache") != "en": d["deutsch"] = {k: vorher.get(k) for k in ("videotitel", "beschreibung", "zeilen")}      # deutsche Fassung aufheben
    schreib(p, d); ST["titel"] = d["videotitel"]; merken()
    print(f"OK · Text: {len(Z)} Zeilen, {w} Wörter, etwa {d['dauer']} s"); vorbereiten()
    speichern(("sprechertexte", ST["id"], p), agent_doc(4), produktion_doc(4, titel=d["videotitel"], skript={"videotitel": d["videotitel"], "hook": d["hook"], "dauer": d["dauer"], "woerter": w, "aktualisiert": d["aktualisiert"]}))

# ---------------------------------------------------------------- Stimme, Tafeln, Film
def stimme_bericht(d):
    r = d["bericht"]; ST["prod"]["stimme"] = {k: r.get(k) for k in ("dauer", "min_asr", "mittel_asr")}; merken()
    return f"STIMME fertig · {r['dauer']} s · Verständlichkeit {r['mittel_asr']} (schwächste Zeile {r['min_asr']})" + (f" · undeutlich geblieben: {', '.join(r['schwach'])}" if r.get("schwach") else "")
def cmd_stimme(a):
    braucht_video(); doc = lies(f"{ST['prj']}/sprechertext.json")
    if not doc: ende("Erst den Sprechertext schreiben und mit „text“ prüfen.")
    print(stimme_bericht(job("stimme", text_hash(doc))))
def cmd_tafeln(a):
    braucht_video(); prj = ST["prj"]; cells = f"{prj}/web/cells.js"
    if not os.path.exists(cells): ende(f"{cells} fehlt. Zuerst zeichnen.")
    job_stoppen("film"); ok, text = pruefe_tafeln(); print(text); rep = lies(f"{prj}/pruefung/bericht.json", {}) or {}
    if not rep.get("seitenfehler") and job_stand("einrichten").get("stand") in ("laeuft", "fertig"): job_starten("film", film_key() if ok else "vorab", *([] if ok else ["vorab"]))
    if not ok: print("Noch nicht in Ordnung: alle Fehler gesammelt beheben, dann „tafeln“ noch einmal."); sys.exit(1)
    print("Der Film wird schon im Hintergrund gerechnet. Bögen ansehen. Passt alles: WEITER mit Schritt 5, redakteur.py film. Sonst alles gesammelt in cells.js ändern und „tafeln“ (nur geänderte Sekunden werden neu gerechnet).")
    speichern(("zeichnungen", ST["id"], schreib(f"{DB}/zeichnung.json", {"thema": ST["id"], "titel": ST["titel"], "cells": open(cells, encoding="utf-8").read(), "text": text_hash(lies(f"{prj}/sprechertext.json")), "aktualisiert": iso()})), agent_doc(5), produktion_doc(5))
def cmd_bild(a):
    braucht_video(); z = ",".join(x for x in re.split(r"[ ,]+", " ".join(a)) if re.fullmatch(r"\d+(\.\d+)?", x))
    if not z: ende("Aufruf: bild <Sekunde> [<Sekunde> …], höchstens 6")
    r = subprocess.run(["node", "pruefen.js", "--bild", z], cwd=f"{ST['prj']}/web", capture_output=True, text=True, timeout=200); print((r.stdout + r.stderr[-600:]).strip())
def film_key(trotz=False):
    rep = lies(f"{ST['prj']}/pruefung/bericht.json", {}) or {}; s = job_stand("stimme")
    return sha(rep["sha"], text_hash(lies(f"{ST['prj']}/sprechertext.json")), str(s.get("t0") or ""), "trotzdem" if trotz else "")
def cmd_film(a):
    braucht_video(); prj = ST["prj"]; cells = f"{prj}/web/cells.js"; trotz = "trotzdem" in a
    rep = lies(f"{prj}/pruefung/bericht.json", {}) or {}
    if not os.path.exists(cells): ende("web/cells.js fehlt. Zuerst zeichnen.")
    src = open(cells, encoding="utf-8").read()
    if rep.get("sha") != hashlib.sha1(src.encode()).hexdigest(): ende("cells.js wurde seit der letzten Prüfung geändert. Zuerst „tafeln“ ausführen.")
    if rep.get("inhalt") or rep.get("seitenfehler") or rep.get("wort_warnungen"): ende("Die Tafelprüfung meldet noch Fehler. Zuerst beheben.")
    if not rep.get("ok") and not trotz: ende("Die Tafelprüfung meldet noch Fehler. Beheben, oder „film trotzdem“, wenn die Meldung nachweislich falsch ist.")
    doc = lies(f"{prj}/sprechertext.json"); s = job_stand("stimme")
    if s.get("key") != text_hash(doc): vorbereiten(); ende("Der Text hat sich geändert, die Stimme spricht ihn gerade neu ein. Zeichnung anpassen, „tafeln“, dann „film“.")
    job("film", film_key(trotz), *(["trotzdem"] if trotz else []))
    print(stimme_bericht(job("stimme", text_hash(doc))))
    r = lies(f"{prj}/pruefer/pruefer_bericht.json"); m = r["messwerte"]; v = m.get("verstaendlichkeit") or {}
    print(f"FILM fertig · {m['video']['dauer']} s · {m['video']['mb']} MB · {m.get('lufs')} LUFS · Verständlichkeit im Mix {v.get('mittel')} (schwächste Zeile {v.get('min')})\nMessung: {r['urteil']}")
    for x in r["fehler"]: print(f"- FEHLER {x.get('wo', '')} {x['was']}" + (f" → {x['an']}" if x.get("an") else ""))
    for x in r["warnungen"][:8]: print(f"- Hinweis {x.get('wo', '')} {x['was']}")
    print("Bogen (Bild 1 = Titelbild): " + " ".join(f"{prj}/pruefer/{b['datei']}" for b in m.get("boegen", [])))
    print("WEITER, alles in einer Antwort: Bogen ansehen, diese drei Dateien hochladen, Liste speichern. Zeigt der Bogen doch einen Fehler, wird nach der Korrektur neu hochgeladen.")
    print(f"Hochladen: video {prj}/out/{ST['kurz']}_tiktok.mp4 · vorschau {prj}/out/vorschau.mp4 · cover {prj}/out/cover.jpg")
    speichern(agent_doc(6))

# ---------------------------------------------------------------- Abschluss
def cmd_fertig(a):
    braucht_video(); prj = ST["prj"]; o = {a[i][2:]: a[i + 1] for i in range(0, len(a) - 1, 2) if a[i].startswith("--")}
    ids = {k: o.get(k, "").rstrip("/").split("/")[-1] for k in ("video", "vorschau", "cover")}
    if not all(re.fullmatch(r"[0-9a-f]{16,64}", x) for x in ids.values()): ende(f"Drei Upload-IDs nötig (--video --vorschau --cover), bekommen: {ids}")
    if o.get("urteil") not in ("bestanden", "nacharbeit") or not o.get("text"): ende("--urteil bestanden|nacharbeit und --text \"1–2 Sätze\" nötig")
    r = lies(f"{prj}/pruefer/pruefer_bericht.json"); m = r["messwerte"]; doc = lies(f"{prj}/sprechertext.json"); spec = lies(f"{prj}/kanal/spec.json", {}) or {}
    urteil = "nacharbeit" if r["fehler"] else o["urteil"]; url = lambda k: f"/_blob/{ids[k]}"
    assets = {"vorschau": url("vorschau"), "vorschau_id": ids["vorschau"], "cover": url("cover"), "cover_id": ids["cover"], "voll": url("video"), "voll_id": ids["video"]}
    kurz = {"urteil": urteil, "fehler": len(r["fehler"]), "warnungen": len(r["warnungen"]), "zusammenfassung": o["text"][:500]}
    m2 = {k: v for k, v in m.items() if k not in ("boegen", "zahlen_ohne_beleg", "vorsicht")}
    if "verstaendlichkeit" in m2: m2["verstaendlichkeit"] = {k: v for k, v in m2["verstaendlichkeit"].items() if k != "zeilen"}
    spec.pop("src", None)
    video = {"thema": ST["id"], **({"sprache": "en"} if ST.get("sprache") == "en" else {}), "titel": ST["titel"], "folge": ST["folge"], "lauf": ST["lauf"], "aktualisiert": iso(), "dauer": m["video"]["dauer"], "groesse_mb": m["video"]["mb"], **assets, "kanal": spec,
             **({"musik": {**doc["musik"], "drin": False}} if doc.get("musik") else {}), "stimme": lies(f"{prj}/tts/stimme_bericht.json"), "animation": lies(f"{prj}/animation_bericht.json"), "mix": {k: v for k, v in (lies(f"{prj}/mix_bericht.json") or {}).items() if k not in ("datei", "vorschau", "cover")},
             "pruefung": {**kurz, "fehlerliste": r["fehler"], "hinweise": [f"{x.get('wo', '')} {x['was']}".strip() for x in r["warnungen"][:10]], "messwerte": m2}, "vorsicht": doc.get("vorsicht")}
    ST["prod"].update(assets, stand="fertig", dauer=m["video"]["dauer"], tafeln=len((video["animation"] or {}).get("tafeln") or []), pruefung=kurz, hinweis=None if urteil == "bestanden" else o["text"][:240])
    satz = f"Video fertig: „{ST['titel']}“ ({m['video']['dauer']:.0f} s, Prüfung: {'bestanden' if urteil == 'bestanden' else 'mit offenen Punkten'})"
    print(f"OK · {satz}")
    print("Liste speichern und PushNotification in derselben Antwort schicken, danach nur noch der Schlusssatz.")
    speichern(("videos", ST["id"], schreib(f"{DB}/video.json", video)), produktion_doc(7), lauf_doc("fertig", satz, dauer=m["video"]["dauer"]), agent_doc(7, "fertig", f"„{ST['titel']}“ ist fertig!", zuletzt=iso()))
def cmd_fehler(a):
    if not ST.get("aufgabe"): ende("Kein Lauf begonnen.")
    grund = " ".join(a).strip()[:240] or "Abgebrochen"; s = ST.get("schritt") or 1; ein = []
    if ST["aufgabe"] == "VIDEO": ein.append(produktion_doc(s, stand="fertig" if ST["prod"].get("voll") and ST.get("neu") else "fehler", hinweis=grund))
    speichern(*ein, lauf_doc("fehler", "Abgebrochen: " + grund), agent_doc(s, "fehler", grund[:120], zuletzt=iso()))
def cmd_status(a):
    if not ST.get("aufgabe"): ende("Kein Lauf begonnen.")
    speichern(agent_doc(ST.get("schritt") or 1, nachricht=" ".join(a)[:120] or None))

if __name__ == "__main__":
    b = sys.argv[1] if len(sys.argv) > 1 else ""
    f = globals().get("cmd_" + b.replace("-", "_"))
    if not f: ende("Befehle: start, themen, dossier, text, stimme, tafeln, bild, film, fertig, fehler, status")
    f(sys.argv[2:])
