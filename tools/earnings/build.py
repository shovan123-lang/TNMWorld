#!/usr/bin/env python3
"""Builds the running talent-earnings tracker.
   python3 tools/earnings/build.py [WORLD_DATE]
Writes data/earnings.js (the website) and tools/earnings/earnings.md (for the project ledger).
Show participants, bonuses and tours live in shows.py; pay rates come from CONTRACTS in data/*.js."""
import json,sys,os,subprocess,re
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.join(HERE,'..','..')
sys.path.insert(0,HERE); import shows as S
dump=json.loads(subprocess.check_output(['node',os.path.join(HERE,'dump.js')]))
WORLD=sys.argv[1] if len(sys.argv)>1 else dump['world']; C=dump['contracts']
day=int(WORLD[8:10]) if WORLD[:7]==S.MONTH else (S.DAYS_IN_MONTH if WORLD[:7]>S.MONTH else 0)
ALIAS={"El Hijo Del Santo":"El Hijo del Santo","Abdullah The Butcher":"Abdullah the Butcher","Sting 1992":"Sting",
 "The Blue Blazer":"Owen Hart","El Gran Hamada":"Gran Hamada","Mike Rotunda":"Irwin R. Schyster",
 "Rayo De Jalisco Jr":"Rayo de Jalisco Jr.","Brazo De Oro":"Brazo de Oro","Brazo De Plata":"Brazo de Plata",
 "Pierroth Jr":"Pierroth Jr.","Espectro Jr":"Espectro Jr."}
PN={"wcw":"WCW","wwf":"WWF","uswa":"USWA","pp":"Power Pro","ajpw":"AJPW","njpw":"NJPW","cmll":"CMLL","asw":"ASW","twa":"TWA","fmw":"FMW","gwf":"GWF"}
ROLE={"M":"Manager","S":"Staff"}
people={}
def get(n,k,tier="A"):
  n=ALIAS.get(n,n); p=people.setdefault(n,{"name":n,"promos":set(),"role":None,"salary":0.0,"shows":0.0,"bonus":0.0,"due":0.0,"apps":0,"lines":[]})
  p["promos"].add(k); p["role"]=p["role"] or ROLE.get(tier,"Wrestler"); return p
tier={(k,r[1]):r[0] for k,c in C.items() for r in c['rows']}
rate={k:{r[1]:r[2] for r in c['rows']} for k,c in C.items()}
for k,who in getattr(S,'FORMER_RATES',{}).items():   # off the pay scale, but the dates they worked still pay
  for n,(t,r) in who.items(): tier.setdefault((k,n),t); rate[k].setdefault(n,r)
for k in ("wwf","wcw"):
  for t,n,r,note in C[k]['rows']:
    if t=="O": continue
    wm=getattr(S,'WORKED_MONTHS_ONLY',{}).get(k,{}).get(n)   # paid only in months he works a date here
    if wm and not any(c['p']==k and c['d'][:7]==S.MONTH and c['d']<=WORLD and any(re.search(wm,m) for m in c['m']) for c in dump['cards']): continue
    end=getattr(S,'SALARY_END',{}).get(k,{}).get(n)   # (last day, why) when the salary stopped mid-month
    last=(int(end[0][8:10]) if end[0][:7]==S.MONTH else (S.DAYS_IN_MONTH if end[0][:7]>S.MONTH else 0)) if end else day
    d=max(0,min(day,last)-S.SALARY_START.get(n,1)+1); amt=r*d/S.DAYS_IN_MONTH
    rb=getattr(S,'RATE_BEFORE',{}).get(k,{}).get(n)   # raise mid-month: the days before it pay the old salary
    if rb and rb[0][:7]==S.MONTH and rb[0]<=WORLD and not end:
      rd=int(rb[0][8:10]); d0=max(0,rd-S.SALARY_START.get(n,1)); d1=day-rd+1; amt=(rb[1]*d0+r*d1)/S.DAYS_IN_MONTH
      p=get(n,k,t); p["salary"]+=amt
      p["lines"].append(dict(p=k,d=WORLD,what="Salary to date: ${:,} a month × {} of {} days, then ${:,} a month × {} of {} days from {}/{} (raise)".format(rb[1],d0,S.DAYS_IN_MONTH,r,d1,S.DAYS_IN_MONTH,int(rb[0][5:7]),rd),amt=round(amt,2),kind="salary"))
      continue
    p=get(n,k,t); p["salary"]+=amt
    if end and last<day: what,dd="Salary: ${:,} a month × {} of {} days, to {}/{} ({})".format(r,d,S.DAYS_IN_MONTH,int(end[0][5:7]),last,end[1]),end[0]
    else: what,dd="Salary to date: ${:,} a month × {} of {} days".format(r,d,S.DAYS_IN_MONTH),WORLD
    p["lines"].append(dict(p=k,d=dd,what=what,amt=round(amt,2),kind="salary"))
