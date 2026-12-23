const RED='#e0150b',GOLD='#ffd810',INK='#0c0c10',PAPER='#f7f2e6',DK='#7d0f0c';
const cv=document.getElementById('c'),c=cv.getContext('2d');let TL;const I={};
const mk=(w,h)=>{const k=document.createElement('canvas');k.width=w;k.height=h;return k;};
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),eo=v=>1-Math.pow(1-clamp(v),3),io=v=>{v=clamp(v);return v*v*(3-2*v);},lerp=(a,b,u)=>a+(b-a)*u;
const noise=(t,s)=>Math.sin(t*1.1+s)*.5+Math.sin(t*.63+s*2.1)*.35+Math.sin(t*2.3+s*3.7)*.15;
const hash=n=>{const x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x);};
const AN=n=>n+'px Anton',BR=(n,w=700)=>w+' '+n+'px BarlowC',IN=(n,w=600)=>w+' '+n+'px InterV',DE=n=>n+'px Dela',YU=n=>n+'px Yuji',NO=(n,w=700)=>w+' '+n+'px NotoJP';
function txt(c,s,x,y,f,col,al='left',maxw){c.font=f;c.fillStyle=col;c.textAlign=al;c.textBaseline='alphabetic';const w=c.measureText(s).width;if(maxw&&w>maxw){c.save();c.translate(x,y);c.scale(maxw/w,1);c.fillText(s,0,0);c.restore();return maxw;}c.fillText(s,x,y);return w;}
function wrap(c,s,f,w){c.font=f;const o=[];let l='';for(const k of s.split(' ')){const t=l?l+' '+k:k;if(c.measureText(t).width>w&&l){o.push(l);l=k;}else l=t;}o.push(l);return o;}
async function init(){
  for(const[n,f,w]of[['Anton','Anton-Regular.ttf','400'],['BarlowC','BarlowCondensed-Bold.ttf','700'],['BarlowC','BarlowCondensed-SemiBold.ttf','600'],['BarlowC','BarlowCondensed-Medium.ttf','500'],['InterV','Inter-Bold.otf','700'],['InterV','Inter-SemiBold.otf','600'],['Dela','Dela.ttf','400'],['Yuji','YujiBoku.ttf','400'],['NotoJP','NotoSansJP.ttf','100 900']]){const ff=new FontFace(n,`url(fonts/${f})`,{weight:w});await ff.load();document.fonts.add(ff);}
  await Promise.all([['crest','crest.png'],['iwgp','iwgp.png'],['iwgptag','iwgptag.png'],['lion','lion.svg']].map(([n,u])=>new Promise((r,j)=>{const m=new Image();m.onload=()=>{I[n]=m;r();};m.onerror=j;m.src='img/'+u;})));
  const L=mk(600,600);L.getContext('2d').drawImage(I.lion,0,0,600,596);I.lion=L;
  TL=await(await fetch('tl.json')).json();TL.cues.forEach((q,i)=>{q.end=i+1<TL.cues.length?TL.cues[i+1].t:TL.outro;});
  TL.flash=[];for(const q of TL.cues){const n={photo:26,wide:5,trophy:5,face:q.arg==='1'?12:4,cu:/CH|CS/.test(q.arg)?2:1}[q.shot]||0;for(let i=0;i<n;i++)TL.flash.push([q.t+.3+hash(q.t+i*3.1)*Math.max(.5,(q.shot==='photo'?q.end-q.t:Math.min(5,q.end-q.t))-.6),hash(q.t*2+i)]);}
  buildRoom();buildHosts();buildArena();}
// ---------- the press room. World units: table seats at SX, chin line at y=0
const ORDER=['SN','BB','FU','CS','CH','MU','HA','ST'],SX={SN:-1310,BB:-930,FU:-575,CS:-235,CH:235,MU:575,HA:915,ST:1265},SC=.92;
const RW=3700,RH=1700,RX=-1850,RY=-900;let room,roomB,table,tableP;const TS=1.6;
function byobu(d,x,y,w,h,n){const pw=w/n;for(let i=0;i<n;i++){const g=d.createLinearGradient(x+i*pw,0,x+(i+1)*pw,0);const a=i%2;g.addColorStop(0,a?'#b98a2c':'#e9c766');g.addColorStop(1,a?'#e2bd58':'#c0912f');d.fillStyle=g;d.fillRect(x+i*pw,y,pw,h);
   d.fillStyle='rgba(255,240,180,.16)';for(let k=0;k<9;k++)for(let j=0;j<3;j++)d.fillRect(x+i*pw+j*pw/3+2,y+k*h/9+2,pw/3-4,h/9-4);
   d.strokeStyle='#5b1210';d.lineWidth=12;d.strokeRect(x+i*pw+6,y+6,pw-12,h-12);}}
function buildRoom(){
  room=mk(RW,RH);const d=room.getContext('2d');let g=d.createLinearGradient(0,0,0,RH);g.addColorStop(0,'#3b1b18');g.addColorStop(.7,'#6a3a2c');g.addColorStop(1,'#3a1c16');d.fillStyle=g;d.fillRect(0,0,RW,RH);
  d.fillStyle='#2b120f';d.fillRect(0,0,RW,70);d.fillStyle='#c79a3c';d.fillRect(0,70,RW,8);
  byobu(d,40,200,900,1200,4);byobu(d,RW-940,200,900,1200,4);
  // backdrop
  d.fillStyle='rgba(0,0,0,.45)';d.fillRect(800,150,2130,1300);d.fillStyle='#0c0c10';d.fillRect(785,130,2130,1300);
  for(let r=0;r<7;r++)for(let q=0;q<11;q++){const x=890+q*192+(r%2)*0,y=490+r*170;if((r+q)%2)d.drawImage(I.lion,x-62,y-62,124,124);else{txt(d,'G1',x,y+6,AN(64),GOLD,'center');txt(d,'CLIMAX',x,y+44,AN(34),'#fff','center');}}
  d.fillStyle=RED;d.fillRect(785,130,2130,268);d.fillStyle=GOLD;d.fillRect(785,398,2130,9);d.fillRect(785,130,2130,9);
  d.drawImage(I.lion,830,158,214,214);d.drawImage(I.lion,2656,158,214,214);
  txt(d,'G1 CLIMAX 1991',1850,276,AN(132),'#fff','center');txt(d,'総括記者会見',1850,368,DE(78),GOLD,'center');
  roomB=mk(RW/4,RH/4);const b=roomB.getContext('2d');b.filter='blur(2.4px)';b.drawImage(room,0,0,RW/4,RH/4);
  // table with name plates, drawn over the men
  table=mk(RW*TS,640*TS);const e=table.getContext('2d');e.scale(TS,TS);e.translate(-RX,0);
  e.fillStyle='rgba(0,0,0,.28)';e.fillRect(-1580,-6,3160,16);e.fillStyle='#fffdf7';e.fillRect(-1580,8,3160,46);e.fillStyle='#d9d3c4';e.fillRect(-1580,50,3160,6);
  g=e.createLinearGradient(0,56,0,640);g.addColorStop(0,'#c5140c');g.addColorStop(1,'#6d0b08');e.fillStyle=g;e.fillRect(-1580,56,3160,584);
  for(let x=-1580;x<1580;x+=58){e.fillStyle='rgba(0,0,0,.16)';e.fillRect(x,56,20,584);e.fillStyle='rgba(255,255,255,.06)';e.fillRect(x+30,56,12,584);}
  e.fillStyle=GOLD;e.fillRect(-1580,56,3160,7);
  for(const w of ORDER){const x=SX[w];e.fillStyle='rgba(0,0,0,.35)';e.fillRect(x-138,26,284,116);e.fillStyle='#fffefa';e.fillRect(x-142,18,284,116);e.strokeStyle='#16161a';e.lineWidth=4;e.strokeRect(x-142,18,284,116);txt(e,NM[w][1],x,80,NO(50,900),'#121216','center',262);txt(e,NM[w][0],x,120,BR(31),'#a3110b','center',262);}
  tableP=mk(RW,80);{const f=tableP.getContext('2d');f.drawImage(table,0,150*TS-0,RW*TS,20,0,0,1,1);f.fillStyle='#fffdf7';f.fillRect(-1580-RX,8,3160,46);f.fillStyle='#d9d3c4';f.fillRect(-1580-RX,50,3160,6);f.fillStyle=GOLD;f.fillRect(-1580-RX,56,3160,7);f.fillStyle='#c5140c';f.fillRect(-1580-RX,63,3160,17);}
  belt(e,0,232,1);
}
function belt(d,x,y,s){d.save();d.translate(x,y);d.scale(s,s);d.shadowColor='rgba(0,0,0,.5)';d.shadowBlur=14;d.shadowOffsetY=8;fill(d,sym([[0,-34],[-120,-36,-260,-20],[-300,0,-260,22],[-120,40,0,36]]),'#15151a');d.shadowColor='transparent';
  const g=d.createLinearGradient(0,-80,0,80);g.addColorStop(0,'#fff0a8');g.addColorStop(.45,'#e2b33a');g.addColorStop(1,'#8f6414');both(k=>{for(const q of[142,206]){d.beginPath();d.roundRect(k*q-26,-27,52,54,10);d.fillStyle=g;d.fill();d.lineWidth=3;d.strokeStyle='#6d4a0c';d.stroke();ell(d,k*q,0,14,14,'#c4161c');ell(d,k*q,0,7,7,'#fff0a8');}});
  fill(d,sym([[0,-96],[-26,-74,-60,-76],[-112,-60,-108,0],[-108,60,-56,74],[-26,76,0,92]]),g);poly(d,sym([[0,-96],[-26,-74,-60,-76],[-112,-60,-108,0],[-108,60,-56,74],[-26,76,0,92]]));d.lineWidth=4;d.strokeStyle='#6d4a0c';d.stroke();ell(d,0,0,82,58,'#7d5510');ell(d,0,0,76,52,'#f0c955');d.drawImage(I.lion,-19,-90,38,38);txt(d,'IWGP',0,22,AN(62),'#8f120c','center');txt(d,'HEAVYWEIGHT CHAMPION',0,42,BR(15),'#3a2606','center');txt(d,'★ ★ ★',0,-30,NO(16),'#8f120c','center');d.restore();}
