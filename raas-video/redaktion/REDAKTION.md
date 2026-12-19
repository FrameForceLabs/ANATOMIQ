# Redaktion „Datenblatt Körper“

Live-Seite: https://claude.ai/artifact/7vvw5eHg4pp4tLHy9Djyzr
(slug `381e7d22-1678-4d1e-9ae5-9ec7cf03dc4b`, Titel „Redaktion Datenblatt Körper“)

Die Seite zeigt oben die Pipeline mit den Agenten als animierte Figuren, darunter das Protokoll und das Themen-Board. Alles kommt live aus der Datenbank der Seite. Neue Vorschläge und Dossiers erscheinen sofort, ohne dass jemand die Seite neu erstellen muss.

## Ablauf

1. **Scout** (geplante Aufgabe, jede Nacht 02:36 Uhr Berliner Zeit) sucht neue Studien, Leitlinien, Zulassungen und häufige Fragen und legt 10 Themen mit Quellen in der Spalte „Neu“ ab.
2. **Du** gibst Themen frei, verbirgst sie oder ergänzt eine Notiz. Der Scout liest beim nächsten Lauf alles mit:
   - Freigegebene und produzierte Themen zeigen ihm, was gefällt.
   - Verborgene Themen schlägt er nicht noch einmal vor, auch nichts sehr Ähnliches.
   - Notizen nimmt er als Hinweis.
3. **Fakten** recherchiert die freigegebenen Themen, höchstens 5 pro Lauf. Er startet kurz nach jeder Freigabe (siehe „Sofortstart“) und zusätzlich jede Nacht um 03:47 Uhr für alles, was noch offen ist:
   - Er prüft jede Aussage des Vorschlags (bestätigt, präzisiert, korrigiert, nicht belegt).
   - Er sucht die Originalstudien und liest Abstract oder Volltext, wo es geht.
   - Er legt pro Thema ein Dossier an: Befunde, Zahlen, Mechanismus, Mythen, Grenzen, Bildideen und Quellen.
4. **Auf der Karte** siehst du den Stand der Recherche: wartet, läuft gerade, fertig mit Urteil oder Fehler.
   - Der Knopf „Dossier“ öffnet die Ergebnisse.
   - „Neu recherchieren“ im Dossier stellt das Thema an den Anfang der Warteschlange. Mit Sofortstart legt Fakten gleich los, sonst in der Nacht.
   - Änderst du die Notiz eines schon recherchierten Themas, recherchiert Fakten es im nächsten Lauf neu und beachtet die Notiz.
5. **Skript** schreibt direkt danach aus jedem neuen Dossier einen sprechfertigen Videotext (siehe „Skript“):
   - 65 bis 80 Sekunden, 5 bis 7 Szenen, eine Merke-Zeile;
   - dazu Bildideen, Einblendungen, Aussprache-Hinweise, Videotitel, Beschreibung, Hashtags und die Quellen.
6. **Auf der Karte** zeigt eine orange Zeile den Stand des Textes. Der Knopf „Text“ öffnet ihn.
7. **Produktion** macht daraus das Video (siehe „Produktion und Prüfer“): **Stimme** vertont, **Animation** zeichnet die Tafeln, **Mix** macht Ton und Schnitt, der **Prüfer** kontrolliert das fertige Video und schickt es höchstens einmal zur Nacharbeit zurück.
8. **Auf der Karte** zeigt eine lila Zeile den Stand des Videos, mit dem Urteil des Prüfers. Der Knopf öffnet Video, Prüfbericht und Kontaktbögen. „Abnehmen“ setzt das Thema auf „Produziert“. Erst dann darf es in den öffentlichen Kanal. Das macht bisher Claude auf deinen Wunsch; ein eigener Agent Kanal ist noch in Planung.

Neue Scout-Themen stehen zuerst auf „Neu“. Fakten recherchiert nur freigegebene Themen: kurz nach der Freigabe über den Sofortstart, sonst in der Nacht danach. Skript schreibt nur Texte zu freigegebenen Themen mit fertigem Dossier.

## Sofortstart

Die Seite startet die geplante Aufgabe von Fakten selbst, sobald es etwas zu tun gibt. Dafür nutzt sie deinen Connector „Claude Code Remote“, und zwar nur dessen Werkzeug `fire_trigger`.

