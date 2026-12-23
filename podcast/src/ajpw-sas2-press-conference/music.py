# original theme for the All Japan tour show: 104 bpm, A major summer fusion (electric piano, round bass, brass section)
import numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
S=24000;rng=np.random.default_rng(8);B=60/104
filt=lambda x,f,t='low',o=2:sosfilt(butter(o,f,t,fs=S,output='sos'),x)
hz=lambda m:440*2**((m-69)/12)
def env(n,a=.005,r=.05):
    e=np.ones(n);A=max(1,int(a*S));R=max(1,min(int(r*S),n));e[:A]=np.linspace(0,1,A);e[-R:]*=np.linspace(1,0,R);return e
def ep(m,l,g=1): # electric piano
    n=int((l+.35)*S);t=np.arange(n)/S;f=hz(m);x=np.sin(2*np.pi*f*t+1.6*np.exp(-t*7)*np.sin(2*np.pi*f*14*t)*.25+.7*np.exp(-t*3)*np.sin(2*np.pi*f*t));return g*x*np.exp(-t*2.2)*env(n,.004,.3)
def brass(m,l,g=1):
    n=int(l*S);t=np.arange(n)/S;o=0
    for d in(-.004,0,.0045):
        f=hz(m)*(1+d)*(1-.03*np.exp(-t*30));ph=np.cumsum(f)/S;o=o+(2*(ph%1)-1)
    lo=filt(o,900);hi=filt(o,3600);b=np.clip(t/.07,0,1);return g*(lo*(1-b*.7)+hi*b*.6)*env(n,.02,.09)/2
def bass(m,l):
    n=int(l*S);t=np.arange(n)/S;f=hz(m);return (np.sin(2*np.pi*f*t)+.45*np.sin(4*np.pi*f*t)*np.exp(-t*6)+.2*np.sin(6*np.pi*f*t)*np.exp(-t*12))*np.exp(-t*1.6)*env(n,.004,.03)
def kick(): n=int(.25*S);t=np.arange(n)/S;return np.sin(2*np.pi*(50*t+7*(1-np.exp(-t*30))))*np.exp(-t*13)
def snare(): n=int(.22*S);t=np.arange(n)/S;return (filt(rng.normal(size=n),1500,'high')*.3+np.sin(2*np.pi*200*t)*.5*np.exp(-t*14))*np.exp(-t*16)
def hat(o=0): n=int((.18 if o else .05)*S);return filt(rng.normal(size=n),8000,'high')*np.exp(-np.arange(n)/S*(16 if o else 65))*.25
def taiko(): n=int(1.1*S);t=np.arange(n)/S;return (np.sin(2*np.pi*(62*t+5*(1-np.exp(-t*22))))*np.exp(-t*4.2)+filt(rng.normal(size=n),500)*np.exp(-t*30)*.8)
def chime(): # wind bell for the section cards
    n=int(2.6*S);t=np.arange(n)/S;return sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*d) for f,a,d in((2093,1,2),(3520,.5,3.2),(5588,.3,5),(4186,.35,3)))/2
def put(o,x,t,g=1):
    i=int(t*S)
    if i<len(o): e=min(len(o),i+len(x));o[i:e]+=g*x[:e-i]
CH=[(45,(61,64,68,71)),(42,(61,64,66,69)),(38,(61,64,66,69)),(40,(62,66,68,73)),(45,(61,64,68,71)),(47,(62,66,69,73)),(38,(61,66,69,73)),(40,(62,64,68,71))]
LEAD=[(0,76,.5),(.5,78,.5),(1,81,1.5),(3,80,.5),(3.5,78,.5),(4,76,1.5),(6,73,.5),(6.5,76,1.4),(8,78,.5),(8.5,81,.5),(9,85,1.5),(11,83,.5),(11.5,81,.5),(12,83,2.6)]
def song(bars,intro=False):
    o=np.zeros(int((bars*4*B+3)*S))
    for b in range(bars):
        t0=b*4*B;r,c=CH[b%8]
        for q in range(4): put(o,kick() if q%2==0 else snare(),t0+q*B,.85 if q%2==0 else .75)
        put(o,kick(),t0+1.5*B,.5);put(o,kick(),t0+2.5*B,.6)
        for h in range(16): put(o,hat(h%8==6),t0+h*B/4,(.7,.28,.5,.28)[h%4])
        for st,l,k in((0,.7,0),(.75,.25,12),(1.5,.45,0),(2,.45,7),(2.75,.25,12),(3,.45,10 if b%2 else 7),(3.5,.45,12)): put(o,bass(r-12+k,l*B),t0+st*B,.5)
        for st,l in((0,1.2),(1.5,.4),(2.5,1.3)):
            for m in c: put(o,ep(m,l*B),t0+st*B,.10)
    for b in range(0,bars,4):
        for s,m,l in LEAD:
            if b*4+s<bars*4:
                put(o,brass(m,l*B*.95),(b*4+s)*B,.22);put(o,brass(m-12,l*B*.95),(b*4+s)*B,.12);put(o,brass(m-5 if m not in(83,80) else m-3,l*B*.95),(b*4+s)*B,.10)
    tE=bars*4*B
    for m in(45,52,57,61,64,68,71,76): put(o,ep(m,2.2),tE,.11);put(o,brass(m,1.4),tE,.07)
    put(o,taiko(),tE,.6);o=np.tanh(o*1.05);return o/np.abs(o).max()*.8
if __name__=='__main__':
    sf.write('theme.wav',song(12),S)
    n=int(3.2*S);s=np.zeros(n)
    for t,g in((0,.9),(.42,.55),(.63,.55),(.84,1)): put(s,taiko(),t,g)
    for i,m in enumerate((69,73,76,80)): put(s,ep(m,1.8),.84+i*.05,.16);put(s,brass(m,1.0),.84,.10)
    sf.write('sting.wav',s/np.abs(s).max()*.7,S);sf.write('taiko.wav',taiko()*.6,S);sf.write('chime.wav',chime()*.4,S)
    n=int(1.2*S);c=np.zeros(n)
    for k in range(9): put(c,sum(np.sin(2*np.pi*f*np.arange(int(.5*S))/S)*np.exp(-np.arange(int(.5*S))/S*q) for f,q in((2600+k*190,14),(4900+k*140,20)))*.2,.02+rng.random()*.35,.5+rng.random()*.5)
    sf.write('clink.wav',c/np.abs(c).max()*.5,S)
