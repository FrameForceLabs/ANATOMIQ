# Stil „Datenblatt Körper“ – verbindlich für jede Animation

Ziel: Jede neue Folge muss aussehen wie die Folgen 1–6. Bilder zum Vergleich: `beispiele/stil_*.jpg`.
Wissenschaftliche Korrektheit steht über der Optik.

## 1. Grundlook (nie ändern)
- Format 1080 × 1920, 30 fps.
- Hintergrund ist cremefarbenes Millimeterpapier (`paper.png` plus Weltraster aus `engine.js`).
- Keine Fotos, keine Verläufe außer den vorhandenen, keine Emojis.
- Keine fremden Schriften:
  - **IBM Plex Sans Condensed** (`F.cond`) für Überschriften und Beschriftungen;
  - **Plex Mono** (`F.mono`) für Etiketten, Einheiten und Quellen;
  - **Plex Serif kursiv** (`F.serif`, `italic: true`) für Unterzeilen.
- Alles ist flach und technisch gezeichnet, wie ein Datenblatt.
  - Konturen: `C.ink`, 3–3,5 px; Details 2 px; `stroke-linejoin: round`.
  - Hilfslinien gestrichelt `'12 8'` in `C.ink4` oder Grün, wenn es eine Normgrenze ist.
- Die Engine zeichnet automatisch:
  - Tafelrahmen und Tafel-Etikett (Code + Titel);
  - Hook-Box, Abschnittsanzeige mit Fortschritt, Untertitel, CTA-Karte und Hinweiszeile.

## 2. Farben (nur aus `C`)

