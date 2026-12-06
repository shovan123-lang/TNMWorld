import sys, re, json
sys.path.insert(0, '/tmp/ill/b')
from lib import *
import c1, c2, c3, c4, c5, results
c1.MAIL_A = c1.MAIL_A.replace('## Sting Is Gone', c5.MAIL_A_MORE2 + '\n\n## Sting Is Gone') + c5.MAIL_A_MORE + c5.MAIL_B_MORE
c3.FTF_CONT += c5.FTF_MORE
c2.FLASH2 += c5.FLASH_MORE2
c1.MAIL_CONT = c5.MAIL_CONT_MORE + c1.MAIL_CONT
c1.PRESS = c1.PRESS.replace('>> (Continued on page 43)', c5.PRESS_MORE + '\n\n>> (Continued on page 43)')
c1.PRESS_CONT += c5.PRESS_CONT_MORE
c1.NOTEBOOK_CONT = c1.NOTEBOOK_CONT.replace('## What the summer told us', c5.NOTEBOOK_MORE + '\n\n## What the summer told us')
c1.BELL = c1.BELL.replace('Then he went to Cleveland.', c5.BELL_MORE + '\n\nThen he went to Cleveland.')
c3.F2_CONT = c3.F2_CONT.replace('## What comes next', c5.F2_MORE + '\n\n## What comes next')
c1.ROPE = c1.ROPE.replace('>> (Continued on page 38)', c5.ROPE_MORE + '\n\n>> (Continued on page 38)')
c1.ROPE_CONT = c1.ROPE_CONT.replace('**Do you ever answer nice letters?**', c5.ROPE_CONT_MORE + '\n\n**Do you ever answer nice letters?**')
c2.FLASH2 = c5.FLASH_MORE + c2.FLASH2
c2.TT = c2.TT.replace('## Power Pro', c5.TT_MORE + '\n\n## Power Pro')
c4.LATE_B += c5.LATE_MORE
c4.LATE_B = c4.LATE_B.replace('## Corpus Christi and San Antonio', '## XX').replace('## Mountie flattens Tito', '## Corpus Christi and San Antonio' + c4.LATE_B.split('## Corpus Christi and San Antonio')[1].split('## The Global Dome')[0] + '## Mountie flattens Tito')
c4.LATE_B = c4.LATE_B.split('## XX')[0] + '## The Global Dome' + c4.LATE_B.split('## The Global Dome')[1]
c3.COVER_E = c3.COVER_E.replace('## Bad blood with history', c5.COVER_MORE + '\n\n## Bad blood with history')

ISSUE = 'OCTOBER 1991'
PAGES = {}
KIND = {}

def P(n, kind, body, folio=True, dark=False):
    KIND[n] = kind
    f = ''
    if folio:
        side = 'right' if n % 2 else 'left'
        col = '#fff' if dark else ('#555' if kind == 'color' else '#3a332a')
        f = (f'<div class="abs folio" style="{side}:48px;bottom:30px;color:{col};text-align:{side}">'
             + (f'<b>{n}</b> &nbsp;TNM WRESTLING ILLUSTRATED · {ISSUE}' if n % 2 == 0 else f'TNM WRESTLING ILLUSTRATED · {ISSUE} &nbsp;<b>{n}</b>') + '</div>')
    fl = [(m.start(), int(m.group(1)) * int(m.group(2))) for m in re.finditer(r'class="abs flow fit[^"]*"[^>]*?width:(\d+)px;height:(\d+)px', body)]
    fl.sort(key=lambda t: -t[1])
    for key, (pos, _) in sorted(zip([n, n + 0.5], fl[:2]), key=lambda t: -t[1][0]):
        if key in c5.PQ:
            q = esc(c5.PQ[key]).replace('"', '&quot;')
            body = body[:pos] + body[pos:].replace('class="abs flow fit', f'data-pq="{q}" class="abs flow fit', 1)
    PAGES[n] = f'<section class="pg {kind}" id="p{n}">{body}{f}</section>'

def byline(t, x, y, w, color=None):
    return head(t, x, y, w, 10.5, 'byl', color)

# ---------- 1 COVER ----------
def cover():
    b = '<div class="abs" style="left:0;top:0;width:840px;height:200px;background:#0b0b0b"></div>'
    b += photo('kevinandkerry', 0, 150, 840, 906, '50% 0%', cls='cov')
    b += '<div class="abs" style="left:0;top:150px;width:840px;height:120px;background:linear-gradient(#0b0b0b,#0b0b0b00)"></div>'
    b += '<div class="abs" style="left:0;top:720px;width:840px;height:336px;background:linear-gradient(#0000,#000e)"></div>'
    b += box(24, 12, 792, 34, '<span>FREE INSIDE: FOLD-OUT POSTER OF "STUNNING" STEVE AUSTIN</span><span>· ANDRE THE GIANT CAREER FILE</span>', 'covstrip')
    b += box(48, 52, 300, 30, 'TNM', 'mast1')
    b += box(40, 78, 780, 100, 'WRESTLING ILLUSTRATED', 'mast2')
    b += box(500, 56, 296, 20, 'OCTOBER 1991 · $2.50 U.S. / $3.25 CAN.', 'covdate')
    b += box(560, 470, 236, 300, '''<div class="rbt">THE TWI RATINGS</div><ol><li>Hulk Hogan</li><li>Ric Flair</li><li>Bret Hart</li><li>Nikita Koloff</li><li>Jumbo Tsuruta</li></ol><div class="rbs">Page 14</div>''', 'ratebox')
    b += box(48, 634, 640, 276, '<span class="cw">TEXAS</span><span class="cvs">vs. THE</span><span class="cw">NATURE BOY</span>', 'covhead')
    b += box(48, 916, 560, 70, 'Ric Flair brought the big gold belt to the USWA. The Von Erichs and the Texas Outlaws want it back.', 'covdek')
    b += box(48, 330, 300, 160, '<b>FOUR DAYS IN JULY</b><br>Luger won it. Koloff took it. Inside WCW\'s wildest summer', 'covline')
    b += box(48, 480, 300, 140, '<b>KOBASHI RISING</b><br>All Japan\'s summer of change', 'covline')
    b += box(560, 760, 236, 120, '<b>FACE TO FACE</b><br>Jeff Jarrett on Bret, Eddie and the Nature Boy', 'covline r')
    b += box(684, 930, 112, 76, '<div class="bc"></div><div class="bcn">0 74470 91910 7</div>', 'barcode')
    P(1, 'color', b, folio=False)

