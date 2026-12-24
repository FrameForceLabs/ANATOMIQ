"""Bildunterschriften/Hashtags finden und Videos für Reels und TikTok vorbereiten."""
import json
import re
import subprocess
from pathlib import Path

PROJEKT = Path(__file__).resolve().parent.parent
THEMEN = {  # Stichwort im Titel -> Hashtags, falls es keine geschriebene Bildunterschrift gibt
    "mama": ["#familie", "#mama"], "papa": ["#familie", "#papa"], "kind": ["#kindheit"],
    "liebe": ["#liebe", "#beziehung"], "angst": ["#angst", "#mut"],
    "arbeit": ["#arbeit", "#burnout"], "freund": ["#freundschaft"], "zeit": ["#zeit", "#reue"],
}


def nummer(datei):
    m = re.match(r"(\d+)", datei.stem)
    return int(m[1]) if m else None


def serienteile():
    """Teilnummern der Serie „Sätze, die du nie gesagt hast“: {Folgennummer: Teil}."""
    pfad, teile = PROJEKT / "IDEEN_GESCHICHTEN_6.md", {}
    if pfad.exists():
        for block in re.split(r"\n(?=## \d+ )", pfad.read_text(encoding="utf-8")):
            m, t = re.match(r"## (\d+) ", block), re.search(r"^Serie „[^“]+“, Teil (\d+)\.", block, re.M)
            if m and t:
                teile[int(m[1])] = int(t[1])
    return teile


def _geschriebene():
    """Bildunterschriften aus den IDEEN_GESCHICHTEN-Dateien: {Nummer: Text}."""
    texte = {}
    teil = PROJEKT / "IDEEN_GESCHICHTEN_4.md"
    if teil.exists():
        abschnitt = teil.read_text(encoding="utf-8").split("## Bildunterschriften", 1)[-1]
        for m in re.finditer(r"### (\d+) [^\n]+\n(.*?)(?=\n### |\Z)", abschnitt, re.S):
            texte[int(m[1])] = m[2].strip()
    for name in ("IDEEN_GESCHICHTEN_5.md", "IDEEN_GESCHICHTEN_6.md"):
        pfad = PROJEKT / name
        if not pfad.exists():
            continue
        for block in re.split(r"\n(?=## \d+ )", pfad.read_text(encoding="utf-8")):
            m = re.match(r"## (\d+) ", block)
            # nur die Überschrift „### NN Bildunterschrift“, nicht das Wort am Ende einer Notizzeile
            teile = re.split(r"^### \d+ Bildunterschrift\n", block, maxsplit=1, flags=re.M)
            if m and len(teile) > 1:
                texte[int(m[1])] = teile[1].strip()
    return texte


def bildunterschrift(video):
    """1. gleichnamige .txt, 2. geschriebener Text zur Nummer, 3. einfache Vorlage."""
    daneben = video.with_suffix(".txt")
    if daneben.exists():
        return daneben.read_text(encoding="utf-8").strip(), "Textdatei"
    n = nummer(video)
    if n is not None and n in _geschriebene():
        return _geschriebene()[n], "IDEEN-Datei"
    titel = re.sub(r"^\d+[-_ ]*", "", video.stem).replace("_", " ").replace("-", " ").strip()
    tags = ["#eigentlich", "#psychologie"]
    for wort, mehr in THEMEN.items():
        if wort in titel.lower():
            tags += [t for t in mehr if t not in tags]
    tags += [t for t in ("#gedanken", "#selbstliebe", "#alltag") if t not in tags]
    kopf = f"{titel}.\n\nKennst du das?" if titel else "Kennst du das?"
    return f"{kopf}\n\n{' '.join(tags[:5])}", "Vorlage"


def pruefen(video):
    """Liest die technischen Daten eines Videos."""
    aus = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries",
         "stream=codec_type,codec_name,width,height,pix_fmt:format=duration,size",
         "-of", "json", str(video)], capture_output=True, text=True, check=True).stdout
    d = json.loads(aus)
    bild = next((s for s in d["streams"] if s["codec_type"] == "video"), None)
    ton = next((s for s in d["streams"] if s["codec_type"] == "audio"), None)
    if not bild:
        raise ValueError("Keine Bildspur.")
    return {"breite": bild["width"], "hoehe": bild["height"], "codec": bild["codec_name"],
            "pixel": bild.get("pix_fmt"), "ton": ton and ton["codec_name"],
            "dauer": float(d["format"]["duration"]), "groesse": int(d["format"]["size"])}


def vorbereiten(video, arbeit):
    """Gibt eine passende Datei zurück und wandelt nur um, wenn nötig."""
    i = pruefen(video)
    if not 3 <= i["dauer"] <= 600:
        raise ValueError(f"Länge {i['dauer']:.0f} s passt nicht (3 bis 600 s).")
    passt = (i["codec"] == "h264" and i["pixel"] == "yuv420p" and i["ton"] == "aac"
             and abs(i["breite"] / i["hoehe"] - 9 / 16) < 0.01 and i["breite"] >= 720
             and i["groesse"] < 95 * 1024 * 1024)
    if passt:
        return video
    if not i["ton"]:
        raise ValueError("Das Video hat keinen Ton.")
    arbeit.mkdir(exist_ok=True)
    ziel = arbeit / (video.stem + ".mp4")
    rate = min(8_000_000, int(85 * 8 * 1024 * 1024 / i["dauer"]))
    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-i", str(video), "-vf",
         "scale=1080:1920:force_original_aspect_ratio=decrease,"
         "pad=1080:1920:(ow-iw)/2:(oh-ih)/2,fps=30",
         "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", "-maxrate", str(rate),
         "-bufsize", str(rate), "-c:a", "aac", "-b:a", "160k", "-ar", "48000",
         "-movflags", "+faststart", str(ziel)], check=True)
    return ziel
