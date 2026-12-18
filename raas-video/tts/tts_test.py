import wave, time, sys
from piper_tts import PiperVoice, SynthesisConfig
M="/home/user/raas-video/models/vits-piper-de_DE-thorsten-high/de_DE-thorsten-high.onnx"
v=PiperVoice.load(M)
txt=sys.argv[1]; out=sys.argv[2]; ls=float(sys.argv[3]) if len(sys.argv)>3 else 1.0
t=time.time()
with wave.open(out,"wb") as w:
    v.synthesize_wav(txt,w,syn_config=SynthesisConfig(length_scale=ls))
with wave.open(out) as w: d=w.getnframes()/w.getframerate(); sr=w.getframerate()
print(sr, round(d,2),"s gen",round(time.time()-t,2))
print(v.phonemize(txt))
