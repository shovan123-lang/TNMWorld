const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const p=await b.newPage({viewport:{width:816,height:1056}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>console.log('LOG',m.text()));
await p.goto('file://'+__dirname+'/torch.html');await p.waitForFunction('window.done===true',{timeout:60000});
await p.evaluate(()=>document.fonts.ready);
console.log(JSON.stringify(await p.evaluate(()=>window.LAYOUT)));
await p.pdf({path:process.argv[2]||'torch.pdf',width:'8.5in',height:'11in',printBackground:true,margin:{top:0,bottom:0,left:0,right:0},preferCSSPageSize:true});
await b.close();})().catch(e=>{console.error(e);process.exit(1)});