function trophy(d,x,y,s){d.save();d.translate(x,y);d.scale(s,s);const g=d.createLinearGradient(-90,0,90,0);g.addColorStop(0,'#8a5d12');g.addColorStop(.3,'#ffe68a');g.addColorStop(.5,'#fff7cf');g.addColorStop(.7,'#dba62c');g.addColorStop(1,'#7d5210');
  fill(d,[[-74,0],[-74,-44],[74,-44],[74,0]],'#23130c');fill(d,[[-62,-44],[-62,-62],[62,-62],[62,-44]],'#3b2114');d.fillStyle=GOLD;d.fillRect(-46,-34,92,22);txt(d,'G1 CLIMAX',0,-16,BR(21),'#5a0d08','center');
  fill(d,sym([[0,-62],[-44,-62],[-40,-84,-12,-92],[-12,-128],[-92,-160,-88,-300],[0,-300]]),g);ell(d,0,-300,88,17,'#fff3b8');ell(d,0,-300,78,12,'#a87a1c');
  both(k=>{d.beginPath();d.ellipse(k*96,-232,34,46,0,k>0?-1.9:Math.PI-1.3,k>0?1.7:Math.PI+2.0);d.lineWidth=12;d.strokeStyle='#e0b03a';d.stroke();});
  d.drawImage(I.lion,-46,-262,92,92);fill(d,sym([[0,-372],[-16,-344],[-46,-346],[-26,-322],[-34,-300],[0,-304]]),g);d.restore();}
function mic(d,x,y,s,col){d.save();d.translate(x,y);d.scale(s,s);line(d,[[0,0],[-6,-52]],8,'#22242c');line(d,[[0,0],[-6,-52]],2,'#6b7080');d.translate(-7,-66);d.rotate(-.12);d.fillStyle=col;d.beginPath();d.roundRect(-15,-24,30,46,13);d.fill();d.fillStyle='rgba(255,255,255,.35)';d.fillRect(-15,8,30,5);d.restore();}
const E_=(h,f)=>{const a=TL.env[h];return a?(a[Math.max(0,Math.min(a.length-1,f))]||0)/99:0;};
function talker(t){for(const l of TL.lines)if(t>l.a-.35&&t<l.b+.2)return l.s;return null;}
const wx={...SX,K:-2600,E:-2600,P:0,Q:0};
function state(h,t){const f=Math.round(t*30),s=(h.charCodeAt(0)*7+h.charCodeAt(h.length-1)*3)%17,cur=talker(t),on=cur===h;let sp=0;for(const l of TL.lines)if(l.s===h&&t>l.a-.25&&t<l.b+.25)sp=Math.min(clamp((t-l.a+.25)/.18),clamp((l.b+.25-t)/.25));
  const o=clamp((E_(h,f)*.6+E_(h,f-1)*.25+E_(h,f+1)*.15)*1.2),slow=(E_(h,f-6)+E_(h,f-3)+E_(h,f)+E_(h,f+3)+E_(h,f+6))/5;
  const n=Math.floor((t+s)/3.4),bt=n*3.4+hash(n+s)*2.2-s,bl=clamp(1-Math.abs(t-bt-.09)/.09);
  let gx=noise(t*.35,s)*.35;if(!on&&cur&&h in SX){gx=clamp((wx[cur]-SX[h])/500,-.95,.95);}if((h==='K'||h==='E')&&cur&&cur!==h)gx=cur==='K'||cur==='E'?(h==='K'?.85:-.85):(h==='K'?.3:.5);
  const calm=h==='CS'||h==='CH'?.6:1;
  return{o:o<.08?0:o,r:clamp(.5+.5*Math.sin(t*9.7+s)),bl,gx,gy:0,brow:clamp(sp*(.15+slow*.8)*calm+noise(t*.8,s)*.12,-.2,1),dx:noise(t*.8,s)*4+gx*4,dy:(noise(t*1.1,s+4)*2.5-slow*6*sp)*calm,rot:noise(t*.6,s+9)*.018+(on?0:gx*.02),br:Math.sin(t*1.5+s)*1.6};}
function view(t,X,Y,Z,o={}){ // camera centred on world X,Y; Z = pixels per unit
  c.save();c.translate(960,540);c.scale(Z,Z);c.translate(-X,-Y);const cu=Z>1.25;
  c.drawImage(cu?roomB:room,RX+X*.12,RY,RW,RH);
  for(const w of ORDER){if(Math.abs(SX[w]-X)*Z>1300)continue;const up=o.rise&&o.rise.includes(w)?o.riseU*150:0,bow=o.bow||0;const s=state(w,t);if(o.gaze&&o.gaze[w]!==undefined)s.gx=o.gaze[w];if(bow){s.dy+=bow*34;s.bl=Math.max(s.bl,bow);s.brow=0;}
    person(c,w,SX[w],-up,SC,s);}
  trophy(c,0,228,.98);if(cu&&!o.plates){c.fillStyle='#a8110a';c.fillRect(-1580,280,3160,400);c.drawImage(tableP,RX,212,RW,80);}else c.drawImage(table,RX,212,RW,640);
  for(const w of ORDER){const x=SX[w];if(Math.abs(x-X)*Z>1300)continue;mic(c,x-112,234,1,'#d8161c');mic(c,x-78,238,.92,'#2456a8');if(w==='CH'||w==='CS')mic(c,x+118,238,.96,'#f0c020');c.fillStyle='rgba(205,232,245,.75)';c.fillRect(x+80-(w==='CH'||w==='CS'?18:0),196,24,42);c.fillStyle='rgba(255,255,255,.8)';c.fillRect(x+80-(w==='CH'||w==='CS'?18:0),196,24,4);}
  
  c.restore();}