# ---------- 2 CONTENTS ----------
def contents():
    b = box(48, 36, 744, 70, 'CONTENTS<span>VOL. 1, NO. 1 · OCTOBER 1991</span>', 'conthead')
    f = ''.join(f'<div class="ci"><span class="cn">{n}</span><div><b>{esc(t)}</b><br>{esc(d)}</div></div>' for n, t, d in c4.CONTENTS_FEATURES)
    d = ''.join(f'<div class="ci sm"><span class="cn">{n}</span><div><b>{esc(t)}</b> {esc(dd)}</div></div>' for n, t, dd in c4.CONTENTS_DEPTS)
    b += box(48, 118, 360, 30, 'FEATURES', 'csub')
    b += box(48, 150, 360, 520, f, 'clist')
    b += box(432, 118, 360, 30, 'DEPARTMENTS', 'csub')
    b += box(432, 150, 360, 560, d, 'clist')
    b += photo('dannydavis', 48, 700, 300, 290, '50% 25%')
    b += box(360, 730, 432, 240, '<b>THE NIGHTMARES</b> survived 66 minutes and three other teams to win the four-corners match at Star Wars. Danny Davis and Ken Wayne are one of eight teams in our tag team special, <b>The Tag Team Summer</b>, on page 30.<br><br><b>ON THE COVER:</b> Kevin and Kerry Von Erich. Ric Flair cost Kevin a match at Star Wars and whispered in Kerry\'s ear in Memphis. Our cover story begins on page 26.', 'ctease')
    P(2, 'news', b)

def staff():
    b = photo('slater', 24, 12, 470, 1032, '50% 30%')
    b += box(60, 900, 400, 90, esc(c4.STAFF_PHOTO_CAP), 'capover2')
    s = ''.join(f'<div class="sr"><span>{esc(a)}</span>{esc(b_)}</div>' for a, b_ in c4.STAFF)
    b += box(518, 40, 274, 60, 'TNM<br><span>WRESTLING ILLUSTRATED</span>', 'smast')
    b += box(518, 112, 274, 520, s, 'stafflist')
    b += flow(md(c4.STAFF_NOTE), 518, 660, 274, 320, 1, 7, 11, 'small')
    P(3, 'news', b)

# ---------- 4-5 MAIL ----------
def mail():
    b = dept('TURNBUCKLE MAIL', 'Letters from our readers')
    b += flow(md(c1.MAIL_A.split('## Sting Is Gone')[0]), 48, 80, 488, 900, 2)
    b += photo('funk', 556, 80, 236, 300, '45% 25%')
    b += box(556, 384, 236, 44, 'READER PHOTO: Terry Funk at the Mid-South Coliseum before Star Wars. (Sent by R. Gaines, Memphis, Tenn.)', 'cap')
    b += photo('mantell', 556, 440, 236, 300, '50% 20%')
    b += box(556, 744, 236, 44, 'READER PHOTO: Dutch Mantell, the Texas Outlaws\' friend, in Dallas. (Sent by J. Ruiz, Grand Prairie, Texas)', 'cap')
    b += box(556, 800, 236, 180, '<div class="tbh">WRITE TO US</div><p>Turnbuckle Mail, TNM Wrestling Illustrated, 47 Ridgeview Road, Paramus, N.J. 07652. Include your name and hometown. Letters may be edited for length.</p>', 'rtab')
    P(4, 'news', b)
    rest = '## Sting Is Gone' + c1.MAIL_A.split('## Sting Is Gone')[1]
    b = dept('TURNBUCKLE MAIL', 'continued')
    b += flow(md(rest) + '<p class="jump">(More letters on page 36)</p>', 48, 80, 488, 900, 2)
    b += box(556, 80, 236, 470, '<div class="enh">EDITOR\'S NOTES</div>' + md(c1.MAIL_NOTES), 'ednotes fit', style='')
    b += photo('brick', 556, 566, 236, 230, '50% 30%')
    b += box(556, 800, 236, 60, 'READER PHOTO: Brickhouse Brown before his Southern title match at Star Wars. (Sent by T. Carver, Tupelo, Miss.)', 'cap')
    b += photo('flamingo', 556, 862, 112, 120, '50% 20%')
    b += photo('honky', 680, 862, 112, 120, '50% 20%')
    b += box(556, 986, 236, 30, 'Scotty Flamingo and the Honky Tonk Man, as seen by our readers.', 'cap')
    P(5, 'news', b)

def press():
    b = dept('PRESS ROW', 'The month in wrestling')
    b += head('TWO CHAMPIONS, ONE BELT AND A GOODBYE', 48, 82, 744, 40, 'hd')
    b += byline('By DALE ROURKE, Senior Editor', 48, 168, 400)
    b += panel(48, 196, 236, 310, 'NIKITA|KOLOFF', 'WCW WORLD HEAVYWEIGHT CHAMPION', [('WON', 'July 18, Cleveland'), ('BEAT', 'Lex Luger (submission)'), ('DEFENSES', '5 in July')], belt=True, size=58)
    b += flow(md(c1.PRESS), 48, 196, 744, 790, 3, spacer=326)
    P(6, 'news', b)

def notebook():
    b = dept('PUBLISHER\'S NOTEBOOK', 'Walter J. Hennessey')
    b += '<div class="abs notepaper" style="left:70px;top:96px;width:700px;height:880px"></div>'
    b += head('WHY WE\'RE HERE', 110, 120, 620, 46, 'hd hand')
    b += flow(md(c1.NOTEBOOK), 120, 200, 620, 740, 1, 9, 19, 'note')
    P(7, 'news', b)

def bell():
    b = dept('THE BELL RINGS', 'Opinion')
    b += head('FOUR DAYS DOESN\'T MAKE A CHAMPION, LEX', 48, 82, 744, 42, 'hd')
    b += byline('By LOU CASTELLANO', 48, 176, 300)
    b += panel(48, 200, 236, 330, 'LEX|LUGER', 'WORLD CHAMPION JULY 14-18', [('WON', 'Steel cage, Baltimore'), ('LOST', 'July 18, Cleveland'), ('REMATCHES', '5, no title')], bg='#2a2a2a', size=54)
    b += flow(md(c1.BELL.replace('## Four Days Doesn\'t Make A Champion, Lex', '')), 300, 200, 492, 780, 2)
    b += box(48, 546, 236, 434, '<div class="tbh">LUGER\'S JULY</div>' + ''.join(f'<p><b>{d}</b> {t}</p>' for d, t in [('July 14, Baltimore:', 'Beat Barry Windham, cage, for the vacant World title.'), ('July 18, Cleveland:', 'Lost the title to Nikita Koloff (passed out).'), ('July 19, Charleston:', 'Lost to Koloff by DQ.'), ('July 22, Nashville:', 'Counted out against Koloff.'), ('July 26, Oakland:', 'Lost to Koloff by DQ; hit him with the belt.'), ('July 27, Phoenix:', 'Pinned by Ron Simmons in a tag match, 1:03.'), ('July 28, El Paso:', 'Lost to Koloff by DQ.'), ('July 29, San Antonio:', 'Beat Simmons by DQ.'), ('July 30, Corpus Christi:', 'Counted out against Koloff.')]), 'rtab hist')
    P(8, 'news', b)

