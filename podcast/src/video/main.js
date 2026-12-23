const TICK=['WRESTLEFEST, 7/14: 51,357 at Busch Stadium, $1,027,140 gate, 125,000 pay-per-view buys','MADISON SQUARE GARDEN, 7/1: 15,520, $543,200','PHILADELPHIA, 7/20: 15,800, $284,400. Legion of Doom win the tag titles, seven falls to four','TORONTO, 7/21: 14,200, $255,600. Hogan pins the Warlord','SAN FRANCISCO, 7/26: 6,200, $93,000. Hogan keeps the title in a Flag Match','ROSEMONT, 7/27: 7,400, $96,200. Owen Hart tears his biceps against Perfect','LONG ISLAND, 8/2: 9,400, $141,000. Hogan and Slaughter go to a 20:00 draw','PENSACOLA, 8/4: 6,800, $88,400. Hogan pins Slaughter with the second leg drop','ROCKFORD, 8/8: 2,200, $30,800. Piper puts IRS to sleep','YOKOHAMA, 8/9: 10,500, $420,000. Hogan pins Tenryu, then shakes his hand','LOS ANGELES, 8/9: 6,500, $97,500. DiBiase walks out on Piper','ALBUQUERQUE, 8/10: 3,800, $49,400. DiBiase puts Duggan to sleep','CEDAR RAPIDS, 8/11: 5,200, $72,800. Tito makes it five straight over the Mountie','DAVENPORT, 8/12: sellout, 3,000, $42,000. Tito makes it six'];
const cv=document.getElementById('c'),c=cv.getContext('2d');let TL,tickW=0,tickC,setC,skyC;
const mk=(w,h)=>{const k=document.createElement('canvas');k.width=w;k.height=h;return k;};
const noise=(t,s)=>Math.sin(t*1.1+s)*.5+Math.sin(t*.63+s*2.1)*.35+Math.sin(t*2.3+s*3.7)*.15;
const hash=n=>{const x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x);};
async function init(){
  for(const[n,f,w]of[['Anton','Anton-Regular.ttf',400],['BarlowC','BarlowCondensed-Bold.ttf',700],['BarlowC','BarlowCondensed-SemiBold.ttf',600],['BarlowC','BarlowCondensed-Medium.ttf',500],['InterV','Inter-Bold.otf',700],['InterV','Inter-SemiBold.otf',600]]){const ff=new FontFace(n,`url(fonts/${f})`,{weight:String(w)});await ff.load();document.fonts.add(ff);}
  const names='hogan sid wippleman perfect heenan tito hawk animal knobbs sags hart piper dibiase beefcake skinner steamboat bossman mountie slaughter mustafa warlord duggan davey bravo savage jake taker michaels jannetty'.split(' ');
  await Promise.all([...names.map(n=>[n,`img/${n}.jpg`]),...['wwf-world-heavyweight','wwf-intercontinental','wwf-world-tag-team','wwf-million-dollar'].map(n=>[n,`img/${n}.png`])].map(([n,u])=>new Promise((r,j)=>{const m=new Image();m.onload=()=>{I[n]=m;r();};m.onerror=j;m.src=u;})));
  TL=await(await fetch('tl.json')).json();
  // ticker strip
  const f=BC_(38,600);c.font=f;const ws=TICK.map(s=>c.measureText(s).width+90);tickW=Math.ceil(ws.reduce((a,b)=>a+b));tickC=[];let x=0;TICK.forEach((s,i)=>{const k=mk(Math.ceil(ws[i]),64),d=k.getContext('2d');const p=s.indexOf(':');const w=txt(d,s.slice(0,p+1),0,45,BC_(38,700),GOLD);txt(d,s.slice(p+1),w,45,f,'#fff');d.fillStyle=RED;d.fillRect(ws[i]-58,26,14,14);tickC.push([x,k]);x+=ws[i];});
  // cue bookkeeping: start of the panel (kept when only the mode changes) and its span
  let P=TL.cues;P.forEach((q,i)=>{const e=i+1<P.length?P[i+1].t:TL.outro;const pr=P[i-1];q.p0=pr&&pr.panel===q.panel&&pr.step===q.step?pr.p0:q.t;q.end=e;q.span=e-q.t;if(q.p0!==q.t)q.span=pr.span;
    if(q.panel==='pen'){for(const l of TL.lines)for(const k of l.cap)if(/snaps it/.test(k[1])&&l.a>=q.t-1&&l.b<=e+1){const j=k[1].indexOf('snaps');q.snap=k[0]+(l.b-k[0])*j/k[1].length-q.t;}}
    if(q.panel==='picks'){for(const h of'RD'){const L=TL.lines.filter(l=>l.s===h&&l.a>=q.t-.2&&l.b<=e+.2);const z=L[L.length-1];q[h==='R'?'rAt':'dAt']=z?(z.a+Math.min(.7,(z.b-z.a)*.3)):q.t;}}});
  buildSet();}