function flashes(t,press){let a=0;for(const[f,h]of TL.flash)if(t>=f&&t<f+.16){const u=1-(t-f)/.16;a=Math.max(a,u*.34);if(press){const x=100+h*1720,y=960+hash(h*9)*60,g=c.createRadialGradient(x,y,0,x,y,260);g.addColorStop(0,`rgba(255,255,255,${u})`);g.addColorStop(.2,`rgba(235,245,255,${u*.6})`);g.addColorStop(1,'rgba(235,245,255,0)');c.fillStyle=g;c.fillRect(x-260,y-260,520,520);}}
  if(a){c.fillStyle=`rgba(255,255,255,${a})`;c.fillRect(0,0,1920,1080);}}
function crowd(t){ // backs of the press corps
  for(let i=0;i<13;i++){const x=20+i*158+hash(i)*50,y=1010+hash(i*3)*34+noise(t*.6,i)*4,s=.9+hash(i*5)*.3;c.fillStyle='#0b0709';ell(c,x,y,44*s,54*s,'#0b0709');fill(c,[[x-100*s,1100],[x-92*s,y+58*s,x-30*s,y+46*s],[x+30*s,y+46*s],[x+92*s,y+58*s,x+100*s,1100]],'#0b0709');
    if(i%3===1){c.fillStyle='#15151b';c.fillRect(x-8,y-96*s,96*s,60*s);ell(c,x+40*s,y-66*s,22*s,22*s,'#2b2d38');c.fillRect(x+14*s,y-112*s,40*s,18*s);c.fillRect(x+60*s,y-60*s,14*s,90*s);}}}
// ---------- hosts
let hostBG;function buildHosts(){hostBG=mk(1920,1080);const d=hostBG.getContext('2d');let g=d.createLinearGradient(0,0,0,1080);g.addColorStop(0,'#8f120c');g.addColorStop(1,'#3c0705');d.fillStyle=g;d.fillRect(0,0,1920,1080);
  byobu(d,-120,60,560,900,3);byobu(d,1480,60,560,900,3);d.fillStyle='#0c0c10';d.fillRect(440,40,1040,900);d.fillStyle=GOLD;d.fillRect(440,40,1040,8);d.fillStyle=RED;d.fillRect(440,48,1040,14);
  d.globalAlpha=.95;d.drawImage(I.lion,735,90,450,450);d.globalAlpha=1;}
function hosts(t,z,fx){c.save();c.translate(960,540);c.scale(z,z);c.translate(-fx,-540);c.drawImage(hostBG,-60,-34,2040,1148);
  person(c,'K',600,500,1.42,state('K',t));person(c,'E',1320,512,1.36,state('E',t));
  c.fillStyle='rgba(0,0,0,.3)';c.fillRect(-60,808,2040,16);c.fillStyle='#fffdf7';c.fillRect(-60,820,2040,38);c.fillStyle='#d9d3c4';c.fillRect(-60,854,2040,6);const g=c.createLinearGradient(0,860,0,1110);g.addColorStop(0,'#c5140c');g.addColorStop(1,'#6d0b08');c.fillStyle=g;c.fillRect(-60,860,2040,280);
  for(const x of[340,1580])mic(c,x,836,1.7,'#d8161c');fill(c,[[840,836],[862,800],[1060,800],[1080,836]],'#f4efe2');c.fillStyle='#b9b2a0';c.fillRect(876,808,170,4);c.fillRect(872,818,180,4);c.restore();}
// ---------- the floor
function press(t,n){c.fillStyle='#4a2a20';c.fillRect(0,0,1920,1080);let g=c.createLinearGradient(0,0,0,700);g.addColorStop(0,'#2b1410');g.addColorStop(1,'#7a4a38');c.fillStyle=g;c.fillRect(0,0,1920,700);for(let i=0;i<7;i++){c.fillStyle='rgba(255,225,160,.10)';c.fillRect(90+i*270,80,150,520);c.fillStyle='rgba(0,0,0,.2)';c.fillRect(90+i*270,600,150,8);}
  const cam=(x,y,s)=>{line(c,[[x,y],[x-50*s,y+320*s]],9*s,'#17171c');line(c,[[x,y],[x+50*s,y+320*s]],9*s,'#17171c');c.fillStyle='#1d1e25';c.fillRect(x-80*s,y-70*s,170*s,84*s);c.fillRect(x-126*s,y-54*s,50*s,50*s);ell(c,x-126*s,y-29*s,15*s,26*s,'#5b6f96');ell(c,x+70*s,y-56*s,5,5,Math.sin(t*5)>0?'#ff3b30':'#701510');};cam(330,360,1);cam(1640,340,1.05);
  const who=n==='2'?'Q':'P',cols=['#3c4658','#5b4a3c','#2f3a35','#4a3344','#54524a'];
  const row=(y,s,k0,skip)=>{for(let i=0;i<9;i++){const x=60+i*225+hash(i+k0)*40;if(skip&&Math.abs(x-960)<190)continue;const yy=y+noise(t*.5,i+k0)*3;fill(c,[[x-120*s,yy+300*s],[x-116*s,yy+70*s,x-40*s,yy+56*s],[x+40*s,yy+56*s],[x+116*s,yy+70*s,x+120*s,yy+300*s]],cols[(i+k0)%5]);ell(c,x,yy-6*s,46*s,58*s,['#dba97f','#cf9a70','#e6bb93'][(i*2+k0)%3]);ell(c,x,yy-40*s,49*s,36*s,'#17120f');ell(c,x-16*s,yy-2*s,4*s,5*s,'#17120f');ell(c,x+16*s,yy-2*s,4*s,5*s,'#17120f');c.fillStyle='#8c4a38';c.fillRect(x-10*s,yy+24*s,20*s,3*s);c.fillStyle='#fbf8ee';c.fillRect(x-34*s,yy+150*s,68*s,50*s);}};
  row(520,.8,3,0);person(c,who,960,470,1.35,{...state(who,t),gx:-.15});
  c.save();c.translate(850,560);line(c,[[0,0],[-60,220]],16,'#17171c');ell(c,2,-8,24,28,'#2b2d36');line(c,[[-22,4],[24,4]],5,'#9aa0ae');c.restore();row(850,1.15,11,0);}
// ---------- paper theatre arena
let arena;function buildArena(){arena=mk(1920,1080);const d=arena.getContext('2d');let g=d.createLinearGradient(0,0,0,1080);g.addColorStop(0,'#15080a');g.addColorStop(.55,'#4a100d');g.addColorStop(1,'#1a0605');d.fillStyle=g;d.fillRect(0,0,1920,1080);
  for(let r=0;r<17;r++)for(let i=0;i<70;i++){const s=.6+r*.07,x=i*29+(r%2)*14+hash(r*71+i)*8,y=250+r*25+hash(i*7+r)*6;d.fillStyle=`rgba(${120+r*5|0},${64+r*3|0},${50+r*2|0},${.35+r*.03})`;d.beginPath();d.arc(x,y,8*s,0,7);d.fill();d.fillRect(x-10*s,y+6*s,20*s,14*s);}
  d.save();d.globalCompositeOperation='screen';for(const[x,a]of[[200,.35],[640,.12],[1280,-.12],[1720,-.35]]){d.save();d.translate(x,-40);d.rotate(a*-1);g=d.createLinearGradient(0,0,0,900);g.addColorStop(0,'rgba(255,225,160,.38)');g.addColorStop(1,'rgba(255,225,160,0)');d.fillStyle=g;d.beginPath();d.moveTo(-20,0);d.lineTo(20,0);d.lineTo(190,900);d.lineTo(-190,900);d.fill();d.restore();}d.restore();}