def closewatch():
    b = dept('CLOSE WATCH', 'Rising stars around the world')
    b += head('THE ONES TO WATCH', 48, 82, 744, 44, 'hd')
    b += panel(48, 150, 236, 250, 'TOM|ZENK', 'WCW', [('DEBUT', 'Great American Bash'), ('FINISHER', 'Flying cross body')], size=50)
    b += flow(md(c2.CW_ZENK), 300, 150, 492, 400, 2)
    b += panel(556, 570, 236, 250, 'KENTA|KOBASHI', 'ALL JAPAN', [('AGE', '24'), ('BEST WIN', 'Rick Rude, July 17')], bg='#3a2a14', size=44)
    b += flow(md(c2.CW_KOBASHI), 48, 570, 492, 410, 2)
    P(9, 'news', b)
    b = dept('CLOSE WATCH', 'continued')
    b += panel(48, 80, 236, 240, 'DIAMOND|STUDD', 'USWA', [('DEBUT', 'Star Wars, July 1'), ('FINISHER', 'Diamond Death Drop')], bg='#1d2b3a', size=44)
    b += flow(md(c2.CW_STUDD), 300, 80, 492, 430, 2)
    b += panel(556, 540, 236, 240, 'TOSHIYO|YAMADA', 'CMLL', [('WON', 'La Diabólica\'s hair'), ('WHERE', 'Verano de Escándalo')], bg='#3a1420', size=40)
    b += flow(md(c2.CW_YAMADA), 48, 540, 492, 440, 2)
    b += box(556, 800, 236, 180, '<b>NEXT MONTH IN CLOSE WATCH:</b> The Lightning Kid, Chris Benoit, Makhan Singh and the Love Machine, who says he has never heard of Art Barr.', 'tip')
    P(10, 'news', b)

def territory():
    parts = c2.TT.split('## GWF')
    b = dept('TERRITORY TALK', 'News from the smaller promotions')
    b += head('BEYOND THE BIG TWO', 48, 82, 744, 44, 'hd')
    b += byline('By CARL WEEMS', 48, 136, 300)
    b += photo('jamie', 48, 162, 236, 210, '50% 30%')
    b += box(48, 376, 236, 40, 'Jamie Dundee has a chain and Paul Ellering. His father has the TV title.', 'cap')
    b += photo('scottsteiner', 48, 430, 236, 250, '50% 20%')
    b += box(48, 684, 236, 40, 'Scott Steiner: Calculated Force meets Dan Spivey in a dog collar match August 17.', 'cap')
    b += photo('christopher', 48, 740, 236, 170, '40% 30%')
    b += box(48, 914, 236, 40, 'Brian Christopher fell to the Diamond Studd in Jonesboro.', 'cap')
    b += flow(md(parts[0]), 300, 162, 492, 820, 2)
    P(11, 'news', b)
    b = dept('TERRITORY TALK', 'continued')
    b += flow(md('## GWF' + parts[1]), 48, 80, 488, 900, 2)
    b += box(556, 80, 236, 330, '<div class="tbh">GWF TV TITLE TOURNAMENT</div><p><b>Quarterfinals</b></p><p>The Patriot beat Terry Garvin</p><p>Makhan Singh beat Brian Adias</p><p>Stan Lane beat Doug Somers</p><p>Gary Young beat Adrian Street</p><p><b>Semifinals (August 1)</b></p><p>The Patriot vs. Stan Lane</p><p>Makhan Singh vs. Gary Young</p>', 'rtab hist')
    b += box(556, 430, 236, 300, '<div class="tbh">TRI-STATE TOURNAMENT</div><p><b>Semifinals, Allentown, Aug. 15</b></p><p>Al Snow vs. Action Jackson</p><p>Chris Candido vs. J.T. Smith</p><p><b>Final, McGonigle Hall, Aug. 31</b></p><p>Winners meet for the vacant Tri-State title.</p>', 'rtab hist')
    b += box(556, 750, 236, 230, '<div class="tbh">ALL STAR: MID-HEAVYWEIGHT TOURNAMENT</div><p>Quarterfinals at Bognor (Aug. 2), Brean Sands (Aug. 7), Ayr (Aug. 14) and Camber Sands (Aug. 21). Field: Regal, Saint, Dean, Collins, Hamada, Kroffat, Black Magic, Bruce Hart.</p>', 'rtab hist')
    P(12, 'news', b)

def rope():
    b = dept('SECOND ROPE', 'Gus Pryor answers your mail')
    b += head('NO, YOU\'RE NOT CRAZY. YOU\'RE LATE.', 48, 82, 744, 42, 'hd')
    b += box(48, 140, 236, 270, '<div class="gus">GUS<br>PRYOR</div><div class="gus2">"I have never answered a nice letter."</div>', 'guspanel')
    b += photo('hansen', 48, 424, 236, 260, '50% 25%')
    b += box(48, 688, 236, 40, 'Stan Hansen: still can\'t see without his glasses, still hits harder than you.', 'cap')
    b += flow(md(c1.ROPE), 300, 140, 492, 840, 2)
    P(13, 'news', b)

