# videos.json aus Texten, fertigen Dateien und assets.json (nr -> url) bauen
import json,re,glob,os,subprocess,base64
S='/tmp/claude-0/s/915389414794/scratchpad';G=S+'/galerie';R='/home/user/ANATOMIQ'
texte={};titel={};teil_nr={}
caps=open(S+'/caps.txt').read()
for m in re.finditer(r'\*\*Video (\d+): (.+?)\*\*\n```\n(.*?)\n```',caps,re.S):
    texte[int(m[1])]=m[3].strip();titel[int(m[1])]=m[2]
for f in ['IDEEN_GESCHICHTEN_2.md','IDEEN_GESCHICHTEN_3.md']:
    for block in re.split(r'\n(?=## Folge \d)',open(R+'/'+f).read()):
        h=re.match(r'## Folge (\d+): (.+)',block)
        if not h or '### Bildunterschrift' not in block: continue
        n=int(h[1]);titel[n]=h[2].strip()
        b=block.split('### Bildunterschrift',1)[1].split('\n## ')[0].split('\n### ')[0]
        z=[re.sub(r'^>\s?','',l).replace('`','').strip() for l in b.strip().split('\n') if l.strip() not in('```','---')]
        texte[n]=re.sub(r'\n{3,}','\n\n','\n'.join(z)).strip()
# Folgen ab 33: '### 33 Titel' im Abschnitt Bildunterschriften, fertige Videos mit Song im Ordner musik
teil=open(R+'/IDEEN_GESCHICHTEN_4.md').read().split('## Bildunterschriften',1)[1]
for m in re.finditer(r'### (\d+) ([^\n]+)\n(.*?)(?=\n### |\Z)',teil,re.S): titel[int(m[1])]=m[2].strip();texte[int(m[1])]=m[3].strip()
for b in re.split(r'\n(?=## \d+ )',open(R+'/IDEEN_GESCHICHTEN_5.md').read()+'\n'+open(R+'/IDEEN_GESCHICHTEN_6.md').read()):
    m=re.match(r'## (\d+) ([^\n]+)',b)
    t=re.search(r'^Serie „[^“]+“, Teil (\d+)\.',b,re.M)
    if t: teil_nr[int(m[1])]=int(t[1])
    if m: titel[int(m[1])]=(f'Teil {int(t[1]):02d} ' if t else '')+m[2].strip();texte[int(m[1])]=re.split(r'^### \d+ Bildunterschrift\n',b,maxsplit=1,flags=re.M)[1].strip()
assets=json.load(open(G+'/assets.json')) if os.path.exists(G+'/assets.json') else {}
def datei(n):
    if n>=33:
        g=glob.glob(S+'/musik/%02d-*.mp4'%n); return g[0] if g else None
    if n==1:
        for p in [S+'/Eigentlich_01_Der_gebrochene_Arm.mp4',S+'/drive/01-gebrochener arm.mp4']:
            if os.path.exists(p): return p
    g=[p for p in glob.glob('/root/werk/folge%02d/*.mp4'%n) if re.match(r'%02d-'%n,os.path.basename(p))]
    return g[0] if g else None
out=[]
for n in range(1,201):
    p=datei(n)
    if n>=33 and str(n) not in assets: continue
    e={'nr':n,'titel':titel.get(n,'Video %d'%n),'text':texte.get(n,''),'url':assets.get(str(n)),
      'datei':('%02d-%s.mp4'%(n,titel.get(n,'video'))).replace('/','-')}
    if p:
        j=subprocess.run(['ffmpeg','-v','error','-ss','2','-i',p,'-frames:v','1','-vf','scale=180:320','-f','mjpeg','-q:v','6','-'],capture_output=True).stdout
        e['bild']='data:image/jpeg;base64,'+base64.b64encode(j).decode()
    out.append(e)
out.sort(key=lambda x:(120+teil_nr[x['nr']] if x['nr'] in teil_nr else x['nr']))   # Serie in der Reihenfolge der Teile
# Seite 1 ist mit 68 Videos voll (1 GB); ab 69 liegt alles auf Seite 2
json.dump([x for x in out if x['nr']<69],open(G+'/videos.json','w'),ensure_ascii=False,indent=0)
json.dump([x for x in out if x['nr']>=69],open(G+'/seite2/videos.json','w'),ensure_ascii=False,indent=0)
print('ohne Text:',[x['nr'] for x in out if not x['text']]);print('Dateien:')
for n in range(1,201):
    if datei(n) and str(n) not in assets: print(n,datei(n),os.path.getsize(datei(n)))