for k,who in getattr(S,'SALARY_ENDED',{}).items():   # left mid-month: paid to the last day, not past it
  for n,g in who.items():
    last=g['last']; dd=int(last[8:10]) if last[:7]==S.MONTH else 0
    d=max(0,min(day,dd)-S.SALARY_START.get(n,1)+1); amt=g['rate']*d/S.DAYS_IN_MONTH
    if not d: continue
    p=get(n,k,g.get('tier','C')); p["salary"]+=amt
    p["lines"].append(dict(p=k,d=min(WORLD,last),what="Salary: ${:,} a month × {} of {} days, to {}/{} ({})".format(g['rate'],d,S.DAYS_IN_MONTH,int(last[5:7]),dd,g['why']),amt=round(amt,2),kind="salary"))
for k,d,lab,m in S.BONUSES:
  for n,v in m.items():
    p=get(n,k,tier.get((k,n),"A")); p["bonus"]+=v; p["lines"].append(dict(p=k,d=d,what=lab,amt=v,kind="bonus"))
# ---- Champions' pool: 3% of each card's gate, split among the champions on the card (pool.py) ----
import pool as POOLM
_pl,POOL_CARDS,POOL_NOGATE,POOL_WARN=POOLM.build(dump,WORLD,S,ALIAS)
for n,k,l in _pl:
  p=get(n,k,tier.get((k,n),"A")); p["bonus"]+=l["amt"]; p["lines"].append(l)
from datetime import date as _D
_dd=lambda s:_D(int(s[:4]),int(s[5:7]),int(s[8:10]))
from datetime import timedelta as _TD0
for k,(st,d,lab) in S.TOURS.items():
  span=(_dd(d)-_dd(st)).days+1; done=max(0,min(span,(_dd(WORLD)-_dd(st)).days+1))
  for t,n,r,note in C[k]['rows']:
    if t=="O" or n in S.PER_NIGHT.get(k,{}): continue
    md=getattr(S,'MONTHLY_DEALS',{}).get(k,{}).get(n); dn=done; cap=span
    if md:   # on a monthly deal from md['start']: the tour fee counts only up to the day before, and no more is owed after that
      r=md['tour_rate']; cap=min(span,max(0,(_dd(md['start'])-_dd(st)).days)); dn=min(done,cap)
      sm,sd=int(md['start'][5:7]),int(md['start'][8:10]); last=(_dd(md['start'])-_TD0(days=1))
    p=get(n,k,t); earned=r*dn/span; left=r*(cap-dn)/span
    if earned:
      p["shows"]+=earned
      if md and dn==cap: lbl=lab+" to {}/{}, before his monthly deal: ${:,} × {} of {} tour days".format(last.month,last.day,r,dn,span)
      elif md: lbl=lab+" earned to date: ${:,} × {} of {} tour days (his monthly deal starts {}/{})".format(r,dn,span,sm,sd)
      else: lbl=lab+" earned to date: ${:,} × {} of {} tour days".format(r,dn,span)
      p["lines"].append(dict(p=k,d=min(WORLD,d,last.isoformat() if md else d),what=lbl,amt=round(earned,2),kind="tour"))
    if left>0.005:
      p["due"]+=left
      what=(lab+" still to earn to {}/{} ({} tour days left before his monthly deal)".format(last.month,last.day,cap-dn) if md
            else lab+" still to earn ({} tour days left)".format(span-dn))
      p["lines"].append(dict(p=k,d=min(d,last.isoformat()) if md else d,what=what,amt=round(left,2),kind="due"))