# ---------- 14-15 RATINGS ----------
SINGLES = [('Hulk Hogan', 'WWF', '302', 'Venice Beach, Calif.', 'WWF Champion'), ('Ric Flair', 'USWA', '243', 'Charlotte, N.C.', 'Big gold belt'), ('Bret Hart', 'USWA', '234', 'Calgary, Alta.', 'USWA Unified Champion'), ('Nikita Koloff', 'WCW', '284', 'Lithuania', 'WCW World Champion'), ('Jumbo Tsuruta', 'AJPW', '280', 'Yamanashi, Japan', 'Triple Crown Champion'), ('Rick Rude', 'WCW', '252', 'Robbinsdale, Minn.', 'U.S. Champion'), ('Riki Chōshu', 'NJPW', '255', 'Yamaguchi, Japan', 'IWGP Champion'), ('Mr. Perfect', 'WWF', '235', 'Robbinsdale, Minn.', 'Intercontinental Champion'), ('The Undertaker', 'WWF', '328', 'Death Valley', ''), ('Bob Backlund', 'ASW', '234', 'Princeton, Minn.', '')]
TAGS = [('Legion of Doom', 'WWF', 'WWF Tag Team Champions'), ('Miracle Violence Connection', 'AJPW', 'All Japan World Tag Champions'), ('Fabulous Freebirds', 'WCW', 'WCW World Tag Champions'), ('Hirata & Hashimoto', 'NJPW', 'IWGP Tag Team Champions'), ('Misawa & Kobashi', 'AJPW', ''), ('Can-Am Express', 'AJPW', 'All Asia Tag Champions'), ('Calculated Force', 'USWA', ''), ('The Rockers', 'WWF', ''), ('Volador & El Hijo del Santo', 'CMLL', 'Mexican National Tag Champions'), ('Nasty Boys', 'WWF', '')]
PROMOBOX = [
    ('WWF', 'Hulk Hogan', ['Mr. Perfect', 'The Undertaker', 'Sgt. Slaughter', 'Sid Justice', 'Tito Santana', 'Jake Roberts', 'Ted DiBiase', 'Big Boss Man', 'The Mountie', 'SATO']),
    ('WCW', 'Nikita Koloff', ['Lex Luger', 'Rick Rude', 'Barry Windham', 'Brian Pillman', 'Paul Orndorff', 'Rick Steiner', 'Arn Anderson', 'Big Van Vader', 'Tom Zenk', 'Bobby Eaton']),
    ('USWA', 'Bret Hart', ['Kerry Von Erich', 'Ric Flair', 'Terry Funk', 'Steve Austin', 'Jeff Jarrett', 'Eddie Gilbert', 'Kevin Von Erich', 'Diamond Studd', 'Andre the Giant', 'Brickhouse Brown']),
    ('ALL JAPAN', 'Jumbo Tsuruta', ['Steve Williams', 'Mitsuharu Misawa', 'Kenta Kobashi', 'Terry Gordy', 'Stan Hansen', 'Akira Taue', 'Johnny Ace', 'Dan Kroffat', 'Dynamite Kid', 'Doug Furnas']),
    ('NEW JAPAN', 'Riki Chōshu', ['Masahiro Chono', 'Keiji Mutoh', 'Tatsumi Fujinami', 'Bam Bam Bigelow', 'Shinya Hashimoto', 'Scott Norton', 'Jushin Liger (Jr.)', 'El Samurai', 'Kim Duk', 'Hiroyoshi Tenzan']),
    ('CMLL', 'Konnan', ['Cien Caras', 'Negro Casas', 'Atlantis', 'Octagón', 'El Dandy', 'Blue Panther', 'Chavo Guerrero', 'Eddie Guerrero', 'The Love Machine', 'Satánico']),
    ('POWER PRO', 'Chris Jericho', ['Michael Modest', 'Mike Awesome', 'Marcus Bagwell', 'Chris Benoit', 'The Lightning Kid', 'Lance Storm', 'Bart Gunn', 'Ace Steel', 'Leatherface', 'Johnny B. Badd']),
    ('FMW', 'Vacant', ['Atsushi Onita', 'Mr. Pogo', 'Kevin Sullivan', 'Tarzan Goto', 'The Sheik', 'Big Titan', 'Sabu', 'Ricky Fuji', 'The Gladiator', 'Mitsuhiro Matsunaga']),
    ('ALL STAR', 'Giant Haystacks', ['Bob Backlund', 'Big Daddy', 'Gary Albright', 'Robbie Brookside', 'Johnny Saint', 'Steve Regal', 'Tony St. Clair', 'Doc Dean', 'Fit Finlay', 'Kendo Nagasaki']),
    ('TRI-STATE', 'Vacant', ['Al Snow', 'Austin Idol', 'Chris Candido', 'J.T. Smith', 'Action Jackson', 'Buddy Landell', 'Bob Armstrong', 'Mr. Sandman', 'Bad News Brown', 'Bunkhouse Buck']),
    ('GWF', 'Vacant', ['Makhan Singh', 'The Patriot', 'Stan Lane', 'Gary Young', 'Al Perez', 'John Hawk', 'Jerry Lynn', 'Big Bully Busick', 'Adrian Street', 'Axl Rotten']),
]
POPULAR = ['Sting', 'Hulk Hogan', 'Kerry Von Erich', 'Nikita Koloff', 'Kenta Kobashi', 'Legion of Doom', 'Konnan', 'Tom Zenk', 'Atsushi Onita', 'Big Daddy']
HATED = ['Rick Rude', 'Ric Flair', 'Sgt. Slaughter', 'Lex Luger', 'Mr. Pogo', 'Ted DiBiase', 'La Diabólica', 'Jamie Dundee', 'The Mountie', 'Giant Haystacks']

def ratebox(name, champ, ten):
    li = ''.join(f'<li>{esc(x)}</li>' for x in ten)
    return f'<div class="pbox"><div class="pbh">{esc(name)}</div><div class="pbc">Champion: <b>{esc(champ)}</b></div><ol>{li}</ol></div>'

def ratings():
    b = dept('THE RATINGS', 'Part one')
    b += head('THE TWI RATINGS', 48, 80, 744, 50, 'hd')
    rows = ''.join(f'<tr><td class="rn">{i+1}</td><td><b>{esc(n)}</b><br><span>{esc(p)} · {w} lbs. · {esc(h)}</span></td><td class="lm">—</td><td class="tt">{esc(t)}</td></tr>' for i, (n, p, w, h, t) in enumerate(SINGLES))
    b += box(48, 140, 470, 470, f'<div class="tbh">TOP 10 SINGLES</div><table class="rt"><tr><th>#</th><th>Wrestler</th><th>Last</th><th>Title</th></tr>{rows}</table>', 'rtab')
    rows = ''.join(f'<tr><td class="rn">{i+1}</td><td><b>{esc(n)}</b><br><span>{esc(p)}</span></td><td class="lm">—</td><td class="tt">{esc(t)}</td></tr>' for i, (n, p, t) in enumerate(TAGS))
    b += box(534, 140, 258, 470, f'<div class="tbh">TOP 10 TAG TEAMS</div><table class="rt sm"><tr><th>#</th><th>Team</th><th>Last</th><th></th></tr>{rows}</table>', 'rtab')
    bx = ''.join(ratebox(*p) for p in PROMOBOX[:6])
    b += box(48, 626, 744, 360, bx, 'pboxes')
    P(14, 'news', b)
    b = dept('THE RATINGS', 'Part two')
    b += flow(md(c2.RATINGS_HOW), 48, 80, 744, 110, 2, 7.6, 10)
    pl = ''.join(f'<li>{esc(x)}</li>' for x in POPULAR)
    hl = ''.join(f'<li>{esc(x)}</li>' for x in HATED)
    b += box(48, 200, 236, 330, f'<div class="tbh">MOST POPULAR</div><ol class="big">{pl}</ol>', 'rtab')
    b += box(300, 200, 236, 330, f'<div class="tbh">MOST HATED</div><ol class="big">{hl}</ol>', 'rtab')
    cume = ''.join(f'<tr><td>{esc(n)}</td><td class="pt">{10-i}</td></tr>' for i, (n, *_r) in enumerate(SINGLES))
    b += box(552, 200, 240, 330, f'<div class="tbh">CUMULATIVE RATINGS</div><table class="rt sm">{cume}</table>' + md(c2.RATINGS_CUME), 'rtab cume')
    bx = ''.join(ratebox(*p) for p in PROMOBOX[6:])
    b += box(48, 546, 744, 440, bx, 'pboxes five')
    P(15, 'news', b)

def mailbag():
    b = dept('RATINGS MAILBAG', 'Norma Kaye answers your questions')
    b += head('WHY HOGAN IS NO. 1', 48, 82, 744, 46, 'hd')
    b += photo('kerry', 556, 150, 236, 300, '50% 25%')
    b += box(556, 454, 236, 40, 'Kerry Von Erich: No. 3 on the Most Popular list, and 60 minutes away from finding out how high he can go.', 'cap')
    b += flow(md(c2.MAILBAG), 48, 150, 492, 830, 2)
    b += box(556, 520, 236, 460, '<div class="tbh">THE NUMBER ONES</div><p><b>Singles:</b> Hulk Hogan</p><p><b>Tag teams:</b> Legion of Doom</p><p><b>Most Popular:</b> Sting</p><p><b>Most Hated:</b> Rick Rude</p><p class="sm">Sting is No. 1 on the Most Popular list in the month he left WCW. Rick Rude, who beat him for the U.S. title, is No. 1 on the Most Hated list. Our readers have long memories.</p>', 'rtab ones')
    P(16, 'news', b)

