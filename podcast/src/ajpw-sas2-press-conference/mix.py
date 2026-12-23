import numpy as np,soundfile as sf,random,json,re
from scipy.signal import butter,sosfilt
from voice import split,V,sents
S=24000;FPS=30;random.seed(4);rng=np.random.default_rng(2)
L=open('script.txt').read().splitlines()
rd=lambda f:sf.read(f,dtype='float32')[0]
JN={'THE TRIPLE CROWN':'三冠ヘビー級選手権','THE WORLD TAG TEAM TITLES':'世界タッグ選手権','THE JUNIOR HEAVYWEIGHTS':'世界ジュニア・ヘビー級選手権','THE ALL ASIA LEAGUE':'アジアタッグ挑戦者決定リーグ戦','THE NEW MAN':'初参戦','BEFORE THE BUS LEAVES':'巡業を前に'}
def trim(x):
    w=240;e=np.sqrt(np.add.reduceat(x**2,np.arange(0,len(x),w))/w);k=np.where(e>.006)[0]
    a=max(0,k[0]*w-480);b=min(len(x),k[-1]*w+1800);x=x[a:b].copy();x[-600:]*=np.linspace(1,0,600);return x
def lv(x): r=np.sqrt(np.mean(x[np.abs(x)>.01]**2));return x*(.1/r)
def roomy(x,g=.09): # a hotel function room
    y=np.concatenate([x,np.zeros(6000,np.float32)])
    for d,a in((720,.8),(1310,.6),(1990,.45),(2870,.33),(4100,.2)): y[d:d+len(x)]+=x*a*g
    return y
N=S*60*18;tot=np.zeros((N,2),np.float32);p=0;host={k:np.zeros(N,np.float32) for k in V}
def put(x,t,g=1,pan=0):
    t=int(t);l=g*np.cos((pan+1)*np.pi/4)*1.414;r=g*np.sin((pan+1)*np.pi/4)*1.414;tot[t:t+len(x),0]+=x*l;tot[t:t+len(x),1]+=x*r
def chunks(t,mx=84):
    out=[];cur='';t=t.replace('Mr. ','Mr\u2024 ')
    for s in re.findall(r"[^.!?]+[.!?]+[\"']?|[^.!?]+$",t):
        s=s.strip()
        if not s: continue
        parts=[s]
        if len(s)>mx+6:
            parts=[];c=''
            for w in re.split(r'(?<=,)\s',s):
                if c and len(c)+len(w)>mx: parts.append(c);c=w
                else: c=(c+' '+w).strip()
            parts.append(c)
        for q in parts:
            if cur and len(cur)+len(q)<=mx: cur+=' '+q
            else:
                if cur: out.append(cur)
                cur=q
    if cur: out.append(cur)
    return [x.replace('\u2024','.') for x in out]