- **Auslöser:** eine Freigabe, ein eigenes Thema, eine geänderte Notiz eines freigegebenen Themas oder „Neu recherchieren“. Auch beim Öffnen der Seite startet ein Countdown, wenn noch Freigaben warten.
- **Countdown:** Unten erscheint eine Leiste mit 30 Sekunden Countdown und den Knöpfen „Jetzt starten“ und „Später“. Jede weitere Freigabe startet den Countdown neu. So landen mehrere Freigaben im selben Lauf.
- **Später:** Die Freigaben bleiben in der Warteschlange. Beim Öffnen der Seite startet dann 6 Stunden lang kein Countdown von selbst, die nächste Freigabe startet aber wieder einen. Spätestens nachts um 03:47 Uhr recherchiert Fakten sie.
- **Weiter:** Bleiben nach einem Lauf Themen übrig, startet die Seite gleich den nächsten Countdown, solange sie offen ist. Das passiert pro Besuch höchstens 6 Mal hintereinander.
- **Während eines Laufs:** Neue Freigaben warten, bis der Lauf fertig ist. Danach startet direkt der nächste Countdown.
- **Seite geschlossen:** Den Start löst die offene Seite aus. Schließt du sie während des Countdowns, startet nichts, und die Nacht übernimmt.
- **Erster Start:** claude.ai fragt dich einmal, ob die Seite die Aufgabe starten darf. Ist der Countdown ohne deinen Klick abgelaufen, erscheint dafür der Knopf „Erlauben und starten“.
- **Schutz vor Doppelstarts:** Die Seite merkt sich jeden Start in `steuerung/fakten`. Bis Fakten losgelegt hat, startet sie ihn 4 Minuten lang nicht noch einmal, auch nicht von einem zweiten Gerät. Zusätzlich beendet sich ein Lauf sofort, wenn schon ein anderer arbeitet.
- **Fehler:** Ist der Connector nicht verbunden oder lehnt die Aufgabe den Start ab, zeigt die Leiste den Grund. Die Themen bleiben dann für die Nacht in der Warteschlange. Meldet sich Fakten 6 Minuten nach dem Start nicht, sagt die Leiste das auch.
- **Ohne Connector:** Fehlt „Claude Code Remote“ oder ist die Seite in einer Ansicht ohne Connectoren offen, gibt es keinen Countdown, und Fakten arbeitet wie vorher nur nachts. Die Detailansicht von Fakten zeigt, ob der Sofortstart bereit ist, und hat den Knopf „Jetzt recherchieren“.
- **Abschalten:** In `agenten/fakten` das Feld `ausloeser` entfernen, oder Claude darum bitten.
- **Kosten:** Jeder Start ist eine eigene Cloud-Sitzung. Der Testlauf mit 5 Themen kostete etwa 3,40 $ und dauerte etwa 10 Minuten.

## Skript

Skript macht aus einem fertigen Dossier den Sprechertext fürs Video. Er recherchiert nicht selbst, sondern nimmt nur, was im Dossier steht.

**Wann er schreibt:**
- **Direkt nach Fakten:** Hat Fakten mindestens ein Dossier fertig, startet er am Ende seines Laufs Skript als Unteragenten in derselben Sitzung (Werkzeug `Agent`). Fakten wartet, bis Skript fertig ist, und schickt dann eine Push-Meldung für beide.
- **Ersatzweg:** Klappt der Start als Unteragent nicht, schreibt Fakten eine Anfrage in `steuerung/skript`. Ist die Seite offen, startet sie dann die geplante Aufgabe von Skript selbst. Die Meldung dazu lautet „Fakten ist fertig. Skript schreibt jetzt die Texte.“
- **Nachts um 05:13 Uhr** holt die geplante Aufgabe nach, was liegen geblieben ist.
- **Von Hand:** „Neu schreiben“ in der Text-Ansicht oder „Jetzt schreiben“ auf der Karte und in der Detailansicht von Skript.

**Warteschlange:** Ein Thema braucht einen Text, wenn es freigegeben ist und ein fertiges Dossier hat, und wenn außerdem eins davon zutrifft:
- du hast „Neu schreiben“ angetippt;
- es hat noch keinen Text, oder der letzte Versuch ist abgebrochen oder gescheitert;
- Fakten hat das Thema nach dem Text neu recherchiert.

Höchstens 10 Texte pro Lauf. Zuerst kommen deine Wünsche, dann nach Score.

**Auf der Seite:**
- **Karte:** Die orange Zeile „SKRIPT“ zeigt, wo der Text steht: „kommt direkt nach Fakten“, „schreibt gerade“, „Text fertig“ mit Länge und Hook, oder den Fehler. Ist der Text fertig, gibt es den Knopf „Text“.
- **Text-Ansicht:**
  - Szenen mit Kapitel, „Auf dem Bild“ und Bildidee;
  - die Zeilen mit Betonung (unterstrichen) und Quellennummern, die Merke-Zeile als goldener Kasten;
  - darunter „Vorsicht beim Texten“, Aussprache, Beschreibung mit Hashtags und die Quellen.
- **Kopieren:**
  - „Text kopieren“ liefert den reinen Sprechertext;
  - „script.json kopieren“ liefert eine Zeile pro Satz im Format der Vertonung (`{id, scene, hold?, text}`);
  - „Beschreibung kopieren“ liefert die Beschreibung mit Hashtags.
- **Neu schreiben:** Optional schreibst du hinein, was anders werden soll, zum Beispiel „kürzer“ oder „anderer Hook“. Skript schreibt den Text dann neu und sagt oben in der Ansicht, was sich geändert hat.
- **Erlaubnis:** Fragt claude.ai, ob die Seite die Aufgabe von Skript starten darf, erlaube es und tippe noch einmal auf den Knopf.
- **Schutz vor Doppelstarts:** wie bei Fakten über `steuerung/skript`. Zusätzlich beendet sich ein Lauf sofort, wenn seit weniger als 30 Minuten schon einer arbeitet.

