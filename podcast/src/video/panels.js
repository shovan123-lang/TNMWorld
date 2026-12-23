// Panel graphics, drawn in a 1920x880 space. T = seconds since the panel came up; X = {step, span, tl}
const NAVY='#0e1424',RED='#b21c22',GOLD='#f0c448',TEAL='#1a9c96',PAPER='#f4efe2',DIM='#8d95a8';
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),eo=v=>1-Math.pow(1-clamp(v),3),io=v=>{v=clamp(v);return v*v*(3-2*v);};
const I={};
function txt(c,s,x,y,f,col,al='left',maxw){c.font=f;c.fillStyle=col;c.textAlign=al;c.textBaseline='alphabetic';
  if(maxw){const w=c.measureText(s).width;if(w>maxw){c.save();c.translate(x,y);c.scale(maxw/w,1);c.fillText(s,0,0);c.restore();return maxw;}}
  c.fillText(s,x,y);return c.measureText(s).width;}
const AN=n=>n+'px Anton',BC_=(n,w=700)=>w+' '+n+'px BarlowC',IN=(n,w=700)=>w+' '+n+'px InterV';
function wrap(c,s,f,w){c.font=f;const o=[];let l='';for(const k of s.split(' ')){const t=l?l+' '+k:k;if(c.measureText(t).width>w&&l){o.push(l);l=k;}else l=t;}o.push(l);return o;}
function para(c,s,x,y,f,col,w,lh,al='left'){const L=wrap(c,s,f,w);L.forEach((l,i)=>txt(c,l,x,y+i*lh,f,col,al));return L.length;}
let BG={};
function bg(c,kind='navy'){if(!BG[kind]){const k=document.createElement('canvas');k.width=1920;k.height=880;const d=k.getContext('2d');
  const g=d.createRadialGradient(960,360,100,960,440,1200);const P={navy:['#1f2b4d','#0b1020'],red:['#5a1216','#16080c'],split:['#1f2b4d','#0b1020']}[kind];g.addColorStop(0,P[0]);g.addColorStop(1,P[1]);d.fillStyle=g;d.fillRect(0,0,1920,880);
  if(kind==='split'){d.fillStyle='#6d1317';poly(d,[[0,0],[1010,0],[910,880],[0,880]]);d.fill();d.fillStyle='#15335f';poly(d,[[1010,0],[1920,0],[1920,880],[910,880]]);d.fill();
    const s=d.createLinearGradient(0,0,0,880);s.addColorStop(0,'rgba(0,0,0,0)');s.addColorStop(1,'rgba(0,0,0,.55)');d.fillStyle=s;d.fillRect(0,0,1920,880);}
  // ring-rope lines
  d.globalAlpha=.10;d.fillStyle='#fff';for(const y of[250,440,630])d.fillRect(0,y,1920,5);
  d.globalAlpha=.05;for(let i=-5;i<24;i++){poly(d,[[i*100,0],[i*100+36,0],[i*100-160,880],[i*100-196,880]]);d.fill();}
  BG[kind]=k;}c.drawImage(BG[kind],0,0);}
function photo(c,k,x,y,w,h,edge){c.fillStyle=edge||GOLD;c.fillRect(x-7,y-7,w+14,h+14);const m=I[k];const r=w/h,ir=m.width/m.height;let sw=m.width,sh=m.height,sx=0,sy=0;if(ir>r){sw=sh*r;sx=(m.width-sw)/2;}else{sh=sw/r;sy=Math.min(m.height-sh,(m.height-sh)*.25);}c.drawImage(m,sx,sy,sw,sh,x,y,w,h);}
const head=(c,a,b)=>{c.fillStyle=RED;c.fillRect(0,54,30,92);const w=txt(c,a,64,134,AN(88),'#fff');if(b)txt(c,b,64+w+34,132,BC_(44,600),GOLD);};

