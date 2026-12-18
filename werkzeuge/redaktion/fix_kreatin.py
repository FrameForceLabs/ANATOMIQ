"""Korrektur Kreatin-Dossier und -Text (Doppelzählung in Xu 2024, EFSA 2024).
Aufruf: python3 -I fix_kreatin.py <dossiers.txt> <sprechertexte.txt> <recherchen.txt> <skripte.txt> <outdir>"""
import json, re, sys, copy, datetime
TID = 'n20261218-0110-08'
def load(p):
    out = {}
    for line in open(p, encoding='utf-8'):
        i = line.find('{"')
        if i < 0: continue
        try: o = json.loads(line[i:])
        except Exception: continue
        if isinstance(o, dict) and 'id' in o and isinstance(o.get('data'), dict): out[o['id']] = o
    return out
Dall, Tall, Rall, Kall = (load(p) for p in sys.argv[1:5]); out = sys.argv[5]
Do, To, Ro, Ko = Dall[TID], Tall[TID], Rall[TID], Kall[TID]
print('Versionen: dossier', Do['version'], 'text', To['version'], 'recherche', Ro['version'], 'skript', Ko['version'])
now = lambda s=0: (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(seconds=s)).strftime('%Y-%m-%dT%H:%M:%S.000Z')
E = []
def lim(name, s, n):
    if len(s) > n: E.append(f'{name}: {len(s)} > {n} Zeichen')
    return s

# ---------- Dossier ----------
d = copy.deepcopy(Do['data'])
q9 = {"n": 9, "t": "EFSA NDA Panel, Creatine and improvement in cognitive function: evaluation of a health claim pursuant to Article 13(5) of Regulation (EC) No 1924/2006, EFSA Journal 2024", "u": "https://doi.org/10.2903/j.efsa.2024.9100", "art": "Behörde", "gelesen": "abstract", "jahr": 2024}
q10 = {"n": 10, "t": "Citherlet, Commentary: The effects of creatine supplementation on cognitive function in adults (Kommentar zu Xu et al. 2024), Front Nutr 2026", "u": "https://doi.org/10.3389/fnut.2026.1716285", "art": "Review", "gelesen": "volltext", "jahr": 2026}
assert [q['n'] for q in d['quellen']] == list(range(1, 9)); d['quellen'] += [q9, q10]
hit = {'check': 0, 'befund': 0, 'zahl': 0}
for c in d['check']:
    if c['aussage'].startswith('Meta-Analyse: Effekt auf Gedächtnis'):
        c['ergebnis'] = 'korrigiert'; c['q'] = [1, 10, 9]; hit['check'] += 1
        c['hinweis'] = lim('check1', 'Laut Autoren kleiner Effekt (SMD 0,31), moderate Sicherheit. Aber mehrere Gedächtnistests derselben Personen zählen einzeln; das bläht die Fallzahl auf. Die EFSA zieht daraus keine Schlüsse.', 240)
    elif c['aussage'].startswith('Meta-Analyse 2024, 16 RCTs'):
        c['q'] = [1, 10]; hit['check'] += 1
        c['hinweis'] = lim('check2', 'So im Abstract. Im Ergebnisteil stehen 24 Vergleiche mit etwa 1000 Teilnehmenden, weil mehrere Tests derselben Personen einzeln gezählt wurden (Kommentar 2026).', 240)
    elif c['aussage'].startswith('Kritische Reviews'):
        c['q'] = [3, 2, 9]; hit['check'] += 1
        c['hinweis'] = lim('check3', 'Systematischer Review 2024: Die Forschung stützt einen Kognitionseffekt nicht. Frühere Gedächtnis-Meta-Analyse verlor nach Korrektur einer Doppelzählung ihren Gesamteffekt. EFSA 2024: Ursache-Wirkung nicht belegt.', 240)