**Was Skript prüft:**
- Länge: 190 bis 245 Wörter, gerechnet mit 3,05 Wörtern pro Sekunde. Das ist das gemessene Tempo der Vertonung.
- Jede Zahl muss genau so im Dossier stehen, und jede Zeile verweist auf ihre Quellen.
- Keine Dosierungen, keine Zyklen, keine Bezugsquellen und keine Markennamen.
- Tier-, Zell- und Beobachtungsdaten werden als solche benannt.
- Der Merke-Satz darf nichts sicherer sagen als das Dossier.
- Bei Themen mit Suizidgedanken, Selbstverletzung oder Essstörungen erzählt Skript sachlich und nennt keine Methoden. Am Ende kommt ein Hinweis auf Hilfe, und die Beschreibung nennt die Telefonseelsorge für Deutschland, Österreich und die Schweiz.

## Produktion und Prüfer

Der Auftrag steht in der Werkstatt (`PRODUKTION.md`, https://claude.ai/artifact/Ak6QmX6ASxefZ5e7nbz7La) und wortgleich in der geplanten Aufgabe „Produktion: Stimme, Animation, Mix“ (`trig_013cxHY73Q7Urgd2EvhWJMY8`).

- **Start:** direkt nach Skript in der Sitzung von Fakten (1 Video), über „Jetzt produzieren“ oder „Neu produzieren“ auf der Seite (bis zu 3 Videos pro Sitzung) und von selbst alle 4 Stunden (bis zu 3 Videos). Du musst also nur freigeben; die Produktion arbeitet die Warteschlange allein ab.
- **Parallel:** Jeder Knopfdruck startet eine weitere Sitzung, bis zu 4 gleichzeitig. Jede meldet ein Thema in `produktion/<id>` an (`stand: "laeuft"`, mit Version), bevor sie anfängt. Eine Anmeldung, die älter als 3 Stunden ist, gilt als abgebrochen; dann darf eine andere Sitzung das Thema übernehmen. Eine globale Sperre gibt es nicht mehr.
- **Schritte pro Video:** Stimme (10–14 Minuten) → Gerüst → Animation als Unteragent (60–90 Minuten) → Mix (3–6 Minuten) → Prüfer als Unteragent (10–20 Minuten) → Hochladen.
- **Prüfer:** `pruefer/pruefen.py` misst Bildgröße, Länge, Lautheit (−14 LUFS), Spitzenpegel, Stille, die Verständlichkeit jeder Zeile im fertigen Mix (Spracherkennung), schwarze, leere und stehende Bilder, Wort-Zeiten der Untertitel, die Kanalstimme, Dosierungen, Kaufhinweise und Zahlen, die nicht im Dossier stehen. Danach sieht der Unteragent die Kontaktbögen gegen Text und Dossier an (`pruefer/PRUEFER.md`).
- **Nacharbeit:** Findet der Prüfer Fehler, geht das Video einmal zurück an Animation, Mix oder Stimme. Fehler im Sprechertext selbst ändert die Produktion nicht; sie stehen im Hinweis. Danach wird das Video in jedem Fall hochgeladen, mit dem Urteil.
- **Privat:** Videos liegen nur als Assets auf dieser Seite. Ins öffentliche Kanal-Artefakt kommt nichts ohne deine Abnahme.

## Geplante Aufgaben

### Themen-Scout Nachtschicht

- id `trig_01GQzBAaF9eySMsvznUgtsir`
- Zeitplan: `CRON_TZ=Europe/Berlin 36 2 * * *`, also jede Nacht um 02:36 Uhr
- Jeder Lauf startet eine neue Cloud-Sitzung mit dem Auftrag aus `scout-prompt.md`.
- Ansehen, pausieren oder ändern: https://claude.ai/code/routines/trig_01GQzBAaF9eySMsvznUgtsir
- Ein Lauf dauert etwa 2 bis 3 Minuten.

### Fakten-Check Nachtschicht

- id `trig_01XmfsEuxM5JFWgKBeqh8yS7`
- Zeitplan: `CRON_TZ=Europe/Berlin 47 3 * * *`, also jede Nacht gegen 03:47 Uhr. Der Server verschiebt den Start um bis zu eine Minute.
- Tagsüber startet die Seite dieselbe Aufgabe über den Sofortstart. Der Name „Nachtschicht“ ist geblieben.
- Jeder Lauf startet eine neue Cloud-Sitzung mit dem Auftrag aus `fakten-prompt.md`.
- An diesen Auftrag ist der ganze Auftrag von Skript angehängt, zwischen `=== AUFTRAG SKRIPT: ANFANG ===` und `=== AUFTRAG SKRIPT: ENDE ===`. Fakten gibt ihn unverändert an den Unteragenten weiter. **Ändert sich `skript-prompt.md`, müssen beide Aufgaben aktualisiert werden**, Fakten und Skript.
- Ansehen, pausieren oder ändern: https://claude.ai/code/routines/trig_01XmfsEuxM5JFWgKBeqh8yS7
- Höchstens 5 Themen pro Lauf, in dieser Reihenfolge:
  - zuerst Themen mit „Neu recherchieren“;
  - dann nach Score, wobei deine eigenen Themen wie Score 10 zählen;
  - bei gleichem Score die ältere Freigabe.
- Ist nichts zu tun, setzt Fakten nur `zustand: "bereit"` und die Sprechblase „Alles recherchiert, nichts offen!“, ohne Protokolleintrag und ohne Push-Meldung.
- Arbeitet schon ein anderer Lauf (`zustand: "sucht"` und `gestartet` jünger als 40 Minuten), beendet sich der neue Lauf sofort, ohne etwas zu schreiben.

### Skript Sprechertexte

- id `trig_013uGvvsnFuTaJs1yfqyvK7M`
- Zeitplan: `CRON_TZ=Europe/Berlin 13 5 * * *`, also jede Nacht um 05:13 Uhr, als Sicherheitsnetz nach Fakten.
- Tagsüber startet die Seite dieselbe Aufgabe über „Neu schreiben“, „Jetzt schreiben“ oder den Ersatzweg.
- Jeder Lauf startet eine neue Cloud-Sitzung mit dem Auftrag aus `skript-prompt.md`.
- Ansehen, pausieren oder ändern: https://claude.ai/code/routines/trig_013uGvvsnFuTaJs1yfqyvK7M
- Ist nichts zu tun, setzt Skript nur `zustand: "bereit"` und „Alle Dossiers haben ihren Text!“, ohne Protokolleintrag und ohne Push-Meldung.

### Produktion: Stimme, Animation, Mix

- id `trig_013cxHY73Q7Urgd2EvhWJMY8`
- Zeitplan: alle 4 Stunden (`0 */4 * * *`, beim Einrichten auf die Startminute verschoben). Ist die Warteschlange leer, beendet sich der Lauf nach ein paar Schritten. Der Auftrag in der Aufgabe (`produktion-auftrag.md`) nennt noch „nachts um 05:43 Uhr“; die Werkstatt-Fassung ist aktuell. Am Ablauf ändert das nichts, beim nächsten Neusetzen der Aufgabe wird es angeglichen.
- Tagsüber startet die Seite dieselbe Aufgabe über „Jetzt produzieren“, „Neu produzieren“ und „Jetzt neu versuchen“.
- Auftrag: `produktion-auftrag.md` in diesem Ordner. Das ist `PRODUKTION.md` der Werkstatt mit einem kurzen Vorspann. **Ändert sich `PRODUKTION.md`, muss diese Aufgabe neu gesetzt werden** (Bauskript `werkzeuge/auftraege/bauen.py` im Repository). Fakten lädt die Datei dagegen jedes Mal frisch aus der Werkstatt.
- Fakten produziert nach Skript selbst ein Video, mit demselben Auftrag, den er aus der Werkstatt lädt (`fakten-prompt.md`, Abschnitt 6, Schritt 4).

### Für alle

- Du kannst auch Claude in einer Sitzung bitten, eine Aufgabe zu pausieren oder zu ändern.
- Die Sitzungen der Aufgaben haben keine Connectoren. Sie schreiben über das eingebaute Werkzeug `ArtifactData`, das mit dem Link der Seite arbeitet. Darauf sind die Aufträge ausgelegt.
- Nach jedem Lauf schickt die Sitzung eine kurze Push-Meldung mit dem Ergebnis. Läuft Skript als Unteragent von Fakten, kommt nur eine Meldung für beide.
- Netzwerk: Die Cloud-Umgebung „Default“ hat seit dem 18.12.2026 freien Netzzugang. Fakten liest damit alle öffentlichen Seiten: PubMed und PMC, Fachverlage, Leitlinien und Behörden wie FDA, EMA und BfArM. Was er wirklich gelesen hat, steht im Feld `gelesen` der Quelle.
- Bezahlschranken bleiben zu. Dort arbeitet Fakten mit dem Abstract oder den Suchergebnissen.
- **Nutzungslimit:** Die Läufe zählen zum Nutzungslimit deines Kontos. Am 18.12.2026 brach ein Skript-Lauf um 07:58 Uhr UTC ab, weil das 5-Stunden-Limit erreicht war. Die Nachtläufe kommen deiner eigenen Arbeit nicht in die Quere. Sofortstarts am Tag teilen sich das Limit mit dir.
- **Technik der Sitzungen:**
  - Das Werkzeug für Unteragenten heißt `Agent`.
  - Ein Unteragent kommt über ToolSearch ebenfalls an `ArtifactData` und kann damit die Datenbank lesen und schreiben.
  - `fire_trigger` gibt es in den Sitzungen nicht. Deshalb läuft Skript als Unteragent und startet nicht als eigene Aufgabe.
  - Das hat ein Test vom 18.12.2026 gezeigt, mit der Aufgabe „Technik-Test: Werkzeuge im Lauf“ (`trig_01JhrroyoUwHhBNdqJyDiWdT`). Sie hat keinen Zeitplan und läuft nie von selbst. Du kannst sie löschen.

## Testlauf Scout vom 18.12.2026

- Lauf `20261218-0110`, um 01:10 Uhr von Hand gestartet: 18 Kandidaten, 10 Themen in allen 6 Kategorien, Protokoll-Eintrag angelegt, Scout auf „fertig“ gesetzt.
- Alle Pflichtfelder sind gefüllt, die Längen und Kategorien stimmen, und alle Quellen sind https-Links.
- Vor einer Produktion prüfen: Bei Thema 1 (Herz-Studie Oslo) und Thema 6 (T-REx-Studie) hat der Scout nur Pressemeldungen gesehen, nicht den Fachartikel. Bei Thema 4 verlinkt er für die FDA nur die Übersichtsseite.

## Testlauf Fakten vom 18.12.2026

- Lauf `20261218-0626`, um 06:26 Uhr von Hand gestartet und nach etwa 10 Minuten fertig. Von 18 freigegebenen Themen hat Fakten 5 bearbeitet, 13 warten noch. Kosten etwa 3,40 $.
- Dossiers:
  - SARMs und Leber: gemischt, 7 Quellen;
  - Gynäkomastie: solide, 6 Quellen;
  - Anabolika und Herz: gemischt, 5 Quellen, 1 Korrektur;
  - Testosteron-Erholung: gemischt, 7 Quellen;
  - Abnehmspritze und Krafttraining: gemischt, 5 Quellen.
- Wichtigste Korrektur: Die 16-Jahres-Daten zum Herz stehen in Open Heart 2025. Die Studie in EHJ-CVI 2026 ist eine eigene Nachuntersuchung über etwa 10 Jahre.
- Geprüft: Felder, Längen und Werte stimmen, und es stehen keine Dosierungen drin. Alle 10 Quellen, deren Seite auf PubMed oder PMC abrufbar war, haben den passenden echten Titel.
- Daraus folgten drei Änderungen am Auftrag:
  - Zeitstempel kommen immer frisch aus der Uhr;
  - die Zusammenfassung nutzt die richtige Einzahl;
  - Wirkstoffe heißen mit ihrem internationalen Namen, also Enobosarm statt Ostarin.

## Testlauf Skript und Kette vom 18.12.2026

- **Skript, Lauf `20261218-0843`** (08:43 Uhr, von Hand): 6 Sprechertexte. 4 Themen warteten, weil damals höchstens 6 pro Lauf erlaubt waren; heute sind es 10. Kosten 1,88 $.
- Bei der Prüfung sagte der Merke-Satz in 3 Texten mehr, als die Belege hergeben, einmal sogar als versteckter Einnahme-Rat. Ein Satz behandelte „Anabolika“ als Einzahl. Daraus sind die Regeln für den Merke-Satz und das Lesen „wie ein Sprecher“ in Schritt 4 entstanden.
- **Skript, Lauf `20261218-0854`:** Die 3 Texte kamen mit „Neu schreiben“ und einem Wunsch zurück und wurden neu geschrieben, dazu kam der CK-Text. Dann brach der Lauf am Nutzungslimit ab. Der Protokolleintrag wurde danach von Hand nachgetragen. Kosten 1,74 $.
- **Kette, von Hand gestartet um 11:01 Uhr:**
  - Fakten, Lauf `20261218-1101`, etwa 9 Minuten: 5 Dossiers (Eisbad, NAION, Alkohol, Finasterid, Ferritin), 1 Korrektur, 3 Themen warten noch.
  - Gleich danach startete Fakten Skript als Unteragenten. Skript, Lauf `20261218-1112`, etwa 7 Minuten: 8 Sprechertexte, die 5 neuen und die 3, die nach dem Abbruch noch fehlten (Lp(a), Muskelkater, Ashwagandha).
  - Zum Schluss kam eine Push-Meldung für beide. Kosten zusammen 7,33 $.
  - Technik: Der Aufruf des Unteragenten lief automatisch im Hintergrund. Fakten hat seinen Zug beendet und wurde geweckt, sobald Skript fertig war. Erst dann kam die Push-Meldung, so wie gewollt.
- **Geprüft:**
  - Die 5 Dossiers: Felder, Längen und Werte stimmen, keine Dosierungen.
  - Alle 28 Quellen aufgerufen: Jede erreichbare Seite hat den passenden Titel. Die übrigen liegen hinter Bot-Sperren (PMC, PubMed, JAMA), sind aber bekannte, echte Arbeiten. Keine Quelle ist erfunden.
  - Alle 15 Texte: 0 Fehler. Jede Zahl steht im Dossier, alle Quellenverweise passen, keine Markennamen. Grenzwerte stehen nur als Orientierung mit Herkunft im Text, zum Beispiel Lp(a) über 50 mg/dl laut Leitlinie.
- **Behoben:**
  - **Regel c) bei Skript:** Sie verglich die Recherche mit dem Feld `dossier` des Textes. Fakten speichert die Recherche aber immer ein paar Sekunden nach dem Dossier, also galten fast alle Texte als veraltet. Skript hat den Widerspruch im Lauf bemerkt und die 7 älteren Texte nicht neu geschrieben. Jetzt vergleicht die Regel mit `aktualisiert` des Textes, auf der Seite und in beiden Aufgaben. Mit den echten Daten nachgerechnet: 0 Texte gelten als veraltet, mit der alten Regel wären es 11 von 15.
  - **Finasterid-Text:** Das Thema sind Suizidgedanken, aber der gesprochene Hilfe-Hinweis fehlte, und die Beschreibung nannte nur die Nummer für Deutschland. Text und Beschreibung sind von Hand ergänzt. Dazu wurde ein Satz entschärft: „Null ist sie damit nicht“ sagte mehr, als Meldedaten zeigen können. In `skript-prompt.md` steht jetzt eine feste Regel für solche Themen (Abschnitt 6).
  - **Zeitstempel bei Fakten:** Einen hatte er geschätzt statt abgelesen. Jetzt steht im Auftrag, jeden Zeitstempel direkt vor dem Schreiben frisch zu holen.

