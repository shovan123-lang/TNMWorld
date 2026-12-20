#!/usr/bin/env node
/* Site guard: the checks that run before TNMWorld changes are committed or pushed (Sean approved, 2026-12-20).
     node tools/hooks/site_guard.js commit                 staged changes vs HEAD (git pre-commit hook)
     node tools/hooks/site_guard.js push <base> <head>     commits about to be pushed (git pre-push hook)
     node tools/hooks/site_guard.js check <base> [<head>]  same checks between any two revisions, nothing blocked
   Only what a change ADDS is judged, so older copy never blocks a new commit.
   1. Wording: the site talks only about storylines. New site text that mentions the simulator, its files or
      card numbers is blocked. Code comments in data/*.js are fine (they never reach the page).
   2. Spoilers: nothing dated after the World Clock may show on the site: a future show marked as run, a link to
      its official results page, a Show Archive link to a future page, a promotion "asOf" past the clock, a story
      or article that is out before the show it covers. Booked plans with hidden finishes are fine.
   3. Cache tags (commit): data changed but index.html's ?v= tags weren't refreshed -> run tools/cache_bust.py.
   4. Money audit (push): when WORLD_DATE moves, tools/finance_audit.js must pass (FAIL lines block, WARN lines show).
   5. Front page (push): when index.html or front-page data changes, tools/hooks/frontpage_check.js takes the
      1400px and 390px screenshots and blocks on a large blank gap.
   Intentional exceptions: add a line to tools/hooks/allow.txt (only with Sean's OK). Exit 1 = blocked. */
const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process');
const loadSite=require('./load_site');
const REPO=cp.execSync('git rev-parse --show-toplevel',{encoding:'utf8'}).trim();
const git=(args,opt={})=>cp.execFileSync('git',args,{cwd:REPO,encoding:'utf8',maxBuffer:1<<28,...opt});
const tryGit=a=>{try{return git(a,{stdio:['ignore','pipe','ignore']}).trim();}catch(e){return null;}};
const [mode,a1,a2]=process.argv.slice(2);
const ZERO=/^0+$/;
const ALLOW=(()=>{try{return fs.readFileSync(path.join(REPO,'tools/hooks/allow.txt'),'utf8').split(/\r?\n/).map(s=>s.trim()).filter(s=>s&&!s.startsWith('#'));}catch(e){return [];}})();
const allowed=s=>ALLOW.some(a=>s.includes(a));
const SITE_PATHS=['index.html','titles.html','data','tools','img'];

/* ---------- trees ---------- */
const tmpRoot=fs.mkdtempSync(path.join(os.tmpdir(),'tnm-guard-'));
process.on('exit',()=>{try{fs.rmSync(tmpRoot,{recursive:true,force:true});}catch(e){}});
function materialize(rev,name){const dir=path.join(tmpRoot,name);fs.mkdirSync(dir);
  if(rev==='INDEX'){const files=git(['ls-files','-z','--',...SITE_PATHS]).split('\0').filter(Boolean);
    for(let i=0;i<files.length;i+=500)git(['checkout-index','-f','--prefix='+dir+path.sep,'--',...files.slice(i,i+500)]);}
  else{const tar=path.join(tmpRoot,name+'.tar');const ps=SITE_PATHS.filter(p=>tryGit(['cat-file','-e',`${rev}:${p}`])!==null);
    if(!ps.length)return dir;git(['archive','-o',tar,rev,'--',...ps]);cp.execFileSync('tar',['-xf',tar,'-C',dir]);}
  return dir;}