def flashback():
    b = dept('FLASHBACK', 'From the files')
    b += head('SUMMERS PAST', 48, 82, 744, 46, 'hd')
    b += byline('By HAROLD "HAP" LINDQVIST', 48, 140, 400)
    b += panel(48, 170, 236, 290, '1981', 'TEN YEARS AGO', [('CHAMPION', 'Dusty Rhodes'), ('WWF', 'Bob Backlund')], bg='#2b2418', size=80)
    b += flow(md(c2.FLASH), 300, 170, 492, 810, 2)
    b += box(48, 480, 236, 500, '<div class="tbh">THIS MONTH IN HISTORY</div><p><b>July 26, 1986:</b> Dusty Rhodes beats Ric Flair for the World title in a cage in Greensboro.</p><p><b>July 7, 1990:</b> Sting beats Ric Flair for the World title at the Great American Bash in Baltimore.</p><p><b>June 21, 1981:</b> Dusty Rhodes beats Harley Race for the World title at the Omni.</p><p><b>September 17, 1981:</b> Ric Flair beats Dusty Rhodes for his first World title in Kansas City.</p>', 'rtab hist')
    P(17, 'news', b)
    b = dept('FLASHBACK', 'continued')
    b += flow(md(c2.FLASH2), 48, 80, 744, 900, 3)
    P(18, 'news', b)

# ---------- COLOR FEATURES ----------
def feat1():
    b = panel(24, 12, 792, 1032, '', '', [], bg='#0d1b2a')
    b += box(60, 60, 720, 520, 'FOUR<br>DAYS<br>IN JULY', 'giant', style='color:#fff')
    b += box(60, 600, 720, 80, 'Lex Luger waited four years for the World title. He kept it four days.', 'fdek', style='color:' + GOLD)
    b += byline('By MIKE DUNLEAVY', 60, 690, 400, '#ddd')
    b += flow(md(c3.F1_A), 60, 720, 720, 270, 2, 9, 16.5, 'wh')
    P(19, 'color', b, dark=True)
    b = panel(24, 12, 400, 1032, 'NIKITA|KOLOFF', 'WCW WORLD HEAVYWEIGHT CHAMPION', [('WON', 'July 18, 1991'), ('WHERE', 'Convention Center, Cleveland'), ('HOW', 'Front facelock, 23:17'), ('BEAT', 'Lex Luger')], bg='#7a0c18', belt=True, size=86)
    b += flow(md(c3.F1_B), 446, 60, 346, 920, 1, 9, 15)
    P(20, 'color', b)
    b = panel(436, 12, 380, 520, 'RICK|RUDE', 'U.S. CHAMPION SINCE JULY 19', [('BEAT', 'Sting, 27:07'), ('WHERE', 'Charleston, W.Va.')], bg='#22113a', size=80)
    b += photo('ricksteiner', 436, 548, 356, 330, '50% 20%')
    b += box(436, 882, 356, 60, 'Rick Steiner lost to Rude at the Bash. He meets Paul Orndorff in the TV title final on WCW Pro, August 4.', 'cap')
    b += flow(md(c3.F1_C), 48, 60, 370, 920, 1, 9, 15)
    P(21, 'color', b)

def ftf():
    b = photo('jarrett', 24, 12, 470, 1032, '50% 20%')
    b += box(500, 40, 120, 960, 'FACE TO FACE', 'vert')
    b += box(620, 60, 172, 60, 'JEFF<br>JARRETT', 'ftfname')
    b += box(620, 150, 172, 90, 'Interview by TERESA VANCE', 'byl small')
    b += flow(md(c3.FTF_OPEN) + '<p class="jump">(Continued on page 41)</p>', 620, 200, 172, 780, 1, 8, 13)
    P(22, 'color', b)
    b = panel(24, 12, 792, 1032, '', '', [], bg='#111')
    b += box(60, 70, 720, 400, '"I LEARNED MORE IN 20 MINUTES WITH BRET HART THAN IN A YEAR OF WRESTLING EVERYBODY ELSE."', 'pull', style='color:#fff')
    b += box(60, 520, 720, 60, '— JEFF JARRETT', 'pullby', style='color:' + GOLD)
    b += panel(60, 620, 720, 330, 'JULY 1991', 'JEFF JARRETT\'S MONTH', [('JULY 1', 'Lost to Eddie Gilbert, cage, Star Wars'), ('JULY 13', 'Beat Doug Gilbert, Las Vegas leglock, Louisville'), ('JULY 27', 'Lost to Bret Hart, Unified title, Nashville')], bg='#222', size=60)
    P(23, 'color', b, dark=True)

def feat2():
    b = photo('kawada', 24, 12, 792, 600, '50% 25%')
    b += box(48, 530, 744, 70, 'ALL JAPAN\'S SUMMER OF CHANGE', 'fhd', style='color:#fff;font-size:54px')
    b += box(48, 640, 744, 50, 'Kawada walked out. Kobashi stepped in. Jumbo kept the Triple Crown through all of it.', 'fdek', style='color:#b00')
    b += byline('By KEN ISHIDA, Japan Correspondent', 48, 690, 500)
    b += flow(md(c3.F2_A), 48, 716, 744, 270, 3, 8.5, 11.5)
    b += box(48, 990, 400, 20, 'Toshiaki Kawada lost the World Tag titles in Okayama on July 15 and walked out.', 'cap')
    P(24, 'color', b)
    b = photo('daveyboy', 436, 12, 380, 560, '50% 20%')
    b += box(436, 576, 356, 40, 'Davey Boy Smith worked his last All Japan match at the Budokan, losing to Kobashi.', 'cap')
    b += photo('hansen', 436, 640, 356, 320, '45% 20%')
    b += box(436, 964, 356, 40, 'Stan Hansen: "Next year he\'ll hit harder than me."', 'cap')
    b += flow(md(c3.F2_B) + '<p class="jump">(Continued on page 39)</p>', 48, 60, 370, 920, 1, 9, 17)
    P(25, 'color', b)

