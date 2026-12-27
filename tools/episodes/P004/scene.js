const K=require('../../kit.js');const {W,H,G,WH,BL,RD,GR,cl,p,pop,mix,ez,T,rr,ci,el,ln,at,al,arrow,cross,check,tag,bg,journal,bars,NV2,bubble,rnd,wash}=K;
const ST='#ff8a4c',SO='#7cc4ff',TI='#e9a3a0',PO='#6a4f2c';
// 夕方の草地
const field=(c,y=1090,o={})=>{const g=c.createLinearGradient(0,200,0,y);g.addColorStop(0,o.a||'#22335c');g.addColorStop(1,o.b||'#c98a62');c.fillStyle=g;c.fillRect(0,-60,W,H);c.beginPath();c.moveTo(0,y-60);c.bezierCurveTo(260,y-190,460,y-90,640,y-120);c.bezierCurveTo(820,y-160,960,y-110,1080,y-70);c.lineTo(1080,y+40);c.lineTo(0,y+40);c.closePath();c.fillStyle='#46573f';c.fill();c.fillStyle='#5f7a45';c.fillRect(0,y,W,800);const r=rnd(21);for(let i=0;i<70;i++){const x=r()*W,z=y+10+r()*240;ln(c,[[x,z],[x-8+r()*16,z-18-r()*20]],i%2?'#7f9c58':'#4e6838',6)}};
// ウォンバット(横向き・右向き)。原点=足もと中央
const wom=(c,x,y,s,o={})=>at(c,x,y,1,()=>{c.scale(s*(o.flip?-1:1),s);const t=o.t||0,b=Math.sin(t*1.8)*3,w=o.walk?Math.sin(t*7)*12:0,f=o.f||'#8a7058',d='#6b5443';
 el(c,0,4,220,20,'rgba(0,0,0,.25)');
 for(const [q,k] of[[-120,-1],[96,1]])rr(c,q-w*k,-72,58,74,22,d);
 c.beginPath();c.moveTo(-205,-120);c.bezierCurveTo(-215,-270,-60,-300,30,-285+b);c.bezierCurveTo(150,-280,190,-200,185,-120);c.bezierCurveTo(180,-40,60,-30,0,-30);c.bezierCurveTo(-110,-26,-198,-40,-205,-120);c.closePath();c.fillStyle=f;c.fill();
 for(const [q,k] of[[-172,1],[52,-1]]){rr(c,q-w*k,-74,62,80,24,f);for(let i=0;i<3;i++)ln(c,[[q-w*k+18+i*15,-2],[q-w*k+20+i*15,6]],'#3a2d24',5)}
 const r=rnd(8);for(let i=0;i<26;i++){const u=-160+r()*280,v=-220+r()*130;ln(c,[[u,v],[u-14,v+7]],'rgba(60,45,34,.35)',5)}
 c.save();c.translate(178,-188+b);c.rotate(o.nod||0);
 for(const q of[-46,6]){ln(c,[[q-22,-58],[q-6,-112],[q+22,-66]],d,8,{close:1,fill:f});ln(c,[[q-10,-66],[q-4,-94],[q+10,-70]],null,0,{close:1,fill:'#d9a08c'})}
 c.beginPath();c.ellipse(0,0,104,82,.08,0,7);c.fillStyle=f;c.fill();el(c,62,20,54,46,'#a08569');rr(c,72,-16,50,38,18,'#2c2320');el(c,86,-8,10,5,'rgba(255,255,255,.35)');
 if((t%3.6)<.13)ln(c,[[14,-18],[36,-18]],'#1b1512',6);else{ci(c,26,-18,12,'#1b1512');ci(c,30,-23,4,WH)}
 c.beginPath();c.arc(70,38,18,.2,Math.PI*.75);c.strokeStyle='#4a382c';c.lineWidth=5;c.stroke();c.restore()});