function ring(t){c.drawImage(arena,0,0);c.fillStyle='#d9e2ec';fill(c,[[0,700],[1920,700],[1920,900],[0,900]],'#cfd9e4');c.fillStyle='rgba(224,21,11,.9)';ell(c,960,800,420,60,'rgba(224,21,11,.16)');}
function ropes(){for(const[y,k]of[[560,'#f6f4ee'],[640,RED],[720,'#f6f4ee']]){c.fillStyle='rgba(0,0,0,.35)';c.fillRect(0,y+7,1920,6);c.fillStyle=k;c.fillRect(0,y,1920,11);}for(const x of[58,1862]){c.fillStyle='#24262e';c.fillRect(x-13,480,26,330);for(const y of[545,625,705]){c.fillStyle=RED;c.fillRect(x-26,y,52,42);}}}
function paper(who,x,y,s,rot=0,mood,flip,al=1){c.save();c.globalAlpha*=al;c.translate(x,y);c.rotate(rot);c.scale(s,s);c.drawImage(cut(who,mood),-380,-430);c.restore();}
// A,B paper men; u = seconds since the finish began (negative = still fighting)
function fight(A,B,kind,u,t){let ax=600,bx=1320,y=520,sh=0;
  if(u<0){const k=Math.min(1,(t%100));const p=Math.sin(t*2.1),q=Math.sin(t*3.3+1);ax+=Math.max(0,p)*150;bx-=Math.max(0,-p)*150;const hit=Math.pow(Math.max(0,Math.abs(p)-.93)/.07,2);if(p>0)bx+=hit*40;else ax-=hit*40;
    paper(A,ax,y+Math.abs(Math.sin(t*4.2))*-14,.98,.05*q,'r');paper(B,bx,y+Math.abs(Math.sin(t*4.2+1.2))*-14,.98,-.05*q,'l');return 0;}
  const v=eo(u/.55),d=clamp((u-.35)/.35);
  const D=(r,k)=>paper(B,lerp(1250,1190,k),lerp(520,715,k),lerp(.98,.86,k),r*k,'x'),win=(x,y,k)=>paper(A,lerp(x,650,k),lerp(y,525,k)+(k>=1?Math.sin(t*2.2)*5:0),lerp(.98,1.04,k),0,'r'),back=eo((u-1.0)/.6);
  if(kind==='moon'){const w=clamp(u/.8),X=lerp(480,1120,w),Y=lerp(420,600,w)-Math.sin(w*Math.PI)*330;D(1.4,eo(u/.3));if(u<1)paper(A,X,Y,.98,w<1?-w*Math.PI*2:0,'r');else win(1120,600,back);sh=u>.78?Math.exp(-(u-.78)*7):0;}
  else if(kind==='lar'){const w=io(u/.3);D(1.45,eo((u-.2)/.35));if(u<1)paper(A,u<.3?lerp(380,1080,w):1080,500,1.0,u<.3?.2:.2*(1-eo((u-.3)/.5)),'r');else win(1080,500,back);sh=u>.2?Math.exp(-(u-.2)*7):0;}
  else if(kind==='stf'){const w=eo(u/.6);D(1.4,w);const hold=u<1.5;if(hold)paper(A,lerp(600,900,w),lerp(520,610,w)+Math.sin(u*14)*6*w,.98,.42*w,'r');else win(900,610,eo((u-1.5)/.6));if(hold)sh=.12*w;}
  else if(kind==='ddt'){const k=clamp((u-.2)/.3);D(1.4+Math.PI*2*0,k);const z=Math.sin(clamp(u/.8)*Math.PI);if(u<1)paper(A,lerp(600,860,eo(u/.4)),520+z*70,1,.4*z,'r');else win(860,520,back);sh=u>.48?Math.exp(-(u-.48)*7):0;}
  else if(kind==='plex'){const w=io(u/.8);paper(B,lerp(1250,430,w),lerp(500,715,w)-Math.sin(w*Math.PI)*330,lerp(.98,.86,w),-w*(Math.PI*2+1.4),'x');paper(A,lerp(900,880,w),520,1.02,-.4*Math.sin(w*Math.PI),'r');sh=u>.75?Math.exp(-(u-.75)*7):0;}
  else if(kind==='count'){const w=eo(u/.8);paper(A,lerp(600,420,w),lerp(520,640,w),.98,-.5*w,'x');paper(B,lerp(1320,1500,w),lerp(520,640,w),.98,.5*w,'x');}
  else if(kind==='draw'){const w=eo(u/.8);paper(A,lerp(600,560,w),lerp(520,610,w),.98,-.16*w,'x');paper(B,lerp(1320,1360,w),lerp(520,610,w),.98,.16*w,'x');}
  return sh;}
const mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function shake(sh,t,f){c.save();if(sh>.01)c.translate(Math.sin(t*90)*sh*22,Math.cos(t*77)*sh*18);f();c.restore();}
function match(q,t){const M=MATCH[q.arg],[A,B,kind,fin,jfin,sec,bl]=M,T=t-q.t,at=q.at||q.end-3,u=t-at;ring(t);const e=eo(T/.5);
  c.save();c.beginPath();c.rect(0,0,1920,900);c.clip();c.globalAlpha=1;let sh=0;shake(0,t,()=>{ropes();});c.save();c.translate((1-e)*0,(1-e)*500);sh=fight(A,B,kind,u,t);c.restore();c.restore();
  if(sh>.3){c.fillStyle=`rgba(255,255,255,${(sh-.3)*.4})`;c.fillRect(0,0,1920,900);}
  // header
  c.fillStyle='#0c0c10';c.fillRect(0,0,1920,96);c.fillStyle=RED;c.fillRect(0,96,1920,7);const nn=q.arg[0];txt(c,bl==='F'?'優勝決定戦':(bl+'ブロック公式戦'),40,66,DE(44),GOLD);txt(c,bl==='F'?'THE FINAL':bl+' BLOCK',960,70,AN(56),'#fff','center');txt(c,NIGHT[nn][4]+(nn==='1'?', Nagoya':', Kokugikan'),1880,66,BR(44,600),'#fff','right');
  // clock
  const cl=u<0?Math.min(sec-1,sec*clamp(T/(at-q.t))):sec;c.fillStyle='rgba(12,12,16,.92)';c.fillRect(830,126,260,104);c.strokeStyle=GOLD;c.lineWidth=5;c.strokeRect(830,126,260,104);txt(c,mmss(cl),960,208,AN(78),u>=0?GOLD:'#fff','center');
  // name bars
  const dr=kind==='draw'||kind==='count',N=(w,x,al,win)=>{c.save();c.translate((1-e)*(al==='left'?-900:900),0);const on=u>.6&&win,off=u>.6&&!win&&!dr;c.fillStyle=on?RED:off?'#3a3a42':'#0c0c10';c.fillRect(al==='left'?0:1160,770,760,118);c.fillStyle=GOLD;c.fillRect(al==='left'?0:1160,770,760,6);txt(c,NM[w][0],x,846,AN(70),off?'#a9a9b2':'#fff',al,500);txt(c,NM[w][1],al==='left'?730:1190,842,NO(40,800),on?GOLD:off?'#8a8a94':GOLD,al==='left'?'right':'left',196);c.restore();};N(A,30,'left',!dr);N(B,1890,'right',false);
  if(u>.9){const v=eo((u-.9)/.3),s=1+(1-v)*1.2;c.save();c.globalAlpha=v;c.translate(dr?960:1420,dr?350:360);c.rotate(-.045);c.font=AN(118);const w=Math.max(560,c.measureText(fin).width+90);{const m=Math.min(1,(dr?700:860)/w);c.scale(s*m,s*m);}c.fillStyle='#fffdf6';c.fillRect(-w/2-10,-108,w+20,216);c.fillStyle=dr?'#1f2a52':RED;c.fillRect(-w/2,-98,w,196);txt(c,fin,0,30,AN(118),'#fff','center');txt(c,jfin+'　'+(dr?'1 POINT EACH':bl==='F'?'優勝':'+2'),0,82,NO(38,800),GOLD,'center');c.restore();}}