function buildSet(){setC=mk(1920,880);const d=setC.getContext('2d');
  let g=d.createLinearGradient(0,0,0,880);g.addColorStop(0,'#0a1024');g.addColorStop(.75,'#27396e');g.addColorStop(1,'#4b3a6b');d.fillStyle=g;d.fillRect(0,0,1920,880);
  // skyline
  const layer=(col,base,mn,mx,sd,win)=>{let x=-20,i=0;while(x<1940){const w=46+hash(sd+i)*74,h=mn+hash(sd+i*3.3)*(mx-mn);d.fillStyle=col;d.fillRect(x,base-h,w,h);if(hash(sd+i*7)>.7){d.fillRect(x+w/2-3,base-h-46,6,46);}
      if(win){for(let a=x+8;a<x+w-10;a+=13)for(let b=base-h+12;b<base-20;b+=19)if(hash(a*1.7+b*3.1)>.58){d.fillStyle=hash(a+b)>.3?'rgba(255,214,120,.75)':'rgba(170,205,255,.6)';d.fillRect(a,b,6,9);}}x+=w+2+hash(sd+i*5)*8;i++;}};
  layer('#1a2750',700,180,420,3,false);layer('#0f1835',720,110,330,11,true);
  // wall frame around the window
  d.fillStyle='#141a2e';d.fillRect(0,0,1920,64);for(const x of[0,470,1420,1890]){const w=x===0||x===1890?30:30;g=d.createLinearGradient(x,0,x+w,0);g.addColorStop(0,'#2a3354');g.addColorStop(1,'#10162a');d.fillStyle=g;d.fillRect(x,0,w,880);}
  d.fillStyle=RED;d.fillRect(0,64,1920,8);d.fillStyle=GOLD;d.fillRect(0,72,1920,4);
  // monitor cabinet
  d.fillStyle='rgba(0,0,0,.5)';d.fillRect(486,112,968,492);d.fillStyle='#0a0d18';d.fillRect(476,96,968,492);d.strokeStyle='#4a5680';d.lineWidth=4;d.strokeRect(476,96,968,492);d.fillStyle='#0a0d18';d.fillRect(900,588,120,130);
}
const MON={x:492,y:112,w:936,h:429+31};// 936x460 -> panel aspect 1920:880 = 2.18 -> 429 high
MON.h=936*880/1920;
function desk(d,sp){ // drawn over the hosts
  let g=d.createLinearGradient(0,668,0,880);g.addColorStop(0,'#7a1519');g.addColorStop(1,'#3b0a0d');d.fillStyle='rgba(0,0,0,.35)';d.fillRect(0,646,1920,30);
  d.fillStyle='#d9b27a';d.fillRect(0,656,1920,22);d.fillStyle='#a67f48';d.fillRect(0,678,1920,8);d.fillStyle=g;d.fillRect(0,686,1920,194);
  d.fillStyle='rgba(0,0,0,.22)';for(let x=0;x<1920;x+=160)d.fillRect(x,686,4,194);
  // centre badge
  d.fillStyle='#0b0f1c';d.fillRect(620,706,680,146);d.strokeStyle=GOLD;d.lineWidth=5;d.strokeRect(620,706,680,146);txt(d,'TNM WORLD',960,778,AN(72),'#fff','center');txt(d,'PODCAST',960,836,AN(50),GOLD,'center');
  // name cards that light up
  for(const[x,n,r,col,on]of[[50,'RAY COLFAX','On the record',GOLD,sp.R],[1330,'DANA PRUITT','On the other hand','#4fd0c8',sp.D]]){
    d.save();if(on>.02){d.shadowColor=col;d.shadowBlur=46*on;}d.fillStyle='#161c30';d.fillRect(x,712,540,134);d.restore();
    if(on>.02){d.globalAlpha=on;d.fillStyle=col;d.fillRect(x,712,540,134);d.globalAlpha=1;}
    d.strokeStyle=col;d.lineWidth=5;d.strokeRect(x,712,540,134);const ink=on>.5?'#10162a':'#fff';txt(d,n,x+270,786,AN(66),ink,'center');txt(d,r,x+270,828,BC_(34,600),on>.5?'#10162a':col,'center');}
}
function props(d){// mics, mug, papers
  for(const[x,k]of[[262,1],[1658,-1]]){d.strokeStyle='#23283a';d.lineWidth=13;d.lineCap='round';d.beginPath();d.moveTo(x+k*196,662);d.lineTo(x+k*188,590);d.lineTo(x+k*112,566);d.stroke();d.strokeStyle='#59617a';d.lineWidth=4;d.beginPath();d.moveTo(x+k*193,655);d.lineTo(x+k*186,592);d.stroke();
    d.save();d.translate(x+k*98,560);d.rotate(k*.35);d.fillStyle='#10131f';d.beginPath();d.roundRect(-32,-22,64,44,20);d.fill();d.fillStyle='#8d95a8';d.fillRect(k*8-3,-22,6,44);d.restore();}
  d.fillStyle='#f4efe2';poly(d,[[380,660],[402,634],[560,634],[566,660]]);d.fill();d.fillStyle='#c9c2b0';d.fillRect(410,641,140,3);d.fillRect(406,649,146,3);
  d.strokeStyle='#f4efe2';d.lineWidth=9;d.beginPath();d.arc(1262,628,17,1.6,4.7);d.stroke();d.fillStyle='#f4efe2';d.beginPath();d.roundRect(1262,598,60,62,8);d.fill();d.fillStyle='#b21c22';d.fillRect(1262,616,60,12);}