// 角ばったフン(1:1:1.6)。原点=中心
const cube=(c,x,y,s,r=0,a=1)=>at(c,x,y,s,()=>{const q='#3d2c16';c.lineJoin='round';
 const P=(pts,f)=>ln(c,pts,q,6,{close:1,fill:f});
 P([[-82,-24],[38,-24],[38,54],[-82,54]],'#7a5c34');P([[-82,-24],[-44,-58],[76,-58],[38,-24]],'#997747');P([[38,-24],[76,-58],[76,18],[38,54]],'#59421f');
 for(const [u,v] of[[-56,4],[-20,30],[8,-2],[-38,40],[20,36]])ln(c,[[u,v],[u+14,v+4]],'#a98a58',5)},r,a);
const ball=(c,x,y,r,rot,f='#efdcb4')=>{ci(c,x,y,r,f,'#a98f5c',5);c.save();c.translate(x,y);c.rotate(rot);ln(c,[[-r*.5,-r*.2],[r*.3,-r*.4]],'#c9b27e',5);c.restore()};
const dcube=(c,x,y,r,rot)=>at(c,x,y,1,()=>rr(c,-r,-r,r*2,r*2,10,'#efdcb4','#a98f5c',5),rot);
// 腸の輪(断面)。n=角ばり具合、硬い所=右上と左下
const ring=(c,x,y,R,n,o={})=>{const pt=(a,k=1)=>{const u=Math.abs(Math.cos(a)),v=Math.abs(Math.sin(a));const q=R*k*Math.pow(Math.pow(u,n)+Math.pow(v,n),-1/n);return[x+Math.cos(a)*q*(o.ex||1),y+Math.sin(a)*q*(o.ey||1)]};
 const seg=(a,b,k,col,lw)=>{const P=[];for(let i=0;i<=24;i++)P.push(pt(mix(a,b,i/24),k));c.lineCap='butt';c.beginPath();P.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.strokeStyle=col;c.lineWidth=lw;c.lineJoin='round';c.stroke()};
 if(o.fill){c.beginPath();for(let i=0;i<=80;i++)c.lineTo(...pt(i/80*Math.PI*2,.93));c.closePath();c.fillStyle=o.fill;c.fill()}
 seg(0,Math.PI*2,1,'#101a2a',(o.lw||46)+12);
 for(let i=0;i<4;i++)seg(i*Math.PI/2-.012,(i+1)*Math.PI/2+.012,1,o.plain?TI:(i%2?ST:SO),o.lw||46)};