### Praxistest nach der Korrektur (11:27 Uhr, Knopf auf der Seite)

- Gestartet über den Knopf auf der Seite, 8 Sekunden nachdem der korrigierte Auftrag gespeichert war. Er lief also schon mit der neuen Regel c).
- **Fakten**, Lauf `20261218-1127`, etwa 6 Minuten: 3 Dossiers.
  - Open Window: gemischt, 9 Quellen;
  - Kreatin fürs Gehirn: gemischt, 8 Quellen;
  - Winter-Blutdruck: solide, 6 Quellen.
- **Skript**, Lauf `20261218-1135`, etwa 3 Minuten: genau 3 Kandidaten, 3 Texte (78, 68 und 71 Sekunden). Keiner der 15 fertigen Texte wurde neu geschrieben, so wie gewollt.
- Skript hat 3 Dinge bewusst weggelassen: einen Demenz-Satz ohne Quelle, eine Blutdruck-Zahl, die nur aus einem Kongressbeitrag stammt, und eine Studienzahl, die im Artikel selbst nicht einheitlich ist.
- Eine Push-Meldung für beide kam am Ende. Kosten 4,53 $.
- **Geprüft:**
  - Alle 23 Quellen sind echt, mit passendem Titel (abgeglichen über Europe PMC und die Seiten selbst).
  - Dossiers und Texte: 0 Fehler. Beide Warteschlangen sind leer.
