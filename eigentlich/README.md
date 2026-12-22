# Ablauf für „Eigentlich“

Nur für den Account @eigentlich.gedacht. „Datenblatt Körper“ und der Skill `erklaer-video` werden davon nicht berührt; hier nichts aus deren Zeichenstil, Stimme oder Schlusssatz („Merke:“) übernehmen.

1. **Thema und Skript:** `ACCOUNT.md` und `FORMAT_EIGENTLICH.md` im Hauptordner.
2. **Folge anlegen:** Ordner `folgeNN/` mit `sprechertext.json` (Zeilen aus dem freigegebenen Skript), `szenen.js` (Zeichnungen) und `schnitt.js` (welche Szene auf welchem Wort beginnt, Kamera, Geräusche). Muster ist `folge01/`.
3. **Stimme:** `stimme.py` mit `eigentlich.wav` und `eigentlich.json` (Aufruf in `ACCOUNT.md`). Danach `tts/timing.json` als `folgeNN/timing.js` ablegen (`window.TIMING=…;`).
4. **Bilder prüfen:** in `web/`: `node render.js ../folgeNN bilder <ordner> schnitte` (zwei Bilder je Schnitt) oder Sekunden statt `schnitte`. Mit `SKALA=2` doppelte Auflösung.
5. **Film:** in `web/`: `node render.js ../folgeNN film bild.mp4` und `node render.js ../folgeNN klang klang.json`.
6. **Ton:** `python3 ton.py <voice.wav> klang.json ton.wav`. Alle Geräusche werden selbst erzeugt, **keine Musik**. Dann mit ffmpeg zusammenlegen.

`web/figuren.js` enthält Figuren, Licht und Untertitel, `web/film.js` den Ablauf. Fertige Videos kommen nicht ins Repository.

## Ablage der fertigen Videos

Google Drive, Ordner `AI Videos/EIGENTLICH`. Name: zweistellige Folgennummer, Bindestrich, Kurztitel, zum Beispiel `01-gebrochener arm.mp4`, `02-Zahnbürste.mp4`.
Der Drive-Anschluss nimmt nur Dateien bis etwa 7 MB an. Darüber eine kleinere Fassung rechnen (H.264 in zwei Durchgängen, Bild 560 kbit/s, Ton 96 kbit/s bei rund 75 Sekunden); das Original schickt man dem Nutzer im Chat.

## Stil

- Flache Figuren mit dünner Kontur: hell bei dunklen Szenen, dunkel bei hellen. Groß im Bild.
- Jede Szene hat eine Lichtquelle und eine eigene Farbstimmung: Nacht blau, Erinnerung warm, Handy violett.
- Untertitel Wort für Wort in der Bildmitte, weiß mit dunkler Kontur. Nur das Wort „Eigentlich“ leuchtet bernsteingelb. Was man lesen soll, steht unter oder über der Bildmitte.
- Rot vor allem für Schmerz und Warnung. Kleiner Schriftzug EIGENTLICH unten.
