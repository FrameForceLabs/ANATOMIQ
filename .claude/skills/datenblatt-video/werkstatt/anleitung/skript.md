# Schritt 2: Sprechertext → `sprechertext.json`

Grundlage ist allein `dossier.json`. Ein Wunsch des Nutzers zählt für Blickwinkel, Ton und Schwerpunkt, hebt die Regeln unten aber nicht auf.

## So klingt der Kanal
Vorbild ist die Folge über Nierenwerte:
- „Kreatinin zu hoch. Sind deine Nieren *kaputt*?“
- „Bei Kraftsportlern *lügt* dieser Wert oft. Und manchmal *versteckt* er echte Schäden.“
- „Das Problem: *Mehr* Muskeln, *mehr* Kreatinin. Die Formel glaubt dann, deine Nieren filtern *schlechter*.“
- „Eine Fallserie: zehn Kraftsportler mit Nierenschaden nach jahrelangem Konsum.“
- „Merke: Bei viel Muskeln sagen *Cystatin C* und *Eiweiß im Urin* mehr als Kreatinin.“

**Aufbau**
- **Szene 0, Hook:** 2 Zeilen, zusammen etwa 5 Sekunden. Erst eine Frage oder Beobachtung aus dem Alltag, dann die Wendung. Nichts versprechen, was das Dossier nicht hält.
- **3 bis 5 Szenen Inhalt** mit je 2 bis 5 Zeilen: Mechanismus (`ablauf`), Belege (`befunde`, `zahlen`), Mythos gegen Fakt (`mythen`), wo das Wissen endet. Jede Szene hat einen eigenen Gedanken, der sich als ein Bild zeigen lässt.
- **Letzte Szene:** eine Zeile „Merke: …“ nach der `kernbotschaft` mit `"hold": 1.6`, danach eine Frage an die Zuschauer. Die Frage jedes Mal anders bauen, nicht immer „Hättest du gedacht …“ oder „Schreib es in die Kommentare“.
- **Der Merke-Satz** sagt nie mehr als die Zeilen davor: kein „nur“, „immer“, „nie“, „oft“, „sicher“ ohne genauen Beleg, keine Ursache bei bloßem Zusammenhang, keine versteckte Verhaltensregel („gelegentlich ist das okay“), nichts, was vorher als unklar galt.

**Sprache**
- Du-Form, kurze Sätze (höchstens etwa 16 Wörter), Alltagswörter. Fachwörter beim ersten Mal in einem Halbsatz erklären.
- 190 bis 245 Wörter insgesamt (65 bis 80 Sekunden).
- Zahlen bis zwölf in Worten, größere als Ziffern; „Prozent“ ausschreiben; „bis“ statt Bindestrich.
- 1 bis 2 betonte Wörter pro Zeile in *Sternchen*, nur wo ein Sprecher wirklich betont.
- Studienart in einfachen Worten: „Eine Fallserie“, „In einer großen Beobachtungsstudie“, „Bei Mäusen“, „In Zellversuchen“. Bei Beobachtungsdaten dazusagen, dass es ein Zusammenhang ist und kein Beweis.
- Unsicheres ehrlich: „vermutlich“, „noch unklar“ genau dort, wo das Dossier `teilweise` oder `unklar` sagt.
- Keine Emojis, Hashtags oder Regieanweisungen im gesprochenen Text.

## Datei `<Projektordner>/sprechertext.json`
```json
{
 "videotitel": "höchstens 60 Zeichen",
 "zeilen": [{"id": "h1", "scene": 0, "text": "ein Gedanke, höchstens 170 Zeichen, *betont*", "q": [1, 3]}],
 "szenen": [{"scene": 0, "kapitel": "höchstens 24 Zeichen", "bild": "Bildidee, höchstens 220 Zeichen", "einblendung": "große Schrift oder Zahl, höchstens 40 Zeichen, oder leer"}],
 "beschreibung": "Text unter dem Video, höchstens 700 Zeichen, letzter Satz fest: Nur Aufklärung: keine Anleitung, keine Dosierungen, kein Arztersatz.",
 "tags": ["4 bis 7", "klein", "ohne raute"],
 "aussprache": [{"wort": "Cystatin C", "hinweis": "zys-ta-TIEN ZEH"}],
 "vorsicht": ["1 bis 4 Punkte: was das Video nicht behaupten darf, aus grenzen"]
}
```
- 16 bis 24 Zeilen, 5 bis 7 Szenen. IDs: Szene 0 `h1`, `h2` …, Szene 1 `a1` …, Szene 2 `b1` …, dann `c`, `d`, `e`, `f`.
- `q` = Nummern der Dossier-Quellen, die die Zeile belegen; leer nur bei Übergängen, Hilfe-Hinweis und Schlussfrage.
- `aussprache` (0 bis 8): nur Wörter, bei denen eine Computerstimme stolpert, in einfachen Silben, Betonung groß, keine Lautschrift.
- Hook, Quellenliste, Wortzahl und Dauer rechnet die Prüfung selbst aus.
- Anführungszeichen im Text immer als „…“ schreiben, dann bleibt das JSON gültig.