- **Korrigiert, Kreatin:** Die Meta-Analyse von 2024 zählt mehrere Gedächtnistests derselben Personen einzeln. Das bläht Fallzahl und Sicherheit auf.
  - Laut einem Kommentar in Frontiers in Nutrition (2026) zieht die EFSA deshalb keine Schlüsse aus ihr. In ihrer Stellungnahme von 2024 sieht die EFSA keinen belegten Effekt von Kreatin auf die Denkleistung.
  - Fakten hatte das Warnzeichen gesehen (16 Studien im Abstract, 24 Vergleiche im Ergebnisteil), aber nicht als Doppelzählung erkannt. So stand im Text „kleiner Gedächtnis-Effekt, mit mittlerer Sicherheit“.
  - Dossier und Text sind von Hand korrigiert, mit beiden neuen Quellen. Der Gedächtnis-Befund steht jetzt auf „unklar“, und der Merke-Satz heißt: „Ob es dem Gedächtnis hilft, ist offen.“ Im Dossier steht ein `nachtrag`, im Text `aenderung`.
- **Neue Regel für Fakten:** Stützt sich eine Kernaussage auf eine Meta-Analyse oder eine große Einzelstudie, sucht er gezielt nach veröffentlichter Kritik: Kommentare, Leserbriefe, Korrekturen, Bewertungen von Behörden. Findet er etwas, stuft er den Befund herunter.

