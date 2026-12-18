import json, re, wave, numpy as np, sys
from piper_tts import PiperVoice, SynthesisConfig
B="/home/user/raas-video"
v=PiperVoice.load(f"{B}/models/vits-piper-de_DE-thorsten-high/de_DE-thorsten-high.onnx")
LS=float(sys.argv[1]) if len(sys.argv)>1 else 0.95
REPL=[
 (r"\bRAS-Blocker","Ras-Blocker"),
 (r"Renin-Angiotensin-Aldosteron-System","[[ reːnˈiːn aŋɡioːtɛnzˈiːn aldɔsteːrˈoːn ]]-System"),
 (r"Reninfreisetzung","[[ reːnˈiːnfraɪzɛtsʊŋ ]]"),
 (r"Angiotensin-Konversionsenzym","[[ aŋɡioːtɛnzˈiːn ]]-Konversionsenzym"),
 (r"Angiotensinogen","[[ aŋɡioːtɛnziːnoːɡˈeːn ]]"),
 (r"Angiotensin II","[[ aŋɡioːtɛnzˈiːn ]] zwei"),(r"Angiotensin I\b","[[ aŋɡioːtɛnzˈiːn ]] eins"),
 (r"\bAngiotensin\b","[[ aŋɡioːtɛnzˈiːn ]]"),(r"\bRenin\b","[[ reːnˈiːn ]]"),
 (r"\bAldosteron\b","[[ aldɔsteːrˈoːn ]]"),
 (r"ADH-","A-D-H-"),(r"Endothel","Endotheel"),(r"25\.000","fünfundzwanzigtausend"),(r"„Triple Whammy“","Trippel-Wämmi"),
 (r"Spironolacton","[[ ʃpiːroːnoːlaktˈoːn ]]"),(r"Bradykinin","[[ bradyːkiːnˈiːn ]]"),(r"Glomerulus","[[ ɡloːmˈeːruːlʊs ]]"),
 (r"Hydrochlorothiazid","Hydroklorothiazid"),(r"Schleifendiuretika","Schleifen[[ diːuːrˈeːtiːkaː ]]"),(r"Diuretika","[[ diːuːrˈeːtiːkaː ]]"),(r"Diuretikum","[[ diːuːrˈeːtiːkʊm ]]"),
 (r"Arteriolen","[[ aɾteːrjˈoːlən ]]"),(r"Arteriole","[[ aɾteːrjˈoːlə ]]"),(r"Aliskiren","[[ aːlɪskˈiːrən ]]"),
 (r"Kotransporter","[[ koːtranspˈɔɾtɜ ]]"),(r"Hyperkaliämie","[[ hyːpɜkaːliːɛːmˈiː ]]"),(r"Ibuprofen","[[ iːbuːproːfˈeːn ]]"),
 (r"Diclofenac","[[ diːkloːfeːnˈak ]]"),(r"Angioödem","[[ aŋɡioːøːdˈeːm ]]"),(r"ONTARGET","Onn-Target"),
 (r"Fibrose","[[ fiːbrˈoːzə ]]"),(r"Betablocker","[[ bˈeːːtaː ]]-Blocker"),(r"Sympathikus","[[ zʏmpˈaːtiːkʊs ]]"),
 (r"Antagonisten","[[ antaɡoːnˈɪstən ]]"),(r"Kaliumsparende","Kalium-sparende"),(r"Zusatznutzen","[[ tsˈuːzatsnʊtsən ]]"),
 (r"Filtrationsdruck","[[ fɪltratsjˈoːnsdrʊk ]]"),(r" – ",", ")]
def say(t):
    for a,b in REPL: t=re.sub(a,b,t)
    return t
SR=22050
def synth(t):
    chunks=[]
    for ch in v.synthesize(t,syn_config=SynthesisConfig(length_scale=LS)):
        chunks.append(ch.audio_float_array)
    a=np.concatenate(chunks)
    # trim silence
    thr=0.01; idx=np.where(np.abs(a)>thr)[0]
    s=max(0,idx[0]-int(0.05*SR)); e=min(len(a),idx[-1]+int(0.06*SR))
    return a[s:e]
def wcount(w):
    ph=sum(v.phonemize(w),[]) if w.strip() else []
    return max(1,len([p for p in ph if p not in "ˈˌ "]))

