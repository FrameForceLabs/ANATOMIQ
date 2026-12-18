#!/usr/bin/env python3
"""Ruft die Quellen-Links ausgewählter Dossiers ab und zeigt Status und Seitentitel.
Aufruf: python3 -I check_urls.py <dossiers.txt> <id> [<id> ...]"""
import html, json, re, subprocess, sys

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

def fetch(url):
    r = subprocess.run(['curl', '-sSL', '-m', '25', '-o', '-', '-w', '\n__STATUS__%{http_code} %{content_type}',
                        '-A', 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/126 Safari/537.36', url],
                       capture_output=True)
    s = r.stdout.decode('utf-8', 'replace')
    st = s.rsplit('__STATUS__', 1)[-1].strip() if '__STATUS__' in s else 'ERR'
    body = s.rsplit('__STATUS__', 1)[0]
    m = (re.search(r'<meta[^>]+name="citation_title"[^>]+content="([^"]*)"', body) or
         re.search(r'<meta[^>]+property="og:title"[^>]+content="([^"]*)"', body) or
         re.search(r'<title[^>]*>(.*?)</title>', body, re.S | re.I))
    t = html.unescape(m.group(1)).strip() if m else ''
    if 'pdf' in st.lower(): t = '(PDF)'
    return st, re.sub(r'\s+', ' ', t)[:150]

dos = load(sys.argv[1])
for tid in sys.argv[2:]:
    d = dos[tid]
    print(f'\n== {tid}: {d.get("titel")}')
    for q in d.get('quellen') or []:
        st, t = fetch(q['u'])
        print(f'  [{q["n"]}] {q.get("gelesen")}/{q.get("art")}/{q.get("jahr")}  {q["t"][:110]}')
        print(f'       {st} | {t}')
        print(f'       {q["u"][:140]}')