## Datenbank

### `agenten/<id>`

Jeder Eintrag ist eine Station auf der Bühne. Die Reihenfolge ergibt sich aus `reihe`.

| Feld | Bedeutung |
|---|---|
| `name`, `rolle`, `beschreibung` | Texte für Figur und Detailansicht |
| `form` | Körperform: `rund`, `eule`, `tropfen`, `kapsel`, `wuerfel` oder `geist` |
| `accessoire` | `lampe`, `kopfhoerer`, `stempel`, `kolben`, `rolle`, `mikro`, `pinsel`, `lupe`, `handy` oder `keins` |
| `farbe` | Hex-Farbe, zum Beispiel `#2ec4b6` |
| `art` | `agent`, oder `mensch` für deine Freigabe-Station |
| `status` | `aktiv` oder `geplant`. Geplante Agenten schlafen und zeigen „GEPLANT“. |
| `zustand` | nur bei aktiven Agenten: `bereit`, `sucht`, `fertig` oder `fehler`. Steuert Animation und Statusschild. |
| `taetigkeit` | Wort auf dem Statusschild, solange der Agent arbeitet, zum Beispiel `PRÜFT` (angezeigt als „PRÜFT ...“). Ohne den Wert steht dort „SUCHT ...“. |
| `nachricht` | Sprechblase, höchstens etwa 46 Zeichen |
| `zeitplan`, `zuletzt` | Anzeige in der Detailansicht |
| `gestartet` | Beginn des aktuellen Laufs (ISO). Zusammen mit `zustand: "sucht"` erkennt ein neuer Lauf, ob schon einer arbeitet. |
| `trigger`, `ausloeser` | Bei Fakten: id der geplanten Aufgabe und `freigabe` für den Sofortstart. Ohne `ausloeser: "freigabe"` startet die Seite nichts. Bei Skript reicht `trigger`. |
| `reihe` | Position: 10, 20, 30 … |

### `themen/<id>`

| Feld | Bedeutung |
|---|---|
| `titel`, `hook` | Titel und erster Satz des Videos |
| `warum` | Warum das Thema gerade jetzt passt |
| `punkte` | 2 bis 4 Kernaussagen |
| `evidenz` | Art der Belege, zum Beispiel Meta-Analyse oder nur Tierdaten |
| `quellen` | Liste von `{t, u}`, nur https-Links |
| `kategorie` | `Körperfunktion`, `Medikament`, `Hormone & Anabolika`, `Blutwerte`, `Supplements`, `Training & Ernährung` oder `Eigenes Thema` |
| `score` | 1 bis 10, Potenzial |
| `status` | `neu`, `freigegeben`, `verborgen` oder `produziert` |
| `von` | `scout`, `du` (eigenes Thema) oder `folge` (schon produzierte Folge) |
| `erstellt`, `entschieden` | Zeitstempel (ISO): angelegt, zuletzt Status geändert |
| `aktualisiert` | Zeitstempel (ISO) der letzten Notiz-Änderung. Ist er neuer als die Recherche, recherchiert Fakten neu. |
| `notiz` | deine Ergänzung |
| `lauf` | Lauf-ID des Scouts |

