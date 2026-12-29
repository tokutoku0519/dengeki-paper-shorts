const K=require('../../kit.js');const {W,H,G,WH,BL,RD,GR,cl,p,pop,mix,ez,T,rr,ci,el,ln,at,al,arrow,cross,check,tag,bg,journal,bars,NV2,wash}=K;const fs=require('fs');
const BK='#20232b',YB='#f5b921',WD='#d9a866',WDD='#9a6b34',PU='#8e63c7';
let DUR=95;
// 木の玉。rot=回転
const ball=(c,x,y,r,rot,col=WD,d=WDD)=>at(c,x,y,r/60,()=>{ci(c,0,0,60,col,d,5);c.save();c.beginPath();c.arc(0,0,57,0,7);c.clip();c.rotate(rot);for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(-70,i*24);c.quadraticCurveTo(0,i*24+12,70,i*24-4);c.strokeStyle='rgba(90,55,20,.32)';c.lineWidth=5;c.stroke()}el(c,20,-14,11,7,'rgba(90,55,20,.5)');c.restore();el(c,-20,-26,16,9,'rgba(255,255,255,.4)',-.5)});
// ハチ(横から、右向き)。原点=胸の下
const beeS=(c,x,y,s,t,o={})=>at(c,x,y,s,()=>{const w=Math.sin(t*(o.sp??9))*7;for(const [a,b,k] of (o.hold?[[50,-30,1],[26,-14,-1],[-6,-2,1],[60,-50,-1]]:[[44,40,1],[12,44,-1],[-22,42,1]]))ln(c,o.hold?[[a-26,b-26],[a+16,b-2+w*k*.4],[a+48,b-30+w*k]]:[[a-14,b-44],[a+4+w*k*.4,b-20],[a+10+w*k,b]],BK,9);
 // 腹
 c.save();c.translate(-78,-50);c.rotate(-.16);c.save();c.beginPath();c.ellipse(0,0,88,60,0,0,7);c.clip();c.fillStyle=BK;c.fillRect(-100,-70,200,140);c.fillStyle=YB;c.fillRect(0,-70,34,140);c.fillStyle='#f4efe2';c.fillRect(-100,-70,42,140);c.restore();c.beginPath();c.ellipse(0,0,88,60,0,0,7);c.strokeStyle='#0c0e13';c.lineWidth=5;c.stroke();c.restore();
 // 胸
 ci(c,10,-60,54,BK,'#0c0e13',5);c.save();c.beginPath();c.arc(10,-60,52,0,7);c.clip();c.fillStyle=YB;c.fillRect(24,-120,34,130);c.restore();
 for(let i=0;i<9;i++){const a=-2.6+i*.28;ln(c,[[10+Math.cos(a)*50,-60+Math.sin(a)*50],[10+Math.cos(a)*63,-60+Math.sin(a)*63]],i>5?YB:BK,6)}
 // 頭
 el(c,72,-46,30,34,BK,.2);ci(c,80,-54,11,'#59616f');ci(c,83,-57,4,WH);ln(c,[[84,-74],[104,-104],[126,-100]],BK,6);ln(c,[[74,-78],[88,-112],[110,-116]],BK,6);
 // 羽
 al(c,.72,()=>{const f=o.fly?Math.sin(t*50)*.5:0;el(c,-46,-122,74,25,'#dcecf7',.32+f);el(c,-24,-128,58,20,'#f2f8fc',.62+f)})},o.rot||0,o.al??1);
// ハチ(上から、+x向き)
const beeT=(c,x,y,s,ang,t,o={})=>at(c,x,y,s,()=>{const w=Math.sin(t*14+(o.ph||0))*6;const E='#8d9ab0';for(const q of[-1,1])for(const l of[[[20,q*18],[44,q*40+w*q],[62,q*34]],[[4,q*22],[4-w*q,q*54]],[[-14,q*22],[-34+w*q,q*52]],[[56,q*9],[74,q*22]]])ln(c,l,E,13);el(c,46,0,21,25,E);el(c,-48,0,54,40,E);ci(c,8,0,36,E);for(const q of[-1,1]){ln(c,[[20,q*18],[44,q*40+w*q],[62,q*34]],BK,7);ln(c,[[4,q*22],[4-w*q,q*54]],BK,7);ln(c,[[-14,q*22],[-34+w*q,q*52]],BK,7)}
 c.save();c.beginPath();c.ellipse(-48,0,50,36,0,0,7);c.clip();c.fillStyle=BK;c.fillRect(-110,-50,130,100);c.fillStyle=YB;c.fillRect(-48,-50,20,100);c.fillStyle='#f4efe2';c.fillRect(-110,-50,34,100);c.restore();
 ci(c,8,0,32,BK);c.save();c.beginPath();c.arc(8,0,31,0,7);c.clip();c.fillStyle=YB;c.fillRect(18,-40,16,80);c.restore();el(c,46,0,17,21,BK);for(const q of[-1,1]){ln(c,[[56,q*9],[74,q*22]],BK,5);al(c,.65,()=>el(c,-34,q*36,46,15,'#e4f1fa',-q*.35))}},ang,o.al??1);
