# Englische Fassungen der deutschen Folgen

Die Zeichnungen sind dieselben wie in den deutschen Folgen.
Übersetzt werden nur Sprechertext, Bildtexte und Wortanker (die Wörter, bei denen etwas im Bild erscheint).

- `f2.py` … `f9.py`: je Folge Sprechertext, Wortanker, Bildtexte, Quellen und Song-Angaben (`MUSIK`)
- `quelle/`: Zeichnungen der Folgen, die nicht als eigener Ordner im Repository liegen. `f9.js` ist neu gezeichnet, weil die deutsche Zeichnung verloren ging
- `bauen.py f4`: erzeugt Thema, Dossier, Sprechertext und `cells_<folge>.js` und meldet jedes Wort, das noch deutsch ist
- `start.sh f4 blutwerte f3`: sichert die vorige Folge, legt die neue an und startet die Stimme
- `texte.py <cells.js>`: listet alle Bildtexte einer Zeichnung auf

Danach läuft alles wie bei jeder Folge: `redakteur.py tafeln`, `film`, `fertig`.
Wichtig: `redakteur.py text` leert die Zeichnung im Projekt, danach `cells_<folge>.js` wieder nach `web/cells.js` kopieren.
Die Pfade in `bauen.py` und `start.sh` zeigen auf den Arbeitsordner `/home/user/film/en`.

Der Song „two faced“ ist nicht im Repository und nicht in den Videos. Startsekunde und Wechsel stehen im Feld `musik`.
