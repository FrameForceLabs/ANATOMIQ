# Schritt 6: Prüfung des fertigen Videos

`video.py <nr> film` hat schon gemessen: Bildgröße, Länge, Lautheit, Stille, Verständlichkeit der Stimme im Mix, leere Bilder, Mengenangaben, Zahlen ohne Beleg. Du siehst dir jetzt den gedruckten Bogen an (Read), mit frischem Blick: Du suchst Fehler, du verteidigst das Video nicht.

Prüfe jedes Bild gegen Sprechertext und Dossier:
1. **Fachlich richtig?** Organ, Molekül, Pfeilrichtung (fördert/hemmt), Reihenfolge, Achsen, Einheiten.
2. **Passt das Bild zur gesprochenen Zeile?**
3. **Zahlen:** Jede steht im Dossier oder Text und meint dieselbe Größe (nicht vertauscht, Prozent nicht Prozentpunkte). Die gemeldeten „Zahlen ohne Beleg“ einzeln ansehen; Achsenwerte und Aufzählungen sind harmlos.
4. **Vorsicht und Grenzen:** Bild verspricht nicht mehr, als `vorsicht` erlaubt; Beobachtung ist kein Beweis; Offenes hat keinen grünen Haken.
5. **Erklären statt anleiten:** keine Dosierung, kein Einnahme- oder Zyklusschema, keine Marke, keine Bezugsquelle.
6. **Lesbar:** nichts abgeschnitten, überdeckt oder leer, keine Tippfehler, richtige Umlaute.

Bild 1 ist das Titelbild. Bei Zweifel einzelne Sekunden groß ansehen: `video.py <nr> bild 12.3 45` (bis zu 6 auf einem Blatt).

**Was dann?**
- Echter Fehler in 1 bis 3, 5 oder deutlich in 4 und 6: `web/cells.js` korrigieren, `video.py <nr> tafeln`, `video.py <nr> film`, noch einmal ansehen. **Höchstens eine solche Runde**, sie kostet rund 1 Minute, weil nur die geänderten Sekunden neu gerechnet werden. Hochgeladen wird erst, wenn der Bogen in Ordnung ist.
- Kleinigkeiten (Geschmack, leichte Enge, kurze ruhige Stelle): nicht nacharbeiten, im Schlusstext nennen.
- Fehler im gesprochenen Text: nur bei falscher Aussage, Menge oder Zahl den Text ändern und ab `text` neu laufen lassen. Sonst im Schlusstext nennen.
- Meldet die Messung „Stimme schwer verständlich“ bei einzelnen Zeilen, ist das nur ein Hinweis; die Automatik hat die Musik schon leiser gemacht.

Urteil: `bestanden`, wenn keine echten Fehler offen sind, sonst `nacharbeit` mit einem ehrlichen Satz, was nicht stimmt.