for k,(lab,nfee,nights) in getattr(S,'NIGHT_TOURS',{}).items():
  fee={n:(t,r) for t,n,r,note in C[k]['rows'] if t!="O"}
  base=lambda n:n.rsplit(" ",1)[0] if n[-4:].isdigit() else n
  fee.update({base(n):v for n,v in list(fee.items())})
  for d,who in sorted(nights.items()):
    if d>WORLD: continue
    for n in who:
      if n in S.PER_NIGHT.get(k,{}) or n in getattr(S,'MONTHLY_DEALS',{}).get(k,{}): continue
      if n not in fee: print("NIGHT_TOURS: no",k,"contract for",n); continue
      t,r=fee[n]; rb=getattr(S,'RATE_BEFORE',{}).get(k,{}).get(n)
      if rb and d<rb[0]: r=rb[1]   # nights before a raise pay the old fee
      p=get(n,k,t); amt=r/nfee
      p["shows"]+=amt; p["apps"]+=1
      p["lines"].append(dict(p=k,d=d,what="{}: ${:,} ÷ {} nights, for this night".format(lab,r,nfee),amt=round(amt,2),kind="tour"))
for k,who in getattr(S,'MONTHLY_DEALS',{}).items():
  for n,g in who.items():
    a=_dd(g['start']); m0=_dd(S.MONTH+"-01")
    if a<m0: a=m0
    d=max(0,day-a.day+1) if g['start'][:7]<=S.MONTH else 0
    if not d: continue
    p=get(n,k,tier.get((k,n),"A"))
    for amt,what in ((g['month']*d/S.DAYS_IN_MONTH,"Salary from {}/{}: ${:,} a month × {} of {} days ({})".format(a.month,a.day,g['month'],d,S.DAYS_IN_MONTH,g['why'])),
                     (g['year_fee']/12*d/S.DAYS_IN_MONTH,"Talent fee from {}/{}: ${:,} a year (${:,.2f} a month) × {} of {} days".format(a.month,a.day,g['year_fee'],g['year_fee']/12,d,S.DAYS_IN_MONTH))):
      p["salary"]+=amt; p["lines"].append(dict(p=k,d=WORLD,what=what,amt=round(amt,2),kind="salary"))
for k,who in S.PER_NIGHT.items():
  for n,(r,nights) in who.items():
    p=get(n,k,tier.get((k,n),"A"))
    for d,lab in nights:
      p["shows"]+=r; p["apps"]+=1
      p["lines"].append(dict(p=k,d=d,what=lab+" · per appearance (${:,} a night, in place of the tour fee)".format(r),amt=r,kind="show"))
showlist=[]
for s in S.SHOWS:
  R=rate[s['p']]; RB=getattr(S,'RATE_BEFORE',{}).get(s['p'],{})
  base=lambda n:RB[n][1] if n in RB and s['d']<RB[n][0] else R[n]
  pay={n:base(n)*s['mult'] for n in s['people']}; pay.update(s.get('extra',{}))
  SH=s.get('share',{})   # {name: (fraction, label)}: paid a fraction of base, e.g. lumberjacks at 2/3 (Sean, 2026-12-16)
  for n,(f,_) in SH.items(): pay[n]=round(base(n)*s['mult']*f,2)
  cut={}
  for pct,names in s.get('main',[])+s.get('semi',[]):
    for n in names: cut[n]=cut.get(n,0)+s['gate']*pct/len(names)
  tot=0
  for n,v in pay.items():
    c=cut.get(n,0); amt=v+c; tot+=amt
    p=get(n,s['p'],tier.get((s['p'],n),"F")); p["shows"]+=amt; p["apps"]+=1
    lab=("{} of base (${:,})".format(SH[n][1],base(n)) if n in SH else "{}× base (${:,})".format(s['mult'],base(n)) if n in R else s.get("extra_label","enhancement fee"))+(" + ${:,.2f} gate cut".format(c) if c else "")
    p["lines"].append(dict(p=s['p'],d=s['d'],what=s['show']+" · "+lab,amt=round(amt,2),kind="show"))
  showlist.append(dict(p=s['p'],d=s['d'],show=s['show'],n=len(pay),total=round(tot,2),logged=s['logged']))
