# Videos automatisch veröffentlichen (Buffer → Instagram Reels und TikTok)

Stand 24.12.2026. **Noch nie mit einem echten Buffer-Konto getestet.** Geprüft ist nur der Ablauf gegen
einen nachgebauten Server (`test_pipeline.py`).

## Ablauf

`eingang/` → Video prüfen (bei Bedarf umwandeln) → Bildunterschrift und Hashtags → Datei zu Buffer laden
→ je ein Beitrag für Instagram (Reel) und TikTok → Status prüfen → Probleme melden.

## Kosten und Grenzen (Buffer Free)

| Was | Grenze |
|---|---|
| Kanäle | 3 |
| Geplante Beiträge | 10 je Kanal gleichzeitig, nach dem Senden wieder frei |
| API-Anfragen | 150 je 15 Min., 600 je 24 Std., 1.000 je Kanal und 30 Tage (höchstens 3.000) |
| Uploads | 30 je Minute, 300 je Stunde |
| Kosten | 0 €, kein Testabo nötig |

Quellen: <https://buffer.com/pricing>, <https://developers.buffer.com/guides/api-limits.html>.
Laut Preisseite postet Buffer automatisch nur auf Instagram **Business/Creator** und TikTok **Business**.
Es wird nichts installiert: nur Python 3.10+ und `ffmpeg`.

## Einrichten

1. Auf <https://buffer.com> ein kostenloses Konto anlegen und Instagram und TikTok verbinden.
2. Unter <https://publish.buffer.com/settings/api> einen API-Schlüssel erzeugen (mit den Rechten für
   Uploads, `assets:read` und `assets:write`) und als Umgebungsvariable speichern. Nie in eine Datei im Projekt.
   - Windows: `setx BUFFER_API_KEY "dein-schlüssel"`, danach ein neues Fenster öffnen.
   - macOS/Linux: `export BUFFER_API_KEY="dein-schlüssel"` in `~/.zshrc` bzw. `~/.profile`.
3. Verbindung testen: `python pipeline.py pruefen`

## Benutzen

```
python pipeline.py probe                      # zeigt, was passieren würde
python pipeline.py entwurf eingang/69-x.mp4   # erster Test: Entwurf, nichts geht online
# Entwurf in Buffer ansehen und dort löschen
python pipeline.py freigeben                  # deine Freigabe
python pipeline.py lauf                       # plant ein, bis 10 je Kanal warten
python pipeline.py status                     # prüft, was online ist
```

**Bildunterschrift:** 1. `name.txt` neben `name.mp4`, sonst 2. der geschriebene Text zur Nummer am
Dateianfang (`IDEEN_GESCHICHTEN_4/5/6.md`), sonst 3. eine einfache Vorlage aus dem Titel.

**Einstellungen** (`einstellungen.json`), `modus`:
- `warteschlange`: Buffer postet zu den Zeiten, die du beim Kanal eingestellt hast (empfohlen).
  Stell dort höchstens drei Zeiten am Tag ein, zum Beispiel 7:30, 12:30 und 19:30.
- `sofort`: jeder Beitrag geht direkt raus.
- `abstand`: alle `abstand_minuten` einer (480 = drei am Tag).

**Reihenfolge:** zuerst die Serie „Sätze, die du nie gesagt hast“ nach Teilnummer, danach die übrigen Videos nach Nummer.

## Dauerhaft laufen lassen

Buffer veröffentlicht selbst, auch wenn dein Rechner aus ist. Der Rechner muss nur ab und zu laufen, um
die Warteschlange nachzufüllen, zum Beispiel dreimal am Tag:

- macOS/Linux (`crontab -e`, Schlüssel dort als erste Zeile `BUFFER_API_KEY=...`):
  `17 8,13,19 * * * cd /pfad/zu/veroeffentlichen && python3 pipeline.py lauf`
- Windows: Aufgabenplanung → Einfache Aufgabe → Programm `python`, Argument `pipeline.py lauf`,
  „Starten in“ = dieser Ordner.

## Wenn etwas schiefgeht

- `PROBLEME.txt` und `pipeline.log` ansehen. Am Rechner erscheint zusätzlich ein Hinweis.
- `zustand.json` merkt sich, was schon geplant ist (gegen doppelte Beiträge). Nicht löschen.
- Steht dort `unklar`, erst in Buffer nachsehen. Ist der Beitrag nicht da, den Eintrag entfernen.
- Fehlgeschlagene Veröffentlichungen werden nicht von selbst wiederholt.
- `lauf.sperre` nach einem Absturz löschen.

## Mit Claude statt Skript (OAuth, ohne Schlüssel)

In claude.ai den Connector **Buffer** verbinden. Für Claude Code am eigenen Rechner ist der Server in
`../.mcp.json` eingetragen; dort `/mcp` eingeben und bei Buffer anmelden.

## Muse (Meta)

Muse ist **nicht** Teil der Pipeline. Laut Drittanbietern (keine offizielle Meta-Seite geprüft) kann man
eigene MCP-Server hinzufügen, fragt Muse vor jedem Veröffentlichen nach und hat keine eigene
TikTok-Verbindung. Ob es Videodateien weiterreichen oder unbeaufsichtigt nach Zeitplan laufen kann, ist
nicht belegt.

## Zu beachten

- Beiträge werden als KI-erzeugt gekennzeichnet (die Stimme ist eine KI-Stimme).
- In den Videos liegt Musik mit fremden Rechten. TikTok oder Instagram können den Ton stumm schalten.
