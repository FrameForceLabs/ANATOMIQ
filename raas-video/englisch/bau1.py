# baut Folge 1 (RAAS): eigene alte Engine, hier als Projekt-Zeichnung in einer einzigen cells.js, dazu eine passende engine.js
import json,re,sys,os
sys.path.insert(0,"/home/user/film/en"); from texte import LIT
import f1 as M
R="/home/user/anatomiq/raas-video"; tid="p-raas-en"; EN="/home/user/film/en"; DL=f"{EN}/dl_raas"
def w(p,o): os.makedirs(os.path.dirname(p),exist_ok=True); json.dump(o,open(p,"w",encoding="utf-8"),ensure_ascii=False,indent=1)
v=json.load(open(f"{R}/kanal/videos.json")); v=v if isinstance(v,list) else v["videos"]; spec=next(x for x in v if x["id"]=="raas")
TQ=["ESH guidelines, arterial hypertension, 2023","ESC guidelines, elevated blood pressure and hypertension, 2024","ONTARGET 2008, N Engl J Med","ALTITUDE 2012, N Engl J Med","RALES 1999, N Engl J Med","EMPHASIS-HF 2011, N Engl J Med","Lapi et al. 2013, BMJ (triple whammy)"]
Q=[{"n":i+1,"t":TQ[i],"u":s["u"],"art":"studie"} for i,s in enumerate(spec["sources"])]
B=[("ACE-Hemmer oder Sartan plus Diuretikum gehört zu den bevorzugten Startkombinationen, möglichst in einer Tablette.","ESH 2023, ESC 2024",[1,2]),("ACE-Hemmer plus Sartan brachte keinen Zusatznutzen, aber mehr Hyperkaliämie, Hypotonie und Nierenprobleme.","ONTARGET 2008: 25.620 Patienten, median 56 Monate; Endpunkt CV-Tod, Infarkt, Schlaganfall, Herzinsuffizienz-Hospitalisierung",[3]),("Aliskiren zusätzlich zu ACE-Hemmer oder Sartan wird nicht empfohlen.","ALTITUDE 2012 vorzeitig abgebrochen",[4]),("MRA zusätzlich zum RAS-Blocker senkt bei Herzinsuffizienz mit reduzierter Pumpfunktion die Sterblichkeit.","RALES 1999: relatives Risiko 0,70, Gesamtmortalität −30 %; EMPHASIS-HF 2011",[5,6]),("RAS-Blocker plus Diuretikum plus NSAR erhöht die Rate akuter Nierenschäden.","Lapi 2013: RR 1,31; in den ersten 30 Tagen RR 1,82",[7])]
dos={"urteil":"belegt","fazit":"Übernommen aus der deutschen Folge 1.","kernbotschaft":spec["hook"],"befunde":[{"aussage":a,"beleg":b,"status":"belegt","q":q} for a,b,q in B],"quellen":Q,"thema":tid,"titel":M.THEMA,"aktualisiert":"2026-12-22T17:00:00.000Z","check":[],"zahlen":[],"ablauf":[],"mythen":[],"grenzen":["Keine Therapieempfehlung, keine Dosierungen."],"bildideen":[],"offen":[]}
w(f"{DL}/dossiers/{tid}.json",dos); os.makedirs(f"{DL}/agenten",exist_ok=True)
w(f"{DL}/themen/{tid}.json",{"titel":M.THEMA,"hook":M.ZEILEN[0][1].replace("*",""),"warum":"Englische Fassung der ersten Folge, auf den Takt deines Songs gelegt. Die deutsche Fassung bleibt erhalten.","punkte":[],"kategorie":"Medikamente","evidenz":"stark","quellen":[{"t":q["t"],"u":q["u"]} for q in Q],"status":"freigegeben","folge":"01","sprache":"en","musik":{x:y for x,y in M.MUSIK.items() if x!="anker"}})
sc=lambda i:"abcdefghi".index(i[0])
w(f"{EN}/text_raas.json",{"sprache":"en","videotitel":M.TITEL,"zeilen":[{"id":a,"scene":sc(a),"text":b,"q":c} for a,b,c in M.ZEILEN],"szenen":[{"scene":n,"kapitel":x,"bild":"wie in der deutschen Folge"} for n,x in enumerate(M.KAPITEL)],"quellen":[{k:q[k] for k in "ntu"} for q in Q],"beschreibung":M.TEXT,"hashtags":M.TAGS,"vorsicht":dos["grenzen"],"aussprache":[],"musik":M.MUSIK,"aufbau":{"rows":5,"nsec":9,"outro":"i1","cta":"i2"}})
L={z[0]:z[1].replace("*","").split() for z in M.ZEILEN}; fehlt=[]; benutzt=set()
AK={i:dict(d) for i,d in M.ANKER.items()}
for i,d in AK.items():
    for k,x in list(d.items()):
        if not any(x in y for y in L[i]): fehlt.append(f"Wort {x} fehlt in {i}")
        if k in M.BILD: d.setdefault(M.BILD[k],x)
