"""Build the 1200x630 link-preview card for each promotion (img/og/<p>.png):
the promotion's logo on the paper colour, with the paper's name under it.
Re-run only when a logo changes. NJPW's SVG logo needs rsvg-convert first:
  rsvg-convert -h 600 img/njpw-logo.svg -o /tmp/njpw.png"""
import os
from PIL import Image, ImageDraw, ImageFont
ROOT=os.path.join(os.path.dirname(__file__),'..','..')
LOGOS={'njpw':'/tmp/njpw.png','wwf':'img/wwf-logo.webp','wcw':'img/wcw-logo.png','cmll':'img/cmll-logo.png',
 'fmw':'img/fmw-logo.png','uswa':'img/uswa-logo.png','ajpw':'img/ajpw-logo.png','asw':'img/asw-logo.png',
 'pp':'img/pp-logo.jpg','twa':'img/tsw-logo.png','gwf':'img/gwf-logo.png'}
PAPER=(243,238,227); INK=(27,26,23)
FONT='/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'
def card(src,out,label='THE TNM WORLD WRESTLING REPORT'):
    im=Image.new('RGB',(1200,630),PAPER); d=ImageDraw.Draw(im)
    d.rectangle([20,20,1179,609],outline=INK,width=4)
    if src:
        lg=Image.open(src if os.path.isabs(src) else os.path.join(ROOT,src)).convert('RGBA')
        r=min(900/lg.width,400/lg.height); lg=lg.resize((int(lg.width*r),int(lg.height*r)),Image.LANCZOS); im.paste(lg,((1200-lg.width)//2,70+(400-lg.height)//2),lg)
    f=ImageFont.truetype(FONT,40); w=d.textlength(label,font=f)
    d.line([80,505,1120,505],fill=INK,width=2)
    d.text(((1200-w)/2,530),label,font=f,fill=INK)
    im.save(os.path.join(ROOT,out),optimize=True)
for k,src in LOGOS.items(): card(src,f'img/og/{k}.png')
card(None,'img/og/world.png')
print('og cards:',len(LOGOS)+1)
