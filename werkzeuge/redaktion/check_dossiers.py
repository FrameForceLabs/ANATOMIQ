#!/usr/bin/env python3
"""Prueft Dossiers und Recherchen aus db_list-Exporten (as_file).

Aufruf: python3 -I check_dossiers.py <dossiers.txt> <recherchen.txt> [<themen.txt>]
"""
import json
import re
import sys
from urllib.parse import urlparse


def load(path):
    out = {}
    for line in open(path, encoding='utf-8'):
        i = line.find('{"')
        if i < 0:
            continue
        try:
            o = json.loads(line[i:])
        except Exception:
            continue
        if isinstance(o, dict) and 'id' in o and isinstance(o.get('data'), dict):
            out[o['id']] = o['data']
    return out


URT = {'solide', 'gemischt', 'duenn'}
ERG = {'bestaetigt', 'praezisiert', 'korrigiert', 'nicht_belegt'}
BEF = {'belegt', 'teilweise', 'unklar', 'widerlegt'}
GEL = {'volltext', 'abstract', 'suchergebnis', 'presse'}
ART = {'Meta-Analyse', 'RCT', 'Kohorte', 'Fall-Kontrolle', 'Querschnitt', 'Fallserie', 'Tierstudie',
       'Zellstudie', 'Review', 'Leitlinie', 'Behörde', 'Fachbuch', 'Presse'}
STAND = {'laeuft', 'fertig', 'fehler', 'wunsch'}

# Mengenangaben, die nach Dosierung aussehen (Laborwerte mit /dl, /l, /ml usw. ausgenommen)
DOSE = re.compile(r'\d[\d.,]*\s*(?:-|–|bis)?\s*\d*[\d.,]*\s*(mg|g|µg|mcg|IE|IU|Gramm|Milligramm|Mikrogramm)\b(?!\s*/\s*(?:dl|l|ml|mmol|g\b))', re.I)
DOSE_CTX = re.compile(r'(pro Tag|täglich|/Tag|/ ?d\b|pro Woche|/Woche|mg/kg|g/kg|pro kg)', re.I)
BRANDS = ['Viagra', 'Cialis', 'Propecia', 'Proscar', 'Androgel', 'Testogel', 'Nebido', 'Sustanon', 'Deca-Durabolin',
          'Anadrol', 'Dianabol', 'Winstrol', 'Anavar', 'Clomid', 'Nolvadex', 'Arimidex', 'Aromasin', 'Ozempic',
          'Wegovy', 'Mounjaro', 'Voltaren', 'Aspirin', 'Ibuflam', 'Nurofen', 'Dolormin', 'Advil', 'Motrin',
          'Lipitor', 'Sortis', 'Crestor', 'Repatha', 'Praluent', 'Leqvio', 'KSM-66', 'Sensoril', 'Creapure',
          'Tardyferon', 'Ferro sanol', 'Accutane', 'Roaccutan', 'Ostarine', 'Andarine', 'Testolone']


def texts(d):
    """Alle eigenen Texte des Dossiers (ohne Quellentitel und URLs)."""
    out = []
    for k in ('fazit', 'kernbotschaft'):
        out.append((k, d.get(k) or ''))
    for i, c in enumerate(d.get('check') or []):
        out += [(f'check[{i}].aussage', c.get('aussage') or ''), (f'check[{i}].hinweis', c.get('hinweis') or '')]
    for i, c in enumerate(d.get('befunde') or []):
        out += [(f'befunde[{i}].aussage', c.get('aussage') or ''), (f'befunde[{i}].beleg', c.get('beleg') or '')]
    for i, c in enumerate(d.get('zahlen') or []):
        out += [(f'zahlen[{i}].wert', c.get('wert') or ''), (f'zahlen[{i}].bedeutung', c.get('bedeutung') or '')]
    for i, c in enumerate(d.get('mythen') or []):
        out += [(f'mythen[{i}].mythos', c.get('mythos') or ''), (f'mythen[{i}].fakt', c.get('fakt') or '')]
    for k in ('ablauf', 'grenzen', 'bildideen', 'offen'):
        for i, s in enumerate(d.get(k) or []):
            out.append((f'{k}[{i}]', s if isinstance(s, str) else json.dumps(s, ensure_ascii=False)))
    return out


