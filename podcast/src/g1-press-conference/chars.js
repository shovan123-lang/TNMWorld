// Ray and Dana, drawn in vector. Origin = chin centre; a head is about 200 px tall. All coordinates local.
function poly(c,p,close=true){c.beginPath();c.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++){const q=p[i];if(q.length===2)c.lineTo(q[0],q[1]);else if(q.length===4)c.quadraticCurveTo(...q);else c.bezierCurveTo(...q);}if(close)c.closePath();}
const fill=(c,p,f)=>{poly(c,p);c.fillStyle=f;c.fill();};
const ell=(c,x,y,rx,ry,f,rot=0)=>{c.beginPath();c.ellipse(x,y,Math.max(rx,.1),Math.max(ry,.1),rot,0,7);if(f){c.fillStyle=f;c.fill();}};
const mix2=(m,l,p)=>[[-l*p[0],p[1]]];
function mouth(c,x,y,o,w,lip,round){ // o = 0..1 open
  const hw=w*(1-.28*round-.1*o),h=o*21;
  if(o<.07){c.beginPath();c.moveTo(x-hw,y-1);c.quadraticCurveTo(x,y+5,x+hw,y-2);c.lineWidth=lip?7:4.5;c.strokeStyle=lip||'#7c4334';c.lineCap='round';c.stroke();
    if(lip){c.beginPath();c.moveTo(x-hw,y-1);c.quadraticCurveTo(x,y+4,x+hw,y-2);c.lineWidth=1.6;c.strokeStyle='#5d1620';c.stroke();}return;}
  const P=()=>{c.beginPath();c.moveTo(x-hw,y);c.bezierCurveTo(x-hw*.5,y-5-h*.22,x+hw*.5,y-5-h*.22,x+hw,y);c.bezierCurveTo(x+hw*.65,y+h*1.25+3,x-hw*.65,y+h*1.25+3,x-hw,y);c.closePath();};
  P();c.fillStyle='#4a1218';c.fill();c.save();P();c.clip();
  c.fillStyle='#fbf6ec';c.fillRect(x-hw,y-10,hw*2,8+Math.min(6,h*.3));ell(c,x,y+h*1.05+5,hw*.6,h*.42,'#b8505a');c.restore();
  P();c.lineWidth=lip?6:3;c.strokeStyle=lip||'#a5624c';c.lineJoin='round';c.stroke();}
function eye(c,x,y,bl,gx,gy,iris,lash){
  c.save();c.beginPath();c.ellipse(x,y,15,9.5*(1-bl)+.6,0,0,7);c.fillStyle='#fdfbf6';c.fill();c.clip();
  ell(c,x+gx*5,y+gy*3,7.2,7.6,iris);ell(c,x+gx*5,y+gy*3,3.6,3.8,'#16110f');ell(c,x+gx*5+2.4,y+gy*3-2.8,1.8,1.8,'#fff');c.restore();
  c.beginPath();c.ellipse(x,y+(bl>.5?2:0),16,10.5*(1-bl)+1,0,Math.PI*(bl>.5?0:1.03),Math.PI*(bl>.5?1:1.97));c.lineWidth=lash?4.2:2.8;c.strokeStyle=lash?'#1d1216':'#5b3b2c';c.lineCap='round';c.stroke();
  if(lash&&bl<.5){c.beginPath();c.moveTo(x+Math.sign(lash)*14,y-4);c.lineTo(x+Math.sign(lash)*21,y-9);c.lineWidth=3;c.stroke();}}
