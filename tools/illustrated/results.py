import json, re, html
EV = json.load(open('/tmp/ill/july.json'))
ST = {'AL':'Alabama','AR':'Arkansas','AZ':'Arizona','CA':'California','CT':'Connecticut','FL':'Florida','GA':'Georgia','IA':'Iowa','IL':'Illinois','IN':'Indiana','KY':'Kentucky','LA':'Louisiana','MA':'Massachusetts','MD':'Maryland','ME':'Maine','MO':'Missouri','NJ':'New Jersey','NY':'New York','OH':'Ohio','PA':'Pennsylvania','SC':'South Carolina','TN':'Tennessee','TX':'Texas','VA':'Virginia','WI':'Wisconsin','WV':'West Virginia','NC':'North Carolina'}
CAN = {'BC','AB','SK','MB','ON'}
PROMO = {'wcw':'WCW','wwf':'WWF','uswa':'USWA','pp':'Power Pro','ajpw':'All Japan','njpw':'New Japan','cmll':'CMLL','asw':'All Star','twa':'Tri-State','fmw':'FMW','gwf':'GWF'}
CORR = {'Alabama':'','Tennessee':'Buddy Ray Hollins','Texas':'Dolores Quintero','California':'Mitch Abernathy','Pennsylvania':'Frank Tomasetti','Ohio':'Gary Pruszynski','Canada':'Doug MacLeish','Japan':'Ken Ishida','Mexico':'Lupe Arredondo','United Kingdom':'Nigel Featherstone','Television':'Dale Rourke'}
POOL = ['Wendell Pike', 'Cal Ortiz', 'Rhonda Sims', 'Mike Szabo', 'Lyle Haugen', 'Terry Babineaux', 'Joan Whitcomb', 'Marty Fusco', 'Earl Dunnigan', 'Sue Ellen Barker', 'Vic Paterno', 'Ray Ledbetter', 'Deke Thornton', 'Polly Ainsworth']
SKIP = re.compile(r'^(Segment|Promo|Interview|Opening|Closing|Studio|Exclusive|Post-match|Angle|Closing promo)\b', re.I)
MON = ['', 'Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.']

def place(e):
    c = e['city']
    if c in ('Syndication', 'TBS', 'USA Network', 'ESPN'):
        return 'Television', c
    c = re.sub(r'\s*\(taped[^)]*\)', '', c)
    m = re.match(r'(.+), ([A-Z]{2})$', c)
    if m:
        if m.group(2) in CAN: return 'Canada', c
        return ST[m.group(2)], m.group(1)
    if e['p'] == 'cmll': return 'Mexico', c
    if e['p'] == 'asw': return 'United Kingdom', c
    return 'Japan', re.sub(r', .*', '', c)

def clean_match(m):
    s = m[0]
    s = re.sub(r'^(Main|Main Event|Semi-main|Semi-Main|Main event|Dark|Dark main|Pre-show)( [^:]*)?: ', '', s)
    s = re.sub(r'^(AAW|Prime Time|Main Event|Power Hour|Red Zone Ep \d+|Ep \d+)[^:]*: ', '', s)
    s = re.sub(r' \(w/[^)]*\)', '', s)
    r = m[1]
    r = r.split('. ')[0].rstrip('.')
    return s, r

def date(d):
    y, mo, da = d.split('-'); return f'{MON[int(mo)]} {int(da)}'

def build():
    groups = {}
    for e in sorted(EV, key=lambda e: e['d']):
        g, city = place(e)
        ms = []
        for m in e['m']:
            if SKIP.match(m[0]): continue
            if not m[1] or m[1].startswith('Result on') or m[1].startswith('Airs '): continue
            s, r = clean_match(m)
            ms.append(f'{html.escape(s)}: {html.escape(r)}.')
        if not ms: continue
        if g == 'Television':
            last = ms[-1]
            ms = [f'{len(ms)} matches. Main event: {last}']
        hdr = f'<b>{html.escape(city.upper())}</b>, {html.escape(e.get("venue") or "")}, {date(e["d"])} ({PROMO[e["p"]]}, {html.escape(e["type"])})'
        if g == 'Television':
            hdr = f'<b>{html.escape(e["type"].upper())}</b>, {date(e["d"])} ({PROMO[e["p"]]}, {html.escape(city)}{", " + html.escape(e.get("venue")) if e.get("venue") else ""})'
        groups.setdefault(g, []).append(f'<div class="rs"><div class="rh">{hdr}</div>' + ' '.join(f'<span class="rm">{x}</span>' for x in ms) + '</div>')
    us = sorted(k for k in groups if k not in ('Canada', 'Japan', 'Mexico', 'United Kingdom', 'Television'))
    order = us + ['Television', 'Canada', 'Japan', 'Mexico', 'United Kingdom']
    blocks = []
    for g in order:
        if g not in groups: continue
        corr = CORR.get(g) or POOL[sum(map(ord, g)) % len(POOL)]
        intl = g in ('Japan', 'Mexico', 'United Kingdom')
        label = ('INTERNATIONAL · ' + g.upper()) if intl else g.upper()
        blocks.append((f'<div class="rg">{label}<span>by {corr}</span></div>', 40))
        for b in groups[g]:
            blocks.append((b, len(re.sub('<[^>]+>', '', b))))
    return blocks

def split(blocks, n=4, weights=None):
    total = sum(w for _, w in blocks)
    weights = weights or [1] * n
    target = [total * w / sum(weights) for w in weights]
    pages = [[] for _ in range(n)]; i = 0; acc = 0
    for b, w in blocks:
        if i < n - 1 and acc + w / 2 > target[i]:
            i += 1; acc = 0
        pages[i].append(b); acc += w
    return [''.join(p) for p in pages]

if __name__ == '__main__':
    bl = build()
    t = ' '.join(re.sub('<[^>]+>', ' ', b) for b, _ in bl)
    print(len(bl), len(t.split()))