const VS={
 'vs-hogan':{t:'WWF CHAMPIONSHIP',b:'wwf-world-heavyweight',l:['hogan'],r:['sid'],ln:'HULK HOGAN',rn:'SID JUSTICE',ls:'Champion',rs:'with Harvey Wippleman'},
 'vs-perfect':{t:'INTERCONTINENTAL CHAMPIONSHIP',b:'wwf-intercontinental',l:['perfect'],r:['tito'],ln:'MR. PERFECT',rn:'TITO SANTANA',ls:'Champion, with Bobby Heenan',rs:'Six straight over the Mountie'},
 'vs-lod':{t:'WORLD TAG TEAM CHAMPIONSHIP',b:'wwf-world-tag-team',l:['hawk','animal'],r:['knobbs','sags'],ln:'LEGION OF DOOM',rn:'NASTY BOYS',ls:'Champions since July 20',rs:'with Jimmy Hart'},
 'vs-piper':{t:'THE MILLION DOLLAR FIGHT',b:'wwf-million-dollar',l:['dibiase'],r:['piper'],ln:'TED DIBIASE',rn:'RODDY PIPER',ls:'The Million Dollar Man',rs:'Rowdy, and looking for him'},
 'vs-hair':{t:'HAIR VS. HAIR & BEARD',l:['beefcake'],r:['skinner'],ln:'BRUTUS BEEFCAKE',rn:'SKINNER',ls:'with Ricky Steamboat',rs:'Ten straight singles wins'},
 'vs-jail':{t:'JAILHOUSE MATCH',l:['bossman'],r:['mountie'],ln:'BIG BOSS MAN',rn:'THE MOUNTIE',ls:'Out since July 25, left knee',rs:'with Jimmy Hart',k:'LOSER SPENDS THE NIGHT BEHIND BARS'},
 'vs-six':{t:'SIX-MAN TAG',l:['slaughter','mustafa','warlord'],r:['duggan','davey','bravo'],ln:"SLAUGHTER'S ARMY",rn:"DUGGAN'S SQUAD",ls:'Sgt. Slaughter, Col. Mustafa, Warlord',rs:'Duggan, British Bulldog, Dino Bravo'}};
function vs(c,k,T){const v=VS[k];bg(c,'split');const e=eo(T/.55);
  const side=(a,dir)=>{const n=a.length,w=n===1?430:n===2?330:248,h=n===1?530:n===2?430:330,gap=26,tw=n*w+(n-1)*gap,cx=dir<0?(n>1?440:480):(n>1?1480:1440),y=150+(530-h)/2;
    a.forEach((p,i)=>photo(c,p,cx-tw/2+i*(w+gap)+dir*(1-e)*900,y,w,h,'#fff'));};
  side(v.l,-1);side(v.r,1);
  const q=eo((T-.4)/.4);
  c.fillStyle='#0b0f1c';c.fillRect(0,0,1920,104);c.fillStyle=GOLD;c.fillRect(0,104,1920,6);txt(c,v.t,960,82,AN(70),GOLD,'center',1700);
  c.globalAlpha=q;const s=1+(1-q)*1.6;c.save();c.translate(960,v.b?500:430);c.scale(s,s);
  c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=24;txt(c,'VS.',0,70,AN(170),'#fff','center');c.restore();
  if(v.b){const m=I[v.b],w=k==='vs-lod'?270:330,h=w*m.height/m.width;c.drawImage(m,960-w/2,240-h/2+20,w,h);}
  const L=eo((T-.55)/.4);c.globalAlpha=L;
  c.fillStyle='#fff';c.fillRect(0,730,1920,150);c.fillStyle=GOLD;c.fillRect(0,722,1920,8);
  txt(c,v.ln,480,814,AN(78),'#7a1418','center',800);txt(c,v.rn,1440,814,AN(78),'#15335f','center',800);
  txt(c,v.ls,480,860,BC_(36,600),'#3a4152','center',500);txt(c,v.rs,1440,860,BC_(36,600),'#3a4152','center',500);c.globalAlpha=1;}

