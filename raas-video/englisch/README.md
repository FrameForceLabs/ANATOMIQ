# Englische Fassungen der deutschen Folgen

Die Zeichnungen sind dieselben wie in den deutschen Folgen.
Übersetzt werden nur Sprechertext, Bildtexte und Wortanker (die Wörter, bei denen etwas im Bild erscheint).

- `f2.py` … `f9.py`: je Folge Sprechertext, Wortanker, Bildtexte, Quellen und Song-Angaben (`MUSIK`)
- `quelle/`: Zeichnungen der Folgen, die nicht als eigener Ordner im Repository liegen. `f9.js` ist neu gezeichnet, weil die deutsche Zeichnung verloren ging
- `bauen.py f4`: erzeugt Thema, Dossier, Sprechertext und `cells_<folge>.js` und meldet jedes Wort, das noch deutsch ist
- `start.sh f4 blutwerte f3`: sichert die vorige Folge, legt die neue an und startet die Stimme
- `probe.sh f4 blutwerte`: misst die Zeichnung mit geschätzten Zeiten, ohne das laufende Projekt anzufassen
- `takte.py f4`: probiert nach dem Sprechen alle Taktlagen durch und nennt die besten Startsekunden für den Song
- `takte_lang.py f2 20 48`: dasselbe für lange Folgen, in denen der Song mehrmals wechselt
- `neu.sh f4 blutwerte`: nach einer Text- oder Taktänderung neu bauen, Stimme neu legen, Tafeln messen und den Film starten
- `f1.py`, `bau1.py`, `web_raas/`: Folge 1 (RAAS) hat eine eigene, ältere Zeichenmaschine und deshalb einen eigenen Bauer
- `start1.sh f2`: legt Folge 1 an und startet ihre Stimme (`f2` = vorige Folge, die gesichert wird)
- `film.sh f4`: nur Tafeln messen und Film starten
- `warn.js <web-ordner>`: nennt Wortanker, die im gesprochenen Text fehlen
- `fertig.sh <projektordner> <songstart> <wechsel1,wechsel2>`: mischt den Song nur zur Probe darunter und misst Verständlichkeit und Wechsel
- `schau.js <web-ordner> <ziel.jpg> <spalten> a2,b4`: zieht Standbilder zu einzelnen Zeilen oder Sekunden
- `sichern.sh "Nachricht"`: kopiert den Arbeitsordner hierher, erneuert den Graphen, committet und pusht
- `texte.py <cells.js>`: listet alle Bildtexte einer Zeichnung auf

Danach läuft alles wie bei jeder Folge: `redakteur.py tafeln`, `film`, `fertig`.
Wichtig: `redakteur.py text` leert die Zeichnung im Projekt, danach `cells_<folge>.js` wieder nach `web/cells.js` kopieren.
Die Pfade in `bauen.py` und `start.sh` zeigen auf den Arbeitsordner `/home/user/film/en`.

| Folge | Song starten bei | Song im Video |
|---|---|---|
| 1 RAAS | 42,16 s | laut 9,7 s, ruhig 61,6 s, mittel 113,5 s, ruhig 165,4 s, laut 178,4 s |
| 2 Anabolika | 64,86 s | laut ab 0, ruhig 38,9 s, mittel 90,8 s |
| 3 Mitochondrien | 51,90 s | laut ab 0, ruhig 51,9 s, mittel 103,8 s |
| 4 Blutwerte | 45,41 s | laut 6,5 s, ruhig 58,4 s |
| 5 Leber | 45,41 s | laut 6,5 s, ruhig 58,4 s |
| 6 Niere | 50,27 s | laut 1,6 s, ruhig 53,5 s |
| 7 Schilddrüse | 47,03 s | laut 4,9 s, ruhig 56,8 s |
| 8 SARMs | 45,41 s | laut 6,5 s, ruhig 58,4 s |
| 9 Testosteron nach Anabolika | 47,03 s | laut 4,9 s, ruhig 56,8 s |
| 10 Abnehmspritze | 45,41 s | laut 6,5 s, ruhig 58,4 s |
| 11 | 45,41 s | laut 6,5 s, ruhig 58,4 s |
| 12 Gynäkomastie | 45,41 s | laut 6,5 s, ruhig 58,4 s |
| 13 CK-Wert | 45,41 s | laut 6,5 s, ruhig 58,4 s |
| 14 Lipoprotein(a) | 45,41 s | laut 6,5 s, ruhig 58,4 s |
| 15 Muskelkater | 45,41 s | laut 6,5 s, ruhig 58,4 s |
| 16 Ashwagandha | 45,41 s | laut 6,5 s, ruhig 58,4 s |

Folge 10 war schon englisch; `f10.py` (statt `bauen.py`) setzt die richtige Schlussfrage und den Song-Takt.
Der Song „two faced“ ist nicht im Repository und nicht in den Videos. Startsekunde und Wechsel stehen im Feld `musik`.

## Folgen 12 bis 16 (Ordner `folgen12-16/`)

Gleich auf Englisch geschrieben, nicht übersetzt. `texte12.py` enthält alle fünf Texte und erzeugt daraus die Themen- und Sprechtext-Dateien, `helfer.js` die gemeinsamen Zeichenhelfer, `<nr>_cells.js` die Zeichnung je Folge.

1. `bash start.sh <nr> <vorher>`: alten Stand sichern, Folge anlegen, Text prüfen, Stimme starten.
2. `bash probe.sh <nr>`: Zeichnung mit geschätzten Zeiten messen, während die Folge davor noch rechnet.
3. `bash kette.sh <nr>`: auf die Stimme warten, Tafeln messen, Film rechnen und prüfen.
