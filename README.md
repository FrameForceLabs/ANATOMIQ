# ANATOMIQ

Arbeitsstand des TikTok-Kanals **„Datenblatt Körper“**: Videos per Code erklären Körperfunktionen, Medikamente und deren Wirkungsweise.
Inhaltliche Regel: wissenschaftliche Korrektheit vor Optik; erklären statt anleiten (keine Dosierungen, Zyklen oder Bezugsquellen).

## Inhalt

| Ordner | Was drin ist |
|---|---|
| `raas-video/web`, `audio`, `tts`, `out` | Erstes Testvideo (RAAS-System): Animations-Engine (HTML/JS, Render per Headless-Browser), Musik, Effekte, Mix |
| `raas-video/anabolika`, `mitochondrien`, `blutwerte`, `leber`, `niere` | Folgen 2–6: Recherche (`recherche_*.md`), Szenen, Sprechertext, Timing, Übersichtsbilder |
| `raas-video/kanal` | Kanal-Seite wie ein TikTok-Account (`index.html`, `videos.json`), Titelbilder (`c/`) und die 6 fertigen Videos (`v/*.mp4`, 720p) |
| `raas-video/redaktion` | Redaktionsseite mit den Agenten (`index.html`) und deren Aufträge: Scout, Fakten, Skript (`*-prompt.md`, `REDAKTION.md`) |
| `raas-video/werkstatt` | Werkzeuge der selbstständigen Kette: `stimme/` (Agent Stimme, Kanalstimme), `animation/` (Gerüst, Stil, Render), `mix/` (Musik, Effekte, Mischung, Größenbegrenzung), `comfy/` (ComfyUI-Anbindung, z. B. ACE-Step-Musik), `PRODUKTION.md` (Auftrag der Cloud-Produktion), `einrichten.sh` |
| `raas-video/produktion/kreatin` | Lokaler Ende-zu-Ende-Test der Kette (Stimme → Gerüst → Render → Mix) |
| `raas-video/stimmproben` | Hörproben der Stimmvarianten (MP3) |
| `werkzeuge/` | Hilfsskripte aus der Entwicklung: Aufträge der geplanten Aufgaben (`auftraege/`), Tests der Redaktionsseite (`redaktion/shot*.js`, Mocks), Stimm-Analyse und Klon-Tests (`stimme_klon/`), VoiceStudio-Testskripte, Builder der Werkstatt-Seite |

## Ablauf der Agenten

Scout (nachts, Themenvorschläge) → Freigabe auf der Redaktionsseite → **Fakten** (Recherche, Dossier) → **Skript** (Sprechertext)
→ **Stimme** (VoiceStudio/VoxCPM2 mit der Kanalstimme) → **Animation** (Tafeln im Stil der Folgen 1–6) → **Mix** (Musik, Effekte, −14 LUFS, TikTok-MP4)
→ Video privat in der Redaktion zur Abnahme.

## Nicht im Repository (zu groß oder wiederherstellbar)

- Sprachmodelle (`models/`, ca. 2 GB: Parakeet, Whisper, Piper) – siehe `werkstatt/einrichten.sh`
- `node_modules` – `npm install` in `web/` bzw. im Animationsprojekt
- Vollauflösende Renders (`*_tiktok.mp4`, `video_noaudio.mp4`), Zwischen-WAVs und Caches (`*.npy`, TTS-Cache), Prüfbilder
- Die Installationen von VoiceStudio (AGPL-3.0) und ComfyUI (GPL-3.0) selbst

Lizenzen der genutzten Modelle: VoxCPM2 Apache-2.0, Parakeet TDT v3 CC-BY-4.0, ACE-Step 1.5 MIT.