CODE=dict(getattr(M,"CODE1",{}))
def uebersetze(name,s):
    def lit(m):
        q=m.group(0)[0]; t=next(x for x in m.groups() if x is not None)
        if name=="scenes1.js" and t=="Sympathikus": return m.group(0)
        if t in M.BILD: benutzt.add(t); n=M.BILD[t]; return q+(n.replace("'","’") if q=="'" else n)+q
        return m.group(0)
    s="\n".join(l if l.strip().startswith("//") else LIT.sub(lit,l) for l in s.split("\n"))
    for a,b in CODE.get(name,[]):
        if a not in s: fehlt.append(f"CODE {name}: {a[:70]}")
        s=s.replace(a,b)
    return s
S={n:uebersetze(n,open(f"{R}/web/{n}",encoding="utf-8").read()) for n in ["organs.js","scenes1.js","scenes2.js","scenes3.js","main.js"]}
s=S["main.js"]
W0="const s = SEG[id]; let c = 0; for (const w of s.words) { if (w[0].includes(word))"
assert s.count(W0)==2; s=s.replace(W0,"word = (AK[id] || {})[word] || word; "+W0); s=s.replace("const SEG = {};","const AK = "+json.dumps(AK,ensure_ascii=False)+";\nconst SEG = {};",1)
X0="const s = SEG[id]; let c = 0; for (const w of s.words) { if (w[0].replace("; assert s.count(X0)==1; s=s.replace(X0,"word = (AK[id] || {})[word] || word; "+X0)
s=re.sub(r"(?m)^const DRUG = .*$","const DRUG = /^(Beta|blockers?|Aliskiren|aliskiren|ACE|inhibitors?|ramipril|[Ss]artans?|candesartan|MRAs?|Mineralocorticoid|antagonists|spironolactone|[Dd]iuretics?|furosemide|Thiazides|thiazides|hydrochlorothiazide|Potassium-sparing|amiloride|RAS|painkillers|ibuprofen|diclofenac|drugs|Loop)$/;",s)
s=re.sub(r"(?m)^const PHYS = .*$","const PHYS = /^([Rr]enin|renin-angiotensin-aldosterone|[Aa]ngiotensin|angiotensinogen|aldosterone|[Bb]radykinin|RAAS|AT1|receptors?|macula|densa|juxtaglomerular|kidneys?|sodium|potassium|Potassium|channels|cotransporter|prostaglandins|ADH|glomerulus|arterioles?|endothelium|two|one)$/;",s)
s=re.sub(r"(?m)^const WARN = .*$","const WARN = /^(cough|angioedema|high|low|failure|triple|whammy|not|no|collapses|loss|Neither|careful)$/;",s)
assert "word.replace" not in s
# Blenden enden kurz vor der neuen Szene, also auf dem Takt; Anzahl Blätter stimmt mit den Szenen überein
a="sc.tIn = i === 0 ? 0 : E(SCENES[i - 1].segs[SCENES[i - 1].segs.length - 1]) + .15;"; assert a in s
s=s.replace(a,"sc.tIn = i === 0 ? 0 : Math.max(E(SCENES[i - 1].segs[SCENES[i - 1].segs.length - 1]) + .02, S(sc.segs[0]) - .6);").replace("const WIPE = .9;","const WIPE = .7;")
s=s.replace("window.TOTAL = TM.total;","window.TOTAL = TM.total; ton();")
s+="""
// Töne: Blende je Szene, dazu Akzente, wenn der Song einsetzt
function ton() {
  const q = window.SFX = []; const add = (t, type, gain, d) => q.push({ t: Math.max(0, t), type, gain, dur: d || null });
  add(.02, 'boom', .8); SCENES.forEach((sc, i) => { if (i) { add(sc.tIn, 'whoosh', .8, WIPE); add(S(sc.segs[0]) - .05, 'tick', .6); } });
  if (TM.takt && TM.takt.einsatz) add(TM.takt.einsatz, 'boom', .8);
  add(W('e5', 'cough') - .05, 'tick', .7); add(W('g6', 'not') - .05, 'stamp', .8); add(W('h7', 'failure') - .05, 'stamp', .9); add(S('i2') - .05, 'chime', .8);
}
"""
S["main.js"]=s
DE=re.compile(r"[äöüÄÖÜß„]|\b(und|der|die|das|mit|nicht|kein|im|am|bei|nach|zu|von|oder|aus|ohne|mehr|nur|ist|Leber|Blut|Niere|Zelle|Enzym|Rezeptor|Hemmer|weniger|Spiegel|Sammelrohr|Tubulus|Druck|Kochsalz|Kalium|Aldosteron|Diuretik\w*|Sartane|Thiazid|Hemmung|Wirkung)\b|(rezeptor|hemmer|verlust|gefäß)")
for n in S:
    for k,l in enumerate(S[n].split("\n"),1):
        if l.strip().startswith("//") or l.startswith("const AK"): continue
        l=re.sub(r"\bW[EX]?\('\w+',\s*'[^']*'","",l)
        for m in LIT.finditer(l.split(" // ")[0]):
            t=next(x for x in m.groups() if x is not None)
            if DE.search(t) and not (n=="scenes1.js" and t in("Druck","Kochsalz")): fehlt.append(f"DEUTSCH {n}:{k}: {t}")