const WK=[['JULY 7','VANCOUVER','sid','Sid saves Hogan, then stares at the belt','Aired July 13'],['JULY 14','WRESTLEFEST','hogan','Sid powerbombs the champion','St. Louis, 51,357'],['JULY 20','PHILADELPHIA','hawk','LOD win the tag titles in 55:59','And Heenan says "anybody"'],['JULY 27-29','SUPERSTARS','bossman','The Boss Man gets his Jailhouse Match','Superstars, Prime Time'],['AUG 3-4','THE SIGNING','piper','Hogan-Sid and Piper-DiBiase are made','Virgil is out'],['AUG 10-12','THE RUSH','beefcake','Nastys, Tito and a haircut','Three matches in three days']];
function weeks(c,step,T){bg(c);head(c,'SIX WEEKS TO THE GARDEN','July 2 to August 13, 1991');
  WK.forEach((w,i)=>{const x=50+i*305,W=285,y=190,H=640,on=i<step,act=i===step-1;const a=on?(act?eo(T/.45):1):eo((T-.1*i)/.4);
    c.save();if(on&&act){c.translate(0,(1-a)*60);}
    c.globalAlpha=on?1:a;c.fillStyle=on?PAPER:'rgba(255,255,255,.07)';c.fillRect(x,y,W,H);c.fillStyle=act?RED:on?'#26345c':'rgba(255,255,255,.16)';c.fillRect(x,y,W,74);
    txt(c,'WEEK '+(i+1),x+W/2,y+56,AN(48),on?'#fff':'rgba(255,255,255,.75)','center');
    if(on){photo(c,w[2],x+20,y+94,W-40,236,act?GOLD:'#26345c');txt(c,w[0],x+20,y+388,BC_(38,700),RED,'left',W-40);
      para(c,w[3],x+20,y+434,'600 38px BarlowC','#161c2e',W-36,40);txt(c,w[4],x+20,y+620,BC_(27,500),'#59617a','left',W-40);}
    else txt(c,'?',x+W/2,y+430,AN(220),'rgba(255,255,255,.13)','center');
    c.restore();c.globalAlpha=1;});}

const BT={
 'beats-hogan':{h:'HOGAN vs. SID',s:'How we got here',p:['sid','wippleman'],r:[['JUL 7','Sid makes the save in Vancouver and stares at the belt'],['JUL 14','WrestleFest: powerbombs for Hogan and Duggan'],['JUL 20','Philadelphia: Sid refuses the tag for 15 minutes'],['JUL 27','"Tunney... one week."'],['AUG 3','Signed. Sid says nothing. Hogan snaps the pen']]},
 'beats-perfect':{h:'TWO SUMMERS',s:'Since WrestleFest',p:['tito','perfect'],r:[['TITO','Beat the Mountie in the best match at WrestleFest, ***3/4'],['TITO','Beat the Warlord on Superstars, July 20'],['TITO','Beat Rick Martel at the Spectrum, ****1/4'],['TITO','Six straight over the Mountie, August 1 to 12'],['PERFECT','Eight title defenses, and he still has the belt']]},
 'beats-piper':{h:'THE MILLION DOLLAR BELT',s:'Who had it, who has it',p:['dibiase','piper'],r:[['JUL 14','Virgil steals the belt at WrestleFest. Piper makes the save'],['JUL 20','Virgil and Piper beat Money Inc. at the Spectrum'],['AUG 2','Virgil walks out after Long Island'],['AUG 3','The Beverlys jump him in an Indianapolis parking lot'],['AUG 4','DiBiase has the belt. Piper has DiBiase']]},
 'beats-hair':{h:'THE PROMISE',s:'It started with a knee',p:['steamboat','skinner'],r:[['JUL 5','Des Moines: Skinner beats Steamboat, whose knee gives out'],['JUL 14','WrestleFest: "He\'s mine," says the Dragon'],['AUG 3','Surgery. Steamboat is out until the spring'],['AUG 4','Barber Shop: Beefcake takes on the promise'],['AUG 11','Skinner, a barber chair and Beefcake\'s own shears']]},
 'beats-jail':{h:'COPS AND ROBBERS',s:'The case against the Mountie',p:['bossman','mountie'],r:[['JUL 8','Calgary: handcuffs the Boss Man to the ropes'],['JUL 14','WrestleFest: the shock stick to the ribs'],['JUL 20','Philadelphia: sees the Boss Man, and runs'],['JUL 25','Amarillo: the Boss Man\'s left knee goes'],['JUL 29','Prime Time: the Mountie accepts']]},
 'beats-jake':{h:'ABOUT JAKE...',s:'All of this was on camera',p:['jake','savage'],r:[['JUL 14','WrestleFest: very late to save the Warrior from the casket'],['JUL 20','Philadelphia: a nod to Paul Bearer and the urn'],['AUG 4','A hallway talk with Miss Elizabeth'],['AUG 11','On the wedding: he\'ll be there'],['AUG 12','Savage calls him "a class act"']]}};
