# Redaktion „Datenblatt Körper“

Stand 22.12.2026. Ein Agent, der **Redakteur**, macht alle Schritte nacheinander. Er startet nur, wenn man ihn auf der Seite losschickt.

## So benutzt man sie

1. Seite öffnen: <https://claude.ai/artifact/7vvw5eHg4pp4tLHy9Djyzr>.
2. **Themen:** einen Vorschlag ansehen und **Video machen** drücken. Keine da? Unter **Ablauf** auf **Themen suchen** drücken (etwa 5 Minuten, 10 Vorschläge) oder eine eigene Idee eintragen.
3. **Ablauf:** Thema prüfen, wenn gewünscht einen Wunsch eintragen, **Video starten** drücken. Oben laufen die sieben Schritte mit. Mit fertigem Text dauert es etwa 10 Minuten, sonst etwa 20.
4. **Videos:** alle Folgen im Hochformat durchblättern (wischen, Mausrad, Pfeiltasten) oder als Übersicht ansehen, **Herunterladen**, Text kopieren, unter Details Prüfung und Quellen.

Claude und die Seite müssen dafür nicht offen bleiben. Beim ersten Knopfdruck fragt claude.ai einmal, ob die Seite den Agenten starten darf.

## Teile

| Teil | Wo |
|---|---|
| Seite | `index.html` mit den Bereichen Videos, Themen, Ablauf (Folgen 1 bis 6 liegen als `v/` und `c/` aus `../kanal` daneben; Claude-Artefakt mit Datenbank; Fähigkeiten: `db`, `downloads`, `mcp` mit `fire_trigger` von „Claude Code Remote“) |
| Auftrag des Agenten | `redakteur-auftrag.md` (steht als Text in der geplanten Aufgabe „Redakteur“, ohne Zeitplan) |
| Hilfsskript | `../werkstatt/redakteur.py` |
| Anleitungen je Schritt | `../werkstatt/anleitung/` |
| Pakete für die Cloud-Sitzung | `python3 ../werkstatt/packen.py <Ordner>` → `werkstatt-1.zip`, `werkstatt-2.zip`, im Werkstatt-Artefakt unter `paket/` |

## Die sieben Schritte

| Nr. | Schritt | Ergebnis |
|---|---|---|
| 1 | Recherche | `dossiers/<id>` |
| 2 | Text | `sprechertexte/<id>` |
| 3 | Stimme | Kanalstimme, jede Zeile auf Verständlichkeit geprüft; läuft im Hintergrund, während Schritt 4 entsteht |
| 4 | Animation | `zeichnungen/<id>` (alle Tafeln) |
| 5 | Schnitt & Ton | MP4 1080 × 1920, −14 LUFS |
| 6 | Prüfung | Messung und Sichtprüfung |
| 7 | Fertig | `videos/<id>`, Dateien auf der Seite |

Ein abgebrochener Lauf setzt beim ersten fehlenden Schritt an. Die Zeichnung wird nur übernommen, wenn der Sprechertext derselbe ist.

## Was Zeit und Kontingent spart

- **Bausteine statt Programmcode:** `anleitung/bausteine.md` nennt jeden Baustein mit Parametern, Maßen und Optionen (rund 6.000 Zeichen, `packen.py` erzeugt sie aus dem Code neu). Der Agent liest die Bibliothek nicht mehr.
- **`auf(…)`** in `kit.js` ersetzt Auftritt, Mitte und Ton durch einen Aufruf: weniger Code je Tafel.
- **Vorab rechnen:** `tafeln` startet den Film im Hintergrund, während der Agent die Bögen ansieht.
- **Stück-Speicher:** `render.js --speicher` behält jedes 5-Sekunden-Stück mit einer Prüfsumme des Bildinhalts. Nach einer Korrektur werden nur die betroffenen Stücke neu gerechnet, der Ton nur bei anderen Tönen.
- **Bögen:** nach einer Korrektur nur die geänderten Tafeln. `redakteur.py bild 12.3 45` zeigt einzelne Sekunden groß.
- **Abschluss gebündelt:** Speicherlisten gehen immer mit dem nächsten Schritt zusammen raus, die letzte zusammen mit der Nachricht aufs Handy. Hochgeladen wird erst nach der Sichtprüfung.