W=lambda s:len(s)+7*len(re.findall(r'[.!?]',s))+4*s.count(',')
PAN={'SW':-.4,'TG':-.2,'JT':.35,'MI':.25,'KO':.4,'FC':-.3,'OG':.3,'DM':-.45,'TR':-.25,'DF':.05,'JA':.3,'DK':.45,'PA':.3,'T':-.12,'R':.12}
prev=None;lines=[];cues=[];stings=[];pend=[];outro=None;seen=set();grp='tc'
for i,l in enumerate(L):
    m=re.match(r'\[sting\] (.*)',l)
    if l=='[theme]':
        th=rd('theme.wav');B=60/104;put(rd('chime.wav'),0,.6);put(rd('taiko.wav'),.05*S,.6);t0=int(1.1*S);n=len(th);d=int(4*4*B*S);g=np.ones(n);f=int(1.2*S);g[d:d+f]=np.linspace(1,0,f);g[d+f:]=0;put(th*g,t0,.55);p=t0+d+int(.7*S);intro=(t0+d)/S;prev=None
    elif m:
        p+=int(.45*S);s=rd('sting.wav');put(rd('chime.wav'),p+int(1.0*S),.18);put(s,p+int(.1*S),.5);stings.append(dict(t=round(p/S,3),len=2.9,name=m[1],jp=JN[m[1]]));p+=int(3.1*S);prev=None
    elif l=='[outro]':
        p+=int(1.4*S);outro=p/S;th=rd('theme.wav');k=th[:int(12*S)].copy();k[-int(4*S):]*=np.linspace(1,0,int(4*S));put(k,p,.5);p+=len(k)
    elif l[:7]=='>group ': grp=l[7:]
    elif l[:1]=='>': pend.append(l[1:].split(' ',1))
    elif split(l):
        s,en,jp,lg=split(l);x=lv(trim(rd(f'seg/{i:03d}.wav')))
        gap=0 if prev is None else random.uniform(.25,.45) if s!=prev else random.uniform(.3,.4)
        if s in('BA','FC','MI') and prev and prev!=s: gap+=.35
        p+=int((gap+(1.0 if pend and pend[0][0]=='face' else .5 if pend and pend[0][0] in('photo','fax') else 0))*S)
        if pend:
            q=pend[0];c=dict(t=round(p/S-(1.2 if q[0]=='face' else .7 if q[0] in('photo','fax') else .3 if prev else .15),3),shot=q[0],arg=q[1] if len(q)>1 else '',g=grp);key=(q[0],c['arg'])
            if q[0] in('cu','lect','rep') and key not in seen: c['first']=1
            seen.add(key);cues.append(c);pend=[]
        a=p/S;D=len(x)/S;t=en
        if '^' in t: k=t.index('^');cues[-1]['at']=round(a+D*W(t[:k])/W(t.replace('^','')),3);t=t.replace('^','')
        put(roomy(x),p,1,PAN.get(s,0));host[s][p:p+len(x)]+=x
        ln=dict(s=s,lg=lg if jp else 'en',a=round(a,3),b=round(a+D,3))
        if jp:
            js=[x.strip() for x in sents(jp,lg)];MX=34 if lg=='ja' else 60;cj=[];cur=''
            for q in js:
                if cur and len(cur)+len(q)>MX: cj.append(cur);cur=q
                else: cur+=(' ' if cur and lg=='es' else '')+q
            cj.append(cur);tw=sum(map(len,cj));es=re.findall(r'[^.?!]+[.?!]+',t);es=[e.strip() for e in es]
            C=[];k=0;n=len(cj);tl=sum(map(len,es));acc=0;tgt=0;ie=0
            for r,q in enumerate(cj):# share the english sentences out in step with the japanese
                tgt+=len(q)/tw*tl;got=[]
                while ie<len(es) and (r==n-1 or (acc+len(es[ie])*.5<=tgt and len(es)-ie>n-1-r) or not got): got.append(es[ie]);acc+=len(es[ie]);ie+=1
                C.append(' '.join(got))
            cap=[];c0=0
            for q,e in zip(cj,C): cap.append([round(a+D*c0/tw,3),e]);c0+=len(q)
            ln['cap']=cap;ln['jcap']=cj
        else:
            C=chunks(t);tw=sum(map(W,C));c0=0;cap=[]
            for q in C: cap.append([round(a+D*c0/tw,3),q]);c0+=W(q)
            ln['cap']=cap
        lines.append(ln);p+=len(x);prev=s
        if cues[-1]['shot'] in('clip','card','league','map') and 'at' in cues[-1]:
            at=cues[-1]['at'];p=max(p,int((at+3.4)*S))
            if '^' in en: put(rd('taiko.wav'),at*S,.32)
        if s=='A': put(rd('clink.wav'),(a+.5)*S,.6);p+=int(1.6*S)
        if cues[-1]['shot']=='fax' and s=='T' and 'item' in en: p+=int(.5*S)
dur=p/S
# room tone and shutters
bp=lambda x,a,b:sosfilt(butter(2,(a,b),'band',fs=S,output='sos'),x)
rt=bp(rng.normal(size=p),120,900).astype(np.float32)*.0035;tot[:p,0]+=rt;tot[:p,1]+=np.roll(rt,777)
hs=lambda n:(np.sin(n*127.1)*43758.5453)%1
def shut():
    o=np.zeros(3600)
    for k,g in((0,1),(1500,.7)): n=700;o[k:k+n]+=bp(rng.normal(size=n),1800,7000)*np.exp(-np.arange(n)/110)*g
    return o.astype(np.float32)
for i,c in enumerate(cues): # same times as the flashes drawn by main.js
    e=cues[i+1]['t'] if i+1<len(cues) else outro;n={'photo':18,'wide':5,'belts':5,'face':9,'toast':12,'cu':1}.get(c['shot'],0)
    for k in range(n):
        T=c['t']+.3+hs(c['t']+k*3.1)*max(.5,((e-c['t']) if c['shot']=='photo' else min(5,e-c['t']))-.6);put(shut(),T*S,.09,hs(c['t']*2+k)*1.6-.8)
tot=tot[:p];sf.write('raw.wav',tot,S)
hop=S//FPS;env={}
for h,x in host.items():
    n=int(np.ceil(dur*FPS));y=x[:n*hop].reshape(n,hop);e=np.clip(np.sqrt((y**2).mean(1))/.17,0,1)**.75;env[h]=[int(round(v*99)) for v in e]
json.dump(dict(dur=dur,fps=FPS,intro=intro,outro=outro,cues=cues,stings=stings,lines=lines,env=env),open('v/tl.json','w'))
print(dur/60,len(cues),[(round(s['t']),s['name']) for s in stings],intro,outro)
