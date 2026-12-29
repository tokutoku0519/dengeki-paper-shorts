const K=require('../../kit.js');const {W,H,G,WH,BL,RD,GR,cl,p,pop,mix,ez,T,rr,ci,el,ln,at,al,arrow,cross,check,tag,bg,journal,NV2,wash,paper}=K;
const Y='#eac566',YD='#a87c26',SK='#f3c9a5',SD='#c58a66';
// 棒: 長さLENの弧。A=曲げ角(rad) s=0..1 → 座標(端がy=0、中央が上)
const LEN=800;const pt=(A,s)=>{if(A<.02)return[(s-.5)*LEN,0];const R=LEN/A,f=(s-.5)*A;return[R*Math.sin(f),-(R*Math.cos(f)-R*Math.cos(A/2))]};
const seg=(A,a,b,n=24)=>{const q=[];for(let i=0;i<=n;i++)q.push(pt(A,a+(b-a)*i/n));return q};
// tw=ひねり(回転数)、stripe で見せる
const rod=(c,q,w=16,o={})=>{ln(c,q,YD,w+6);ln(c,q,Y,w);if(o.tw!=null){const n=q.length-1;for(let i=0;i<n;i++){const s=mix(o.a??0,o.b??1,i/n),th=s*o.tw*Math.PI*2*(o.m||1)+(o.ph||0);if(Math.cos(th)<-.1)continue;const [x,y]=q[i],[x2,y2]=q[i+1],d=Math.hypot(x2-x,y2-y)||1,nx=-(y2-y)/d,ny=(x2-x)/d,f=v=>v*w*.42;const th2=th+(1/n)*((o.b??1)-(o.a??0))*o.tw*Math.PI*2*(o.m||1);ln(c,[[x+nx*f(Math.sin(th)),y+ny*f(Math.sin(th))],[x2+nx*f(Math.sin(th2)),y2+ny*f(Math.sin(th2))]],'#c0392b',w*.3)}}};
// 折れたあと。cuts=折れた位置、u=折れてからの秒
const broken=(c,A,cuts,u,w=16,o={})=>{const e=[0,...cuts,1];for(let i=0;i<e.length-1;i++){const a=e[i],b=e[i+1],q=seg(A,a,b,16),n=q.length,k=p(u,0,.18),L=(b-a)*LEN;const first=i==0,last=i==e.length-2;
 const p0=q[0],p1=q[n-1],mx=(p0[0]+p1[0])/2,my=(p0[1]+p1[1])/2,an=Math.atan2(p1[1]-p0[1],p1[0]-p0[0]);
 let st=q.map((z,j)=>{const v=(j/(n-1)-.5)*L;const sx=mx+Math.cos(an)*v,sy=my+Math.sin(an)*v;return[mix(z[0],sx,k),mix(z[1],sy,k)]});
 let dx=0,dy=0,r=0;if(first||last){r=(first?1:-1)*(o.dr?(first?o.dr:.3):.32)*k;const h=first?st[0]:st[n-1];st=st.map(([x,y])=>{const X=x-h[0],Yy=y-h[1];return[h[0]+X*Math.cos(r)-Yy*Math.sin(r),h[1]+X*Math.sin(r)+Yy*Math.cos(r)]})}
 else{const v=Math.min(u,o.stop??.55);dx=((i-(e.length-2)/2)*90)*v;dy=-420*v+620*v*v;r=(i%2?1:-1)*1.5*v;st=st.map(([x,y])=>{const X=x-mx,Yy=y-my;return[mx+dx+X*Math.cos(r)-Yy*Math.sin(r),my+dy+X*Math.sin(r)+Yy*Math.cos(r)]})}
 rod(c,st,w,o.tw!=null?{tw:o.tw*(1-p(u,0,.25)),a,b,m:o.m}:{})}};
