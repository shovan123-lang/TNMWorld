const {chromium}=require('/opt/node22/lib/node_modules/playwright');
(async()=>{
 const [,,src,pdf,shots]=process.argv;
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
 const p=await b.newPage({viewport:{width:840,height:1056}});
 p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto('file://'+src);
 await p.waitForFunction(()=>document.documentElement.dataset.fitted==='1',{timeout:60000});
 await p.waitForTimeout(500);
 const fit=await p.evaluate(()=>window.__fit);
 require('fs').writeFileSync('/tmp/ill/b/fit.json',JSON.stringify(fit));
 for(const f of fit){ if(f.over||f.fill<0.88||f.size<=f.mn+0.01) console.log(JSON.stringify(f)); }
 const ov=await p.evaluate(()=>[...document.querySelectorAll('.abs')].filter(e=>!e.classList.contains('flow')&&!e.classList.contains('ph')&&e.style.height&&e.scrollHeight>e.clientHeight+2).map(e=>(e.closest('.pg')||{}).id+' '+e.className+' '+e.scrollHeight+'/'+e.clientHeight));
 console.log('OVERFLOW',JSON.stringify(ov));
 if(shots && shots!=='-'){
   const els=await p.$$('.pg');
   for(let i=0;i<els.length;i++){await els[i].screenshot({path:shots+'/s'+String(i+1).padStart(2,'0')+'.png'});}
 }
 if(pdf && pdf!=='-') await p.pdf({path:pdf,width:'8.75in',height:'11in',printBackground:true,preferCSSPageSize:true});
 await b.close();
})();
