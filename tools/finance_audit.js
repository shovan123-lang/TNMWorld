#!/usr/bin/env node
/* Money audit (Sean, 2026-12-18: "audit these numbers on a regular schedule"). Run at EVERY World Clock advance, after the
   earnings rebuild and before pushing:  node tools/finance_audit.js [YYYY-MM]
   Needs puppeteer-core and Chrome:  (cd /tmp/fa && npm i puppeteer-core) ; NODE_PATH=/tmp/fa/node_modules node tools/finance_audit.js
   Serves the repo on a local port, loads the site and runs its own finSum() for every promotion, so it checks exactly what
   the Finance tabs and the profit badges show. Prints each promotion's month-to-date line and every problem found.
   Exit code 1 when a check fails (a FAIL line); WARN lines are worth a look but can be right. */
const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..');
const puppeteer=require('puppeteer-core');
const CHROME=['/usr/bin/google-chrome','/usr/bin/chromium','C:/Program Files/Google/Chrome/Application/chrome.exe'].find(f=>fs.existsSync(f));
const srv=http.createServer((q,r)=>{const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0].split('#')[0]));
  fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);r.end();return;}r.writeHead(200,{'content-type':/\.html$/.test(f)?'text/html':/\.js$/.test(f)?'text/javascript':'application/octet-stream'});r.end(b);});});
srv.listen(0,async()=>{const port=srv.address().port;
  const br=await puppeteer.launch({executablePath:CHROME,args:['--no-sandbox']});const pg=await br.newPage();
  await pg.setRequestInterception(true);pg.on('request',r=>r.url().startsWith('http://localhost:'+port)?r.continue():r.abort());
  await pg.goto(`http://localhost:${port}/index.html#home`,{waitUntil:'load'});
  const out=await pg.evaluate((only)=>{
    const mo=only||WORLD_DATE.slice(0,7),L=[],fail=[],warn=[];const r=x=>(x<0?'-$':'$')+Math.abs(Math.round(x)).toLocaleString('en-US');
    const ES=(typeof EARNINGS!=='undefined'?EARNINGS.shows:[])||[];
    for(const k of ORDER){const F=FINANCE[k];if(!F)continue;const S=finSum(k,mo);if(!S)continue;
      const shows=(F.rows||[]).filter(x=>String(x.d).startsWith(mo)&&x.gate!=null&&x.d<=WORLD_DATE);
      const talent=(S.cost.talent||0)+(S.cost.pool||0);const salaried=/month|salary/i.test((F.period||'')+' '+(F.payBasis||''));
      const lines=typeof EARNINGS!=='undefined'?EARNINGS.people.flatMap(p=>p.lines.filter(l=>l.p===k&&String(l.d).startsWith(mo))):[];
      L.push(`${k.padEnd(5)} ${shows.length} show${shows.length===1?' ':'s'}  revenue ${r(S.rev).padStart(11)}  costs ${r(S.costTot).padStart(11)}  profit ${r(S.profit).padStart(11)}  talent ${r(talent)} (${S.src})`);
      // 1. Talent charged in a month with no shows, for promotions that pay by the show or the tour
      if(!salaried&&!shows.length&&talent>0&&!lines.some(l=>l.kind==='salary'))fail.push(`${k}: ${r(talent)} talent with no shows in ${mo} (a tour fee or payroll from another month?)`);
      // 2. Shows run but no talent paid
      if(shows.length&&talent<=0)fail.push(`${k}: ${shows.length} show(s) in ${mo} but no talent pay`);
      // 3. Per-tour promotions: shows this month need tour-fee lines (TOURS or NIGHT_TOURS in tools/earnings/shows.py)
      if(/tour/i.test(F.period||'')&&shows.length&&!lines.some(l=>l.kind==='tour'||l.kind==='due'))fail.push(`${k}: ${shows.length} show(s) in ${mo} but no tour fees in the earnings tracker`);
      // 4. Per-show promotions: every show row should be itemized in the earnings tracker
      if(!salaried&&!/tour/i.test(F.period||''))shows.forEach(x=>{if(!ES.some(s=>s.p===k&&s.d===x.d)&&!x.split)warn.push(`${k} ${x.d} ${x.show}: not itemized in tools/earnings/shows.py`);});
      // 5. Show rows with a gate but no attendance note or merch
      shows.forEach(x=>{if(x.gate>0&&!x.merch)warn.push(`${k} ${x.d} ${x.show}: gate ${r(x.gate)} but no merch`);});
      // 6. Payroll in the ledger that disagrees with the itemized tracker by more than 10%
      ES.filter(s=>s.p===k&&String(s.d).startsWith(mo)&&s.logged&&s.total&&Math.abs(s.total-s.logged)/s.logged>0.1).forEach(s=>warn.push(`${k} ${s.d} ${s.show}: tracker ${r(s.total)} vs ledger payroll ${r(s.logged)}`));
      // 7. Losses are allowed (WCW August 1991 is meant to run in the red) but always listed
      if(S.profit<0)warn.push(`${k}: operating loss ${r(S.profit)} for ${mo} to ${WORLD_DATE}; confirm it's intended`);
      if(!isFinite(S.profit))fail.push(`${k}: profit is not a number`);}
    return {mo,L,fail,warn};},process.argv[2]||'');
  console.log(`Money audit, ${out.mo}\n`+out.L.join('\n'));
  out.fail.forEach(x=>console.log('FAIL '+x));out.warn.forEach(x=>console.log('WARN '+x));
  console.log(out.fail.length?`${out.fail.length} failed check(s)`:'All money checks passed'+(out.warn.length?` (${out.warn.length} to look at)`:''));
  await br.close();srv.close();process.exit(out.fail.length?1:0);});