for b in d['befunde']:
    if b['aussage'].startswith('Bei Erwachsenen zeigt sich ein kleiner Effekt'):
        hit['befund'] += 1
        b['aussage'] = 'Ein kleiner Effekt auf das Gedächtnis ist möglich, aber nicht gesichert.'
        b['status'] = 'unklar'; b['q'] = [1, 10, 9]
        b['beleg'] = lim('befund', 'Meta-Analyse von RCTs (2024): SMD 0,31 für Gedächtnis, laut Autoren moderate Sicherheit. Mehrere Tests derselben Personen zählen dort einzeln, das bläht die Fallzahl auf. Die EFSA zieht daraus keine Schlüsse.', 260)
d['befunde'].append({"aussage": "Die EFSA sieht keinen belegten Ursache-Wirkungs-Zusammenhang zwischen Kreatin und Denkleistung.", "status": "belegt",
    "beleg": lim('befund-neu', 'EFSA-Stellungnahme 2024 zu einem beantragten Gesundheitsclaim: Ursache-Wirkung für keinen Bereich der Denkleistung belegt; Einzelbefunde ließen sich nicht wiederholen.', 260), "q": [9]})
for z in d['zahlen']:
    if z['wert'] == 'SMD 0,31':
        hit['zahl'] += 1; z['q'] = [1, 10]
        z['bedeutung'] = lim('zahl1', 'Gedächtnis-Effekt laut Meta-Analyse 2024; nicht belastbar, weil Tests derselben Personen einzeln zählen.', 140)
    elif z['wert'].startswith('16 RCTs'):
        z['bedeutung'] = lim('zahl2', 'Umfang der Meta-Analyse 2024 laut Abstract; im Ergebnisteil mehr, weil Tests einzeln zählen.', 140); z['q'] = [1, 10]
d['mythen'][0]['fakt'] = 'Für Gesamtkognition und exekutive Funktionen gibt es keinen nachweisbaren Effekt; auch ein kleiner Gedächtnis-Effekt ist nicht gesichert.'
d['mythen'][0]['q'] = [1, 3, 9]
assert d['grenzen'][1].startswith('Studien sind klein')
d['grenzen'][1] = 'Studien sind klein und uneinheitlich. Beide Meta-Analysen zählten Tests derselben Personen mehrfach; ein Gedächtnis-Effekt ist nicht gesichert, und welche Altersgruppe profitiert, ist widersprüchlich.'
d['fazit'] = lim('fazit', 'Kreatin erhöht den Kreatingehalt im Gehirn messbar, aber nur um wenige Prozent. Ein Effekt aufs Denken ist nicht belegt: Die EFSA sieht keinen Ursache-Wirkungs-Zusammenhang, und beide Meta-Analysen zählten Tests derselben Personen mehrfach. Nach Korrektur blieb bei der älteren nur ein Effekt bei Älteren.', 400)
d['kernbotschaft'] = lim('kern', 'Als Ergänzung steigt Kreatin im Gehirn nur um wenige Prozent. Ob es dem Gedächtnis hilft, ist offen.', 140)
d['nachtrag'] = '18.12.2026, bei der Prüfung von Claude ergänzt: Die Meta-Analyse 2024 zählt Tests derselben Personen mehrfach, die EFSA zieht daraus keine Schlüsse (Quellen 9 und 10). Gedächtnis-Befund auf „unklar“ gesetzt.'
d['aktualisiert'] = now()
assert hit == {'check': 3, 'befund': 1, 'zahl': 1}, hit

# ---------- Recherche (merge) ----------
r = {"fazit": lim('rfazit', 'Hirnkreatin steigt nur um wenige Prozent. Gedächtnis-Effekt nicht gesichert: Die Meta-Analyse 2024 zählt Tests derselben Personen mehrfach, die EFSA sieht keinen belegten Effekt. Gesamtkognition ohne Effekt.', 300),
     "korrekturen": sum(1 for c in d['check'] if c['ergebnis'] in ('korrigiert', 'nicht_belegt')), "nq": len(d['quellen'])}

