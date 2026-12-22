# Schritt 4: Animation → `web/cells.js`

Du zeichnest alle Tafeln als SVG-Code, im Stil der Folgen 1–6. Dafür liest du in **einer** Antwort gleichzeitig: diese Datei, `bausteine.md` (alle Bausteine mit Parametern, Maßen, Optionen), `helfer.md` (Kurzschreibweise der letzten Folgen), `beispiel/zeichnung.js` (eine ganze fertige Folge, englisch), `beispiel/bogen_1.jpg` (so sah sie aus), `stil.jpg` und `katalog.jpg` (alle Bausteine im Bild).
**Das ist alles, was du brauchst.** Den Programmcode (`lib.js`, `kit*.js`, `helfer.js`, `engine.js`, `pruefen.js`) liest und durchsuchst du nicht: Er steht vollständig in `bausteine.md`, kostet dort aber nur ein Zwanzigstel. Schreib keine eigenen Bildschirmfoto-Skripte; dafür gibt es `video.py <nr> bild 12.3 45` (bis zu 6 Sekunden auf einem Blatt).
Dann schreibst du `web/cells.js` in **einem** Zug, alle Tafeln aus dem Tafelplan. Danach `video.py <nr> tafeln`.
Während du zeichnest, wird der Text noch eingesprochen. Die Sekunden im Tafelplan sind geschätzt und verschieben sich um bis zu 2 s. Deshalb hängt alles an `S`, `E`, `W` und `WE`.

## Was gutes Bild heißt
- **Zeichnen, nicht beschriften.** Jede gesprochene Zeile bekommt ein eigenes Bild: Organ, Zelle, Ablauf, Vergleich, Kurve, Balken, Menschen zum Zählen. Eine Tafel nur aus Textkästen ist zu wenig.
- **Wortgenau.** Pro Zeile 2 bis 5 Auftritte, jeder genau auf seinem Wort. Kein Zeitraum über 5 Sekunden, in dem nichts Neues passiert; lange Zeilen bekommen Zwischenschritte oder ruhige Dauerbewegung (Teilchen, Puls, Pegel).
- **Ein Gedanke pro Tafel**, von oben nach unten: Titel oder Kasten, darunter 2 bis 3 Bildgruppen. Große Formen, viel Luft.
- **A1 (Hook):** schon bei t = 0 ein starkes, großes Bild zur Frage, danach pro Wort ein Auftritt. Oben liegt bis etwa y 260 die Hook-Box der Engine; Platz lassen, der Poster-Titel kommt erst nach `h2`.
- **Merke-Tafel:** `MerkKarte('REMEMBER · …', …)` mit 2 bis 3 Zeilen, je ein kleines Bild und höchstens 5 Wörter. Muss in 2 Sekunden lesbar sein.
- **Letzte Tafel (Quellen):** oben ein Bild zur Schlussfrage (y 100–330), Mitte y 340–650 frei (dort liegt die CTA-Karte der Engine), unten `Box … 'QUELLEN (AUSWAHL)'` mit 3–4 Kurzquellen „Autor Jahr · Journal (Art)“, höchstens 58 Zeichen. Aufbau wie E1 im Beispiel (`Quellen(…)`).

## Leinwand und Kamera
- Tafel = 1080 × 960, Ursprung oben links. Inhalt nur in **x 60–1020, y 100–940**. Das Etikett (Code + Titel) zeichnet die Engine.
- `shot(t, c, r, x, y, zoom, { d })`: Kamera zur Stelle (x, y) der Tafel (c, r). Sichtbar ist x ± 534/zoom und von y − 439/zoom bis y + 431/zoom (bei 1,0 also 870 px Höhe, bei 1,08 noch 805, bei 1,2 noch 725). Darüber liegt der Kopf, darunter der Untertitel.
  - Erste Einstellung einer Tafel bei `S(erste Zeile) - .25`, `d: .8`; danach meist eine pro Zeile, von y ≈ 300 nach y ≈ 700, `d: .5–.7`.
  - **Zoom höchstens 1,08, wenn Kästen über die ganze Breite (x 60–1020) gehen.** 1,12–1,22 nur, wenn alles Wichtige in x 110–970 liegt. `540, 521, 1.0` zeigt die ganze Tafel.
  - Letzte Tafel: `shot(S(zeile) - .45, c, r, 540, 521, 1.0, { d: .6 })`, sonst liegt die CTA-Karte über der alten Tafel.
- Was gerade gesprochen wird, muss im Bild sein. Untertitel, Abschnittsanzeige, Hook-Box, CTA und Hinweiszeile zeichnet die Engine; nicht nachbauen.