## Regeln (zwingend)
- **Nur das Dossier:** Aussagen aus `befunde` (belegt; `teilweise` nur vorsichtig), `zahlen`, `ablauf`, `mythen`, `check`. Bei „korrigiert“ oder „präzisiert“ gilt die neue Fassung. `widerlegt` und `nicht_belegt` nur als Mythos. Keine eigenen Zahlen oder Fakten.
- **Erklären statt anleiten:** keine Dosierungen, keine Kur- oder Zykluspläne, keine Bezugsquellen, keine Tipps gegen Tests oder ärztliche Kontrolle. Mengen aus Studien nur in Worten.
- **Namen:** nur Wirkstoffnamen, keine Marken. Grenzwerte nur als Orientierung mit Herkunft („laut Leitlinie“).
- **Keine persönlichen Ratschläge:** statt „nimm …“ oder „lass … weg“ heißt es „lass deine Werte ärztlich einordnen“.
- **Suizidgedanken, Selbstverletzung, Essstörungen im Thema:** sachlich und ruhig, keine Methoden, keine Einzelschicksale, nichts Reißerisches im Hook, „Suizid“ statt „Selbstmord“. Vor der Schlussfrage die Zeile „Geht es dir nicht gut? Hilfe gibt es rund um die Uhr. Die Nummern stehen in der Beschreibung.“ (leeres `q`). In die Beschreibung vor den letzten Satz: „Hilfe rund um die Uhr, kostenlos und anonym: in Deutschland die TelefonSeelsorge unter 0800 111 0 111, in Österreich die Telefonseelsorge unter 142, in der Schweiz die Dargebotene Hand unter 143.“

## Vor dem Prüfen einmal als Ganzes lesen
Stimmt jede Zahl genau mit dem Dossier überein? Ist jede Aussage durch `q` gedeckt? Klingt jeder Satz gesprochen, stimmen Einzahl und Mehrzahl („Anabolika“ ist Mehrzahl)? Wechselt der Gedanke von Szene zu Szene?

Danach: `video.py <nr> text`.

## Sprache: Englisch
Alle neuen Folgen sind englisch. Meldet `start` „SPRACHE: Englisch“ (der Normalfall), schreibst du Zeilen, `kapitel`, `einblendung`, `videotitel`, `beschreibung` und `tags` auf Englisch (US, gesprochen, einfache Wörter). `bild` und `vorsicht` bleiben deutsch. Alle Regeln gelten gleich, mit drei Unterschieden: die Merke-Zeile beginnt mit „Remember: “, Zahlen haben einen Dezimalpunkt, und die Beschreibung endet mit „For education only: no instructions, no dosing, not medical advice.“

## Song des Nutzers
Bewährt bei neun Folgen in Reihe (148 bpm, `einsatz` 4, `ruhe` 36): Hook h1 + h2 mit 18 bis 20 Wörtern, dann `a1` bis zum Ende der C-Szene rund 150 bis 165 Wörter, `"anker": {"a1": 4, "d1": 36}`. Szene D ist „Was offen bleibt“, danach „Remember“ und die Schlussfrage. Ein vollständiges Muster steht in `beispiel/sprechertext.json`.
Druckt `start` eine Zeile „MUSIK“, legt der Nutzer das Video später selbst über einen Song. Das Video entsteht dann ohne Hintergrundmusik, Stimme und Schnitte liegen aber auf dem Takt. Du übernimmst das Feld `musik` und ergänzt `anker`: welche Zeile auf welchem Takt beginnt.
- `einsatz` = Takt, auf dem der Song laut wird: dort beginnt Szene 1 (`"a1"`). Der Hook muss davor passen.
- `ruhe` = Takt, auf dem der Song wieder leise wird: dort beginnt die Szene mit der wichtigsten offenen Frage oder „Remember“. Davor muss so viel Text stehen, dass er die Takte füllt.
- Rechne mit 3,4 englischen Wörtern je Sekunde und 240 / bpm Sekunden je Takt. Beispiel 148 bpm: 4 Takte Hook ≈ 19 Wörter, 32 Takte ≈ 165 Wörter.
Meldet `text` oder `stimme` „TAKT zu lang“ oder „zu kurz“, kürzt oder ergänzt du dort.
