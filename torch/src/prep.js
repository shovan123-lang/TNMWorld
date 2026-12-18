// Writes week.json, arts.json, tv.json for the Observer build (week FROM..TO) into OUT.
const D=require('./load2.js');const fs=require('fs');
const [FROM,TO,OUT]=[process.argv[2]||'1991-07-29',process.argv[3]||'1991-08-04',process.argv[4]||'/tmp/obs/'];
const ev=D.E.filter(e=>e.ran&&e.d>=FROM&&e.d<=TO&&!e.plan).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);
const A=D.ARTICLES;
for(const e of ev){const own=(e.reads||[]).filter(([t,i])=>A[i]&&A[i].series==='observer');if(own.length){e.reads=own;continue;}
 let c=Object.entries(A).filter(([i,a])=>a.p===e.p&&a.date===e.d&&a.series==='observer');
 if(c.length>1){const w=[(e.city||'').split(',')[0],...((e.type||'').match(/Pro, Ep \d+|Challenge, Ep \d+|Superstars[^,]*Episode \d+|Saturday Night|Main Event|Prime Time|Red Zone|Major League|Episode \d+|Ep\.? \d+/g)||[])].filter(x=>x&&x!=='Syndication');
  const sc=([i,a])=>{const h=(a.kicker+' '+a.title).toLowerCase();return w.reduce((n,x)=>{x=x.toLowerCase();return n+((h.includes(x)||h.includes(x.replace(/\bep\.? /,'episode ')))?1:0);},0);};
  c.sort((x,y)=>sc(y)-sc(x));c=sc(c[0])>0?[c[0]]:[];}
 e.reads=c.map(([i,a])=>[a.title,i]);}
fs.writeFileSync(OUT+'week.json',JSON.stringify(ev));
const arts={};for(const e of ev)for(const [t,i] of e.reads)arts[i]=A[i];
fs.writeFileSync(OUT+'arts.json',JSON.stringify(arts));
const R=D.tvRatings(D);const tv=R.eps.filter(x=>x.d>=FROM&&x.d<=TO).map(x=>({d:x.d,name:x.show.name,p:x.show.p,v:x.v,prev:x.prev,unit:x.show.unit}));
fs.writeFileSync(OUT+'tv.json',JSON.stringify(tv));
console.log(ev.length,'events',Object.keys(arts).length,'observer reports',tv.length,'tv rows');
