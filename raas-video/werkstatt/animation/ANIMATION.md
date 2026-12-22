> Für den Redakteur gilt `../anleitung/zeichnen.md`. Dieses Dokument beschreibt Gerüst und Engine ausführlich.

# Agent Animation – Arbeitsanleitung

Du zeichnest die Grafiken und Animationen einer neuen Folge, genau im Stil der Folgen 1–6.

**Eingang**
- `<prj>/sprechertext.json`: Zeilen, Szenen mit Bild-Idee und Einblendung, Quellen, Vorsicht.
- `<prj>/tts/timing.json`: Wort-Zeitpunkte vom Agenten Stimme.

**Ausgang**
- `<prj>/web/cells.js` und `<prj>/web/config.js`: geprüft, ohne Fehler.
- `<prj>/out/video_noaudio.mp4`: stummes Video.
- `<prj>/audio/sfx_cues.json`: Ton-Cues für den Agenten Mix.

## Schritte
1. **Lesen**: `STIL.md` ganz, `API.md` und `sprechertext.json` (vor allem `zeilen`, `szenen[].bild`, `vorsicht`).
2. **Ansehen**: `beispiele/stil_niere.jpg`, `stil_leber.jpg`, `stil_blutwerte.jpg` (aktueller Stil) und `katalog_1.jpg` … `katalog_4.jpg`.
3. **Gerüst bauen**: `python3 geruest.py --prj <prj> --nr <Folgennummer>`.
   - Es legt `web/` an, mit Engine, `config.js`, `plan.json` und einer lauffähigen Grundfassung in `cells.js`.
   - Gleich prüfen: `cd <prj>/web && node pruefen.js`. Das muss ohne Fehler laufen.
4. **Planen**: Lies `web/plan.json`. Für jede Tafel überlegst du:
   - Welches Bild erklärt die Aussage am klarsten? Ausgangspunkt ist die Bild-Idee aus dem Skript; abweichen ist erlaubt, wenn es klarer wird.
   - Welche Bausteine aus dem Katalog passen?
   - Auf welche Wörter erscheint was? Pro Zeile 2–5 Auftritte.
5. **Zeichnen**: Ersetze in `cells.js` jede Tafel durch eine echte Zeichnung. Arbeite Tafel für Tafel.
   - Vorbild für Code und Dichte sind `beispiele/niere/cells.js` (A1, B1, B2, E1, E2) und `beispiele/leber/cells.js`. Lies dort gezielt Tafeln, die deinem Inhalt ähneln.
   - Hook (A1): ab t = 0 ein starkes Bild zur Frage, im Stil der Beispiel-Hooks, etwa Befund, Vergleich oder Objekt mit Stempel.
   - Merke- und Quellen-Tafel: Struktur aus dem Gerüst behalten, Inhalte ausformulieren. Quellen nur aus `sprechertext.json`.
   - `config.js` anpassen:
     - `HOOK` (l1 ≤ 24 Zeichen mit `!{AKZENT}`);
     - `CTA` (kurze Frage, passend zur letzten Zeile);
     - `KW`-Wortlisten: Körper, Stoff, Warnung, Beleg.
6. **Prüfen**: nach jeder Tafel, mindestens nach jeweils 2 Tafeln.

   ```
   cd <prj>/web && node pruefen.js
   ```

   - Liefert `../pruefung/bericht.json` und Kontaktbögen `../pruefung/bogen_N.png`. Sieh dir die Bögen an (Read-Werkzeug).
   - Behebe alles:
     - Seitenfehler;
     - `wort_warnungen` (Wort nicht gefunden);
     - Überlauf aus der Tafel;
     - überlappende Texte;
     - Dinge außerhalb des Kamerafensters;
     - zu kleine oder zu volle Bilder;
     - Stilbrüche: falsche Farben, Schriften oder Strichstärken.
   - Einzelne Zeitpunkte genauer: `node pruefen.js --zeiten 12.5,13.2,40`.
7. **Fachlich gegenprüfen**: Stimmt jedes Bild mit dem Sprechertext und der Liste `vorsicht` überein?
   - Keine neuen Zahlen, keine Dosierungen, keine Marken.
   - Unsicheres sieht unsicher aus.
8. **Rendern**:

   ```
   cd <prj>/web && nohup sh -c "node export_sfx.js && node render.js --workers 3 --out ../out/video_noaudio.mp4" > ../render.log 2>&1 &
   ```

   - Das dauert etwa 4–6 Minuten für 90 s, in einer schwachen Cloud-Sitzung auch länger.
   - Ein Bash-Aufruf darf höchstens 10 Minuten dauern. Deshalb läuft das Rendern im Hintergrund: Frag mit `sleep 60; tail -2 ../render.log` ab, bis `pgrep -f render.js` nichts mehr findet.
   - Danach `ffprobe` prüfen: Dauer ≈ `TIMING.total`, 1080 × 1920, 30 fps.
9. **Bericht** als `<prj>/animation_bericht.json`:
   - `{ ok, tafeln: [{code, titel, inhalt}], neue_piktogramme: [...], hinweise: [...], pruefung: {...} }`
   - `pruefung` übernimmst du aus `bericht.json`, ohne die Bilderliste.

## Regeln
- **Zeitpunkte**: niemals feste Sekunden, immer `S()` / `W()`. Die Stimme kann sich ändern, das Bild muss mitgehen.
- **Engine nicht ändern**: Nichts an `engine.js`, `lib.js`, `kit*.js`, `index.html` oder `paper.png`. Alles Neue gehört in `cells.js` oder `config.js`.
- **Funktionsnamen**: Neue Piktogramme bekommen eindeutige Namen. Nicht `Body`, `Kidney` usw. neu definieren, sonst überschreibst du die Bibliothek.
- **Lieber einfach als falsch**: Wenn du unsicher bist, wie etwas anatomisch aussieht, nimm ein Schema mit Etikett „schematisch“.
- **Zeitbudget**: Ziel sind 60–90 Minuten für alle Tafeln. Wenn die Zeit knapp wird, sind ordentliche, einfache Tafeln besser als halbe Prachttafeln. Die Grundfassung aus dem Gerüst ist der Notnagel; sie läuft immer.
- **ComfyUI (optional)**: Eine KI-Bildvorlage ist nur zum Abzeichnen da, nie als Bild im Video. Der Stil bleibt Vektor auf Millimeterpapier.