# ---- Weekly guarantees (S.GUARANTEES): top a week's pay up to the floor once the week is over ----
from datetime import timedelta as _TD
for k,who in getattr(S,'GUARANTEES',{}).items():
  for n,g in who.items():
    p=get(ALIAS.get(n,n),k,tier.get((k,n),"A")); mon=_dd(g['start'])-_TD(days=_dd(g['start']).weekday())
    while True:
      sun=mon+_TD(days=6); a,b=mon.isoformat(),sun.isoformat()
      if b>=WORLD: break                                   # this week isn't over yet
      if b[:7]==S.MONTH and b>=g['start']:
        before=sum(1 for s in S.SHOWS if s['p']==k and g['start']<=s['d']<a and n in s['people'])
        if before>=g['cards']: break                       # the guaranteed cards are used up
        wk=sum(l['amt'] for l in p['lines'] if l['p']==k and l['kind']=='show' and a<=l['d']<=b)+g.get('carry',{}).get(b,0)
        top=round(max(0,g['week']-wk),2)
        if top:
          p["shows"]+=top
          p["lines"].append(dict(p=k,d=b,what="Weekly guarantee, week of {}/{}–{}/{}: ${:,.0f} in show pay, topped up to ${:,}".format(mon.month,mon.day,sun.month,sun.day,wk,g['week']),amt=top,kind="guarantee"))
      mon+=_TD(days=7)
# ---- Lifetime (career) earnings ----
# tools/earnings/lifetime.json keeps each finished month's final totals per person and promotion.
# A month is closed automatically the first time this runs with a world date past the end of it
# (S.MONTH still set to that month), so career totals keep adding up as the clock advances.
LIFE_PATH=os.path.join(HERE,'lifetime.json')
try: LIFE=json.load(open(LIFE_PATH))
except FileNotFoundError: LIFE={"first":S.MONTH,"months":{}}
def by_promo(p):
  b={}
  for l in p["lines"]:
    if l["kind"]!="due": b[l["p"]]=round(b.get(l["p"],0)+l["amt"],2)
  return b
if WORLD[:7]>S.MONTH:   # this month is over: file its final totals
  LIFE["months"][S.MONTH]={p["name"]:by_promo(p) for p in people.values() if by_promo(p)}
  LIFE.setdefault("bonus",{})[S.MONTH]={p["name"]:round(p["bonus"],2) for p in people.values() if p["bonus"]}
  json.dump(LIFE,open(LIFE_PATH,'w'),ensure_ascii=False,indent=1,sort_keys=True)
import calendar as _cal
_mn=lambda m:_cal.month_name[int(m[5:7])]+" "+m[:4]
# ---- Cards before the tracker's first month (shows.py EARLY_CLASS): paid into career totals only ----
import unicodedata as _ud
_nk=lambda s:re.sub(r'[^a-z0-9]+',' ',_ud.normalize('NFD',s).encode('ascii','ignore').decode().lower()).strip()
FIRST=LIFE.get("first",S.MONTH)
_early=json.loads(subprocess.check_output(['node',os.path.join(HERE,'hist_cards.js'),FIRST]))['cards']
ecards=[]
for c in _early:   # one card a night: an archive split over two pages (Gauntlet For The Gold) counts once
  q=ecards[-1] if ecards else None
  if q and q['p']==c['p'] and q['d']==c['d'] and q['city']==c['city'] and c['city'] and (c['type'].startswith(q['type']) or q['type'].startswith(c['type'])):
    q['people']=sorted(set(q['people'])|set(c['people'])); q['links'].append(c['link']); continue
  ecards.append(dict(c,links=[c['link']] if c['link'] else []))
