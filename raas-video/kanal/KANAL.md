# Kanal-Artefakt „Datenblatt Körper“

- Artefakt: https://claude.ai/artifact/9fhjCdFS69GKRkJhoM9TQf
- Slug: `463078c8-9fb2-4f32-b578-d5542a7adbc4` (Titel „Datenblatt Körper“, über `list_artifacts` auffindbar)
- Dateien im Artefakt: `index.html` (Seite), `videos.json` (Folgenliste), `v/<id>.mp4` (720×1280, max. 30 MiB), `c/<id>.jpg` (Titelbild 540×960)

## Neue Folge hinzufügen

1. `spec.json` schreiben (id, src = fertiges MP4, cover_at, title, hook, desc, tags, chapters, sources)
2. `python3 add_video.py spec.json` → schreibt `v/<id>.mp4`, `c/<id>.jpg`, aktualisiert `videos.json`
3. Aktuelle Version holen (`list_files` oder `get_artifact`), dann `publish_files` mit `slug` + `base_version`,
   Modus patch, Dateien: `v/<id>.mp4`, `c/<id>.jpg`, `videos.json` — der Rest bleibt erhalten.
4. Offene Seiten laden die neue Version automatisch; die neueste Folge steht oben links mit „Neu“.

In einer neuen Sitzung (ohne diesen Ordner): `read_file` auf `videos.json` des Artefakts lesen, Eintrag ergänzen,
Video + Titelbild neu erzeugen und wie in Schritt 3 hochladen.

## Teilen & Download (seit 17.12.2026)

- Das Artefakt hat die Fähigkeit `downloads` (declare_capabilities). Der Download-Button lädt `v/<id>.mp4` und übergibt die Datei an `claude.use("downloads").save()`.
- „Teilen“ kopiert den Link `https://claude.ai/artifact/9fhjCdFS69GKRkJhoM9TQf#<id>`, der die Folge direkt öffnet.
- Web Share und `<a download>` sind in der Artefakt-Sandbox blockiert, deshalb dieser Weg.
