#!/usr/bin/env python3
"""Videos aus dem Ordner eingang/ über Buffer auf Instagram Reels und TikTok planen.

    python pipeline.py probe          zeigt, was passieren würde (keine Verbindung nötig)
    python pipeline.py pruefen        testet Schlüssel und Kanäle
    python pipeline.py entwurf VIDEO  erster Test: nur Entwurf, nichts geht online
    python pipeline.py freigeben      nach deinem Blick auf den Entwurf
    python pipeline.py lauf           plant neue Videos ein und prüft den Status
    python pipeline.py status         prüft nur den Status
"""
import argparse
import hashlib
import json
import logging
import os
import shutil
import subprocess
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

import buffer_api as buffer
import medien

HIER = Path(os.environ.get("PIPELINE_ORDNER", Path(__file__).resolve().parent))
STANDARD = {"eingang": "eingang", "dienste": ["instagram", "tiktok"], "modus": "warteschlange",
            "abstand_minuten": 480, "max_wartend": 10, "max_versuche": 3}
log = logging.getLogger("pipeline")
probleme = []


def laden(name, sonst):
    pfad = HIER / name
    return json.loads(pfad.read_text(encoding="utf-8")) if pfad.exists() else sonst


def speichern(zustand):
    neu = HIER / "zustand.json.neu"
    neu.write_text(json.dumps(zustand, ensure_ascii=False, indent=1), encoding="utf-8")
    neu.replace(HIER / "zustand.json")


def melden(text):
    """Fehler protokollieren, in PROBLEME.txt schreiben und am Rechner anzeigen."""
    log.error(text)
    probleme.append(text)
    with open(HIER / "PROBLEME.txt", "a", encoding="utf-8") as f:
        f.write(f"{datetime.now():%d.%m.%Y %H:%M}  {text}\n")


def bescheid():
    if not probleme:
        return
    kurz = f"{len(probleme)} Problem(e), Details in PROBLEME.txt"
    try:
        if sys.platform == "darwin" and shutil.which("osascript"):
            subprocess.run(["osascript", "-e", f'display notification "{kurz}" with title "Videos"'])
        elif sys.platform == "win32" and shutil.which("msg"):
            subprocess.run(["msg", "*", kurz])
        elif shutil.which("notify-send"):
            subprocess.run(["notify-send", "Videos", kurz])
    except OSError:
        pass


def videos(einst):
    ordner = HIER / einst["eingang"]
    ordner.mkdir(exist_ok=True)
    teile = medien.serienteile()          # zuerst die Serie in der Reihenfolge der Teile, dann der Rest nach Nummer
    return sorted((p for p in ordner.iterdir() if p.suffix.lower() in (".mp4", ".mov")),
                  key=lambda p: (teile.get(medien.nummer(p), 10**6), medien.nummer(p) or 10**9, p.name))


def kennung(pfad):
    h = hashlib.sha256()
    with open(pfad, "rb") as f:
        for stueck in iter(lambda: f.read(1 << 20), b""):
            h.update(stueck)
    return h.hexdigest()[:20]


def ziele(einst):
    """Organisation und je gewünschtem Dienst genau ein Kanal."""
    for org in buffer.organisationen():
        alle = buffer.kanaele(org["id"])
        gefunden = {}
        for dienst in einst["dienste"]:
            passend = [k for k in alle if k["service"].lower() == dienst]
            wunsch = einst.get("kanal_" + dienst)
            if wunsch:
                passend = [k for k in passend if wunsch in (k["id"], k["name"])]
            if len(passend) > 1:
                raise buffer.BufferFehler(
                    f"Mehrere {dienst}-Kanäle. Trage kanal_{dienst} in einstellungen.json ein.")
            if passend:
                gefunden[dienst] = passend[0]
        if gefunden:
            return org["id"], gefunden
    raise buffer.BufferFehler("Kein passender Kanal in Buffer verbunden.")


