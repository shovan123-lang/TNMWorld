import json,os,cv2,numpy as np
from PIL import Image
P='/mnt/user-data/uploads/tnm7_modern/tnm7_modern_316g/photos/'
m=json.load(open('/tmp/ph/map2.json'))
W,H=160,200; R=W/H
casc=[cv2.CascadeClassifier(cv2.data.haarcascades+n) for n in ('haarcascade_frontalface_default.xml','haarcascade_frontalface_alt2.xml')]
def load(f):
    im=Image.open(P+f); im.seek(0); im=im.convert('RGBA')
    bg=Image.new('RGBA',im.size,(214,206,190,255)); bg.alpha_composite(im); return bg.convert('RGB')
def dott(im):
    if im.size!=(150,150): return False
    a=np.asarray(im.convert('L')).astype(int); band=a[137:149,10:140]
    return (band<60).mean()>0.35 and (band>170).mean()>0.15
log={}
def face(im):
    g=cv2.cvtColor(np.asarray(im),cv2.COLOR_RGB2GRAY)
    best=None
    for c in casc:
        for (x,y,w,h) in c.detectMultiScale(g,1.1,5,minSize=(max(20,im.size[0]//14),)*2):
            if best is None or w*h>best[2]*best[3]: best=(x,y,w,h)
        if best is not None: break
    return best
done={}
OV={'Big Bully Busick.png':(.45,.17,.55),'India Sioux.png':(.46,.12,.3),'Masanobu Fuchi.png':(.5,.1,.4),'La Briosa.png':(.42,.12,.35),'brick1.jpg':(.28,.12,.35),'Pierrothito.png':(.45,.12,.45),'Rasta the Voodoo Mon.png':(.48,.17,.45),'Super Muneco.png':(.4,.37,.4),'Skull Murphy.png':(.5,.17,.45),'Solar I.png':(.48,.12,.3),'Red Tyler.png':(.45,.22,.5),'Akihito Ichihara.png':(.48,.18,.45),'Chris Walker.png':(.48,.17,.5),'Dynamite Kid.png':(.58,.2,.3),'Zuleyma.png':(.2,.25,.45),'Big Titan.png':(.48,.14,.3),'Danny Davis.jpg':(.45,.18,.3),'Sambo Asako.png':(.48,.15,.4)}
for slug,f in sorted(m.items()):
    if f in done: continue
    im=load(f); kind='plain'
    if dott(im): im=im.crop((28,24,124,130)); kind='dott'
    elif f.lower().endswith('.gif') and im.size==(150,150): im=im.crop((0,30,150,131)); kind="gif"
    w,h=im.size
    fc=face(im) if max(w,h)>=200 and f not in OV else None
    if f in OV:
        fx,fy,fw=OV[f]; cw=fw*w; ch=cw/R; cx=fx*w; cy=fy*h
        left=min(max(0,cx-cw/2),w-cw); top=min(max(0,cy-ch*0.4),h-ch); box=(left,top,left+cw,top+ch); kind+='+ov'
    elif fc is not None:
        x,y,fw,fh=fc
        cw=min(w, fw*2.6); ch=cw/R
        if ch>h: ch=h; cw=ch*R
        cx=x+fw/2; cy=y+fh*0.62
        left=min(max(0,cx-cw/2),w-cw); top=min(max(0,cy-ch*0.42),h-ch)
        box=(left,top,left+cw,top+ch); kind+='+face'
    else:
        if w/h>R: cw=h*R; box=((w-cw)/2,0,(w+cw)/2,h)
        else: ch=w/R; top=(h-ch)*0.1; box=(0,top,w,top+ch)
    im=im.crop(tuple(int(round(v)) for v in box)).resize((W,H),Image.LANCZOS)
    out=os.path.splitext(f)[0].lower()
    out=''.join(c if c.isalnum() else '-' for c in out).strip('-')
    while '--' in out: out=out.replace('--','-')
    im.save('/tmp/ph/out/'+out+'.webp','WEBP',quality=76,method=6)
    done[f]=out+'.webp'; log[out]=kind
json.dump({k:done[v] for k,v in m.items()},open('/tmp/ph/slug2file.json','w'),indent=0)
json.dump(log,open('/tmp/ph/log.json','w'))
from collections import Counter; print(len(done),Counter(log.values()))