function road(q,t){const n=+q.arg,R=ROAD[n-1],T=t-q.t,at=q.at||(q.t+Math.min(2.2,(q.end-q.t)*.35));ring(t);ropes();const u=t-at,e=eo(T/.45);
  c.save();c.translate(240,(1-e)*500);let sh=0;
  if(n===4){// inoki pinned, chono joins, lights out
    sh=fight('MU','IN','moon',t-(q.t+2.6),t);const j=t-(q.t+(q.end-q.t)*.62);if(j>0)paper('CH',lerp(2000,240,eo(j/.5)),540,.95,0,'r');}
  else if(n===5){sh=fight('ST','CH','lar',t-(q.t+1.4),t);paper('MU',lerp(1500,2300,eo((T-1.7)/.6)),560,.95,.6*eo((T-1.7)/.6),'x');}
  else sh=fight(R[3],R[4],R[5],n===2||n===1||n===6||n===3?u:u,t);
  c.restore();if(sh>.3){c.fillStyle=`rgba(255,255,255,${(sh-.3)*.4})`;c.fillRect(0,0,1920,900);}
  if(n===4&&q.at&&t>q.at){c.fillStyle=`rgba(0,0,0,${clamp((t-q.at)/.12)*.97})`;c.fillRect(0,0,1920,1080);}
  if(n===5&&T<.5){c.fillStyle=`rgba(0,0,0,${1-T/.5})`;c.fillRect(0,0,1920,1080);}
  // date tab
  c.save();c.translate((1-e)*-700,0);c.fillStyle=RED;c.fillRect(0,30,250,150);c.fillStyle='#0c0c10';c.fillRect(250,30,420,150);c.fillStyle=GOLD;c.fillRect(0,180,670,7);txt(c,R[0],125,150,AN(116),'#fff','center');txt(c,R[2],272,84,DE(42),GOLD,'left',380);txt(c,R[1],272,160,AN(66),'#fff','left',380);c.restore();
  if(n===1&&t>q.t+(q.end-q.t)*.36&&t<q.end){const v=eo((t-q.t-(q.end-q.t)*.36)/.4);c.globalAlpha=v;c.drawImage(I.crest,1440,10,420,345);c.globalAlpha=1;}
  c.fillStyle='rgba(12,12,16,.94)';c.fillRect(0,770,1920,118);c.fillStyle=GOLD;c.fillRect(0,770,1920,6);for(let i=0;i<6;i++){c.fillStyle=i<n?RED:'#44444e';c.fillRect(40+i*62,806,50,50);txt(c,String(i+1),65+i*62,845,AN(36),'#fff','center');}txt(c,R[6],440,848,BR(56),'#fff','left',1440);}
function night(q,t){const N=NIGHT[q.arg],T=t-q.t,e=eo(T/.6);c.fillStyle=PAPER;c.fillRect(0,0,1920,1080);c.save();c.translate(1360,470);const R=360*(.7+.3*e);ell(c,0,0,R,R,RED);c.globalAlpha=.12;for(let i=0;i<24;i++){c.save();c.rotate(i*Math.PI/12+T*.05);fill(c,[[0,0],[1700,-60],[1700,60]],RED);c.restore();}c.globalAlpha=1;c.drawImage(I.lion,-235,-235,470,470);c.restore();
  c.save();c.translate((1-e)*-900,0);txt(c,N[0],90,330,YU(q.arg==='4'?190:270),INK);txt(c,N[1],96,500,AN(150),RED);txt(c,N[4],100,592,BR(70),INK);txt(c,N[3],100,664,BR(56,600),'#4b4640');txt(c,N[2],100,732,NO(46,700),'#4b4640');c.restore();
  const v=eo((T-1)/.5);c.globalAlpha=v;c.fillStyle=INK;c.fillRect(100,770,560,92);txt(c,'観衆 '+N[5]+'人',380,836,DE(52),GOLD,'center');c.globalAlpha=1;}
const portrait=(w,x,y,s,al=1,mood)=>{c.save();c.globalAlpha*=al;c.fillStyle='#fffdf6';c.fillRect(x-6,y-6,s+12,s+12);const g=c.createLinearGradient(0,y,0,y+s);g.addColorStop(0,'#b3140d');g.addColorStop(1,'#4a0806');c.fillStyle=g;c.fillRect(x,y,s,s);c.beginPath();c.rect(x,y,s,s);c.clip();person(c,w,x+s/2,y+s*.72,s/330,{...STILL,...mood},1);c.restore();};
function field(q,t){const T=t-q.t,st=+q.arg;c.fillStyle='#0c0c10';c.fillRect(0,0,1920,1080);c.fillStyle='#1b0806';for(let i=0;i<14;i++)fill(c,[[i*180-100,0],[i*180,0],[i*180-240,1080],[i*180-340,1080]],i%2?'#170a0a':'#1f0d0b');
  c.fillStyle=RED;c.fillRect(0,0,1920,104);txt(c,'THE FIELD',40,82,AN(74),'#fff');txt(c,'出場選手',360,78,DE(56),GOLD);txt(c,'Win 2 points,  draw 1 point,  30-minute limit',1880,74,BR(46,600),'#fff','right');
  ['A','B'].forEach((b,r)=>{const y=136+r*376;c.fillStyle=GOLD;c.fillRect(40,y,170,340);txt(c,b,125,y+220,AN(210),INK,'center');txt(c,'ブロック',125,y+290,NO(36,900),INK,'center');
    const L=b==='A'?['CH','ST','BB','CS']:['MU','SN','FU','VA'];L.forEach((w,i)=>{const x=250+i*415,e=st?1:eo((T-3-(r?7:0)*.8-i*.7)/.4);if(e<=0)return;const swap=w==='VA'&&st;const v=swap?eo((t-(q.at||q.end))/.45):0;c.save();c.translate(0,(1-e)*60);
      if(!(swap&&v>=1)){c.save();if(swap){c.globalAlpha=1-v;}portrait(w,x+55,y+6,250,e);c.fillStyle=INK;c.fillRect(x,y+262,370,78);txt(c,NM[w][0],x+185,y+302,AN(38),'#fff','center',350);txt(c,NM[w][1],x+185,y+332,NO(24,700),GOLD,'center');
        if(swap){const o=eo((T-1.8)/.35);if(o>0){c.save();c.globalAlpha*=o;c.translate(x+180,y+130);c.rotate(-.2);c.fillStyle=RED;c.fillRect(-160,-48,320,96);c.strokeStyle='#fff';c.lineWidth=5;c.strokeRect(-154,-42,308,84);txt(c,'欠場 OUT',0,24,DE(56),'#fff','center');c.restore();}}c.restore();}
      if(swap&&v>0){c.save();c.translate(0,(1-v)*-260);c.globalAlpha=v;portrait('HA',x+55,y+6,250);c.fillStyle=RED;c.fillRect(x,y+262,370,78);txt(c,NM.HA[0],x+185,y+302,AN(38),'#fff','center',350);txt(c,NM.HA[1],x+185,y+332,NO(24,700),GOLD,'center');c.restore();}
      if(w==='CS'){c.fillStyle='rgba(12,12,16,.85)';c.fillRect(x+55,y+212,250,44);txt(c,'NON-TITLE',x+180,y+246,BR(36),GOLD,'center');}c.restore();});});}
