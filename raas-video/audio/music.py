# Generative ambient underscore: felt-piano arpeggios, warm pads, soft sub, clock ticks.
import numpy as np, json, wave
from scipy.signal import fftconvolve, butter, sosfilt
SR=44100
T=json.load(open("/home/user/raas-video/tts/timing.json"))["total"]+0.5
N=int(T*SR); L=np.zeros(N); R=np.zeros(N)
rng=np.random.default_rng(7)
BPM=88; beat=60/BPM; bar=4*beat
def mtof(m): return 440*2**((m-69)/12)
def add(sig,start,pan=0.0,gain=1.0):
    i=int(start*SR); j=min(N,i+len(sig))
    if i>=N: return
    s=sig[:j-i]*gain
    L[i:j]+=s*np.cos((pan+1)*np.pi/4); R[i:j]+=s*np.sin((pan+1)*np.pi/4)
def env_adsr(n,a,d,s,r,total):
    t=np.arange(n)/SR; e=np.ones(n)*s
    e[t<a]=t[t<a]/a
    m=(t>=a)&(t<a+d); e[m]=1-(1-s)*(t[m]-a)/d
    rel=t>total-r; e[rel]*=np.clip((total-t[rel])/r,0,1)
    return e
def pad(m,dur):
    n=int((dur+0.1)*SR); t=np.arange(n)/SR; f=mtof(m); sig=np.zeros(n)
    for det in (-0.07,0.0,0.08):
        ff=f*2**(det/12); ph=rng.random()*6.28
        for h in range(1,9):
            if ff*h>5000: break
            sig+=np.sin(2*np.pi*ff*h*t+ph*h)/(h**1.6)
    sig*=env_adsr(n,1.8,1.0,0.8,2.2,dur+0.1)*(1+0.12*np.sin(2*np.pi*0.18*t+rng.random()*6))
    return sig/6
def piano(m,dur=2.8,vel=1.0):
    n=int(dur*SR); t=np.arange(n)/SR; f=mtof(m); sig=np.zeros(n)
    B=0.00025
    for h in range(1,11):
        fh=f*h*np.sqrt(1+B*h*h)
        if fh>9000: break
        amp=(1/h**1.15)*(0.9 if h==1 else 1)*(vel**(0.5+0.15*h))
        dec=0.9/(1+0.55*(h-1))*(440/f)**0.25
        sig+=amp*np.sin(2*np.pi*fh*t)*np.exp(-t/dec)
    att=np.clip(t/0.006,0,1)
    thump=np.exp(-t/0.02)*rng.standard_normal(n)*0.04
    sos=butter(2,900,fs=SR,output='sos'); thump=sosfilt(sos,thump)
    out=(sig*att+thump)*vel
    out[-int(0.05*SR):]*=np.linspace(1,0,int(0.05*SR))
    return out*0.35
def sub(m,dur):
    n=int(dur*SR); t=np.arange(n)/SR; f=mtof(m)
    s=np.sin(2*np.pi*f*t)+0.25*np.sin(2*np.pi*2*f*t)
    return s*env_adsr(n,0.5,0.5,0.85,1.2,dur)*0.5
def tick(acc):
    n=int(0.05*SR); t=np.arange(n)/SR
    s=rng.standard_normal(n)*np.exp(-t/0.006)
    sos=butter(2,[5000,11000],btype='band',fs=SR,output='sos')
    return sosfilt(sos,s)*(0.05 if acc else 0.025)
chords=[ # bass, pad, arp
 (38,[57,60,64,65],[62,65,69,72,76,69]),
 (34,[58,62,65,69],[58,62,65,69,72,65]),
 (41,[57,60,64,67],[65,69,72,76,79,72]),
 (36,[55,60,65,67],[60,67,72,74,76,72]),
]
chord_len=2*bar
t=0.0; k=0
while t<T-1:
    bass,padn,arp=chords[k%4]
    dur=min(chord_len,T-t)
    sec = 0 if t<7 else (1 if t<70 else (2 if t<150 else (3 if t<205 else 4)))
    for i,m in enumerate(padn): add(pad(m,dur+0.6),t,pan=-0.5+i/3,gain=0.55 if sec!=4 else 0.45)
    if sec in (2,3): add(sub(bass,dur),t,gain=0.55)
    elif sec==1: add(sub(bass,dur),t,gain=0.3)
    # arpeggio: 8th notes
    step=beat/2; nsteps=int(dur/step)
    for s in range(nsteps):
        st=t+s*step
        if sec==0 and s%4!=0: continue
        if sec==4 and s%2==1: continue
        if sec==1 and s%8 in (5,7): continue
        m=arp[(s+(k%2))%len(arp)] + (12 if (sec==3 and s%8==6) else 0)
        vel=0.55+0.25*(s%4==0)+0.1*rng.random()
        add(piano(m,2.6,vel),st+rng.normal(0,0.004),pan=(0.35 if s%2 else -0.35),gain=0.5)
    if sec in (1,2,3):
        for s in range(int(dur/(beat/4))):
            add(tick(s%4==0),t+s*beat/4,pan=0.25,gain=(0.6 if sec==1 else 1.0))
    t+=chord_len; k+=1
# reverb
irn=int(3.2*SR); ti=np.arange(irn)/SR
def ir(seed):
    r=np.random.default_rng(seed).standard_normal(irn)*np.exp(-ti/0.75)
    return sosfilt(butter(1,4500,fs=SR,output='sos'),r)
irl,irr=ir(1),ir(2); irl/=np.sqrt((irl**2).sum()); irr/=np.sqrt((irr**2).sum())
wl=fftconvolve(L,irl)[:N]; wr=fftconvolve(R,irr)[:N]
L2=0.72*L+0.55*wl; R2=0.72*R+0.55*wr
# gentle highpass + fade in/out
sos=butter(2,35,btype='high',fs=SR,output='sos'); L2=sosfilt(sos,L2); R2=sosfilt(sos,R2)
fi=int(2.5*SR); fo=int(4*SR)
for ch in (L2,R2):
    ch[:fi]*=np.linspace(0,1,fi); ch[-fo:]*=np.linspace(1,0,fo)**1.5
st=np.stack([L2,R2],1); st/=np.max(np.abs(st))*1.12
with wave.open("/home/user/raas-video/audio/music.wav","wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st*32767).astype(np.int16).tobytes())
print("music", T, "s")