# ---------- Text ----------
t = copy.deepcopy(To['data'])
Z = t['zeilen']; ids = [z['id'] for z in Z]
keep = {z['id']: z for z in Z}
newc = [
    {"id": "c1", "scene": 3, "text": "Und das Denken? Das hat eine Meta-Analyse von 2024 untersucht, also eine Auswertung vieler kontrollierter Studien.", "q": [1]},
    {"id": "c2", "scene": 3, "text": "Beim Denken insgesamt und beim Planen und Steuern: *kein* nachweisbarer Unterschied zu Placebo.", "q": [1]},
    {"id": "c3", "scene": 3, "text": "Beim *Gedächtnis* fand sie einen kleinen Effekt. Aber sie zählte mehrere Tests derselben Leute *einzeln*.", "q": [1, 10]},
    {"id": "c4", "scene": 3, "text": "Die europäische Lebensmittelbehörde EFSA zieht daraus *keine* Schlüsse. Einen belegten Effekt aufs Denken sieht sie nicht.", "q": [10, 9]},
    {"id": "c5", "scene": 3, "text": "Eine ältere Gedächtnis-Analyse hatte dasselbe Problem. Nach der Korrektur blieb kein *Gesamteffekt*.", "q": [2, 10]},
]
assert keep['c3']['text'].startswith('Beim Denken insgesamt') and keep['c2']['text'].startswith('Beim *Gedächtnis*')
Z2 = [z for z in Z if z['scene'] != 3]
pos = next(i for i, z in enumerate(Z2) if z['scene'] > 3)
Z2[pos:pos] = newc
for z in Z2:
    if z['id'] == 'd1': z['q'] = [1, 3, 9]
    if z.get('hold'):
        z['text'] = 'Merke: Als Ergänzung steigt Kreatin im Gehirn nur um *wenige* Prozent. Ob es dem Gedächtnis hilft, ist *offen*. Ein Hirn-Booster ist es nicht.'
        z['q'] = [4, 1, 9]
t['zeilen'] = Z2
for s in t['szenen']:
    if s['scene'] == 3:
        s['einblendung'] = 'Gedächtnis: nicht gesichert'
        s['bild'] = 'Forest-Plot im Datenblatt-Stil: Gesamtkognition und Planen auf der Nulllinie, Gedächtnis knapp rechts davon, mit Stempel „doppelt gezählt“: eine Person als mehrere Punkte.'
    if s['scene'] == 5:
        s['einblendung'] = 'Gedächtnis-Effekt: offen'
        s['bild'] = 'Kleines Kreatin-Molekül passiert ein enges Tor ins Gehirn, daneben ein Fragezeichen beim Gedächtnis-Areal.'
    lim('bild', s['bild'], 220); lim('einbl', s['einblendung'], 40); lim('kap', s['kapitel'], 24)
t['beschreibung'] = lim('beschr', 'Kreatin puffert Energie nicht nur im Muskel, sondern auch im Gehirn. Als Ergänzung steigt der Gehalt im Gehirn aber meist nur um drei bis zehn Prozent. Eine Meta-Analyse von 2024 meldet einen kleinen Gedächtnis-Effekt, zählt aber mehrere Tests derselben Personen einzeln. Die EFSA sieht keinen belegten Effekt aufs Denken. Ob Ältere, Vegetarier oder Menschen mit Schlafmangel mehr profitieren, ist offen. Quellen: Xu et al. 2024, Prokopidis et al. 2023, EFSA 2024, Dolan et al. 2019 und weitere. Nur Aufklärung: keine Anleitung, keine Dosierungen, kein Arztersatz.', 700)
assert t['vorsicht'][0].startswith('Kein Hirn-Booster')
t['vorsicht'][0] = 'Kein Hirn-Booster und kein gesicherter Gedächtnis-Effekt: Die Meta-Analyse 2024 zählt Tests mehrfach, die EFSA sieht keinen Beleg.'
dq = {q['n']: q for q in d['quellen']}
used = sorted({n for z in t['zeilen'] for n in z.get('q', [])})
t['quellen'] = [{"n": n, "t": dq[n]['t'], "u": dq[n]['u']} for n in used]
if not any(a['wort'] == 'EFSA' for a in t['aussprache']): t['aussprache'].append({"wort": "EFSA", "hinweis": "EF-sa"})
t['aenderung'] = lim('aend', 'Von Hand nach der Prüfung: Gedächtnis-Effekt nicht mehr als gesichert, weil die Meta-Analyse 2024 Tests mehrfach zählt (EFSA 2024, Kommentar 2026). Merke-Satz vorsichtiger.', 200)
t['dossier'] = d['aktualisiert']; t['aktualisiert'] = now(2)

