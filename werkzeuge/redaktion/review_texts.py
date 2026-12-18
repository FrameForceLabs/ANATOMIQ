#!/usr/bin/env python3
"""Prüft Sprechertexte gegen ihre Dossiers.
Aufruf: python3 -I review_texts.py <sprechertexte.txt> <dossiers.txt> [<id> ...]"""
import json, re, sys

def load(path):
    out = {}
    for line in open(path, encoding='utf-8'):
        i = line.find('{"')
        if i < 0: continue
        try: o = json.loads(line[i:])
        except Exception: continue
        if isinstance(o, dict) and 'id' in o and isinstance(o.get('data'), dict):
            out[o['id']] = o['data']
    return out

BRANDS = ['Viagra', 'Cialis', 'Propecia', 'Proscar', 'Androgel', 'Testogel', 'Nebido', 'Sustanon', 'Deca-Durabolin',
          'Anadrol', 'Dianabol', 'Winstrol', 'Anavar', 'Clomid', 'Nolvadex', 'Arimidex', 'Aromasin', 'Ozempic',
          'Wegovy', 'Mounjaro', 'Rybelsus', 'Saxenda', 'Zepbound', 'Voltaren', 'Aspirin', 'Ibuflam', 'Nurofen',
          'Dolormin', 'Advil', 'Motrin', 'Lipitor', 'Sortis', 'Crestor', 'Repatha', 'Praluent', 'Leqvio', 'KSM-66',
          'Sensoril', 'Creapure', 'Tardyferon', 'Ferro sanol', 'Accutane', 'Roaccutan', 'Ostarine', 'Ostarin',
          'Andarine', 'Testolone', 'Avodart', 'Regaine']
DOSE = re.compile(r'\d[\d.,]*\s*(mg|g|µg|mcg|ml|IE|IU|Gramm|Milligramm|Mikrogramm|Liter|Bier|Gläser|Drinks?)\b', re.I)
RULE = re.compile(r'pro Woche|pro Tag|täglich|Zyklus|Kur\b|Stack|absetzen solltest|nimm |nehmen solltest|lass .* weg|bestell|kaufen', re.I)
MERKE_BAD = re.compile(r'\b(nur|immer|nie|niemals|oft|sicher|garantiert|gelegentlich|okay|ok)\b', re.I)
SUIZID = re.compile(r'suizid|selbstmord|freitod|selbstverletz|essstör', re.I)
HELP_LINE = "Geht es dir nicht gut? Hilfe gibt es rund um die Uhr. Die Nummern stehen in der Beschreibung."
HELP_DESC = "Hilfe rund um die Uhr, kostenlos und anonym: in Deutschland die TelefonSeelsorge unter 0800 111 0 111, in Österreich die Telefonseelsorge unter 142, in der Schweiz die Dargebotene Hand unter 143."
plain = lambda t: re.sub(r'\*', '', t)

def numvariants(n):
    v = {n, n.replace(',', '.'), n.replace('.', ','), n.replace('.', ''), n.replace(' ', '')}
    return v