// ---- the cast. Origin = chin centre, a head is about 200 px tall
const sym=p=>{const m=[],E=q=>q.slice(-2),M=q=>q.map((v,i)=>i%2?v:-v);m.push(M(E(p[p.length-1])));for(let i=p.length-1;i>0;i--){const q=p[i],e=E(p[i-1]);m.push(M(q.length===2?e:q.length===4?[q[0],q[1],...e]:[q[2],q[3],q[0],q[1],...e]));}return[...p,...m];};
const line=(c,p,w,col)=>{poly(c,p,false);c.lineWidth=w;c.strokeStyle=col;c.lineCap='round';c.lineJoin='round';c.stroke();};
const both=f=>{f(1);f(-1);};
const JP={sk:'#e2ac80',sh:'#c08558',iris:'#33221a',brow:'#17120f',mw:24};
const CAST={
 K:{...JP,sk:'#e6b48a',sh:'#c48d64',w:76,j:56,browW:6,specs:'#3a3f4a',out:{t:'suit',c1:'#232c4a',c2:'#141a30',sh:'#f6f4ee',tie:'#c4161c',pin:1}},
 E:{...JP,sk:'#f1c39d',sh:'#d39b74',w:69,j:46,browW:4.5,lash:1,lip:'#c22a3c',mw:21,out:{t:'blazer',c1:'#d8232a',c2:'#96121a'}},
 CH:{...JP,sk:'#dca577',sh:'#b5794d',w:76,j:60,browW:9,browA:-7,out:{t:'open',c1:'#24242a',c2:'#0d0d11',sh:'#17171b',chain:1}},
 MU:{...JP,sk:'#dfa777',sh:'#ba7f50',w:73,j:54,browW:7,out:{t:'open',c1:'#efe6d2',c2:'#c9bb9b',sh:'#e8641c',tee:1}},
 HA:{...JP,sk:'#e4ac7e',sh:'#c0845a',w:86,j:74,browW:10,browA:-3,wide:1.1,out:{t:'suit',c1:'#33436f',c2:'#1d2846',sh:'#f4f4f0',noTie:1}},
 CS:{...JP,sk:'#c98a58',sh:'#9d6538',w:80,j:66,browW:9,browA:-3,lines:1,wide:1.06,out:{t:'track',c1:'#f5f3ee',c2:'#d5d2ca'}},
 FU:{...JP,sk:'#dfa87c',sh:'#b98058',w:75,j:56,browW:7,lines:1,out:{t:'suit',c1:'#8b919c',c2:'#636975',sh:'#ffffff',tie:'#1d4f9c'}},
 ST:{sk:'#d9955f',sh:'#b06d3d',iris:'#3f6b8c',brow:'#3a2a1c',mw:27,w:74,j:62,browW:7,wide:1.08,out:{t:'leather'}},
 BB:{sk:'#e8b08c',sh:'#c3835f',iris:'#5b3d22',brow:'#5a3a20',mw:26,w:88,j:80,browW:8,browA:-4,wide:1.28,out:{t:'flame'}},
 SN:{sk:'#e2a27c',sh:'#b87350',iris:'#4b6a7d',brow:'#4a2a18',mw:26,w:82,j:72,browW:9,browA:-7,wide:1.3,out:{t:'vest'}},
 IN:{...JP,sk:'#d9a071',sh:'#ad7549',w:73,j:62,browW:8,browA:-3,chin:16,lines:1,out:{t:'ring'}},
 VA:{sk:'#dca184',sh:'#b27659',iris:'#4b5a66',brow:'#2a1c14',mw:28,w:92,j:84,browW:9,browA:-8,wide:1.34,out:{t:'singlet',c:'#17171b',k:'#c4161c'}},
 P:{...JP,w:74,j:55,browW:6,out:{t:'suit',c1:'#7a6a4e',c2:'#5b4e38',sh:'#f3efe4',tie:'#2f5b43'}},
 Q:{...JP,sk:'#efc09a',sh:'#cf9770',w:68,j:46,browW:4.5,lash:1,lip:'#b8434e',mw:20,out:{t:'blazer',c1:'#3a5f8f',c2:'#24406a'}}};
