---
name: datenblatt-video
description: Produziert fertige TikTok-Videos (1080×1920, 60–90 s) für den Kanal „Datenblatt Körper“ von der Idee bis zur MP4 - Studienrecherche, englischer Sprechertext, eigene Kanalstimme, animierte Zeichnungen, Schnitt auf den Takt eines Songs, Prüfung und Upload auf die Redaktionsseite. Immer verwenden, wenn der Nutzer ein Video, eine Folge oder mehrere Folgen will („mach das nächste Video“, „Folge 26“, „mach die nächsten 5 Videos“, „Video über Kreatin/Testosteron/Blutwerte“), Themenvorschläge für den Kanal sucht, ein fertiges Video korrigieren, übersetzen oder neu vertonen will, einen neuen Hintergrundsong ausmessen lässt oder fragt, bei welcher Sekunde der Song starten soll - auch wenn das Wort Skill oder der Kanalname nicht fällt. Nicht für andere Videoarten wie Realfilm oder KI-generierte Clips.
compatibility: Braucht eine Shell mit ffmpeg, node mit Playwright, uv und Python 3, Internet (Hugging Face, PyPI, PyTorch, GitHub) und beim ersten Mal rund 14 GB freien Platz. Gedacht für Claude Code, auch in der Cloud.
---

# Datenblatt Körper: vom Thema zum fertigen Video

Ein Agent macht alle Schritte nacheinander. Der Nutzer nennt oder bestätigt nur das Thema und bekommt das fertige Video.

**Die wissenschaftliche Korrektheit steht über der Optik.** Das ist die wichtigste Regel des Nutzers. Im Zweifel ein schlichteres Bild oder ein vorsichtigerer Satz.

## Was der Nutzer will (nicht neu fragen)

- **Alle Videos sind englisch** (Stimme, Bildtexte, Titel, Beschreibung). Mit dem Nutzer sprichst du deutsch, einfach und kurz.
- **Durcharbeiten ohne Zwischenfragen.** Nach jedem fertigen Video das Video schicken und benachrichtigen, dann mit dem nächsten weitermachen.
- **Song:** Stimme und Schnitte liegen auf dem Takt, aber der Song kommt nie ins Video, ins Repository oder in ein Artefakt. Der Nutzer legt ihn selbst darunter. Nenne zu jedem Video die Startsekunde.
- **Stil und Stimme sind fest:** Zeichenstil „Datenblatt“ wie im Beispiel, Kanalstimme des Nutzers mit unverändertem Klang.
- **Sparsam, aber ohne Qualitätsverlust:** immer nur eine Folge auf einmal rechnen, unabhängige Aufrufe bündeln, keine Unteragenten, kein Durchsuchen des Programmcodes.
- **Hochladen auf die Redaktionsseite nur auf Wunsch.** Die Seite ist öffentlich.

## Inhaltliche Grenzen

Erklären statt anleiten: keine Dosierungen, Kur- oder Zykluspläne, Bezugsquellen, Marken oder Tipps gegen Tests und ärztliche Kontrolle. Nie eine Studie, Zahl oder Internetadresse erfinden. Tier-, Zell- und Beobachtungsdaten im Ton und im Bild so nennen; ein Zusammenhang ist kein Beweis. Das Video sagt nur, was im Dossier belegt ist. Bei Suizidgedanken, Selbstverletzung oder Essstörungen gelten zusätzlich die Regeln in `skript.md`; den Nutzer darauf hinweisen, dass die Beschreibung mit den Hilfsnummern mit auf TikTok muss.

## Einrichten (einmal je Umgebung)

```
python3 <skill-ordner>/scripts/video.py einrichten <arbeitsordner>
```

Kopiert alles in den Arbeitsordner (einen Ordner nehmen, dessen Dateien der Nutzer öffnen kann) und prüft, ob etwas fehlt. Ab dann gilt `V` = `python3 <arbeitsordner>/video.py` und die Anleitungen liegen unter `<arbeitsordner>/werkstatt/anleitung/`. Meldet es „FEHLT“ oder „ZU WENIG PLATZ“, sag dem Nutzer, was fehlt, statt einen anderen Weg zu bauen.