# ---------- Prüfung aus Schritt 4 von Skript ----------
ok = set(dq); W = []
plain = lambda s: re.sub(r"\*", "", s)
w = sum(len(plain(z["text"]).split()) for z in t['zeilen'])
t["woerter"] = w; t["dauer"] = round(w / 3.05 + sum(z.get("hold", 0) for z in t['zeilen']))
sc = sorted(set(z["scene"] for z in t['zeilen'])); pre = "habcdef"
if sc != list(range(len(sc))) or not 5 <= len(sc) <= 7: E.append(f"Szenen {sc}")
if not 16 <= len(t['zeilen']) <= 24: E.append(f"{len(t['zeilen'])} Zeilen")
if not 190 <= w <= 245: E.append(f"{w} Wörter")
for z in t['zeilen']:
    if not re.fullmatch(pre[z["scene"]] + r"\d+", z["id"]): E.append("id " + z["id"])
    if len(z["text"]) > 170: E.append("lang " + z["id"])
    if z["text"].count("*") % 2: E.append("Sternchen " + z["id"])
    if not set(z.get("q", [])) <= ok: E.append("q " + z["id"])
    if re.search(r"\d\s?(mg|µg|mcg|ml|IE|I\.E\.|g)\b|pro Woche|pro Tag|Zyklus|Kur\b|Stack", plain(z["text"])): W.append("Menge? " + z["id"])
if sum(1 for z in t['zeilen'] if z.get("hold")) != 1: E.append("Merke/hold")
if len(t["szenen"]) != len(sc): E.append("szenen")
if not t["beschreibung"].endswith("Nur Aufklärung: keine Anleitung, keine Dosierungen, kein Arztersatz."): E.append("Schluss")
ids2 = [z['id'] for z in t['zeilen']]
if len(ids2) != len(set(ids2)): E.append('doppelte ids')
k = {"woerter": w, "dauer": t["dauer"], "aktualisiert": t['aktualisiert'], "dossier": d['aktualisiert']}
print('FEHLER', E); print('WARNUNG', W); print('woerter', w, 'dauer', t['dauer'], 'zeilen', len(t['zeilen']), 'ids', ids2)
for z in t['zeilen']:
    if z['scene'] in (3, 5): print(f"  {z['id']} q{z['q']}: {z['text']}")
json.dump(d, open(f'{out}/dossier.json', 'w'), ensure_ascii=False)
json.dump(t, open(f'{out}/text.json', 'w'), ensure_ascii=False)
json.dump(r, open(f'{out}/recherche_merge.json', 'w'), ensure_ascii=False)
json.dump(k, open(f'{out}/skript_merge.json', 'w'), ensure_ascii=False)
open(f'{out}/dossiers.txt', 'w').write(json.dumps({"id": TID, "data": d}, ensure_ascii=False) + '\n')
open(f'{out}/sprechertexte.txt', 'w').write(json.dumps({"id": TID, "data": t}, ensure_ascii=False) + '\n')
print('recherche merge:', json.dumps(r, ensure_ascii=False)); print('skript merge:', json.dumps(k))
sys.exit(1 if E else 0)