const HB='#17130f',HB2='#3b3029';
const strands=(c,L,w,col)=>L.forEach(p=>line(c,p,w,col));
const HAIRB={ // behind the head
 E:c=>fill(c,sym([[0,-232],[-70,-232,-94,-176],[-112,-110,-96,-34],[-84,-14,-58,-22],[-40,-60,0,-60]]),'#1a1413'),
 Q:c=>fill(c,sym([[0,-228],[-66,-228,-88,-170],[-104,-90,-104,30],[-80,52,-54,30],[-40,-60,0,-60]]),'#231816'),
 MU:c=>{fill(c,sym([[0,-222],[-74,-222,-94,-160],[-108,-90,-104,-20],[-112,20,-92,44],[-80,20,-72,48],[-60,10,-44,30],[-30,-40,0,-40]]),HB);},
 CS:c=>{fill(c,sym([[0,-220],[-80,-222,-98,-160],[-112,-90,-102,-30],[-118,-4,-98,18],[-88,6,-78,24],[-66,-10,-50,6],[-30,-50,0,-50]]),HB);},
 HA:c=>{fill(c,sym([[0,-218],[-86,-220,-104,-150],[-112,-90,-98,-44],[-86,-30,-78,-46],[-60,-80,0,-80]]),HB);},
 SN:c=>{fill(c,sym([[0,-210],[-78,-212,-94,-150],[-104,-60,-100,0],[-104,34,-84,46],[-60,40,-50,10],[-30,-50,0,-50]]),'#4a2c1a');},
 IN:c=>fill(c,sym([[0,-218],[-74,-220,-88,-150],[-94,-90,-82,-50],[-60,-70,0,-70]]),HB)};
