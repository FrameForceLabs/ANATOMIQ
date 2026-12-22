# Schritt 1: Recherche → `dossier.json`

Ziel: ein geprüftes Dossier. Das Video darf später nur sagen, was hier steht. Richtig ist wichtiger als spektakulär.

## So gehst du vor
1. **Suchen, gebündelt:** 5 bis 8 WebSearch-Anfragen (deutsch und englisch) in einer einzigen Antwort: Originalarbeiten zu den Quellen des Vorschlags, aktuelle Leitlinien, Meta-Analysen und Reviews, Behörden (EMA, BfArM, FDA, EFSA), häufige Irrtümer.
2. **Lesen, gebündelt:** 3 bis 6 WebFetch-Aufrufe auf die wichtigsten Quellen (Abstract oder Volltext, am besten PubMed, PMC, Fachjournal, Leitlinie, Behörde). Frag jeweils gezielt nach Studienart, Teilnehmerzahl, Ergebnis mit Zahl und Einschränkungen.
3. **Kritik suchen:** Stützt sich eine Kernaussage auf eine Meta-Analyse oder eine einzelne große Studie, such einmal nach Widerspruch, zum Beispiel „<Erstautor> <Jahr> comment OR letter OR correction“. Warnzeichen: doppelt gezählte Teilnehmer, Zahlen passen zwischen Abstract und Ergebnisteil nicht zusammen. Gefunden → Befund auf `teilweise` oder `unklar` herunterstufen, Grund in `check`.
4. Reicht das nicht, eine zweite, kleinere Runde. Danach schreiben.

Eigene Themen des Nutzers haben oft nur Titel und Notiz. Dann prüfst du die Aussagen daraus und recherchierst von Grund auf.

## Datei `<Projektordner>/dossier.json`
```json
{
 "urteil": "solide | gemischt | duenn",
 "fazit": "2–3 Sätze, höchstens 400 Zeichen",
 "kernbotschaft": "ein Satz fürs Video-Ende, höchstens 140 Zeichen",
 "check": [{"aussage": "Aussage aus Hook/Warum/Punkten/Notiz", "ergebnis": "bestaetigt | praezisiert | korrigiert | nicht_belegt", "hinweis": "höchstens 240 Zeichen", "q": [1]}],
 "befunde": [{"aussage": "Kernaussage fürs Video", "status": "belegt | teilweise | unklar | widerlegt", "beleg": "Studienart, Population, Ergebnis; höchstens 260 Zeichen", "q": [1, 2]}],
 "zahlen": [{"wert": "z. B. 1 von 10.000", "bedeutung": "höchstens 140 Zeichen", "q": [1]}],
 "ablauf": ["Mechanismus Schritt für Schritt, je höchstens 160 Zeichen"],
 "mythen": [{"mythos": "…", "fakt": "…", "q": [2]}],
 "grenzen": ["Was darf man nicht behaupten? Wo endet die Evidenz?"],
 "bildideen": ["Grafik im technisch-medizinischen Stil"],
 "offen": ["offene Frage"],
 "quellen": [{"n": 1, "t": "Autor et al., Kurztitel, Journal Jahr", "u": "https://…", "art": "Meta-Analyse", "gelesen": "volltext | abstract | suchergebnis | presse", "jahr": 2025}]
}
```
Mengen: befunde 4–8, zahlen 2–6, ablauf 3–6, mythen 0–3, grenzen 2–5, bildideen 2–4, offen 0–4, quellen 4–12. `check` hat je einen Eintrag pro Aussage des Vorschlags.
`art`: Meta-Analyse, RCT, Kohorte, Fall-Kontrolle, Querschnitt, Fallserie, Tierstudie, Zellstudie, Review, Leitlinie, Behörde, Fachbuch, Presse.
Anführungszeichen im Text immer als „…“ schreiben, dann bleibt das JSON gültig.

## Regeln (zwingend)
- **Erklären statt anleiten:** keine Dosierungen, keine Kur- oder Zykluspläne, keine Bezugsquellen, keine Tipps gegen Tests oder ärztliche Kontrolle.
- **Mengen aus Studien** nur in Worten („hohe Dauerdosis“, „deutlich über der Therapiemenge“), nie als Zahl.
- **Namen:** nur Wirkstoffnamen, keine Marken. Forschungssubstanzen mit internationalem Namen (Enobosarm statt Ostarin). Quellentitel dürfen Marken enthalten.
- **Studienart ehrlich:** Tier-, Zell- und Beobachtungsdaten immer so nennen, in `beleg` und `art`. Ein Zusammenhang ist nie eine Ursache.
- **Grenz- und Referenzwerte** nur als Orientierung mit Quelle. Keine persönlichen Therapieempfehlungen.
- **Quellen:** nur solche, die du in diesem Lauf gesehen hast, `gelesen` ehrlich setzen. Nie eine Studie, Zahl, DOI oder URL erfinden. Zahlen nur, wenn du sie im Abstract, im Volltext oder in einem verlässlichen Suchergebnis gesehen hast.
- Widerspricht die Recherche dem Vorschlag, steht das klar in `check` und `fazit`.

Danach: `video.py <nr> dossier`.
