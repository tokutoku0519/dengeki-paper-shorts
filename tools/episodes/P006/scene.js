const K=require('../../kit.js');const {W,H,G,WH,BL,RD,GR,cl,p,pop,mix,ez,T,rr,ci,el,ln,at,al,arrow,cross,check,tag,bg,pict,journal,bars,NV2,wash}=K;
const BK='#1c2029',B2='#343b4a';
// お面(自作デザインの原始人風)。v: 0=危険なお面 1,2=似ているお面
const mask=(c,x,y,s,v=0,o={})=>at(c,x,y,s,()=>{const hr=['#4a2d1a','#4a2d1a','#4a2d1a'][v],sk='#c98d60',dk='#8f5c39';
 c.beginPath();for(let i=0;i<=26;i++){const a=Math.PI*.82+i/26*Math.PI*1.36,r=i%2?152:122;c.lineTo(Math.cos(a)*r,Math.sin(a)*r-14)}c.closePath();c.fillStyle=hr;c.fill();
 c.beginPath();c.roundRect(-96,-108,192,220,[84,84,80,80]);c.fillStyle=sk;c.fill();c.strokeStyle=dk;c.lineWidth=5;c.stroke();
 // ひげ
 const bl=v==1?178:150;c.beginPath();c.moveTo(-100,18);for(let i=0;i<=10;i++){const u=i/10;c.lineTo(-100+u*200,(i%2?1:.84)*(70+(bl-70)*Math.sin(u*Math.PI)))}c.lineTo(100,18);c.bezierCurveTo(60,44,-60,44,-100,18);c.closePath();c.fillStyle=hr;c.fill();
 // まゆ: 0=つながる 1=左右に分かれる 2=つながらず細い八の字
 if(v==0)ln(c,[[-80,-34],[-40,-52],[0,-34],[40,-52],[80,-34]],hr,26);if(v==1)for(const q of[-1,1])ln(c,[[q*82,-40],[q*28,-44]],hr,26);if(v==2)for(const q of[-1,1])ln(c,[[q*80,-30],[q*26,-56]],hr,16);
 for(const q of[-1,1]){el(c,q*42,-4,22,17,'#20140d');ci(c,q*42+(o.look||0),-4,7,'#f3e6d2')}
 el(c,0,26,v==2?20:32,22,'#b5764c');for(const q of[-1,1])ci(c,q*12,32,5,dk);rr(c,-36,64,72,22,10,'#20140d');
 if(v!=2)for(const q of[-1,1])ln(c,[[q*20-7,66],[q*20+7,66],[q*20,80]],null,0,{close:1,fill:WH});
 if(o.hat){el(c,0,-96,190,30,'#d9b566');c.beginPath();c.roundRect(-92,-196,184,106,[60,60,8,8]);c.fillStyle='#e6c67b';c.fill();rr(c,-94,-120,188,24,4,'#8d4a34');for(let i=-3;i<=3;i++)ln(c,[[i*26,-188+Math.abs(i)*6],[i*27,-124]],'rgba(140,100,40,.35)',3)}},o.rot||0);
