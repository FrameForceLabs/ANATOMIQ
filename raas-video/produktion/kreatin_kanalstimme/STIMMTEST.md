# Stimmtest: neue Kanalstimme mit dem Kreatin-Text

Stand: 18.12.2026. Gesprochen von `werkstatt/stimme/stimme.py` mit der Kanalstimme `werkstatt/stimme/kanalstimme.wav`.
Einstellungen stehen in `werkstatt/stimme/kanalstimme.json`. Hörprobe: `raas-video/stimmproben/kanalstimme_neu/2_Kanalstimme_Kreatin_ganzer_Text.mp3`.

## Ergebnis

| Prüfung | Vorlage (deine KI-Stimme, ohne Effekte) | Neue Kanalstimme (Kreatin-Text, 19 Sätze) |
|---|---|---|
| Verständlichkeit (Spracherkennung Parakeet, 1,0 = alles erkannt) | – | Mittel 0,994, schwächster Satz 0,96 |
| Tonhöhe (Median, 10–90 %) | 121–125 Hz (86–172 Hz) | 114 Hz (86–165 Hz) |
| Tempo (nur Sprechzeit, ohne Pausen) | 5,9–6,1 Silben/s | 5,6 Silben/s |
| Tempo (ganze Datei, mit Pausen) | – | 175 Wörter/min |
| Länge | 35 s (ganzes Reel) | 86 s |
| Sprecher-Ähnlichkeit zur Vorlage (WeSpeaker, 1,0 = gleich) | 1,0 | 0,72 (bisherige Stimme A-T1: 0,07) |

- Prüfregel der Produktion: Mittel ≥ 0,97 und schwächster Satz ≥ 0,85. Beides erfüllt.
- Tonhöhe: im Mittel etwa 1,5 Halbtöne tiefer als die Vorlage, gleiche Spanne.
- Tempo: etwa 6 % ruhiger als die Vorlage.
- Satz b2 wurde einmal neu gesprochen (7 Versuche). Im ersten Lauf hörte die Spracherkennung „Gott“ statt „Dort“.
- „Creatin“ mit C in `tts/timing.json` ist nur die Schreibweise der Spracherkennung, gesprochen wird „Kreatin“.

## Was hier liegt

- `sprechertext.json`: der Sprechertext aus der Redaktion
- `tts/script.json`: die Zeilen, so wie `stimme.py` sie spricht
- `tts/timing.json`: Start und Ende jedes Satzes und Wortes
- `tts/stimme_bericht.json`: Kurzbericht von `stimme.py`

Nicht im Repository: `audio/voice.wav` (WAV-Dateien sind ausgeschlossen, die Hörprobe ist die MP3), `tts/cache/` und die Logdateien.
