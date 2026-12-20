const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const p=await b.newPage({viewport:{width:816,height:1056}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+process.argv[2]);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
const ov=await p.evaluate(()=>[...document.querySelectorAll('.page')].map((pg,i)=>{let m=0;for(const el of pg.querySelectorAll('*')){const r=el.getBoundingClientRect(),pr=pg.getBoundingClientRect();if(el.closest('.page:after'))continue;m=Math.max(m,r.bottom-pr.top);}return [i+1,Math.round(m),Math.round(pg.getBoundingClientRect().height)]}));
console.log(JSON.stringify(ov));
await p.pdf({path:process.argv[3],width:'8.5in',height:'11in',printBackground:true,margin:{top:0,bottom:0,left:0,right:0}});await b.close();})().catch(e=>{console.error(e);process.exit(1)});