Die IDs der Scout-Themen haben die Form `n<JJJJMMTT-HHMM>-<NN>`. Die bisherigen Folgen stehen als `p-raas`, `p-anabolika`, `p-mitochondrien`, `p-blutwerte`, `p-leber` und `p-niere` drin, damit der Scout sie nicht noch einmal vorschlägt.

### `recherchen/<Themen-ID>`

Ein kleiner Eintrag pro Thema für die Karte. Die Seite liest die ganze Sammlung live.

| Feld | Bedeutung |
|---|---|
| `thema`, `titel` | Themen-ID und Titel |
| `stand` | `laeuft`, `fertig`, `fehler`, oder `wunsch` (gesetzt vom Knopf „Neu recherchieren“) |
| `urteil` | Gesamtlage der Evidenz: `solide`, `gemischt` oder `duenn` |
| `fazit` | Kurzfazit für die Karte, höchstens 300 Zeichen |
| `nq`, `korrekturen` | Zahl der Quellen und der Aussagen, die korrigiert oder nicht belegt sind |
| `hinweis` | Grund bei `fehler` |
| `lauf`, `aktualisiert`, `gewuenscht` | Lauf-ID; Zeitstempel der Recherche; Zeitpunkt von „Neu recherchieren“ |

### `dossiers/<Themen-ID>`

Das ganze Dossier. Die Seite lädt es erst, wenn du auf „Dossier“ tippst.

| Feld | Bedeutung |
|---|---|
| `thema`, `titel`, `lauf`, `aktualisiert` | Zuordnung und Zeitstempel |
| `urteil`, `fazit`, `kernbotschaft` | Gesamturteil, Fazit (höchstens 400 Zeichen), Schlusssatz fürs Video (höchstens 140 Zeichen) |
| `check` | Die Aussagen des Vorschlags, je `{aussage, ergebnis, hinweis, q}`. `ergebnis` ist `bestaetigt`, `praezisiert`, `korrigiert` oder `nicht_belegt`. |
| `befunde` | 4 bis 8 Kernaussagen, je `{aussage, status, beleg, q}`. `status` ist `belegt`, `teilweise`, `unklar` oder `widerlegt`. |
| `zahlen` | 2 bis 6 Werte, je `{wert, bedeutung, q}` |
| `ablauf` | 3 bis 6 Schritte des Mechanismus, Vorlage für die Animation |
| `mythen` | 0 bis 3 Einträge, je `{mythos, fakt, q}` |
| `grenzen`, `bildideen`, `offen` | Listen: was man nicht behaupten darf, Grafik-Ideen, offene Fragen |
| `quellen` | 4 bis 12 Einträge, je `{n, t, u, art, gelesen, jahr}`. `gelesen` ist `volltext`, `abstract`, `suchergebnis` oder `presse`. |

`q` verweist jeweils auf die Nummern `n` der Quellen.

### `skripte/<Themen-ID>`

Ein kleiner Eintrag pro Thema für die Karte, wie `recherchen` für Fakten.

| Feld | Bedeutung |
|---|---|
| `thema`, `titel` | Themen-ID und Titel |
| `stand` | `laeuft`, `fertig`, `fehler`, oder `wunsch` (gesetzt von „Neu schreiben“) |
| `wunsch`, `gewuenscht` | dein Hinweis aus „Neu schreiben“ und der Zeitpunkt |
| `dossier` | `aktualisiert` des Dossiers, aus dem der Text stammt. Nur zur Anzeige. |
| `dauer`, `woerter` | geschätzte Länge in Sekunden und Wortzahl |
| `videotitel`, `hook` | für die Karte |
| `hinweis` | Grund bei `fehler` |
| `lauf`, `aktualisiert` | Lauf-ID und Zeitpunkt, zu dem der Text fertig war. Ist `aktualisiert` der Recherche neuer, schreibt Skript neu. Fakten speichert die Recherche immer ein paar Sekunden nach dem Dossier; deshalb zählt dieser Wert und nicht `dossier`. |

### `sprechertexte/<Themen-ID>`

Der ganze Text. Die Seite lädt ihn erst, wenn du auf „Text“ tippst.

| Feld | Bedeutung |
|---|---|
| `thema`, `titel`, `lauf`, `aktualisiert`, `dossier` | Zuordnung und Zeitstempel |
| `videotitel`, `hook` | Titel fürs Video (höchstens 60 Zeichen) und gesprochener Einstieg |
| `zeilen` | 16 bis 24 Einträge `{id, scene, text, q, hold?}`. Die id zeigt die Szene: `h1` … für Szene 0, `a1` … für Szene 1 und so weiter. Betonung steht in Sternchen, `hold: 1.6` hat nur die Merke-Zeile. |
| `szenen` | je `{scene, kapitel, bild, einblendung}` |
| `beschreibung`, `tags` | Text unter dem Video und 4 bis 7 Hashtags ohne # |
| `quellen` | die verwendeten Dossier-Quellen `{n, t, u}` |
| `aussprache` | je `{wort, hinweis}`, zum Beispiel „MA-ger-mas-se“ |
| `vorsicht` | was das Video nicht behaupten darf |
| `aenderung` | nur nach „Neu schreiben“ oder neuer Recherche: was sich geändert hat |
| `woerter`, `dauer` | Wortzahl und geschätzte Sekunden |

