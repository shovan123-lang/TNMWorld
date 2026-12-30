# Builds torch.html (TNM Wrestling Torch) from lead.html, tv.html, back.html. render.js prints it.
import json, sys, pathlib
H = pathlib.Path(__file__).parent
ISSUE = "ISSUE #3"; DATE = "AUGUST 20, 1991"
lead = (H/'lead.html').read_text(); tv = (H/'tv.html').read_text()
back = (H/'back.html').read_text().replace('IMG_COLUMN', 'img/kerry-von-erich.webp')

TOP = [  # Torch Top Ten: best matches of the week (all from the site's ratings, 8/12-8/18/1991)
 ("*****", "Dean Malenko d. Tsuyoshi Kikuchi", "AJPW Korakuen Hall 8/17"),
 ("****3/4", "Robert Gibson d. Richard Morton", "WCW Milwaukee 8/18"),
 ("****1/2", "Tito Santana d. The Mountie", "WWF Davenport 8/12"),
 ("****1/4", "Bret Hart d. Kerry Von Erich, 5-4", "USWA Dallas 8/17, Iron Man, Unified title"),
 ("****1/4", "Jumbo Tsuruta d. Steve Williams", "AJPW Korakuen Hall 8/18, Triple Crown"),
 ("****1/4", "Negro Casas won a six-man match", "CMLL Arena M&eacute;xico 8/17, vacant lightweight title"),
 ("****1/4", "Terry Garvin d. Stan Lane", "GWF MLW 8/12, tournament"),
 ("****1/4", "Big Van Vader d. Tracy Smothers", "WCW Power Hour 8/17"),
 ("****1/4", "Al Snow d. Action Jackson", "TWA Allentown 8/15, tournament"),
 ("****1/4", "Rick Rude drew Barry Windham", "WCW Chattanooga 8/16, U.S. title"),
]
top = '<div class="keep topten"><h2 class="box">TORCH TOP TEN: MATCHES OF THE WEEK</h2><ol>' + ''.join(
  f'<li><span class="st">{s}</span> <b>{m}</b><br><i>{w}</i></li>' for s, m, w in TOP) + '</ol></div>'
pub = f'''<div class="keep pub"><h2 class="box">TNM WRESTLING TORCH {ISSUE} &bull; {DATE}</h2>
<p>-PUBLISHING INFORMATION: The TNM Wrestling Torch is published weekly as part of the TNM World Wrestling Report, covering the
TNM World's promotions in the United States, Mexico, Japan and Britain. -This issue covers August 12 through August 18, 1991, with late
news through August 19. -Star ratings are the Torch's own. TV ratings are our estimates.</p></div>'''

from extras import gates, tvr, coming
houses = (H/'houses.html').read_text()
thumbs = '''<div class="keep coming"><h2 class="box">THUMBS UP, THUMBS DOWN</h2>
<p><b>UP:</b> The final minute of Saturday Night. One piledriver, one belt, two words from Harley Race.</p>
<p><b>UP:</b> Prime Time without a desk. Heenan needed a crowd and somebody finally gave him one.</p>
<p><b>UP:</b> The Reunion Arena crowd, for sixty minutes on its feet and one long boo at a Von Erich.</p>
<p><b>DOWN:</b> Paul E.'s telephone. It decided the main event of Power Hour, and it wasn't the first time. Hang up.</p>
<p><b>DOWN:</b> The GWF's Wednesday show, an hour of television with three matches in it.</p>
<p><b>DOWN:</b> Scott Taylor vs. Red Tyler on Mid-South Showcase, the worst match of the week at -***.</p></div>'''
master = tv + top + houses + back + coming + gates + tvr + thumbs + pub
tpl = (H/'template.html').read_text()
GRAPHIC = '<div class="k">WCW SATURDAY NIGHT &bull; AUG. 17 &bull; CHICAGO</div><div class="ph"><img src="img/lex-luger-2.webp"><img src="img/nikita-koloff.webp"></div><div class="vs">LUGER<i>vs.</i>KOLOFF</div>'
out = tpl.replace('%GRAPHIC%', GRAPHIC).replace('%LEAD%', lead).replace('%MASTER%', master).replace('%ISSUE%', ISSUE).replace('%DATE%', DATE)
(H/'torch.html').write_text(out)
print('ok', len(master))
