# bau_folge.py skripte/101.txt … : prüft Skripte ab Folge 101 und schreibt sprechertext.json, szenen.js, schnitt.js, songs.json und ../IDEEN_GESCHICHTEN_6.md
# Aufbau einer Datei: siehe skripte/README.md
import json,re,sys,os,glob
R=os.path.dirname(os.path.abspath(__file__)); RAUM=dict(warm='wohnzimmer',blau='still',abend='abend',nacht='nacht',gruen='garten',grau='still',rosa='wohnzimmer',tafel='still',park='garten',herbst='garten',winter='wind',see='see',sterne='nacht',strasse='strasse',stadt='nacht')
KAM=[[[540,960,1],[540,980,1.05]],[[540,1000,1.06],[540,960,1]],[[540,960,1.02],[500,980,1.07]],[[560,980,1.06],[540,960,1.01]]]
KL=re.compile(r'begriff=.*|z=[\d.]+|'+'|'.join(re.findall(r'([a-z]+)=-?\d',re.search(r'DB = dict\((.*?)\)\n',open(R+'/ton.py').read(),re.S)[1])))
SERIE='Sätze, die du nie gesagt hast'; EINSTIEG='Das hast du nie gesagt.'   # Serie ab Folge 121 (FORMAT_EIGENTLICH.md, Abschnitt 7)
js=lambda v: json.dumps(v,ensure_ascii=False)
def lies(f):
  alle=[]
  for bl in re.split(r'\n(?=# \d+)',open(f).read().strip()):
    Z=bl.strip().split('\n'); n,titel,name,song,saeule=[x.strip() for x in Z[0][2:].split('|')]; EXTRA=dict(T='teil',U='satz',O='wahl',P='kommentar'); F=dict(teil=None,satz='',wahl='',kommentar='',n=n,titel=titel,name=name,song=song,saeule=saeule,feld={},hooks=[],zeilen=[],cap=[],zahl=None,schnitt=[],f=os.path.basename(f))
    for z in Z[1:]:
      if not z.strip(): continue
      k,_,r=z.strip().partition(' ')
      if k in list('SWFVAEQ'): F['feld'][k]=r
      elif k in EXTRA: F[EXTRA[k]]=r
      elif re.fullmatch(r'\d{5}',k): form,_,h=r.partition(' '); F['hooks'].append((k,form,h))
      elif k=='C': F['cap'].append(r)
      elif k=='Z': F['zahl']=r.split('|')
      elif k[0]=='=': F['schnitt'].append((F['zeilen'][-1][0] if F['zeilen'] else 'h1',int(k[1:] or 0),r))
      else:
        t,_,o=r.partition(' >> '); hold=.35; m=re.search(r' ~([\d.]+)$',t)
        if m: hold=float(m[1]); t=t[:m.start()]
        F['zeilen'].append((k,t,hold,o))
    if F['teil']: F['zeilen'].insert(0,('h0',EINSTIEG,.35,'Welchen Satz?'))
    alle.append(F)
  return alle
def pruefe(F):
  P=[]; H=F['hooks']; T=F['teil']; z=F['zeilen'][1:] if T else F['zeilen']; su=lambda h: sum(map(int,h[0]))
  if len(H)!=10: P.append(f'{len(H)} Hooks')
  if len({h[1] for h in H})<4: P.append('unter 4 Formen')
  w=[h for h in H if h[2]==z[0][1]]
  if not w: P.append('Hook fehlt in Liste')
  elif su(w[0])<21 or min(map(int,w[0][0]))<4 or su(w[0])<max(map(su,H)): P.append('Hook zu schwach')
  alles=' '.join(x[1] for x in z)
  if len(re.findall('eigentlich',alles,re.I))!=1: P.append('eigentlich≠1')
  for i,t,h,o in z:
    if not o: P.append(i+' öffnet nichts')
    for s in re.split(r'(?<=[.!?:])\s+',t):
      if len(s.split())>12: P.append(f'{i}: {len(s.split())} Wörter')
    if len(t)>110: P.append(f'{i} lang {len(t)}')
  if set(F['feld'])!=set('SWFVAEQ'): P.append('Themenprüfung unvollständig')
  if len(re.findall('#','\n'.join(F['cap'])))!=5: P.append('Hashtags')
  b=[(i,k) for i,k,s in F['schnitt'] if 'begriff=' in s]
  if b:
    vor=0
    for i,t,h,o in z:
      if i==b[0][0]: break
      vor+=len(t.split())
    if vor<(.7 if T else .58)*len(alles.split()): P.append(f'Begriff schon bei {100*vor//len(alles.split())} %')
  if T:
    n=len(alles.split())+len(EINSTIEG.split()); w=[x.strip() for x in F['wahl'].split('|')]
    if not 80<=n<=100: P.append(f'{n} Wörter, erlaubt 80 bis 100')
    if ' Oder ' not in z[-1][1]: P.append('Endfrage lässt keine Seite wählen')
    if len(w)!=2 or max(map(len,w))>27: P.append('Wahl A/B fehlt oder zu lang')
    if not F['satz'] or len(F['satz'])>34: P.append('ungesagter Satz fehlt oder zu lang')
    if not F['kommentar']: P.append('Kommentar zum Anpinnen fehlt')
  return P,len(alles.split())
