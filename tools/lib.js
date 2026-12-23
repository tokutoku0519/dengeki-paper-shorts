const {createCanvas,loadImage}=require('@napi-rs/canvas');
const W=1080,H=1920,G='#ffc928',WH='#ffffff',NV='#0d1726',BL='#4fb3ff',RD='#ff4d4d',GY='#8fa1b8',PN='#17263c',GR='#5fd38a';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const ez=x=>{x=cl(x);return x*x*(3-2*x)};
const p=(t,a,d)=>ez((t-a)/d);
const pop=x=>{x=cl(x);const s=1.7;const y=x-1;return x<=0?0:1+(s+1)*y*y*y+s*y*y};
const mix=(a,b,k)=>a+(b-a)*k;
const F=(s,w=900)=>`${w} ${s}px "Noto Sans CJK JP"`;
function T(c,s,x,y,sz,col=WH,o={}){c.font=F(sz,o.w||900);c.textAlign=o.a||'center';c.textBaseline='middle';
  if(o.st!==0){c.lineJoin='round';c.lineWidth=o.st||sz*.16;c.strokeStyle=o.sc||'rgba(6,12,22,.85)';c.strokeText(s,x,y)}c.fillStyle=col;c.fillText(s,x,y)}
function rr(c,x,y,w,h,r,f,s,lw=4){c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=lw;c.stroke()}}
function ci(c,x,y,r,f,s,lw=4){c.beginPath();c.arc(x,y,Math.max(0,r),0,7);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=lw;c.stroke()}}
function el(c,x,y,a,b,f,rot=0){c.beginPath();c.ellipse(x,y,a,b,rot,0,7);c.fillStyle=f;c.fill()}
function ln(c,pts,col,lw=6,o={}){c.beginPath();pts.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));if(o.close)c.closePath();c.lineCap='round';c.lineJoin='round';if(o.fill){c.fillStyle=o.fill;c.fill()}if(col){c.strokeStyle=col;c.lineWidth=lw;c.stroke()}}
function at(c,x,y,s,fn,rot=0,al=1){if(s<=0.001||al<=0.003)return;c.save();c.translate(x,y);if(rot)c.rotate(rot);c.scale(s,s);c.globalAlpha*=al;fn();c.restore()}
function al(c,a,fn){if(a<=.003)return;c.save();c.globalAlpha*=cl(a);fn();c.restore()}
function bolt(c,x,y,s,f=G,st='#1a1200'){at(c,x,y,s,()=>ln(c,[[12,-60],[-34,10],[-6,10],[-16,60],[34,-14],[6,-14]],st,st?9:0,{close:1,fill:f}))}
function arrow(c,x1,y1,x2,y2,col=G,lw=12,k=1){x2=mix(x1,x2,k);y2=mix(y1,y2,k);if(k<.05)return;const a=Math.atan2(y2-y1,x2-x1),h=lw*2.6;ln(c,[[x1,y1],[x2-Math.cos(a)*h*.7,y2-Math.sin(a)*h*.7]],col,lw);
  ln(c,[[x2,y2],[x2-h*Math.cos(a-.5),y2-h*Math.sin(a-.5)],[x2-h*Math.cos(a+.5),y2-h*Math.sin(a+.5)]],col,3,{close:1,fill:col})}
function cross(c,x,y,s,col=RD){ln(c,[[x-s,y-s],[x+s,y+s]],col,s*.42);ln(c,[[x+s,y-s],[x-s,y+s]],col,s*.42)}
function check(c,x,y,s,col=GR){ln(c,[[x-s,y],[x-s*.25,y+s*.7],[x+s,y-s*.75]],col,s*.42)}
function tag(c,s,x,y,sz=40,o={}){c.font=F(sz);const w=c.measureText(s).width+sz*1.1,h=sz*1.7;const x0=o.a=='left'?x:x-w/2;rr(c,x0,y-h/2,w,h,o.r??12,o.f||'rgba(10,18,32,.9)',o.s===0?null:(o.s||G),4);T(c,s,x0+w/2,y+1,sz,o.c||WH,{st:0});return w}
function bg(c,a='#1b2f4d',b='#0a1220'){const g=c.createRadialGradient(540,760,80,540,860,1250);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H)}
function photo(c,im,cx,cy,z,dim=0){// cx,cy=画像内の注目点(0-1) を画面(540,800)へ
  const s=Math.max(H/im.height,W/im.width)*z;let x=540-cx*im.width*s,y=800-cy*im.height*s;x=cl(x,W-im.width*s,0);y=cl(y,H-im.height*s,0);c.drawImage(im,x,y,im.width*s,im.height*s);if(dim){c.fillStyle=`rgba(8,14,26,${dim})`;c.fillRect(0,0,W,H)}}