ER=getattr(S,'EARLY_RATES',{})   # wrestlers who only worked these earlier cards (not on CONTRACTS)
rateE={k:dict(rate.get(k,{}),**{n:v[1] for n,v in ER.get(k,{}).items()}) for k in set(rate)|set(ER)}
rateN={k:{_nk(n):n for n in v} for k,v in rateE.items()}
early=[]; early_unrated={}; early_warn=[]
for c in ecards:
  cls=S.EARLY_CLASS(c)
  if not cls: early_warn.append("{} {} {}: not a per-card promotion, not paid".format(c['p'],c['d'],c['type'])); continue
  lab,mult,mp,sp=cls; k=c['p']; R=rateE.get(k,{}); RB=getattr(S,'RATE_BEFORE',{}).get(k,{})
  gate=S.EARLY_GATES.get((k,c['link'])) or POOLM._gate(c['gate']); est=None
  if not gate and mp:   # attendance but no gate on the page: estimated (shows.py EARLY_ATTENDANCE)
    est=S.EARLY_EST(k,c['link'],lab)
    if est: gate=est[0]
    else: early_warn.append("{} {} {}: no gate or attendance, so no gate cuts".format(k,c['d'],c['link']))
  show=((c['city'].split(',')[0]+' · ') if c['city'] and not c['city'].startswith(('Friday Night','Dallas, TX S')) else (c['city']+' · ' if c['city'] else ''))+c['type']
  cut={}
  if gate:
    for pct,names in ((mp,c['main']),(sp,c['semi'])):
      if pct and names:
        for n in names: cut[n]=cut.get(n,0)+gate*pct/len(names)
  paid=[]; tot=0
  for n0 in c['people']:
    n=rateN.get(k,{}).get(_nk(n0))
    if not n: early_unrated.setdefault(n0,set()).add(k); continue
    b=RB[n][1] if n in RB and c['d']<RB[n][0] else R[n]; amt=round(b*mult+cut.get(n0,0),2); tot+=amt
    _q=people.get(ALIAS.get(n,n)); _keep=_q is not None and k not in _q["promos"] and n not in rate.get(k,{})
    p=get(n,k,tier.get((k,n)) or ER.get(k,{}).get(n,("F",))[0])
    if _keep: p["promos"].discard(k)   # an EARLY_RATES rate pays career totals only, not a July leaderboard chip
    p.setdefault("early",[]).append((len(early),amt)); paid.append(n)
  early.append(dict(p=k,d=c['d'],show=show,links=c['links'],cls=lab,mult=mult,gate=gate,n=len(paid),total=round(tot,2),
    cut=round(sum(v for n,v in cut.items() if rateN.get(k,{}).get(_nk(n))),2),**(dict(est=[est[1],est[2]]) if est else {})))
closed={m:v for m,v in LIFE["months"].items() if m!=S.MONTH}
lifeBy={}
for m,v in closed.items():
  for n,b in v.items():
    d=lifeBy.setdefault(n,{})
    for k,a in b.items(): d[k]=round(d.get(k,0)+a,2)
for n in {n for v in closed.values() for n in v}:   # people paid in earlier months but not this one
  if n not in people: people[n]={"name":n,"promos":set(lifeBy[n]),"role":"Wrestler","salary":0.0,"shows":0.0,"bonus":0.0,"due":0.0,"apps":0,"lines":[]}
lifeBonus={}   # career bonuses (champions' pool and main-event bonuses) from earlier months
for m,v in LIFE.get("bonus",{}).items():
  if m==S.MONTH: continue
  for n,a in v.items(): lifeBonus[n]=round(lifeBonus.get(n,0)+a,2)
