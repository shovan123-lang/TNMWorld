# Builds torch.html (TNM Wrestling Torch) from lead.html, tv.html, back.html. render.js prints it.
import json, sys, pathlib
H = pathlib.Path(__file__).parent
ISSUE = "ISSUE #2"; DATE = "AUGUST 13, 1991"
lead = (H/'lead.html').read_text(); tv = (H/'tv.html').read_text()
back = (H/'back.html').read_text().replace('IMG_COLUMN', 'img/eddie-gilbert.webp')

TOP = [  # Torch Top Ten: best matches of the week (all from the site's ratings, 8/5-8/11/1991)
 ("*****", "Konnan, Octag&oacute;n &amp; El Dandy d. Cien Caras, Masakre &amp; Sat&aacute;nico", "CMLL Arena M&eacute;xico 8/9"),
 ("*****", "Richard Morton d. Robert Gibson", "WCW Roanoke 8/11"),
 ("*****", "Stan Hansen &amp; Dan Spivey d. The Nightmares", "USWA Nashville 8/10"),
 ("****1/2", "Nikita Koloff drew Lex Luger", "WCW Charlotte 8/9, World title, 30:00"),
 ("****1/2", "Paul Orndorff d. Rick Steiner", "WCW Myrtle Beach 8/8, TV title"),
 ("****1/2", "Rick Rude d. Barry Windham", "WCW Roanoke 8/11, U.S. title"),
 ("****1/2", "Tito Santana d. The Mountie", "WWF Cedar Rapids 8/11"),
 ("****1/4", "Masahiro Chono d. Keiji Mutoh", "NJPW Sumo Hall 8/11, G1 Climax final"),
 ("****1/4", "Hulk Hogan d. Genichiro Tenryu", "WWF/SWS Yokohama 8/9"),
 ("****1/4", "Terry Garvin d. Stan Lane", "GWF MLW 8/7, lumberjack match"),
]
top = '<div class="keep topten"><h2 class="box">TORCH TOP TEN: MATCHES OF THE WEEK</h2><ol>' + ''.join(
  f'<li><span class="st">{s}</span> <b>{m}</b><br><i>{w}</i></li>' for s, m, w in TOP) + '</ol></div>'
pub = f'''<div class="keep pub"><h2 class="box">TNM WRESTLING TORCH {ISSUE} &bull; {DATE}</h2>
<p>-PUBLISHING INFORMATION: The TNM Wrestling Torch is published weekly as part of the TNM World Wrestling Report, covering the
TNM World's promotions in the United States, Mexico, Japan and Britain. -This issue covers August 5 through August 11, 1991, with late
news through August 12. -Star ratings are the Torch's own. TV ratings are our estimates.</p></div>'''

from extras import gates, tvr, coming
houses = (H/'houses.html').read_text()
thumbs = '''<div class="keep coming"><h2 class="box">THUMBS UP, THUMBS DOWN</h2>
<p><b>UP:</b> New Japan, for four straight nights over 11,000 with nothing but its own stars on top.</p>
<p><b>UP:</b> The Freebirds turn on live TBS. It was the one thing WCW did all week that people talked about.</p>
<p><b>UP:</b> The USWA finding the money to keep Funk and Gilbert instead of watching them walk.</p>
<p><b>DOWN:</b> Morton vs. Gibson, a five-star match on a house show that WCW's TV has never mentioned.</p>
<p><b>DOWN:</b> CMLL losing El Dandy and Octag&oacute;n in the same week it drew its biggest crowd of the summer.</p>
<p><b>DOWN:</b> GWF Episode 7, four matches and not one of them above half a star.</p></div>'''
master = tv + top + houses + back + coming + gates + tvr + thumbs + pub
tpl = (H/'template.html').read_text()
GRAPHIC = '<div class="k">WCW SATURDAY NIGHT &bull; AUG. 10 &bull; GREENSBORO</div><div class="ph"><img src="img/michael-hayes.webp"><img src="img/diamond-dallas-page.webp"></div><div class="vs">HAYES<i>vs.</i>PAGE</div>'
out = tpl.replace('%GRAPHIC%', GRAPHIC).replace('%LEAD%', lead).replace('%MASTER%', master).replace('%ISSUE%', ISSUE).replace('%DATE%', DATE)
(H/'torch.html').write_text(out)
print('ok', len(master))
