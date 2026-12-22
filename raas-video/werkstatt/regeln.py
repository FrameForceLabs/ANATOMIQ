# Inhaltsregeln der Redaktion „erklären statt anleiten“ als automatische Prüfung.
# Benutzt von redakteur.py (Text und Tafeln, vor dem Rendern) und pruefer/pruefen.py (fertiges Video).
import json, re

DOSIS = re.compile(r"\d+(?:[.,]\d+)?\s*(?:mg|µg|mcg|g|IE|I\.E\.|IU|ml|mL|Einheiten|Tabletten|Kapseln|Spritzen)\s*(?:/|pro|je|am|täglich|wöchentlich|alle)\s*(?:Tag|Woche|kg|Kilo|Körpergewicht|\d)?", re.I)
QUELLE = re.compile(r"\b(?:kaufen|bestellen|bestell|Shop|Onlineshop|Rabatt\w*|Gutschein\w*|Darknet|UGL|Underground[- ]?Lab|Bezugsquelle\w*|ohne Rezept)\b", re.I)
PLAN = re.compile(r"\b(?:Kur(?:plan)?|Stack|Cycle|Zyklusplan|Absetzplan|Dosierungsplan|Einnahmeplan|PCT|Blast|Cruise)\b", re.I)
DOSIS_EN = re.compile(r"\d+(?:[.,]\d+)?\s*(?:mg|µg|mcg|g|IU|ml|units|tablets|capsules|pills|shots|injections|milligrams?|micrograms?)\s*(?:/|per|a|each|every|daily|weekly|twice|once)\s*(?:day|week|month|kg|kilo\w*|pound|\d)?\b", re.I)
QUELLE_EN = re.compile(r"\b(?:buy|order (?:it|them|online|now)|online shop|discount\w*|coupon\w*|promo code|darknet|UGL|underground[- ]?lab|without (?:a )?prescription)\b", re.I)
PLAN_EN = re.compile(r"\b(?:cycle plan|stack|dosing (?:plan|schedule)|taper(?:ing)? plan|PCT|blast|cruise)\b", re.I)
NW_EN = {"three": 3, "four": 4, "five": 5, "six": 6, "seven": 7, "eight": 8, "nine": 9, "ten": 10, "eleven": 11, "twelve": 12, "fifteen": 15, "twenty": 20,
         "thirty": 30, "forty": 40, "fifty": 50, "sixty": 60, "seventy": 70, "eighty": 80, "ninety": 90, "hundred": 100, "thousand": 1000}
NW = {"drei": 3, "vier": 4, "fünf": 5, "sechs": 6, "sieben": 7, "acht": 8, "neun": 9, "zehn": 10, "elf": 11, "zwölf": 12, "fünfzehn": 15, "zwanzig": 20,
      "dreißig": 30, "vierzig": 40, "fünfzig": 50, "sechzig": 60, "siebzig": 70, "achtzig": 80, "neunzig": 90, "hundert": 100, "tausend": 1000}

def zahlen(t):
    """Alle Zahlen eines Texts, vereinheitlicht (Tausenderpunkte weg, Zahlwörter vor Einheiten als Ziffern)."""
    out = set(m.group(0).replace(".", "").replace(" ", "") for m in re.finditer(r"(?<![\w#])\d{1,3}(?:[.\s]\d{3})+(?![\d])|(?<![\w#])\d+(?:,\d+)?(?![\d])", t))
    for m in re.finditer(r"\b(" + "|".join(NW) + r")\s*(?:Prozent|%|mal|fach|Jahre|Wochen|Monate|Studien|Teilnehmer)", t, re.I): out.add(str(NW[m.group(1).lower()]))
    return out

def zahlen_en(t):
    """Zahlen eines englischen Texts in deutscher Schreibweise (3.57 → 3,57 · 1,200 → 1200), damit sie zum deutschen Dossier passen."""
    t = re.sub(r"(?<=\d),(?=\d{3}(?!\d))", "", t)
    out = set(m.group(0).replace(".", ",") for m in re.finditer(r"(?<![\w#])\d+(?:\.\d+)?(?![\d])", t))
    for m in re.finditer(r"\b(" + "|".join(NW_EN) + r")\s*(?:percent|%|times|years|weeks|months|studies|trials|participants)", t, re.I): out.add(str(NW_EN[m.group(1).lower()]))
    return out