def coverstory():
    b = photo('kevinandkerry', 24, 12, 560, 1032, '50% 30%')
    b += box(596, 40, 196, 120, 'COVER STORY', 'kick')
    b += box(596, 80, 196, 400, 'TEXAS<br>vs.<br>THE<br>NATURE<br>BOY', 'fhd2')
    b += byline('By RAY DELACROIX', 596, 480, 196)
    b += flow(md(c3.COVER_A), 596, 510, 196, 470, 1, 9, 12)
    b += box(48, 990, 520, 20, 'Kevin and Kerry Von Erich: one wants Flair, one wants Bret Hart.', 'cap wh')
    P(26, 'color', b)
    b = panel(24, 12, 792, 300, 'THE TEXAS OUTLAWS', 'TERRY FUNK · KEVIN VON ERICH · CHRIS ADAMS · ERIC EMBRY · TOM PRICHARD', [], bg='#5a1a0a', size=70)
    b += photo('funk', 48, 330, 360, 300, '50% 30%')
    b += box(48, 634, 360, 40, 'Terry Funk: Flair beat him with a handful of tights in Dallas.', 'cap')
    b += photo('embry', 48, 690, 170, 280, '50% 15%')
    b += photo('prichard', 238, 690, 170, 280, '50% 15%')
    b += box(48, 974, 360, 30, 'Eric Embry and Tom Prichard, Texas Outlaws.', 'cap')
    b += flow(md(c3.COVER_B + c3.COVER_C), 428, 330, 364, 650, 2, 8.5, 11.5)
    P(27, 'color', b)
    b = panel(24, 12, 792, 440, '"COME GET IT."', 'RIC FLAIR, NASHVILLE, JULY 27', [], bg='#c9a227', fg='#111', accent='#111', size=110)
    b += flow(md(c3.COVER_D), 48, 470, 744, 510, 3, 8.5, 14)
    P(28, 'color', b)
    b = photo('kerry', 436, 12, 380, 520, '50% 20%')
    b += box(436, 536, 356, 40, 'Kerry Von Erich: Iron Man II with Bret Hart, August 17 in Dallas.', 'cap')
    b += photo('bret', 436, 590, 356, 390, '50% 25%')
    b += flow(md(c3.COVER_E), 48, 60, 370, 920, 1, 8.5, 12)
    P(29, 'color', b)

def feat3():
    b = photo('steinerbros', 24, 12, 792, 520, '50% 35%')
    b += box(48, 548, 744, 120, 'THE TAG TEAM SUMMER', 'fhd', style='color:#111')
    b += box(48, 640, 744, 40, 'New champions on three continents, and the best month for teams in years.', 'fdek', style='color:#b00')
    b += byline('By JOANNE PRUITT', 48, 690, 400)
    b += flow(md(c3.F3_A), 48, 716, 744, 270, 3, 8.5, 11.5)
    b += box(48, 490, 600, 30, 'The Steiner Brothers: Rick is in WCW, Scott is in the USWA.', 'capover3')
    P(30, 'color', b)
    b = panel(24, 12, 400, 1032, 'FABULOUS|FREEBIRDS', 'FIRST WCW WORLD TAG TEAM CHAMPIONS', [('WON', 'July 20, Johnson City'), ('BEAT', 'Young Pistols'), ('WITH', 'Diamond Dallas Page')], bg='#0a3a5a', belt=True, size=62)
    b += flow(md(c3.F3_B), 446, 60, 346, 380, 1, 9, 14)
    b += panel(446, 470, 346, 510, 'LEGION|OF DOOM', 'WWF TAG TEAM CHAMPIONS', [('WON', 'July 20, Spectrum'), ('SCORE', '7 falls to 4'), ('TIME', '55:59')], bg='#222', accent='#e33', size=58)
    P(31, 'color', b)
    b = panel(24, 12, 792, 330, 'LOS GUERREROS', 'EDDIE · CHAVO · FUERZA: FIRST CMLL WORLD TRIOS CHAMPIONS', [], bg='#0d5a2a', size=80)
    b += flow(md(c3.F3_C), 48, 360, 488, 620, 2, 8.5, 14)
    b += box(556, 360, 236, 620, '<div class="tbh">TAG TEAM CHAMPIONS</div>' + ''.join(f'<p><b>{a}</b><br>{t}</p>' for a, t in [('WWF', 'Legion of Doom'), ('WCW', 'Fabulous Freebirds'), ('All Japan (World)', 'Miracle Violence Connection'), ('All Japan (All Asia)', 'Can-Am Express'), ('New Japan (IWGP)', 'Hirata & Hashimoto'), ('CMLL (Trios)', 'Eddie, Chavo & Fuerza Guerrera'), ('Mexico (National)', 'Volador & El Hijo del Santo'), ('USWA', 'No champions'), ('GWF', 'To be crowned'), ('FMW (WWA Martial Arts)', 'Vacant')]), 'rtab hist')
    P(32, 'color', b)
    b = photo('dannydavis', 436, 12, 190, 300, '50% 20%')
    b += photo('kenwayne', 626, 12, 190, 300, '50% 25%')
    b += box(436, 316, 356, 30, 'The Nightmares: Danny Davis and Ken Wayne.', 'cap')
    b += photo('spivey', 436, 360, 356, 360, '50% 20%')
    b += box(436, 724, 356, 40, 'Dan Spivey has powerbombed Scott Steiner twice. The dog collar is next.', 'cap')
    b += panel(436, 780, 356, 200, 'CALCULATED|FORCE', 'SCOTT STEINER & TULLY BLANCHARD', [], bg='#333', size=40)
    b += flow(md(c3.F3_D), 48, 60, 370, 920, 1, 8.5, 13.5)
    P(33, 'color', b)

def poll():
    b = dept('READER POLL', 'You make the call')
    b += head('THE SUMMER DREAM TOURNAMENT', 48, 82, 744, 44, 'hd')
    b += flow(md(c3.POLL), 48, 140, 744, 170, 3, 8, 13)
    seeds = [('Hulk Hogan', 'Bob Backlund'), ('Riki Chōshu', 'Kenta Kobashi'), ('Bret Hart', 'Rick Rude'), ('Nikita Koloff', 'Mr. Perfect'), ('Ric Flair', 'The Undertaker'), ('Jumbo Tsuruta', 'Steve Austin'), ('Jushin Liger', 'Brian Pillman'), ('Konnan', 'Sting')]
    br = '<div class="bracket">'
    for i, (a, c) in enumerate(seeds):
        br += f'<div class="bm" style="top:{i*80}px"><div class="bs">{esc(a)}</div><div class="bs">{esc(c)}</div></div>'
    for i in range(4):
        br += f'<div class="bm r2" style="top:{i*160+40}px"><div class="bs"></div><div class="bs"></div></div>'
    for i in range(2):
        br += f'<div class="bm r3" style="top:{i*320+120}px"><div class="bs"></div><div class="bs"></div></div>'
    br += '<div class="bm r4" style="top:280px"><div class="bs"></div><div class="bs"></div></div><div class="champ">CHAMPION</div></div>'
    b += box(48, 330, 744, 650, br, 'brwrap')
    P(34, 'news', b)
    b = dept('READER POLL', 'continued')
    b += flow(md(c3.POLL2), 48, 80, 488, 430, 2, 8.5, 13)
    form = '<div class="tbh">OFFICIAL BALLOT</div>' + ''.join(f'<div class="fl"><span>{t}</span></div>' for t in ['Dream Tournament champion', 'Runner-up', 'Flair\'s next challenger', 'Best team in the world', 'Best match of July', 'Your name', 'Street address', 'City, state, ZIP', 'Age'])
    form += '<p class="sm">Mail to: Reader Poll, TNM Wrestling Illustrated, 47 Ridgeview Road, Paramus, N.J. 07652. Ballots must be postmarked by September 15, 1991. Photocopies are accepted.</p>'
    b += box(556, 80, 236, 600, form, 'ballot')
    b += photo('maggs', 48, 530, 360, 440, '50% 30%')
    b += box(48, 974, 360, 30, 'Joey Maggs: not seeded, but our readers wrote him in anyway.', 'cap')
    b += box(428, 700, 364, 280, '<div class="tbh">LAST CHANCE</div><p>Results of all four ballots appear in the November issue, on sale October 1. Ten ballots will be drawn at random from the correct Dream Tournament picks. Each winner gets a one-year subscription to TNM Wrestling Illustrated.</p><p>One ballot per reader, please. We know who you are, Dwayne.</p>', 'rtab')
    P(35, 'news', b)

