# Bausteine der Engine (Kurzreferenz)

Ladereihenfolge in `index.html`:

```
timing.js → config.js → lib.js → kit.js → kit_lab.js → kit_bib.js → cells.js → engine.js
```

Alle Funktionen sind global.
- Zeichenfunktionen haben die Form `Name(p, x, y, s, …)`: `p` ist die Eltern-Gruppe, `(x, y)` die Mitte und `s` der Maßstab.
- Sie geben eine `<g>`-Gruppe zurück, die man animieren kann.
- Die Größen bei s = 1 stehen in `katalog_*.jpg`.

## Zeit (aus `timing.js`, vom Agenten Stimme)
- `S(id)` / `E(id)`: Start und Ende einer Zeile in Sekunden, z. B. `S('b2')`.
- `W(id, 'Wort', n = 0)`: Startzeit des n-ten Worts, das „Wort“ enthält. Teilstring genügt, z. B. `W('a2', 'Phosphokreatin')`. `WE(…)` liefert die Endzeit des Worts.
  - Findet `W` das Wort nicht, meldet die Konsole `word? …`; `pruefen.js` zeigt das an. Dann das Wort so schreiben, wie es in `timing.js` steht.
- `TIMING.segments[i].words` = `[[wort, start, ende], …]`.

## Grundlagen (`lib.js`)
- `el(tag, attrs, parent)` erzeugt ein SVG-Element. `G(parent, attrs)` erzeugt eine Gruppe.
- `T(p, x, y, text, o)` setzt Text mit Markup:
  - `!{…}` = Akzentfarbe, `^{…}` hoch, `_{…}` tief, `\n` = neue Zeile;
  - Optionen in `o`: `size, weight, font (F.cond|F.mono|F.serif), italic, fill, anchor ('start'|'middle'|'end'), ls (Sperrung), lh (Zeilenabstand), accent, accentWeight, halo, opacity`.
- `C.*` sind die Farben (STIL.md), `F.*` die Schriften.
- Hilfen: `clamp, lerp, sstep, eOut, eIn, eIO, P(t, t0, d)` (Fortschritt 0..1), `RNG(seed)`, `pol(cx, cy, grad, r)`.
- `Arrow(p, 'M… L…', { sw, len, w, col, dash, both })` ist ein Pfeil; `Inhib(p, d, o)` ein Hemm-Strich (⊣).
- `Badge(p, x, y, n, { r, fill })` ist ein runder Zähler.
- `Callout(p, ax, ay, lx, ly, text, o)` ist eine Beschriftung mit Führungslinie.
- `Dim(p, x1, y1, x2, y2, label, o)` ist eine Maßlinie.
- `Box(p, x, y, w, h, { title, th, tsize, tfill })` ist ein Kasten mit Kopfleiste (oben links bei x, y).
- `Detail(p, sx, sy, sr, cx, cy, r, label, o)` ist eine Lupe/Detailkreis; in `.inner` zeichnen.
- `Ion(p, x, y, 'na'|'k'|'cl', o)` zeichnet ein Ion.
- `samplePath(pfad, n)` ergibt Punkte für Teilchen entlang eines Pfads.

## Animation (`A` = Animations-Liste der Tafel; `cell.A`)
- `A.fade(el, t0, d = .5, t1 = null, d1 = .4, maxOpacity = 1)` blendet ein, optional bei `t1` wieder aus.
- `A.pop(el, t0, d = .45, cx, cy, t1 = null)` lässt ein Element um (cx, cy) aufploppen. **cx, cy immer angeben** (= Mitte des Objekts).
- `A.draw(el, t0, d = 1, { fillAt })` zeichnet die Konturen nach; die Flächen erscheinen danach.
- `A.slide(el, t0, d, dx, dy)` schiebt ein Element herein.
- `A.add(t => { … })` ist eine eigene Bewegung pro Bild, etwa Teilchen, Pegel oder Puls. Sie muss für jedes `t` gleich aussehen (keine Zufallszahlen pro Bild; `RNG(seed)` vorher).
- `counter(A, txtEl, t0, d, v0, v1, v => fmtDE(v, 0))` zählt eine Zahl hoch. Das Textelement kommt aus `txt(p, x, y, '', o)`.
- `popStamp(A, Stamp(g, x, y, 'TEXT', C.red, { size, w, rot }), t, x, y, lautstärke)` setzt einen Stempel.
- `shake(t, stärke 4–7, .3)` lässt das Bild wackeln (nur zu Stempel oder Knall).

## Kamera, Abschnitte, Ton (`kit.js`)
- `shot(t, c, r, x, y, zoom, { d, bump, drift, quiet, free })` fährt die Kamera zum Punkt (x, y) der Tafel (c, r).
  - Der Punkt wird so begrenzt, dass das Fenster in der Tafel bleibt (außer bei `free: true`).
