#!/usr/bin/env node
/* Show Archive check: run after every upload of the official HTML archives (node tools/archive_check.js).
   Reads each promotion's live card list (WELCOME.HTM) and reports
   - pages on the official site that no Show Archive entry or schedule link points to, and
   - Show Archive entries / schedule links whose page is now a different show (a re-export renumbers page ids).
   Pages dated after the World Clock are listed separately (held until their date). Also checks every promotion magazine's page view, PDF and page images. Exit code 1 if anything needs fixing. */
const fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..');
var P={},E=[],ARTICLES={},CONTRACTS={},FINANCE={},SITES={},BANNER_SVG={},RANKINGS={},TOURNAMENTS={},APUESTAS={},TITLES={};
var G={};for(const f of fs.readdirSync(path.join(ROOT,'data')).filter(f=>f.endsWith('.js'))){try{eval(fs.readFileSync(path.join(ROOT,'data',f),'utf8')+"\n;if(typeof MAGS!=='undefined')G.MAGS=MAGS;if(typeof WORLD_DATE!=='undefined')G.WD=WORLD_DATE;")}catch(e){}}
const WD=G.WD||'9999-12-31',MAGS=G.MAGS;console.log('World Clock '+WD+', '+Object.values(MAGS||{}).flat().length+' magazines');
const raw=b=>{const m=/^https:\/\/([^.]+)\.github\.io\/([^/]+)\/(.*)$/.exec(b);return m?`https://raw.githubusercontent.com/${m[1]}/${m[2]}/main/${m[3]}`:b;};
(async()=>{let bad=0;
for(const k of Object.keys(SITES)){const S=SITES[k];let h;
  try{const r=await fetch(raw(S.base)+'WELCOME.HTM?'+Date.now());if(!r.ok)throw new Error(r.status);h=await r.text();}catch(e){console.log(`== ${k}: card list didn't load (${e.message})`);continue;}
  const W={};const re=/<li><a href="([^"]+)\.HTM">([^<]*)<\/a>([^<\n]*)/gi;let m;while(m=re.exec(h))W[m[1]]=[(m[3].match(/\d{4}-\d\d-\d\d/)||[''])[0],m[2].trim()];
  const inArch=new Set(),out=[],held=[];(S.arch||[]).forEach(g=>(g[1]||[]).forEach(x=>inArch.add(x[1])));
  const linked=new Set(E.filter(e=>e.p===k&&e.link).map(e=>e.link));
  for(const [id,[d,t]] of Object.entries(W)){if(inArch.has(id)||linked.has(id))continue;(d&&d>WD?held:out).push(`not on the archive: ${d} ${id} "${t}"`);}
  E.filter(e=>e.p===k&&e.link&&W[e.link]&&W[e.link][0]&&W[e.link][0]!==e.d&&!/taped/i.test([e.type,e.city].join(' '))).forEach(e=>out.push(`schedule ${e.d} ${e.type} -> ${e.link} is now "${W[e.link][1]}" (${W[e.link][0]})`));
  (S.arch||[]).forEach(g=>(g[1]||[]).forEach(([t,id])=>{const w=W[id];const mm=/(?:^|[^\d.])(\d{1,2})\.(\d{1,2})(?:\.(\d{4}))?(?![\d])/.exec(t);if(!w||!w[0]||!mm)return;
    const d=`${mm[3]||w[0].slice(0,4)}-${mm[1].padStart(2,'0')}-${mm[2].padStart(2,'0')}`;if(d!==w[0]&&!/taped/i.test(t))out.push(`archive [${g[0]}] "${t}" -> ${id} is now "${w[1]}" (${w[0]})`);}));
  bad+=out.length;console.log(`== ${k}: ${Object.keys(W).length} pages, ${out.length} to fix${held.length?`, ${held.length} held to their date`:''}`);out.concat(held.map(x=>x+' (after the World Clock)')).forEach(x=>console.log('   '+x));}
/* Magazines (MAGS in data/world.js): page view, PDF and every page image must be on the promotion's site; a re-export can drop the page view */
if(MAGS)for(const [k,list] of Object.entries(MAGS)){const S=SITES[k];if(!S)continue;const b=raw(S.base);
  for(const m of list){const need=[m.id+'.HTM',m.id+'.pdf',...Array.from({length:m.pages||0},(_,i)=>`mag/${m.id}_${i+1}.webp`)],gone=[];
    for(const f of need){try{const r=await fetch(b+f,{method:'HEAD'});if(!r.ok)gone.push(f);}catch(e){gone.push(f);}}
    if(gone.length){bad+=gone.length;console.log(`== ${k} magazine ${m.id}: missing ${gone.join(', ')} (restore from the repo's git history)`);}}}
console.log(bad?`${bad} to fix`:'All shows and magazines are on the Show Archive.');
process.exit(bad?1:0);})();
