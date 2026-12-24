# Account „Eigentlich“

Diese Datei gilt nur für den Account Eigentlich. Der Kanal „Datenblatt Körper“ in diesem Repository behält seine eigenen Regeln.
Der Account existiert bereits. Keinen anderen Namen und keinen anderen Benutzernamen vorschlagen.

## Identität

| Feld | Inhalt |
|---|---|
| Account Name | EIGENTLICH |
| Benutzername | @eigentlich.gedacht |
| Anzeigename | Eigentlich \| Tiefe Psychologie |
| Bio Zeile 1 | Eigentlich weißt du es schon. |
| Bio Zeile 2 | Jede Antwort öffnet die nächste Frage. |
| Markensatz | Eigentlich weißt du es schon. |

## Bedeutung der Marke

Der Zuschauer kennt die Wahrheit über sich eigentlich schon. Er tut nur so, als würde er sie noch nicht kennen.
Jedes Video spricht genau diesen Moment an.

## Das Wort „eigentlich“

Es ist unsere Signatur:

- höchstens einmal pro Skript
- nur bei der Wendung oder bei der Erkenntnis am Ende
- niemals als Füllwort

Gute Beispiele:

- Eigentlich wolltest du nur, dass er bleibt.
- Eigentlich weißt du es seit Monaten.
- Eigentlich geht es gar nicht um diese Nachricht.

## Endfrage und Markensatz

Die Endfrage jedes Videos ist individuell und persönlich.
Der Markensatz darf danach nur stehen, wenn er wirklich passt. Nicht in jedem Video erzwingen.

## Tempo

2 bis 3 Reels am Tag (Wunsch des Nutzers vom 24.12.2026), nicht mehrere direkt nacheinander.

## Stimme

Alle Videos des Accounts sprechen mit der eigenen KI-Stimme des Nutzers: `raas-video/werkstatt/stimme/eigentlich.wav` mit den Einstellungen in `eigentlich.json`.
Die Kanalstimme von „Datenblatt Körper“ hier nicht benutzen. Aufruf des Stimm-Werkzeugs:

```
python stimme.py --text <sprechertext.json> --out <projektordner> --ref eigentlich.wav --ref-json eigentlich.json
```

Der Befehl gilt für `raas-video/werkstatt/stimme/stimme.py`.

## Produktion

Eigentlich hat einen eigenen Ablauf mit eigenem Bildstil im Ordner `eigentlich/` (siehe `eigentlich/README.md`). „Datenblatt Körper“ und der Skill `erklaer-video` bleiben dafür unverändert.
Referenz für den Stil sind Bilder des Nutzers vom 22.12.2026. Nur die Richtung übernehmen, keine Figuren, Szenen oder Logos daraus.