const hat=(c,x,y,s)=>at(c,x,y,s,()=>{el(c,0,60,190,34,'#d9b566');c.beginPath();c.roundRect(-92,-46,184,106,[60,60,8,8]);c.fillStyle='#e6c67b';c.fill();rr(c,-94,34,188,24,4,'#8d4a34')});
// お面をつけた人(全身)。原点=足もと。高さ約440
const man=(c,x,y,s,o={})=>at(c,x,y,s,()=>{const t=o.t||0,w=o.walk?Math.sin(t*5)*26:0,b=o.walk?Math.abs(Math.sin(t*5))*6:0,ct=o.coat||'#5b7a5c',cd=o.cd||'#46614a';el(c,0,2,90,15,'rgba(0,0,0,.25)');
 for(const q of[-1,1]){ln(c,[[q*20,-150-b],[q*24+w*q,-16]],'#39445a',46);el(c,q*26+w*q+6,-8,32,14,'#2a2320')}
 rr(c,-68,-300-b,136,170,[46,46,16,16],ct);ln(c,[[0,-296-b],[0,-134-b]],cd,5);
 if(o.net){for(const q of[-1,1])ln(c,[[q*58,-268-b],[q*70,-210-b],[90,-200-b]],q<0?cd:ct,34)}else for(const q of[-1,1]){ln(c,[[q*58,-270-b],[q*84,-205-b],[q*76-w*q,-140-b]],cd,34);ci(c,q*76-w*q,-134-b,17,'#e8bd97')}
 if(o.plain){ln(c,[[0,-300-b],[0,-330-b]],'#d9d3c6',40);rr(c,-52,-420-b,104,124,50,'#e9d9c4','#a8937a',4);for(const q of[-1,1])ci(c,q*22,-366-b,7,'#20140d');ln(c,[[-34,-388-b],[-12,-388-b]],'#8a7358',8);ln(c,[[12,-388-b],[34,-388-b]],'#8a7358',8);ln(c,[[-16,-328-b],[16,-328-b]],'#a5644f',6);c.beginPath();c.arc(0,-376-b,56,Math.PI,0);c.closePath();c.fillStyle='#9a9ea8';c.fill();ci(c,0,-352-b,8,'#cfae8d')}
 else mask(c,0,-360-b,.62,0,{hat:o.hat,look:o.look})});
// アメリカガラス(自作)。原点=足もと。向き: 右。o.sc=鳴きたてる
const crow=(c,x,y,s,o={})=>{const t=o.t||0,k=o.sc?1:0,f=k*Math.sin(t*22),d=o.d||1;at(c,x,y+(k?-Math.abs(Math.sin(t*6))*4:0),s,()=>{c.scale(d,1);
 for(const q of[-10,14]){ln(c,[[q,-34],[q+4,-2]],'#4a505c',7);ln(c,[[q-8,0],[q+20,0]],'#4a505c',6)}if(o.band)rr(c,5,-26,18,12,3,o.band);
 ln(c,[[-58,-62],[-150,-34+f*14],[-138,-14+f*14],[-52,-40]],BK,8,{close:1,fill:BK});el(c,-4,-66,72,42,BK,-.22);
 ln(c,[[-40,-92],[-104,-62+f*26-k*30],[-60,-48],[26,-64]],B2,6,{close:1,fill:B2});
 ci(c,58,-112,33,BK);ln(c,[[20,-92],[52,-86]],BK,44);const m=k*(.35+.25*Math.max(0,Math.sin(t*12)));
 at(c,84,-114,1,()=>ln(c,[[-6,-14],[56,k?4:8],[-4,10]],'#0d0f14',4,{close:1,fill:'#3c4250'}),-m*.6);at(c,84,k?-106:-110,1,()=>ln(c,[[-6,-2],[46,5],[-6,12]],'#0d0f14',4,{close:1,fill:'#3c4250'}),m*.8);
 ci(c,66,-120,7,WH);ci(c,68,-120,4,'#0b0d12');
 if(k)for(let i=0;i<3;i++){const a=-.55+i*.4;ln(c,[[152+Math.cos(a)*14,-108+Math.sin(a)*44],[152+Math.cos(a)*(44+8*Math.sin(t*12)),-108+Math.sin(a)*84]],G,8)}})};