function beats(c,k,T,X){const b=BT[k];bg(c);head(c,b.h,b.s);const n=b.p.length;
  b.p.forEach((p,i)=>{const e=eo((T-.1*i)/.5);photo(c,p,70-(1-e)*600,200+i*325,240,300,i?'#fff':GOLD);});
  const sp=clamp(X.span*.72,3,22)/b.r.length;
  b.r.forEach((r,i)=>{const e=eo((T-.25-i*sp)/.4);if(e<=0)return;const y=196+i*128;c.globalAlpha=e;const dx=(1-e)*120;
    c.fillStyle='rgba(255,255,255,.09)';c.fillRect(360+dx,y,1500,112);c.fillStyle=i===b.r.length-1?GOLD:RED;c.fillRect(360+dx,y,226,112);
    txt(c,r[0],473+dx,y+76,AN(52),i===b.r.length-1?'#161c2e':'#fff','center',206);txt(c,r[1],618+dx,y+74,BC_(52,600),'#fff','left',1215);c.globalAlpha=1;});}

const SIDM=[['Big Boss Man, Dayton','7/19',1071,1],['Bushwhacker Luke, San Francisco','7/26',183],['Koko B. Ware, Rosemont','7/27',189],['Jerry Simmons, Worcester','7/29',153],['Jimmy Snuka, Portland','7/30',345],['Brooklyn Brawler, Long Island','8/2',251],['Brooklyn Brawler, Rockford','8/8',247],['Jimmy Snuka, Los Angeles','8/9',312],['Koko B. Ware, Albuquerque','8/10',304]];
function statSid(c,T){bg(c);head(c,"SID'S SINGLES MATCHES",'Since WrestleFest, by length');photo(c,'sid',70,214,300,375,GOLD);
  txt(c,'ONE',220,690,AN(96),GOLD,'center');txt(c,'over six minutes',220,742,BC_(44,600),'#fff','center');
  const x0=930,mx=800;SIDM.forEach((m,i)=>{const y=196+i*70,e=eo((T-.4-i*.12)/.7);txt(c,m[0],880,y+40,BC_(38,600),m[3]?'#fff':'#c9cfdd','right');
    c.fillStyle=m[3]?GOLD:'#5f7fbf';c.fillRect(x0,y+6,Math.max(4,mx*m[2]/1071*e),46);
    if(e>.6)txt(c,`${Math.floor(m[2]/60)}:${String(m[2]%60).padStart(2,'0')}`,x0+mx*m[2]/1071*e+14,y+42,BC_(38,700),'#fff');});
  c.fillStyle='rgba(255,255,255,.35)';c.fillRect(x0-3,196,3,634);
  c.globalAlpha=eo((T-1.6)/.5);txt(c,'Boss Man by disqualification, *1/4',x0+mx,286,BC_(34,600),GOLD,'right');c.globalAlpha=1;}
