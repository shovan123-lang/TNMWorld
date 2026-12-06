import re, html as H
SPOT = '#c8102e'   # TNM red
GOLD = '#f5b800'
INK = '#16130f'

def esc(s): return H.escape(s, quote=False)

def inline(s):
    s = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', s)
    s = re.sub(r'(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])', r'<i>\1</i>', s)
    return s

def md(t):
    out = []
    for blk in re.split(r'\n\s*\n', t.strip()):
        b = blk.strip()
        if not b: continue
        if b.startswith('## '):
            out.append(f'<h4>{inline(b[3:])}</h4>')
        elif b.startswith('### '):
            out.append(f'<h5>{inline(b[4:])}</h5>')
        elif b.startswith('— ') or b.startswith('-- '):
            out.append(f'<p class="sig">{inline(b.lstrip("—- "))}</p>')
        elif b.startswith('Q: '):
            out.append(f'<p class="q"><b>TWI:</b> {inline(b[3:])}</p>')
        elif b.startswith('A: '):
            out.append(f'<p class="a">{inline(b[3:])}</p>')
        elif b.startswith('>> '):
            out.append(f'<p class="jump">{inline(b[3:])}</p>')
        elif b.startswith('<'):
            out.append(b)
        else:
            out.append(f'<p>{inline(b)}</p>')
    return '\n'.join(out)

def words(t):
    t = re.sub(r'<[^>]+>', ' ', t)
    return len(re.findall(r"[A-Za-z0-9][\w'’.-]*", t))

def box(x, y, w, h, inner, cls='', style=''):
    return f'<div class="abs {cls}" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;{style}">{inner}</div>'

def flow(html, x, y, w, h, cols=3, mn=7.6, mx=12.8, cls='', style='', gap=14, spacer=0):
    if spacer: html = f'<div class="spc" style="height:{spacer}px"></div>' + html
    return (f'<div class="abs flow fit {cls}" data-min="{mn}" data-max="{mx}" '
            f'style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;column-count:{cols};column-gap:{gap}px;{style}">{html}</div>')

def photo(src, x, y, w, h, pos='50% 30%', cap=None, capside='below', cls='', zoom=None):
    st = f'object-position:{pos};'
    if zoom: st += f'transform:scale({zoom});transform-origin:{pos};'
    img = f'<div class="abs ph {cls}" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px"><img src="img/{src}.jpg" style="{st}"></div>'
    if cap:
        if capside == 'below':
            img += f'<div class="abs cap" style="left:{x}px;top:{y+h+3}px;width:{w}px">{inline(cap)}</div>'
        elif capside == 'over':
            img += f'<div class="abs capover" style="left:{x}px;top:{y+h-40}px;width:{w}px">{inline(cap)}</div>'
    return img

BELT = '''<svg viewBox="0 0 200 70" class="belt"><rect x="0" y="22" width="200" height="26" rx="6" fill="#2a2016"/>
<rect x="18" y="26" width="22" height="18" rx="3" fill="#d9b44a"/><rect x="160" y="26" width="22" height="18" rx="3" fill="#d9b44a"/>
<ellipse cx="100" cy="35" rx="44" ry="33" fill="#e6c25a" stroke="#8a6a1c" stroke-width="3"/>
<ellipse cx="100" cy="35" rx="31" ry="22" fill="none" stroke="#8a6a1c" stroke-width="2"/>
<text x="100" y="41" text-anchor="middle" font-family="Anton" font-size="17" fill="#5a420e">CHAMP</text></svg>'''

def panel(x, y, w, h, name, sub='', stats=(), bg=INK, fg='#fff', accent=GOLD, belt=False, size=None):
    size = size or max(26, min(84, int(w / max(4, max(len(p) for p in name.split('|'))) * 1.55)))
    nm = '<br>'.join(esc(p) for p in name.split('|'))
    st = ''.join(f'<div class="pst"><span>{esc(a)}</span>{esc(b)}</div>' for a, b in stats)
    bl = BELT if belt else ''
    return (f'<div class="abs panel" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;background:{bg};color:{fg}">'
            f'<div class="pstripe" style="background:{accent}"></div>'
            f'<div class="pname" style="font-size:{size}px">{nm}</div>'
            f'<div class="psub" style="color:{accent}">{esc(sub)}</div>{bl}<div class="pstats">{st}</div></div>')

def dept(title, kicker='', x=48, y=36, w=744, color=SPOT, dark=False):
    k = f'<span class="dk">{esc(kicker)}</span>' if kicker else ''
    return f'<div class="abs dept" style="left:{x}px;top:{y}px;width:{w}px;border-color:{color}"><span class="dt" style="background:{color}">{esc(title)}</span>{k}</div>'

def head(text, x, y, w, size=40, cls='hd', color=None, style=''):
    c = f'color:{color};' if color else ''
    return f'<div class="abs {cls}" style="left:{x}px;top:{y}px;width:{w}px;font-size:{size}px;{c}{style}">{text}</div>'