function pict(c,x,y,s,col,o={}){at(c,x,y,s,()=>{ci(c,0,-34,19,col);c.beginPath();if(o.f){c.moveTo(-13,-11);c.lineTo(13,-11);c.lineTo(31,44);c.lineTo(-31,44);c.closePath()}else c.roundRect(-25,-11,50,57,[20,20,6,6]);c.fillStyle=col;c.fill()})}
// 人物(正面)。原点=おしり位置
function person(c,x,y,s,o={}){const t=o.t||0,m=o.mood||'bored',sk=o.skin||'#f3c9a5',sh=o.shirt||'#e8edf5',hr=o.hair||'#2b2320',pt=o.pants||'#3a5073';
 const j=m=='shock'?Math.sin(t*70)*5:0;at(c,x+j,y,s,()=>{const b=Math.sin(t*1.6)*2;
  if(o.chair!==0){rr(c,-112,-230,224,250,26,'#6b4a2e');rr(c,-96,-214,192,180,18,'#85603d');rr(c,-124,6,248,34,14,'#5a3d25');ln(c,[[-104,40],[-112,205]],'#4b321e',18);ln(c,[[104,40],[112,205]],'#4b321e',18)}
  if(!o.bust){rr(c,-84,-30,78,76,30,pt);rr(c,6,-30,78,76,30,pt);rr(c,-78,20,58,160,20,pt);rr(c,20,20,58,160,20,pt);rr(c,-94,168,80,34,16,'#20242c');rr(c,14,168,80,34,16,'#20242c')}
  rr(c,-88,-216+b,176,212,[62,62,24,24],sh);
  const hd=o.hands||'lap';c.strokeStyle=sh;
  const arm=(sx,pts)=>{ln(c,pts,sh,42);ln(c,pts,'rgba(20,35,60,.10)',42);const e=pts[pts.length-1];ci(c,e[0],e[1],24,sk)};
  if(hd=='lap'){arm(-1,[[-84,-168+b],[-106,-70],[-40,-24]]);arm(1,[[84,-168+b],[106,-70],[40,-24]])}
  if(hd=='press'){arm(-1,[[-84,-168+b],[-106,-70],[-40,-24]]);arm(1,[[84,-168+b],[150,-110],[205,-64+(o.push||0)]])}
  if(hd=='up'){arm(-1,[[-84,-168+b],[-140,-220],[-150,-310]]);arm(1,[[84,-168+b],[140,-220],[150,-310]])}
  if(hd=='think'){arm(-1,[[-84,-168+b],[-106,-70],[-10,-60]]);arm(1,[[84,-168+b],[112,-90],[44,-196]])}
  if(hd=='phone'){arm(-1,[[-84,-168+b],[-100,-80],[-24,-108]]);arm(1,[[84,-168+b],[100,-80],[24,-108]]);rr(c,-30,-168,60,96,10,'#111a28','#8fd0ff',5)}
  rr(c,-24,-250+b,48,54,16,sk);
  // 頭
  c.save();c.translate(0,-300+b);if(m=='bored')c.rotate(Math.sin(t*.9)*.05+.05);
  if(o.f){c.beginPath();c.roundRect(-84,-78,168,190,[80,80,40,40]);c.fillStyle=hr;c.fill()}
  c.beginPath();c.roundRect(-66,-72,132,142,[62,62,58,58]);c.fillStyle=sk;c.fill();ci(c,-68,6,14,sk);ci(c,68,6,14,sk);
  if(m=='shock'){for(let i=0;i<9;i++){const a=-Math.PI+i*Math.PI/8;ln(c,[[Math.cos(a)*58,Math.sin(a)*58-14],[Math.cos(a)*(116+(i%2)*18),Math.sin(a)*(116+(i%2)*18)-14]],hr,24)}}
  c.beginPath();c.moveTo(-72,-6);c.bezierCurveTo(-92,-118,92,-118,72,-6);c.bezierCurveTo(56,-46,20,-52,-8,-44);c.bezierCurveTo(-40,-40,-60,-30,-72,-6);c.fillStyle=hr;c.fill();
  const bl=(t%3.4)<.12;const e='#1e2530';
  if(m=='shock'){ci(c,-26,8,17,'#fff',e,5);ci(c,26,8,17,'#fff',e,5);ci(c,-26,8,5,e);ci(c,26,8,5,e);el(c,0,48,15,19,'#5b1f22')}
  else{if(bl){ln(c,[[-36,10],[-16,10]],e,6);ln(c,[[16,10],[36,10]],e,6)}else{const dx=o.look||0;ci(c,-26+dx,10,8,e);ci(c,26+dx,10,8,e);if(m=='bored'){ln(c,[[-40,-2],[-12,0]],sk,12);ln(c,[[12,0],[40,-2]],sk,12);ln(c,[[-40,2],[-12,3]],e,5);ln(c,[[12,3],[40,2]],e,5)}}
   c.beginPath();if(m=='smile')c.arc(0,30,20,.25,Math.PI-.25);else if(m=='think'||m=='neutral'){c.moveTo(-13,44);c.lineTo(13,42)}else c.arc(0,58,16,Math.PI+.45,-.45);c.strokeStyle='#7a3b33';c.lineWidth=6;c.lineCap='round';c.stroke()}
  c.restore()})}