def probe(einst):
    zustand = laden("zustand.json", {"videos": {}})
    liste = videos(einst)
    if not liste:
        log.info("Keine Videos in %s.", HIER / einst["eingang"])
    for v in liste:
        stand = zustand["videos"].get(kennung(v), {}).get("dienste", {})
        try:
            i = medien.pruefen(v)
            text, woher = medien.bildunterschrift(v)
        except (ValueError, OSError, subprocess.CalledProcessError) as e:
            melden(f"{v.name}: {e}")
            continue
        offen = [d for d in einst["dienste"] if stand.get(d, {}).get("stand") != "geplant"]
        log.info("%s | %sx%s, %.0f s | Text aus %s | offen: %s", v.name, i["breite"], i["hoehe"],
                 i["dauer"], woher, ", ".join(offen) or "nichts")
        log.info("    %s", text.replace("\n", " ")[:110])


def posten(video, eintrag, einst, org, kanaele, zustand, frei, entwurf=False):
    """Ein Video für alle offenen Dienste anlegen. frei: freie Plätze je Dienst."""
    text, woher = medien.bildunterschrift(video)
    for dienst, kanal in kanaele.items():
        d = eintrag["dienste"].setdefault(dienst, {"versuche": 0})
        if d.get("stand") in ("geplant", "gesendet", "unklar"):
            continue
        if not entwurf and (frei[dienst] <= 0 or d["versuche"] >= einst["max_versuche"]):
            continue
        if "asset" not in eintrag:
            datei = medien.vorbereiten(video, HIER / "arbeit")
            eintrag["asset"] = buffer.hochladen(datei, org)
            speichern(zustand)
        modus, faellig = "addToQueue", None
        if not entwurf and einst["modus"] == "sofort":
            modus = "shareNow"
        elif not entwurf and einst["modus"] == "abstand":
            modus = "customScheduled"
            letzter = zustand.get("letzter_termin", {}).get(dienst)
            jetzt = datetime.now(timezone.utc) + timedelta(minutes=5)
            wann = max(jetzt, datetime.fromisoformat(letzter)
                       + timedelta(minutes=einst["abstand_minuten"])) if letzter else jetzt
            faellig = wann.strftime("%Y-%m-%dT%H:%M:%S.000Z")
        d["versuche"] += 1
        d["stand"] = "unklar"  # falls der Lauf genau jetzt abbricht: nicht doppelt posten
        speichern(zustand)
        try:
            p = buffer.beitrag_anlegen(kanal["id"], dienst, text, eintrag["asset"], modus,
                                       faellig, entwurf)
        except buffer.Unklar as e:
            melden(f"{video.name} ({dienst}): {e} Bitte in Buffer nachsehen, ob der Beitrag da ist.")
            speichern(zustand)
            continue
        except buffer.BufferFehler as e:
            d["stand"] = "fehler"
            d["meldung"] = str(e)
            speichern(zustand)
            if isinstance(e, buffer.Limit):
                raise
            melden(f"{video.name} ({dienst}): {e}")
            continue
        d.update(stand="entwurf" if entwurf else "geplant", post=p["id"])
        d.pop("meldung", None)
        if faellig:
            zustand.setdefault("letzter_termin", {})[dienst] = faellig.replace("Z", "+00:00")
        if not entwurf:
            frei[dienst] -= 1
        speichern(zustand)
        log.info("%s -> %s: %s (Text aus %s)", video.name, dienst, d["stand"], woher)


def status(zustand):
    offen = [(e, d, x) for e in zustand["videos"].values() for d, x in e["dienste"].items()
             if x.get("stand") == "geplant"]
    for eintrag, dienst, x in offen[:30]:  # schont das Anfragelimit
        p = buffer.beitrag(x["post"])
        if p["status"] == "sent":
            x["stand"] = "gesendet"
            log.info("%s -> %s ist online.", eintrag["datei"], dienst)
        elif p["status"] == "error":
            x["stand"] = "fehler"
            x["versuche"] = 99  # nicht automatisch neu posten, erst ansehen
            melden(f"{eintrag['datei']} ({dienst}): Veröffentlichung fehlgeschlagen: "
                   f"{(p.get('error') or {}).get('message', 'ohne Meldung')}")
        speichern(zustand)


