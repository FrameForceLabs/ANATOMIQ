#!/usr/bin/env python3
"""songstart.py NN -> Name|Song|Startsekunde. Der Song startet so, dass sein Einsatz genau auf den Beginn des zweiten Satzes (nach dem Hook) fällt."""
import json, os, re, sys
O = os.path.dirname(os.path.abspath(__file__)); d = json.load(open(f'{O}/songs.json')); v = d[sys.argv[1]]
t = json.loads(re.search(r'window\.TIMING\s*=\s*(\{.*\})', open(f'{O}/folge{sys.argv[1]}/timing.js').read(), re.S).group(1))
print(v['name'], v['song'], round(max(0, d['einsatz'][v['song']] - t['segments'][2 if t['segments'][0]['id'] == 'h0' else 1]['start']), 2), sep='|')