function statLod(c,T){bg(c,'red');head(c,'THE DEATH MATCH','The Spectrum, Philadelphia, July 20');
  const m=Math.min(3359,Math.floor(eo(T/1.6)*3359));txt(c,`${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`,960,390,AN(250),'#fff','center');
  const row=(y,n,k,names,col,note)=>{photo(c,k[0],80,y,150,188,'#fff');photo(c,k[1],260,y,150,188,'#fff');txt(c,names,450,y+70,AN(60),'#fff');
    for(let i=0;i<7;i++){const x=480+i*96,on=i<n,e=eo((T-.8-i*.25)/.3);c.beginPath();c.arc(x,y+130,34,0,7);c.fillStyle='rgba(255,255,255,.13)';c.fill();if(on&&e>0){c.beginPath();c.arc(x,y+130,34*e,0,7);c.fillStyle=col;c.fill();}}
    txt(c,String(n),1300,y+176,AN(200),col,'center');txt(c,note[0],1420,y+88,BC_(46,700),'#fff');txt(c,note[1],1420,y+144,BC_(42,500),'#e8c9c4');};
  row(430,7,['hawk','animal'],'LEGION OF DOOM',GOLD,['Hawk took all seven','Two by DQ: the megaphone']);row(652,4,['knobbs','sags'],'NASTY BOYS','#fff',['Knobbs kept them alive','with the running powerslam']);}
const DM=[['7/28','New Haven','Duggan by DQ','1/4*'],['7/31','Scranton','Mustafa by count-out','-1/4*'],['8/1','Hershey','Duggan by DQ','-1/2*'],['8/2','Long Island','Double count-out','DUD'],['8/3','Indianapolis','Mustafa, clothesline','DUD'],['8/4','Pensacola','Duggan, clothesline','3/4*'],['8/8','Rockford','Duggan, three-point stance','****1/4']];
function statDug(c,T,X){bg(c);head(c,'DUGGAN vs. MUSTAFA','Six matches in eight days');photo(c,'duggan',70,200,240,300);photo(c,'mustafa',70,526,240,300,'#fff');
  DM.forEach((r,i)=>{const last=i===6;const e=eo((T-.4-i*.35-(last?X.span*.42:0))/.35);if(e<=0)return;c.globalAlpha=e;const y=194+i*91+(last?10:0);c.fillStyle=last?GOLD:'rgba(255,255,255,.09)';c.fillRect(360,y,1500,80);const k=last?'#161c2e':'#fff';
    txt(c,r[0],390,y+57,AN(46),last?k:GOLD);txt(c,r[1],530,y+56,BC_(48,700),k);txt(c,r[2],910,y+56,BC_(46,500),last?k:'#d6dae6');txt(c,r[3],1830,y+58,AN(50),k,'right');c.globalAlpha=1;});}
function legdrops(c,T){bg(c,'red');head(c,'IT TOOK TWO','Hogan\'s leg drop, last week');photo(c,'hogan',70,214,420,525,GOLD);txt(c,'2',760,700,AN(560),GOLD,'center');
  [['SGT. SLAUGHTER','Pensacola, August 4','Kicked out of the first. Pinned at 16:49'],['GENICHIRO TENRYU','Yokohama, August 9','Kicked out of the first. Pinned at 16:00']].forEach((r,i)=>{const e=eo((T-.5-i*1.6)/.5);c.globalAlpha=e;const y=230+i*270;c.fillStyle='rgba(0,0,0,.35)';c.fillRect(1000,y,860,236);c.fillStyle=GOLD;c.fillRect(1000,y,10,236);
    txt(c,r[0],1044,y+92,AN(74),'#fff','left',780);txt(c,r[1],1044,y+148,BC_(46,600),GOLD);txt(c,r[2],1044,y+204,BC_(42,500),'#f0d9d5','left',780);c.globalAlpha=1;});}
