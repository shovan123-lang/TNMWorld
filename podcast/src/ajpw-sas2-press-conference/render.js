// node render.js stills t1,t2,...   |   node render.js clip <startFrame> <endFrame> <out.mp4>
const pp=require('./nm/node_modules/puppeteer-core'),http=require('http'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
(async()=>{const root=path.join(__dirname,'v');const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(root)||!fs.existsSync(f)){r.statusCode=404;return r.end();}r.setHeader('content-type',{'.html':'text/html','.js':'text/javascript','.json':'application/json','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml'}[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(r);}).listen(0,'127.0.0.1');
 await new Promise(r=>srv.on('listening',r));const b=await pp.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-gpu'],headless:'new'});const p=await b.newPage();p.on('pageerror',e=>console.error('ERR',e.message));p.on('console',m=>console.error('LOG',m.text()));
 await p.goto(`http://127.0.0.1:${srv.address().port}/${process.env.PG||"index.html"}`);await p.evaluate('window.ready');
 const [,,mode,a,z,out]=process.argv;
 if(mode==='stills'){fs.mkdirSync('stills',{recursive:true});for(const t of a.split(',')){fs.writeFileSync(`stills/${t}.jpg`,Buffer.from(await p.evaluate(t=>frame(t),+t),'base64'));}}
 else{const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','21','-pix_fmt','yuv420p','-g','150','-threads','2',out],{stdio:['pipe','inherit','inherit']});const s=Date.now();
  for(let f=+a;f<+z;f+=4){const r=await p.evaluate((f,z)=>{const o=[];for(let i=f;i<Math.min(f+4,z);i++)o.push(frame(i/30));return o;},f,+z);for(const j of r)if(!ff.stdin.write(Buffer.from(j,'base64')))await new Promise(k=>ff.stdin.once('drain',k));}
  ff.stdin.end();await new Promise(k=>ff.on('close',k));console.log(out,((+z-a)/((Date.now()-s)/1000)).toFixed(1)+' fps');}
 await b.close();srv.close();})();
