# Pista original generada por código (sin derechos de terceros).
import numpy as np, wave, sys
sr=44100; bpm=100; beat=60/bpm; bars=16; dur=bars*4*beat
t=np.arange(int(sr*dur))/sr
out=np.zeros((len(t),2))
def note(f): return 440*2**((f-69)/12)
def add(start,length,sig,pan=0.5):
    i=int(start*sr); n=min(len(sig),len(t)-i)
    out[i:i+n,0]+=sig[:n]*(1-pan); out[i:i+n,1]+=sig[:n]*pan
prog=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]]  # Am F C G
for b in range(bars):
    ch=prog[b%4]; L=4*beat; tt=np.arange(int(L*sr))/sr
    env=np.minimum(1,tt/0.3)*np.exp(-tt*0.35)
    for m in ch:
        f=note(m); s=(np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*2*f*tt+0.4))*env*0.07
        add(b*L,L,s,0.4+0.1*(m%3))
    fb=note(ch[0]-24)
    for k in range(4):
        tb=np.arange(int(beat*sr))/sr; add(b*L+k*beat,beat,np.sin(2*np.pi*fb*tb)*np.exp(-tb*3)*0.18)
    # arpegio
    for k in range(8):
        m=ch[k%3]+12; ta=np.arange(int(beat/2*sr))/sr
        add(b*L+k*beat/2,beat/2,np.sin(2*np.pi*note(m)*ta)*np.exp(-ta*9)*0.045,0.3 if k%2 else 0.7)
    for k in range(4):
        tk=np.arange(int(0.25*sr))/sr
        if k%2==0: add(b*L+k*beat,0.25,np.sin(2*np.pi*(55+60*np.exp(-tk*30))*tk)*np.exp(-tk*12)*0.35)
        else:
            nz=np.random.default_rng(b*10+k).standard_normal(len(tk)); add(b*L+k*beat,0.25,nz*np.exp(-tk*25)*0.09)
        for h in range(2):
            th=np.arange(int(0.05*sr))/sr; nz=np.random.default_rng(b*100+k*2+h).standard_normal(len(th))
            add(b*L+k*beat+h*beat/2,0.05,np.diff(np.r_[0,nz])*np.exp(-th*80)*0.03,0.6)
fade=np.ones(len(t)); fl=int(2*sr); fade[-fl:]=np.linspace(1,0,fl); fade[:int(0.5*sr)]=np.linspace(0,1,int(0.5*sr))
out*=fade[:,None]; out/=np.abs(out).max()*1.15
with wave.open(sys.argv[1],'w') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype('<i2').tobytes())
print(dur)