function result(b,x,y,n){for(const k in MATCH){const M=MATCH[k];if(M[6]!==b||+k[0]>n)continue;const dr=M[2]==='draw'||M[2]==='count';if(M[0]===x&&M[1]===y)return[dr?'△':'○',+k[0]];if(M[1]===x&&M[0]===y)return[dr?'△':'●',+k[0]];}return null;}
function board(q,t){const n=+q.arg,T=t-q.t;c.fillStyle='#10201a';c.fillRect(0,0,1920,1080);const g=c.createLinearGradient(0,0,1920,0);g.addColorStop(0,'#123126');g.addColorStop(.5,'#1b4636');g.addColorStop(1,'#123126');c.fillStyle=g;c.fillRect(0,0,1920,1080);c.strokeStyle='#8a5a2a';c.lineWidth=22;c.strokeRect(11,11,1898,878);
  txt(c,'星取表',50,104,YU(84),'#fff8e4');txt(c,'STANDINGS AFTER NIGHT '+n,960,98,AN(64),'#fff8e4','center');txt(c,'○ win   ● loss   △ draw',1860,92,NO(34,600),'#cfe3d6','right');
  ['A','B'].forEach((b,s)=>{const X=46+s*926,Y=130,W=902,H=740,cw=112,nw=300,rh=146;const F=BLOCK[b].slice();const pts=(w,m)=>F.reduce((a,o)=>{const r=o!==w&&result(b,w,o,m);return a+(r?({'○':2,'△':1,'●':0})[r[0]]:0);},0);
    c.fillStyle='rgba(0,0,0,.28)';c.fillRect(X,Y,W,H);c.fillStyle=b==='A'?RED:'#1e57b0';c.fillRect(X,Y,nw,H-rh*4);txt(c,b+' BLOCK',X+nw/2,Y+100,AN(74),'#fff','center');
    F.forEach((o,i)=>{const x=X+nw+i*cw;txt(c,NM[o][1].split('・').pop().slice(0,5),x+cw/2,Y+92,NO(o==='CS'||NM[o][1].length===4?30:27,800),'#fff8e4','center',cw-10);});txt(c,'POINTS',X+nw+4*cw+77,Y+92,AN(40),GOLD,'center');
    const lead=Math.max(...F.map(w=>pts(w,n)));
    F.forEach((w,r)=>{const y=Y+H-rh*4+r*rh;c.fillStyle=n===3&&r===0?'rgba(255,216,16,.20)':r%2?'rgba(255,255,255,.03)':'rgba(255,255,255,.08)';c.fillRect(X,y,W,rh);portrait(w,X+10,y+14,rh-28);txt(c,NM[w][0].split(' ').pop(),X+140,y+72,AN(40),'#fff','left',156);txt(c,NM[w][1],X+140,y+110,NO(25,600),'#cfe3d6','left',156);
      F.forEach((o,i)=>{const x=X+nw+i*cw+cw/2,yy=y+rh/2;if(o===w){line(c,[[x-46,yy-60],[x+46,yy+60]],3,'rgba(255,255,255,.3)');return;}const R=result(b,w,o,n);if(!R)return;const nw_=R[1]===n,e=nw_?eo((T-.5-r*.22-i*.1)/.3):1;if(e<=0)return;const z=1+(1-e)*1.5;c.save();c.globalAlpha=e;c.translate(x,yy);c.scale(z,z);const k=nw_?GOLD:'#fff8e4';c.strokeStyle=k;c.fillStyle=k;c.lineWidth=9;c.beginPath();if(R[0]==='△'){c.moveTo(0,-32);c.lineTo(34,28);c.lineTo(-34,28);c.closePath();c.stroke();}else{c.arc(0,0,30,0,7);R[0]==='○'?c.stroke():c.fill();}c.restore();});
      const p=T>1.9?pts(w,n):pts(w,n-1);const tg=n===3&&r===0&&T>3;txt(c,String(p),X+nw+4*cw+77,y+(tg?132:108),AN(tg?86:98),p===lead&&T>1.9?GOLD:'#fff8e4','center');
      if(n===3&&r===0&&T>3){c.save();c.translate(X+nw+4*cw+77,y+24);c.fillStyle=RED;c.fillRect(-64,-17,128,36);txt(c,'FINAL',0,12,BR(32),'#fff','center');c.restore();}});});}
function under(q,t){const T=t-q.t;ring(t);ropes();c.fillStyle='rgba(12,6,6,.6)';c.fillRect(0,0,1920,1080);txt(c,'ALSO ON THE FINAL NIGHT',960,120,AN(84),'#fff','center');
  const L=TL.lines.find(l=>l.a>=q.t-.1),D=L?L.b-L.a:10;[[.13,['ST'],'STING & SASAKI','beat Rotunda & Saito','Scorpion Deathlock, 12:00'],[.42,['HA'],'HASHIMOTO & HIRATA','keep the IWGP Tag titles over the Samoans','DDT, 15:04'],[.72,['CS','FU'],'CHOSHU & FUJINAMI','beat Bigelow & Norton','Riki lariato, 14:05']].forEach((r,i)=>{const e=eo((T-D*r[0])/.4);if(e<=0)return;const x=60+i*610;c.save();c.translate(0,(1-e)*300);c.globalAlpha=e;c.fillStyle=PAPER;c.fillRect(x,180,580,680);c.fillStyle=RED;c.fillRect(x,180,580,14);c.save();c.beginPath();c.rect(x,194,580,390);c.clip();const g=c.createLinearGradient(0,194,0,584);g.addColorStop(0,'#c21a12');g.addColorStop(1,'#5b0b08');c.fillStyle=g;c.fillRect(x,194,580,390);r[1].forEach((w,j)=>paper(w,x+290+(r[1].length>1?(j?125:-125):0),485,r[1].length>1?.62:.76));c.restore();
    if(i===1)c.drawImage(I.iwgptag,x+100,490,380,129);txt(c,r[2],x+290,686,AN(62),INK,'center',550);const W=wrap(c,r[3],BR(42,600),540);W.forEach((s,k)=>txt(c,s,x+290,738+k*42,BR(42,600),'#3d3833','center'));txt(c,r[4],x+290,838,BR(40),RED,'center');c.restore();});}
function three(q,t){const T=t-q.t;ring(t);ropes();const a=eo(T/.5),h=eo((T-1.2)/.6);paper('MU',lerp(300,470,a),580+Math.sin(t*1.6)*5,.95,-.04);paper('HA',lerp(2400,1450,h),580+Math.sin(t*1.5+1)*5,.96,.04);paper('CH',960,555+Math.sin(t*1.4+2)*5,1.02);
  trophy(c,960,880,.72);const cols=['#ff5b50','#ffe04a','#fff','#6fc0ff','#7be08d','#ff9ad0'];for(let i=0;i<46;i++){const x0=hash(i)*1920,v=170+hash(i*3)*160,y=((t*v+hash(i*7)*1400)%1400)-200;c.beginPath();for(let k=0;k<14;k++){const yy=y-k*22,xx=x0+Math.sin(k*.7+t*3+i)*18;k?c.lineTo(xx,yy):c.moveTo(xx,yy);}c.lineWidth=9;c.strokeStyle=cols[i%6];c.stroke();}
  c.fillStyle='rgba(12,12,16,.94)';c.fillRect(0,0,1920,104);txt(c,'闘魂三銃士',40,80,DE(62),GOLD);txt(c,'THE THREE MUSKETEERS',1880,80,AN(68),'#fff','right');}