Gemessen an Folge 10 (79 s, 4 Kerne): ganzer Film 111 bis 119 s, nach einer Korrektur an einer frühen Tafel 58 s.

## Sprache und eigener Song

- Neue Folgen sind immer **englisch** (Stimme, Bilder, Titel, Beschreibung). Themen, Recherche und die Seite bleiben deutsch.
- Hat der Nutzer einen eigenen Song, steht er im Thema als `musik`: `titel`, `bpm`, `start` (Sekunde im Song, die auf den Videobeginn fällt), `einsatz` und `ruhe` (Takt im Video, auf dem der Song laut bzw. leise wird). `stimme/takt.py` legt jede Zeile auf das Taktraster, die Kamera kommt auf dem Schlag an, und das Video entsteht ohne Hintergrundmusik. Den Song legt der Nutzer selbst darunter; die Audiodatei kommt nie ins Repo oder in ein Artefakt.
- Das Tempo genau messen (Abstand zwischen zwei weit entfernten Wechseln im Song), nicht nur die gerundete Schätzung eines Programms nehmen, sonst läuft der Takt über 80 Sekunden weg.

## Datenbank

| Sammlung | Felder | Schreibt |
|---|---|---|
| `agenten/redakteur` | `zustand` arbeitet/fertig/fehler, `aufgabe` THEMEN/VIDEO, `thema`, `titel`, `schritt` 1–7, `nachricht`, `gestartet`, `aktualisiert`, `lauf`, `zuletzt` | Agent |
| `themen/<id>` | `titel`, `hook`, `warum`, `punkte`, `kategorie`, `evidenz`, `quellen`, `score`, `musik`, `status` neu/freigegeben/produziert/verborgen, `von`, `notiz`, `wunsch`, `erstellt`, `entschieden` | Agent (neue), Seite |
| `dossiers`, `sprechertexte`, `zeichnungen`, `videos` | Ergebnisse je Thema | Agent |
| `produktion/<id>` | `stand` laeuft/fertig/fehler, `schritt`, `recherche`, `skript`, `voll`/`vorschau`/`cover`, `pruefung`, `hinweis`, `folge` | Agent |
| `steuerung/redakteur` | `trigger` (ID der geplanten Aufgabe) | Einrichtung |
| `steuerung/auftrag` | `aufgabe`, `thema`, `angestossen`, `neu` | Seite |
| `laeufe/redakteur-<Lauf>` | `agent`, `art`, `start`, `ende`, `ergebnis`, `zusammenfassung`, `zeiten` | Agent |

Die Seite liest `recherchen` und `skripte` nur noch für Themen aus der früheren Agenten-Kette.

## Wenn etwas klemmt

| Anzeige | Bedeutung | Was tun |
|---|---|---|
| „Ich habe mich noch nicht gemeldet“ | 12 Minuten nach dem Knopf noch kein Lebenszeichen | meist Kontingent aufgebraucht; in der Claude-App unter „Code“ nach der Sitzung sehen oder später erneut drücken |
| „Ich wurde unterbrochen“ | kein Lebenszeichen seit 40 Minuten | **Weitermachen** |
| Sprechblase mit Fehler | ein Schritt ging nicht | Grund lesen, **Weitermachen** |
| „Von Hand starten“ | die Seite darf die Aufgabe nicht auslösen | Text kopieren und in der geplanten Aufgabe „Redakteur“ mitgeben |

## Frühere Fassung

Bis 22.12.2026 arbeiteten sechs Agenten in einer Kette (Scout, Fakten, Skript, Stimme, Animation, Mix/Prüfer). Ihre Aufträge liegen noch hier (`scout-prompt.md`, `fakten-prompt.md`, `skript-prompt.md`, `produktion-auftrag.md`) und in `../werkstatt/PRODUKTION.md`. Ihre geplanten Aufgaben sind abgeschaltet.
