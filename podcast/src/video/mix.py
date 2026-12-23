# Mixes the voices, theme and stings, and writes tl.json: the timeline the video page draws from.
import numpy as np,soundfile as sf,random,json,re
S=24000;FPS=30;random.seed(4)
L=open('script.txt').read().splitlines()
rd=lambda f:sf.read(f,dtype='float32')[0]
def trim(x):
    w=240;e=np.sqrt(np.add.reduceat(x**2,np.arange(0,len(x),w))/w);k=np.where(e>.006)[0]
    a=max(0,k[0]*w-480);b=min(len(x),k[-1]*w+1800);x=x[a:b].copy();x[-600:]*=np.linspace(1,0,600);return x
def lv(x):
    r=np.sqrt(np.mean(x[np.abs(x)>.01]**2));return x*(.1/r)
tot=np.zeros((S*60*18,2),np.float32);p=0
host={'R':np.zeros(S*60*18,np.float32),'D':np.zeros(S*60*18,np.float32)}
def put(x,t,g=1,pan=0):
    t=int(t);l=g*np.cos((pan+1)*np.pi/4)*1.414;r=g*np.sin((pan+1)*np.pi/4)*1.414
    tot[t:t+len(x),0]+=x*l;tot[t:t+len(x),1]+=x*r
prev=None;lines=[];cues=[];stings=[];pend=None;stingat=None;outro=None
def chunks(t):
    """caption chunks: whole sentences where they fit, else split at commas or words"""
    out=[];cur=''
    for s in re.findall(r"[^.!?]+[.!?]+[\"']?|[^.!?]+$",t):
        s=s.strip()
        if not s: continue
        parts=[s]
        if len(s)>92:
            parts=[];c=''
            for w in re.split(r'(?<=,)\s',s):
                if c and len(c)+len(w)>88: parts.append(c);c=w
                else: c=(c+' '+w).strip()
            parts.append(c)
        for q in parts:
            if cur and len(cur)+len(q)<=88: cur+=' '+q
            else:
                if cur: out.append(cur)
                cur=q
    if cur: out.append(cur)
    return out
W=lambda s:len(s)+7*len(re.findall(r'[.!?]',s))+4*s.count(',')
for i,l in enumerate(L):
    if l=='[theme]':
        th=rd('theme.wav').copy();B=60/118
        put(rd('bell.wav'),0,.8)
        t0=int(1.1*S);n=len(th);d=int(4*4*B*S);g=np.ones(n)
        f=int(1.0*S);g[d:d+f]=np.linspace(1,.13,f);g[d+f:]=.13;q=int(5*S);g[-q:]*=np.linspace(1,0,q)
        put(th*g,t0,.55);p=t0+d+int(.5*S);prev=None;intro=(t0+d)/S
    elif l=='[sting]':
        s=rd('sting.wav');p+=int(.35*S);put(rd('bell1.wav'),p,.45);put(s,p+int(.25*S),.42);stings.append(p/S);stingat=p/S;p+=int(3.0*S);prev=None
    elif l=='[outro]':
        outro=p/S;th=rd('theme.wav');p-=int(.1*S);k=th[:int(16*S)].copy();k[-int(5*S):]*=np.linspace(1,0,int(5*S));put(k,p,.5);p+=len(k)
    elif l[:1]=='>': pend=l[1:].split()
    elif l[:2] in('R:','D:'):
        x=lv(trim(rd(f'seg/{i:03d}.wav')));w=len(l.split())
        gap=0 if prev is None else random.uniform(.02,.12) if w<9 else random.uniform(.12,.3)
        p+=int(gap*S)
        if pend:
            c=(stingat+.2) if stingat is not None else p/S-.1
            cues.append(dict(t=round(c,3),mode=pend[0],panel=pend[1],step=int(pend[2]) if len(pend)>2 else 0));pend=None
        stingat=None
        put(x,p,1,-.12 if l[0]=='R' else .12);host[l[0]][p:p+len(x)]+=x
        a=p/S;D=len(x)/S;t=l[3:].strip();C=chunks(t);tw=sum(map(W,C));c0=0
        cap=[]
        for q in C: cap.append([round(a+D*c0/tw,3),q]);c0+=W(q)
        lines.append(dict(s=l[0],a=round(a,3),b=round(a+D,3),cap=cap));p+=len(x);prev=l[0]
sf.write('raw.wav',tot[:p],S);dur=p/S
hop=S//FPS;env={}
for h,x in host.items():
    n=int(np.ceil(dur*FPS));y=x[:n*hop];y=np.pad(y,(0,n*hop-len(y))).reshape(n,hop)
    e=np.sqrt((y**2).mean(1));e=np.clip(e/.17,0,1)**.75
    env[h]=[int(round(v*99)) for v in e]
json.dump(dict(dur=dur,fps=FPS,intro=intro,outro=outro,cues=cues,stings=stings,lines=lines,env=env),open('v/tl.json','w'))
print(dur/60,len(cues),[round(s) for s in stings],intro,outro);print(max(len(c[1]) for l in lines for c in l['cap']))
