# original theme: 118 bpm, E minor rock/synth. saw bass, power chords, drums, lead, plus ring bell
import numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
S=24000;rng=np.random.default_rng(3);B=60/118
def filt(x,f,t='low',o=2): return sosfilt(butter(o,f,t,fs=S,output='sos'),x)
def saw(f,n,d=0): 
    t=np.arange(n)/S; return sum(2*((t*f*(1+k))%1)-1 for k in(-d,0,d))/3
def env(n,a=.005,r=.05):
    e=np.ones(n);A=int(a*S);R=min(int(r*S),n);e[:A]=np.linspace(0,1,A);e[-R:]*=np.linspace(1,0,R);return e
def hz(m): return 440*2**((m-69)/12)
def kick():
    n=int(.28*S);t=np.arange(n)/S;return np.sin(2*np.pi*(48*t+ 9*(1-np.exp(-t*28))))*np.exp(-t*11)
def snare():
    n=int(.25*S);t=np.arange(n)/S;return (filt(rng.normal(size=n),1200,'high')*.35+np.sin(2*np.pi*190*t)*.6*np.exp(-t*12))*np.exp(-t*15)
def hat(): 
    n=int(.06*S);return filt(rng.normal(size=n),7000,'high')*np.exp(-np.arange(n)/S*60)*.3
def bell(strikes=3,gap=.23):
    out=np.zeros(int(3.2*S))
    for i in range(strikes):
        n=int(2.4*S);t=np.arange(n)/S
        b=sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*d) for f,a,d in((880,.9,2.2),(1763,.6,3),(2380,.55,4),(3310,.35,6),(4740,.25,9)))
        k=int(i*gap*S);out[k:k+n]+=b[:len(out)-k]
    return out/np.abs(out).max()
def put(o,x,t,g=1):
    i=int(t*S);e=min(len(o),i+len(x));o[i:e]+=g*x[:e-i]
def song(bars):
    o=np.zeros(int((bars*4*B+2.5)*S));gt=o.copy()
    roots=[40,40,43,45,40,40,48,47]
    lead=[(0,76,1),(1,79,.5),(1.5,81,1.5),(3,79,1),(4,76,1),(5,74,.5),(5.5,76,2.5)]
    for b in range(bars):
        t0=b*4*B;r=roots[b%8]
        for q in range(4):
            put(o,kick() if q%2==0 else snare(),t0+q*B,.9 if q%2==0 else .8)
        put(o,kick(),t0+2.5*B,.7)
        for h in range(8):
            put(o,hat(),t0+h*B/2,.5)
            n=int(B/2*.9*S);put(o,filt(saw(hz(r-12),n)*env(n),700),t0+h*B/2,.45)
        for st,l in((0,1.5),(1.5,1),(2.5,1.4)):
            n=int(l*B*S*.95)
            x=np.tanh(3*sum(saw(hz(r+k),n,.004) for k in(12,19,24)))*env(n,r=.04);put(gt,x,t0+st*B,.2)
    for b in range(0,bars-1,2):
        if b%4==0 or bars>8:
            for s,m,l in lead:
                n=int(l*B*S);t=np.arange(n)/S
                x=filt(saw(hz(m)*1,n,.005),3500)*env(n,.01,.08);put(o,x,(b*4+s)*B,.22);put(o,x,(b*4+s)*B+.38,.07)
    tE=bars*4*B;n=int(2.3*S);x=np.tanh(3*sum(saw(hz(k),n,.004) for k in(40,52,59,64)))*np.exp(-np.arange(n)/S*1.6)
    put(gt,x,tE,.28);put(o,kick(),tE)
    o+=filt(filt(gt,3200),110,'high');o=np.tanh(o*1.1);return o/np.abs(o).max()*.8
sf.write('theme.wav',song(12),S);sf.write('sting.wav',song(1),S);sf.write('bell.wav',bell()*.5,S);sf.write('bell1.wav',bell(1)*.5,S)