const HAIRF={
 K:c=>{fill(c,[[-80,-110],[-92,-164,-66,-198],[-36,-234,24,-230],[78,-224,88,-166],[90,-138,80,-108],[74,-148,62,-168],[20,-178,-30,-192],[-60,-174,-70,-146]],HB);fill(c,[[-32,-192],[10,-232,60,-212],[30,-212,-32,-192]],HB2);both(k=>fill(c,[[k*80,-108],[k*87,-144],[k*74,-158],[k*71,-122]],'#8d8a88'));},
 E:c=>{fill(c,[[-74,-92],[-90,-170,-50,-208],[0,-236,52,-208],[92,-170,74,-92],[70,-130,56,-152],[30,-138,-10,-140],[-44,-142,-58,-156],[-70,-128,-74,-92]],'#1a1413');strands(c,[[[-44,-204],[-56,-184,-60,-160]],[[-10,-214],[-20,-184,-18,-148]],[[28,-212],[30,-184,24,-148]]],5,'#4a3530');},
 Q:c=>{fill(c,[[-72,-90],[-88,-168,-48,-204],[0,-230,50,-204],[88,-168,72,-90],[62,-150,8,-186],[-50,-160,-72,-90]],'#231816');strands(c,[[[-8,-190],[-50,-176,-68,-128]],[[14,-190],[52,-176,68,-128]]],5,'#5a4038');},
 P:c=>{fill(c,[[-78,-112],[-90,-168,-62,-200],[-10,-236,54,-206],[92,-176,78,-112],[66,-160,40,-166],[0,-150,-50,-172],[-70,-150,-78,-112]],HB);},
 CH:c=>{fill(c,[[-79,-116],[-92,-160,-80,-206],[-60,-240,0,-240],[60,-240,80,-206],[92,-160,79,-116],[74,-152,60,-172],[30,-186,0,-184],[-30,-186,-60,-172],[-74,-152,-79,-116]],HB);strands(c,[[[-46,-184],[-54,-208,-42,-230]],[[-20,-190],[-24,-214,-14,-236]],[[8,-190],[6,-214,16,-236]],[[36,-186],[38,-208,46,-226]]],5,HB2);},
 MU:c=>{fill(c,[[-80,-70],[-98,-150,-72,-204],[-30,-240,20,-234],[82,-228,92,-160],[92,-110,80,-70],[76,-120,64,-142],[54,-128,46,-148],[34,-128,22,-150],[8,-128,-6,-150],[-22,-128,-34,-148],[-48,-126,-58,-144],[-74,-120,-80,-70]],HB);strands(c,[[[-50,-206],[-66,-180,-64,-150]],[[-22,-216],[-34,-186,-28,-154]],[[10,-218],[8,-186,14,-156]],[[42,-212],[52,-186,50,-154]],[[66,-196],[78,-170,76,-134]]],5,HB2);},
 CS:c=>{fill(c,[[-84,-84],[-104,-150,-78,-204],[-34,-240,24,-232],[88,-224,96,-160],[98,-110,84,-84],[82,-134,64,-160],[30,-190,-14,-176],[-60,-168,-74,-138],[-80,-110,-84,-84]],HB);strands(c,[[[-60,-196],[-84,-170,-82,-130]],[[-20,-214],[-54,-200,-64,-168]],[[20,-216],[60,-206,72,-166]],[[56,-206],[86,-176,86,-130]]],6,HB2);},
 HA:c=>{fill(c,[[-90,-84],[-108,-150,-86,-200],[-40,-236,0,-234],[40,-236,86,-200],[108,-150,90,-84],[80,-70,78,-100],[82,-140,60,-168],[0,-176,-60,-168],[-82,-140,-78,-100],[-80,-70,-90,-84]],HB);strands(c,[[[-64,-200],[-40,-216,-10,-216]],[[10,-218],[44,-216,66,-198]]],6,HB2);
   fill(c,[[-96,-166],[0,-196,96,-166],[94,-138],[0,-166,-94,-138]],'#f7f5ef');fill(c,[[-13,-178],[0,-180,13,-178],[13,-156],[0,-158,-13,-156]],'#d8161c');},
 FU:c=>{fill(c,[[-78,-108],[-92,-166,-66,-200],[-30,-238,34,-230],[86,-220,88,-160],[88,-130,78,-106],[74,-140,58,-158],[20,-150,-20,-168],[-50,-176,-62,-156],[-74,-140,-78,-108]],'#1d1816');strands(c,[[[-46,-200],[0,-222,44,-206]],[[-40,-180],[0,-200,60,-176]]],5,'#463a34');},
 ST:c=>{fill(c,[[-78,-112],[-86,-160,-80,-186],[-60,-196],[60,-196],[80,-186],[86,-160,78,-112],[72,-150,62,-166],[0,-176,-62,-166],[-72,-150,-78,-112]],'#4a3420');
   const s=[[-76,-178]];for(let i=0;i<=20;i++)s.push([-80+i*8-(10-i)*.5,(i%2?-226:-219)-Math.sin(i/20*Math.PI)*9]);s.push([76,-178]);for(let i=10;i>=0;i--)s.push([-74+i*14.8,i%2?-176:-192]);fill(c,s,'#efd27a');for(let i=0;i<9;i++)line(c,[[-66+i*16.5,-192],[-69+i*17.2,-216]],3,'#d3ad4e');},
 SN:c=>{fill(c,[[-84,-100],[-100,-160,-74,-200],[-30,-232,20,-226],[84,-220,96,-156],[96,-120,84,-100],[78,-146,56,-168],[0,-182,-56,-168],[-78,-146,-84,-100]],'#5b3822');strands(c,[[[-50,-198],[-74,-176,-78,-138]],[[-10,-210],[-40,-196,-52,-174]],[[26,-210],[56,-200,66,-172]]],6,'#7d5236');},
 IN:c=>{fill(c,[[-78,-106],[-92,-162,-66,-200],[-20,-236,34,-228],[84,-218,88,-158],[88,-130,78,-106],[72,-146,50,-162],[0,-182,-50,-162],[-72,-146,-78,-106]],HB);}};