let sp={R:0,D:0};
const E_=(h,f)=>(TL.env[h][Math.max(0,Math.min(TL.env[h].length-1,f))]||0)/99;
function talk(h,t){// smooth 0..1 "is speaking"
  let v=0;for(const l of TL.lines)if(l.s===h&&t>l.a-.25&&t<l.b+.25)v=Math.max(v,Math.min(clamp((t-l.a+.25)/.18),clamp((l.b+.25-t)/.25)));return v;}
function state(h,t){const f=Math.round(t*30),s=h==='R'?1.7:8.3,sp=talk(h,t),o=clamp((E_(h,f)*.6+E_(h,f-1)*.25+E_(h,f+1)*.15)*1.25);
  const slow=(E_(h,f-3)+E_(h,f-6)+E_(h,f)+E_(h,f+3)+E_(h,f+6))/5;const n=Math.floor((t+s)/3.4),bt=n*3.4+hash(n+s)*2.2-s;let bl=clamp(1-Math.abs(t-bt-.09)/.09);
  const side=h==='R'?1:-1;const look=sp>.5?(noise(t*.5,s*3)>.42?side*.8:0):side*.9;
  return{o:o<.08?0:o,r:clamp(.5+.5*Math.sin(t*9.7+s)),bl,gx:look,gy:sp>.5?0:-.1,brow:clamp(sp*(.2+slow*.9)+noise(t*.8,s)*.12,-.2,1),dx:noise(t*.9,s)*5+side*(1-sp)*4,dy:noise(t*1.3,s+4)*3-slow*6*sp,rot:noise(t*.7,s+9)*.022+side*(1-sp)*.03,br:Math.sin(t*1.5+s)*1.6};}
let cache={};
function panelAt(q,t){// returns a canvas holding the panel; cached once its animation has settled
  const T=t-q.p0;const settle=BT[q.panel]?q.span*.75+1.5:q.panel==='stat-duggan'?q.span*.42+4:q.panel==='pen'?(q.snap||6)+.6:q.panel==='picks'?Math.max(q.rAt,q.dAt)-q.t+.6:4.2;
  const id=q.panel+q.step+'|'+q.p0;if(cache.id===id&&cache.done)return cache.k;const k=cache.k||(cache.k=mk(1920,880));const d=k.getContext('2d');d.globalAlpha=1;
  panel(d,q.panel,T,{step:q.step,span:q.span,snap:q.snap,now:t,rAt:q.rAt,dAt:q.dAt});cache.id=id;cache.done=T>settle;return k;}