def lauf(einst):
    zustand = laden("zustand.json", {"videos": {}})
    if not zustand.get("freigegeben"):
        melden("Noch nicht freigegeben. Zuerst: entwurf VIDEO, ansehen, dann freigeben.")
        return
    status(zustand)
    org, kanaele = ziele(einst)
    for dienst in einst["dienste"]:
        if dienst not in kanaele:
            melden(f"Kein {dienst}-Kanal in Buffer verbunden.")
    frei = {d: einst["max_wartend"] - buffer.wartende(org, k["id"]) for d, k in kanaele.items()}
    for v in videos(einst):
        if all(n <= 0 for n in frei.values()):
            log.info("Warteschlange voll. Beim nächsten Lauf geht es weiter.")
            break
        eintrag = zustand["videos"].setdefault(kennung(v), {"datei": v.name, "dienste": {}})
        try:
            posten(v, eintrag, einst, org, kanaele, zustand, frei)
        except buffer.Limit:
            raise
        except (buffer.BufferFehler, ValueError, OSError, subprocess.CalledProcessError) as e:
            melden(f"{v.name}: {e}")
    speichern(zustand)


def entwurf(einst, datei):
    video = Path(datei).resolve()
    zustand = laden("zustand.json", {"videos": {}})
    org, kanaele = ziele(einst)
    eintrag = zustand["videos"].setdefault(kennung(video), {"datei": video.name, "dienste": {}})
    posten(video, eintrag, einst, org, kanaele, zustand, {}, entwurf=True)
    if any(x.get("stand") == "entwurf" for x in eintrag["dienste"].values()):
        zustand["test_ok"] = True
        speichern(zustand)
        log.info("Entwurf liegt in Buffer. Sieh ihn dir an, lösche ihn dort und gib dann frei.")


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawTextHelpFormatter)
    p.add_argument("befehl", choices=["probe", "pruefen", "entwurf", "freigeben", "lauf", "status"])
    p.add_argument("video", nargs="?")
    a = p.parse_args()
    HIER.mkdir(exist_ok=True)
    logging.basicConfig(
        level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s",
        handlers=[logging.StreamHandler(),
                  logging.FileHandler(HIER / "pipeline.log", encoding="utf-8")])
    einst = {**STANDARD, **laden("einstellungen.json", {})}
    sperre = HIER / "lauf.sperre"
    try:
        os.close(os.open(sperre, os.O_CREAT | os.O_EXCL))
    except FileExistsError:
        log.error("Ein Lauf ist schon aktiv. Falls nicht: %s löschen.", sperre)
        return 1
    try:
        if a.befehl == "probe":
            probe(einst)
        elif a.befehl == "pruefen":
            org, kanaele = ziele(einst)
            for d in einst["dienste"]:
                k = kanaele.get(d)
                log.info("%s: %s", d, k["displayName"] or k["name"] if k else "NICHT verbunden")
        elif a.befehl == "entwurf":
            if not a.video:
                p.error("entwurf braucht eine Videodatei")
            entwurf(einst, a.video)
        elif a.befehl == "freigeben":
            z = laden("zustand.json", {"videos": {}})
            if not z.get("test_ok"):
                melden("Freigabe erst nach einem gelungenen Entwurf.")
            else:
                z["freigegeben"] = True
                speichern(z)
                log.info("Freigegeben. 'lauf' plant jetzt Veröffentlichungen ein.")
        elif a.befehl == "lauf":
            lauf(einst)
        else:
            status(laden("zustand.json", {"videos": {}}))
    except buffer.BufferFehler as e:
        melden(str(e))
    finally:
        sperre.unlink(missing_ok=True)
        bescheid()
    return 1 if probleme else 0


if __name__ == "__main__":
    sys.exit(main())