## Stil (fest)
- Flach, technisch, wie ein Datenblatt. Kontur `C.ink` 3–3,5 px, Details 2 px, runde Ecken. Keine Verläufe, Fotos, Emojis, Schatten.
- Farben nur aus `C`: `ink, ink2, ink3, ink4` (Linien/Text, abgestuft) · `rust` Körper/Akzent · `red` Warnung, Schaden, „steigt“ · `green/greenL` Beleg, ok, Norm · `blue/blueL` Stoff, Medikament, Supplement · `ochre/ochreL` Markierung, Token, Balken · `rosa/rosaL/rosaD, beige/beigeD` Gewebe · `vein/veinL, h2o, urine, fat` · weiße Fläche `'#FBF8F1'`.
- Schrift: `F.cond` (Standard) für Überschriften, `F.mono` für Etiketten, Einheiten, Quellen, `F.serif` mit `italic: true` für Unterzeilen.
- Größen: Tafel-Titel 84–118 bold, `ls: 3` · Kopfzeile 38 bold · Beschriftung 26–34 bold · Mono 20–24 `C.ink2` · **nie unter 20**. Faustregel Breite: `F.cond` bold ≈ 0,5 × Größe je Zeichen, `F.mono` ≈ 0,6 ×.

## Code
```js
window.CELLS = window.CELLS || [];
window.HOOK = { l1: '!{KREATIN} FÜRS GEHIRN?', l2: 'Was ist wirklich belegt?' };   // l1 ≤ 24 Zeichen, !{…} = Akzentfarbe
window.CTA  = { head: 'NÄCHSTES VIDEO · DU ENTSCHEIDEST', l1: 'Welcher Mythos', l2: 'als Nächstes? !{↓ Kommentare}' };
window.KW   = { phys: /^(Gehirn|Muskeln)$/, drug: /^(Kreatin)$/, warn: /^(kein|unklar)$/, evid: /^(Studie|Prozent)$/ };  // Untertitel-Farben: ganze Wörter
CELLS.push({ c: 1, r: 0, code: 'A2', title: 'ENERGIEPUFFER', build(g, A) {      // c, r, code, title, section(…) aus dem Tafelplan
  const t0 = S('a1') - .2;
  section(S('a1') - .3, 1, '01 · ENERGIEPUFFER');
  auf(A, Neuron(g, 330, 330, .9), vor('a1', 'Nervenzellen'));
  shot(S('a1') - .25, 1, 0, 540, 300, 1.08, { d: .8 });
}});
```
**Zeit:** `S(id)`, `E(id)` Zeilenanfang/-ende; `W(id, 'Wort', n = 0)` Start des n-ten Worts, das „Wort“ enthält (Schreibweise wie im Tafelplan, ohne Sternchen), `WE(…)` sein Ende. Nie feste Sekunden. Objekte 0,2–0,3 s vor dem Wort, Text 0,1 s.
**Auftritt mit Ton (der Normalfall, spart Code):** `auf(A, e, t, ton = 'pop', laut = .6, { art, d, aus })` lässt e auftreten und spielt den Ton dazu. `pop, stamp, chime, boom` springen auf (Mitte wird selbst gemessen), `whoosh, tick, rise, whip` blenden ein; `art: 'draw'` zeichnet nach, `aus` = Zeit zum Ausblenden. Rückgabe e. `vor(id, 'Wort', n = 0, s = .22)` = kurz vor dem Wort. Beispiel: `auf(A, Neuron(g, 330, 330, .9), vor('a1', 'Nervenzellen'))`.
**Weitere Bewegung:** `A.fade(e, t, d, [tAus, dAus, maxDeckkraft])` · `A.pop(e, t, d, cx, cy, [tAus])` (cx, cy = Mitte, immer angeben) · `A.draw(e, t, d)` zeichnet Linien nach · `A.slide(e, t, d, dx, dy)` · `A.add(t => {…})` eigene Bewegung pro Bild (gleiches t = gleiches Bild; Zufall nur über `RNG(seed)` außerhalb) · `counter(A, txt(p, x, y, '', o), t, d, von, bis, v => fmtDE(v, 0))` · `riseBar(A, p, xMitte, breite, yUnten, yOben, farbe, t, d)` · `popStamp(A, Stamp(g, x, y, 'TEXT', C.red, { size, w, rot }), t, x, y)` dazu `shake(t, 5, .3)`.
**Ton zu jedem Auftritt** (in `auf` enthalten, sonst `sfx(t + .05, typ, 0.4–1)`): `pop` Objekt · `whoosh` Kasten/Wechsel · `tick` Wert/Liste · `chime` gut/✓ · `stamp` · `boom` großer Titel · `rise` steigt · `whip` Riss/Fehler.
**Grundformen:** `G(p, attrs)` Gruppe · `el('path', { d, fill, stroke, … }, p)` · `T(p, x, y, 'Text', { size, weight, font, fill, anchor: 'start|middle|end', italic, ls, lh })` mit `!{Akzent}`, `^{hoch}`, `_{tief}`, `\n` · `Arrow(p, 'M… L…', { sw, col, dash, both })` · `Inhib(p, d, { col })` Hemmung ⊣ · `Callout(p, zielX, zielY, textX, textY, 'Text')` · `Dim(p, x1, y1, x2, y2, 'Maß')` · `Badge(p, x, y, n, { r, fill })` · `crPath([[x, y], …])` glatte Kurve als d · `samplePath(d, n)` Punkte für Teilchen · `clamp, lerp, sstep, eOut, P(t, t0, d)` · `pol(cx, cy, grad, r)`.
**Bausteine:** vollständig in `bausteine.md`. Kästen (`Box, Card, LabSheet`) haben x, y oben links; alles andere (Organe, Pillen, Marken) die Mitte, die Klammer dort zeigt den genauen Platz. Bedienung, die man den Namen nicht ansieht:
`LabSheet(p, x, y, w, [{ name, unit }], …)`, dann `.rows[i].val.textContent = …`, `.rows[i].y` · `Tube(…).set(anteil)` · `Gauge(…).yOf(wert)` · `Counter(…).num` mit `counter(…)` · `Enzyme(…).setMouth(grad)` · `Body(…, muskeln 0..1, farbe).setCol(c)` · `BodyCell(p, x, y, 'blut|leber|muskel|nerv|haut|fett', s)` · `Lipo(p, x, y, r, 'LDL|VLDL|IDL|HDL|Lpa')` · `Ion(p, x, y, 'na|k|cl|h2o|ca')` · `Trend(p, x, y, 1|-1|0, farbe, s)` ↑ ↓ ~ · `Tubeway(p, d, farbe, w)` Schlauch · `Detail(p, zielX, zielY, zielR, cx, cy, r, 'TEXT')` Lupe, hinein zeichnen mit `.inner`.
Fehlt ein Bild (vorher `helfer.md` ansehen): als eigene Funktion oben in der Datei, um (0, 0) gezeichnet, mit Parameter `s`, und mit **neuem Namen** (z. B. `HirnTor`). Vorhandene Namen nie neu vergeben.