function caption(t){let r=null;for(const l of TL.lines){if(t<l.a-.05)break;if(t<l.b+.35)for(const k of l.cap)if(t>=k[0]-.05)r=[l.s,k[1]];}
  c.fillStyle='#0b0f1c';c.fillRect(0,880,1920,136);c.fillStyle='#26345c';c.fillRect(0,880,1920,3);return r;}
function bar(t){c.fillStyle='#10131f';c.fillRect(0,1016,1920,64);c.fillStyle=RED;c.fillRect(0,1016,1920,4);
  const off=(t*105)%tickW;for(let r=0;r<2;r++)for(const[x,k]of tickC){const X=Math.round(330+x-off+r*tickW);if(X<1700&&X+k.width>300)c.drawImage(k,X,1018);}
  c.fillStyle=RED;c.fillRect(0,1016,310,64);txt(c,'THE ROAD SO FAR',155,1062,AN(36),'#fff','center');c.fillStyle=GOLD;c.fillRect(1610,1016,310,64);txt(c,'SUMMERSLAM: 12 DAYS',1765,1062,AN(33),'#161c2e','center');}
function chip(h,x,t,on){const col=h==='R'?GOLD:'#4fd0c8';c.save();c.beginPath();c.rect(x,850,190,166);c.clip();c.fillStyle=on>.5?(h==='R'?'#5a4a1c':'#0f5552'):'#1b2440';c.fillRect(x,850,190,166);host(c,h,x+95,985,.62,state(h,t));c.restore();c.save();if(on>.02){c.shadowColor=col;c.shadowBlur=26*on;}c.strokeStyle=on>.5?col:'#4a5680';c.lineWidth=7;c.strokeRect(x+3,853,184,160);c.restore();}
function draw(t){c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;
  if(t<TL.intro){intro(t);return;}
  let i=0;while(i+1<TL.cues.length&&TL.cues[i+1].t<=t)i++;let q=TL.cues[i];const pr=TL.cues[i-1];
  const out=t>=TL.outro+.4;if(out){q={panel:'end',step:0,p0:TL.outro+.4,t:TL.outro+.4,span:15,mode:'full'};}
  // full-screen amount, eased over half a second
  const m1=q.mode==='full'?1:0,m0=out?0:pr?(pr.mode==='full'?1:0):0,u=io((t-q.t)/.5),F=m0+(m1-m0)*u;
  sp={R:talk('R',t),D:talk('D',t)};const pk=panelAt(q,t);
  if(F<1){c.drawImage(setC,0,0);
    host(c,'R',262,470,1.12,state('R',t));host(c,'D',1658,470,1.12,state('D',t));
    if(F===0)c.drawImage(pk,MON.x,MON.y,MON.w,MON.h);
    props(c);desk(c,sp);}
  if(F>0){const x=MON.x*(1-F),y=MON.y*(1-F),w=MON.w+(1920-MON.w)*F,h=MON.h+(880-MON.h)*F;c.drawImage(pk,x,y,w,h);}
  // wipe when the graphic changes
  if(!out||t<TL.outro+1){const dt=t-q.p0;const st=TL.stings.some(s=>Math.abs(s+.2-q.p0)<.05);if(q.p0===q.t&&dt<(st?.7:.34)&&(st||F>.5)){const v=dt/(st?.7:.34);const X=-700+v*3300;c.save();c.beginPath();c.rect(0,0,1920,880);c.clip();for(const[o,w,k]of[[0,420,RED],[-120,90,GOLD],[-190,40,'#fff']]){c.fillStyle=k;poly(c,[[X+o,0],[X+o+w,0],[X+o+w-260,880],[X+o-260,880]]);c.fill();}c.restore();}}
  const r=caption(t);if(F>.5&&!out){const k=(F-.5)*2;c.save();c.translate(0,(1-k)*170);chip('R',24,t,sp.R);chip('D',1706,t,sp.D);c.restore();}
  if(out){txt(c,'Your hosts: Ray Colfax and Dana Pruitt. This has been the TNM World Podcast.',960,962,BC_(46,600),'#fff','center');}
  else if(r){const f=IN(43,600);let L=wrap(c,r[1],f,1400);if(L.length>1){let w=1400;while(w>700&&wrap(c,r[1],f,w-40).length===2)w-=40;L=wrap(c,r[1],f,w);}const col=r[0]==='R'?'#ffe08a':'#8cece5';const y=L.length>1?938:964;L.slice(0,2).forEach((s,j)=>txt(c,s,960,y+j*54,f,col,'center'));}
  bar(t);
  const fi=clamp((t-TL.intro)/.35);if(fi<1){c.globalAlpha=1-fi;c.fillStyle='#fff';c.fillRect(0,0,1920,1080);c.globalAlpha=1;}
  const fo=clamp((t-(TL.dur-1.4))/1.2);if(fo>0){c.globalAlpha=fo;c.fillStyle='#000';c.fillRect(0,0,1920,1080);c.globalAlpha=1;}}
