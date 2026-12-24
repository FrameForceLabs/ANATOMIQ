# Skripte ab Folge 101

`python3 bau_folge.py skripte/101.txt` prüft den Text und baut daraus Sprechertext, Schnitt und Szenen (`web/buehne.js`).

- `# Nummer | Titel | Dateiname | Song | Säule`, danach Themenprüfung `S W F V A E Q`, zehn Hooks (`Punkte Form Text`), `Z Zähler|Unterzeile|Größe` (`%` = Wert, `~e` = Endung nur in der Mehrzahl)
- Sprecherzeile: `b1 Text ~Pause >> Frage, die offen bleibt`
- darunter je Bild `=` (oder `=3` ab Wort 3): `Raum | Personen | Gegenstände // vorn | Blasen | Optionen`
- Zeiten: `@3` ab Wort 3 der Zeile, `!3` bis Wort 3, `@e` am Zeilenende, `@b2.3` in anderer Zeile, `>600@3` geht nach x 600
- Optionen: `z` Zähler zeigen, `z=50@2` Wert ändern, `begriff=WORT@3`, `nah=x,y,zoom`, `weit=x,y,zoom`, `klang@3:.5`, `raum=…`
- `chat Name,Unterzeile | >meine Nachricht @2; seine Nachricht @5`, `bett nacht | lea zu`
- Serie (`FORMAT_EIGENTLICH.md`, Abschnitt 7): `T` Teilnummer, `U` ungesagter Satz auf der Titelkarte, `O` Wahl `A | B`, `P` Kommentar zum Anpinnen. Den Einstiegssatz (`h0`) setzt das Programm selbst.
- `zurueckgestellt/` = Ideen, die nicht produziert werden; das Programm liest sie nicht
- `C` = Bildunterschrift mit fünf Hashtags
