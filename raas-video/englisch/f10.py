# Folge 10 (Abnehmspritze und Krafttraining): war schon englisch. Neu: richtige Schlussfrage (gleicher Anteil, nicht gleiche Menge) und Song-Takt.
# python3 f10.py  – schreibt Thema, Dossier, Sprechertext und cells_abnehmspritze.js (statt bauen.py)
QUELLE_HINWEIS="Ausgangstext, Dossier und Thema liegen im Ordner en10 (im Repository neben dieser Datei, im Arbeitsordner eine Ebene höher)"
MUSIK={"titel":"two faced · purc","bpm":148,"start":45.41,"einsatz":4,"ruhe":36,"anker":{"a1":4,"e1":36}}
SCHLUSS="With dieting alone, the lean mass share is the *same*. Did you know that? Tell me in the comments."
if __name__=="__main__":
    import json,os
    EN=os.path.dirname(os.path.abspath(__file__)); A="abnehmspritze"; ID="n20261218-0110-06-en"; Q=next(p for p in (f"{EN}/en10",f"{EN}/../en10") if os.path.isdir(p))
    def w(p,d): os.makedirs(os.path.dirname(p),exist_ok=True); json.dump(d,open(p,"w"),ensure_ascii=False,indent=1)
    t=json.load(open(f"{Q}/sprechertext.json")); D={"":0}
    z=t["zeilen"][-1]; assert z["id"]=="f2"; z["text"]=SCHLUSS
    alt="just as much as with placebo plus lifestyle changes"; assert alt in t["beschreibung"]
    t["beschreibung"]=t["beschreibung"].replace(alt,"the same share as with placebo plus lifestyle changes"); t["musik"]=MUSIK
    t={k:v for k,v in t.items() if k not in ("woerter","dauer","lauf","aktualisiert","dossier","thema")}
    w(f"{EN}/text_{A}.json",t)
    th=json.load(open(f"{Q}/thema.json")); th["titel"]="Weight Loss Shots: What Lifting Weights Does for You"; th["musik"]={k:v for k,v in MUSIK.items() if k!="anker"}
    w(f"{EN}/dl_{A}/themen/{ID}.json",th); w(f"{EN}/dl_{A}/dossiers/{ID}.json",json.load(open(f"{Q}/dossier.json"))); os.makedirs(f"{EN}/dl_{A}/agenten",exist_ok=True)
    s=open(f"{EN}/quelle/f10.js").read()
    for a,b in [("W('f2', 'much') - .4","W('f2', 'lean') - .25"),("tL = W('f2', 'lean') - .2","tL = W('f2', 'same') - .25"),("tC = W('f2', 'comments') - .2","tC = W('f2', 'Did') - .15")]: assert s.count(a)==1,a; s=s.replace(a,b)
    open(f"{EN}/cells_{A}.js","w").write(s); print("gebaut")