const IN_=['hogan','sid','perfect','tito','hawk','sags','piper','dibiase','beefcake','skinner','bossman','mountie'];
function intro(t){const B=60/118,t0=1.1;c.fillStyle='#07090f';c.fillRect(0,0,1920,1080);
  if(t<t0){const e=eo(t/.5);c.globalAlpha=e;txt(c,'TNM WORLD PODCAST',960,560,AN(120),'#fff','center');txt(c,'A video special',960,640,BC_(56,600),GOLD,'center');c.globalAlpha=1;return;}
  const b=(t-t0)/B,n=Math.floor(b);
  if(n<12){// one portrait slice per beat, filling the screen left to right in threes
    const g=Math.floor(n/3)*3;for(let i=g;i<=n;i++){const k=i-g,e=i===n?eo((b-n)*2.6):1,x=k*640;c.save();c.beginPath();c.rect(x,0,640,1080);c.clip();const m=I[IN_[i]];const dy=(1-e)*(k%2?-1080:1080);const z=1+.04*(b-i);const w=864*z,h=1080*z;c.drawImage(m,x+320-w/2,dy+540-h/2,w,h);
      c.fillStyle=k%2?'rgba(21,51,95,.35)':'rgba(178,28,34,.30)';c.fillRect(x,0,640,1080);c.restore();c.fillStyle='#07090f';c.fillRect(x+632,0,8,1080);}
    c.fillStyle=RED;c.fillRect(0,880,1920,120);c.fillStyle=GOLD;c.fillRect(0,872,1920,8);const W=['SIX WEEKS','SEVEN MATCHES','ONE WEDDING','ONE NIGHT'][g/3];txt(c,W,960,980,AN(104),'#fff','center');
    if(b-n<.12&&n%3===0){c.globalAlpha=.7;c.fillStyle='#fff';c.fillRect(0,0,1920,1080);c.globalAlpha=1;}return;}
  const T=t-t0-12*B,e=eo(T/.35),s=1+(1-e)*1.4;c.fillStyle='#5a1014';c.fillRect(0,0,1920,1080);c.save();c.translate(960,540);c.globalAlpha=.16;c.fillStyle=GOLD;for(let i=0;i<18;i++){c.save();c.rotate(i*Math.PI/9+T*.1);poly(c,[[0,0],[1300,-110],[1300,110]]);c.fill();c.restore();}c.globalAlpha=1;c.scale(s,s);
  txt(c,'THE ROAD TO',0,-150,AN(130),'#fff','center');txt(c,'SUMMERSLAM',0,110,AN(270),GOLD,'center');c.restore();c.globalAlpha=eo((T-.5)/.4);txt(c,'August 25, 1991, Madison Square Garden',960,770,BC_(70,700),'#fff','center');txt(c,'with Ray Colfax and Dana Pruitt',960,846,BC_(56,500),'#f0d9d5','center');c.globalAlpha=1;}
window.ready=init().then(()=>true);
window.frame=t=>{draw(t);return cv.toDataURL('image/jpeg',.93).slice(23);};