function nums(q,t){const T=t-q.t;c.fillStyle=PAPER;c.fillRect(0,0,1920,1080);c.save();c.translate(960,430);c.globalAlpha=.10;for(let i=0;i<24;i++){c.save();c.rotate(i*Math.PI/12+T*.03);fill(c,[[0,0],[1700,-60],[1700,60]],RED);c.restore();}c.restore();c.fillStyle=RED;c.fillRect(0,0,1920,104);txt(c,'BY THE NUMBERS',40,82,AN(74),'#fff');txt(c,'数字で見るＧ１',1880,78,DE(54),GOLD,'right');
  const L=TL.lines.find(l=>l.a>=q.t-.1),D=L.b-L.a;const A=[[.10,4,'NIGHTS','大会'],[.16,13,'MATCHES','公式戦'],[.23,45500,'FANS','観衆'],[.34,0,'BELL TO BELL','試合時間']];
  A.forEach((a,i)=>{const e=eo((T-D*a[0])/.35),k=eo((T-D*a[0])/1);if(e<=0)return;const x=50+i*462;c.save();c.globalAlpha=e;c.fillStyle=INK;c.fillRect(x,140,434,300);c.fillStyle=GOLD;c.fillRect(x,140,434,8);txt(c,i===3?'4h 10m':Math.round(a[1]*k).toLocaleString('en-US'),x+217,316,AN(i===3?120:i===2?126:180),'#fff','center',410);txt(c,a[2],x+217,376,BR(48),GOLD,'center');txt(c,a[3],x+217,420,NO(30,700),'#d7d2c5','center');c.restore();});
  const s=eo((T-D*.50)/.4);if(s>0){c.globalAlpha=s;c.fillStyle=INK;c.fillRect(50,470,1820,400);portrait('CH',80,500,340);txt(c,'STF',460,700,AN(250),RED);txt(c,'蝶野正洋',462,800,YU(80),GOLD);c.globalAlpha=1;[['BB','17:19','Night 1',.64],['CS','22:00','Night 2',.70],['MU','24:00','Final',.76]].forEach((r,i)=>{const e=eo((T-D*r[3])/.3);if(e<=0)return;const x=920+i*315;c.save();c.globalAlpha=e;c.translate(0,(1-e)*50);portrait(r[0],x,510,250,1,{bl:.75,brow:.8,o:.7});txt(c,NM[r[0]][0].split(' ').pop(),x+125,806,AN(44),'#fff','center');txt(c,r[1]+'  '+r[2],x+125,850,BR(38,600),GOLD,'center');c.restore();});}}
// ---------- captions, name straps, corner bug
function capAt(t){let r=null;for(const l of TL.lines){if(t<l.a-.05)break;if(t<l.b+.35)for(let i=0;i<l.cap.length;i++)if(t>=l.cap[i][0]-.05)r=[l,i];}return r;}
function captions(t,panel){const r=capAt(t);if(!r)return;const[l,i]=r,s=l.cap[i][1],j=l.jcap&&l.jcap[i];const f=IN(46,600);let L=wrap(c,s,f,1500);if(L.length>1){let w=1500;while(w>600&&wrap(c,s,f,w-40).length===2)w-=40;L=wrap(c,s,f,w);}
  const h=L.length*58+(j?50:0)+30,y=1056-h;c.fillStyle='rgba(8,8,12,.93)';let W=0;c.font=f;L.forEach(x=>W=Math.max(W,c.measureText(x).width));if(j){c.font=NO(32,500);W=Math.max(W,c.measureText(j).width);}
  if(panel){c.fillStyle='#0c0c10';c.fillRect(0,900,1920,180);c.fillStyle=RED;c.fillRect(0,896,1920,5);const y0=990-(L.length*58)/2+46;L.forEach((x,k)=>txt(c,x,1010,y0+k*58,f,l.s==='E'?'#ffd9d4':'#fff','center'));return;}
  c.beginPath();c.roundRect(960-W/2-36,y,W+72,h,10);c.fill();if(j)txt(c,j,960,y+46,NO(32,500),GOLD,'center',1800);L.forEach((x,k)=>txt(c,x,960,y+(j?50:0)+58+k*58,f,'#fff','center'));}
function chip(t){const w=talker(t)||lastHost(t);if(w!=='K'&&w!=='E')return;c.save();c.beginPath();c.rect(22,908,170,160);c.clip();const g=c.createLinearGradient(0,908,0,1068);g.addColorStop(0,'#b3140d');g.addColorStop(1,'#4a0806');c.fillStyle=g;c.fillRect(22,908,170,160);person(c,w,107,1030,.52,{...state(w,t),gx:.2});c.restore();c.strokeStyle=GOLD;c.lineWidth=6;c.strokeRect(22,908,170,160);}
function lastHost(t){let r='K';for(const l of TL.lines){if(l.a>t)break;if(l.s==='K'||l.s==='E')r=l.s;}return r;}
function strap(w,T,dur,y=700,X=0){const e=eo(T/.4)*(1-clamp((T-dur)/.3));if(e<=0)return;c.save();c.translate(X+(1-e)*(X?1400:-1000),0);c.fillStyle=RED;c.fillRect(60,y,20,132);c.fillStyle='rgba(12,12,16,.93)';c.font=AN(64);const n=c.measureText(NM[w][0]).width;c.font=NO(38,800);const j=c.measureText(NM[w][1]).width;c.fillRect(80,y,Math.max(n+j+80,560),132);txt(c,NM[w][0],106,y+74,AN(64),'#fff');txt(c,NM[w][1],106+n+26,y+70,NO(38,800),GOLD);txt(c,ROLE[w],106,y+118,BR(38,600),'#e8e2d6');c.restore();}
function bug(){c.globalAlpha=.94;c.drawImage(I.crest,1716,22,180,148);c.globalAlpha=1;}
const PANEL={match,road,night,field,board,under,three,nums};
function shot(q,t){const T=t-q.t,D=q.end-q.t,z=1+T*.006;
  if(PANEL[q.shot]){PANEL[q.shot](q,t);return'panel';}
  if(q.shot==='wide'){view(t,0,lerp(60,30,io(T/D)),lerp(.62,.68,io(T/D)));crowd(t);}
  else if(q.shot==='pan'){view(t,lerp(-1000,1000,io(T/D)),30,1.12);}
  else if(q.shot==='trophy'){view(t,0,lerp(70,50,io(T/D)),lerp(1.9,1.45,io(T/D)));}
  else if(q.shot==='hosts')hosts(t,1.0+T*.004,960);
  else if(q.shot==='two'){const w=q.arg;view(t,SX[w]+(SX[w]>0?-60:60),40,1.08*z);}
  else if(q.shot==='cu'){const w=q.arg,s=1.95*z,off=w==='CS'?-20:w==='CH'?20:0;view(t,SX[w]+off,6,s);}
  else if(q.shot==='face'){const u=q.arg==='1'?io((T-.2)/.9):0;view(t,0,lerp(40,-20,u),lerp(1.5,1.62,io(T/D)),{plates:1,rise:['CS','CH'],riseU:u,gaze:q.arg==='1'?{CS:.95,CH:-.95,FU:.9,MU:-.9}:{}});}
  else if(q.shot==='press')press(t,q.arg||'1');
  else if(q.shot==='photo'){const b=Math.max(0,Math.sin(clamp((T-(D-3.2))/2.4)*Math.PI));view(t,0,lerp(30,40,io(T/D)),lerp(.72,.64,io(T/D)),{rise:['CH'],riseU:io((T-.5)/.9),bow:b,gaze:b?undefined:{SN:.1,BB:0,FU:0,CS:0,CH:0,MU:0,HA:0,ST:0}});crowd(t);}
  flashes(t,q.shot==='wide'||q.shot==='photo');return'room';}