const QT={'quote-hart':['hart','How come you\'re sweating?','Jimmy Hart, to Bobby Heenan','Prime Time Wrestling, August 12'],
 'quote-dibiase':['dibiase','Some very enterprising young men in Indianapolis named their price, and I paid it. Piper, you\'re next.','Ted DiBiase','Wrestling Challenge, August 4'],
 'quote-beefcake':['beefcake','You took my hair. At SummerSlam I take yours, and that beard too.','Brutus Beefcake','Prime Time Wrestling, August 12'],
 'quote-jake':['jake','Do you like surprises, Elizabeth? The best gifts are the ones you never see coming.','Jake Roberts, to Miss Elizabeth','Wrestling Challenge, August 4']};
function quote(c,k,T){const q=QT[k];bg(c);const e=eo(T/.5);photo(c,q[0],90-(1-e)*700,110,528,660,GOLD);c.fillStyle=RED;c.fillRect(700,110,1130,14);
  txt(c,'\u201C',690,330,AN(300),RED);const sz=q[1].length<40?130:q[1].length<70?104:84,L=wrap(c,q[1],AN(sz),1100);const y0=Math.max(300,430-L.length*sz*.32);
  L.forEach((l,i)=>{c.globalAlpha=eo((T-.4-i*.35)/.4);txt(c,l,720,y0+i*sz*1.24,AN(sz),'#fff');});c.globalAlpha=1;
  txt(c,q[2],720,730,BC_(56,700),GOLD);txt(c,q[3],720,784,BC_(44,500),'#c9cfdd');}
function pen(c,T,X){bg(c);head(c,'AFTER THE SIGNING','Shown on All American, August 4');
  // contract
  c.save();c.translate(560,520);c.rotate(-.06);c.fillStyle='rgba(0,0,0,.4)';c.fillRect(-318,-290,660,610);c.fillStyle=PAPER;c.fillRect(-330,-300,660,610);txt(c,'CHAMPIONSHIP MATCH',0,-216,AN(60),'#161c2e','center');txt(c,'Hulk Hogan vs. Sid Justice',0,-158,BC_(48,700),RED,'center');
  c.fillStyle='#b9b2a0';for(let i=0;i<6;i++)c.fillRect(-270,-110+i*38,i===5?330:540,8);c.fillStyle='#161c2e';c.fillRect(-270,220,240,4);c.fillRect(30,220,240,4);
  c.strokeStyle='#1c3f8f';c.lineWidth=7;c.lineCap='round';c.lineJoin='round';poly(c,[[-250,206],[-230,140,-196,150],[-170,170,-214,190],[-160,206,-140,166],[-128,210,-104,168],[-96,214,-60,176]],false);c.stroke();
  txt(c,'S. Justice',-270,258,BC_(32,500),'#59617a');txt(c,'H. Hogan',30,258,BC_(32,500),'#59617a');poly(c,[[50,208],[80,120,86,206],[96,150,120,160],[140,220,170,160],[190,200,250,168]],false);c.stroke();c.restore();
  // pen, snapping when the line gets there
  const sT=Math.max(1.2,X.snap||6),b=clamp((T-sT)/.35),e=eo(b);
  const half=(s)=>{c.save();c.translate(1400+s*e*110,470-e*50);c.rotate(-.5+s*e*.42);c.scale(1.5,1.5);
    if(s<0){c.fillStyle='#161c2e';c.fillRect(-250,-20,250-6*e,40);c.fillStyle='#d8b23c';c.fillRect(-96,-20,18,40);poly(c,[[-250,-20],[-312,0],[-250,20]]);c.fillStyle='#d8b23c';c.fill();}
    else{c.fillStyle='#161c2e';c.fillRect(6*e,-20,230-6*e,40);ell(c,230,0,14,20,'#161c2e');c.fillStyle='#d8b23c';c.fillRect(60,-30,150,8);c.fillRect(200,-30,10,16);}
    c.fillStyle='rgba(255,255,255,.25)';c.fillRect(s<0?-240:12,-14,220,6);
    if(b>0){c.fillStyle='#161c2e';poly(c,s<0?[[-8,-20],[8,-8],[-6,2],[10,12],[-8,20]]:[[8,-20],[-8,-6],[6,4],[-10,12],[8,20]]);c.fill();}c.restore();};
  half(-1);half(1);
  if(b>0&&b<1){c.globalAlpha=1-b;c.fillStyle='#fff';c.beginPath();for(let i=0;i<16;i++){const r=(i%2?70:240)*(.5+b);c.lineTo(1400+Math.cos(i*Math.PI/8)*r,460+Math.sin(i*Math.PI/8)*r);}c.fill();c.globalAlpha=1;}
  if(b>0){c.globalAlpha=e;txt(c,'SNAP',1400,790,AN(150),GOLD,'center');c.globalAlpha=1;}}