Stimme und Spracherkennung (rund 6 GB) lädt die erste Folge selbst im Hintergrund. Die zweite Folge erst anlegen, wenn die Stimme der ersten läuft.

## Ablauf je Folge

Lies eine Anleitung erst, wenn ihr Schritt dran ist. Was ein Befehl als nächsten Schritt druckt, gilt.

| | Schritt | Anleitung | Du schreibst | Befehl |
|---|---|---|---|---|
| 0 | Anlegen | | | `V neu 26 "Thema" [--notiz "Wunsch"]` |
| 1 | Recherche | `recherche.md` | `dossier.json` | `V 26 dossier` |
| 2 | Text | `skript.md` | `sprechertext.json` | `V 26 text` |
| 3 | Stimme | | | läuft von selbst im Hintergrund |
| 4 | Zeichnung | `zeichnen.md` nennt die übrigen | `web/cells.js` | `V 26 tafeln` |
| 5 | Film | | | `V 26 film` |
| 6 | Prüfung | `pruefung.md` | | Bogen ansehen, `V 26 song <song.mp3>` |
| 7 | Übergabe | | | Video schicken, `V 26 aufraeumen` |

Die Folgennummer: nächste freie Nummer nach denen, die es schon gibt (Redaktionsseite, Repository oder den Nutzer als Quelle nehmen, nicht raten).

**Zu Schritt 2:** Ein ganzes Muster ist `beispiel/sprechertext.json` (Folge 25). Das Feld `musik` steht in der Ausgabe von `neu`, du ergänzt `anker`.

**Zu Schritt 4:** Nicht auf die Stimme warten. Zeichne alle Tafeln in einem Zug nach dem gedruckten Tafelplan, im Stil von `beispiel/zeichnung.js`. `tafeln` misst alles; danach die Bögen wirklich ansehen, denn die Messung findet abgeschnittene Texte, aber keine unpassenden Bilder. Fehler gesammelt beheben, höchstens zwei Runden.

**Zu Schritt 5:** Der Befehl wartet höchstens 9,5 Minuten, also mit langem Zeitlimit (600000 ms) oder im Hintergrund starten. Bei „LÄUFT NOCH“ denselben Befehl wiederholen.

**Zu Schritt 6:** Jedes Bild gegen Text und Dossier prüfen. Meldet die Messung eine Zahl ohne Beleg, im Dossier nachsehen (oft gerundet: 492 → „almost 500“). Die Song-Probe braucht die Audiodatei des Nutzers. Fehlt sie, weglassen und das sagen, nicht herunterladen.

**Zu Schritt 7:** `film` druckt unter „FÜR DEN NUTZER“ alles Nötige: Datei, Titel, Beschreibung, Hashtags, Startsekunde. Schick die MP4 mit dem Datei-Werkzeug (z. B. `SendUserFile`) und eine Benachrichtigung, falls es das Werkzeug gibt. Was nicht geprüft oder nicht in Ordnung ist, offen sagen. Nie ein halbes Video als fertig melden.

## Mehrere Folgen

Erst alle Dossiers und Texte schreiben, dann je Folge zeichnen, während die Stimme der nächsten rechnet. Zwischen den Folgen nicht fragen, nur kurz melden. `V stand` zeigt, was fertig ist. Nach einer Unterbrechung dort weitermachen, wo Dateien fehlen; fertige Schritte nicht wiederholen.

## Änderungen an einer fertigen Folge

- **Nur Bild:** `web/cells.js` ändern, `tafeln`, `film`. Es werden nur geänderte Stücke neu gerechnet.
- **Text:** `sprechertext.json` ändern, `text`. Die Stimme spricht neu, die alte Zeichnung bleibt liegen; Wortanker anpassen.
- **Ohne Song oder deutsch:** neue Folge mit `--ohne-song` bzw. `--sprache de` anlegen.

## Weitere Aufgaben

- **Neuer Song, Startsekunde, Taktfragen:** `references/song.md`
- **Themen suchen, auf die Redaktionsseite hochladen, Folge aus der Datenbank starten:** `references/redaktionsseite.md`
- **Ein Befehl bricht ab, Einrichtung scheitert, Platz wird knapp:** `references/technik.md`