function tattoo(c){ // Bigelow's flames
  c.save();fill(c,sym([[0,-218],[-66,-216,-90,-150],[-92,-128,-88,-108],[-76,-132,-70,-118],[-62,-160,-50,-138],[-40,-176,-26,-150],[-14,-186,0,-158]]),'#1f5f8d');
  fill(c,sym([[0,-214],[-60,-212,-84,-152],[-84,-140,-82,-130],[-68,-156,-62,-140],[-54,-176,-44,-154],[-34,-190,-22,-166],[-12,-196,0,-172]]),'#d9421c');
  fill(c,sym([[0,-211],[-52,-208,-74,-160],[-62,-176,-56,-162],[-48,-190,-38,-172],[-28,-202,-18,-182],[-8,-204,0,-188]]),'#f2a52a');c.restore();}
function facial(c,who){
  if(who==='CH'){c.strokeStyle='#1a1410';line(c,[[-27,-30],[-26,-54,0,-52],[26,-54,27,-30]],7,'#1a1410');line(c,[[-27,-32],[-32,-10,-17,-4]],8,'#1a1410');line(c,[[27,-32],[32,-10,17,-4]],8,'#1a1410');fill(c,[[-20,-10],[0,-18,20,-10],[14,8,0,8],[-14,8,-20,-10]],'#1a1410');}
  if(who==='BB'||who==='SN'){const k=who==='BB'?'#6b452a':'#6e3f24';fill(c,[[0,-58],[26,-62,40,-38],[46,-6,28,14],[0,26,-28,14],[-46,-6,-40,-38],[-26,-62,0,-58]],k);
    fill(c,[[-26,-38],[0,-50,26,-38],[30,-22,20,-14],[0,-8,-20,-14],[-30,-22,-26,-38]],CAST[who].sk);strands(c,[[[-14,6],[-10,14]],[[0,8],[0,18]],[[14,6],[10,14]]],3,'#3f2614');}
}
function paint(c){ // Sting
  fill(c,[[-70,-140],[-30,-168,14,-150],[54,-164,72,-134],[70,-104,52,-92],[34,-82,30,-60],[34,-30,8,0],[30,-20,20,-60],[14,-84,-6,-98],[-40,-78,-66,-100]],'#fbfaf6');
  fill(c,[[-60,-134],[-32,-156,-8,-134],[-20,-120,-36,-90],[-56,-96,-62,-112]],'#d3202a');fill(c,[[22,-140],[46,-152,64,-128],[62,-108,48,-98],[30,-104,24,-118]],'#d3202a');line(c,[[34,-84],[28,-56,30,-34]],6,'#d3202a');}
