# probe.sh fN altname [t1,t2,…] – Zeichnung mit geschätzten Zeiten messen, ohne das laufende Projekt anzufassen
cd /home/user/film/en; python3 bauen.py $1 | tail -1; T=probe_$2/web; mkdir -p $T probe_$2/pruefung; cp -r ../werkstatt/animation/engine/* $T/; cp cells_$2.js $T/cells.js
python3 - $2 <<'P'
import json,sys
d=json.load(open(f'text_{sys.argv[1]}.json')); a=d['aufbau']; t=.2; seg=[]; ps=None
for z in d['zeilen']:
    if ps is not None: t+= .6 if z['scene']!=ps else .25
    ps=z['scene']; s=t; o=[]
    for w in z['text'].replace('*','').split(): dt=.12+.04*len(w); o.append([w,round(t,3),round(t+dt,3)]); t+=dt
    seg.append(dict(id=z['id'],scene=z['scene'],start=s,end=round(t,3),words=o)); t+=z.get('hold',0)
W=f'probe_{sys.argv[1]}/web'; open(W+'/timing.js','w').write('window.TIMING='+json.dumps({'total':t+2.4,'segments':seg}))
open(W+'/config.js','w').write(f"window.ROWS={a['rows']};window.NSEC={a['nsec']};window.OUTRO_ID='{a['outro']}';window.CTA_ID='{a['cta']}';window.DISC='For education only · not medical advice';window.LANG='en';")
P
cd $T; timeout 110 node pruefen.js --out ../pruefung | cut -c1-220
