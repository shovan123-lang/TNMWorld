from PIL import Image,ImageDraw,ImageFont,ImageFilter
W='/home/user/shovan123-lang/tnmworld/img/w/'
N='michael-hayes diamond-dallas-page-2 paul-e-dangerously eddie-gilbert kevin-von-erich funk hulk-hogan tito-santana mr-perfect masahiro-chono-2 sting-2 keiji-mutoh koko-b-ware skinner brutus-beefcake richard-morton'.split()
Z=1500;im=Image.new('RGB',(Z,Z),(14,18,32));d=ImageDraw.Draw(im)
F=lambda s,b='ExtraBold':ImageFont.truetype(f'/usr/share/fonts/opentype/inter/Inter-{b}.otf',s)
c,g=Z//4,8
cells=[(x,y) for y in(0,1,2,3) for x in range(4)]
cells=[(x*c,0) for x in range(4)]+[(x*c,Z-c*1) for x in range(4)]
rows=[0,Z-2*c+0]
pos=[(x*c,0) for x in range(4)]+[(x*c,c*3) for x in range(4)]
tint=[(196,40,44),(222,160,40)]
for k,(x,y) in enumerate(pos):
    h=Image.open(W+N[[0,1,3,4,6,7,9,12][k]]+'.webp').convert('RGB');w=h.width;h=h.crop((0,0,w,w)).resize((c-2*g,c-2*g),Image.LANCZOS)
    im.paste(h,(x+g,y+g))
d.rectangle((0,c,Z,3*c),fill=(178,28,34));d.rectangle((0,c,Z,c+10),fill=(240,196,72));d.rectangle((0,3*c-10,Z,3*c),fill=(240,196,72))
def ctr(t,y,f,fill): 
    d.text((Z/2,y),t,font=f,fill=fill,anchor='mm')
ctr('TNM WORLD',c+215,F(222),(255,255,255));ctr('PODCAST',c+430,F(222),(240,196,72))
ctr('TWO HOSTS. ONE WEEK. NO AGREEMENT.',c+610,F(52,'Bold'),(255,255,255))
im.save('cover.jpg',quality=92)