function headOf(c,who,s){const C=CAST[who],ch=C.chin||0;
  both(k=>{ell(c,k*(C.w+5),-102,13,23,C.sh);ell(c,k*(C.w+4),-102,7,14,C.sk);});
  const F=sym([[0,-210],[-C.w*.84,-208,-C.w,-150],[-C.w-5,-74,-C.j,-28],[-C.j*.58,5+ch*.6,0,6+ch]]);
  fill(c,F,C.sk);
  c.save();poly(c,F);c.clip();c.globalAlpha=.30;c.fillStyle=C.sh;c.beginPath();c.ellipse(C.w*1.25,-80,C.w*.62,150,0,0,7);c.fill();c.globalAlpha=.34;c.beginPath();c.ellipse(0,26+ch,C.j*1.25,30,0,0,7);c.fill();c.globalAlpha=1;c.restore();
  if(who==='BB')tattoo(c);if(who==='ST')paint(c);
  if(who==='VA'){fill(c,sym([[0,-216],[-C.w*.9,-214,-C.w-4,-150],[-C.w-8,-70,-C.j,-20],[-60,-10,-52,-52],[-30,-72,0,-66]]),'#1b1b20');both(k=>{ell(c,k*36,-106,25,17,C.sk);line(c,[[k*18,-150],[k*44,-162,k*66,-140]],7,'#c4161c');});line(c,[[0,-210],[0,-132]],8,'#c4161c');}
  else both(k=>ell(c,k*(C.w-26),-62,15,9,'rgba(205,85,60,.16)'));
  if(HAIRF[who])HAIRF[who](c);
  const b=s.brow*6,a=C.browA||0;
  if(who!=='VA')both(k=>line(c,[[k*56,-131-b-a*.3],[k*38,-141-b,k*17,-129-b*.6-a]],C.browW,C.brow));
  both(k=>eye(c,k*35,-107,s.bl,s.gx,s.gy,C.iris,C.lash?k:0));
  if(who==='CH'||who==='SN'||who==='BB'||who==='CS')both(k=>line(c,[[k*50,-116],[k*36,-120,k*21,-114]],3.4,C.brow)); // heavy lids: hard stare
  if(C.lines){both(k=>{line(c,[[k*26,-66],[k*40,-54,k*38,-38]],3,C.sh);line(c,[[k*26,-88],[k*38,-82,k*48,-88]],2.6,C.sh);});line(c,[[-26,-162],[0,-166,26,-162]],2.6,C.sh);}
  if(C.specs){c.strokeStyle=C.specs;c.lineWidth=4;both(k=>{poly(c,[[k*10,-123],[k*36,-130,k*63,-123],[k*65,-92,k*44,-85],[k*16,-84,k*10,-123]]);c.fillStyle='rgba(255,255,255,.10)';c.fill();c.stroke();line(c,[[k*64,-118],[k*(C.w+2),-112]],4,C.specs);});line(c,[[-10,-116],[0,-122,10,-116]],4,C.specs);}
  line(c,C.lash?[[4,-92],[11,-72,8,-67],[0,-61,-7,-67]]:[[6,-97],[17,-73,13,-66],[0,-57,-13,-66]],C.lash?3.2:4,C.sh);
  facial(c,who);
  mouth(c,0,-33+ch*.3,s.o,C.mw,C.lip||null,s.r);
  if(who==='E')both(k=>ell(c,k*(C.w+4),-74,7,7,'#f7f3ea'));
}
const lap=(c,x,c2)=>both(k=>{fill(c,[[k*58,38],[k*122,86],[k*98,124],[k*122,142],[k*10,430],[0,330]],x);line(c,[[k*58,38],[k*122,86],[k*98,124],[k*122,142],[k*10,430]],2.5,c2);});
const neck=(c,C,w=1)=>{const n=46*w;fill(c,[[-n,-52],[-n-3,34],[-20,76,0,80],[20,76,n+3,34],[n,-52]],C.sk);fill(c,[[-n,-32],[-n*.94,10],[0,38,n*.94,10],[n,-32]],C.sh);};
function torso(c,C,gA,gB,W){const g=c.createLinearGradient(-230,60,230,400);g.addColorStop(0,gA);g.addColorStop(1,gB);const w=W||C.wide||1;fill(c,sym([[-52,28],[-120*w,56,-188*w,76],[-236*w,92,-246*w,170],[-264*w,430],[0,430]]),g);}
function bare(c,C){const w=C.wide||1,q=.86+w*.14;torso(c,C,C.sk,C.sh);fill(c,sym([[-44*q,-10],[-60*q,46,-150*w,76],[-60,90,0,96]]),C.sk);neck(c,C,q);
  both(k=>{line(c,[[k*16,112],[k*70*w,88,k*118*w,104]],4,C.sh);line(c,[[k*8,250],[k*80*w,282,k*142*w,232],[k*168*w,190,k*160*w,150]],6,C.sh);line(c,[[k*170*w,420],[k*182*w,300,k*160*w,220]],6,C.sh);});line(c,[[0,130],[4,200,0,400]],5,C.sh);}
