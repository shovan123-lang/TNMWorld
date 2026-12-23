from PIL import Image,ImageDraw,ImageFont
Z=1500;im=Image.new('RGB',(Z,Z),(14,20,36));d=ImageDraw.Draw(im);A=lambda s:ImageFont.truetype('v/fonts/Anton-Regular.ttf',s);B=lambda s:ImageFont.truetype('v/fonts/BarlowCondensed-Bold.ttf',s)
def ph(k,x,y,w,h):
    m=Image.open(f'v/img/{k}.jpg');sh=m.width*h/w
    if sh<=m.height: m=m.crop((0,int((m.height-sh)*.2),m.width,int((m.height-sh)*.2+sh)))
    im.paste(m.resize((w,h),Image.LANCZOS),(x,y))
ph('hogan',0,0,746,800);ph('sid',754,0,746,800)
for i,k in enumerate(['tito','hawk','piper','beefcake','bossman','savage']): ph(k,i*250+3,1270,244,230)
d.rectangle((0,640,Z,1262),fill=(178,28,34));d.rectangle((0,640,Z,652),fill=(240,196,72));d.rectangle((0,1250,Z,1262),fill=(240,196,72))
c=lambda t,y,f,k:d.text((Z/2,y),t,font=f,fill=k,anchor='mm')
c('TNM WORLD PODCAST  \u2022  VIDEO SPECIAL',716,B(66),(255,255,255));c('THE ROAD TO',830,A(116),(255,255,255));c('SUMMERSLAM',1010,A(230),(240,196,72));c('SIX WEEKS. SEVEN MATCHES. ONE WEDDING.',1185,B(66),(255,255,255))
im.save('cover.jpg',quality=92);P='/home/user/tnmworld/podcast/POD_19910813V'
im.resize((800,800),Image.LANCZOS).save(P+'.webp',quality=84)
Image.open('stills/12.jpg').resize((1280,720),Image.LANCZOS).save(P+'_poster.webp',quality=82)
