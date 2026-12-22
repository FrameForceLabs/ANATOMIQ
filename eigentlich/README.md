# Ablauf für „Eigentlich“

Nur für den Account @eigentlich.gedacht. „Datenblatt Körper“ und der Skill `erklaer-video` werden davon nicht berührt; hier nichts aus deren Zeichenstil, Stimme oder Schlusssatz („Merke:“) übernehmen.

1. **Thema und Skript:** `ACCOUNT.md` und `FORMAT_EIGENTLICH.md` im Hauptordner.
2. **Stimme:** `raas-video/werkstatt/stimme/stimme.py` mit `eigentlich.wav` und `eigentlich.json` (Aufruf in `ACCOUNT.md`).
3. **Bild:** `web/figuren.js` (Figuren, Licht, Untertitel), `web/szenen.js` (Szenen als Funktionen der Zeit).
   Einzelbilder: im Ordner `web/` `node bilder.js <ausgabeordner> [szene ...]`, mit `SKALA=2` in doppelter Auflösung.
4. **Film und Mix:** noch nicht gebaut. Kommt, wenn der Nutzer das Design freigegeben hat.

## Stil

- Flache Figuren mit dünner Kontur: hell bei dunklen Szenen, dunkel bei hellen. Groß im Bild.
- Jede Szene hat eine Lichtquelle und eine eigene Farbstimmung: Nacht blau, Erinnerung warm, Handy violett.
- Untertitel Wort für Wort in der Bildmitte, weiß mit dunkler Kontur. Nur das Wort „Eigentlich“ leuchtet bernsteingelb.
- Rot vor allem für Schmerz und Warnung. Kleiner Schriftzug EIGENTLICH unten.
