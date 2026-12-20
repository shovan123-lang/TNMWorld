#!/usr/bin/env node
/* Front-page gap check (Sean's rule, 2026-12-04: never publish the front page with large blank spaces).
   node tools/hooks/frontpage_check.js [outDir]
   Serves the repo locally, opens #home at 1400px and 390px wide, saves full-page screenshots
   (frontpage-1400.png, frontpage-390.png) and measures blank space: for each row of side-by-side
   columns, how far the shorter column stops above the taller one, and any empty band between blocks.
   Exit 1 if a column falls short by more than COL_LIMIT px (default 150) or an empty band is over GAP_LIMIT px (default 220). Needs puppeteer-core and Chrome
   (npm i puppeteer-core in /tmp/fa, then NODE_PATH=/tmp/fa/node_modules). Exit 3 if they're missing. */
const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..','..');
const OUT=process.argv[2]||path.join(require('os').tmpdir(),'tnm-frontpage');
const LIMIT=+process.env.GAP_LIMIT||220, COL=+process.env.COL_LIMIT||150;
let puppeteer;try{puppeteer=require('puppeteer-core');}catch(e){console.log('frontpage_check: puppeteer-core not installed, skipped');process.exit(3);}
const CHROME=[process.env.CHROME,'/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser','C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(f=>f&&fs.existsSync(f));
if(!CHROME){console.log('frontpage_check: Chrome not found, skipped');process.exit(3);}
fs.mkdirSync(OUT,{recursive:true});
const srv=http.createServer((q,r)=>{const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0].split('#')[0]));
  fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);r.end();return;}const x=path.extname(f);r.writeHead(200,{'content-type':{'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.woff2':'font/woff2'}[x]||'application/octet-stream'});r.end(b);});});
srv.listen(0,async()=>{const port=srv.address().port;let bad=0;const errs=[];
  const br=await puppeteer.launch({executablePath:CHROME,args:['--no-sandbox','--hide-scrollbars']});
  try{for(const w of [1400,390]){
    const pg=await br.newPage();await pg.setViewport({width:w,height:900});
    await pg.setRequestInterception(true);pg.on('request',r=>r.url().startsWith('http://localhost:'+port)?r.continue():r.abort());
    pg.on('pageerror',e=>errs.push(`${w}px: ${e.message}`));
    await pg.goto(`http://localhost:${port}/index.html#home`,{waitUntil:'load'});
    await new Promise(r=>setTimeout(r,1200));
    const res=await pg.evaluate((LIMIT)=>{
      const main=document.querySelector('#home')||document.querySelector('main')||document.body,out=[];
      const vis=el=>{const s=getComputedStyle(el);const b=el.getBoundingClientRect();return s.display!=='none'&&s.visibility!=='hidden'&&b.height>0&&b.width>0;};
      const ink=el=>{if(el.textContent.trim()||/^(IMG|SVG|svg|CANVAS|VIDEO|HR|INPUT|BUTTON|IFRAME|PICTURE)$/.test(el.tagName))return true;const s=getComputedStyle(el);return (s.backgroundColor&&!/rgba\(0, 0, 0, 0\)|transparent/.test(s.backgroundColor))||s.backgroundImage!=='none'||parseFloat(s.borderTopWidth)>0||parseFloat(s.borderBottomWidth)>0;};
      const lab=el=>{const h=el.querySelector('h2,h3,b');return ((el.id?'#'+el.id+' ':'')+(h?h.textContent:el.className||el.tagName)).trim().replace(/\s+/g,' ').slice(0,60);};
      const content=el=>{let bot=el.getBoundingClientRect().top;for(const c of el.querySelectorAll('*')){if(c.children.length||!vis(c)||!ink(c))continue;const b=c.getBoundingClientRect();if(b.bottom>bot)bot=b.bottom;}return bot;};
      // 1. side-by-side columns: shorter column's content ends well above the taller one
      for(const sec of main.querySelectorAll('section, .grid, [class*=cols], [class*=row]')){
        const kids=[...sec.children].filter(vis);if(kids.length<2)continue;
        const rows={};kids.forEach(k=>{const t=Math.round(k.getBoundingClientRect().top/8);(rows[t]=rows[t]||[]).push(k);});
        for(const g of Object.values(rows)){if(g.length<2)continue;
          const ends=g.map(k=>content(k)),hi=Math.max(...ends);
          g.forEach((k,i)=>{const gap=Math.round(hi-ends[i]);if(gap>40)out.push({kind:'column',gap,where:lab(sec)+' > '+lab(k)});});}}
      // 2. empty bands: vertical stretches of the page with no visible content
      const boxes=[...main.querySelectorAll('*')].filter(c=>!c.children.length&&vis(c)&&ink(c)).map(c=>{const b=c.getBoundingClientRect();return [b.top+scrollY,b.bottom+scrollY];}).sort((a,b)=>a[0]-b[0]);
      let reach=boxes.length?boxes[0][1]:0;for(const [t,b] of boxes){if(t-reach>LIMIT)out.push({kind:'band',gap:Math.round(t-reach),where:`empty band at y=${Math.round(reach)}`});reach=Math.max(reach,b);}
      const seen=new Set();return out.filter(x=>{const k=x.kind+x.where;if(seen.has(k))return false;seen.add(k);return true;}).sort((a,b)=>b.gap-a.gap);},LIMIT);
    const file=path.join(OUT,`frontpage-${w}.png`);await pg.screenshot({path:file,fullPage:true});
    const lim=x=>x.kind==='column'?COL:LIMIT;const over=res.filter(x=>x.gap>lim(x));bad+=over.length;
    console.log(`${w}px: screenshot ${file}; biggest gaps: ${res.slice(0,4).map(x=>`${x.gap}px ${x.kind} (${x.where})`).join('; ')||'none'}`);
    over.forEach(x=>console.log(`   OVER ${lim(x)}px: ${x.gap}px ${x.kind} in ${x.where}`));
    await pg.close();}}
  finally{await br.close();srv.close();}
  errs.forEach(e=>console.log('   page error '+e));
  console.log(bad?`Front page has ${bad} large gap(s) (columns over ${COL}px, empty bands over ${LIMIT}px). Look at the screenshots and fix before pushing.`:'Front page: no large gaps. Look at the screenshots if the layout changed.');
  process.exit(bad||errs.length?1:0);});