// つまむ手(横から)。d=-1左手 / +1右手
const hnd=(c,x,y,d,s=1)=>at(c,x,y,s,()=>{c.scale(d,1);for(const z of[0,1]){const q=z?0:9,col=z?SK:SD;ln(c,[[70,40],[200,130],[470,300]],col,84+q);ln(c,[[-16,-20],[36,-26],[80,20]],col,38+q);ln(c,[[-18,18],[30,28],[70,50]],col,38+q)}});
const clampB=(c,x,y,d,an=0)=>at(c,x,y,1,()=>{rr(c,d<0?-96:16,-58,80,116,12,'#59708f','#c8d1dc',5);ci(c,d*56,0,38,'#8fa1b8','#dfe7f2',5);ln(c,[[d*56,0],[d*56+Math.cos(an)*30,Math.sin(an)*30]],RD,9);rr(c,d<0?-20:-4,-15,24,30,5,'#c8d1dc')});
const table=(c,y=1010)=>{c.fillStyle='#2f4a70';c.fillRect(0,-60,W,H);const g=c.createLinearGradient(0,300,0,y);g.addColorStop(0,'rgba(5,12,24,.55)');g.addColorStop(1,'rgba(255,255,255,.06)');c.fillStyle=g;c.fillRect(0,-60,W,y+60);c.fillStyle='#8a653c';c.fillRect(0,y,W,900);c.fillStyle='#a87e4e';c.fillRect(0,y,W,14)};
// 伏線: 机の上のレポート用紙
const report=(c,x,y,s,r)=>at(c,x,y,s,()=>{rr(c,-104,-134,220,280,8,'rgba(0,0,0,.3)');rr(c,-110,-140,220,280,8,'#fbf7ea','#cfc6ac',3);T(c,'最終課題',0,-96,40,NV2,{st:0});for(let i=0;i<5;i++)ln(c,[[-82,-44+i*34],[i==4?10:82,-44+i*34]],'#a9afba',5)},r);
const plate=(c,x,y,s)=>at(c,x,y,s,()=>{el(c,0,14,200,44,'rgba(0,0,0,.3)');el(c,0,0,200,44,'#e9edf2');el(c,0,-3,150,28,'#cfd7e0')});
// 角度の目盛り
const dial=(c,x,y,r,d,o={})=>{ci(c,x,y,r,'#0f1c30','#8fa1b8',6);c.beginPath();c.moveTo(x,y);c.arc(x,y,r*.9,-Math.PI/2,-Math.PI/2+d*Math.PI/180);c.closePath();c.fillStyle=d>=250?'rgba(255,201,40,.6)':'rgba(143,161,184,.45)';c.fill();const a=-Math.PI/2+d*Math.PI/180;ln(c,[[x,y],[x+Math.cos(a)*r*.86,y+Math.sin(a)*r*.86]],RD,9);ci(c,x,y,10,WH);if(o.n!==0)T(c,`${o.pre||''}${Math.round(d)}度`,x,y+r+44,o.z||54,d>=250?G:WH)};
const S={
hook(c,s){const t=s.t,a=s.L(1),b=s.L(2);table(c);report(c,190,1145,.8,-.16);plate(c,800,1150,.9);
 const T0=1.75;if(b<0){const A=2.1*ez(cl(t/T0));const y=860;const e0=pt(A,0),e1=pt(A,1);if(t<T0)rod(c,seg(A,0,1).map(([x,q])=>[540+x,y+q]),18);else at(c,540,y,1,()=>broken(c,2.1,[.36,.6],t-T0,18));hnd(c,540+e0[0],y,-1,1);hnd(c,540+e1[0],y,1,1);
  if(t>T0&&t<T0+.5)at(c,540,470,pop(p(t,T0,.2)),()=>T(c,'パキッ!',0,0,130,G),-.08);if(a>.55)at(c,540,455,pop(p(a,.55,.3)),()=>tag(c,'3つ以上に…',0,0,72,{c:G}));}
 else{const y=720;at(c,540,y,1,()=>{rod(c,[[-390,0],[-34,0]],20);rod(c,[[34,0],[390,0]],20)});at(c,540,y,pop(p(b,.35,.3)),()=>{ln(c,[[0,-70],[-14,-20],[14,16],[0,66]],G,10)});at(c,540,500,pop(p(b,.3,.35)),()=>T(c,'ちょうど2つ、できる?',0,0,80));}},
intro(c,s){const t=s.t;bg(c);for(let i=0;i<9;i++)at(c,540,790+i*44,1,()=>rod(c,[[-420+i*13,0],[400-i*9,(i%3-1)*14]],14));journal(c,t,'PNAS','2018年 115巻35号 8665–8670ページ','マサチューセッツ工科大学(MIT)など',{y:530})},
feyn(c,s){const t=s.t;c.fillStyle='#14213a';c.fillRect(0,-60,W,H);const g=c.createRadialGradient(540,430,20,540,600,760);g.addColorStop(0,'rgba(255,214,120,.5)');g.addColorStop(1,'rgba(255,214,120,0)');c.fillStyle=g;c.fillRect(0,-60,W,1400);ln(c,[[540,250],[540,390]],'#0b1220',8);ln(c,[[450,450],[500,385],[580,385],[630,450]],'#0b1220',5,{close:1,fill:'#c9973a'});
 c.fillStyle='#6b4a2e';c.fillRect(0,1040,W,500);c.fillStyle='#85603d';c.fillRect(0,1040,W,14);const n=Math.floor(4+t*5);const R=K.rnd(31);for(let i=0;i<Math.min(34,n);i++){const x=140+R()*800,y=1075+R()*150,l=40+R()*70,r=(R()-.5)*1.6;ln(c,[[x-Math.cos(r)*l,y-Math.sin(r)*l*.4],[x+Math.cos(r)*l,y+Math.sin(r)*l*.4]],YD,16);ln(c,[[x-Math.cos(r)*l,y-Math.sin(r)*l*.4],[x+Math.cos(r)*l,y+Math.sin(r)*l*.4]],Y,11)}
 const cy=t%1.3,A=1.9*ez(cl(cy/.7)),y=880,z=.72;at(c,540,y,z,()=>{const e=pt(A,1)[0];if(cy<.7)rod(c,seg(A,0,1),18);else broken(c,1.9,[[.34,.62],[.3,.5,.66],[.42,.7]][Math.floor(t/1.3)%3],cy-.7,18);hnd(c,-e,0,-1);hnd(c,e,0,1)});
 at(c,540,560,pop(p(t,.5,.35)),()=>tag(c,'なぜ、2つにならない?',0,0,60,{c:G}));},
why(c,s){const t=s.t,a=s.L(1),b=s.L(2),d=s.L(3);bg(c);const y=d>0?1020:900,A=1.7;
 if(a<0){T(c,'なぜ、2つで終わらない?',540,440,76);at(c,540,y,1.05,()=>rod(c,seg(A,0,1),18));for(const q of[-1,1])ci(c,540+q*pt(A,1)[0]*1.05,y,24,'#8fa1b8','#dfe7f2',5);return}
 // 右半分の棒に波が走る
 const cut=.45,u=b<0?p(a,.9,2.0):1;at(c,540,y,1.05,()=>{const wave=(q,a0,b0,dir,uu)=>q.map((z,i)=>{const s0=mix(a0,b0,i/(q.length-1)),f=(dir>0?(s0-cut):(cut-s0))/.5;const g=Math.exp(-Math.pow((f-uu*.75)/.13,2));const nx=0,ny=-1;return[z[0]+nx*g*60,z[1]+ny*g*46*(uu>0&&b<0?1:.0)]});
  const L0=seg(A,0,cut-.012,40),R0=seg(A,cut+.012,1,40);const br=b>0?p(b,.35,.12):0;
  if(!br){rod(c,wave(L0,0,cut,-1,u),18);rod(c,wave(R0,cut,1,1,u),18)}else{rod(c,L0,18);const k=Math.min(b-.35,.6);rod(c,seg(A,.74,1,20),18);const M=seg(A,cut+.012,.73,20),mx=M[10][0],my=M[10][1];at(c,mx+20*k,my-300*k+260*k*k,1,()=>rod(c,M.map(([x,q])=>[x-mx,q-my]),18),.9*k)}
  const [x0,y0]=pt(A,cut);if(a>.25&&b<0)at(c,x0,y0,pop(p(a,.25,.25))*(1-p(a,1.6,.4)),()=>{for(let i=0;i<8;i++){const an=i*Math.PI/4;ln(c,[[Math.cos(an)*36,Math.sin(an)*36],[Math.cos(an)*70,Math.sin(an)*70]],G,9)}});
  if(b>.35){const [x1,y1]=pt(A,.735);at(c,x1,y1,pop(p(b,.35,.2)),()=>{for(let i=0;i<8;i++){const an=i*Math.PI/4;ln(c,[[Math.cos(an)*36,Math.sin(an)*36],[Math.cos(an)*70,Math.sin(an)*70]],RD,9)}});}});
 for(const q of[-1,1])ci(c,540+q*pt(A,1)[0]*1.05,y,24,'#8fa1b8','#dfe7f2',5);
 if(b<0){al(c,p(a,.3,.3),()=>tag(c,'① 1か所が折れる',300,450,50,{c:G}));al(c,p(a,1.5,.3),()=>{tag(c,'② 波が走る',760,450,50,{c:BL,s:BL});arrow(c,610,555,850,650,BL,12,p(a,1.6,.8))})}
 else if(d<0)at(c,540,450,pop(p(b,.5,.3)),()=>tag(c,'③ 次の場所も、折れる',0,0,64,{c:'#ff9d9d',s:RD}));
 else journal(c,d,'Physical Review Letters','2005年 95巻 095505','Audoly と Neukirch の研究(今回とは別)',{y:480});
 T(c,'※波の形と大きさは、イメージ',540,1190,34,'#b9c6d8',{w:700})},
dev(c,s){const t=s.t,a=s.L(1),b=s.L(2);bg(c);const tw=a<0?.75*ez((t%1.8)/1.8):.75*p(a,1.7,1.5);
 if(a<0){at(c,540,760,1,()=>{rod(c,seg(0,0,1,90),58,{tw:Math.max(.01,tw),m:3})});T(c,'ひねり',540,520,110,G);for(const q of[-1,1])at(c,540+q*400,760,1,()=>{const e=q>0?1:-1;c.beginPath();c.ellipse(0,0,30,92,0,-1.2*1,Math.PI*1.1);c.strokeStyle=WH;c.lineWidth=11;c.stroke();const an=Math.PI*1.1;ln(c,[[30*Math.cos(an)-20,92*Math.sin(an)+26],[30*Math.cos(an),92*Math.sin(an)],[30*Math.cos(an)+28,92*Math.sin(an)+16]],WH,11)});T(c,'※太さと、しまもようは、イメージ',540,960,36,'#b9c6d8',{w:700});return}
 const k=b<0?0:ez(cl((b-.5)/2.4)),A=1.6*k,e=pt(A,1)[0]*.9;rr(c,70,1000,940,36,8,'#33445f','#8fa1b8',4);for(const q of[-1,1])ln(c,[[540+q*(e+52),930],[540+q*(e+52),1000]],'#8fa1b8',22);
 at(c,540,890,.9,()=>rod(c,seg(A,0,1,90),22,{tw:Math.max(.01,tw),m:3}));clampB(c,540-e,890,-1,0);clampB(c,540+e,890,1,tw*Math.PI*2);
 if(b<0){const w=p(a,.3,.5);al(c,w*(1-p(a,1.5,.3)),()=>{arrow(c,540,770,185,770,WH,8);arrow(c,540,770,895,770,WH,8);tag(c,'24cm',540,770,54,{c:G})});al(c,p(a,1.6,.3),()=>{dial(c,540,570,105,tw*360,{z:50});});}
 else{al(c,p(b,.3,.3),()=>{arrow(c,110,1110,300,1110,G,16);arrow(c,970,1110,780,1110,G,16);T(c,'ゆっくり',540,1098,60,G);T(c,'毎秒3ミリより遅く',540,1160,38)});T(c,'ひねったまま、曲げる',540,440,64)}
 T(c,'※装置は簡略にしたイメージ',540,1225,32,'#b9c6d8',{w:700})},
res(c,s){const t=s.t,a=s.L(1),b=s.L(2);bg(c);const deg=a<0?mix(0,100,p(t,.2,1.0)):b<0?mix(100,270,p(a,.4,1.6)):mix(270,340,p(b,.1,.7));
 // 帯: 0-360度
 const x0=90,x1=990,X=d=>mix(x0,x1,d/360),y=1010;rr(c,X(0),y-44,X(250)-X(0),88,[16,0,0,16],'#33445f');al(c,.25+.75*p(a,1.5,.4),()=>rr(c,X(250),y-44,X(360)-X(250),88,[0,16,16,0],G));T(c,'3つ以上が、ふつう',X(125),y,46,WH);if(a>1.5)T(c,'2つが多い',X(305),y,42,'#1a1200',{st:0});
 T(c,'0度',X(0)+6,y+82,40,WH,{a:'left'});al(c,p(a,1.2,.3),()=>{ln(c,[[X(250),y-66],[X(250),y+54]],WH,7);T(c,'約250度',X(250),y+90,52,G)});ln(c,[[X(deg),y-56],[X(deg)-24,y-98],[X(deg)+24,y-98]],null,0,{close:1,fill:RD});
 dial(c,250,560,115,deg,{z:60});T(c,'ひねり',250,408,42);
 const n=a<0?3:2;const tt=a<0?t-1.3:b<0?a-2.1:b-.8;at(c,690,770,.62,()=>{const A=1.5,cu=n==3?[.34,.63]:[.5];const bb=(a>0&&b<0&&a<2.1)||(a<0&&t<1.3)||(b>0&&b<.8);if(bb){const w=a<0?p(t,.2,1.1):b<0?p(a,.9,1.2):p(b,.0,.8);rod(c,seg(A*w,0,1,60),24,{tw:deg/360,m:3})}else broken(c,A,cu,tt,24,{tw:deg/360,m:3,dr:n==2?.66:0});const e=(bb?pt(A*(a<0?p(t,.2,1.1):b<0?p(a,.9,1.2):p(b,.0,.8)),1):pt(A,1))[0];for(const q of[-1,1])ci(c,q*e,0,30,'#8fa1b8','#dfe7f2',6)});
 if(tt>0)at(c,690,470,pop(p(tt,.1,.3)),()=>T(c,n==3?'3つ以上':(b>0?'ほとんど2つ':'2つ'),0,0,88,n==3?WH:G));T(c,'73回の実験を、ひねりと曲がり方で整理。※折れ方はイメージ',540,1190,32,'#b9c6d8',{w:700})},
mech(c,s){const t=s.t,a=s.L(1);bg(c);T(c,'1か所が折れたあと…',540,430,62);const u=cl((t-.5)/2.6);const lane=(y,l,col,sp,f)=>{rr(c,80,y-70,920,140,18,'#142238','#33445f',3);T(c,l,110,y-108,46,col,{a:'left'});const x=mix(110,960,cl(u*sp));ln(c,Array.from({length:60},(_,i)=>{const X=110+i*(850/59);const g=X<x?Math.exp(-(x-X)/130):0;return[X,y+f(X)*g]}),col,12);ci(c,x,y,15,WH)};
 lane(630,'ひねりが戻る波',G,1.5,X=>Math.sin(X*.09)*36);lane(870,'曲げの波',BL,.62,X=>Math.sin(X*.04)*46);
 if(t>1.6&&a<0)at(c,860,522,pop(p(t,2.0,.3)),()=>tag(c,'速い!',0,0,50,{c:G}));
 if(a>0){at(c,540,1065,pop(p(a,1.2,.35)),()=>tag(c,'次が折れる前に、力が抜ける',0,0,56,{c:G}));}
 T(c,'※波の形と速さの差は、イメージ',540,1190,34,'#b9c6d8',{w:700})},
slow(c,s){const t=s.t,a=s.L(1),b=s.L(2);bg(c);if(a<0){T(c,'別の実験: ひねりなし',540,430,64);T(c,`${Math.round(350*p(t,.8,1.6))}回`,540,640,190,G);const e=p(t,1.2,.4);al(c,e,()=>{T(c,'両端を近づける速さを変える',540,830,54);T(c,'毎秒 1ミリ 〜 500ミリ(12段階)',540,920,48,'#dfe7f2')});at(c,540,1070,.8,()=>rod(c,seg(0,0,1),18));return}
 const row=(y,l,cut,tm,v,res,col,on)=>al(c,on,()=>{rr(c,70,y-180,940,350,24,'#142238',col,6);T(c,l,110,y-128,52,col,{a:'left'});at(c,540,y+(cut.length==1?52:95),.72,()=>{const A=1.4,k=cl(tm*v);const w=Math.min(1,k);if(w<1)rod(c,seg(A*w,0,1),22);else broken(c,A,cut,tm-1/v,22,{stop:.3,dr:cut.length==1?.62:0});const e=pt(A*w,1)[0];for(const q of[-1,1])ci(c,q*e,0,28,'#8fa1b8','#dfe7f2',6)});if(tm>1/v)at(c,790,y-125,pop(p(tm,1/v+.1,.3)),()=>T(c,res,0,0,56,col))});
 row(600,'速い',[.22,.4,.56,.76],a-.3,1.6,'破片が増える',RD,p(a,0,.25));row(990,'毎秒1ミリ',[.5],b-.2,.55,'平均3つ未満',GR,b>0?p(b,0,.25):.25);T(c,'※折れ方は、イメージ',540,1215,32,'#b9c6d8',{w:700})},
limit(c,s){const t=s.t,a=s.L(1);bg(c);T(c,'この研究の限界',540,430,66);const L=(x,on,col)=>rr(c,x-215,520,430,560,24,'#142238',col,6);
 L(290,1,GR);ci(c,290,690,78,Y,YD,10);at(c,290,860,.42,()=>rod(c,seg(0,0,1),34));T(c,'まっすぐで',290,945,48);T(c,'丸い棒',290,1010,56,GR);
 al(c,a>0?p(a,0,.3):.25,()=>{L(790,1,RD);rr(c,690,662,200,56,20,Y,YD,10);at(c,790,860,1,()=>{ln(c,Array.from({length:20},(_,i)=>[-160+i*17,Math.sin(i*.7)*9]),YD,40);ln(c,Array.from({length:20},(_,i)=>[-160+i*17,Math.sin(i*.7)*9]),Y,30)});T(c,'平たいパスタ',790,945,48);T(c,'当てはめられない',790,1010,46,'#ff9d9d')});T(c,'(断面)',290,585,36,'#b9c6d8',{w:700});T(c,'(断面)',790,585,36,'#b9c6d8',{w:700})},
end(c,s){const t=s.t,a=s.L(1);if(a<0){table(c);report(c,540,830,2.35*pop(p(t,1.3,.45))+.001,-.05);at(c,540,440,1,()=>T(c,'この研究の始まりは…',0,0,66));return}
 table(c);const k=p(a,.7,.8);report(c,190,1145,.8,-.16);plate(c,800,1150,.9);const e=pt(1.2,1)[0];at(c,540,860,1,()=>rod(c,seg(1.2,0,1),18));hnd(c,540-e,860,-1);hnd(c,540+e,860,1);T(c,'最初の画面',540,440,70);
 if(k>0){c.beginPath();c.arc(190,1145,142+6*Math.sin(t*7),0,7);c.strokeStyle=G;c.lineWidth=11;c.globalAlpha*=k;c.stroke();c.globalAlpha=1;arrow(c,560,600,310,1010,G,14,k);tag(c,'机の上に「最終課題」',560,560,54,{c:G})}T(c,'※紙は、この動画の演出です',1010,1262,32,'#dfe7f2',{w:700,a:'right'})}
};
const M={};for(const k in S)M[k]=['解説用イラスト'];
M.why=['解説用イラスト','説明の元: Audoly & Neukirch (2005) PRL 95, 095505'];
module.exports={cover:{sc:'hook',t:2.05,lines:['スパゲッティは','[2つに折れない?]']},S,M,head:'スパゲッティの折れ方',src:'出典: Heisser et al., PNAS 115(35), 8665–8670 (2018)',init:async()=>{}};
