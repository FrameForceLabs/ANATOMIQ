# baut aus einer alten deutschen Folge die englische Fassung: Themen-Dokument, Dossier, Sprechertext, übersetzte Zeichnung
import json,re,sys,os
sys.path.insert(0,"/home/user/film/en"); from texte import LIT
from importlib import import_module
R="/home/user/anatomiq/raas-video"; k=sys.argv[1]; M=import_module(k); alt=M.ALT; tid=f"p-{alt}-en"; DL=f"/home/user/film/en/dl_{alt}"
DB=getattr(M,"DBID",None)        # Redaktions-Folge: Dossier, Quellen und Zeichnung kommen aus der Datenbank-Kopie en/alt
def w(p,o): os.makedirs(os.path.dirname(p),exist_ok=True); json.dump(o,open(p,"w",encoding="utf-8"),ensure_ascii=False,indent=1)
if DB:
    tid=DB+"-en"; lade=lambda c: json.load(open(f"/home/user/film/en/alt/{c}/{DB}.json",encoding="utf-8")); dos=lade("dossiers"); th=lade("themen"); alttext=lade("sprechertexte"); bef=dos["befunde"]
    dos.update(thema=tid,titel=M.THEMA,aktualisiert="2026-12-22T16:30:00.000Z"); w(f"{DL}/dossiers/{tid}.json",dos)
    th.update(titel=M.THEMA,hook=M.ZEILEN[0][1].replace("*",""),warum="Englische Fassung, auf den Takt deines Songs gelegt. Die deutsche Fassung bleibt erhalten.",status="freigegeben",folge=M.FOLGE,sprache="en",musik={x:v for x,v in M.MUSIK.items() if x!="anker"},erstellt="2026-12-22T16:30:00.000Z",entschieden="2026-12-22T16:30:00.000Z"); w(f"{DL}/themen/{tid}.json",th); os.makedirs(f"{DL}/agenten",exist_ok=True)
else:
    sp=f"{R}/{alt}/kanal/spec.json"
    if not os.path.exists(sp): v=json.load(open(f"{R}/kanal/videos.json")); v=v if isinstance(v,list) else v["videos"]; spec=next(x for x in v if x["id"]==alt)
    else: spec=json.load(open(sp))
    md=open(f"{R}/{alt}/recherche_{alt}.md",encoding="utf-8").read().replace("/articles/11841810","/articles/PMC11841810")
    Q=[{"n":i+1,"t":M.QUELLEN[i],"u":s["u"].replace("/articles/11841810","/articles/PMC11841810"),"art":"studie","gelesen":"abstract"} for i,s in enumerate(spec["sources"])]; assert len(M.QUELLEN)==len(spec["sources"])
    bef=[]
    for l in md.split("\n"):
        c=[x.strip() for x in l.strip().strip("|").split("|")]
        if l.startswith("| ") and len(c)>=3 and "---" not in l and "Quelle" not in c[-1][:6] and "mm²" not in c[1] and not c[0].startswith("Gruppe"):
            qs=[q["n"] for q in Q if q["u"].split("//")[1] in l or q["u"].rstrip("/").split("/")[-1] in l]; kl=lambda x: re.sub(r"\*\*|\*","",re.sub(r"\[([^\]]*)\]\([^)]*\)",r"\1",x))
            bef.append({"aussage":kl(c[0]+(": "+c[1] if len(c)>3 else "")),"beleg":kl(" · ".join(c[2:] if len(c)>3 else c[1:])),"status":"belegt","q":qs})
    dos={"urteil":M.URTEIL,"fazit":M.FAZIT,"kernbotschaft":M.KERN,"befunde":bef,"quellen":Q,"thema":tid,"titel":M.THEMA,"aktualisiert":"2026-12-22T14:40:00.000Z","check":[],"zahlen":[],"ablauf":[],"mythen":[],"grenzen":M.GRENZEN,"bildideen":[],"offen":[]}
    w(f"{DL}/dossiers/{tid}.json",dos)
    thema={"titel":M.THEMA,"hook":M.ZEILEN[0][1].replace("*",""),"warum":"Englische Fassung einer der ersten Folgen, auf den Takt deines Songs gelegt. Die deutsche Fassung bleibt erhalten.","punkte":M.PUNKTE,"kategorie":M.KAT,"evidenz":M.EVID,"quellen":[{"t":q["t"],"u":q["u"]} for q in Q[:3]],"score":9,"status":"freigegeben","von":"redakteur","notiz":"","folge":M.FOLGE,"sprache":"en","musik":{x:v for x,v in M.MUSIK.items() if x!="anker"},"erstellt":"2026-12-22T14:40:00.000Z","entschieden":"2026-12-22T14:40:00.000Z"}
    w(f"{DL}/themen/{tid}.json",thema); os.makedirs(f"{DL}/agenten",exist_ok=True)