function wedding(c,T){bg(c,'red');const e=eo(T/.6);photo(c,'savage',150-(1-e)*700,130,480,600,GOLD);
  c.fillStyle='rgba(0,0,0,.35)';c.fillRect(772,102,1010,690);c.fillStyle=PAPER;c.fillRect(760,90,1010,690);c.strokeStyle='#c39a2c';c.lineWidth=5;c.strokeRect(786,116,958,638);c.lineWidth=2;c.strokeRect(798,128,934,614);
  const p=(s,y,f,k)=>txt(c,s,1265,y,f,k,'center',880);p('You are invited to the wedding of',220,BC_(46,500),'#59617a');p('RANDY SAVAGE',340,AN(108),RED);p('&',410,BC_(60,600),'#c39a2c');p('MISS ELIZABETH',530,AN(108),RED);p('SummerSlam',610,BC_(60,700),'#161c2e');p('Sunday, August 25, 1991, Madison Square Garden',664,BC_(42,500),'#59617a');
  c.lineWidth=9;c.strokeStyle='#d8b23c';c.beginPath();c.arc(1248,706,20,0,7);c.stroke();c.beginPath();c.arc(1280,706,20,0,7);c.stroke();}
function missing(c,T){bg(c);head(c,'NOT ON THE CARD','As of August 13');
  const card=(x,ps,n,l,d)=>{const e=eo((T-d)/.5);c.globalAlpha=e;c.fillStyle='rgba(255,255,255,.08)';c.fillRect(x,196,870,640);const w=ps.length===2?300:320,h=w*1.18;const tw=ps.length*w+(ps.length-1)*30;ps.forEach((p,i)=>photo(c,p,x+435-tw/2+i*(w+30),226,w,h,'#fff'));
    txt(c,n,x+435,694,AN(78),'#fff','center');l.forEach((s,i)=>txt(c,s,x+435,752+i*50,BC_(42,500),i?GOLD:'#d6dae6','center',820));c.globalAlpha=1;};
  card(70,['michaels','jannetty'],'THE ROCKERS',['Michaels poses. Douglas raises Jannetty\'s hand.','No match signed'],.1);card(980,['taker'],'THE UNDERTAKER',['Beat the Ultimate Warrior at WrestleFest.','No match signed'],.35);}
const PK=[['Slaughter\'s army vs. Duggan\'s squad','Six-man','DUGGAN\'S SQUAD','THE ARMY'],['Big Boss Man vs. the Mountie','Jailhouse','BOSS MAN','BOSS MAN'],['Brutus Beefcake vs. Skinner','Hair vs. hair & beard','SKINNER','BEEFCAKE'],['Ted DiBiase vs. Roddy Piper','Grudge match','PIPER','DIBIASE'],['Legion of Doom vs. Nasty Boys','Tag titles','LEGION OF DOOM','NASTY BOYS'],['Mr. Perfect vs. Tito Santana','Intercontinental title','TITO','PERFECT'],['Hulk Hogan vs. Sid Justice','WWF title','HOGAN','SID']];
function picks(c,step,T,X){bg(c);head(c,'THE PICKS',step>6?'They agreed on one':'On the record');
  txt(c,'RAY',1240,150,AN(64),GOLD,'center');txt(c,'DANA',1650,150,AN(64),'#4fd0c8','center');
  PK.forEach((r,i)=>{const y=172+i*94,act=i===step;c.fillStyle=act?'rgba(240,196,72,.20)':'rgba(255,255,255,.08)';c.fillRect(50,y,1820,84);if(act){c.fillStyle=GOLD;c.fillRect(50,y,12,84);}
    const dim=i>step?.45:1;c.globalAlpha=dim;txt(c,r[0],86,y+48,BC_(46,700),'#fff','left',900);txt(c,r[1],86,y+75,BC_(29,500),'#c9cfdd');c.globalAlpha=1;
    const cell=(x,s,col,ink,at)=>{const e=i<step?1:i>step?0:eo((X.now-at)/.35);if(e<=0)return;c.save();c.translate(x,y+42);const k=1+(1-e)*.5;c.scale(k,k);c.globalAlpha=e;c.fillStyle=col;c.fillRect(-190,-36,380,72);txt(c,s,0,20,AN(48),ink,'center',356);c.restore();c.globalAlpha=1;};
    cell(1240,r[2],GOLD,'#161c2e',X.rAt);cell(1650,r[3],TEAL,'#fff',X.dAt);});}