### `steuerung/<Agent-ID>`

Nur für die Seite. Es gibt `steuerung/fakten`, `steuerung/skript` und `steuerung/produktion` (dort nur `angestossen`, `anlass`, `g0`; ältere Felder `laeuft`, `lauf`, `gestartet`, `ende` stammen von der früheren globalen Sperre und werden nicht mehr benutzt).

| Feld | Bedeutung |
|---|---|
| `angestossen` | Zeitpunkt des letzten Starts durch die Seite. `null` nach einem Fehler, bei dem sicher nichts gestartet ist. |
| `anlass` | `freigabe`, `notiz`, `wunsch`, `weiter`, `wartet`, `knopf` oder `fehler: <Code>` |
| `warteschlange` | Zahl der wartenden Themen beim Start |
| `g0` | Wert von `gestartet` bei Fakten vor dem Start. Ändert er sich, hat Fakten losgelegt. |
| `spaeter` | Zeitpunkt des letzten Klicks auf „Später“ (nur Fakten) |
| `anfrage`, `von` | nur Skript: Fakten bittet die Seite, Skript zu starten, weil der Unteragent nicht ging. Die Seite startet ihn einmal pro Anfrage, wenn die Anfrage jünger als 12 Stunden ist. |

### `produktion/<Themen-ID>`

| Feld | Bedeutung |
|---|---|
| `stand` | `wunsch` (Knopf), `laeuft` (angemeldet), `fertig`, `fehler` |
| `schritt` | `stimme`, `animation`, `mix`, `pruefer`, `nacharbeit`, `fertig` |
| `lauf`, `gestartet`, `aktualisiert` | Lauf-ID der Sitzung, Anmeldung und letzter Schreibvorgang. `aktualisiert` älter als 3 Stunden bei `laeuft` = abgebrochen |
| `folge`, `titel`, `text` | Folgennummer, Videotitel, Stand des Sprechertexts (`skripte.aktualisiert`) |
| `stimme`, `tafeln`, `grundfassung`, `dauer` | Kennzahlen der Schritte |
| `vorschau`, `cover`, `voll` (+ `_id`) | Assets auf dieser Seite |
| `pruefung` | `{urteil, fehler, warnungen, zusammenfassung, nacharbeit_erfolgt}` |
| `hinweis`, `abgenommen` | Text für dich; Zeitpunkt deiner Abnahme |

### `videos/<Themen-ID>` und `pruefungen/<Themen-ID>`

- `videos`: alle Berichte zum Video (Stimme, Animation, Mix, Kanal-Steckbrief, Kurzurteil des Prüfers).
- `pruefungen`: der ganze Prüfbericht: `urteil`, `nacharbeit_an`, `fehler` und `warnungen` der Messung, `messwerte`, `sichtpruefung` (Urteil, Fehler mit Zeile, Zeit und Korrektur), `boegen` (Kontaktbögen als Assets).

### `laeufe/<id>`

Ein Eintrag pro Lauf, für das Protokoll. Felder: `agent`, `start`, `ende`, `kandidaten`, `gewaehlt`, `zusammenfassung`, `themen`.
- Beim Scout ist die id die Lauf-ID, zum Beispiel `20261218-0236`.
- Bei Fakten ist sie `fakten-<Lauf-ID>`, bei Skript `skript-<Lauf-ID>`, bei der Produktion `produktion-<Lauf-ID>`.

## Einen weiteren Agenten hinzufügen

1. **Figur anlegen:** Auf der Seite auf „+ Agent“ tippen. Dort Name, Rolle, Körperform, Accessoire, Farbe und Beschreibung wählen. Der Agent erscheint sofort als „geplant“ in der Pipeline.
2. **Zum Arbeiten bringen:** Eine geplante Aufgabe mit eigenem Auftrag anlegen, nach dem Muster von `scout-prompt.md` und `fakten-prompt.md`. Der Auftrag muss Folgendes tun:
   - am Anfang in `agenten/<id>` `zustand: "sucht"` setzen, damit die Figur animiert;
   - seine Arbeit erledigen und die Ergebnisse in die Datenbank schreiben;
   - einen Eintrag in `laeufe` anlegen, mit `agent: "<id>"`;
   - am Ende `zustand: "fertig"` (oder `"fehler"`), `zuletzt` und `nachricht` setzen.

   Am einfachsten bittest du Claude in einer Sitzung darum, zum Beispiel: „Mach den Agenten Kanal aktiv: Er soll abgenommene Videos in den Kanal stellen.“
3. Neue Agenten, Statuswerte und Protokolleinträge zeigt die Seite automatisch. Liefert ein Agent eine neue Art von Ergebnis, wie Fakten seine Dossiers, braucht die Seite dafür eine eigene Ansicht. Die baut Claude beim Einrichten mit.
4. Den Sofortstart von der Seite gibt es für Fakten und Skript. Soll ein weiterer Agent direkt nach einem anderen loslegen, geht das am einfachsten wie bei Skript: als Unteragent am Ende des vorigen Laufs.
