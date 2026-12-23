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
function rayBody(c){
  // blazer
  const g=c.createLinearGradient(-230,60,230,400);g.addColorStop(0,'#c9a56b');g.addColorStop(1,'#93703f');
  fill(c,[[-60,30],[-120,58,-190,76],[-236,92,-246,170],[-262,430],[262,430],[246,170],[236,92,190,76],[120,58,60,30]],g);
  // shirt
  fill(c,[[-54,14],[-66,60],[0,300],[66,60],[54,14]],'#f3f1ea');
  // neck
  fill(c,[[-47,-52],[-50,34],[-20,72,0,76],[20,72,50,34],[47,-52]],'#c98f6a');
  fill(c,[[-47,-30],[-44,8],[0,34,44,8],[47,-30]],'#ae7452');
  // collar
  fill(c,[[-54,8],[-74,52],[-40,104],[0,70]],'#ffffff');fill(c,[[54,8],[74,52],[40,104],[0,70]],'#ffffff');
  c.strokeStyle='#cfcabd';c.lineWidth=2;poly(c,[[-54,8],[-74,52],[-40,104],[0,70]]);c.stroke();poly(c,[[54,8],[74,52],[40,104],[0,70]]);c.stroke();
  // tie
  fill(c,[[-17,72],[17,72],[12,104],[-12,104]],'#8f1a20');const tie=[[-12,104],[12,104],[34,300],[0,340],[-34,300]];fill(c,tie,'#b21c22');
  c.save();poly(c,tie);c.clip();c.strokeStyle='#f0c448';c.lineWidth=7;for(let i=0;i<9;i++){c.beginPath();c.moveTo(-50,120+i*36);c.lineTo(50,86+i*36);c.stroke();}c.restore();
  // lapels
  fill(c,[[-72,46],[-128,92],[-112,128],[-134,142],[-16,430],[-4,320]],'#b48e55');fill(c,[[72,46],[128,92],[112,128],[134,142],[16,430],[4,320]],'#a98249');
  c.strokeStyle='rgba(70,45,15,.35)';c.lineWidth=2.5;poly(c,[[-72,46],[-128,92],[-112,128],[-134,142],[-16,430]],false);c.stroke();poly(c,[[72,46],[128,92],[112,128],[134,142],[16,430]],false);c.stroke();
  fill(c,[[104,222],[164,212],[168,226],[108,236]],'#8f1a20');fill(c,[[116,220],[128,190],[140,214],[152,188],[160,213]],'#b21c22');
}
function rayHead(c,s){
  const sk='#dfa680',sh='#c4875f';
  ell(c,-83,-104,13,24,sh);ell(c,83,-104,13,24,sh);
  // back hair
  fill(c,[[-84,-120],[-96,-214,-30,-226],[40,-242,84,-196],[96,-160,84,-116],[70,-150],[-70,-150]],'#5a4638');
  // face
  fill(c,[[-78,-150],[-84,-70,-62,-28],[-36,4,0,5],[36,4,62,-28],[84,-70,78,-150],[60,-205,0,-206],[-60,-205,-78,-150]],sk);
  // jaw shade + cheeks
  c.save();c.globalAlpha=.35;fill(c,[[-62,-30],[-36,4,0,5],[36,4,62,-30],[30,-10,0,-9],[-30,-10,-62,-30]],sh);c.restore();
  ell(c,-48,-62,15,9,'rgba(205,95,70,.20)');ell(c,48,-62,15,9,'rgba(205,95,70,.20)');
  // hair, side part, greying temples
  fill(c,[[-82,-112],[-92,-166,-66,-196],[-40,-236,22,-232],[78,-226,88,-168],[90,-138,82,-112],[74,-150,60,-172],[20,-182,-34,-194],[-62,-176,-70,-146]],'#6d5545');
  fill(c,[[-34,-196],[10,-236,60,-214],[30,-214,-34,-196]],'#836a57');
  fill(c,[[-82,-112],[-88,-146],[-74,-160],[-72,-124]],'#a69a8e');fill(c,[[82,-112],[88,-146],[74,-160],[72,-124]],'#a69a8e');
  // brows
  const b=s.brow*6;c.lineCap='round';c.strokeStyle='#54402f';c.lineWidth=8;c.beginPath();c.moveTo(-54,-129-b);c.quadraticCurveTo(-36,-140-b,-17,-130-b*.6);c.stroke();c.beginPath();c.moveTo(54,-129-b);c.quadraticCurveTo(36,-140-b,17,-130-b*.6);c.stroke();
  eye(c,-35,-108,s.bl,s.gx,s.gy,'#4a6a86');eye(c,35,-108,s.bl,s.gx,s.gy,'#4a6a86');
  // glasses
  c.strokeStyle='#c9a13c';c.lineWidth=4;for(const k of[-1,1]){poly(c,[[k*9,-122],[k*36,-130,k*64,-122],[k*66,-88,k*42,-82],[k*14,-82,k*9,-122]]);c.fillStyle='rgba(255,255,255,.10)';c.fill();c.stroke();}
  c.beginPath();c.moveTo(-9,-117);c.quadraticCurveTo(0,-124,9,-117);c.stroke();c.beginPath();c.moveTo(-64,-118);c.lineTo(-82,-112);c.moveTo(64,-118);c.lineTo(82,-112);c.stroke();
  // nose
  c.strokeStyle='#b57a55';c.lineWidth=4;c.beginPath();c.moveTo(6,-98);c.quadraticCurveTo(17,-72,12,-66);c.quadraticCurveTo(0,-58,-12,-66);c.stroke();
  // mouth then moustache
  mouth(c,0,-34,s.o,25,null,s.r);
  fill(c,[[0,-56],[20,-60,34,-42],[38,-34,36,-28],[22,-44,0,-43],[-22,-44,-36,-28],[-38,-34,-34,-42],[-20,-60,0,-56]],'#6a4f3c');
}
function danaBody(c){
  const g=c.createLinearGradient(-230,60,230,400);g.addColorStop(0,'#1fb0a6');g.addColorStop(1,'#0e6f74');
  fill(c,[[-50,34],[-110,48,-176,58],[-238,66,-240,150],[-250,430],[250,430],[240,150],[238,66,176,58],[110,48,50,34]],g);
  fill(c,[[-52,30],[-82,60],[0,310],[82,60],[52,30]],'#fbf0dc');
  fill(c,[[-36,-52],[-40,34],[-56,60],[0,170],[56,60],[40,34],[36,-52]],'#b47752');
  fill(c,[[-36,-34],[-34,4],[0,28,34,4],[36,-34]],'#935b3b');
  c.strokeStyle='#f0c448';c.lineWidth=6;c.beginPath();c.moveTo(-48,54);c.quadraticCurveTo(0,122,48,54);c.stroke();ell(c,0,92,10,12,'#f0c448');ell(c,0,92,5,6,'#b21c22');
  fill(c,[[-58,42],[-120,84],[-92,130],[-120,150],[-8,430],[0,320]],'#17938d');fill(c,[[58,42],[120,84],[92,130],[120,150],[8,430],[0,320]],'#128481');
  c.strokeStyle='rgba(0,40,45,.35)';c.lineWidth=2.5;poly(c,[[-58,42],[-120,84],[-92,130],[-120,150],[-8,430]],false);c.stroke();poly(c,[[58,42],[120,84],[92,130],[120,150],[8,430]],false);c.stroke();
  ell(c,-150,168,13,13,'#f0c448');ell(c,-150,168,7,7,'#d9a62e');
}
const CURL=[[-92,-60,34],[-104,-104,38],[-100,-152,40],[-78,-196,42],[-36,-226,44],[14,-234,46],[60,-214,44],[92,-174,42],[104,-126,40],[104,-80,36],[94,-38,32],[-88,-24,30],[84,-8,26],[-78,8,24]];
function danaBack(c){for(const[x,y,r]of CURL)ell(c,x,y,r,r,'#2b1a18');ell(c,0,-140,96,96,'#2b1a18');for(const[x,y,r]of CURL){c.beginPath();c.arc(x-3,y-3,r*.62,3.4,5.4);c.strokeStyle='#5a3730';c.lineWidth=5;c.lineCap='round';c.stroke();}}
function danaHead(c,s){
  const sk='#c98a62',sh='#ab6c48';
  fill(c,[[-68,-146],[-74,-72,-50,-28],[-26,3,0,4],[26,3,50,-28],[74,-72,68,-146],[52,-198,0,-198],[-52,-198,-68,-146]],sk);
  c.save();c.globalAlpha=.32;fill(c,[[-50,-30],[-26,3,0,4],[26,3,50,-30],[24,-10,0,-9],[-24,-10,-50,-30]],sh);c.restore();
  ell(c,-42,-62,16,9,'rgba(205,60,75,.28)',-.3);ell(c,42,-62,16,9,'rgba(205,60,75,.28)',.3);
  // fringe
  for(const[x,y,r]of[[-58,-182,26],[-26,-200,28],[10,-206,28],[44,-194,27],[66,-168,22],[-72,-154,18]])ell(c,x,y,r,r,'#332019');
  for(const[x,y,r]of[[-58,-182,26],[-26,-200,28],[10,-206,28],[44,-194,27]]){c.beginPath();c.arc(x,y,r*.6,3.5,5.6);c.strokeStyle='#66402f';c.lineWidth=4.5;c.lineCap='round';c.stroke();}
  const b=s.brow*7;c.strokeStyle='#2b1a18';c.lineCap='round';c.lineWidth=6;c.beginPath();c.moveTo(-50,-126-b);c.quadraticCurveTo(-34,-140-b,-15,-130-b*.6);c.stroke();c.beginPath();c.moveTo(50,-126-b);c.quadraticCurveTo(34,-140-b,15,-130-b*.6);c.stroke();
  ell(c,-32,-113,17,9,'rgba(31,140,150,.38)');ell(c,32,-113,17,9,'rgba(31,140,150,.38)');
  eye(c,-32,-106,s.bl,s.gx,s.gy,'#5b3a22',-1);eye(c,32,-106,s.bl,s.gx,s.gy,'#5b3a22',1);
  c.strokeStyle='#94583a';c.lineWidth=3.5;c.beginPath();c.moveTo(4,-94);c.quadraticCurveTo(12,-70,8,-66);c.quadraticCurveTo(0,-60,-8,-66);c.stroke();
  mouth(c,0,-36,s.o,24,'#b3263a',s.r);
  c.strokeStyle='#f0c448';c.lineWidth=5;for(const k of[-1,1]){c.beginPath();c.arc(k*76,-52,17,0,7);c.stroke();}
}
const BC={};
function bodyC(who){if(BC[who])return BC[who];const k=document.createElement('canvas');k.width=1100;k.height=1000;const c=k.getContext('2d');c.scale(2,2);c.translate(275,70);who==='R'?rayBody(c):danaBody(c);return BC[who]=k;}
function host(c,who,x,y,sc,s){ // x,y = chin position
  c.save();c.translate(x,y);c.scale(sc,sc);
  if(who==='D'){c.save();c.translate(s.dx*.8,s.dy*.8);c.rotate(s.rot);danaBack(c);c.restore();}
  c.drawImage(bodyC(who),-275,-70+s.br,550,500);
  c.save();c.translate(s.dx,s.dy);c.rotate(s.rot);who==='R'?rayHead(c,s):danaHead(c,s);c.restore();c.restore();}
