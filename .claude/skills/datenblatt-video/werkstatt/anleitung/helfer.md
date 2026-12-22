# Kurzschreibweise der letzten Folgen (`helfer.js`, wird von `tafeln` automatisch vor deine Zeichnung gesetzt)

Jede Tafel beginnt mit `build(g, A) { los(g, A); … }`. Danach brauchen die Helfer `g` und `A` nicht mehr. Ein vollständiges Beispiel ist `beispiel/zeichnung.js`.

**Auftritt**
- `z(t, p => { … }, ton = 'pop', laut = .7)`: alles in der Funktion erscheint gemeinsam zur Zeit t, mit Ton. Das ist der Normalfall. Der Name `z` ist damit vergeben.
- `bx(t, y, h, 'TITEL', { s: 'schematic', x, w, tfill })`: Kasten über die ganze Breite (x 60, Breite 960), Höhe h; `s` = kleines Etikett rechts oben.
- `lb(t, x, y, 'Text', größe = 44, farbe, ton, laut)`: Beschriftung, um x zentriert.
- `bal(xMitte, breite, yUnten, yOben, farbe, t, d)`: wachsender Balken mit Ton.
- `kv([[x, y], …], farbe, t, d, dicke, strichelung)`: Kurve, die sich nachzeichnet.
- `MerkKarte('REMEMBER · THEMA', [{ t, bild: (p, y) => …, k: 'höchstens 5 Wörter', kc: farbe, u: 'kleine Zeile' }, …], 'e1')`: Merke-Tafel mit 2 bis 3 Zeilen; Bild um x ≈ 200, Text ab x 340 (`\n` für zwei Zeilen).
- `Quellen(g, A, t, ['Autor Jahr · Journal (Art)', …])`: Quellenkasten der letzten Tafel, 3 bis 4 Zeilen, je höchstens 58 Zeichen.
- `huepf(e, t => 'translate(…)')`: eigene Bewegung.

**Nur zeichnen (innerhalb von `z(…)`)**
- `lab(p, x, y, s, { size, fill })` zentriert · `li(p, x, y, s, größe, farbe)` linksbündig · `mono(p, x, y, s)` kleine Schreibmaschinenschrift
- `pf(p, 'M… L…', { color, sw })` kräftiger Pfeil · `ax(p, x, yOben, yUnten, xEnde)` Achsenkreuz · `kasten(p, x, y, w, h)` leere Fläche
- `frage(p, x, y, größe, farbe)` großes „?“ · `Kreuz(p, x, y, r, farbe)` · `NeinKreis(p, x, y, r)` · `Blitz(p, x, y, s)` · `Lupe(p, x, y, r)` · `Uhr(p, x, y, r, winkel)`
- `REIHE(p, anzahl, x, y, abstand, s, farbe | i => farbe)`: Menschen zum Zählen
- `Arzt(p, x, y, s)` · `Laufend(p, x, yBoden, s, farbe, tempo)` läuft · `Bein(p, x, y, s, farbe)` (`.mus` = Muskelbäuche) · `Kopf(p, x, y, s, haar 0..1)` · `Maus(p, x, y, s)`
- `Faser(p, x, y, w, h, farbe)` Muskelfaser · `Stammzelle(p, x, y, r)` · `Schalter(p, x, y, s, 'mTOR')` · `EMol(p, x, y, r)`
- `Eistonne(p, x, y, s, mitMensch)` · `Flocke(p, x, y, r)` · `Glas(p, x, y, s, farbe)`
- `BalkenWaage(p, x, y, s, arm)`: `.set(grad)`, Inhalt in `.L` und `.R`

Eigene Bausteine für eine Folge schreibst du oben in die Datei, mit neuem Namen (nicht `z, los, bx, lb, li, pf, bal, kv, ax, lab, mono, wr, WL, AA, GG`).