function title(c,T,end){bg(c,'red');const e=eo(T/.7);photo(c,'hogan',90-(1-e)*600,170,416,520,'#fff');photo(c,'sid',1414+(1-e)*600,170,416,520,'#fff');
  txt(c,'THE ROAD TO',960,270,AN(96),'#fff','center');c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=18;txt(c,'SUMMERSLAM',960,460,AN(178),GOLD,'center',770);c.shadowBlur=0;
  c.fillStyle='#fff';c.fillRect(580,500,760,6);txt(c,'Sunday, August 25, 1991',960,570,BC_(60,700),'#fff','center');txt(c,'Madison Square Garden, New York',960,626,BC_(46,500),'#f0d9d5','center');
  c.fillStyle='#0b0f1c';c.fillRect(760,662,400,76);txt(c,'12 DAYS AWAY',960,719,AN(54),GOLD,'center');}
function endcard(c,T){bg(c);const n=[['WWF TITLE','Hulk Hogan vs. Sid Justice'],['INTERCONTINENTAL','Mr. Perfect vs. Tito Santana'],['TAG TITLES','Legion of Doom vs. Nasty Boys'],['GRUDGE','Ted DiBiase vs. Roddy Piper'],['HAIR vs. HAIR & BEARD','Brutus Beefcake vs. Skinner'],['JAILHOUSE','Big Boss Man vs. the Mountie'],['SIX-MAN','Slaughter\'s army vs. Duggan\'s squad'],['THE WEDDING','Randy Savage & Miss Elizabeth']];
  txt(c,'SUMMERSLAM',70,190,AN(150),GOLD);txt(c,'Sunday, August 25, 1991',930,120,BC_(58,700),'#fff');txt(c,'Madison Square Garden',930,182,BC_(50,500),'#c9cfdd');
  n.forEach((r,i)=>{const e=eo((T-.4-i*.35)/.4);if(e<=0)return;c.globalAlpha=e;const y=226+i*78;c.fillStyle='rgba(255,255,255,.08)';c.fillRect(70,y,1780,68);txt(c,r[0],100,y+49,AN(40),i===7?'#4fd0c8':GOLD);txt(c,r[1],560,y+50,BC_(50,700),'#fff');c.globalAlpha=1;});}
function panel(c,k,T,X){c.save();
  if(VS[k])vs(c,k,T);else if(BT[k])beats(c,k,T,X);else if(QT[k])quote(c,k,T);else({weeks:()=>weeks(c,X.step,T),'stat-sid':()=>statSid(c,T),'stat-lod':()=>statLod(c,T),'stat-duggan':()=>statDug(c,T,X),legdrops:()=>legdrops(c,T),pen:()=>pen(c,T,X),wedding:()=>wedding(c,T),missing:()=>missing(c,T),picks:()=>picks(c,X.step,T,X),title:()=>title(c,T),end:()=>endcard(c,T)}[k])();c.restore();}
