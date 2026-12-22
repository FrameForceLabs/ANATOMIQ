# ANATOMIQ – Hinweise für Claude

## Zuerst den Graphify-Graphen nutzen

Dieses Repository hat einen Wissensgraphen unter `graphify-out/`. Er enthält nur Code (Python, JavaScript, Shell, JSON) und wurde lokal ohne KI-Schlüssel erzeugt.
Die Doku-Dateien (Markdown, HTML, Text) sind nicht im Graphen. Die liest du direkt; den Überblick gibt die `README.md`.

- Frag bei Fragen zum Code zuerst den Graphen, bevor du Dateien durchsuchst oder öffnest:
  `graphify explain "<Datei oder Funktion>"`, `graphify outline DATEI`, `graphify def NAME`, `graphify callers NAME`,
  `graphify query "<Stichwörter>"`, `graphify path "<A>" "<B>"`.
  Nimm Datei- und Funktionsnamen als Stichwörter. Ganze Sätze treffen schlecht, weil der Graph keine KI-Beschreibungen hat.
  Den Ablauf der Videoproduktion erklären `README.md` und `raas-video/werkstatt/PRODUKTION.md`, nicht der Graph.
  Öffne danach nur die Stellen, auf die der Graph zeigt. Gib diese Regel auch an Unteragenten weiter.
- Lies `graphify-out/GRAPH_REPORT.md` nur, wenn du einen Gesamtüberblick brauchst.
- Nach Änderungen am Code: `graphify update .` ausführen (lokal, ohne KI, kostenlos) und `graphify-out/graph.json` + `graphify-out/GRAPH_REPORT.md` mitcommitten.
- Starte keine KI-Extraktion mit API-Schlüssel (`graphify extract` ohne `--code-only`), außer der Nutzer will das ausdrücklich.
- Fehlt der Befehl `graphify`: In Cloud-Sitzungen installiert ihn `.claude/hooks/session-start.sh` automatisch, sonst `uv tool install graphifyy==0.9.131`.

Was wo liegt, steht in der `README.md`.

## Account „Eigentlich“

Der Account heißt Eigentlich und der Benutzername ist @eigentlich.gedacht.
Für Videos dieses Accounts vor Themenwahl und Skript immer `ACCOUNT.md` und `FORMAT_EIGENTLICH.md` lesen und die Hook Prüfung sowie die Satzprüfung vollständig durchführen.
Für „Datenblatt Körper“ gelten weiter die bisherigen Regeln.
