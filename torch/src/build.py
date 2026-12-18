# Builds torch.html (TNM Wrestling Torch) from lead.html, tv.html, back.html. render.js prints it.
import json, sys, pathlib
H = pathlib.Path(__file__).parent
ISSUE = "ISSUE #1"; DATE = "AUGUST 6, 1991"
lead = (H/'lead.html').read_text(); tv = (H/'tv.html').read_text()
back = (H/'back.html').read_text().replace('IMG_PEREZ', 'img/al-perez.jpg')

TOP = [  # Torch Top Ten: best matches of the week (all from the site's ratings, 7/29-8/4/1991)
 ("****3/4", "Riki Choshu d. Masahiro Chono", "NJPW Sumo Hall 7/30, IWGP title"),
 ("****1/4", "Tarzan Goto d. The Gladiator", "FMW Tsu 8/3"),
 ("****1/4", "Rick Martel d. SATO", "WWF Long Island 8/2"),
 ("****1/4", "The Mountie d. Tito Santana", "WWF Scranton 7/31"),
 ("****1/4", "Mil Mascaras &amp; Dos Caras d. Villano III &amp; IV", "NJPW Korakuen 8/1"),
 ("****", "Sting &amp; Fujinami d. Chono &amp; Mutoh", "NJPW Korakuen 8/1"),
 ("****", "Keiji Mutoh d. Antonio Inoki", "NJPW Sumo Hall 7/30"),
 ("****", "Rick Rude d. Barry Windham", "WCW Topeka 8/4, U.S. title"),
 ("****", "Jamie Dundee d. Bill Dundee", "USWA Nashville 8/3, TV title"),
 ("****", "Volador &amp; Santo d. Estrada &amp; Love Machine", "CMLL Coliseo 8/4, National tag title"),
]
top = '<div class="keep topten"><h2 class="box">TORCH TOP TEN: MATCHES OF THE WEEK</h2><ol>' + ''.join(
  f'<li><span class="st">{s}</span> <b>{m}</b><br><i>{w}</i></li>' for s, m, w in TOP) + '</ol></div>'
pub = f'''<div class="keep pub"><h2 class="box">TNM WRESTLING TORCH {ISSUE} &bull; {DATE}</h2>
<p>-PUBLISHING INFORMATION: The TNM Wrestling Torch is published weekly as part of the TNM World Wrestling Report, covering the
TNM World's promotions in the United States, Mexico, Japan and Britain. -This issue covers July 29 through August 4, 1991, with late
news through August 5. -Star ratings are the Torch's own. TV ratings are our estimates.</p></div>'''

from extras import gates, tvr, coming
houses = (H/'houses.html').read_text()
thumbs = '''<div class="keep coming"><h2 class="box">THUMBS UP, THUMBS DOWN</h2>
<p><b>UP:</b> The WWF turning Virgil's walkout into Piper vs. DiBiase on TV within 36 hours.</p>
<p><b>UP:</b> Pillman's "he called me first" reveal, which made three weeks of WCW finishes make sense.</p>
<p><b>UP:</b> Tarzan Goto, who has made the middle of FMW's cards worth watching.</p>
<p><b>DOWN:</b> Five days of GWF television with eight matches in negative stars.</p>
<p><b>DOWN:</b> Koloff vs. Luger, three title matches in a week and not one clean finish.</p>
<p><b>DOWN:</b> Atlantis and Cien Caras no-showing a Coliseo main with no explanation.</p></div>'''
master = tv + top + houses + back + coming + gates + tvr + thumbs + pub
tpl = (H/'template.html').read_text()
out = tpl.replace('%LEAD%', lead).replace('%MASTER%', master).replace('%ISSUE%', ISSUE).replace('%DATE%', DATE)
(H/'torch.html').write_text(out)
print('ok', len(master))