// 玉を転がすハチ(横)。原点=床の上の玉の位置
const roll=(c,x,y,s,d,t)=>{ball(c,x,y-60*s,60*s,d/(60*s));beeS(c,x-34*s,y-66*s,s*.82,t,{hold:1,rot:-.30})};
// 伏線: 画面の下のはしで、最初から玉を転がしているハチ
const runner=(c,s)=>{const x=mix(80,1000,cl(s.G/DUR));roll(c,x,1300,.42,x,s.G)};
const lab=(c,y=1080)=>{c.fillStyle='#2c5160';c.fillRect(0,-60,W,H);const g=c.createLinearGradient(0,300,0,y);g.addColorStop(0,'rgba(5,14,24,.55)');g.addColorStop(1,'rgba(255,255,255,.07)');c.fillStyle=g;c.fillRect(0,-60,W,y+60);c.fillStyle='#86a08e';c.fillRect(0,y,W,900);c.fillStyle='#a4bca9';c.fillRect(0,y,W,14)};
const nt=(c,s,y=1195,x=540)=>T(c,s,x,y,32,'#eef3fa',{w:700});
// 装置(上から): 巣(下)→道→エサ場(上)
const arena=(c,s,o={})=>{const x0=130,x1=950;rr(c,x0,470,x1-x0,640,22,'#e6e2d6','#8fa1b8',8);rr(c,x0+8,478,x1-x0-16,120,14,'#f3e7b5');T(c,'エサ場',540,538,50,NV2,{st:0});al(c,o.side??1,()=>{rr(c,150,625,265,465,18,'#cfc9b8','#9a927d',4);rr(c,665,625,265,465,18,'#cfc9b8','#9a927d',4)});rr(c,455,1100,170,60,10,'#59708f','#c8d1dc',5);T(c,'巣',540,1130,44,WH,{st:0})};
const PB=[];for(let i=0;i<9;i++)PB.push([-78+(i%3)*78,-140+Math.floor(i/3)*140]);const CO=[[WD,WDD],['#f2cf3f','#a88a12'],[PU,'#583a86']];
const S={
hook(c,s){const t=s.t,a=s.L(1);lab(c);const x=250+t*95;roll(c,x,1080,2.3,x,t);
 if(a<0)at(c,540,470,pop(p(t,.3,.35)),()=>T(c,'ころころ…',0,0,110,G));else at(c,540,460,pop(p(a,.1,.35)),()=>tag(c,'エサも、ごほうびも なし',0,0,68,{s:RD}));runner(c,s)},
intro(c,s){const t=s.t;lab(c);journal(c,t,'Animal Behaviour','2022年 194巻 239–251ページ','ロンドン大学クイーン・メアリー校 など',{y:490});beeS(c,560,990,2.15,t,{sp:3});at(c,540,1140,1,()=>tag(c,'マルハナバチ',0,0,54,{c:G}));runner(c,s)},
setup(c,s){const t=s.t,a=s.L(1),b=s.L(2),d=s.L(3);bg(c);if(a<0){T(c,'マルハナバチ 45匹',540,430,76);for(let i=0;i<45;i++){const x=130+(i%9)*103,y=560+Math.floor(i/9)*130;at(c,x,y,pop(p(t,.1+i*.025,.2)),()=>beeT(c,12,0,.62,-Math.PI/2+.25*Math.sin(i*2.1),t*.4,{ph:i}))}runner(c,s);return}
 if(d>0){T(c,'1日 3時間',540,440,76);const n=Math.min(18,Math.floor(p(d,.5,1.5)*18+.01));for(let i=0;i<18;i++){const x=160+(i%6)*152,y=600+Math.floor(i/6)*165;rr(c,x-62,y-62,124,124,16,i<n?'#5a4708':'#142238',i<n?G:'#33445f',5);T(c,String(i+1),x,y,56,i<n?G:'#51637e',{st:0})}T(c,`${Math.max(1,n)}日`+(n==18?'間':'目'),540,1110,100,G);runner(c,s);return}
 T(c,b<0?'エサ場までの道':'道の両わきに、玉',540,420,58);const z=b<0?p(b+10,9.9,.1)*0+0:p(b,0,.4);arena(c,s,{side:.35+.65*z});
 al(c,1,()=>{const k=(t*.35)%1;if(b<0){c.setLineDash([24,18]);ln(c,[[540,1080],[540,620]],GR,12);c.setLineDash([]);beeT(c,540,mix(1050,640,(a*.45)%1),.95,-Math.PI/2,t);}else beeT(c,540,860,.8,-Math.PI/2,t)});
 if(b>0){PB.forEach((q,i)=>{const [m,n]=CO[i%3];const e=pop(p(b,.3+i*.05,.25));const wob=b>2.0?Math.sin(t*3+i)*9:0;at(c,798+q[0]+wob,857+q[1],e,()=>ball(c,0,0,30,wob*.06,m,n));at(c,283+q[0],857+q[1],pop(p(b,.5+i*.05,.25)),()=>{rr(c,-24,14,48,20,5,'#4b7bb0');ball(c,0,0,30,0,m,n)})});
  al(c,p(b,1.9,.3),()=>tag(c,'動く玉',798,1175,48,{c:G}));al(c,p(b,3.2,.3),()=>tag(c,'固定した玉',283,1175,48))}runner(c,s)},
res(c,s){const t=s.t,a=s.L(1);bg(c);const n=Math.round(910*p(t,.7,1.6));if(a<0){T(c,'18日間、45匹の合計',540,440,62);const R=K.rnd(17);for(let i=0;i<Math.floor(n/910*120);i++){const x=90+R()*900,y=860+R()*320;const m=CO[i%3];ball(c,x,y,24,R()*6,...m)}T(c,`${n}回`,540,660,220,G)}
 else{T(c,'1匹が転がした回数',540,440,62);const k=p(a,.3,1.2);T(c,`${Math.round(mix(1,117,k))}回`,540,640,200,G);T(c,'いちばん少ないハチは 1回',540,795,46,'#dfe7f2');const x=mix(240,820,k);ln(c,[[80,1150],[1000,1150]],'#8fa1b8',6);roll(c,x,1148,1.5,x*1.5,t)}runner(c,s)},
food(c,s){const t=s.t,a=s.L(1);if(a<0){lab(c);roll(c,430,1080,2.2,430+t*30,t);at(c,330,435,pop(p(t,.1,.3)),()=>tag(c,'エサと、まちがえた?',0,0,56));const q=t-1.5;at(c,785,640,pop(p(q,.2,.3)),()=>{rr(c,-215,-110,430,220,24,'rgba(10,18,32,.95)',G,7);T(c,'口をのばさない',0,-46,46);T(c,'玉をかまない',0,38,46)})}
 else{bg(c);T(c,'エサを食べたあと、別の日にも',540,425,58);for(let i=0;i<45;i++){const x=130+(i%9)*103,y=545+Math.floor(i/9)*118,on=i<37;al(c,on?1:mix(1,.22,p(a,1.0,.5)),()=>beeT(c,x+12,y,.58,-Math.PI/2,t*.4,{ph:i}));if(on)at(c,x+30,y-32,pop(p(a,.9+i*.02,.2)),()=>ball(c,0,0,17,0))}T(c,'45匹中 37匹',540,1165,92,G)}runner(c,s)},
room(c,s){const t=s.t,a=s.L(1),b=s.L(2),d=s.L(3);bg(c);const Rm=(x,col,ds,n,k,bl)=>{rr(c,x-205,520,410,400,26,col,ds,10);rr(c,x-55,905,110,34,6,'#0f1c30');if(bl>0)for(let i=0;i<6;i++)at(c,x-110+(i%3)*110,650+Math.floor(i/3)*130,bl,()=>ball(c,0,0,38,t*.4+i));T(c,n,x,572,48,NV2,{st:0})};
 if(a<0){T(c,'別の42匹の実験',540,430,66);for(let i=0;i<42;i++)at(c,140+(i%7)*133,580+Math.floor(i/7)*98,pop(p(t,.1+i*.02,.2)),()=>beeT(c,10,0,.55,-Math.PI/2,t*.4,{ph:i}));runner(c,s);return}
 T(c,b<0?'玉があるのは、片方の色だけ':d<0?'玉は、もうない':'選んだのは…',540,430,62);const bl=b<0?pop(p(a,1.6,.4)):Math.max(0,1-p(b,.2,.7));Rm(290,'#f3cf45','#a88a12','黄色',0,bl);Rm(790,'#5aa0e6','#1d5c9c','青',0,0);
 if(b<0){al(c,p(a,.8,.3),()=>{T(c,'半分のハチは、この組み合わせ',540,1000,42,'#dfe7f2');T(c,'もう半分は、青の部屋に玉',540,1060,42,'#dfe7f2')})}
 else if(d<0){beeT(c,540,1070,1.1,-Math.PI/2+Math.sin(t*2.2)*.6,t);T(c,'?',650,1010,90,G)}
 else{const k=p(d,.2,1.1);beeT(c,mix(540,290,k),mix(1100,800,k),1.1,mix(-Math.PI/2,-2.3,Math.sin(k*Math.PI)),t);rr(c,72,507,436,426,34,null,G,12);at(c,560,1045,pop(p(d,1.0,.35)),()=>tag(c,'玉があった色へ',90,0,62,{c:G}));nt(c,'※もともと、黄色が好まれる傾向もあった。',1135);nt(c,'それでも、玉があった色の影響が、統計的に出た',1180)}runner(c,s)},
age(c,s){const t=s.t,a=s.L(1);bg(c);T(c,'玉を転がした回数の平均',540,425,52);bars(c,[{l:'羽化して3日|(13匹)',v:11,c:G,k:p(t,1.6,.8),f:k=>`${Math.round(11*k)}回`,tc:G,z:80},{l:'10日をこえた|(33匹)',v:4,c:'#8fa1b8',k:a>0?p(a,1.1,.6):0,f:k=>`${Math.round(4*k)}回`,z:80}],{max:12,h:430,y:1060,bw:230,lz:44});beeT(c,325+12,585-0+0,.0001,0,t);runner(c,s)},
def(c,s){const t=s.t,a=s.L(1);bg(c);T(c,'研究者が使った「遊び」の5条件',540,415,56);['生きるのに、すぐには役立たない','自分から進んでする','ふだんの動きと、ちがう','くり返すが、毎回おなじではない','ストレスのない時に始まる'].forEach((l,i)=>at(c,540,525+i*136,pop(p(t,.3+i*.28,.3)),()=>{const on=a>0?p(a,.3+i*.25,.2):0;rr(c,-460,-56,920,112,18,'#142238',on>.5?GR:'#33445f',on>.5?7:4);T(c,String(i+1),-410,0,58,G,{st:0});T(c,l,-360,0,44,WH,{a:'left',st:0});if(on>0)at(c,405,0,pop(on),()=>check(c,0,0,28))}));runner(c,s)},
limit(c,s){const t=s.t,a=s.L(1);lab(c);if(a<0){beeS(c,400,1070,2.2,t,{sp:2});at(c,710,650,pop(p(t,.4,.35)),()=>{ci(c,0,0,138,'rgba(10,18,32,.93)',G,8);T(c,'楽しい?',0,0,72,G)});ci(c,610,815,18,'rgba(10,18,32,.93)',G,6);ci(c,585,862,11,'rgba(10,18,32,.93)',G,5);at(c,540,440,pop(p(t,1.8,.35)),()=>tag(c,'直接は、測っていない',0,0,60,{s:RD}))}
 else{rr(c,150,560,780,520,20,'rgba(255,255,255,.10)','#c8d1dc',9);beeS(c,430,1010,1.5,t,{sp:2});ball(c,720,1032,48,0);at(c,540,450,pop(p(a,.2,.35)),()=>tag(c,'実験室の中',0,0,60));at(c,560,690,pop(p(a,1.0,.35)),()=>T(c,'刺激が少ないから?',0,0,70,G));nt(c,'著者も「この可能性は除けない」と書いている',1170)}runner(c,s)},
end(c,s){const t=s.t,a=s.L(1),b=s.L(2);lab(c);const X=mix(80,1000,cl(s.G/DUR));if(a<0){const k=.5+.5*Math.sin(t*8);runner(c,s);arrow(c,X-150,960,X-20,1195,G,18,p(t,.7,.5));rr(c,20,1216,1040,96,20,null,`rgba(255,201,40,${.4+.6*k})`,9);return}
 const z=p(a,.1,.7);const y=mix(1300,1080,z),sc=mix(.42,2.2,z),x=mix(X,500,z)+a*34*z;roll(c,x,y,sc,x*1.4,t);if(b<0)at(c,540,470,pop(p(a,.9,.35)),()=>T(c,'ずっと、いました',0,0,96,G));else{at(c,540,470,pop(p(b,.1,.35)),()=>T(c,'ごほうび なし',0,0,110,G))}
 nt(c,'※この動画の演出です。実験ではありません',1215)}
};
const M={};for(const k in S)M[k]=['解説用イラスト'];
module.exports={cover:{sc:'hook',t:2.6,lines:['ハチが、玉を転がす','[これは「遊び」?]']},S,M,head:'ハチは「遊ぶ」のか',src:'出典: Galpayage Dona et al., Animal Behaviour 194, 239–251 (2022)',init:async()=>{DUR=JSON.parse(fs.readFileSync(__dirname+'/../../wav/P009.json')).dur}};
