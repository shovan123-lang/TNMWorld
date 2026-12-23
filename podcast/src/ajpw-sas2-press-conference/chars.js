// Drawing kit for the cast (shared with the G1 press conference video). Origin = chin centre; a head is about 200 px tall. All coordinates local.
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
let CAST={};const JP={sk:'#e2ac80',sh:'#c08558',iris:'#33221a',brow:'#17120f',mw:24};
const HB='#17130f',HB2='#3b3029';
const strands=(c,L,w,col)=>L.forEach(p=>line(c,p,w,col));
const HAIRB={},HAIRF={};let facial=()=>{},outfit=()=>{};
function headOf(c,who,s){const C=CAST[who],ch=C.chin||0;
  both(k=>{ell(c,k*(C.w+5),-102,13,23,C.sh);ell(c,k*(C.w+4),-102,7,14,C.sk);});
  const F=sym([[0,-210],[-C.w*.84,-208,-C.w,-150],[-C.w-5,-74,-C.j,-28],[-C.j*.58,5+ch*.6,0,6+ch]]);
  fill(c,F,C.sk);
  c.save();poly(c,F);c.clip();c.globalAlpha=.30;c.fillStyle=C.sh;c.beginPath();c.ellipse(C.w*1.25,-80,C.w*.62,150,0,0,7);c.fill();c.globalAlpha=.34;c.beginPath();c.ellipse(0,26+ch,C.j*1.25,30,0,0,7);c.fill();c.globalAlpha=1;c.restore();
  
  both(k=>ell(c,k*(C.w-26),-62,15,9,'rgba(205,85,60,.16)'));
  if(HAIRF[who])HAIRF[who](c);
  const b=s.brow*6,a=C.browA||0;
  both(k=>line(c,[[k*56,-131-b-a*.3],[k*38,-141-b,k*17,-129-b*.6-a]],C.browW,C.brow));
  both(k=>eye(c,k*35,-107,s.bl,s.gx,s.gy,C.iris,C.lash?k:0));
  if(C.heavy)both(k=>line(c,[[k*50,-116],[k*36,-120,k*21,-114]],3.4,C.brow)); // heavy lids: hard stare
  if(C.lines){both(k=>{line(c,[[k*26,-66],[k*40,-54,k*38,-38]],3,C.sh);line(c,[[k*26,-88],[k*38,-82,k*48,-88]],2.6,C.sh);});line(c,[[-26,-162],[0,-166,26,-162]],2.6,C.sh);}
  if(C.specs){c.strokeStyle=C.specs;c.lineWidth=4;both(k=>{poly(c,[[k*10,-123],[k*36,-130,k*63,-123],[k*65,-92,k*44,-85],[k*16,-84,k*10,-123]]);c.fillStyle='rgba(255,255,255,.10)';c.fill();c.stroke();line(c,[[k*64,-118],[k*(C.w+2),-112]],4,C.specs);});line(c,[[-10,-116],[0,-122,10,-116]],4,C.specs);}
  line(c,C.lash?[[4,-92],[11,-72,8,-67],[0,-61,-7,-67]]:[[6,-97],[17,-73,13,-66],[0,-57,-13,-66]],C.lash?3.2:4,C.sh);
  facial(c,who);
  mouth(c,0,-33+ch*.3,s.o,C.mw,C.lip||null,s.r);
  if(C.pearl)both(k=>ell(c,k*(C.w+4),-74,7,7,'#f7f3ea'));
}
const lap=(c,x,c2)=>both(k=>{fill(c,[[k*58,38],[k*122,86],[k*98,124],[k*122,142],[k*10,430],[0,330]],x);line(c,[[k*58,38],[k*122,86],[k*98,124],[k*122,142],[k*10,430]],2.5,c2);});
const neck=(c,C,w=1)=>{const n=46*w;fill(c,[[-n,-52],[-n-3,34],[-20,76,0,80],[20,76,n+3,34],[n,-52]],C.sk);fill(c,[[-n,-32],[-n*.94,10],[0,38,n*.94,10],[n,-32]],C.sh);};
function torso(c,C,gA,gB,W){const g=c.createLinearGradient(-230,60,230,400);g.addColorStop(0,gA);g.addColorStop(1,gB);const w=W||C.wide||1;fill(c,sym([[-52,28],[-120*w,56,-188*w,76],[-236*w,92,-246*w,170],[-264*w,430],[0,430]]),g);}
function bare(c,C){const w=C.wide||1,q=.86+w*.14;torso(c,C,C.sk,C.sh);fill(c,sym([[-44*q,-10],[-60*q,46,-150*w,76],[-60,90,0,96]]),C.sk);neck(c,C,q);
  both(k=>{line(c,[[k*16,112],[k*70*w,88,k*118*w,104]],4,C.sh);line(c,[[k*8,250],[k*80*w,282,k*142*w,232],[k*168*w,190,k*160*w,150]],6,C.sh);line(c,[[k*170*w,420],[k*182*w,300,k*160*w,220]],6,C.sh);});line(c,[[0,130],[4,200,0,400]],5,C.sh);}
function bodyOf(c,who,ring){outfit(c,who,ring);}
const BC={};
function bodyC(who,ring){const id=who+(ring?1:0);if(BC[id])return BC[id];const k=document.createElement('canvas');k.width=1960;k.height=1250;const c=k.getContext('2d');c.scale(2.5,2.5);c.translate(392,60);bodyOf(c,who,ring);return BC[id]=k;}
function person(c,who,x,y,sc,s,ring){const z=CAST[who].sc||1;c.save();c.translate(x,y-(z-1)*(ring?0:260)*sc);c.scale(sc*z,sc*z);
  if(HAIRB[who]){c.save();c.translate(s.dx*.8,s.dy*.8);c.rotate(s.rot);HAIRB[who](c);c.restore();}
  c.drawImage(bodyC(who,ring),-392,-60+s.br,784,500);
  c.save();c.translate(s.dx,s.dy);c.rotate(s.rot);headOf(c,who,s);c.restore();c.restore();}
const STILL={o:0,r:0,bl:0,gx:0,gy:0,brow:.1,dx:0,dy:0,rot:0,br:0};
const CUT={};
function cut(who,mood){const id=who+(mood||'');if(CUT[id])return CUT[id];const mk=()=>{const k=document.createElement('canvas');k.width=760;k.height=760;return k;};const a=mk(),d=a.getContext('2d');
  d.save();d.beginPath();d.rect(0,0,760,660);d.clip();person(d,who,380,330,1.1,{...STILL,gx:mood==='l'?-.7:mood==='r'?.7:0,o:mood==='x'?.8:0,bl:mood==='x'?.75:0,brow:mood==='x'?.9:.1},1);d.restore();
  const b=mk(),e=b.getContext('2d');for(let i=0;i<24;i++)e.drawImage(a,Math.cos(i*Math.PI/12)*9,Math.sin(i*Math.PI/12)*9);e.globalCompositeOperation='source-in';e.fillStyle='#fffdf6';e.fillRect(0,0,760,760);e.globalCompositeOperation='source-over';e.drawImage(a,0,0);const z=mk(),f=z.getContext('2d');f.shadowColor='rgba(0,0,0,.5)';f.shadowBlur=18;f.shadowOffsetX=10;f.shadowOffsetY=12;f.drawImage(b,0,0);return CUT[id]=z;}
