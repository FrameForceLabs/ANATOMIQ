# Ablauf für „Eigentlich“

Nur für den Account @eigentlich.gedacht. „Datenblatt Körper“ und der Skill `erklaer-video` werden davon nicht berührt; hier nichts aus deren Zeichenstil, Stimme oder Schlusssatz („Merke:“) übernehmen.

1. **Thema und Skript:** `ACCOUNT.md` und `FORMAT_EIGENTLICH.md` im Hauptordner.
2. **Folge anlegen:** Ordner `folgeNN/` mit `sprechertext.json` (Zeilen aus dem freigegebenen Skript), `szenen.js` (Zeichnungen) und `schnitt.js` (welche Szene auf welchem Wort beginnt, Kamera, Geräusche). Muster ist `folge01/`.
3. **Stimme:** `stimme.py` mit `eigentlich.wav` und `eigentlich.json` (Aufruf in `ACCOUNT.md`). Die Wortzeiten legt `fertig.sh` als `folgeNN/timing.js` ab.
4. **Bilder prüfen:** in `web/`: `node render.js ../folgeNN bilder <ordner> schnitte` (zwei Bilder je Schnitt) oder Sekunden statt `schnitte`. Mit `SKALA=2` doppelte Auflösung.
5. **Film und Ton:** `./fertig.sh NN <arbeitsordner> "NN-Kurztitel"`. Der Arbeitsordner ist der `--out`-Ordner der Stimme. Das Skript rechnet Bild, Geräusche (`ton.py`, selbst erzeugt, **keine Musik**), das Original und die kleine Fassung für Drive. Mit `NUR_TON=1` bleibt das Bild, wie es ist.
6. **Prüfen:** Stimme, Lautheit und Bögen ansehen, dann dem Nutzer schicken und in Drive ablegen.

`web/figuren.js` enthält Figuren, Licht und Untertitel, `web/requisiten.js` Handy, Hände, Uhr und Schilder, `web/tiere.js` und `web/tiere2.js` Tiere, Bäume und Wetter, `web/film.js` den Ablauf. Fertige Videos kommen nicht ins Repository.

Für Geschichten (`FORMAT_EIGENTLICH.md`, Abschnitt 6) kennt `schnitt.js` drei weitere Felder, Muster ist `folge04/`:
`faden` (Wert, der über den ganzen Film läuft; `ohne: 1` blendet ihn in einem Schnitt aus), `beben` (Bildwackeln auf einem Wort) und `fabel: 1` (kleine Zeile „Eine Fabel, keine Biologie“).

## Ablage der fertigen Videos

Google Drive, Ordner `AI Videos/EIGENTLICH`. Name: zweistellige Folgennummer, Bindestrich, Kurztitel, zum Beispiel `01-gebrochener arm.mp4`, `02-Zahnbürste.mp4`.
Der Drive-Anschluss nimmt nur Dateien bis etwa 7 MB an. Dafür rechnet `fertig.sh` die kleinere Fassung im Ordner `drive/`. Das Original schickt man dem Nutzer im Chat.

## Stil

- Flache Figuren mit dünner Kontur: hell bei dunklen Szenen, dunkel bei hellen. Groß im Bild.
- Jede Szene hat eine Lichtquelle und eine eigene Farbstimmung: Nacht blau, Erinnerung warm, Handy violett.
- Untertitel Wort für Wort in der Bildmitte, weiß mit dunkler Kontur. Nur das Wort „Eigentlich“ leuchtet bernsteingelb. Was man lesen soll, steht unter oder über der Bildmitte.
- Rot vor allem für Schmerz und Warnung. Kleiner Schriftzug EIGENTLICH unten.