def conts():
    b = dept('TURNBUCKLE MAIL', 'Continued from page 5')
    b += flow(md(c1.MAIL_CONT), 48, 80, 488, 900, 2)
    b += photo('rexking', 556, 80, 236, 300, '50% 20%')
    b += box(556, 384, 236, 44, 'READER PHOTO: Rex King of the Memphis Mafia. (Sent by D. Moss, Paducah, Ky.)', 'cap')
    b += photo('moondogspot', 556, 440, 236, 300, '50% 20%')
    b += box(556, 744, 236, 44, 'READER PHOTO: Moondog Spot, who turned on Mark Canterbury at Star Wars. (Sent by L. Hearn, Tupelo, Miss.)', 'cap')
    b += photo('condrey', 556, 800, 236, 180, '50% 25%')
    P(36, 'news', b)
    b = dept('PUBLISHER\'S NOTEBOOK', 'Continued from page 7')
    b += '<div class="abs notepaper" style="left:70px;top:96px;width:700px;height:880px"></div>'
    b += flow(md(c1.NOTEBOOK_CONT), 120, 130, 620, 820, 2, 8.5, 15, 'note')
    P(37, 'news', b)
    b = dept('SECOND ROPE', 'Continued from page 13')
    b += flow(md(c1.ROPE_CONT), 48, 80, 488, 900, 2)
    b += box(556, 80, 236, 270, '<div class="gus">ASK<br>GUS</div><div class="gus2">Second Rope, TNM Wrestling Illustrated, 47 Ridgeview Road, Paramus, N.J. 07652. Don\'t be nice.</div>', 'guspanel')
    b += photo('scotttaylor', 556, 370, 236, 260, '40% 30%')
    b += box(556, 634, 236, 44, 'Scott Taylor lost to Scotty Flamingo\'s low blow in Louisville. Gus says he should have seen it coming.', 'cap')
    b += photo('lawler', 556, 690, 236, 290, '50% 20%')
    P(38, 'news', b)
    b = dept('ALL JAPAN\'S SUMMER OF CHANGE', 'Continued from page 25')
    b += photo('kawada', 48, 80, 236, 340, '50% 25%')
    b += box(48, 424, 236, 40, 'Kawada with the belts he lost in Okayama. Where he goes next is anyone\'s guess.', 'cap')
    b += flow(md(c3.F2_CONT), 300, 80, 492, 900, 2)
    b += box(48, 490, 236, 490, '<div class="tbh">ALL JAPAN CHAMPIONS</div>' + ''.join(f'<p><b>{a}</b><br>{t}</p>' for a, t in [('Triple Crown', 'Jumbo Tsuruta. Beat Kobashi (July 15), Dory Funk Jr. (July 19) and Steve Williams (July 27).'), ('World Tag Team', 'Miracle Violence Connection. Won the belts July 15; beat the Fantastics and Misawa & Kobashi.'), ('All Asia Tag Team', 'Can-Am Express. Four defenses in July.'), ('World Junior', 'Yoshinari Ogawa is the No. 1 contender.')]), 'rtab hist')
    P(39, 'news', b)
    b = dept('THE BELL RINGS', 'Continued from page 8')
    b += flow(md(c1.BELL_CONT), 48, 80, 488, 900, 2)
    b += panel(556, 80, 236, 400, 'NIKITA|KOLOFF', 'THE CHAMPION', [('JULY 19', 'DQ win, Charleston'), ('JULY 22', 'Count-out, Nashville'), ('JULY 26', 'DQ win, Oakland'), ('JULY 28', 'DQ win, El Paso'), ('JULY 30', 'Count-out, Corpus')], bg='#7a0c18', size=44)
    b += panel(556, 500, 236, 480, 'HARLEY|RACE', 'IN LUGER\'S CORNER', [('WORLD TITLES', 'Eight reigns'), ('FIRST', 'May 1973'), ('NOW', 'Manager')], bg='#222', size=46)
    P(40, 'news', b)
    q = c3.FTF_CONT
    cut = q.index('Q: What about Ric Flair?')
    b = dept('FACE TO FACE: JEFF JARRETT', 'Continued from page 22')
    b += flow(md(q[:cut]), 48, 80, 488, 900, 2)
    b += panel(556, 80, 236, 900, 'JEFF|JARRETT', 'THE FILE', c5.JARRETT_FILE, bg='#16130f', size=52)
    P(41, 'news', b)
    b = dept('FACE TO FACE: JEFF JARRETT', 'continued')
    b += photo('jarrett', 556, 80, 236, 340, '50% 15%')
    b += box(556, 424, 236, 40, 'Jarrett: "I\'m 24 years old. I\'ll still be here when he\'s done with them."', 'cap')
    b += photo('douggilbert', 556, 480, 236, 240, '50% 25%')
    b += box(556, 724, 236, 40, 'Doug Gilbert gave up to Jarrett\'s leglock in Louisville.', 'cap')
    b += photo('eddiegilbert', 556, 780, 236, 200, '50% 25%')
    b += flow(md(q[cut:]), 48, 80, 492, 900, 2)
    P(42, 'news', b)
    b = dept('PRESS ROW', 'Continued from page 6')
    b += flow(md(c1.PRESS_CONT), 48, 80, 744, 900, 3)
    P(43, 'news', b)

def resultpages():
    bl = results.build()
    pages = results.split(bl, 4)
    for i, h in enumerate(pages):
        n = 44 + i
        b = dept('RESULTS FROM EVERYWHERE', 'July 1991' if i == 0 else 'continued')
        b += flow(h, 48, 76, 744, 912, 4, 5.8, 8.6, 'res', gap=10)
        P(n, 'news', b)

