# ANATOMIQ

Arbeitsstand des TikTok-Kanals **„Datenblatt Körper“**: Videos per Code erklären Körperfunktionen, Medikamente und deren Wirkungsweise.
Inhaltliche Regel: wissenschaftliche Korrektheit vor Optik; erklären statt anleiten (keine Dosierungen, Zyklen oder Bezugsquellen).

## Inhalt

| Ordner | Was drin ist |
|---|---|
| `raas-video/web`, `audio`, `tts`, `out` | Erstes Testvideo (RAAS-System): Animations-Engine (HTML/JS, Render per Headless-Browser), Musik, Effekte, Mix |
| `raas-video/anabolika`, `mitochondrien`, `blutwerte`, `leber`, `niere` | Folgen 2–6: Recherche (`recherche_*.md`), Szenen, Sprechertext, Timing, Übersichtsbilder |
| `raas-video/kanal` | Kanal-Seite wie ein TikTok-Account (`index.html`, `videos.json`), Titelbilder (`c/`) und die 6 fertigen Videos (`v/*.mp4`, 720p) |
| `raas-video/redaktion` | Redaktionsseite (`index.html`), Auftrag des einen Agenten (`redakteur-auftrag.md`), Doku `REDAKTION.md`; die `*-prompt.md` und `produktion-auftrag.md` sind die abgelösten Aufträge der früheren Kette |
| `raas-video/werkstatt` | Werkzeuge des Redakteurs: `redakteur.py` (Hilfsskript für alle Schritte), `anleitung/`, `packen.py`, `regeln.py`, `stimme/` (`kanalstimme.wav/.json` = freigegebene KI-Stimme des Nutzers), `animation/`, `mix/`, `pruefer/`, `comfy/`, `einrichten.sh`, `laden.py` (schneller Modell-Download) |
| `.claude/skills/datenblatt-video` | Skill „Thema → fertiges Video“: eigenständiges Paket mit Anleitung, Werkstatt, Kanalstimme und Beispiel; Einstieg `scripts/video.py` |
| `raas-video/produktion/kreatin` | Lokaler Ende-zu-Ende-Test der Kette (Stimme → Gerüst → Render → Mix) |
| `raas-video/produktion/kreatin_kanalstimme` | Stimmtest der neuen Kanalstimme mit dem ganzen Kreatin-Text: Ergebnis in `STIMMTEST.md`, Zeitplan und Prüfbericht in `tts/` |
| `raas-video/stimmproben` | Hörproben (MP3): frühere Stimmvarianten und unter `kanalstimme_neu/` die neue Kanalstimme |
| `.claude/` | Projekt-Einstellungen für Claude Code: Graphify-Skill (`skills/graphify/`), Start-Hook für Cloud-Sitzungen (`hooks/session-start.sh`), `settings.json` |
| `graphify-out/` | Wissensgraph des Projekts: `graph.json` und `GRAPH_REPORT.md` (siehe unten) |
| `CLAUDE.md` | Kurze Arbeitsanweisung für Claude-Sitzungen (zuerst den Graphen nutzen) |
| `werkzeuge/` | Hilfsskripte aus der Entwicklung: `auftraege/` (Aufträge der geplanten Aufgaben und ihr Bauskript), `redaktion/` (Tests der Redaktionsseite `shot*.js`, Mocks, Prüf- und Patch-Skripte, frühere Auftragsfassungen), `stimme_klon/` (Stimm-Analyse, Klon-Tests und Mess-Skripte des Stimmtests), `voicestudio/` (VoiceStudio-Testskripte), `werkstatt_seite/` (Builder der Werkstatt-Seite) |

## Ablauf

Auf der Redaktionsseite „Neue Themen suchen“ → ein Thema mit „Video machen“ bestätigen → **ein Agent** macht nacheinander Recherche, Text, Stimme (VoxCPM2 mit der Kanalstimme, läuft neben der Animation), Animation (Stil der Folgen 1–6), Schnitt und Ton (−14 LUFS, TikTok-MP4) und Prüfung → Video privat auf der Seite zum Herunterladen.