// 腸の全体図: 折り返す管
const gutPath=[];(()=>{for(let r=0;r<4;r++){const y=500+r*150,d=r%2?-1:1;for(let i=0;i<=20;i++)gutPath.push([540-d*330+d*660*i/20,y]);if(r<3)for(let i=1;i<10;i++){const a=-Math.PI/2+i*Math.PI/10;gutPath.push([540+d*(330+Math.cos(a)*75),y+75+Math.sin(a)*75])}}})();
const gutLen=(()=>{const L=[0];for(let i=1;i<gutPath.length;i++)L.push(L[i-1]+Math.hypot(gutPath[i][0]-gutPath[i-1][0],gutPath[i][1]-gutPath[i-1][1]));return L})();
const gutAt=k=>{const d=cl(k)*gutLen[gutLen.length-1];let i=1;while(i<gutLen.length-1&&gutLen[i]<d)i++;const u=(d-gutLen[i-1])/(gutLen[i]-gutLen[i-1]);return[mix(gutPath[i-1][0],gutPath[i][0],u),mix(gutPath[i-1][1],gutPath[i][1],u)]};
const S={
hook(c,s){const t=s.t,a=s.L(1);field(c);if(a<0){[[330,1010,1.35,-.05,0],[720,1020,1.35,.06,.18],[530,850,1.35,0,.36]].forEach(([x,y,z,r,d])=>{const k=p(t,d,.35);cube(c,x,mix(y-500,y,k*k),z,r,k>0?1:0)});at(c,540,560,pop(p(t,.75,.3)),()=>T(c,'フンです',0,0,130,G));al(c,p(t,1.2,.3),()=>T(c,'断面 約2.5cm角・長さ 約4cm',540,675,42))}else{wom(c,mix(300,470,p(a,0,1.6)),1130,1.75,{t:s.t,walk:a<1.6});[0,1,2].forEach(i=>cube(c,130+i*8+(i==2?0:i*95-20),i==2?1085:1140,.55,0,p(a,.3,.2)));at(c,540,480,pop(p(a,.25,.35)),()=>tag(c,'ウォンバット',0,0,84,{c:G}))}},
intro(c,s){const t=s.t,a=s.L(1);field(c);wom(c,540,1160,1.6,{t,nod:Math.sin(t*1.5)*.04});journal(c,t,'Soft Matter','2021年 17巻 475–488ページ','ジョージア工科大学・タスマニア大学 ほか');if(a>0)at(c,540,665,pop(p(a,.1,.35)),()=>{rr(c,-430,-95,860,190,26,'rgba(10,18,32,.95)',G,8);T(c,'2019年 イグ・ノーベル賞(物理学)',0,-30,50,G);T(c,'対象は2018年の学会発表(この論文ではない)',0,42,38,'#c9d6e8')})},
ct(c,s){const t=s.t,a=s.L(1);bg(c);if(a<0){T(c,'出口の形は?',540,440,66);at(c,540,790,pop(p(t,.1,.35)),()=>{rr(c,-230,-230,460,460,30,'#c98f86','#7a4a44',14);rr(c,-120,-120,240,240,12,'#2a1512');});at(c,540,1140,pop(p(t,.8,.3)),()=>T(c,'?',0,0,170,G))}
 else{rr(c,130,470,820,690,40,'#0b1522','#4c6a90',8);const y=490+((a*.45)%1)*650;const g=k=>`rgba(120,220,255,${k})`;ci(c,540,775,225,'#1d3049','#9fc3e6',10);ci(c,540,775,150,'#36506f');ci(c,540,775,70,'#0b1522','#dff1ff',10);c.fillStyle=g(.5);c.fillRect(140,y,800,6);c.fillStyle=g(.08);c.fillRect(140,480,800,y-480);T(c,'生きたメス1頭のCT(イメージ)',540,425,42,'#c9e4ff');if(a>1.3){ci(c,540,775,96,null,G,12*p(a,1.3,.3));at(c,540,1085,pop(p(a,2.2,.35)),()=>tag(c,'丸い',0,0,84,{c:G}))}}},
gut(c,s){const t=s.t,a=s.L(1),b=s.L(2);bg(c);if(a<0){T(c,'解剖したのは 3頭',540,450,72);[0,1,2].forEach(i=>at(c,220+i*320,880,pop(p(t,.5+i*.4,.35)),()=>{wom(c,0,0,.62,{t:1});}));at(c,540,1100,pop(p(t,2.0,.3)),()=>tag(c,'2018〜2020年 車の事故のあと、獣医師が安楽死',0,0,38))}
 else{const z=b>0?1-.0*b:1;if(b<.3)T(c,'腸の模式図',540,405,44,'#b9c6d8');const P=gutPath;ln(c,P,'#8d4f4d',104);ln(c,P,TI,88);ln(c,P,'rgba(90,40,38,.35)',52);
  // 終わり17%
  const E=[];for(let i=0;i<=20;i++)E.push(gutAt(.83+.17*i/20));al(c,p(a,.8,.4),()=>{c.save();c.shadowColor=G;c.shadowBlur=26;ln(c,E,G,108);c.restore();ln(c,E,'#f0b7a8',88)});
  for(let i=0;i<26;i++){const k=((i/26)+t*.012)%1,[x,y]=gutAt(k);if(k<.83)el(c,x,y,26,17,'#80633a');else{rr(c,x-24,y-19,48,38,6,PO,'#2f2110',4)}}
  if(b<.3){arrow(c,55,500,140,500,WH,10);T(c,'入口側',120,432,34,WH);T(c,'出口側',150,1040,34,WH)}
  if(b<0)at(c,540,1160,pop(p(a,1.1,.35)),()=>tag(c,'四角いのは、最後の約17%',0,0,60,{c:G}));
  else{wash(c,.88*p(b,0,.3));[['手前(近位結腸)',81,BL,0],['終わり(遠位結腸)',53,G,1.7]].forEach(([n,v,q,d],i)=>at(c,300+i*480,790,pop(p(b,.1+d,.35)),()=>{rr(c,-215,-270,430,540,28,'#142238',q,8);T(c,n,0,-205,40);c.save();c.beginPath();c.roundRect(-90,-140,180,250,24);c.clip();c.fillStyle='#0b1424';c.fillRect(-90,-140,180,250);const h=250*v/100*p(b,.3+d,.7);c.fillStyle=q;c.fillRect(-90,110-h,180,h);c.restore();rr(c,-90,-140,180,250,24,null,'#dfe7f2',6);T(c,Math.round(v*p(b,.3+d,.7))+'%',0,190,96,q)}));T(c,'フンにふくまれる水分',540,455,58);T(c,'※人間のフンは74%(論文の記載)',540,1140,34,'#b9c6d8',{w:700})}}},
stiff(c,s){const t=s.t,a=s.L(1),b=s.L(2);bg(c);if(a<0){const k=ez((t-.8)/2.2)*.9+.04*Math.sin(t*2);const y1=560,y2=800+k*110;ln(c,[[250,480],[830,480]],'#c7d0dc',26);rr(c,500,480,80,60,8,'#7d8a9c');c.beginPath();c.moveTo(455,y1-20);c.quadraticCurveTo(490+k*20,(y1+y2)/2,460,y2);c.lineTo(620,y2);c.quadraticCurveTo(590-k*20,(y1+y2)/2,625,y1-20);c.closePath();c.fillStyle=TI;c.fill();c.strokeStyle='#8d4f4d';c.lineWidth=7;c.stroke();for(let i=1;i<9;i++){const y=mix(y1-20,y2,i/9);ln(c,[[500,y],[580,y]],'#8d4f4d',4)}rr(c,440,y2-6,200,34,8,'#7d8a9c');rr(c,500,y2+28,80,40,8,'#4f8fd0');rr(c,470,y2+60,140,220,30,'rgba(190,225,255,.35)','#cfe8ff',6);const h=30+150*ez((t-.8)/2.2);rr(c,478,y2+272-h,124,h,20,'#4fb3ff');tag(c,'腸の切れ端',800,680,46);tag(c,'水のおもり',270,y2+170,46);T(c,'2020年の1頭で測定',540,415,44,'#b9c6d8')}
 else if(b<0){T(c,'腸のまわり、一周の硬さ',540,430,58);ring(c,540,800,230,2,{plain:1,lw:70});const k=p(a,.7,.5);c.save();c.globalAlpha=k;c.lineCap='butt';for(let i=0;i<30;i++){const u=i/29,q=-Math.PI/4+(u-.5)*1.7,al2=Math.exp(-Math.pow((u-.5)*3.6,2));c.beginPath();c.arc(540,800,230,q-.035,q+.035);c.strokeStyle=`rgba(255,110,40,${al2})`;c.lineWidth=70;c.stroke()}c.restore();at(c,800,540,pop(p(a,1.1,.35)),()=>tag(c,'硬い',0,0,66,{c:ST,s:ST}));T(c,'断面のイメージ',540,1130,36,'#b9c6d8',{w:700})}
 else{T(c,'伸びにくさ(硬さ)',540,420,58);bars(c,[{l:'基準の所',v:1,c:SO,k:p(b,.1,.4),f:()=>'1'},{l:'いちばん硬い所',v:4,c:ST,k:p(b,.9,.7),f:k=>k>.9?'約4倍':'',tc:G,z:92}],{max:4.6,h:560,y:1110,lz:48,bw:230})}},
model(c,s){const t=s.t,a=s.L(1),b=s.L(2),d=s.L(3);bg(c);const cy=800;if(a<0){const k=Math.min(1,t/.6);rr(c,190,520,700,470,26,'#0b1522','#5a7aa5',10);rr(c,440,990,200,60,6,'#3a4d6a');rr(c,330,1046,420,28,10,'#5a7aa5');ring(c,540,755,130,2,{lw:26});T(c,'計算で再現',540,430,72,G);tag(c,'硬い所は2か所、と仮定した2次元モデル',540,1175,42);return}
 // 収縮のくり返し
 const ph=(t*1.0)%1,co=ph<.5?ez(ph/.18):1-ez((ph-.5)/.3);const n=d>0?mix(2.15,5.2,p(d,.2,1.3)):2+.15*p(b,0,1);const R=262-(d>0?20:44)*co;ring(c,540,cy,R,n,{fill:d>0?PO:null});

 S._lab(c,s,cy)},
limit(c,s){const t=s.t,a=s.L(1),b=s.L(2);bg(c);if(a<0){ring(c,540,860,225,4.6,{fill:PO});at(c,540,450,pop(p(t,.5,.35)),()=>{rr(c,-420,-80,840,160,24,'rgba(10,18,32,.95)',RD,8);T(c,'あくまで、計算モデル',0,0,68,'#ff9d9d')})}
 else if(b<0){T(c,'縮め続けると…',540,430,60);[[2,1,1,'はじめ'],[4.6,1,1,'途中'],[2.1,1.22,.72,'その後']].forEach(([n,ex,ey,l],i)=>{const k=pop(p(a,.1+i*.75,.35));at(c,200+i*340,790,k,()=>{ring(c,0,0,104,n,{ex,ey,lw:28,fill:i==1?PO:null});T(c,l,0,215,52,i==1?G:WH)});if(i)al(c,p(a,.1+i*.75,.3),()=>arrow(c,200+i*340-192,1005,200+i*340-122,1005,'#8fa1b8',10))});}
 else{T(c,'モデルに入っていないもの',540,440,58);[['フンの粘りの変化',0],['立体としての動き',.6]].forEach(([l,d],i)=>at(c,540,680+i*230,pop(p(b,.1+d,.3)),()=>{rr(c,-430,-85,860,170,24,'#142238','#44597a',5);cross(c,-345,0,34);T(c,l,40,0,62)}))}},
why(c,s){const t=s.t,a=s.L(1);field(c);if(a<0){wom(c,520,1130,1.75,{t});bubble(c,360,500,560,190,p(t,.1,.3),{tx:'四角いと、|いいことある?',z:54,d:1})}else{c.beginPath();c.moveTo(560,1160);c.lineTo(590,930);c.quadraticCurveTo(610,890,680,885);c.lineTo(960,875);c.quadraticCurveTo(1010,885,1020,950);c.lineTo(1050,1160);c.closePath();c.fillStyle='#8a919c';c.fill();c.strokeStyle='#5d6470';c.lineWidth=8;c.stroke();[[700,850],[850,846],[775,776]].forEach(([x,y],i)=>cube(c,x,mix(y-160,y,p(a,.2+i*.25,.25)),.78,0,p(a,.2+i*.25,.1)));wom(c,270,1160,1.15,{t});at(c,540,470,pop(p(a,1.1,.35)),()=>tag(c,'説: 石の上でも、転がりにくい?',0,0,54,{c:G}));at(c,700,640,1,()=>T(c,'においや見た目の目印?',60,0,42,WH),0,p(a,.6,.3))}},
dough(c,s){const t=s.t,a=s.L(1),b=s.L(2),d=s.L(3);bg(c,'#24405f');if(d>0){field(c);wom(c,540,1150,1.6,{t,nod:Math.sin(t*1.5)*.05});at(c,540,500,pop(p(d,.2,.35)),()=>{rr(c,-440,-120,880,240,28,'rgba(10,18,32,.95)',G,8);T(c,'「なぜ四角いのか」',0,-48,64);T(c,'…まだ、仮説',0,48,70,G)});return}
 const sl=b<0;T(c,sl?'坂':'平らな所',540,430,62,sl?WH:G);T(c,'高さ20cmから落とす、予備的な実験',540,505,38,'#b9c6d8',{w:700});
 if(a<0){dcube(c,360,780,70,0);ball(c,720,780,76,0);T(c,'四角',360,920,56);T(c,'球',720,920,56);return}
 const lane=(y,sq,l,k)=>{const an=sl?.14:0;const X0=230,L=l*k;const gy=x=>y+(x-X0)*Math.tan(an);ln(c,[[90,gy(90)],[1000,gy(1000)]],'#8fa1b8',14);const h=36;const x=X0+L;ln(c,[[X0,gy(X0)-150],[X0,gy(X0)-14]],'rgba(255,255,255,.4)',5);const bo=Math.abs(Math.sin(k*9))*(1-k)*60;(sq?dcube:ball)(c,x,gy(x)-h-6-bo,h,sq?an+Math.round(k*4)*Math.PI/2*(k<1?k:1):k*L/h);T(c,sq?'四角':'球',130,gy(130)-70,50,sq?G:WH);};
 const k=p(sl?a:b,.2,1.3);lane(720,1,sl?320:640,k);lane(1010,0,sl?600:430,k);
 if(sl&&a>1.6)al(c,p(a,1.7,.3),()=>{arrow(c,690,892,552,872,G,12);arrow(c,690,892,830,912,G,12);T(c,'平均 20cm の差',640,955,50,G)});
 if(!sl&&b>1.6)at(c,540,1195,pop(p(b,1.7,.3)),()=>tag(c,'平らだと、四角の方が遠くへ',0,0,54,{c:G}));else if(sl)T(c,'※坂の角度と動く距離は、イメージ',540,1215,34,'#b9c6d8',{w:700})},
end(c,s){const t=s.t,a=s.L(1);if(a<0){bg(c);ci(c,540,800,230,'#c98f86','#7a4a44',14);ci(c,540,800,120,'#2a1512');at(c,540,1130,pop(p(t,.3,.3)),()=>tag(c,'丸い',0,0,80))}else{field(c);wom(c,580,1140,1.55,{t,walk:a<2,nod:Math.sin(t*2)*.05});[0,1].forEach(i=>cube(c,85+i*105,1165,.6));cube(c,137,1108,.6);at(c,540,500,pop(p(a,.9,.35)),()=>tag(c,'角は、腸の中でできる',0,0,72,{c:G}))}}
};
S._lab=(c,s,cy)=>{const a=s.L(1),b=s.L(2),d=s.L(3);al(c,1-p(d,0,.3),()=>{ // 硬い所=右上・左下(ST)
 for(const [q,l,col] of[[1,'硬い',ST],[-1,'やわらかい',SO]]){tag(c,l,q<0?235:890,430,52,{c:col,s:col})}
 if(b>0){const ph=(s.t*1.0)%1;const f=ez(ph/.22),g=ez(ph/.8);for(const [x,y,k,col] of[[1,-1,f,ST],[-1,1,f,ST],[-1,-1,g,SO],[1,1,g,SO]]){const e=300,z=(col==ST?95:40)*k;if(z>12)arrow(c,540+x*e,cy+y*e,540+x*(e-z-10),cy+y*(e-z-10),col,col==ST?18:11)}at(c,540,1230,pop(p(b,.2,.3)),()=>tag(c,'縮む速さが、ちがう',0,0,50))}else T(c,'縮む → もどる を、くり返す',540,1220,46)});
 if(d>0){for(const [x,y] of[[-1,-1],[1,1],[1,-1],[-1,1]])at(c,540+x*250,cy+y*250,pop(p(d,1.0,.3)),()=>ci(c,0,0,60,null,G,10));at(c,540,440,pop(p(d,.9,.35)),()=>tag(c,'4つの角',0,0,72,{c:G}));T(c,'※形の変化は強調したイメージ',540,1230,34,'#b9c6d8',{w:700})}};
const M={};for(const k in S)M[k]=['解説用イラスト'];
M.model=M.limit=['モデルのイメージ図'];
module.exports={cover:{sc:'hook',t:4.8,lines:['四角いフンの','[ひみつは、腸]']},S,M,head:'ウォンバットの四角いフン',src:'出典: Yang et al., Soft Matter 17, 475–488 (2021)',init:async()=>{}};