def late():
    b = box(48, 36, 744, 120, '<div class="lnp">The Late Edition</div><div class="lnl"><span>VOL. 1 · NO. 1</span><span>TNM WRESTLING ILLUSTRATED\'S NEWS SECTION</span><span>THURSDAY, AUGUST 1, 1991</span></div>', 'latehead')
    b += flow(md(c4.LATE_LEAD), 48, 170, 744, 330, 3, 8, 13.5, 'lead')
    b += flow(md(c4.LATE_B.split('## Mountie flattens Tito')[0]), 48, 515, 488, 470, 2)
    b += box(556, 515, 236, 470, '<div class="wireh">SCOREBOARD</div><p><b>July 29, San Antonio:</b> Windham d. Rude by DQ. Koloff d. Arn Anderson.</p><p><b>July 30, Corpus Christi:</b> Koloff d. Luger by count-out. Freebirds d. Killer Bees.</p><p><b>July 30, Sumo Hall:</b> Mutoh d. Inoki. Chōshu d. Chono.</p><p><b>July 30, Haibara:</b> Pogo d. Ricky Fuji.</p><p><b>July 31, Scranton:</b> Mountie d. Tito Santana.</p><p><b>July 31, Jonesboro:</b> Studd d. Brian Christopher.</p><p><b>July 31, Minehead:</b> Big Daddy & Parsons d. Haystacks & Albright.</p><p><b>July 31, Fukui:</b> Onita & Fuji d. Pogo & Goto.</p>', 'wire')
    P(48, 'news', b)
    b = box(48, 36, 744, 40, '<span>THE LATE EDITION</span><span>AUGUST 1, 1991</span>', 'latehead2')
    b += photo('rougeau', 48, 90, 488, 330, '50% 22%')
    b += box(48, 424, 488, 20, 'The Mountie choked out Tito Santana in Scranton after a shot from Jimmy Hart\'s megaphone.', 'cap')
    b += flow(md('## Mountie flattens Tito' + c4.LATE_B.split('## Mountie flattens Tito')[1]), 48, 456, 488, 524, 2, 7.6, 13)
    b += box(556, 90, 236, 890, '<div class="wireh">OVERSEAS WIRE</div>' + md(c4.WIRE), 'wire fit', style='')
    P(49, 'news', b)

def career():
    b = '<div class="abs cork" style="left:24px;top:12px;width:792px;height:1032px"></div>'
    b += box(60, 50, 720, 80, 'CAREER FILE', 'cfh')
    b += box(60, 140, 470, 860, md(c4.CAREER), 'typed fit', style='')
    b += '<div class="abs snap" style="left:560px;top:150px;width:220px;height:170px;transform:rotate(3deg)"><img src="img/andre.jpg" style="object-position:50% 30%"><div>Andre the Giant</div></div>'
    b += '<div class="abs snap" style="left:552px;top:360px;width:230px;height:180px;transform:rotate(-4deg)"><img src="img/andre2.jpg" style="object-position:50% 20%"><div>The Eighth Wonder</div></div>'
    b += '<div class="abs pin" style="left:660px;top:146px"></div><div class="abs pin" style="left:655px;top:356px"></div>'
    P(50, 'color', b)
    b = '<div class="abs cork" style="left:24px;top:12px;width:792px;height:1032px"></div>'
    tl = ''.join(f'<div class="tli"><span>{esc(y)}</span><b>{esc(p)}</b> {esc(t)}</div>' for y, p, t in c4.CAREER_SNAPS)
    b += box(60, 60, 340, 620, '<div class="tbh">THE ANDRE FILE</div>' + tl, 'typed2')
    b += panel(440, 60, 340, 400, 'ANDRE|THE GIANT', '7\'4" · 520 LBS. · GRENOBLE, FRANCE', [('1988', 'WWF World Champion'), ('1989-90', 'WWF Tag Team Champion')], bg='#1a1a1a', size=64)
    b += '<div class="abs pin" style="left:600px;top:52px"></div><div class="abs pin" style="left:220px;top:52px"></div>'
    b += box(60, 700, 720, 280, '<div class="tbh">JULY 1991 IN THE USWA</div><p><b>July 1, Memphis:</b> Andre & Jamie Dundee beat Bill Dundee & Jimmy Valiant. Andre pinned Valiant with an elbow drop.</p><p><b>July 6, Memphis:</b> Beat Kerry Von Erich. Kerry passed out in the bear hug, 14:43.</p><p><b>July 13, Louisville:</b> Andre & Jamie Dundee lost to Kerry Von Erich & Bret Hart, 26:55. Kerry pinned Jamie.</p><p><b>July 27, Nashville:</b> At ringside with Paul Ellering and Jamie Dundee.</p>', 'typed2 fit', style='')
    P(51, 'color', b)

def backcover():
    b = photo('bret', 24, 12, 396, 1032, '50% 25%')
    b += photo('kerry', 420, 12, 396, 1032, '50% 20%')
    b += '<div class="abs" style="left:24px;top:12px;width:792px;height:1032px;background:linear-gradient(#000a,#0000 35%,#0000 55%,#000e)"></div>'
    b += box(48, 40, 744, 50, 'NEXT ISSUE', 'nxt')
    b += box(48, 96, 744, 60, 'TNM WRESTLING ILLUSTRATED · NOVEMBER 1991 · ON SALE SEPTEMBER 1', 'nxt2')
    b += box(48, 600, 744, 160, 'IRON MAN', 'covhead', style='font-size:150px')
    lines = ''.join(f'<div class="bl"><b>{esc(a)}</b> {esc(t)}</div>' for a, t in c4.BACK_LINES)
    b += box(48, 770, 744, 220, lines, 'backlines')
    P(52, 'color', b, folio=False)

def poster():
    a = f'<section class="pg color" id="poster1">{photo("austin", 0, 0, 840, 1056, "50% 20%")}' + \
        '<div class="abs" style="left:0;top:780px;width:840px;height:276px;background:linear-gradient(#0000,#000d)"></div>' + \
        box(48, 860, 744, 120, '"STUNNING"<br>STEVE AUSTIN', 'covhead', style='font-size:62px') + \
        box(560, 950, 232, 40, 'TWI POSTER · OCTOBER 1991', 'nxt2') + '</section>'
    bb = f'<section class="pg color" id="poster2">' + panel(24, 12, 792, 1032, '', '', [], bg='#111') + \
        box(72, 60, 696, 140, 'TWI POSTER', 'nxt', style='font-size:110px') + \
        photo('austin', 72, 220, 330, 400, '50% 15%') + \
        flow(md(c4.POSTER_BACK), 430, 220, 338, 720, 1, 12, 24, 'wh posterb') + \
        box(72, 650, 330, 300, '<div class="tbh" style="color:#f5b800">ALSO IN THIS ISSUE</div><p>Texas vs. the Nature Boy, page 26. Four Days in July, page 19. Face to Face with Jeff Jarrett, page 22. The TWI Ratings, page 14.</p>', 'posterside') + '</section>'
    return a + bb

for fn in [cover, contents, staff, mail, press, notebook, bell, closewatch, territory, rope, ratings, mailbag, flashback, feat1, ftf, feat2, coverstory, feat3, poll, conts, resultpages, late, career, backcover]:
    fn()

missing = [n for n in range(1, 53) if n not in PAGES]
assert not missing, missing
CSS = open('/tmp/ill/b/style.css').read()
FIT = open('/tmp/ill/b/fit.js').read()
doc = lambda body: f'<!DOCTYPE html><html><head><meta charset="utf-8"><title>TNM Wrestling Illustrated, July 1991</title><style>{CSS}</style></head><body>{body}<script>{FIT}</script></body></html>'
out = '/home/user/tnmworld/illustrated/src/'
open(out + 'ILL_199107.html', 'w').write(doc(''.join(PAGES[n] for n in range(1, 53))))
open(out + 'ILL_199107-poster.html', 'w').write(doc(poster()))
json.dump(KIND, open('/tmp/ill/b/kind.json', 'w'))
tot = sum(words(PAGES[n]) for n in PAGES)
print('pages', len(PAGES), 'words', tot)