## Inhalt (geht vor Optik)
- Nur Fakten aus Sprechertext und Dossier. Jede Zahl im Bild steht dort und meint dieselbe Größe. Keine neuen Studien.
- Pfeilrichtung, Lage, Reihenfolge, Achsen und Einheiten müssen stimmen. Hemmung ist ⊣, kein Pfeil. Unsicher, wie etwas aussieht: einfaches Schema mit Mono-Etikett „schematisch“.
- Tier-, Zell- und Beobachtungsdaten im Bild kennzeichnen („Maus“, „Zellkultur“, „Beobachtung“). Kurven ohne echte Daten tragen „schematisch“.
- Unsicheres sieht unsicher aus: Fragezeichen, gestrichelt, `Trend(…, 0)`, Stempel „OFFEN“. Kein grüner Haken für Offenes. Nichts zeigen, was `vorsicht` ausschließt.
- Keine Dosierungen, Einnahme- oder Zyklusschemata, Spritzanleitungen, Marken, Bezugsquellen.

## Was `tafeln` misst (Fehler = muss weg, Hinweis = ansehen)
Fehler: Wort in `W/WE/vor` nicht gefunden · Inhalt ragt über x 36–1044, y 36–924 hinaus · frisch erschienener Text links, rechts, oben oder unten vom Kamerabild abgeschnitten · etwas erscheint außerhalb des Kamerabilds · Tafel länger als 1 s leer.
Hinweis: zwei Texte überlappen · Text liegt hinter einer Fläche (Fläche vor dem Text zeichnen) · Schrift im Bild unter 16 px · über 5 s nichts Neues.
Gibt es keine Fehler, rechnet der Film schon im Hintergrund. Nach einer Korrektur zeigen die Bögen nur die geänderten Tafeln, und nur deren Sekunden werden neu gerechnet. Deshalb: gesammelt ändern, mit `Edit` nur die betroffenen Stellen, nie die ganze Datei neu schreiben.

## Häufige Fehler
Etikett oder Titel oben im Bild vom Kopf verdeckt (ersten Kasten bei y ≥ 80, Kameramitte y ≥ 505 bei Zoom 1,04) · Beschriftung in einem Baustein scheint durch ein darübergelegtes Zeichen (`label: ' '` setzen) · Bild sagt mehr als der Ton („krank“ statt „Immunwerte“) · Schema ohne `schematic` · bei `A.pop` die Mitte vergessen (Bild fliegt; `auf` misst sie selbst) · Text breiter als sein Kasten · zwei Texte auf derselben Höhe · Zoom 1,15 bei vollen Kästen · Wort im `W(…)` anders geschrieben als im Text · Deutsch mit ae/ue statt Umlauten · einfaches Anführungszeichen im Text, das den JS-String beendet („geht's“ → Backticks nehmen).
