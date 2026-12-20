#!/usr/bin/env node
/* Claude Code hook dispatcher for TNMWorld (wired up in .claude/settings.json; Sean approved 2026-12-20).
   SessionStart / PreToolUse Bash : turns on the repo's git hooks (core.hooksPath = .githooks), which run
                                    tools/hooks/site_guard.js before every commit and push, and refuses
                                    --no-verify / a hooksPath override on commit or push.
   PostToolUse Edit|Write          : a data/*.js edit refreshes index.html's cache tags (tools/cache_bust.py).
   PostToolUse Bash                : after publish_archives, or a push/upload to an official archive repo,
                                    runs tools/archive_check.js; after a real tools/advance_clock.js run,
                                    runs tools/finance_audit.js. Their findings come back to Claude. */
const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process');
const REPO=path.resolve(__dirname,'..','..');
const ARCHIVES=['AJPW','ASW','CMLL','FMW','GWF','NJPW','Powerpro','TriState','USWA','WCW1','WWF'];
let inp={};try{inp=JSON.parse(fs.readFileSync(0,'utf8')||'{}');}catch(e){}
const ev=inp.hook_event_name,tool=inp.tool_name||'',ti=inp.tool_input||{};
const out=o=>{process.stdout.write(JSON.stringify(o));process.exit(0);};
const ctx=(text)=>out({hookSpecificOutput:{hookEventName:ev,additionalContext:text}});
const sh=(cmd,args,opt={})=>cp.spawnSync(cmd,args,{cwd:REPO,encoding:'utf8',timeout:240000,...opt});

function ensureGitHooks(){try{const cur=sh('git',['config','--local','core.hooksPath']).stdout.trim();
  if(cur!=='.githooks'&&fs.existsSync(path.join(REPO,'.githooks'))){sh('git',['config','--local','core.hooksPath','.githooks']);
    for(const f of fs.readdirSync(path.join(REPO,'.githooks')))try{fs.chmodSync(path.join(REPO,'.githooks',f),0o755);}catch(e){}return true;}}catch(e){}return false;}

if(ev==='SessionStart'){const on=ensureGitHooks();
  ctx(`TNMWorld site guard is on${on?' (git hooks just enabled)':''}: every commit and push runs tools/hooks/site_guard.js (simulator wording, spoilers past the World Clock, cache tags, money audit at advances, front-page gaps). Never bypass it with --no-verify.`);}

if(ev==='PreToolUse'&&tool==='Bash'){ensureGitHooks();const c=String(ti.command||'');
  if(/\bgit\b[^;&|\n]*\b(commit|push)\b/.test(c)&&(/--no-verify\b/.test(c)||/\bgit\b[^;&|\n]*\bcommit\b[^;&|\n]*\s-[a-zA-Z]*n[a-zA-Z]*\b/.test(c)||/core\.hooksPath\s*=/.test(c)))
    out({hookSpecificOutput:{hookEventName:'PreToolUse',permissionDecision:'deny',permissionDecisionReason:'TNMWorld site guard: commits and pushes must run the git hooks (no --no-verify, -n or core.hooksPath override). Fix what the guard reports instead; real exceptions go in tools/hooks/allow.txt with Sean\'s OK.'}});
  process.exit(0);}

if(ev==='PostToolUse'&&/^(Edit|Write|MultiEdit|NotebookEdit)$/.test(tool)){const f=path.resolve(String(ti.file_path||ti.notebook_path||''));
  const rel=path.relative(REPO,f).split(path.sep).join('/');
  if(/^(data\/[a-z0-9_]+\.js|tools\/talent_engine\.js|img\/[a-z]+-logo\.(svg|png|webp|jpg))$/.test(rel)){
    const py=['python3','python','py'].find(p=>!sh(p,['--version']).error);if(!py)process.exit(0);
    const idx=path.join(REPO,'index.html'),before=fs.readFileSync(idx,'utf8');sh(py,['tools/cache_bust.py']);
    if(fs.readFileSync(idx,'utf8')!==before)ctx(`${rel} changed, so index.html's cache tags were refreshed (tools/cache_bust.py). Commit index.html with it.`);}
  process.exit(0);}

if(ev==='PostToolUse'&&tool==='Bash'){const c=String(ti.command||''),notes=[];let bad=false;
  const archRx=new RegExp(`(?:^|[\\s/"'=:])(${ARCHIVES.join('|')})(?:\\.git)?(?=[\\s/"';&|)]|$)`,'i');
  let cwdArch=false;try{const u=sh('git',['-C',inp.cwd||REPO,'remote','get-url','origin']).stdout||'';cwdArch=new RegExp(`/(${ARCHIVES.join('|')})(\\.git)?\\s*$`,'i').test(u.trim());}catch(e){}
  const pushed=/\bgit\b[^;&|\n]*\bpush\b/.test(c)&&(archRx.test(c.replace(/tnmworld/ig,''))||cwdArch);
  const uploaded=/\bgh\s+api\b/.test(c)&&new RegExp(`repos/shovan123-lang/(${ARCHIVES.join('|')})/(contents|git/)`,'i').test(c)&&/-X\s*(PUT|POST|PATCH)|--method\s+(PUT|POST|PATCH)/i.test(c);
  if(/publish_archives/.test(c)||pushed||uploaded){
    const r=sh('node',['tools/archive_check.js'],{timeout:180000});const o=((r.stdout||'')+(r.stderr||'')).trim();
    if(r.status===1){bad=true;notes.push(`ARCHIVE CHECK after the archive upload (Sean's rule: every show goes on the Show Archive) found problems. Fix every "not on the archive" and "is now ..." line in TNMWorld and re-run node tools/archive_check.js until clean:\n${o}`);}
    else notes.push(`Archive check after the archive upload: ${o.split('\n').pop().replace(/\.$/,'')}${/held to their date/.test(o)?' (some pages are held until their date; that is expected)':''}. Note: the official sites can take a few minutes to show a push; if a show you just pushed is listed as missing, run it again shortly.`);}
  if(/advance_clock\.js/.test(c)&&!/--dry/.test(c)){
    const np=path.join(os.tmpdir(),'fa','node_modules');if(!fs.existsSync(path.join(np,'puppeteer-core'))&&process.platform!=='win32')sh('npm',['i','--silent','--no-audit','--no-fund','puppeteer-core@23'],{cwd:(fs.mkdirSync(path.join(os.tmpdir(),'fa'),{recursive:true}),path.join(os.tmpdir(),'fa')),timeout:180000});
    const r=sh('node',['tools/finance_audit.js'],{env:{...process.env,NODE_PATH:[np,process.env.NODE_PATH].filter(Boolean).join(path.delimiter)}});const o=((r.stdout||'')+(r.stderr||'')).trim();
    if(r.status!==0){bad=true;notes.push(`MONEY AUDIT at the clock advance (tools/finance_audit.js) failed. Fix the FAIL lines before pushing:\n${o}`);}
    else notes.push(`Money audit at the clock advance passed. Look at any WARN lines:\n${o.split('\n').filter(l=>/WARN|passed/.test(l)).join('\n')}`);}
  if(!notes.length)process.exit(0);
  if(bad)out({decision:'block',reason:notes.join('\n\n'),hookSpecificOutput:{hookEventName:'PostToolUse',additionalContext:notes.join('\n\n')}});
  ctx(notes.join('\n\n'));}
process.exit(0);