const SEC=[];
function draw(t){c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.shadowColor='transparent';
  if(t<TL.intro){intro(t);return;}
  if(t>=TL.outro+.3){outro(t-TL.outro-.3);return;}
  for(const s of TL.stings)if(t>=s.t&&t<s.t+s.len){section(s,t-s.t);return;}
  let i=0;while(i+1<TL.cues.length&&TL.cues[i+1].t<=t)i++;const q=TL.cues[i],k=shot(q,t);
  if(k==='panel'){const r=capAt(t);if(!r){c.fillStyle='#0c0c10';c.fillRect(0,900,1920,180);c.fillStyle=RED;c.fillRect(0,896,1920,5);}captions(t,1);chip(t);}
  else{
    if(q.shot==='cu'&&(q.first||t-q.t<3.2))strap(q.arg,t-q.t-.3,q.first?3.6:2.2);
    if(q.shot==='press'&&q.arg)strap(q.arg==='2'?'Q':'P',t-q.t-.3,2.6);
    if(q.shot==='hosts'&&q.first){const l=capAt(t);const w=talker(t)||lastHost(t);const L=TL.lines.find(x=>x.s===w);if(L)strap(w,t-L.a-.4,4.2,690,w==='E'?1080:0);}
    captions(t,0);}
  // paper-slide wipe into graphics
  const dt=t-q.t,pr=TL.cues[i-1];if(PANEL[q.shot]&&dt<.3&&pr){c.fillStyle=RED;const X=lerp(0,2400,io(dt/.3));fill(c,[[X,0],[2400+X,0],[2400+X,1080],[X-240,1080]],RED);fill(c,[[X-40,0],[X,0],[X-240,1080],[X-280,1080]],GOLD);}
  if(t-TL.intro<.4){c.globalAlpha=1-(t-TL.intro)/.4;c.fillStyle='#fff';c.fillRect(0,0,1920,1080);c.globalAlpha=1;}}
function section(s,T){const e=eo(T/.35);c.fillStyle='#0c0c10';c.fillRect(0,0,1920,1080);c.save();c.translate(960,540);for(let i=0;i<24;i++){c.save();c.rotate(i*Math.PI/12+T*.08);fill(c,[[0,0],[1400,-90],[1400,90]],i%2?'#8f120c':'#5d0b08');c.restore();}c.restore();
  c.save();c.translate(960,400);c.scale(1+(1-e)*.6,1+(1-e)*.6);c.globalAlpha=e;c.drawImage(I.lion,-190,-240,380,380);c.restore();c.fillStyle='#0c0c10';c.fillRect(0,600,1920*e,220);c.fillStyle=GOLD;c.fillRect(0,600,1920*e,7);c.fillRect(0,813,1920*e,7);c.globalAlpha=eo((T-.2)/.3);txt(c,s.name,960,756,AN(128),'#fff','center',1800);txt(c,s.jp,960,910,DE(60),GOLD,'center');c.globalAlpha=1;}
const IW=['CH','MU','HA','CS','ST','FU','BB','SN'];
function intro(t){const B=60/118,t0=1.1;c.fillStyle='#0c0c10';c.fillRect(0,0,1920,1080);if(t<t0){const e=eo(t/.5);c.globalAlpha=e;txt(c,'東京、1991年8月12日',960,520,YU(110),'#fff','center');txt(c,'TOKYO, AUGUST 12, 1991',960,620,AN(60),GOLD,'center');c.globalAlpha=1;return;}
  const b=(t-t0)/B,n=Math.floor(b);if(n<8){const w=IW[n],e=eo((b-n)*2.4),d=n%2?1:-1;c.fillStyle=n%2?'#5d0b08':RED;c.fillRect(0,0,1920,1080);c.save();c.translate(960,540);for(let i=0;i<12;i++){c.save();c.rotate(i*Math.PI/6+t*.2);fill(c,[[0,0],[1400,-90],[1400,90]],'rgba(0,0,0,.16)');c.restore();}c.restore();
    txt(c,NM[w][1],960+d*(1-e)*400,300,YU(230),'rgba(255,253,246,.96)','center',1840);paper(w,960-d*(1-e)*1100,790,1.35);c.fillStyle='#0c0c10';c.fillRect(0,930,1920,150);txt(c,NM[w][0],960,1050,AN(110),'#fff','center');if(b-n<.12){c.fillStyle='rgba(255,255,255,.6)';c.fillRect(0,0,1920,1080);}return;}
  const T=t-t0-8*B,e=eo(T/.35);c.fillStyle='#0c0c10';c.fillRect(0,0,1920,1080);c.save();c.translate(960,430);for(let i=0;i<24;i++){c.save();c.rotate(i*Math.PI/12+T*.07);fill(c,[[0,0],[1500,-95],[1500,95]],i%2?'#a5150e':'#6d0d09');c.restore();}const s=1+(1-e)*1.2;c.scale(s,s);c.drawImage(I.lion,-210,-390,420,420);txt(c,'G1 CLIMAX 1991',0,210,AN(210),'#fff','center');txt(c,'総括記者会見',0,345,DE(110),GOLD,'center');c.restore();c.globalAlpha=eo((T-.5)/.4);txt(c,'THE PRESS CONFERENCE',960,920,AN(84),'#fff','center');txt(c,'Hosted by Koichi Shirakawa and Emi Hayasaka',960,990,BR(52,600),'#ffe9b0','center');c.globalAlpha=1;}
function outro(T){ring(T);ropes();IW.slice(0,3).reverse().forEach((w,i)=>paper(w,[520,1400,960][i],i===2?640:620,i===2?1.05:.85));trophy(c,960,1010,.9);c.fillStyle='rgba(12,6,6,.35)';c.fillRect(0,0,1920,1080);const e=eo(T/.6);c.fillStyle=RED;c.fillRect(0,0,1920,170);c.fillStyle=GOLD;c.fillRect(0,170,1920,7);txt(c,'MASAHIRO CHONO, G1 CLIMAX 1991 WINNER',960,76,AN(62),'#fff','center');txt(c,'初代Ｇ１王者　蝶野正洋',960,146,DE(50),GOLD,'center');
  c.globalAlpha=eo((T-1.5)/.6);c.fillStyle='rgba(12,12,16,.94)';c.fillRect(0,850,1920,230);txt(c,'NEXT: CHOSHU vs. CHONO, IWGP HEAVYWEIGHT TITLE, THIS FALL',960,934,AN(60),'#fff','center');txt(c,'TNM World Wrestling Report',960,1008,BR(50,600),GOLD,'center');c.globalAlpha=1;const L=TL.dur-TL.outro-.3,fo=clamp((T-(L-1.4))/1.2);if(fo>0){c.globalAlpha=fo;c.fillStyle='#000';c.fillRect(0,0,1920,1080);c.globalAlpha=1;}}
window.ready=init().then(()=>true);window.frame=t=>{draw(t);return cv.toDataURL('image/jpeg',.92).slice(23);};