def anker(txt,i,c,W):
  def f(m):
    a=m[2]; id,_,w=(i,'',a) if '.' not in a else a.partition('.'); k='t'+a.replace('.','_')
    c[k]=[id,'ende',0] if w=='e' else [id,int(w)]
    if w!='e' and int(w)>=W[id]: print(f'  Hinweis: Wort {w} in {id} gibt es nicht, nehme das letzte ({W[id]-1})'); w=W[id]-1; c[k]=[id,w]
    return m[1]+k
  return re.sub(r'(?<=\s)([@!]|>-?\d+@)((?:[a-z]\d\.)?(?:\d+|e))(?=\s|;|$)',f,' '+txt).strip()
def baue(F):
  W={i:len(t.split()) for i,t,h,o in F['zeilen']}; sch=[]; kl=[]; st=[[None,0]]
  for nr,(i,ab,s) in enumerate(F['schnitt']):
    s=re.sub(r'(\s|^)([^\s>@]\S*?|\S*[^\s>\d@-]\S*?)@((?:[a-z]\d\.)?(?:\d+|e))(?=\s|;|$)',lambda m: m[0] if m[2][0]=='>' or KL.fullmatch(m[2]) else f'{m[1]}{m[2]} @{m[3]}',s); T=[x.strip() for x in re.split(r'(?:^|(?<=\s))\|(?=\s|$)',s)]+['']*5; kopf,wer,ding,sagt,opt=T[:5]; c={}; w=kopf.split(); sz=w[0] if w[0] in('b','bett','chat') else 'b'; d={'s':sz}
    if w[0] in('bett','chat'): w=w[1:]
    raum=RAUM.get(w[0],'still') if sz!='chat' and w else 'still'
    if sz=='chat':
      c['name'],_,c['unter']=' '.join(w).partition(','); c['unter']=c['unter'] or 'online'
      for q,m in enumerate(x for x in wer.split(';') if x.strip()):
        c[f'm{q}']=anker(m.strip(),i,c,W); a=re.search(r'@((?:[a-z]\d\.)?)(\d+)$',m.strip())
        if a and not a[1]: kl.append([[i,min(int(a[2]),W[i]-1)],'senden' if m.strip()[0]=='>' else 'nachricht',.5])
    else:
      if w: c['r']=w[0]
      if wer: c['wer']=anker(wer.replace(';',' ; '),i,c,W)
      hin,_,vor=ding.partition('//')
      if hin.strip(): c['p']=anker(hin.replace(';',' ; '),i,c,W)
      if vor.strip(): c['vorn']=anker(vor.replace(';',' ; '),i,c,W)
      if sagt:
        c['sagt']=anker(sagt.replace(';',' ; '),i,c,W)
        for a in re.findall(r'\s@(\d+)(?=\s|;|$)',sagt): kl.append([[i,min(int(a),W[i]-1)],'plopp',.35])
    zeigt=0; kam=None
    for o in opt.split():
      k,_,v=o.partition('=')
      if k=='z':
        zeigt=1
        if v: v,_,a=v.partition('@'); st.append([[i,min(int(a or ab),W[i]-1)],float(v),.6 if len(st)>1 else .05])
      elif k=='begriff': v,_,a=v.partition('@'); c['begriff']=v.replace('_',' '); c['tb']=[i,int(a or 0)]; kl.append([[i,int(a or 0)],'stempel',.45])
      elif k=='nah': x,y,*q=map(float,v.split(',')); kam=[[x,y,1.06],[x,y,q[0] if q else 1.18]]
      elif k=='weit': x,y,*q=map(float,v.split(',')); kam=[[x,y,q[0] if q else 1.18],[540,960,1]]
      elif k=='raum': raum=v
      elif '@' in k: a,_,b=k.partition('@'); b,_,l=b.partition(':'); kl.append([[i,'ende',0] if b=='e' else [i,min(int(b),W[i]-1)],a,float(l or .5)])
      else: raise SystemExit(f"{F['n']} {i}: {o} unbekannt")
    if nr: d['ab']=[i,ab]
    d['raum']=raum
    if not zeigt: d['ohne']=1
    else: c['zz']=1
    d['kam']=kam or ([[540,960,1.12],[540,960,1]] if nr==0 else KAM[nr%4]); d['c']=c; sch.append(d)
  kl.append([['k1','ende',.3],'herz',.8]); kl.sort(key=lambda q:(list(W).index(q[0][0]),999 if q[0][1]=='ende' else q[0][1]))
  D=f"{R}/folge{F['n']}"; os.makedirs(D,exist_ok=True); kz=f"// Folge {F['n']} „{F['titel']}“. Aus skripte/{F['f']} gebaut (bau_folge.py), dort ändern.\n"
  sc={k:q for q,k in enumerate(dict.fromkeys(z[0][0] for z in F['zeilen']))}
  open(D+'/sprechertext.json','w').write('{\n "titel": '+js(F['titel'])+',\n "zeilen": [\n'+',\n'.join('  '+json.dumps({'id':i,'scene':sc[i[0]],'text':t,'hold':h},ensure_ascii=False,separators=(',',':')) for i,t,h,o in F['zeilen'])+'\n ]\n}\n')
  open(D+'/szenen.js','w').write(kz+'const SZENEN = { ...BASIS };\n')
  z=F['zahl']; faden=''
  if z:
    v,u,g=(z+['','',''])[:3]; g=g or '170'; faden=f"  faden: {{ stellen: {js(st)}, zeige: v => zaehler9(v, {js(v)}, {js(u)}, {g}, {270 if u else 310}) }},\n"
  serie=''
  if F['teil']: a,b=[x.strip() for x in F['wahl'].split('|')]; serie='  serie: '+js(dict(name=SERIE,teil=int(F['teil']),satz=F['satz'],a=a,b=b))+',\n'
  open(D+'/schnitt.js','w').write(kz+"const FOLGE = {\n  anzeige: {}, ende: ['k1', 'ende', "+('2.4' if F['teil'] else '1.6')+"],\n"+serie+faden+"  schnitt: [\n"+''.join('    '+js(d)+',\n' for d in sch)+"  ],\n  klang: [\n"+''.join('    '+js(k)+',\n' for k in kl)+"  ],\n};\n")