out=[]
for p in people.values():
  e=p["salary"]+p["shows"]+p["bonus"]
  lb=dict(lifeBy.get(p["name"],{}))
  for k,a in by_promo(p).items(): lb[k]=round(lb.get(k,0)+a,2)
  ea=p.get("early",[])
  for i,a in ea: lb[early[i]['p']]=round(lb.get(early[i]['p'],0)+a,2)
  life=round(sum(lb.values()),2)
  if e==0 and p["due"]==0 and life==0: continue
  out.append(dict(name=p["name"],role=p["role"],promos=[k for k in PN if k in p["promos"]],salary=round(p["salary"],2),
    shows=round(p["shows"],2),apps=p["apps"],bonus=round(p["bonus"],2),earned=round(e,2),due=round(p["due"],2),
    proj=round(e+p["due"],2),life=life,**(dict(early=round(sum(a for i,a in ea),2),earlyApps=len(ea),ec=[[i,a] for i,a in ea],since=_mn(early[ea[0][0]]['d'][:7])) if ea else {}),lifeBonus=round(lifeBonus.get(p["name"],0)+p["bonus"],2),lifeBy={k:lb[k] for k in PN if k in lb},
    lines=sorted(p["lines"],key=lambda l:(l["d"],l["p"]))))
out.sort(key=lambda x:(-x["earned"],-x["proj"],x["name"]))
# Best contract tier on any roster (A = main event ... E = undercard), for the leaderboard's card-position tabs
TB={}
for (k,n),t in tier.items():
  n=ALIAS.get(n,n)
  if t in "ABCDE" and t<TB.get(n,"Z"): TB[n]=t
for x in out:
  if x["name"] in TB: x["tier"]=TB[x["name"]]
# Weekly rank movement: tools/earnings/ranks.json keeps every world date's overall ranks (month and career).
# The site compares today's ranks with the latest snapshot at least a week old.
import datetime as _dt
RANKS_PATH=os.path.join(HERE,'ranks.json')
def _ranks(vals):   # competition ranking, biggest first (ties share a rank); nobody at $0
  v=sorted([(a,n) for n,a in vals.items() if a>0],key=lambda t:(-t[0],t[1])); r={}
  for i,(a,n) in enumerate(v): r[n]=r[v[i-1][1]] if i and abs(v[i-1][0]-a)<0.005 else i+1
  return r
RK=json.load(open(RANKS_PATH)) if os.path.exists(RANKS_PATH) else {}
RK[WORLD]=dict(month=S.MONTH,m=_ranks({x["name"]:x["earned"] for x in out}),c=_ranks({x["name"]:x["life"] for x in out}))
for d in [d for d in RK if d>WORLD]: del RK[d]   # a rebuild at an earlier date drops later snapshots
_old=(_dt.date.fromisoformat(WORLD)-_dt.timedelta(days=35)).isoformat()
for d in [d for d in RK if d<_old]: del RK[d]   # five weeks is plenty for week-on-week movement
json.dump(RK,open(RANKS_PATH,'w'),ensure_ascii=False,sort_keys=True,separators=(',',':'))
_wk=(_dt.date.fromisoformat(WORLD)-_dt.timedelta(days=7)).isoformat()
_pd=max([d for d in RK if d<=_wk],default=None)
# Finished months for the leaderboard's month dropdown: each person's final pay by promotion and bonuses (from lifetime.json)
PAST={m:dict(label=_mn(m),people={n:dict(by={k:b[k] for k in PN if k in b},bonus=round(LIFE.get("bonus",{}).get(m,{}).get(n,0),2)) for n,b in v.items() if sum(b.values())>0}) for m,v in sorted(closed.items())}
RANKS=dict(d=WORLD,m=RK[WORLD]["m"],c=RK[WORLD]["c"],prev=dict(d=_pd,month=RK[_pd]["month"],m=RK[_pd]["m"],c=RK[_pd]["c"]) if _pd else None)
data=dict(month=_mn(S.MONTH),lifeFrom=_mn(LIFE.get("first",S.MONTH)),lifeMonths=sorted(set(closed)|{S.MONTH}),world=WORLD,updated=__import__('datetime').date.today().isoformat(),people=out,ranks=RANKS,past=PAST,shows=showlist,notes=S.NOT_ON_SCALE,
  pool=dict(pct=S.POOL["pct"],cards=POOL_CARDS,nogate=POOL_NOGATE),
  early=dict(before=_mn(FIRST),cards=early,unrated=sorted("{} ({})".format(n,", ".join(PN[k] for k in sorted(v))) for n,v in early_unrated.items())))
