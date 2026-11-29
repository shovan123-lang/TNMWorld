// Build one share page per published story: s/<article id>.html.
// Each page carries the story's headline, dek and promotion card as link-preview
// tags (Open Graph / Twitter), then sends the reader on to the article on the site.
// Only stories that are out by the World Clock get a page (date and airs both on
// or before WORLD_DATE). Pages for anything not out yet are removed.
// Run after every clock advance, and after publishing a story between advances:
//   node tools/share/build.js
const fs=require('fs'),path=require('path');
const {ROOT,load}=require('../lib');
const BASE='https://shovan123-lang.github.io/TNMWorld/';
const SITE='The TNM World Wrestling Report';
const OUT=path.join(ROOT,'s');
const g=load(),W=g.WORLD_DATE;
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const out=a=>(!a.date||a.date<=W)&&(!a.airs||a.airs<=W);
const desc=a=>{let d=a.dek||((a.body||[]).find(b=>b[0]==='p')||[,''])[1]||'';return d.length>280?d.slice(0,277).replace(/\s+\S*$/,'')+'…':d;};
fs.mkdirSync(OUT,{recursive:true});
const want=new Set();let n=0;
for(const [id,a] of Object.entries(g.ARTICLES)){
  if(!/^[a-z0-9-]+$/.test(id)||!out(a))continue;
  const p=(g.P[a.p]||{}), img=BASE+'img/og/'+(fs.existsSync(path.join(ROOT,'img/og',a.p+'.png'))?a.p:'world')+'.png';
  const url=BASE+'s/'+id+'.html', dest=BASE+'#'+id, t=a.title+(p.short?' | '+p.short:''), d=desc(a);
  const html=`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<title>${esc(t)} | ${SITE}</title>
<meta name="description" content="${esc(d)}">
<link rel="canonical" href="${esc(url)}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="${SITE}">
<meta property="og:title" content="${esc(t)}">
<meta property="og:description" content="${esc(d)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(img)}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(t)}">
<meta name="twitter:description" content="${esc(d)}">
<meta name="twitter:image" content="${esc(img)}">
<meta http-equiv="refresh" content="0; url=../#${id}">
<script>location.replace('../#${id}')</script>
</head><body style="background:#f3eee3;color:#1b1a17;font-family:Georgia,serif;padding:40px">
<p><a href="../#${id}">${esc(a.title)}</a> — ${SITE}</p>
</body></html>
`;
  const f=path.join(OUT,id+'.html');want.add(id+'.html');
  if(!fs.existsSync(f)||fs.readFileSync(f,'utf8')!==html){fs.writeFileSync(f,html);n++;}
}
let gone=0;for(const f of fs.readdirSync(OUT))if(f.endsWith('.html')&&!want.has(f)){fs.unlinkSync(path.join(OUT,f));gone++;}
console.log(`share pages: ${want.size} live, ${n} written, ${gone} removed (world date ${W})`);
