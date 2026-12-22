# python3 takte.py fN  – probiert mit den echten Sprechlängen alle Kombinationen (laut-Zeile, ruhig-Zeile) durch und nennt die besten
import json,sys,re,glob; sys.path[:0]=["/home/user/film/werkstatt/stimme","/home/user/film/en"]; import takt
from importlib import import_module
M=import_module(sys.argv[1]); prj=json.load(open("/home/user/film/stand.json"))["prj"]; T=60/148*4
log=open("/home/user/film/jobs/stimme.log").read(); D={}
for i,vs,sc in re.findall(r"^\s+(\w\d) Versuch \d: asr ([\d.]+)\s+([\d.]+)s",log,re.M): D.setdefault(i,[]).append((float(vs),float(sc)))
for f in glob.glob(prj+"/tts/cache/*.json"):
    d=json.load(open(f)); D[d["id"]]=[(x["score"],x["dauer"]) for x in d["versuche"]]
Z=json.load(open(prj+"/sprechertext.json"))["zeilen"]; dur=[max(D[z["id"]])[1] for z in Z]; ids=[z["id"] for z in Z]; out=[]
for a in range(1,min(6,len(ids))):
    for q in range(a+4,len(ids)):
        for k in range(1,14):
            mu=dict(M.MUSIK,anker={ids[a]:k,ids[q]:k+32}); s,t,ende,h=takt.legen(Z,dur,mu)
            if h: continue
            i0=ids.index(ids[a]); v=max(abs(x-1) for x in t); paus=[s[i]-(s[i-1]+dur[i-1]/t[i-1]) for i in range(1,len(s))]
            out.append((round(max(paus),2),round(v,2),ids[a],ids[q],k,round(51.892-k*T,2),round(ende,1),round(k*T,2),round((k+32)*T,2)))
neu={z["id"] for i,z in enumerate(Z) if i and z["scene"]!=Z[i-1]["scene"]}
for x in sorted(out,key=lambda x:(-(x[3] in neu),x[0]+8*x[1]))[:10]: print("neue Szene" if x[3] in neu else "mitten drin",x)
print("--"); 
for x in sorted(out,key=lambda x:x[0]+8*x[1])[:8]: print(x)
