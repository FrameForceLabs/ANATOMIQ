#!/usr/bin/env python3
"""Gleicht PubMed-/PMC-Links der Dossiers mit dem echten Titel der Seite ab.

Aufruf: python3 -I check_pubmed.py <dossiers.txt>
Nur pubmed.ncbi.nlm.nih.gov, pmc.ncbi.nlm.nih.gov und www.ncbi.nlm.nih.gov werden abgerufen.
"""
import html
import json
import re
import subprocess
import sys
import time
from difflib import SequenceMatcher
from urllib.parse import urlparse

HOSTS = {'pubmed.ncbi.nlm.nih.gov', 'pmc.ncbi.nlm.nih.gov', 'www.ncbi.nlm.nih.gov'}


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


def page_title(url):
    r = subprocess.run(['curl', '-sSL', '-m', '25', '-A', 'Mozilla/5.0 (compatible; fact-check)', url],
                       capture_output=True, text=True)
    s = r.stdout
    m = re.search(r'<meta name="citation_title" content="([^"]*)"', s) or re.search(r'<title>(.*?)</title>', s, re.S)
    year = re.search(r'<meta name="citation_(?:publication_)?date" content="(\d{4})', s)
    return (html.unescape(m.group(1)).strip() if m else ''), (int(year.group(1)) if year else None), len(s)


def norm(s):
    return re.sub(r'[^a-z0-9 ]', ' ', s.lower())


def main():
    dos = load(sys.argv[1])
    for tid, d in sorted(dos.items()):
        print(f'\n== {tid}: {d.get("titel")}')
        for q in d.get('quellen') or []:
            u = q.get('u') or ''
            h = urlparse(u).hostname
            if h not in HOSTS:
                print(f'   [{q.get("n")}] (nicht prüfbar: {h}) {q.get("t")}')
                continue
            t, y, n = page_title(u)
            time.sleep(float(__import__("os").environ.get("PAUSE","0.4")))
            if not t:
                print(f'   [{q.get("n")}] KEIN TITEL ({n} Bytes) {u}')
                continue
            # Kurztitel des Agenten enthaelt oft "Autor et al., Kurztitel, Journal Jahr"
            sim = max(SequenceMatcher(None, norm(part), norm(t)).ratio() for part in [q.get('t') or ''] + (q.get('t') or '').split(','))
            words = set(w for w in norm(q.get('t') or '').split() if len(w) > 4)
            hit = sum(1 for w in words if w in norm(t))
            ok = 'OK ' if (sim > 0.5 or (words and hit / len(words) >= 0.4)) else '?? '
            yj = '' if (y is None or q.get('jahr') in (y, y - 1, y + 1)) else f'  JAHR {q.get("jahr")} vs {y}'
            print(f'   [{q.get("n")}] {ok}{q.get("t")}\n        -> {t[:150]}{yj}')


if __name__ == '__main__':
    main()