const fly=(c,x,y,s,t,d=1)=>at(c,x,y,s,()=>{c.scale(d,1);const f=Math.sin(t*9)*40;ln(c,[[0,0],[-60,-50-f],[-118,-24-f*1.5],[-50,8]],BK,6,{close:1,fill:BK});ln(c,[[10,0],[40,-56-f],[-10,-70-f*1.4],[-24,4]],B2,6,{close:1,fill:B2});el(c,0,4,58,20,BK);ci(c,56,-4,18,BK);ln(c,[[70,-10],[100,2],[70,4]],null,0,{close:1,fill:'#3c4250'});ln(c,[[-50,0],[-100,-6],[-94,18]],null,0,{close:1,fill:BK})});
// 大学構内
const campus=(c,o={})=>{const g=c.createLinearGradient(0,200,0,1000);g.addColorStop(0,'#7fa9c4');g.addColorStop(1,'#d5e3dc');c.fillStyle=g;c.fillRect(0,-60,W,H);
 rr(c,90,560,420,420,8,'#b98b72');for(let i=0;i<4;i++)for(let j=0;j<3;j++)rr(c,130+i*92,610+j*112,56,72,[28,28,4,4],'#54697d');ln(c,[[70,562],[300,470],[530,562]],'#8d5f4c',8,{close:1,fill:'#a37059'});
 for(const [x,s] of[[660,1],[960,1.25]]){rr(c,x-16*s,820,32*s,180,6,'#6b4d38');for(const q of[[-50,0,74],[46,-14,80],[0,-76,86]])ci(c,x+q[0]*s,790+q[1]*s,q[2]*s,'#6f9466')}
 c.fillStyle='#8fae74';c.fillRect(0,970,W,900);c.beginPath();c.moveTo(0,1130);c.lineTo(W,1090);c.lineTo(W,1240);c.lineTo(0,1280);c.closePath();c.fillStyle='#d6c9ad';c.fill()};
