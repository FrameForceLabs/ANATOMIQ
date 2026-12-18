import json, sys
def load(p):
    out = {}
    for line in open(p, encoding='utf-8'):
        line = line.strip()
        if not line: continue
        o = json.loads(line)
        out[o['id']] = o
    return out