# ---- best-of-N selection for critical sentences (Whisper round-trip as judge)
import difflib
BEST={"c3","e2","e3","e4","e6","g2","g4","g6"}
ALT={"e2":["Betablocker drosseln die [[ reːnˈiːnfraɪzɛtsʊŋ ]]."],
     "e6":["[[ zarrtˈaːnə ]] wie [[ kandeːzarrtˈaːn ]] blockieren den AT1-Rezeptor."]}
_rec=None
def asr(a):
    global _rec
    if _rec is None:
        import sherpa_onnx
        M=f"{B}/models/sherpa-onnx-whisper-small"
        _rec=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=f"{M}/small-encoder.int8.onnx",decoder=f"{M}/small-decoder.int8.onnx",tokens=f"{M}/small-tokens.txt",language="de",task="transcribe",num_threads=4)
    pad=np.zeros(int(.25*SR),np.float32); st=_rec.create_stream(); st.accept_waveform(SR,np.concatenate([pad,a.astype(np.float32),pad])); _rec.decode_stream(st); return st.result.text.strip()
def norm(x): return re.sub(r"\s+"," ",re.sub(r"[^a-z0-9äöüß ]"," ",x.lower().replace("-"," "))).strip()
def score(hyp,ref):
    r=difflib.SequenceMatcher(None,norm(hyp),norm(ref)).ratio()
    if "satan" in norm(hyp): r-=.25
    return r
def synth_best(sid,cap,sy,k=6):
    opts=[sy]+ALT.get(sid,[]); best=None
    for j in range(k):
        cand=opts[j%len(opts)]; a=synth(cand); h=asr(a); sc=score(h,cap)
        if best is None or sc>best[0]: best=(sc,a,cand,h)
    print(f"   best {best[0]:.2f}: {best[3]}")
    return best[1],best[2]
import os
CD=f"{B}/tts/cache"; os.makedirs(CD,exist_ok=True)
REDO=set(sys.argv[2].split(",")) if len(sys.argv)>2 else None
KB={"g4":10}
script=json.load(open(f"{B}/tts/script.json"))
out=[]; t=0.8; prev_scene=0; audio=[np.zeros(int(t*SR),dtype=np.float32)]
for i,s in enumerate(script):
    if s["scene"]!=prev_scene:
        gap=1.0; audio.append(np.zeros(int(gap*SR),dtype=np.float32)); t+=gap; prev_scene=s["scene"]
    elif i>0:
        gap=0.38 if script[i-1]["cap"].rstrip().endswith((".", "!", "?")) else 0.28
        audio.append(np.zeros(int(gap*SR),dtype=np.float32)); t+=gap
    sy=say(s["cap"]); cf=f"{CD}/{s['id']}.npy"
    if REDO is not None and s["id"] not in REDO and os.path.exists(cf):
        a=np.load(cf); sy=json.load(open(cf[:-4]+".json"))["say"]
    elif s["id"] in BEST: a,sy=synth_best(s["id"],s["cap"],sy,k=KB.get(s["id"],6))
    else: a=synth(sy)
    np.save(cf,a); json.dump({"say":sy},open(cf[:-4]+".json","w"),ensure_ascii=False)
    d=len(a)/SR
    words=s["cap"].split()
    wc=[wcount(re.sub(r"[^\wäöüÄÖÜß\-]","",w).replace("-"," ")) + (3 if w.endswith((",",":","–")) else 0) for w in words]
    tot=sum(wc); acc=0; wt=[]
    for w,c in zip(words,wc):
        wt.append([w, round(t+d*acc/tot,3), round(t+d*(acc+c)/tot,3)]); acc+=c
    out.append(dict(id=s["id"],scene=s["scene"],cap=s["cap"],say=sy,start=round(t,3),end=round(t+d,3),words=wt))
    audio.append(a.astype(np.float32)); t+=d
    print(f'{s["id"]} {d:5.2f}s  @{out[-1]["start"]:6.2f}  {sy[:70]}')
audio.append(np.zeros(int(3.0*SR),dtype=np.float32)); t+=3.0
full=np.concatenate(audio)
with wave.open(f"{B}/audio/voice.wav","wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(full,-1,1)*32767).astype(np.int16).tobytes())
json.dump(dict(total=round(t,3),segments=out),open(f"{B}/tts/timing.json","w"),ensure_ascii=False,indent=1)
print("TOTAL",round(t,2))