const S={
hook(c,s){const t=s.t,a=s.L(1);campus(c);man(c,540,1240,1.6,{t,look:Math.sin(t*2)*4});crow(c,190,1250,1.15,{t,sc:t>1.0});crow(c,900,1250,1.15,{t:t+.4,sc:t>1.3,d:-1});crow(c,960,800,.8,{t:t+.8,sc:t>1.7,d:-1});if(a>0)at(c,540,430,pop(p(a,.9,.35)),()=>tag(c,'2年半をすぎても',0,0,58,{c:G}))},
intro(c,s){const t=s.t;campus(c);crow(c,300,1230,1.5,{t});crow(c,800,1240,1.5,{t,d:-1});journal(c,t,'Animal Behaviour','2010年 79巻 699–707ページ','ワシントン大学 ほか',{y:500})},
trap(c,s){const t=s.t,a=s.L(1);campus(c);if(a<0){man(c,230,1240,1.35,{t,hat:1,net:1});man(c,470,1200,1.15,{t:t+1,hat:1,net:1,coat:'#7b6a8c',cd:'#5f5070'});const k=p(t,3.0,.5);for(let i=0;i<7;i++)crow(c,690+(i%4)*92+(i>3?40:0),1130+Math.floor(i/4)*95,.62,{t:t+i,d:i%2?1:-1});if(k>0)al(c,.95,()=>{const w=mix(20,430,k),h=mix(20,280,k),cx=mix(420,840,k),cy=mix(980,1130,k);for(let i=0;i<=8;i++){ln(c,[[cx-w/2+i*w/8,cy-h/2],[cx-w/2+i*w/8+8,cy+h/2]],WH,3);ln(c,[[cx-w/2,cy-h/2+i*h/8],[cx+w/2,cy-h/2+i*h/8+6]],WH,3)}});at(c,540,470,pop(p(t,.3,.35)),()=>tag(c,'2006年2月 ワシントン大学',0,0,48));if(k>.9)at(c,830,900,pop(p(t,3.6,.3)),()=>tag(c,'7羽',0,0,76,{c:G}))}
 else{const k=p(a,1.3,1.6);if(k<=0)crow(c,480,1180,3,{t,band:'#ff5a4d'});else for(let i=0;i<7;i++)fly(c,mix(200+i*110,170+i*122,k),mix(1180-(i%2)*70,600+(i%3)*120,k),.85,t+i*.3);at(c,540,460,pop(p(a,.1,.3)),()=>tag(c,k<=0?'足輪で見分ける':'20分以内に放した',0,0,58,{c:G}));if(k<=0){c.strokeStyle=G;c.lineWidth=8;c.beginPath();c.arc(522,1120,64,0,7);c.stroke()}}},
walk(c,s){const t=s.t,a=s.L(1);campus(c);if(a<0){const x=mix(200,820,cl(t/4.6));man(c,x,1230,1.45,{t,walk:1});crow(c,130,1270,.9,{t});at(c,540,470,pop(p(t,.4,.35)),()=>tag(c,'1回1〜2時間、2.5kmのコース',0,0,48))}
 else{wash(c,.35,'#0a1322');man(c,290,1200,1.5,{t});al(c,p(a,.5,.3),()=>man(c,790,1200,1.5,{t,plain:1,coat:'#5b7a5c'}));at(c,290,470,pop(p(a,.1,.3)),()=>tag(c,'危険なお面',0,0,54,{c:'#ff9d9d',s:RD}));at(c,790,470,pop(p(a,.8,.3)),()=>tag(c,'ほかのお面',0,0,54));T(c,'捕まえた時に使用',290,1240,38);T(c,'使っていない',790,1240,38)}},
scold(c,s){const t=s.t;campus(c);crow(c,440,1180,3.1,{t,sc:1});at(c,540,455,pop(p(t,.3,.3)),()=>tag(c,'警戒の行動',0,0,60,{c:G}));at(c,230,680,pop(p(t,1.0,.3)),()=>tag(c,'羽や尾をふるわせる',0,0,40));at(c,800,640,pop(p(t,2.4,.3)),()=>tag(c,'するどく、くり返し鳴く',0,0,40))},
res(c,s){const t=s.t,a=s.L(1);bg(c);T(c,'鳴きたてたカラスの割合',540,410,58);mask(c,205,620,.62,0);bars(c,[{l:'捕まえる前',v:5,c:'#5f7ea6',k:p(t,.4,.4),f:()=>'5%未満',z:54},{l:'直後',v:26,c:G,k:p(t,3.6,.8),u:'%',z:96},{l:'観察の終わり',v:66,c:RD,k:p(a,1.8,.9),u:'%',z:96}],{max:80,h:470,y:1060,bw:200,lz:42,x1:a>0?990:990});T(c,'※アメリカの大学での実験。1回の調査で出会ったカラスのうち',540,1180,30,'#b9c6d8',{w:700});if(a>0)al(c,p(a,2.4,.3),()=>T(c,'終わりの時期に鳴いた数の平均: 危険なお面19羽、ほかのお面7羽',540,1232,30,'#dfe7f2',{w:700}))},
hat(c,s){const t=s.t,a=s.L(1),b=s.L(2);bg(c);if(a<0){T(c,'カラスが見ていたのは?',540,440,66);mask(c,540,860,1.35,0,{hat:1});return}
 if(b<0){hat(c,540,650,1.35);at(c,540,440,pop(p(a,.1,.3)),()=>tag(c,'帽子だけ',0,0,62));crow(c,480,1150,1.9,{t});at(c,850,850,pop(p(a,1.8,.35)),()=>tag(c,'反応は弱い',0,0,54,{c:'#8fd0ff',s:BL}));return}
 const k=p(b,.5,.7);at(c,540,440,pop(p(b,.1,.3)),()=>tag(c,'お面を、上下さかさま',0,0,58));mask(c,540,720,1.1,0,{rot:Math.PI*k});crow(c,220,1225,1.15,{t,sc:b>1.8});crow(c,860,1225,1.15,{t:t+.3,sc:b>1.8,d:-1});if(b>1.8)at(c,540,960,pop(p(b,1.9,.35)),()=>tag(c,'反応は同じくらい',0,0,58,{c:G}))},
site(c,s){const t=s.t,a=s.L(1);bg(c);T(c,'シアトル周辺の、別の4か所',540,415,56);const cs=['#d7a98a','#e6c3a4','#b98566','#efd2b4'],hs=['#6d6f78','#4a3427','#23211f','#a98a55'];const face=(x,y,z,i)=>at(c,x,y,z,()=>{rr(c,-50,-62,100,124,46,cs[i],'#8a6a52',4);c.beginPath();c.arc(0,-20,54,Math.PI,0);c.closePath();c.fillStyle=hs[i];c.fill();for(const q of[-1,1])ci(c,q*20,-2,6,'#20140d');ln(c,[[-16,36],[16,36]],'#94503f',6);if(i==2)ln(c,[[-24,22],[24,22]],hs[i],12);if(i==1)for(const q of[-1,1])ci(c,q*20,-2,17,null,'#33302c',4)});
 for(let i=0;i<4;i++){const x=290+(i%2)*500,y=630+Math.floor(i/2)*330;at(c,x,y,pop(p(t,.2+i*.2,.3)),()=>{rr(c,-225,-145,450,290,22,'#1d3550',a>0?G:'#5b7594',5);T(c,'場所'+'ABCD'[i],-150,-105,34,'#dfe7f2');face(a>0?-125:0,20,a>0?1.15:1.35,i);if(a>0){crow(c,110,110,.66,{t:t+i*.3,sc:1,d:-1});}})}
 if(a<0)T(c,'※お面をつけた研究者。顔は架空のイラスト',540,1200,34,'#b9c6d8',{w:700});else at(c,540,1200,pop(p(a,.6,.35)),()=>tag(c,'その場所で捕獲に使った顔に、強く反応',0,0,46,{c:G}))},
limit(c,s){const t=s.t,a=s.L(1),b=s.L(2);if(b>0){bg(c);T(c,'調べた鳥',540,425,60);crow(c,250,900,1.75,{t});check(c,270,1010,46);T(c,'アメリカガラス',285,1120,52,G);crow(c,760,900,1.75,{t,d:-1});cross(c,790,1010,42);T(c,'日本のカラス',790,1120,52);T(c,'※種類がちがう(イラストは共通)',540,1215,32,'#b9c6d8',{w:700});return}
 campus(c);const n=10,pos=[[150,1120],[330,1090],[520,1110],[700,1085],[890,1115],[230,1245],[420,1235],[610,1250],[790,1235],[950,1255]];if(a<0){pos.forEach(([x,y],i)=>crow(c,x,y,.62,{t:t+i*.21,sc:1,d:i%2?-1:1,band:i==2||i==6?'#ff5a4d':0}));at(c,540,470,pop(p(t,.8,.35)),()=>tag(c,'多くは、捕まっていない鳥',0,0,56,{c:G}));tag(c,'※論文に、著者らの未発表データとして記載。数はイメージ',540,570,30,{s:0})}
 else{pos.forEach(([x,y],i)=>crow(c,x,y,.62,{t:t+i*.21,sc:a>i*.22,d:i%2?-1:1,band:i==2||i==6?'#ff5a4d':0}));at(c,540,470,pop(p(a,.4,.35)),()=>tag(c,'声につられた鳥も?',0,0,60,{c:G}))}},
quiz(c,s){const t=s.t;bg(c);T(c,'最初のお面は、どれ?',540,440,76,G);[1,0,2].forEach((v,i)=>at(c,200+i*340,800,pop(p(t,.15+i*.2,.3)),()=>{rr(c,-160,-225,320,450,24,'#1d3550','#8fa1b8',6);mask(c,0,-30,.92,v);T(c,String(i+1),0,180,72)}));const e=s.k[0]+2.9,d=t-e;if(d>-.2){const n=Math.min(2,2-Math.floor(d/.85));if(n>0)at(c,540,1140,1,()=>{ci(c,0,0,70,'#0d1726',G,8);T(c,String(n),0,2,84,G)})}},
ans(c,s){const t=s.t,a=s.L(1);if(a<0){bg(c);T(c,'正解は、2番',540,440,84,G);[1,0,2].forEach((v,i)=>al(c,i==1?1:.3,()=>at(c,200+i*340,800,1,()=>{rr(c,-160,-225,320,450,24,'#1d3550',i==1?G:'#8fa1b8',i==1?12:6);mask(c,0,-30,.92,v);T(c,String(i+1),0,180,72)})));T(c,'まゆが、つながっている',540,1110,52);return}
 campus(c);man(c,540,1240,1.6,{t,look:Math.sin(t*2)*4});crow(c,190,1250,1.15,{t,sc:1});crow(c,900,1250,1.15,{t:t+.4,sc:1,d:-1});T(c,'※クイズは、この動画の演出です。実験ではありません',540,440,34,WH,{w:700})}
};
const M={};for(const k in S)M[k]=['解説用イラスト'];
module.exports={cover:{sc:'hook',t:3.1,lines:['このお面を見ると','[カラスが騒ぐ]']},S,M,head:'お面の顔に騒ぐカラス',src:'出典: Marzluff et al., Animal Behaviour 79, 699–707 (2010)',init:async()=>{}};