def check_dossier(tid, d, rec):
    P = []  # Probleme
    W = []  # Hinweise zum Ansehen

    def need(cond, msg):
        if not cond:
            P.append(msg)

    need(d.get('thema') == tid, f'thema={d.get("thema")!r}')
    need(bool(d.get('titel')), 'titel fehlt')
    need(bool(d.get('lauf')), 'lauf fehlt')
    need(bool(d.get('aktualisiert')), 'aktualisiert fehlt')
    need(d.get('urteil') in URT, f'urteil={d.get("urteil")!r}')
    need(0 < len(d.get('fazit') or '') <= 400, f'fazit Länge {len(d.get("fazit") or "")}')
    need(0 < len(d.get('kernbotschaft') or '') <= 140, f'kernbotschaft Länge {len(d.get("kernbotschaft") or "")}')
    Q = d.get('quellen') or []
    need(4 <= len(Q) <= 12, f'quellen Anzahl {len(Q)}')
    ns = []
    for i, q in enumerate(Q):
        ns.append(q.get('n'))
        need(isinstance(q.get('n'), int), f'quellen[{i}].n={q.get("n")!r}')
        need(bool(q.get('t')), f'quellen[{i}].t fehlt')
        u = q.get('u') or ''
        need(u.startswith('https://') and urlparse(u).hostname, f'quellen[{i}].u={u!r}')
        need(q.get('art') in ART, f'quellen[{i}].art={q.get("art")!r}')
        need(q.get('gelesen') in GEL, f'quellen[{i}].gelesen={q.get("gelesen")!r}')
        need(isinstance(q.get('jahr'), int) and 1950 <= q.get('jahr') <= 2027, f'quellen[{i}].jahr={q.get("jahr")!r}')
    need(len(set(ns)) == len(ns), 'quellen.n doppelt')
    valid = set(n for n in ns if isinstance(n, int))
    used = set()

    def refs(lst, name):
        for i, e in enumerate(lst or []):
            qq = e.get('q')
            if not isinstance(qq, list):
                P.append(f'{name}[{i}].q ist keine Liste')
                continue
            for n in qq:
                used.add(n)
                if n not in valid:
                    P.append(f'{name}[{i}].q verweist auf {n!r}')

    C = d.get('check') or []
    need(len(C) >= 1, 'check leer')
    for i, c in enumerate(C):
        need(bool(c.get('aussage')), f'check[{i}].aussage fehlt')
        need(c.get('ergebnis') in ERG, f'check[{i}].ergebnis={c.get("ergebnis")!r}')
        need(0 < len(c.get('hinweis') or '') <= 240, f'check[{i}].hinweis Länge {len(c.get("hinweis") or "")}')
    refs(C, 'check')
    B = d.get('befunde') or []
    need(4 <= len(B) <= 8, f'befunde Anzahl {len(B)}')
    for i, b in enumerate(B):
        need(bool(b.get('aussage')), f'befunde[{i}].aussage fehlt')
        need(b.get('status') in BEF, f'befunde[{i}].status={b.get("status")!r}')
        need(0 < len(b.get('beleg') or '') <= 260, f'befunde[{i}].beleg Länge {len(b.get("beleg") or "")}')
    refs(B, 'befunde')
    Z = d.get('zahlen') or []
    need(2 <= len(Z) <= 6, f'zahlen Anzahl {len(Z)}')
    for i, z in enumerate(Z):
        need(bool(z.get('wert')), f'zahlen[{i}].wert fehlt')
        need(0 < len(z.get('bedeutung') or '') <= 140, f'zahlen[{i}].bedeutung Länge {len(z.get("bedeutung") or "")}')
    refs(Z, 'zahlen')
    A = d.get('ablauf') or []
    need(3 <= len(A) <= 6, f'ablauf Anzahl {len(A)}')
    for i, a in enumerate(A):
        need(isinstance(a, str) and 0 < len(a) <= 160, f'ablauf[{i}] Länge/Typ')
    M = d.get('mythen') or []
    need(len(M) <= 3, f'mythen Anzahl {len(M)}')
    refs(M, 'mythen')
    for k, lo, hi in (('grenzen', 2, 5), ('bildideen', 2, 4), ('offen', 0, 4)):
        L = d.get(k) or []
        need(lo <= len(L) <= hi, f'{k} Anzahl {len(L)}')
        for i, s in enumerate(L):
            need(isinstance(s, str) and s.strip(), f'{k}[{i}] leer/Typ')
    unused = valid - used
    if unused:
        W.append(f'Quellen ohne Verweis: {sorted(unused)}')

    # Regeln
    for where, s in texts(d):
        for m in DOSE.finditer(s):
            ctx = s[max(0, m.start() - 60):m.end() + 60]
            W.append(f'MENGE? {where}: …{ctx}…' + ('  [mit Zeitbezug!]' if DOSE_CTX.search(ctx) else ''))
        for b in BRANDS:
            if re.search(r'\b' + re.escape(b) + r'\b', s, re.I):
                P.append(f'MARKE {b!r} in {where}')

    # Recherche-Eintrag
    if rec is None:
        P.append('recherchen-Eintrag fehlt')
    else:
        need(rec.get('stand') == 'fertig', f'recherchen.stand={rec.get("stand")!r}')
        need(rec.get('urteil') == d.get('urteil'), 'recherchen.urteil != dossier.urteil')
        need(0 < len(rec.get('fazit') or '') <= 300, f'recherchen.fazit Länge {len(rec.get("fazit") or "")}')
        need(rec.get('nq') == len(Q), f'recherchen.nq={rec.get("nq")} vs {len(Q)} Quellen')
        k = sum(1 for c in C if c.get('ergebnis') in ('korrigiert', 'nicht_belegt'))
        need(rec.get('korrekturen') == k, f'recherchen.korrekturen={rec.get("korrekturen")} vs {k}')
        need(rec.get('lauf') == d.get('lauf'), 'recherchen.lauf != dossier.lauf')
        need(rec.get('thema') == tid, 'recherchen.thema falsch')
        need(bool(rec.get('aktualisiert')), 'recherchen.aktualisiert fehlt')
    return P, W


