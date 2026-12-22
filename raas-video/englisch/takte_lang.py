# python3 takte_lang.py fN [min-start-takt max-start-takt] – wie takte.py, aber für lange Folgen: alle Songwechsel (32 laut, 64 ruhig, 96 mittel, 128 ruhig, 136 laut) auf Zeilen legen
import json,sys,re,glob,itertools; sys.path[:0]=["/home/user/film/werkstatt/stimme","/home/user/film/en"]; import takt
from importlib import import_module
M=import_module(sys.argv[1]); prj=json.load(open("/home/user/film/stand.json"))["prj"]; T=60/148*4; A,B=(int(x) for x in (sys.argv[2:4] or (20,48)))
D={}
for f in glob.glob(prj+"/tts/cache/*.json"):
    d=json.load(open(f)); D[d["id"]]=[(x["score"],x["dauer"]) for x in d["versuche"]]
Z=json.load(open(prj+"/sprechertext.json"))["zeilen"]; ids=[z["id"] for z in Z]; dur=[max(D[i])[1] for i in ids]
neu={z["id"] for i,z in enumerate(Z) if i and z["scene"]!=Z[i-1]["scene"]}
s0,t0,ende0,_=takt.legen(Z,dur,dict(M.MUSIK,anker={ids[1]:round(s0/T)} if 0 else {})); out=[]
for K in range(A,B+1):
    W=[w-K for w in (32,64,96,128,136) if 0<w-K and (w-K)*T<ende0-4]
    nah=[]
    for w in W:   # Zeilen, die ohne Anker höchstens 7 s vom Wechsel entfernt anfangen
        c=[i for i,s in enumerate(s0) if i and abs(s-w*T)<float(sys.argv[4] if len(sys.argv)>4 else 7)]; nah.append([(ids[i],w) for i in c]+[None])
    for wahl in itertools.product(*nah):
        an=dict(x for x in wahl if x)
        if len(an)<len([x for x in wahl if x]) or not an or list(an)!=sorted(an,key=ids.index): continue
        s,t,ende,h=takt.legen(Z,dur,dict(M.MUSIK,anker=an))
        if h: continue
        v=max(abs(x-1) for x in t); p=max(s[i]-(s[i-1]+dur[i-1]/t[i-1]) for i in range(1,len(s)))
        fehlt=len(W)-len(an); alt=sum(1 for a in an if a not in neu); out.append((round(2*fehlt+.7*alt+p+8*v,2),K,round(K*T,2),{a:k for a,k in an.items()},"mitten:"+",".join(a for a in an if a not in neu),"ohne Anker:"+str(fehlt),"Pause %.1f Tempo %.2f"%(p,v),round(ende,1)))
for x in sorted(out,key=lambda x:x[0])[:12]: print(x)
