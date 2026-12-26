# Videoseite „Eigentlich Videos“

Alle Videos auf einer privaten Seite: https://claude.ai/artifact/MGG8GfQ9Sa43bhHMjFPbmk. Neue Videos kommen dort hinein, nicht mehr in Google Drive.
Die frühere erste Seite (https://claude.ai/artifact/Nu3UmyT1w5nbc9db5CXrKo) verweist nur noch dorthin.

| Datei | Zweck |
|---|---|
| `index.html` | die Seite |
| `videos.json` | alle Videos: `nr` (feste Nummer), `teil` (nur Serie), Titel, Dateiname, Bildunterschrift, Adresse, Vorschaubild |
| `eintrag.py` | trägt ein Video ein und schreibt das Vorschaubild `bilder/NNN.jpg` |

Je neuem Video: kleine Fassung rechnen (rund 5 MB), als Asset hochladen, `python3 eintrag.py <ordner> <nr> <teil oder 0> "Titel" unterschrift.txt <asset-id> video.mp4`, dann `videos.json` und das neue Bild auf die Seite laden. `<ordner>` ist eine Kopie außerhalb des Repositorys; nur `videos.json` kommt hierher zurück.

**Platz:** Eine Seite fasst höchstens 1 GB Videos. Vor dem Hochladen die Belegung ansehen (`list_assets`).

**Reihenfolge:** erst die Serie nach Teil, dann die Einzelvideos nach Nummer. Angezeigt wird bei der Serie die Teilnummer, nicht `nr`.

**Hochgeladen markieren:** gespeichert im Speicher der Seite (`db`, Sammlung `online`, ein Eintrag `v<nr>` je Video), gilt auf allen Geräten. Nicht überschreiben, das sind Angaben des Nutzers.

**Mehrere laden:** „Alle herunterladen“ nimmt, was gerade angezeigt wird; „Auswählen“ nur die angetippten. ZIP-Pakete bleiben unter 180 MB und enthalten die Bildunterschriften als Textdatei.