def main():
    dos = load(sys.argv[1])
    rec = load(sys.argv[2])
    them = load(sys.argv[3]) if len(sys.argv) > 3 else {}
    print(f'{len(dos)} Dossiers, {len(rec)} Recherchen')
    for tid, r in sorted(rec.items()):
        st = r.get('stand')
        flag = '' if st in STAND else '  << stand unbekannt'
        t = them.get(tid, {})
        print(f'  {tid}: stand={st} urteil={r.get("urteil")} nq={r.get("nq")} korr={r.get("korrekturen")} '
              f'themenstatus={t.get("status")}{flag}')
    bad = 0
    for tid, d in sorted(dos.items()):
        P, W = check_dossier(tid, d, rec.get(tid))
        print(f'\n== {tid}: {d.get("titel")}  [{d.get("urteil")}]  '
              f'{len(d.get("quellen") or [])} Quellen, {len(d.get("check") or [])} Checks')
        gel = {}
        for q in d.get('quellen') or []:
            gel[q.get('gelesen')] = gel.get(q.get('gelesen'), 0) + 1
        print('   gelesen:', gel)
        for p in P:
            print('   FEHLER', p)
        for w in W:
            print('   ansehen', w)
        bad += len(P)
    print(f'\nFEHLER gesamt: {bad}')


if __name__ == '__main__':
    main()