| Rolle | Farbe |
|---|---|
| Linien, Text | `C.ink` (#231F1C) |
| Zweittext | `C.ink2` |
| Hilfstext | `C.ink3` |
| Hilfslinien | `C.ink4` |
| Körper / Abschnitt / Akzent | `C.rust` (#A3412A) |
| Warnung, „steigt“, Schaden, Mythos | `C.red` (#B5382B) |
| Beleg, „ok“, Normbereich | `C.green` (#4E7A55), Fläche `C.greenL` |
| Stoff, Medikament, Supplement | `C.blue` (#2E5E82), Fläche `C.blueL` |
| Markierung, Token, Balken | `C.ochreL` (#E8CF95), `C.ochre` |
| Organe, Gewebe | `C.rosa`, `C.rosaL`, `C.rosaD`, `C.beige`, `C.beigeD` |
| Blut, Gefäße | `C.red`, `C.vein`, `C.veinL` |
| Wasser, Urin, Fett | `C.h2o`, `C.urine`, `C.fat` |
| Weiße Fläche in Kästen | `#FBF8F1` |

## 3. Aufbau
- **Weltblatt**: 2 Spalten × `ROWS` Reihen aus Tafeln, je 1080 × 960.
  - Die Tafeln werden der Reihe nach gelesen: A1, A2, B1, B2 …
  - Inhalt einer Tafel: x 60–1020, y 100–940, mit dem Ursprung oben links der Tafel.
- **Kamerafenster** auf dem Bildschirm: y 292–1150.
  - Oben liegen Abschnittsanzeige und Hook.
  - Unten liegen die Untertitel; dort darf nichts Wichtiges stehen.
  - Bei Zoom 1,0 sieht man die ganze Tafelhöhe von etwa 860 px, bei Zoom 1,12 etwa 770 px.
- **Pro Tafel**: oben ein großer Titel oder ein Kasten, darunter 2–3 Bildgruppen, je eine pro gesprochener Zeile, von oben nach unten.
- **Tafel A1 (Hook)**:
  - Schon ab t = 0 ist ein starkes Bild da, etwa ein Befund, ein Objekt oder ein Vergleich, gezeigt wird die Frage des Hooks.
  - Oben steht die Hook-Box aus `config.js`.
  - Der Poster-Titel (`DATENBLATT NN`) erscheint erst nach `h2`.
- **Merke-Tafel**: `Card(…, 'MERKE …')` mit 2–3 Zeilen.
  - Jede Zeile: `Mark` ✓ oder ✗, Kopf in 62 px bold, darunter 1–2 Mono-Zeilen in 23 px.
  - Vorbild: `beispiele/niere/cells.js`, Tafel E1.
- **Quellen-Tafel (letzte)**: oben Folge oder Serie, unten `Box('QUELLEN (AUSWAHL)')`. Dazwischen liegt die CTA-Karte aus der Engine.

## 4. Schrift-Größen

| Element | Größe |
|---|---|
| Tafel-Titel | 84–118 px bold, `ls: 3–4`; Farbe `C.rust`, `C.green` oder `C.ink` |
| Kopfzeile | 38 px bold, `ls: 2` |
| Beschriftung | 26–34 px bold |
| Etikett, Einheit, Quelle | Mono 20–24 px, `C.ink2` |
| Unterzeile | Serif kursiv 33–34 px, `C.ink2` |

- **Nie kleiner als 20 px.**
- Lange Wörter lieber umbrechen oder kürzen als verkleinern.
- Prüfe mit `pruefen.js`, dass nichts überlappt.

## 5. Bewegung (wortgenau)
- **Jedes Element erscheint zu seinem Wort**: `const t = W('b2', 'Transporter') - .2`.
  - Bei Objekten `- .2 … - .3`, bei Text `- .1`.
  - Zeitpunkte nur über `S(id)`, `W(id, wort, n)` und `WE(…)`, niemals feste Sekunden.
- **Werkzeuge**:
  - `A.pop(el, t, .35, cx, cy)` für Objekte (mit Mittelpunkt!);
  - `A.fade(el, t, .3)` für Kästen und Text;
  - `A.draw(el, t, .3–1)` für Pfeile, Linien und Kurven;
  - `popStamp(A, stamp, t, x, y)` mit `shake(t, 4–7, .3)` für Stempel;
  - `counter(A, textEl, t, d, v0, v1, fmt)` für Zahlen.
- **Tempo**: höchstens 1–2 neue Dinge pro Sekunde. Nichts erscheint ohne gesprochenen Anlass.
- **Dauerbewegung** (Teilchen, Fluss, Puls) mit `A.add(t => …)`: ruhig, gleichmäßig, nie hektisch.
- **Ton** zu jedem Auftritt: `sfx(t + .05, typ, lautstärke 0,4–1)`.

| Typ | Einsatz |
|---|---|
| `pop` | Objekt erscheint |
| `whoosh` | Kasten oder Wechsel |
| `tick` | Wert oder Liste |
| `chime` | gut oder ✓ |
| `stamp` | Stempel |
| `boom` | großer Titel oder Kernaussage |
| `rise` | etwas steigt |
| `whip` | schneller Riss oder Fehler |

## 6. Kamera
- **Einstellungen**:
  - Pro Zeile meist 1 `shot(t, c, r, x, y, zoom, { d })`, mit `t` kurz vor dem ersten Wort der Zeile.
  - Zoom 1,0–1,22, Dauer `d` 0,5–0,8.
  - Der erste `shot` einer Tafel kommt bei `S(erste Zeile) - .25`.
- **Übersicht**: `shot(…, 540, 521, 1.0)` zeigt die ganze Tafel; nutze sie, wenn alles zusammen gesehen werden soll.
- **Fahrt**: Die Kamera fährt von oben (y ≈ 300) nach unten (y ≈ 700), so wie die Inhalte erscheinen.
- **Bildschnitt**: Was gerade gesprochen wird, muss im Kamerafenster liegen. Prüfe das auf den Kontaktbögen.

## 7. Inhalt und Korrektheit (Redaktionsregeln gelten auch fürs Bild)
- **Nur Fakten aus `sprechertext.json`** (Zeilen, Szenen, Quellen, Vorsicht).
  - Keine neuen Zahlen, Studien oder Behauptungen.
- **Erklären statt anleiten**: Bilder zeigen keine Dosierungen, Zyklen, Bezugsquellen oder Markennamen.
- **Herkunft der Daten kennzeichnen**:
  - Schemata mit Mono-Etikett „schematisch“.
  - Tier-, Zell- oder Beobachtungsdaten im Bild kennzeichnen, etwa mit „Ratte“, „Zellkultur“ oder „Beobachtung“.
  - Studien als `StudyTag` mit „Autor Jahr · n“, nur wenn sie im Sprechertext oder in den Quellen stehen.
- **Unsichere Aussagen** sehen auch unsicher aus: Fragezeichen, `Trend(…, 0)` als Welle, gestrichelt. Niemals ein grüner Haken für etwas, das „offen“ ist.
- **Anatomie** schematisch, aber richtig: Lage, Richtung von Flüssen und Beschriftungen müssen stimmen.

## 8. Wiederverwenden statt neu erfinden
- Erst `katalog_1.jpg` … `katalog_4.jpg` ansehen. Fast alles gibt es schon: Organe, Zellen, Moleküle, Laborobjekte, Personen, Kästen, Pfeile, Stempel.
- Neue Piktogramme baust du im selben Stil:
  - um (0,0) zentriert, mit Parameter `s`;
  - Kontur `C.ink` 3–3,5 px, Flächen aus `C`.
- Neue Piktogramme kommen oben in `cells.js`. Wenn eines allgemein nützlich ist, auch in den Bericht an die Redaktion, damit es in `kit_bib.js` übernommen wird.