- `wshot(t, weltX, weltY, zoom, o)` fährt zu Welt-Koordinaten.
- `section(t, n, 'NN · TITEL')` setzt die Abschnittsanzeige oben, mit `n` = Nummer 1..NSEC; der Hook ist 0.
- `sfx(t, 'pop'|'whoosh'|'tick'|'chime'|'stamp'|'boom'|'rise'|'whip', lautstärke)` setzt einen Ton-Cue für den Agenten Mix.
- `txt(p, x, y, text, o)` ist ein einfacher Text (für Zähler). `fmtDE(v, stellen, vorzeichen)` formatiert deutsche Zahlen.
- `Stamp(p, x, y, text, farbe, { size, w, h, rot })` ist ein Stempel; `Tag(p, x, y, text, { size, fill, color })` eine Pille.
- `Card(p, x, y, w, h, titel, { th, tsize })` ist eine Karte mit dunkler Kopfleiste.
- Weitere Bausteine:
  - Moleküle: `TMol`, `Testosterone`;
  - Icons: `iconMuscle, iconBone, iconRBC, iconSkin, iconFollicle, iconProstate, iconBreast, iconBrain, iconLiver, iconLarynx, iconLoop, iconDumbbell`.

## Labor und Organe (`kit_lab.js`)
- **Blut**:
  - `RBC(p, x, y, r, { tilt })`, `RBCside(p, x, y, w)`;
  - `Tube(p, x, y, w, h)` mit `.set(anteil)`;
  - `Lipo(p, x, y, r, 'LDL'|'VLDL'|'IDL'|'HDL'|'Lpa')`;
  - `Clot`, `Drop`, `Vessel(p, x, y, w, h)` mit `.plaque`.
- **Organe**:
  - `Liver(p, x, y, s, { portal })`;
  - `Kidney(p, x, y, s, { vessels })`;
  - `Glomerulus(p, x, y, r, { scar, seed })`;
  - `iconHeart(p, x, y, s)`.
- **Objekte**: `Pill, Syringe, GelTube, iconGlass, iconSugar, Calendar(p, x, y, s, '7', 'Tage')`.
- **Daten**:
  - `LabSheet(p, x, y, w, [{ name, unit }], { title, rh, fs, ux, vx })` ist ein Befund; `.rows[i].val`, `.rows[i].y`.
  - `Trend(p, x, y, +1|-1|0, farbe, s)` zeigt ↑ ↓ ~.
  - `Gauge(p, x, y0, y1, min, max, o)` mit `.yOf(v)`.
  - `StudyTag(p, x, y, 'Autor Jahr · n', o)`.
  - `Counter(p, x, y, o)`.
- **Moleküle und Zeichen**:
  - `DNA(p, x, y, h)`, `TGmol`, `Enzyme(p, x, y, r, 'CK', farbe)` mit `.mouth(t)`;
  - `Token(p, x, y, 'ATP', { size, fill, color })` als Molekül-Pille;
  - `Mark(p, x, y, true|false, s)` für ✓ / ✗.

## Bibliothek aus den Folgen (`kit_bib.js`)

| Herkunft | Bausteine |
|---|---|
| Niere | `Body(p, x, y, s, m 0..1, farbe)` mit `.setCol(c)`, `PowderTub(p, x, y, s, 'Kreatin')`, `Steak`, `Shaker`, `WaterGlass(p, x, y, s, pegel)`, `Plate`, `Thyroid`, `Flame`, `DialysisIcon`, `DocIcon`, `BodyCell(p, x, y, 'blut'|'leber'|'muskel'|'nerv'|'haut'|'fett', s)`, `UrineCup`, `riseBar(A, p, x, w, y0, yTop, farbe, t, d)` (Balken wächst), `crPath(punkte)` (glatte Kurve als d-String) |
| Leber | `Hepato(p, x, y, r)`, `Gut(p, x, y, s)`, `Tubeway(p, d, farbe, w)`, `Eye(p, x, y, s, farbe)`, `CoffeeCup`, `Person(p, x, y, s, farbe)`, `BileDuct` |
| Blutwerte | `Marrow(p, x, y, s)` |
| Mitochondrien | `Mito(p, cx, cy, rx, ry, o)`, `Spark`, `Proton`, `Electron`, `RespChain(p, x, y, w, o)`, `blobPath(cx, cy, R, amps, seed)`, `Macrophage`, `CD38`, `Cardiomyocyte(p, x, y, w, h)`, `Neuron(p, x, y, s)`, `Can(p, x, y, s, label)`, `TestTube` |

Wie diese Bausteine animiert wurden, steht in den Beispielen: `beispiele/*/cells.js`. Suche dort nach dem Namen.

## HUD-Einstellungen (`config.js`)
- `ROWS`, `NSEC`, `OUTRO_ID` und `CTA_ID` (Zeile, ab der Outro und CTA kommen) setzt `geruest.py`.
- `HOOK = { l1, l2, s1?, s2? }` ist die Hook-Box: l1 bold mit `!{AKZENT}`, l2 normal.
- `CTA = { head, l1, l2, icon? }` mit l2 meist `'… !{↓ Kommentare}'`.
- `DISC` ist die Hinweiszeile.
- `KW = { phys, drug, warn, evid }`: reguläre Ausdrücke für die Farben der Untertitel-Wörter (ganzes Wort, ohne Satzzeichen).
- `FLASH = [{ t0, t1, text, col, size }]` in `cells.js` sind große Kapitel-Karten mitten im Bild; sparsam einsetzen, höchstens 1–2 pro Video.