fehlt+=["BILD unbenutzt: "+t for t in M.BILD if t not in benutzt]
os.makedirs(f"{EN}/web_raas",exist_ok=True)
for n in S: open(f"{EN}/web_raas/{n}","w",encoding="utf-8").write(S[n])
open(f"{EN}/web_raas/lib.js","w").write(open(f"{R}/web/lib.js").read())
print(sum(len(z[1].split()) for z in M.ZEILEN),"Wörter"); print("\n".join(dict.fromkeys(fehlt)) or "ALLES ÜBERSETZT")
# ---- Projekt-Dateien: cells.js (Zeichnung), engine.js (alte Engine), index.html, pruefen.js mit anderen Bildgrenzen
ENG="/home/user/film/werkstatt/animation/engine"; W=f"{EN}/web_raas"
cells="// Folge 1 (English): RAAS. Zeichnung und Engine der deutschen Folge, übersetzt; Zeiten auf dem Takt (148 bpm).\n"+S["organs.js"]+"\n"+"\n".join(S[n] for n in ["scenes1.js","scenes2.js","scenes3.js"])
open(f"{W}/cells.js","w",encoding="utf-8").write(cells)
e=S["main.js"]
e=e.replace("window.TOTAL = TM.total; ton();","""window.TOTAL = TM.total; ton();
  // für pruefen.js: jede Szene ist eine Tafel
  window.CELLS = SCENES.map((sc, i) => ({ code: 'P' + (i + 1), title: sc.title, box: [0, i * 4000, 1080, i * 4000 + 1920], g: sc.g, tag: sc.g.firstElementChild, A: sc.A }));
  window.KAMERA = SCENES.map(sc => sc.tIn);
  window.camAt = t => { let k = 0; SCENES.forEach((sc, i) => { if (t >= sc.tIn) k = i; }); return { cx: 540, cy: k * 4000 + 960 + (k && t < SCENES[k].tIn + WIPE ? 900 * (t - SCENES[k].tIn) : 0), s: 1 }; };""")
e=e.replace("const cap = G(stage, { id: 'cap' });","const cap = G(G(stage, { id: 'hud' }), { id: 'cap' });")
open(f"{W}/engine.js","w",encoding="utf-8").write(e)
h=open(f"{ENG}/index.html").read(); h="\n".join(l for l in h.split("\n") if "kit" not in l or "script" not in l); open(f"{W}/index.html","w").write(h)
p=open(f"{ENG}/pruefen.js").read()
for a,b in [("Y0 = 286, Y1 = 1156","Y0 = 60, Y1 = 1402"),("Math.max(...ys) - 924","Math.max(...ys) - 1402"),("Math.max(...xs) - 1044","Math.max(...xs) - 1050")]:
    assert a in p,a; p=p.replace(a,b)
open(f"{W}/pruefen.js","w").write(p)
for n in ["organs.js","scenes1.js","scenes2.js","scenes3.js","main.js"]: os.remove(f"{W}/{n}")
if os.path.exists(f"{W}/lib.js"): os.remove(f"{W}/lib.js")
