# Technik und Fehlerhilfe

## Aufbau
`video.py` ist der Einstieg und ruft `werkstatt/redakteur.py` auf. Je Folge ein Ordner `s<nr>/` mit `folge<nr>_<name>/` (Projekt), `jobs/` (Hintergrundschritte mit `.log`) und `stand.json`.

| Teil | Womit |
|---|---|
| Stimme | VoxCPM2 mit der Kanalstimme `stimme/kanalstimme.wav`; jede Zeile wird mit der Spracherkennung Parakeet gegengehört und bei Bedarf neu gesprochen |
| Bild | SVG-Zeichnung im Browser, mit Playwright Bild für Bild aufgenommen |
| Ton | eigene Geräusche, mit Song ohne Hintergrundmusik, −14 LUFS |
| Prüfung | Größe, Länge, Lautheit, Stille, Verständlichkeit, leere Bilder, Zahlen ohne Beleg |

Gemessen auf 4 Kernen: Stimme rund 4 Minuten, Film rund 2 Minuten, nach kleinen Korrekturen rund 1 Minute.

## Wenn etwas nicht geht
| Zeichen | Was tun |
|---|---|
| Einrichtung scheitert | `jobs/einrichten.log` lesen. Meist ist ein Server gesperrt. Nötig sind `huggingface.co` samt Download-Servern, `pypi.org`, `files.pythonhosted.org`, `download.pytorch.org`, `raw.githubusercontent.com` und GitHub für Python selbst. Der Nutzer muss sie in der Umgebung freigeben. |
| „Wort nicht gefunden“ | Im `W(…)` oder `vor(…)` genau wie im Tafelplan schreiben, ohne Sternchen |
| Die Seite lädt nicht | JavaScript-Fehler in `cells.js`, oft ein einfaches Anführungszeichen im Text (`don't` → Backticks) oder ein Name, den `helfer.md` schon vergibt |
| „mit den echten Sprechzeiten stimmt die Zeichnung noch nicht“ | Die Stimme ist jetzt fertig und verschiebt Auftritte. `tafeln`, Meldungen beheben, `film` |
| Einzelne Zeile undeutlich | Wird automatisch neu gesprochen. Bleibt sie schlecht: Zeile umformulieren oder das Wort in `aussprache` erklären |
| Platz knapp | `V <nr> aufraeumen` für fertige, gelieferte Folgen. Nichts löschen, was nicht zu dieser Folge gehört |

Nur eigene Rechenschritte beenden, nie pauschal alle Prozesse eines Namens.

## Sichern
Cloud-Umgebungen verschwinden. Aufhebenswert je Folge sind `dossier.json`, `sprechertext.json`, `web/cells.js` und das fertige Video; der Rest lässt sich neu rechnen. In ein Repository nur auf Wunsch des Nutzers.

## Rechte
VoxCPM2 steht unter Apache-2.0, Parakeet unter CC-BY-4.0, die Bausteine aus VoiceStudio unter AGPL-3.0 (werden bei der Einrichtung geladen, nicht mitgeliefert), die Schriften IBM Plex unter OFL. Die Kanalstimme hat der Nutzer selbst erstellt und freigegeben: Den Skill deshalb nicht öffentlich weitergeben und die Stimme nur für seine Videos benutzen.