def text(F):
  f=F['feld']; H=F['hooks']; z=F['zeilen']; T=F['teil']; g=lambda h:h[2]==z[bool(T)][1]; c='\n'.join(F['cap']).replace('\\n','\n')
  return f"## {F['n']} {F['titel']}\n\nSäule {F['saeule']}. Song: {F['song']}. Quelle/Art: {f['Q']}\n\n- Szene: {f['S']}\n- Widerspruch: {f['W']}\n- Falsche Erklärung: {f['F']}\n- Verborgene Wahrheit: {f['V']}\n- Alltagsspiegel: {f['A']}\n- Endfrage ruft ab: {f['E']}\n\n**Hooks** (Bild, Widerspruch, Betroffenheit, Warum-Frage, Kürze)\n\n"+'\n'.join(f"{'**' if g(h) else ''}{j+1}. {h[2]} ({h[1]}; {'+'.join(h[0])}={sum(map(int,h[0]))}){'**' if g(h) else ''}" for j,h in enumerate(H))+"\n\n| Satz | Öffnet |\n|---|---|\n"+'\n'.join(f'| {t} | {o} |' for i,t,h,o in z)+f""+(f"\n\nSerie „{SERIE}“, Teil {T}. Ungesagter Satz: „{F['satz']}“. Wahl: {F['wahl']}\n\nKommentar zum Anpinnen: {F['kommentar']}" if T else '')+f"\n\n### {F['n']} Bildunterschrift\n{c}\n"
if __name__=='__main__':
  bad=0
  for f in sys.argv[1:]:
    for F in lies(f):
      P,nw=pruefe(F); print(F['n'],F['titel'],nw,'Wörter',P or 'gut'); bad+=bool(P); baue(F)
  alle=sorted((F for f in glob.glob(R+'/skripte/*.txt') for F in lies(f)),key=lambda F:int(F['n'])); s=json.load(open(R+'/songs.json')); e=s.pop('einsatz')
  for F in alle: s[F['n']]={'name':F['name'],'song':F['song']}
  s['einsatz']=e; open(R+'/songs.json','w').write('{\n'+',\n'.join(f' "{k}": '+js(v) for k,v in s.items())+'\n}\n')
  open(R+'/../IDEEN_GESCHICHTEN_6.md','w').write(open(R+'/skripte/kopf.md').read()+'\n'+'\n'.join(map(text,alle))); print('Fehler:',bad)
