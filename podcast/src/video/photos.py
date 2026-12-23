from PIL import Image,ImageFilter,ImageOps,ImageEnhance
import numpy as np,shutil
W='/home/user/tnmworld/img/w/';U='/mnt/user-data/uploads/tnm7_modern_316g/photos/'
M=dict(hogan='hulk-hogan-2',sid='sid-vicious',wippleman='harvey-wippleman',perfect='mr-perfect',heenan='bobby-heenan',tito='tito-santana',hawk='hawk',animal='animal',knobbs='brian-knobbs',sags='jerry-sags',hart='jimmy-hart',piper='roddy-piper',dibiase='ted-dibiase',beefcake='brutus-beefcake',skinner='skinner',steamboat='ricky-steamboat',bossman='big-boss-man',mountie='the-mountie',slaughter='sgt-slaughter',mustafa='iron-sheik',warlord='warlord',duggan='jim-duggan',davey='davey-boy-smith',bravo='dino-bravo',savage='randy-savage',jake='jake-roberts',taker='the-undertaker',michaels='shawn-michaels',jannetty='marty-jannetty')
Z=(480,600)
yy,xx=np.mgrid[0:Z[1],0:Z[0]];c=6.0
u=(xx+yy)/np.sqrt(2);v=(xx-yy)/np.sqrt(2)
dots=(np.cos(2*np.pi*u/c)*np.cos(2*np.pi*v/c)+1)/2
def crop45(im,box=None):
    if box: im=im.crop(box)
    w,h=im.size;r=.8
    if w/h>r: k=int(h*r);im=im.crop(((w-k)//2,0,(w-k)//2+k,h))
    else: k=int(w/r);im=im.crop((0,0,w,k))
    return im
for k,n in M.items():
    im=Image.open(W+n+'.webp').convert('RGB')
    if k=='hogan': im=Image.open(U+'Hulk Hogan.png').convert('RGB');w,h=im.size;im=crop45(im,(int(w*.27),0,int(w*.75),int(h*.49)))
    elif k=='jake': im=Image.open(U+'Jake Roberts.png').convert('RGB');im=crop45(im,(130,0,430,375))
    elif k=='skinner': im=crop45(im,(18,34,146,174))
    elif k=='warlord': im=crop45(im,(20,5,150,170))
    else: im=im.crop((3,6,157,198));im=crop45(im)
    im=im.resize(Z,Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.1))
    im=ImageOps.autocontrast(im,cutoff=1,preserve_tone=True);im=ImageEnhance.Color(im).enhance(.8)
    a=np.asarray(im).astype(np.float32)/255;L=a.mean(2)
    ink=np.clip((dots-(L*1.15+.02))*5+.5,0,1)[...,None]*.55
    o=a*(1-ink)+np.array([.05,.06,.12])*ink
    Image.fromarray((np.clip(o*1.06,0,1)*255).astype('uint8')).save(f'v/img/{k}.jpg',quality=92)
for b in ['wwf-world-heavyweight','wwf-intercontinental','wwf-world-tag-team','wwf-million-dollar']: Image.open(f'/home/user/tnmworld/img/belts/{b}.webp').save(f'v/img/{b}.png')
s=Image.new('RGB',(10*200,3*252))
for i,k in enumerate(M): s.paste(Image.open(f'v/img/{k}.jpg').resize((198,248)),(i%10*200,i//10*252))
s.save('sheet.jpg')