function bodyOf(c,who,ring){const C=CAST[who],o=ring?{t:({BB:'flame',SN:'singlet',VA:'singlet'})[who]||'ring',c:'#b3161c',k:'#f6c832'}:C.out;
  const q=.86+(C.wide||1)*.14;
  if(o.t==='suit'){torso(c,C,o.c1,o.c2);fill(c,[[-56,14],[-66,60],[0,320],[66,60],[56,14]],o.sh);neck(c,C,q);both(k=>{fill(c,[[k*56,6],[k*76,52],[k*40,o.noTie?116:104],[k*(o.noTie?14:0),70]],'#fff');line(c,[[k*56,6],[k*76,52],[k*40,o.noTie?116:104],[k*(o.noTie?14:0),70]],2,'#c9c6bd');});
    if(o.noTie)fill(c,[[-16,72],[0,132],[16,72]],C.sh);else{fill(c,[[-16,72],[16,72],[11,102],[-11,102]],o.tie);fill(c,[[-11,102],[11,102],[32,300],[0,340],[-32,300]],o.tie);c.globalAlpha=.25;fill(c,[[0,102],[11,102],[32,300],[0,340]],'#000');c.globalAlpha=1;}
    lap(c,o.c1,'rgba(0,0,0,.35)');if(o.pin){ell(c,-92,150,10,10,'#ffd810');ell(c,-92,150,5,5,'#d8161c');}else fill(c,[[104,222],[164,212],[166,222],[106,232]],'rgba(255,255,255,.75)');}
  else if(o.t==='open'){torso(c,C,o.c1,o.c2);fill(c,[[-60,20],[-80,70],[0,430],[80,70],[60,20]],o.sh);neck(c,C,q);if(o.tee){fill(c,[[-58,34],[-50,70,0,92],[50,70,58,34],[72,60],[40,112,0,114],[-40,112,-72,60]],'#c04f12');}
    else{fill(c,[[-34,56],[0,190],[34,56]],C.sk);both(k=>fill(c,[[k*52,16],[k*84,66],[k*44,130],[k*30,60]],'#2b2b32'));if(o.chain){line(c,[[-34,62],[0,150,34,62]],6,'#e8bd3c');}}
    lap(c,o.c1,o.c1==='#24242a'?'rgba(255,255,255,.22)':'rgba(80,60,20,.4)');}
  else if(o.t==='track'){torso(c,C,o.c1,o.c2);fill(c,[[-30,40],[0,150],[30,40]],C.sk);neck(c,C,q);both(k=>{fill(c,[[k*50,8],[k*92,50],[k*40,130],[k*4,150],[k*30,70]],'#16161a');fill(c,[[k*120,58],[k*146,66],[k*214,430],[k*180,430]],'#d8161c');fill(c,[[k*150,68],[k*160,72],[k*234,430],[k*220,430]],'#16161a');});line(c,[[0,150],[0,430]],5,'#9a968c');ell(c,-84,206,28,28,'#d8161c');ell(c,-84,206,20,20,'#ffd810');}
  else if(o.t==='leather'){torso(c,C,'#2a2a30','#0e0e12');fill(c,[[-60,20],[-90,70],[-50,430],[50,430],[90,70],[60,20]],'#f2f2ee');neck(c,C,q);fill(c,[[-58,34],[-50,72,0,92],[50,72,58,34],[66,50],[40,104,0,106],[-40,104,-66,50]],'#16161a');
    line(c,[[-30,190],[10,170,24,204],[30,240,-6,244],[-34,250,-20,286],[0,304,30,286]],13,'#e0238b');both(k=>{fill(c,[[k*60,30],[k*128,84],[k*96,132],[k*118,160],[k*62,430],[k*40,430],[k*76,120]],'#35353d');line(c,[[k*60,30],[k*128,84],[k*96,132],[k*118,160]],3,'#6a6a74');for(let i=0;i<5;i++)ell(c,k*(88-i*7),190+i*50,5,5,'#cfd2d8');});}
  else if(o.t==='blazer'){torso(c,C,o.c1,o.c2,.94);fill(c,[[-50,26],[-70,60],[0,300],[70,60],[50,26]],'#fbf7ee');neck(c,C,.8);lap(c,o.c1,'rgba(60,0,0,.4)');line(c,[[-38,48],[0,104,38,48]],5,'#f6f1e6');for(let i=-4;i<5;i++)ell(c,i*9,82-Math.abs(i)*7,5,5,'#fff');ell(c,96,166,11,11,'#ffd810');}
  else if(o.t==='vest'){bare(c,C);fill(c,[[-84,44],[-70,120],[-110,430],[110,430],[70,120],[84,44],[60,120,0,128],[-60,120,-84,44]],'#1b1b1f');both(k=>{fill(c,[[k*78,40],[k*170,72],[k*196,140],[k*180,430],[k*90,430],[k*96,160]],'#4a6d96');line(c,[[k*78,40],[k*96,160],[k*90,430]],3,'#a9c0da');});}
  else if(o.t==='flame'||o.t==='singlet'){bare(c,C);const F=sym([[0,170],[-64,160,-92,58],[-140,74],[-130,190,-196,260],[-230,340],[-250,430],[0,430]]);fill(c,F,o.t==='flame'?'#17171c':o.c);
    if(o.t==='flame'){c.save();poly(c,F);c.clip();for(const[o2,k]of[[0,'#d9421c'],[26,'#f2a52a']]){const p=[[-300,440]];for(let i=0;i<12;i++)p.push([-300+i*50+25,250+(i%3)*30+o2],[-300+i*50+50,350+o2]);p.push([300,440]);fill(c,p,k);}c.restore();both(k=>{line(c,[[k*222,150],[k*206,200,k*232,240]],9,'#1f5f8d');line(c,[[k*236,170],[k*224,230,k*250,280]],7,'#d9421c');});}
    else line(c,[[-92,58],[-64,160,0,170],[64,160,92,58]],7,o.k);}
  else{bare(c,C);if(who==='CS')both(k=>fill(c,[[k*40,20],[k*96,50],[k*120,250],[k*66,256],[k*54,110]],'#f6f4ee'));if(who==='IN')both(k=>fill(c,[[k*40,16],[k*98,46],[k*126,270],[k*70,276],[k*54,110]],'#d8161c'));}
}
const BC={};
function bodyC(who,ring){const id=who+(ring?1:0);if(BC[id])return BC[id];const k=document.createElement('canvas');k.width=1960;k.height=1250;const c=k.getContext('2d');c.scale(2.5,2.5);c.translate(392,60);bodyOf(c,who,ring);return BC[id]=k;}
function person(c,who,x,y,sc,s,ring){c.save();c.translate(x,y);c.scale(sc,sc);
  if(HAIRB[who]){c.save();c.translate(s.dx*.8,s.dy*.8);c.rotate(s.rot);HAIRB[who](c);c.restore();}
  c.drawImage(bodyC(who,ring),-392,-60+s.br,784,500);
  c.save();c.translate(s.dx,s.dy);c.rotate(s.rot);headOf(c,who,s);c.restore();c.restore();}