/* ---------- 1. wording ---------- */
const WORD_RX=[
  [/\bTNM\b(?![\s-]*(?:world|wrestling))/i,'"TNM" outside the publication name (TNM World / TNM Wrestling ...)'],
  [/\bsimulat(?:or|ion|ed|ing)\b/i,'"simulator"'],
  [/\b(?:the|a|in the|by the) sim\b|\bsimmed\b/i,'"the sim"'],
  [/\bin Modern\b|\bModern(?:'s)? (?:card|cards|DB|database|export|engine|run|tree|slate|roster|mechanics?)\b/,'TNM Modern'],
  [/\b(?:the|game|match|new) engine\b|\bgame mechanics?\b/i,'game engine / mechanics'],
  [/\b[A-Z0-9_]{2,}\.(?:DAT|UDI|WHT|PTS|TTL|GMK|INJ|LGS|NBR|BSH|TNM|RRL)\b|\bCIRCDB\b/,'a simulator file name'],
  [/\bcard \d{1,4} (?:in|of) (?:the )?(?:TNM|Modern|sim|game|database)\b/i,'a simulator card number'],
];
const HTML_RX=WORD_RX.slice(1,4).concat([[/\bTNM ?7\b|\bTNM7|\bTNM SE\b|\bTNM Modern\b|EVERYONE\.TNM/,'"TNM 7 / SE / Modern"']]);
function strings(G){const out=new Set(),seen=new Set();
  const walk=(v,d)=>{if(d>12||v==null)return;if(typeof v==='string'){if(v.length>2&&!/^\s*<svg/.test(v))out.add(v);return;}
    if(typeof v!=='object'||seen.has(v))return;seen.add(v);for(const k of Object.keys(v))walk(v[k],d+1);};
  for(const [k,v] of Object.entries(G))if(k!=='BANNER_SVG'&&k!=='PHOTOS'&&k!=='PHOTO_CREDITS')walk(v,0);return out;}
function wording(base,head,changedHtml){const out=[];const B=strings(base.G);
  for(const s of strings(head.G)){if(B.has(s)||allowed(s))continue;
    for(const [rx,what] of WORD_RX){const m=rx.exec(s);if(m){const i=m.index;out.push(`${what}: "...${s.slice(Math.max(0,i-50),i+60).replace(/\s+/g,' ')}..."`);break;}}}
  for(const [file,lines] of changedHtml)for(const l of lines){
    let t=l.replace(/<!--.*?-->/g,'').replace(/\/\*.*?\*\//g,'').replace(/(^|[^:'"\\])\/\/.*$/,'$1').trim();
    if(!t||/^(\/\/|\/\*|\*|<!--)/.test(t)||allowed(t))continue;
    for(const [rx,what] of HTML_RX){const m=rx.exec(t);if(m){out.push(`${file}: ${what}: "${t.slice(Math.max(0,m.index-50),m.index+60)}"`);break;}}}
  return out;}

/* ---------- 2. spoilers ---------- */
function archDate(t,WD){const m=/(?:^|[^\d.])(\d{1,2})\.(\d{1,2})(?:\.(\d{4}))?(?![\d])/.exec(String(t));return m?`${m[3]||WD.slice(0,4)}-${m[1].padStart(2,'0')}-${m[2].padStart(2,'0')}`:null;}
function spoilers(S){const {G,WD}=S,v=new Map(),P=G.P||{},E=G.E||[],A=G.ARTICLES||{};
  const add=(k,msg)=>{if(!allowed(k)&&!allowed(msg))v.set(k,msg);};
  const outNow=id=>{const a=A[id];return a&&a.date&&a.date<=WD&&!(a.airs&&a.airs>WD);};
  for(const e of E){if(!e||!e.d||e.d<=WD)continue;const t=`${e.p} ${e.d} "${e.type||''}"`;
    if(e.ran)add('ran|'+e.p+e.d+e.type,`${t} is marked ran, so its results show before ${WD}`);
    if(e.link)add('link|'+e.p+e.d+e.type,`${t} links its official results page (${e.link}) before the show's date`);
    (e.reads||[]).forEach(r=>{const a=A[r[1]];if(outNow(r[1])&&a&&/observer|diary/.test(a.series||''))add('read|'+r[1],`${t}: story "${r[0]}" (${r[1]}) is a show report already out (dated ${A[r[1]].date}) before the show runs`);});}
  for(const [k,p] of Object.entries(P)){if(p&&p.asOf&&p.asOf>WD)add('asof|'+k,`P.${k}.asOf is ${p.asOf}, after the World Clock ${WD}: every ${k} show to then shows as run`);
    (p&&p.stories||[]).forEach(st=>{const a=st&&st[2]&&A[st[2]];if(a&&a.date>WD)add('story|'+k+st[0],`${k} storyline "${st[0]}" is on the site but its article ${st[2]} is dated ${a.date}, after the World Clock`);});}
  for(const [k,s] of Object.entries(G.SITES||{}))(s.arch||[]).forEach(g=>(g[1]||[]).forEach(x=>{const d=archDate(x[0],WD);if(d&&d>WD&&!/taped|plan/i.test(x[0]))add('arch|'+k+x[1],`${k} Show Archive "${g[0]}" lists "${x[0]}" (${x[1]}), dated ${d}, after the World Clock`);}));
  return v;}

/* ---------- helpers ---------- */
function changedFiles(base,head){const args=head==='INDEX'?['diff','--cached','--name-only',base]:['diff','--name-only',base,head];return (tryGit(args)||'').split('\n').filter(Boolean);}
function addedHtml(base,head){const args=head==='INDEX'?['diff','--cached','-U0',base,'--','*.html']:['diff','-U0',base,head,'--','*.html'];
  const out=new Map();let f=null;for(const l of (tryGit(args)||'').split('\n')){const m=/^\+\+\+ b\/(.*)/.exec(l);if(m){f=m[1];if(/^(tools|[A-Z][A-Za-z0-9]*)\//.test(f)||/^s\//.test(f))f=null;continue;}
    if(f&&l.startsWith('+')&&!l.startsWith('+++')){if(!out.has(f))out.set(f,[]);out.get(f).push(l.slice(1));}}return out;}
const normIndex=s=>s.replace(/\?v=[0-9a-f]+/g,'');
const frontSig=S=>JSON.stringify([S.WD,S.G.FRONT,S.G.TICKER,Object.entries(S.G.P||{}).map(([k,p])=>[k,p.stories&&p.stories.slice(0,6),p.feature,p.status])]);
function nodePath(){const fa=path.join(os.tmpdir(),'fa','node_modules');const have=()=>{try{require.resolve('puppeteer-core',{paths:[fa,REPO]});return true;}catch(e){return false;}};
  if(!have()&&process.platform!=='win32'){try{fs.mkdirSync(path.join(os.tmpdir(),'fa'),{recursive:true});cp.execSync('npm i --silent --no-audit --no-fund puppeteer-core@23',{cwd:path.join(os.tmpdir(),'fa'),stdio:'ignore',timeout:180000});}catch(e){}}
  return have()?[fa,process.env.NODE_PATH].filter(Boolean).join(path.delimiter):null;}
function runTool(dir,args,np){const r=cp.spawnSync(process.execPath,args,{cwd:dir,encoding:'utf8',env:{...process.env,NODE_PATH:np},timeout:240000});return {code:r.status,out:(r.stdout||'')+(r.stderr||'')};}

/* ---------- main ---------- */
let base,head;
if(mode==='commit'){base=tryGit(['rev-parse','--verify','HEAD'])||'4b825dc642cb6eb9a060e54bf8d69288fbee4904';head='INDEX';}
else if(mode==='push'||mode==='check'){head=a2||'HEAD';base=a1;
  if(!base||ZERO.test(base)||tryGit(['cat-file','-e',base])===null)base=tryGit(['merge-base',head,'origin/main'])||tryGit(['rev-parse','--verify','origin/main'])||tryGit(['rev-parse','--verify',head+'~1']);
  if(!base){console.log('site guard: nothing to compare against, skipped');process.exit(0);}}
else{console.log('usage: site_guard.js commit | push <base> <head> | check <base> [<head>]');process.exit(2);}

const changed=changedFiles(base,head);
const siteChanged=changed.some(f=>/^(index\.html|titles\.html|data\/|tools\/talent_engine\.js|img\/[a-z]+-logo\.)/.test(f)||/\.html$/.test(f));
if(!siteChanged){process.exit(0);}
const bDir=materialize(base,'base'),hDir=materialize(head==='INDEX'?'INDEX':head,'head');
const B=loadSite(bDir),H=loadSite(hDir);
const block=[],note=[];
if(H.errors.length&&H.errors.length>B.errors.length)note.push('data files that throw when loaded: '+H.errors.join('; '));

// 1
const w=wording(B,H,addedHtml(base,head));
if(process.env.GUARD_ALL)console.error(w.join('\n'));if(w.length)block.push(`SIMULATOR WORDING (the site talks only about storylines; Sean 2026-12-16). Reword these, or put the note in a code comment:\n  - ${w.slice(0,25).join('\n  - ')}${w.length>25?`\n  ... and ${w.length-25} more`:''}`);
// 2
const sb=spoilers(B),sh=spoilers(H);const ns=[...sh].filter(([k])=>!sb.has(k)).map(([,m])=>m);
if(ns.length)block.push(`SPOILER (World Clock is ${H.WD}; nothing after it shows on the site. Shows run early stay off the site until their date):\n  - ${ns.join('\n  - ')}`);
// 3
if(mode==='commit'&&changed.some(f=>/^(data\/[a-z0-9_]+\.js|tools\/talent_engine\.js|img\/[a-z]+-logo\.)/.test(f))&&fs.existsSync(path.join(hDir,'tools/cache_bust.py'))){
  const before=fs.readFileSync(path.join(hDir,'index.html'),'utf8');
  const py=['python3','python','py'].find(p=>{try{cp.execFileSync(p,['--version'],{stdio:'ignore'});return true;}catch(e){return false;}});
  if(py){cp.execFileSync(py,[path.join(hDir,'tools/cache_bust.py')],{stdio:'ignore'});
    if(fs.readFileSync(path.join(hDir,'index.html'),'utf8')!==before)block.push('CACHE TAGS: data changed but index.html still has the old ?v= tags. Run  python3 tools/cache_bust.py  then  git add index.html  and commit again.');}}
// 4 and 5 (push)
if(mode!=='commit'){
  const clockMoved=B.WD!==H.WD;
  const frontMoved=(fs.existsSync(path.join(bDir,'index.html'))&&normIndex(fs.readFileSync(path.join(bDir,'index.html'),'utf8'))!==normIndex(fs.readFileSync(path.join(hDir,'index.html'),'utf8')))||frontSig(B)!==frontSig(H);
  if(clockMoved||frontMoved){const np=nodePath();
    if(!np)note.push('money audit / front-page screenshots skipped: puppeteer-core or Chrome not available (npm i puppeteer-core in '+path.join(os.tmpdir(),'fa')+')');
    else{
      if(clockMoved&&fs.existsSync(path.join(hDir,'tools/finance_audit.js'))){const r=runTool(hDir,['tools/finance_audit.js'],np);
        if(r.code===0)note.push(`Money audit (clock ${B.WD} -> ${H.WD}) passed:\n${r.out.trim().split('\n').filter(l=>/WARN|passed|FAIL/.test(l)).map(l=>'  '+l).join('\n')}`);
        else block.push(`MONEY AUDIT FAILED at the clock advance ${B.WD} -> ${H.WD} (tools/finance_audit.js):\n${r.out.trim().split('\n').map(l=>'  '+l).join('\n')}`);}
      if(frontMoved){const outDir=path.join(os.tmpdir(),'tnm-frontpage');fs.mkdirSync(path.join(hDir,'tools/hooks'),{recursive:true});fs.copyFileSync(path.join(REPO,'tools/hooks/frontpage_check.js'),path.join(hDir,'tools/hooks/frontpage_check.js'));
        fs.copyFileSync(path.join(REPO,'tools/hooks/load_site.js'),path.join(hDir,'tools/hooks/load_site.js'));
        const r=runTool(hDir,['tools/hooks/frontpage_check.js',outDir],np);
        if(r.code===1)block.push(`FRONT PAGE GAPS (Sean: never publish the front page with large blank spaces):\n${r.out.trim().split('\n').map(l=>'  '+l).join('\n')}`);
        else if(r.code===0)note.push(`Front page changed: screenshots in ${outDir} (frontpage-1400.png, frontpage-390.png). Look at both before you say the push is done.\n${r.out.trim().split('\n').map(l=>'  '+l).join('\n')}`);
        else note.push('front-page screenshots skipped: '+r.out.trim());}}}}

if(note.length)console.error('site guard notes:\n'+note.map(n=>'* '+n).join('\n'));
if(block.length){console.error(`\nSITE GUARD BLOCKED this ${mode} (tools/hooks/site_guard.js):\n\n${block.join('\n\n')}\n\nFix and try again. Real exceptions go in tools/hooks/allow.txt, only with Sean's OK. Never use --no-verify.`);process.exit(mode==='check'?0:1);}
if(mode==='check')console.log('site guard: clean');