open(os.path.join(ROOT,'data','earnings.js'),'w').write("// Generated by tools/earnings/build.py. Don't edit by hand: change tools/earnings/shows.py and rebuild.\nconst EARNINGS = "+json.dumps(data,ensure_ascii=False)+";\n")
m=lambda v:"${:,.0f}".format(v)
L=["| # | Name | Promotions | Salary to date | Show pay | Bonuses | **Earned** | Tour fees due | Projected |","|---|---|---|---|---|---|---|---|---|"]
for i,x in enumerate(out,1):
  L.append("| {} | {}{} | {} | {} | {} | {} | **{}** | {} | {} |".format(i,x["name"],"" if x["role"]=="Wrestler" else " ("+x["role"].lower()+")",", ".join(PN[k] for k in x["promos"]),
    m(x["salary"]) if x["salary"] else "—", (m(x["shows"])+" ({} app.)".format(x["apps"]) if x["apps"] else m(x["shows"])) if x["shows"] else "—",
    m(x["bonus"]) if x["bonus"] else "—", m(x["earned"]), m(x["due"]) if x["due"] else "—", m(x["proj"])))
S2=["| Date | Promotion | Show | Paid | Itemized total | Ledger payroll |","|---|---|---|---|---|---|"]
for s in showlist: S2.append("| {} | {} | {} | {} | {} | {} |".format(s['d'],PN[s['p']],s['show'],s['n'],m(s['total']),m(s['logged'])))
S3=["| Date | Promotion | Card | Gate | Pool (3%) | Champions on the card | Each |","|---|---|---|---|---|---|---|"]
for c in POOL_CARDS: S3.append("| {} | {} | {} | {} | {} | {} | {} |".format(c['d'],PN[c['p']],c['show'],m(c['gate']),"${:,.2f}".format(c['pool']),", ".join("{} ({})".format(n,t) for n,t in c['champs']),"${:,.2f}".format(c['each'])))
for c in POOL_NOGATE: S3.append("| {} | {} | {} | no gate logged | — | {} | — |".format(c['d'],PN[c['p']],c['show'],", ".join(c['champs'])))
S4=["| Date | Promotion | Card | Class | Gate | Paid | Total |","|---|---|---|---|---|---|---|"]
for c in early: S4.append("| {} | {} | {} | {} ({}×) | {} | {} | {} |".format(c['d'],PN[c['p']],c['show'],c['cls'],c['mult'],(("~"+m(c['gate'])+" est. ({:,} × ${})".format(*c['est'])) if c.get('est') else m(c['gate'])) if c['gate'] else "—",c['n'],m(c['total'])))
open(os.path.join(HERE,'earnings.md'),'w').write("\n".join(L)+"\n\nSHOWS\n"+"\n".join(S2)+"\n\nCHAMPIONS' POOL\n"+"\n".join(S3)+"\n\nCARDS BEFORE "+_mn(FIRST).upper()+" (career totals only)\n"+"\n".join(S4)+"\n")
tot=sum(x["earned"] for x in out); due=sum(x["due"] for x in out)
print("world",WORLD,"people",len(out),"earned",round(tot),"due",round(due))
for x in out[:12]: print(" ",x["name"],round(x["earned"]))
print("champions' pool: {} cards, ${:,.2f}".format(len(POOL_CARDS),sum(c['pool'] for c in POOL_CARDS)))
for w in POOL_WARN: print("  pool check:",w)
print("cards before {}: {} cards, ${:,.2f} into career totals".format(_mn(FIRST),len(early),sum(c['total'] for c in early)))
print("  gate cuts: ${:,.2f} ({} cards with an estimated gate, ${:,.2f} of it)".format(sum(c['cut'] for c in early),sum(1 for c in early if c.get('est')),sum(c['cut'] for c in early if c.get('est'))))
for w in early_warn: print("  early check:",w)
if early_unrated: print("  no pay rate, not paid:",", ".join(sorted(early_unrated)))