const STILL={o:0,r:0,bl:0,gx:0,gy:0,brow:.1,dx:0,dy:0,rot:0,br:0};
const CUT={};
function cut(who,mood){const id=who+(mood||'');if(CUT[id])return CUT[id];const mk=()=>{const k=document.createElement('canvas');k.width=760;k.height=760;return k;};const a=mk(),d=a.getContext('2d');
  d.save();d.beginPath();d.rect(0,0,760,660);d.clip();person(d,who,380,330,1.1,{...STILL,gx:mood==='l'?-.7:mood==='r'?.7:0,o:mood==='x'?.8:0,bl:mood==='x'?.75:0,brow:mood==='x'?.9:.1},who==='VA'?0:1);d.restore();
  const b=mk(),e=b.getContext('2d');for(let i=0;i<24;i++)e.drawImage(a,Math.cos(i*Math.PI/12)*9,Math.sin(i*Math.PI/12)*9);e.globalCompositeOperation='source-in';e.fillStyle='#fffdf6';e.fillRect(0,0,760,760);e.globalCompositeOperation='source-over';e.drawImage(a,0,0);const z=mk(),f=z.getContext('2d');f.shadowColor='rgba(0,0,0,.5)';f.shadowBlur=18;f.shadowOffsetX=10;f.shadowOffsetY=12;f.drawImage(b,0,0);return CUT[id]=z;}
