import json,re,unicodedata,csv
P='/mnt/user-data/uploads/tnm7_modern/tnm7_modern_316g/photos/'
files=[x['name'] for x in json.load(open('/tmp/claude-tool-results/f3c0dc42-8391-556e-9029-e7020bd656e5/mcp-remote-devices-device_list_dir-dchqbsghwlkd-22b0fe3c.txt'))['entries'] if x['type']=='file']
def norm(s): return re.sub(r'[^a-z0-9]+',' ',unicodedata.normalize('NFD',s).encode('ascii','ignore').decode().lower()).strip()
imgs=[f for f in files if re.search(r'\.(png|gif|jpe?g)$',f,re.I)]
lower={f.lower():f for f in imgs}
bystem={}
for f in imgs: bystem.setdefault(norm(f.rsplit('.',1)[0]),[]).append(f)
idx={}
def addidx(path):
    L=[l.strip() for l in open(P+path) if l.strip() and not l.startswith('#')]
    for i in range(0,len(L)-1,2):
        idx.setdefault(norm(L[i]),[]).extend(L[i+1].split('|'))
addidx('index.txt'); 
alias={}
L=[l.strip() for l in open(P+'index_batch2.txt') if l.strip()]
for i in range(0,len(L)-1,2): alias[norm(L[i])]=L[i+1]
csvm={}
for r in csv.DictReader(open(P+'PHOTO_INDEX_batch2.csv')):
    if r['kind']=='wrestler': csvm.setdefault(norm(r['name']),r['file'])
AVOID={'billdundee.jpg','spellbinder.jpg','southernrockers.jpg','dirtywhiteboy.jpg','moondogcujo.jpg','fuller.jpg'}
def rank(f): e=f.rsplit('.',1)[-1].lower(); return {'png':0,'jpg':1,'jpeg':1,'gif':2}[e]
tf=json.load(open('/tmp/tf.json'))['list']
out={};src={}
for w in tf:
    cands=[]
    for nm in [w['n']]+w['a']:
        k=norm(nm)
        for f in bystem.get(k,[]): cands.append((rank(f),0,f,'file'))
        for f in idx.get(k,[]):
            ff=lower.get(f.strip().lower())
            if ff and ff not in AVOID: cands.append((1,1,ff,'index'))
        if k in alias and alias[k].lower() in lower: cands.append((rank(alias[k]),2,lower[alias[k].lower()],'alias'))
        if k in csvm and csvm[k].lower() in lower: cands.append((rank(csvm[k]),3,lower[csvm[k].lower()],'csv'))
    if cands:
        cands.sort(); out[w['s']]=cands[0][2]; src[w['s']]=cands[0][3]
miss=[w['n'] for w in tf if w['s'] not in out and w['p']]
json.dump(out,open('/tmp/ph/map.json','w'),indent=0)
from collections import Counter
print(len(out),'matched of',len(tf),Counter(src.values()), Counter(f.rsplit('.',1)[1] for f in out.values()))
print('missing (with promos):',len(miss)); print(miss)