function room(c,o={}){const f=o.f||1180;c.fillStyle=o.wall||'#24405f';c.fillRect(0,0,W,H);const g=c.createLinearGradient(0,200,0,f);g.addColorStop(0,'rgba(5,12,24,.55)');g.addColorStop(1,'rgba(255,255,255,.05)');c.fillStyle=g;c.fillRect(0,0,W,f);
 c.fillStyle='#111d30';c.fillRect(0,f,W,H-f);c.fillStyle='#35577d';c.fillRect(0,f-20,W,20);
 c.save();c.globalAlpha=.16;const l=c.createRadialGradient(540,330,20,540,700,760);l.addColorStop(0,'#fff6d0');l.addColorStop(1,'rgba(255,246,208,0)');c.fillStyle=l;c.fillRect(0,0,W,H);c.restore();el(c,540,f+110,330,54,'rgba(0,0,0,.28)')}
function clock(c,x,y,r,k,o={}){ci(c,x,y,r+10,'#0d1726');ci(c,x,y,r,'#f4f1e6',o.s||G,r*.09);if(o.arc){c.beginPath();c.moveTo(x,y);c.arc(x,y,r*.86,-Math.PI/2,-Math.PI/2+Math.PI*2*o.arc);c.closePath();c.fillStyle='rgba(255,201,40,.55)';c.fill()}
 for(let i=0;i<12;i++){const a=i*Math.PI/6;ln(c,[[x+Math.cos(a)*r*.8,y+Math.sin(a)*r*.8],[x+Math.cos(a)*r*.9,y+Math.sin(a)*r*.9]],'#33415a',r*.05)}
 const a=-Math.PI/2+k*Math.PI*2;ln(c,[[x,y],[x+Math.cos(a)*r*.72,y+Math.sin(a)*r*.72]],'#c4332f',r*.06);ln(c,[[x,y],[x+r*.38,y-r*.28]],'#1e2a3e',r*.09);ci(c,x,y,r*.08,'#1e2a3e')}
function button(c,x,y,s,push=0,glow=0){at(c,x,y,s,()=>{if(glow){const g=c.createRadialGradient(0,-20,10,0,-20,210);g.addColorStop(0,`rgba(255,201,40,${.75*glow})`);g.addColorStop(1,'rgba(255,201,40,0)');c.fillStyle=g;c.fillRect(-220,-240,440,440)}
 rr(c,-110,0,220,76,16,'#2a3850','#0c1422',6);rr(c,-110,0,220,22,10,'#40557a');el(c,0,8,78,22,'#101a2a');const h=46*(1-push*.7);c.fillStyle='#b32222';c.fillRect(-64,6-h,128,h);el(c,0,6,64,18,'#b32222');el(c,0,6-h,64,18,'#ff4a3d');el(c,-16,2-h,26,6,'rgba(255,255,255,.45)');bolt(c,0,50,.33,G,null)})}
