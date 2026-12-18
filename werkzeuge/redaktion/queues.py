"""Warteschlangen von Fakten und Skript aus DB-Dumps nachrechnen.
Aufruf: python3 -I queues.py <themen> <recherchen> <skripte>"""
import json, sys
def load(p):
    out = {}
    for line in open(p, encoding='utf-8'):
        i = line.find('{"')
        if i < 0: continue
        try: o = json.loads(line[i:])
        except Exception: continue
        if isinstance(o, dict) and 'id' in o and isinstance(o.get('data'), dict): out[o['id']] = (o['data'], o.get('updatedAt'))
    return out
T, R, K = (load(p) for p in sys.argv[1:4])
S = lambda x: str(x or '')
from collections import Counter
print('Themen:', len(T), dict(Counter(t[0].get('status') for t in T.values())))
print('Recherchen:', len(R), dict(Counter(r[0].get('stand') for r in R.values())))
print('Skripte:', len(K), dict(Counter(k[0].get('stand') for k in K.values())))
for rid, (r, up) in sorted(R.items()):
    if r.get('stand') != 'fertig': print('  Recherche nicht fertig:', rid, r.get('stand'), r.get('titel'), 'aktualisiert', r.get('aktualisiert'), 'DB', up)
fq = []
for tid, (t, _) in T.items():
    r = R.get(tid, (None,))[0]
    if r and r.get('stand') == 'wunsch' and t.get('status') != 'verborgen': fq.append((tid, 'a')); continue
    if t.get('status') != 'freigegeben': continue
    if not r or r.get('stand') in ('fehler', 'laeuft'): fq.append((tid, 'b')); continue
    if S(t.get('aktualisiert')) > S(r.get('aktualisiert')): fq.append((tid, 'c'))
print('\nFakten-Warteschlange:', len(fq))
for tid, why in fq: print(f'  {why}) {tid} {T[tid][0].get("titel")}')
sq_new, sq_old = [], []
for tid, (t, _) in T.items():
    r = R.get(tid, (None,))[0]
    if t.get('status') != 'freigegeben' or not r or r.get('stand') != 'fertig': continue
    if S(t.get('aktualisiert')) > S(r.get('aktualisiert')): continue
    k = K.get(tid, (None,))[0]
    if k and k.get('stand') == 'wunsch': sq_new.append((tid, 'a')); sq_old.append((tid, 'a')); continue
    if not k or k.get('stand') in ('fehler', 'laeuft'): sq_new.append((tid, 'b')); sq_old.append((tid, 'b')); continue
    if S(r.get('aktualisiert')) > S(k.get('aktualisiert') or k.get('dossier')): sq_new.append((tid, 'c'))
    if S(r.get('aktualisiert')) > S(k.get('dossier')): sq_old.append((tid, 'c-alt'))
print('\nSkript-Warteschlange mit neuer Regel c):', len(sq_new))
for tid, why in sq_new: print(f'  {why}) {tid} {T[tid][0].get("titel")}')
print('Mit der alten, fehlerhaften Regel wären es:', len(sq_old))
