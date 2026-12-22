import numpy as np,soundfile as sf,random,subprocess
S=24000;random.seed(4)
L=open('script.txt').read().splitlines()
rd=lambda f:sf.read(f,dtype='float32')[0]
def trim(x):
    w=240;e=np.sqrt(np.add.reduceat(x**2,np.arange(0,len(x),w))/w);k=np.where(e>.006)[0]
    a=max(0,k[0]*w-480);b=min(len(x),k[-1]*w+1800);x=x[a:b].copy();x[-600:]*=np.linspace(1,0,600);return x
def lv(x):
    r=np.sqrt(np.mean(x[np.abs(x)>.01]**2));return x*(.1/r)
tot=np.zeros((S*60*20,2),np.float32);p=0
def put(x,t,g=1,pan=0):
    t=int(t);l=g*np.cos((pan+1)*np.pi/4)*1.414;r=g*np.sin((pan+1)*np.pi/4)*1.414
    tot[t:t+len(x),0]+=x*l;tot[t:t+len(x),1]+=x*r
prev=None;chap=[];end=0;sect=['Intro','The Freebirds turn','Gilbert vs. Austin','Kevin Von Erich','SummerSlam and the birdcage','Tokyo: WWF vs. New Japan','WCW money','Lightning round','Saturday picks'];chap.append((0,sect[0]));
for i,l in enumerate(L):
    if l=='[theme]':
        th=rd('theme.wav').copy();B=60/118
        put(rd('bell.wav'),0,.8)
        t0=int(1.1*S);n=len(th);d=int(4*4*B*S);g=np.ones(n)
        f=int(1.0*S);g[d:d+f]=np.linspace(1,.13,f);g[d+f:]=.13;q=int(5*S);g[-q:]*=np.linspace(1,0,q)
        put(th*g,t0,.55);p=t0+d+int(.5*S);prev=None
    elif l=='[sting]':
        s=rd('sting.wav');p+=int(.35*S);put(rd('bell1.wav'),p,.45);put(s,p+int(.25*S),.42);p+=int(3.0*S);prev=None
        chap.append((p/S-.3,sect[len(chap)]))
    elif l=='[outro]':
        th=rd('theme.wav');p-=int(.1*S);k=th[:int(16*S)].copy();k[-int(5*S):]*=np.linspace(1,0,int(5*S));put(k,p,.5);p+=len(k)
    elif l[:2] in('R:','D:'):
        x=lv(trim(rd(f'seg/{i:03d}.wav')));w=len(l.split())
        gap=0 if prev is None else random.uniform(.02,.12) if w<9 else random.uniform(.12,.3)
        p+=int(gap*S);put(x,p,1,-.12 if l[0]=='R' else .12);p+=len(x);prev=l[0]
sf.write('raw.wav',tot[:p],S);print(p/S/60)
m=';FFMETADATA1\ntitle=The Great Debate: Week of August 13, 1991\nartist=TNM World Podcast\nalbum=TNM World Podcast\ntrack=1\ngenre=Podcast\n'
for j,(a,t) in enumerate(chap):
    b=chap[j+1][0] if j+1<len(chap) else p/S
    m+=f'[CHAPTER]\nTIMEBASE=1/1000\nSTART={int(a*1000)}\nEND={int(b*1000)}\ntitle={t}\n'
    print(f'{int(a//60)}:{int(a%60):02d}',t)
open('meta.txt','w').write(m)