function paper(c,x,y,s,o={}){// 原稿: 幅200 高260
 at(c,x,y,s,()=>{rr(c,-94,-122,200,260,14,'rgba(0,0,0,.35)');rr(c,-100,-130,200,260,14,o.f||'#fbf7ea',o.s,o.lw||6);if(o.band){c.save();c.beginPath();c.roundRect(-100,-130,200,260,14);c.clip();c.fillStyle=o.band;c.fillRect(-100,-130,200,o.bh||64);c.restore();if(o.ic)o.ic()}
 const n=o.n??8,y0=o.band?-44:-100,dy=(o.band?166:220)/8;for(let i=0;i<n;i++){const k=cl((o.k??1)*n-i);if(k>0)ln(c,[[-76,y0+i*dy],[-76+(i%3==2?104:150)*k,y0+i*dy]],o.lc||'#8a93a3',8)}},o.r||0)}
function stars(c,x,y,n,s=1,k=1){for(let i=0;i<5;i++)at(c,x+(i-2)*52*s,y,s,()=>{const q=[];for(let j=0;j<10;j++){const r=j%2?10:23,a=-Math.PI/2+j*Math.PI/5;q.push([Math.cos(a)*r,Math.sin(a)*r])}ln(c,q,null,0,{close:1,fill:i<n*k?G:'#46566f'})})}
function cap(c,s,a){if(!s||a<=0)return;const L=s.split('|');let sz=64;c.font=F(sz);const wd=l=>c.measureText(l.replace(/[\[\]]/g,'')).width;let m=Math.max(...L.map(wd));if(m>960)sz=Math.floor(64*960/m);const lh=sz*1.42,y0=1478-(L.length-1)*lh/2;c.save();c.globalAlpha*=a;let em=false;
 L.forEach((l,i)=>{c.font=F(sz);let x=540-wd(l)/2;for(const q of l.split(/([\[\]])/)){if(q=='['){em=true;continue}if(q==']'){em=false;continue}if(!q)continue;T(c,q,x,y0+i*lh,sz,em?G:WH,{a:'left',st:sz*.2,sc:'#060c16'});c.font=F(sz);x+=c.measureText(q).width}});c.restore()}
function frame(c,V,label,credit){// 固定UI
 const g=c.createLinearGradient(0,0,0,330);g.addColorStop(0,'rgba(8,14,26,.94)');g.addColorStop(.78,'rgba(8,14,26,.80)');g.addColorStop(1,'rgba(8,14,26,0)');c.fillStyle=g;c.fillRect(0,0,W,330);
 c.fillStyle=G;c.fillRect(56,104,10,128);bolt(c,104,126,.36,G,null);T(c,'世界のおもしろ論文',128,126,32,G,{a:'left',st:0});T(c,V.head,86,180,54,WH,{a:'left',st:0});T(c,V.src,86,230,25,'#b9c6d8',{a:'left',st:0,w:700});
 if(label){c.font=F(24,700);const w=c.measureText(label).width+28;rr(c,1024-w,106,w,40,8,'rgba(10,18,32,.85)','#6d7f98',2);T(c,label,1024-w/2,127,24,'#dfe7f2',{st:0,w:700})}
 const b=c.createLinearGradient(0,1354,0,1920);b.addColorStop(0,'#0a1322');b.addColorStop(.42,'#0a1322');b.addColorStop(1,'#13233c');c.fillStyle=b;c.fillRect(0,1354,W,566);c.fillStyle=G;c.fillRect(0,1350,W,6);
 for(let i=0;i<6;i++){c.save();c.globalAlpha=.05;bolt(c,120+i*170,1780+(i%2)*40,1.1,G,null);c.restore()}
 if(credit){T(c,credit,1056,1328,22,'#e6edf7',{a:'right',w:700,st:5})}}
module.exports={createCanvas,loadImage,W,H,G,WH,NV,BL,RD,GY,PN,GR,cl,ez,p,pop,mix,F,T,rr,ci,el,ln,at,al,bolt,arrow,cross,check,tag,bg,photo,pict,person,room,clock,button,paper,stars,cap,frame};
