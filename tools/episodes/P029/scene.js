const K=require('../../kit.js');const {W,H,G,WH,BL,RD,GR,cl,p,pop,mix,ez,T,rr,ci,el,ln,at,al,arrow,cross,check,tag,bg,pict,journal,bubble,NV2,wash,rnd}=K;
// 自作の顔。q={sk:肌, sh:影, hr:髪, st:髪型, f:女性的な髪, gl:めがね, sm:笑顔, br:ひげ, b:背景, cl:服}
const face=(c,x,y,w,q,o={})=>{const s=w/300;c.save();c.beginPath();c.roundRect(x-w/2,y-w/2,w,w,22*s);c.clip();c.translate(x,y+14*s);c.scale(s,s);
 const g=c.createRadialGradient(0,-60,20,0,0,260);g.addColorStop(0,q.b||'#b9c9d6');g.addColorStop(1,q.b2||'#7f94a6');c.fillStyle=g;c.fillRect(-160,-180,320,340);
 if(q.st=='long'){c.beginPath();c.moveTo(-98,150);c.bezierCurveTo(-140,-20,-110,-150,0,-152);c.bezierCurveTo(110,-150,140,-20,98,150);c.closePath();c.fillStyle=q.hr;c.fill()}
 if(q.st=='bun'){ci(c,0,-140,40,q.hr)}
 if(q.st=='curl')for(let i=0;i<15;i++){const a=Math.PI*(.95+i/14*1.1);ci(c,Math.cos(a)*88,-38+Math.sin(a)*92,34,q.hr)}
 // 首と服
 rr(c,-34,50,68,90,20,q.sh);c.beginPath();c.moveTo(-150,170);c.bezierCurveTo(-140,112,-70,112,-36,104);c.quadraticCurveTo(0,140,36,104);c.bezierCurveTo(70,112,140,112,150,170);c.closePath();c.fillStyle=q.cl;c.fill();
 for(const d of[-1,1])el(c,d*80,-8,13,22,q.sh);
 // 顔の形
 c.beginPath();c.moveTo(-78,-40);c.bezierCurveTo(-84,-130,84,-130,78,-40);c.bezierCurveTo(80,34,48,88,0,92);c.bezierCurveTo(-48,88,-80,34,-78,-40);c.closePath();const h=c.createRadialGradient(-22,-30,14,0,0,130);h.addColorStop(0,q.sk);h.addColorStop(.6,q.sk);h.addColorStop(1,q.sh);c.fillStyle=h;c.fill();
 al(c,.22,()=>{for(const d of[-1,1])ci(c,d*46,28,18,'#d2564a')});
 // 目
 const bl=o.t!==undefined&&((o.t+(q.d||0))%3.6)<.13;for(const d of[-1,1]){if(bl){ln(c,[[d*32-15,-10],[d*32+15,-10]],'#2a2220',4)}else{c.beginPath();c.moveTo(d*32-19,-8);c.quadraticCurveTo(d*32,-24,d*32+19,-8);c.quadraticCurveTo(d*32,4,d*32-19,-8);c.closePath();c.fillStyle='#fbfaf6';c.fill();c.save();c.clip();ci(c,d*32,-10,9.5,q.ey||'#5a3a22');ci(c,d*32,-10,4.6,'#111');ci(c,d*32+3,-14,2.6,WH);c.restore();c.beginPath();c.moveTo(d*32-20,-7);c.quadraticCurveTo(d*32,-25,d*32+20,-7);c.strokeStyle='#2a2220';c.lineWidth=4;c.stroke()}
  c.beginPath();c.moveTo(d*14,-32);c.quadraticCurveTo(d*34,-44,d*54,-31);c.strokeStyle=q.bw||q.hr;c.lineWidth=q.f?5:8;c.lineCap='round';c.stroke()}
 // 鼻・口
 c.beginPath();c.moveTo(-5,-10);c.quadraticCurveTo(-9,18,-15,25);c.quadraticCurveTo(0,35,15,25);c.strokeStyle=q.sh;c.lineWidth=5;c.stroke();
 if(q.br){c.beginPath();c.moveTo(-64,24);c.bezierCurveTo(-52,96,52,96,64,24);c.bezierCurveTo(40,46,22,38,0,38);c.bezierCurveTo(-22,38,-40,46,-64,24);c.fillStyle=q.hr;c.globalAlpha=.85;c.fill();c.globalAlpha=1}
 const lp=q.lp||'#b5564c';if(q.sm){c.beginPath();c.moveTo(-27,49);c.quadraticCurveTo(0,58,27,49);c.quadraticCurveTo(0,82,-27,49);c.closePath();c.fillStyle='#fffdf8';c.fill();c.strokeStyle=lp;c.lineWidth=6;c.lineJoin='round';c.stroke()}else{c.beginPath();c.moveTo(-23,56);c.quadraticCurveTo(-8,48,0,52);c.quadraticCurveTo(8,48,23,56);c.quadraticCurveTo(0,70,-23,56);c.closePath();c.fillStyle=lp;c.fill()}
 // 前髪
 c.fillStyle=q.hr;c.beginPath();if(q.st=='long'){c.moveTo(-84,-14);c.bezierCurveTo(-98,-150,98,-150,84,-14);c.bezierCurveTo(70,-60,40,-84,-14,-92);c.bezierCurveTo(-44,-80,-72,-58,-84,-14)}else if(q.st=='curl'){c.moveTo(-82,-34);c.bezierCurveTo(-90,-140,90,-140,82,-34);c.bezierCurveTo(60,-82,-60,-82,-82,-34)}else if(q.st=='bun'){c.moveTo(-83,-22);c.bezierCurveTo(-94,-146,94,-146,83,-22);c.bezierCurveTo(64,-88,-64,-88,-83,-22)}else{c.moveTo(-83,-20);c.bezierCurveTo(-104,-156,104,-156,83,-20);c.bezierCurveTo(78,-62,58,-78,20,-70);c.bezierCurveTo(-20,-62,-60,-74,-83,-20)}c.closePath();c.fill();
 if(q.gl){for(const d of[-1,1])rr(c,d*32-25,-30,50,40,14,null,'#22262e',5);ln(c,[[-7,-14],[7,-14]],'#22262e',5)}
 c.restore();if(o.s!==0)rr(c,x-w/2,y-w/2,w,w,22*s,null,o.s||'#dfe7f2',o.lw||Math.max(3,8*s))};