sc=lambda i:"habcdefg".index(i[0])
text={"sprache":"en","videotitel":M.TITEL,"zeilen":[dict({"id":z[0],"scene":sc(z[0]),"text":z[1],"q":z[2]},**({"hold":z[3]} if len(z)>3 else {})) for z in M.ZEILEN],"szenen":[{"scene":n,"kapitel":x,"bild":"wie in der deutschen Folge"} for n,x in enumerate(M.KAPITEL)],"beschreibung":M.TEXT+" For education only: no instructions, no dosing, not medical advice.","tags":M.TAGS,"aussprache":[],"vorsicht":M.GRENZEN,"musik":M.MUSIK,**({"aufbau":M.AUFBAU} if hasattr(M,"AUFBAU") else {})}
if DB: text["quellen"]=[dict(q,t=M.QUELLEN.get(q["n"],q["t"])) for q in alttext["quellen"]]; text["szenen"]=[dict(x,kapitel=M.KAPITEL[n],einblendung="") for n,x in enumerate(alttext["szenen"])]
w(f"/home/user/film/en/text_{alt}.json",text)
# Zeichnung
s=open(f"/home/user/film/en/quelle/{k}.js",encoding="utf-8").read() if DB else "\n".join(open(f"{R}/{alt}/web/{f}",encoding="utf-8").read() for f in M.CELLS)
if DB: s=re.sub(r"(?ms)^window\.(HOOK|CTA|KW) = .*?\};\n","",s)
L={z[0]:z[1].replace("*","") for z in M.ZEILEN}; fehlt=[]; benutzt=set()
def anker(m):
    f,i,q,wd,occ=m.group(1),m.group(2),m.group(3),m.group(4),m.group(5); n=M.ANKER.get(i,{}).get(wd)
    if n is None and i in L and any(wd in x for x in L[i].split()): return m.group(0)    # schon englisch gezeichnet
    if n is None: fehlt.append(f"ANKER {i} {wd}"); return m.group(0)
    if sum(n in x for x in L[i].split())<=int(occ or 0): fehlt.append(f"Wort {n} fehlt in {i}")
    return f"{f}('{i}', '{n}'"+(f", {occ}" if occ else "")+")"
s=re.sub(r"\b(WE?)\('(\w+)',\s*(')([^']+)'(?:,\s*(\d))?\)",anker,s)
def lit(m):
    q=m.group(0)[0]; t=next(x for x in m.groups() if x is not None)
    if t in M.BILD: benutzt.add(t); n=M.BILD[t]; return q+(n.replace("'","’") if q=="'" else n)+q
    return q+re.sub(r"(?<=[\d}]) %",'%',t)+q
zl=[]
for l in s.split("\n"):
    if l.strip().startswith("//"): zl.append(l); continue
    zl.append(LIT.sub(lit,l).replace("+ ' %'","+ '%'"))
s="\n".join(zl)
for a,b in M.CODE:
    if s.count(a)<1: fehlt.append("CODE "+a[:80])
    s=s.replace(a,b)
s=re.sub(r"(?m)^const crPath = .*\n","",s)      # steht schon im Baukasten (kit_bib.js)
s=M.KOPF+"\n"+s
for t in M.BILD:
    if t not in benutzt: fehlt.append("BILD unbenutzt: "+t)
DE=re.compile(r"[äöüÄÖÜß„]|\b(und|der|die|das|mit|nicht|kein|keine|im|am|auf|bei|nach|zu|von|für|oder|unter|aus|ohne|mehr|nur|ist|Leber|Blut|Herz|Muskel|Niere|Zelle|Studie|Alter|Tage|Woche|Enzym|Verordnung|Zeit|Dosis|Hkt|hoch|niedrig|gleich|schematisch|jahrelang\w*|direkt|steigt|sinkt|fällt|links|rechts|neu|alt|jung|viel|wenig|gut|schlecht|mal|ja|nein|vorher|nachher|Mann|Frau|Haut|Hormon|Eiweiss|Wert|Werte|Quelle|Tafel|Beobachtung|Fallserie|Leitlinie|unklar|offen|MYTHOS|UNKLAR|OFFEN|FEHLT|FETT|BLUT|LEBER|WASSER|MUSKEL|HERZ)\b")
for n,l in enumerate(s.split("\n"),1):
    if l.strip().startswith("//"): continue
    for m in LIT.finditer(l.split(" // ")[0]):
        t=next(x for x in m.groups() if x is not None)
        if DE.search(t) and not t.startswith('DATENBLATT KÖRPER'): fehlt.append(f"DEUTSCH {n}: {t}")
open(f"/home/user/film/en/cells_{alt}.js","w",encoding="utf-8").write(s)
print(len(bef),"Befunde",sum(len(z[1].split()) for z in M.ZEILEN),"Wörter"); print("\n".join(dict.fromkeys(fehlt)) or "ALLES ÜBERSETZT")
