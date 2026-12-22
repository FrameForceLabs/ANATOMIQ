import sys,re,json,subprocess
src=open('/home/user/film/werkstatt/redakteur.py').read()
m=re.search(r'^def geschaetzt\(.*?(?=^def |^# ---)',src,re.S|re.M).group(0)
for n in sys.argv[1:]:
    P=f'/home/user/film/n5/plan{n}'; d=json.load(open(f'{n}_text.json')); d['quellen']=json.load(open(P+'/dossier.json'))['quellen']; json.dump(d,open(P+'/sprechertext.json','w'))
    ns={'json':json,'re':re,'sys':sys,'os':__import__('os'),'math':__import__('math'),'HIER':'/home/user/film/werkstatt'}; sys.path.insert(0,'/home/user/film/werkstatt/stimme')
    try: import takt; ns['takt']=takt
    except Exception: pass
    exec(m,ns); json.dump(ns['geschaetzt'](d),open(P+'/z.json','w'))
    g=subprocess.run([sys.executable,'/home/user/film/werkstatt/animation/geruest.py','--prj',P,'--nr',n,'--force','--zeiten',P+'/z.json'],capture_output=True,text=True); print('=====',n,g.stderr[-600:])
    print('\n'.join(l[:78] for l in g.stdout.split('\n') if not l.strip().startswith('Bild')))