const Q=[
{sk:'#f1c6a4',sh:'#d79f7b',hr:'#5b3a26',st:'long',f:1,sm:1,cl:'#4f7a8c',b:'#c9d4c4',b2:'#82957f',d:.4},
{sk:'#e8b88f',sh:'#c78f66',hr:'#201a18',st:'short',cl:'#35507a',b:'#c8cede',b2:'#8089a2',gl:1,d:1.5,lp:'#a65a4c'},
{sk:'#8a5a3c',sh:'#6b4229',hr:'#1c1412',st:'curl',f:1,sm:1,cl:'#c98a2e',b:'#cfd6d9',b2:'#8b979d',lp:'#8d3b36',d:2.2},
{sk:'#c08a5e',sh:'#9a6840',hr:'#17120f',st:'short',br:1,cl:'#6d7f55',b:'#d8cfc2',b2:'#9b8f80',lp:'#8f4a3c',d:.9},
{sk:'#f3cda8',sh:'#d8a57d',hr:'#15110f',st:'bun',f:1,cl:'#a2505f',b:'#c3d2dd',b2:'#7e95a6',d:2.9},
{sk:'#f3cfb6',sh:'#d9a68a',hr:'#a9793e',st:'short',sm:1,cl:'#5a5f6c',b:'#cad8c9',b2:'#879b86',ey:'#4a7592',d:1.9},
{sk:'#6f452c',sh:'#53301c',hr:'#120d0b',st:'short',sm:1,cl:'#dfe4ea',b:'#cdd3dd',b2:'#878f9e',lp:'#7a352f',d:3.1},
{sk:'#cc9668',sh:'#a57247',hr:'#1c1512',st:'long',f:1,cl:'#2f7a6d',b:'#dacfd5',b2:'#9c8b95',d:.1}];
const mini=(c,x0,y0,nx,ny,w,k,col,off=0)=>{for(let i=0;i<nx*ny;i++){const x=x0+(i%nx)*(w+12)+w/2,y=y0+Math.floor(i/nx)*(w+12)+w/2;at(c,x,y,pop(k*2.2-i/(nx*ny)),()=>face(c,0,0,w,Q[(i*3+off+Math.floor(i/nx))%8],{s:col,lw:4}))}};
const pct=(c,y,l,v,col,k,o={})=>{const x0=100,x1=980,X=v=>x0+(x1-x0)*v/100;T(c,l,x0,y-72,o.z||44,WH,{a:'left'});rr(c,x0,y-34,x1-x0,68,14,'#142238','#44597a',3);if(k>0)rr(c,x0,y-34,Math.max(20,(x1-x0)*v/100*k),68,14,col);if(k>.9)T(c,(o.f||(v=>v+'%'))(v),x1,y-76,62,col,{a:'right'})};
const half=(c,y0,y1)=>{for(let y=y0;y<y1;y+=26)ln(c,[[540,y],[540,Math.min(y1,y+13)]],WH,5)};
const S={
hook(c,s){const t=s.t,a=s.L(1);bg(c,'#28476b');const z=Math.sin(t*1.5)*4;T(c,'作り物の顔は、どっち?',540,425,66,G);[0,1].forEach(i=>{const x=290+i*500;at(c,x,760+(i?z:-z),pop(p(t,.05+i*.2,.35)),()=>face(c,0,0,440,Q[i],{t,s:i?BL:G}));at(c,x,1060,pop(p(t,.4+i*.2,.3)),()=>{ci(c,0,0,54,i?BL:G);T(c,'AB'[i],0,2,70,NV2,{st:0})})});if(a>0)at(c,540,1210,pop(p(a,.05,.3)),()=>tag(c,'答えは、最後に',0,0,56))},
intro(c,s){const t=s.t;bg(c);mini(c,105,660,4,2,208,p(t,0,.9),'#dfe7f2');wash(c,.35);journal(c,t,'PNAS','2022年 119巻8号 e2120481119','ランカスター大学 / カリフォルニア大学バークレー校',{y:500})},
set(c,s){const t=s.t,a=s.L(1);bg(c);T(c,'AIが作った顔',290,425,54,G);mini(c,75,490,4,5,98,p(t,.2,1.2),G);at(c,290,1105,pop(p(t,1.4,.3)),()=>T(c,'400枚',0,0,88,G));if(a>-.1){T(c,'本物の人の顔写真',790,425,50,'#9fd0ff');mini(c,575,490,4,5,98,p(a,.1,1.2),BL,3);at(c,790,1105,pop(p(a,1.6,.3)),()=>T(c,'400枚',0,0,88,'#9fd0ff'))}T(c,'性別と人種の数をそろえて選択',540,1195,36,'#dfe7f2',{w:700})},
e1(c,s){const t=s.t,a=s.L(1);bg(c);if(a<0){T(c,'実験1: 315人',540,425,64);const i=Math.floor(t/1.15)%4,q=[2,5,4,3][i];face(c,540,690,400,Q[q],{t});[['本物',290,BL],['作り物',790,G]].forEach(([l,x,col],j)=>{const on=(t%1.15)>.55&&(i%2==j);rr(c,x-190,960,380,130,26,on?col:'#142238',col,7);T(c,l,x,1026,62,on?NV2:WH,{st:0})});T(c,'1人 128枚',540,1170,50);return}
 T(c,'実験1の正解率',540,440,62);pct(c,720,'315人',48.2,G,p(a,.3,.9));half(c,650,800);T(c,'当てずっぽう 50%',540,850,42);if(a>2.2)at(c,540,1030,pop(p(a,2.2,.35)),()=>tag(c,'見分けられていない',0,0,64,{c:G}))},
e2(c,s){const t=s.t,a=s.L(1);bg(c);if(a<0){T(c,'実験2: 別の219人',540,425,64);face(c,310,700,360,Q[6],{t});at(c,760,610,pop(p(t,.5,.3)),()=>{rr(c,-215,-105,430,210,24,'#142238',G,6);T(c,'見分けるコツ',0,-40,50,G);T(c,'画像の不自然な所を',0,22,38,WH);T(c,'例で学ぶ',0,68,38,WH)});at(c,760,850,pop(p(t,2.6,.3)),()=>{rr(c,-215,-85,430,170,24,'#142238',GR,6);T(c,'1枚ごとに',0,-34,42);T(c,'答え合わせ',0,30,56,GR)});return}
 T(c,'正解率',540,440,62);pct(c,640,'実験1: コツなし',48.2,'#8fa1b8',1);pct(c,880,'実験2: コツと答え合わせあり',59,G,p(a,.2,.7),{f:v=>'59.0%'});half(c,600,680);half(c,842,920);T(c,'当てずっぽう 50%',540,1000,40);T(c,'練習を続けても、後半は伸びず',540,1120,46,'#dfe7f2')},
tr(c,s){const t=s.t,a=s.L(1),b=s.L(2),d=s.L(3);bg(c);T(c,'実験3: 別の223人',540,425,60);if(a<0){face(c,540,680,340,Q[7],{t});T(c,'信頼できそう?',540,905,54,G);const k=Math.floor(cl((t-1.6)/2.6)*4.99);for(let i=0;i<7;i++){const x=150+i*130,on=t>1.6&&i==k;ci(c,x,1020,50,on?G:'#142238',G,5);T(c,String(i+1),x,1022,52,on?NV2:WH,{st:0})}T(c,'まったく',150,1115,36);T(c,'とても',930,1115,36);return}
 const X=v=>150+(v-1)/6*780,y=760;ln(c,[[150,y],[930,y]],'#8fa1b8',10);for(let i=1;i<8;i++){ln(c,[[X(i),y-16],[X(i),y+16]],'#8fa1b8',6);T(c,String(i),X(i),y+54,40)}
 at(c,X(4.48),y,pop(p(a,.4,.35)),()=>{ci(c,0,0,18,BL,WH,4)});at(c,360,570,pop(p(a,.4,.35)),()=>{T(c,'本物 4.48',0,0,68,'#9fd0ff')});al(c,p(a,.5,.2),()=>ln(c,[[450,612],[X(4.48)-6,y-26]],BL,5));
 if(b>0){at(c,X(4.82),y,pop(p(b,.3,.35)),()=>ci(c,0,0,18,G,WH,4));at(c,760,570,pop(p(b,.3,.35)),()=>T(c,'AI 4.82',0,0,68,G));al(c,p(b,.4,.2),()=>ln(c,[[700,612],[X(4.82)+6,y-26]],G,5))}
 if(d>0)at(c,540,970,pop(p(d,.2,.35)),()=>{rr(c,-330,-90,660,180,26,'rgba(10,18,32,.95)',G,7);T(c,'差は 0.34点',0,-22,72,G);T(c,'7段階のうち',0,48,40)});T(c,'※顔の印象の点数。人柄を調べたものではない',540,1180,34,'#b9c6d8',{w:700})},
why(c,s){const t=s.t,a=s.L(1);bg(c);T(c,'研究者が考えた理由の一つ',540,425,56);[0,3,4,5].forEach((q,i)=>{const k=p(t,1.0,1.2);const x=mix(165+i*250,540,k),y=mix(640,760,k);al(c,i?1-p(t,1.7,.5):1-p(t,1.7,.5),()=>face(c,x,y,mix(215,300,k),Q[q]))});al(c,p(t,1.7,.5),()=>face(c,540,760,330,{sk:'#e2b48e',sh:'#bf8c66',hr:'#3a281e',st:'short',f:1,sm:1,cl:'#5d7480',b:'#cdd3d3',b2:'#8b9596'},{t,s:G}));al(c,p(t,1.9,.4),()=>T(c,'平均的な顔に近い?',540,985,56,G));if(a>0)at(c,540,1130,pop(p(a,.3,.35)),()=>tag(c,'まだ確かめられていない',0,0,56,{c:'#ff9d9d',s:RD}))},
re(c,s){const t=s.t,a=s.L(1),b=s.L(2),d=s.L(3);bg(c);if(a<0){journal(c,t,'Psychological Science','2023年 34巻12号','同じデータ(315人)を、別のチームが再分析',{y:560});at(c,540,880,pop(p(t,1.6,.35)),()=>{T(c,'顔の人種ごとに分けると…',0,0,60,G)});return}
 T(c,'「本物」と答えられた割合',540,425,58);pct(c,620,'白人の顔: AI',69.5,G,p(a,.5,.7));pct(c,775,'白人の顔: 本物',52.2,BL,p(b,.1,.6));if(d>-.05){pct(c,960,'ほかの人種の顔: AI',50.5,G,p(d,.2,.6));pct(c,1115,'ほかの人種の顔: 本物',51.3,BL,p(d,.5,.6))}half(c,586,810);if(d>0)half(c,926,1150);T(c,'点線は 50%',540,1200,34,'#b9c6d8',{w:700})},
limit(c,s){const t=s.t,a=s.L(1);bg(c);T(c,'この研究の限界',540,425,60);if(a<0){[0,1,2,3,4,5].forEach(i=>{const x=215+(i%3)*325,y=640+Math.floor(i/3)*310,o=i==1||i==3;al(c,o?1-.75*p(t,1.2,.4):1,()=>face(c,x,y,270,Q[(i+2)%8]));if(o)at(c,x,y,pop(p(t,1.2,.35)),()=>cross(c,0,0,70));else at(c,x+100,y+100,pop(p(t,1.6,.3)),()=>{ci(c,0,0,36,'#0d1726');check(c,0,0,20)})});T(c,'不自然な所が目立つ顔は、外してある',540,1175,46,G)}
 else{at(c,540,700,pop(p(a,.1,.35)),()=>{rr(c,-360,-150,720,300,28,'#142238',G,8);T(c,'使ったAIは 1種類',0,-50,70,G);T(c,'StyleGAN2(2020年に発表)',0,50,46)});at(c,540,1000,pop(p(a,1.1,.35)),()=>T(c,'今のAIでも同じとは、かぎらない',0,0,54))}},
end(c,s){const t=s.t,a=s.L(1),b=s.L(2);bg(c,'#28476b');T(c,a>0?'答え: 両方':'作り物の顔は、どっち?',540,425,a>0?90:66,G);[0,1].forEach(i=>{const x=290+i*500;const k=b>0?p(b,.3+i*.2,1.4):0;face(c,x,760,440,Q[i],{t:s.t,s:a>0?RD:(i?BL:G)});if(k>0){c.save();c.beginPath();c.rect(x-220,540,440,440*k);c.clip();rr(c,x-220,540,440,440,32,'#0b1420',GR,8);const r=rnd(11+i*7);const N=['face','hair','eyes','nose','mouth','skin','fill','curve'];for(let j=0;j<11;j++){const nm=N[Math.floor(r()*8)];T(c,`${nm}(${Math.floor(r()*300)}, ${Math.floor(r()*300)})`,x-190,575+j*38,30,['#7ee2a0','#9fd0ff','#ffd76a'][j%3],{a:'left',st:0,w:700})}c.restore()}if(a>0&&b<0)at(c,x,1000,pop(p(a,.1+i*.15,.3)),()=>tag(c,'作り物',0,0,60,{c:'#ff9d9d',s:RD}));if(b>0)T(c,'顔 '+'AB'[i],x,1030,56)});if(b>0){at(c,540,1130,pop(p(b,.5,.3)),()=>tag(c,'プログラムで描いた顔',0,0,58,{c:G}));T(c,'※この動画の演出です。実験の画像ではありません',540,1230,36,'#dfe7f2',{w:700})}}
};
const N0='顔はすべて自作イラスト(実験の画像ではありません)';
const M={};for(const k in S)M[k]=['解説用イラスト'];for(const k of['set','e1','e2','tr','limit'])M[k]=['解説用イラスト',N0];
M.re=['解説用イラスト','別の研究: Miller et al. (2023) Psychol. Sci. 34, 1390–1403'];
module.exports={cover:{sc:'hook',t:2.6,lines:['AIの顔と、本物の顔','[315人の正解率 約48%]']},S,M,head:'AIの顔は見分けられる?',src:'出典: Nightingale & Farid, PNAS 119(8), e2120481119 (2022)',init:async()=>{}};