txt = load(sys.argv[1]); dos = load(sys.argv[2])
ids = sys.argv[3:] or sorted(txt)
tot = 0
for tid in ids:
    d = txt.get(tid); D = dos.get(tid)
    if not d: print(f'\n== {tid}: KEIN TEXT'); continue
    P = []; S = []
    Z = d.get('zeilen') or []
    dq = {q['n']: q for q in (D or {}).get('quellen') or []}
    dj = json.dumps(D, ensure_ascii=False) if D else ''
    # Struktur wie im Auftrag
    w = sum(len(plain(z['text']).split()) for z in Z)
    sc = sorted(set(z['scene'] for z in Z)); pre = 'habcdef'
    if sc != list(range(len(sc))) or not 5 <= len(sc) <= 7: P.append(f'Szenen {sc}')
    if not 16 <= len(Z) <= 24: P.append(f'{len(Z)} Zeilen')
    if not 190 <= w <= 245: P.append(f'{w} Wörter')
    if d.get('woerter') != w: P.append(f'woerter {d.get("woerter")} != {w}')
    holds = [z for z in Z if z.get('hold')]
    if len(holds) != 1: P.append('Merke-Zeilen: %d' % len(holds))
    if len(d.get('szenen') or []) != len(sc): P.append('szenen != zeilen-Szenen')
    if not (d.get('beschreibung') or '').endswith('Nur Aufklärung: keine Anleitung, keine Dosierungen, kein Arztersatz.'): P.append('Schluss Beschreibung')
    if len(d.get('beschreibung') or '') > 700: P.append('Beschreibung zu lang')
    if len(d.get('videotitel') or '') > 60: P.append('videotitel zu lang')
    if D and d.get('dossier') != D.get('aktualisiert'): P.append(f'dossier-Stempel {d.get("dossier")} != {D.get("aktualisiert")}')
    for z in Z:
        if not re.fullmatch(pre[z['scene']] + r'\d+', z['id']): P.append('id ' + z['id'])
        if len(z['text']) > 170: P.append('lang ' + z['id'])
        if z['text'].count('*') % 2: P.append('Sternchen ' + z['id'])
        for n in z.get('q') or []:
            if n not in dq: P.append(f'q {n} in {z["id"]} fehlt im Dossier')
        t = plain(z['text'])
        for m in re.finditer(r'\d[\d.,]*(?:\s\d{3})*', t):
            num = m.group(0).rstrip('.,')
            if not any(v in dj for v in numvariants(num)):
                P.append(f'Zahl {num!r} in {z["id"]} nicht im Dossier: {t}')
        if DOSE.search(t): S.append(f'Menge? {z["id"]}: {t}')
        if RULE.search(t): S.append(f'Regel? {z["id"]}: {t}')
        for b in BRANDS:
            if re.search(r'\b' + re.escape(b) + r'\b', t, re.I): P.append(f'MARKE {b} in {z["id"]}')
    for q in d.get('quellen') or []:
        o = dq.get(q.get('n'))
        if not o: P.append(f'quelle {q.get("n")} nicht im Dossier')
        elif o.get('u') != q.get('u') or o.get('t') != q.get('t'): P.append(f'quelle {q.get("n")} weicht ab')
    used = {n for z in Z for n in (z.get('q') or [])}
    if used - {q.get('n') for q in d.get('quellen') or []}: P.append(f'zitiert, aber nicht in quellen: {sorted(used - {q.get("n") for q in d.get("quellen") or []})}')
    for b in BRANDS:
        if re.search(r'\b' + re.escape(b) + r'\b', (d.get('beschreibung') or '') + ' ' + (d.get('videotitel') or ''), re.I): P.append(f'MARKE {b} in Beschreibung/Titel')
    alltext = ' '.join(plain(z['text']) for z in Z)
    if SUIZID.search(alltext + ' ' + (d.get('titel') or '')):
        if not any(plain(z['text']).strip() == HELP_LINE for z in Z): S.append('Suizid-Thema: Hilfe-Zeile fehlt')
        if HELP_DESC not in (d.get('beschreibung') or ''): S.append('Suizid-Thema: Hilfe-Satz in Beschreibung fehlt')
        if re.search(r'selbstmord|freitod', alltext + (d.get('beschreibung') or ''), re.I): P.append('Wort Selbstmord/Freitod')
    mk = plain(holds[0]['text']) if holds else ''
    print(f'\n== {tid}: {d.get("videotitel")}  ({d.get("dauer")} s, {w} Wörter, {len(Z)} Zeilen, {len(sc)} Szenen, lauf {d.get("lauf")})')
    print('   HOOK :', d.get('hook'))
    print('   MERKE:', mk, ('   <- Wort prüfen: ' + ', '.join(sorted(set(m.group(0).lower() for m in MERKE_BAD.finditer(mk))))) if MERKE_BAD.search(mk) else '')
    last = [plain(z['text']) for z in Z if z['scene'] == sc[-1]] if sc else []
    print('   ENDE :', ' | '.join(last))
    if d.get('aenderung'): print('   ÄNDERUNG:', d['aenderung'])
    for p in P: print('   FEHLER', p)
    for s in S: print('   ansehen', s)
    tot += len(P)
print(f'\nFEHLER gesamt: {tot}')