_E1 = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
_E10 = "- - twenty thirty forty fifty sixty seventy eighty ninety".split()
def zahl_en(n):
    if n < 20: return _E1[n]
    if n < 100: return _E10[n // 10] + (_E1[n % 10] if n % 10 else "")
    if n < 1000: return _E1[n // 100] + "hundred" + (zahl_en(n % 100) if n % 100 else "")
    if n < 1000000: return zahl_en(n // 1000) + "thousand" + (zahl_en(n % 1000) if n % 1000 else "")
    return str(n)
def norm_en(x):
    """Englischen Text auf Buchstaben bringen, Zahlen als Wörter: für den Vergleich gesprochen gegen erkannt."""
    x = re.sub(r"(?<=\d),(?=\d{3}(?!\d))", "", x.lower().replace("%", " percent").replace("+", " plus"))
    x = re.sub(r"(\d+)\.(\d+)", lambda m: zahl_en(int(m[1])) + "point" + "".join(_E1[int(c)] for c in m[2]), x)
    x = re.sub(r"\d+", lambda m: zahl_en(int(m[0])), x)
    return re.sub(r"[^a-z]", "", re.sub(r"\bhundred and\b", "hundred", re.sub(r"\ba hundred\b", "one hundred", x)))

def js_strings(src):
    """Alle Zeichenketten eines JavaScript-Texts mit Position, ohne Kommentare."""
    i, n = 0, len(src)
    while i < n:
        c = src[i]
        if src.startswith("//", i): i = src.find("\n", i); i = n if i < 0 else i; continue
        if src.startswith("/*", i): i = src.find("*/", i + 2); i = n if i < 0 else i + 2; continue
        if c in "'\"`":
            j = i + 1; buf = []
            while j < n and src[j] != c:
                if src[j] == "\\": buf.append(src[j + 1:j + 2]); j += 2; continue
                if c != "`" and src[j] == "\n": break
                buf.append(src[j]); j += 1
            yield i, "".join(buf); i = j + 1; continue
        i += 1

def sichtbar(s):
    """True, wenn eine Zeichenkette Text im Bild sein kann (keine Farbe, Datei, SVG-Form oder Verschiebung)."""
    t = re.sub(r"\$\{[^}]*\}", "0", s).strip()
    if len(t) < 2 or not re.search(r"[A-Za-zÄÖÜäöüß]{2}|\d", t): return False
    if re.fullmatch(r"#?[0-9A-Fa-f]{3,8}|[\w.-]+\.(png|jpg|svg|js)|[a-z_-]+|[\d.\s,-]+|rgba?\([\d.,\s]+\)", t): return False
    if re.fullmatch(r"[MmLlHhVvCcSsQqTtAaZz\d.,\s+-]+", t) and re.search(r"[MmLlHhVvCcSsQqTtAaZz]\s*-?[\d.]", t): return False   # SVG-Pfad
    if re.fullmatch(r"(?:(?:translate|rotate|scale|matrix|skewX|skewY)\([^)]*\)\s*)+", t): return False
    return True

def bildtexte(cells):
    return [(f"Bild cells.js:{cells.count(chr(10), 0, pos) + 1}", re.sub(r"\$\{[^}]*\}", " ", s)) for pos, s in js_strings(cells) if sichtbar(s)]

def inhalt(doc, cells="", dossier=None):
    """Prüft Sprechertext und Bildtexte. Ergebnis: (fehler, warnungen, zahlen_ohne_beleg)."""
    en = doc.get("sprache") == "en"; zz = zahlen_en if en else zahlen
    texte = [(f"Sprechertext {z['id']}", z["text"].replace("*", "")) for z in doc.get("zeilen", [])]
    texte += [(k, str(doc[k])) for k in ("videotitel", "hook", "beschreibung") if doc.get(k)]
    texte += bildtexte(cells) if cells else []
    fehler, warn, offen = [], [], []
    an = lambda wo: "animation" if wo.startswith("Bild") else "skript"
    for wo, t in texte:
        for m in [*DOSIS.finditer(t), *(DOSIS_EN.finditer(t) if en else ())]: fehler.append({"bereich": "inhalt", "was": f"Dosierungsangabe „{m.group(0).strip()}“ – verboten (erklären statt anleiten)", "wo": wo, "an": an(wo)})
        for m in [*QUELLE.finditer(t), *(QUELLE_EN.finditer(t) if en else ())]: fehler.append({"bereich": "inhalt", "was": f"Bezugsquelle/Kaufhinweis „{m.group(0)}“ – verboten", "wo": wo, "an": an(wo)})
        for m in (PLAN_EN if en else PLAN).finditer(t): warn.append({"bereich": "inhalt", "was": f"Wort „{m.group(0)}“ klingt nach Anwendungsplan – im Zusammenhang prüfen", "wo": wo})
    if not dossier:
        warn.append({"bereich": "inhalt", "was": "dossier.json fehlt – Zahlen konnten nicht gegen das Dossier geprüft werden"})
        return fehler, warn, offen
    # jede Zahl in Bild und Ton muss im Dossier (oder im Sprechertext) vorkommen
    bel = zahlen(json.dumps(dossier, ensure_ascii=False)); bel |= {x.replace(",", ".") for x in bel}
    sprech = set().union(*[zz(t) for wo, t in texte if not wo.startswith("Bild")]) if texte else set()
    for wo, t in texte:
        for z in zz(t):
            if z in bel or z.replace(",", ".") in bel: continue
            if wo.startswith("Bild") and (z in sprech or len(z) == 1 or (z.isdigit() and int(z) <= 12)): continue   # Nummern, Aufzählungen, Werte aus dem Text
            if not wo.startswith("Bild") and z.isdigit() and int(z) <= 2: continue
            offen.append({"zahl": z, "wo": wo, "text": t[:80]})
    for o in offen[:12]: warn.append({"bereich": "inhalt", "was": f"Zahl {o['zahl']} steht nicht im Dossier – belegt? „{o['text']}“", "wo": o["wo"]})
    return fehler, warn, offen
