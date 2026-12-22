# Song und Takt

Eingestellt ist „two faced · purc“ (`song.json` im Arbeitsordner): 148 Schläge je Minute, Start im Song bei 45,41 s, im Video laut ab 6,5 s (Takt 4) und ruhiger ab 58,4 s (Takt 36). Damit sind die Folgen 10 bis 25 gebaut.

## So hängt es zusammen
- 1 Takt = 240 / bpm Sekunden. `start` ist die Sekunde im Song, die auf den Videobeginn fällt.
- `einsatz`: der Song wird laut, dort beginnt Szene 1. Der Hook passt davor.
- `ruhe`: der Song wird leiser, dort beginnt „Was offen bleibt“ oder „Remember“.
- `anker` im Sprechertext bindet erste Zeilen von Szenen an Takte. Die Stimme wird dafür nur leicht schneller oder langsamer (Tonhöhe bleibt), der Rest wandert in Pausen.
- Meldet `text` „TAKT zu lang“ oder „zu kurz“, dort Wörter streichen oder ergänzen. Bis etwa 1,5 s Pause vor einer neuen Szene ist in Ordnung.

## Neuer Song
1. Der Nutzer schickt die Audiodatei. Sie bleibt im Arbeitsordner und wird nirgends hochgeladen.
2. `V song <datei>` misst Tempo und Wechsel und druckt fertige Vorschläge. Gut ist ein Vorschlag, dessen Wechsel auf ganze Takte fallen. Stehen überall krumme Taktzahlen, stimmt das Tempo nicht (oft das Doppelte oder die Hälfte); dann nichts übernehmen, sondern nachmessen.
3. Den gewählten Vorschlag nach `song.json` im Arbeitsordner schreiben. Er gilt für alle Folgen, die danach angelegt werden.
4. Nach dem Film `V <nr> song <datei>`: Beide Wechsel müssen „richtig“ melden, und die Verständlichkeit soll mit 15 bis 30 % Song kaum sinken (unter etwa 0,95 dem Nutzer eine leisere Einstellung empfehlen).

Der Nutzer stellt die Song-Lautstärke in TikTok selbst ein; mit 15 bis 30 % blieb die Stimme in allen Tests gut verständlich.