Er startet nur auf Knopfdruck, immer nur ein Auftrag. Das ganze Projekt mit Bauanleitung für andere KIs steht in **`ANLEITUNG_FUER_KI.md`**.

## Nicht im Repository (zu groß oder wiederherstellbar)

- Sprachmodelle (`models/`, ca. 2 GB: Parakeet, Whisper, Piper) – siehe `werkstatt/einrichten.sh`
- `node_modules` – `npm install` in `web/` bzw. im Animationsprojekt
- Vollauflösende Renders (`*_tiktok.mp4`, `video_noaudio.mp4`), Zwischen-WAVs und Caches (`*.npy`, TTS-Cache `tts/cache*/`), Prüfbilder (`pruefung/`)
- Schlüssel und Umgebungsdateien (`.env`); die Regeln stehen in `.gitignore`
- Die Installationen von VoiceStudio (AGPL-3.0) und ComfyUI (GPL-3.0) selbst

Lizenzen der genutzten Modelle: VoxCPM2 Apache-2.0, Parakeet TDT v3 CC-BY-4.0, ACE-Step 1.5 MIT.

## Graphify (Wissensgraph des Projekts)

[Graphify](https://github.com/Graphify-Labs/graphify) liest den Code und baut daraus einen Graphen: welche Datei welche Funktion enthält, wer wen aufruft, welche Teile zusammengehören. Claude-Sitzungen fragen zuerst diesen Graphen, statt alle Dateien zu durchsuchen (steht in `CLAUDE.md`).

- **Wo:** `graphify-out/graph.json` (der Graph) und `graphify-out/GRAPH_REPORT.md` (lesbare Zusammenfassung). Der Skill liegt unter `.claude/skills/graphify/`.
- **Inhalt:** nur Code (Python, JavaScript, Shell, JSON-Konfiguration), lokal erzeugt, ohne KI-Schlüssel und ohne Kosten. Videos, Audios, Bilder, Modelle, `node_modules`, Caches und Zwischendateien sind ausgeschlossen (`.graphifyignore`).
- **Nicht enthalten:** die Doku-Dateien (Markdown, HTML-Seiten, Textdateien). Für sie braucht Graphify ein KI-Modell: entweder `/graphify .` in einer Claude-Code-Sitzung (nutzt das Kontingent der Sitzung) oder `graphify extract .` mit einem API-Schlüssel (kostet pro Lauf).
- **Abfragen:** am besten mit Datei- oder Funktionsnamen:
  - `graphify explain "mischen.py"`: was die Datei enthält und importiert
  - `graphify outline raas-video/werkstatt/stimme/stimme.py`: alle Funktionen mit Zeilennummer
  - `graphify def tts_text` und `graphify callers synth`: wo eine Funktion steht und wer sie aufruft
  - `graphify query "stimme mischen render"`: Suche mit Stichwörtern
- **Grenze:** Ganze Fragen wie „Welche Dateien gehören zur Videoproduktion?“ beantwortet der reine Code-Graph schlecht. Ihm fehlen die Beschreibungen, die nur ein KI-Modell schreibt, und die Skripte der Kette hängen über Dateien zusammen, nicht über Code-Aufrufe. Den Ablauf erklären diese README (Abschnitt „Ablauf“) und `raas-video/redaktion/REDAKTION.md`.
- **Nach Änderungen aktualisieren:** `graphify update .` ausführen (lokal, kostenlos), dann `graphify-out/graph.json` und `graphify-out/GRAPH_REPORT.md` mitcommitten.
- **Installation:** In Cloud-Sitzungen installiert `.claude/hooks/session-start.sh` das Programm beim Start automatisch. Auf einem eigenen Rechner: `uv tool install graphifyy==0.9.131` (oder `pip install graphifyy==0.9.131`).
