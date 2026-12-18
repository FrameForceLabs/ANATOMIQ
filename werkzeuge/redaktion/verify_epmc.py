"""Gleicht Quellen der Dossiers über Europe PMC ab (nur Artikel-Kennungen werden gesendet).
Aufruf: python3 -I verify_epmc.py <dossiers.txt> <id> [<id> ...]"""
import json, re, sys, urllib.request, urllib.parse, time
def load(p):
    out = {}
    for line in open(p, encoding='utf-8'):
        i = line.find('{"')
        if i < 0: continue
        try: o = json.loads(line[i:])
        except Exception: continue
        if isinstance(o, dict) and 'id' in o and isinstance(o.get('data'), dict): out[o['id']] = o['data']
    return out
def epmc(q):
    u = 'https://www.ebi.ac.uk/europepmc/webservices/rest/search?' + urllib.parse.urlencode({'query': q, 'format': 'json', 'pageSize': 5, 'resultType': 'lite'})
    with urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'quellencheck/1.0'}), timeout=30) as r:
        return json.load(r).get('resultList', {}).get('result', [])
D = load(sys.argv[1])
for tid in sys.argv[2:]:
    d = D[tid]; print(f'\n== {tid}: {d["titel"]}')
    for q in d['quellen']:
        u = q.get('u', ''); query = None
        m = re.search(r'pubmed\.ncbi\.nlm\.nih\.gov/(\d+)', u)
        if m: query = f'EXT_ID:{m.group(1)} AND SRC:MED'
        m = re.search(r'(PMC\d+)', u)
        if m: query = f'PMCID:{m.group(1)}'
        m = re.search(r'doi\.org/(10\.[^\s?#]+)', u)
        if m: query = f'DOI:"{m.group(1)}"'
        if not query: print(f'  [{q["n"]}] (keine Kennung) {q["t"][:70]} | {u}'); continue
        try: res = epmc(query)
        except Exception as e: print(f'  [{q["n"]}] FEHLER {e}'); continue
        if not res: print(f'  [{q["n"]}] NICHT GEFUNDEN {query} | {q["t"][:70]}'); continue
        r = res[0]
        print(f'  [{q["n"]}] {r.get("authorString","")[:40]} | {r.get("title","")[:110]} | {r.get("journalTitle","")} {r.get("pubYear","")}')
        print(f'       Dossier: {q["t"][:110]}')
        time.sleep(0.4)
