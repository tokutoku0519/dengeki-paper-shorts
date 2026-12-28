const K=require('../../kit.js');const {W,H,G,WH,BL,RD,GR,cl,p,pop,mix,ez,T,rr,ci,el,ln,at,al,arrow,cross,check,tag,bg,pict,person,clock,journal,bubble,NV2,wash,rnd}=K;const fs=require('fs');
const YL='#f5c431';
// 電車の中。o.dark=外の暗さ
const car=(c,t,o={})=>{c.fillStyle='#cfd8e2';c.fillRect(0,-60,W,H);c.fillStyle='#aebccb';c.fillRect(0,300,W,60);
 for(const x of[40,560]){c.save();c.beginPath();c.roundRect(x,390,480,330,30);c.clip();c.fillStyle='#a9d6ef';c.fillRect(x,390,480,330);const r=rnd(7);for(let i=0;i<22;i++){const w=70+r()*90,h=60+r()*150,X=((i*130-t*190)%2860+2860)%2860-300;c.fillStyle=['#7f97ad','#93a9bb','#6d8a7a'][i%3];c.fillRect(X,720-h,w,h)}c.fillStyle='#6fa06a';c.fillRect(x,690,480,40);c.restore();rr(c,x,390,480,330,30,null,'#7a8ca0',12)}
 ln(c,[[0,350],[W,350]],'#7a8ca0',14);for(let i=0;i<5;i++){const x=110+i*215,d=Math.sin(t*2.2+i*.3)*7;ln(c,[[x,350],[x+d,400]],'#e6ebf1',9);ci(c,x+d,424,24,null,'#e6ebf1',9)}
 rr(c,-20,760,W+40,300,30,'#2f6f64');rr(c,-20,1010,W+40,110,24,'#3c8a7c');c.fillStyle='#5a6675';c.fillRect(0,1120,W,500);c.fillStyle='#46505d';c.fillRect(0,1120,W,16)};
// 話しかけようとする動き。u=始まってからの秒。長さ1.7秒
const DU=1.7,on=u=>u>0&&u<DU;
const scarfW=(c,t,u,x=795,o={})=>{const a=on(u);person(c,x,1010,1.0,{t,f:1,hair:'#5a3524',shirt:'#5b6fa8',pants:'#3b3f5c',chair:0,mood:'smile',look:a?-10:0,hands:a?'think':'lap'});rr(c,x-62,770,124,44,22,YL,'#c9971a',4);rr(c,x+16,800,40,100,12,YL,'#c9971a',4);
 if(a){el(c,x,751,9,8,'#7a3b33');bubble(c,x+75,545,170,96,Math.min(u*3,(DU-u)*5),{tx:'あ、…',z:46,d:-1})}};
const hero=(c,t,o={},x=430)=>person(c,x,1010,1.0,{t:t+.7,chair:0,shirt:'#e8edf5',mood:'neutral',...o});
const man=(c,t,o={},x=110)=>person(c,x,1010,1.0,{t:t+2,chair:0,shirt:'#8a5a5a',hair:'#8b8f98',mood:'neutral',...o});
// 話しかけようとする3つの場面
const A=(c,t,u)=>{car(c,t);man(c,t,{hands:'phone'});hero(c,t,{mood:'think',hands:'think',look:t%3<1.5?9:-9});scarfW(c,t,u)};
const B=(c,t,u)=>{car(c,t);man(c,t,{hands:'phone'});hero(c,t,{mood:'smile',hands:'lap'});ln(c,[[358,700],[362,650],[430,625],[498,650],[502,700]],'#20242c',12);rr(c,346,690,28,52,12,'#20242c');rr(c,486,690,28,52,12,'#20242c');scarfW(c,t,u)};
const C=(c,t,u)=>{car(c,t);man(c,t);hero(c,t,{hands:'phone'});scarfW(c,t,u)};
const UA=2.0,UB=.12,UC=1.0;
const three=(c,rows,o={})=>{// 3本の棒 rows:[ラベル,値0-1,色,k,数字]
 const y0=1060;ln(c,[[110,y0],[970,y0]],'#8fa1b8',6);rows.forEach(([l,v,col,k,n],i)=>{const x=250+i*290,h=(o.h||430)*v*ez(k);rr(c,x-85,y0-h,170,h,[14,14,0,0],col);if(n&&k>.9)T(c,n,x,y0-h-42,62);T(c,l,x,y0+48,44)})};
const S={
hook(c,s){const t=s.t,a=s.L(1);A(c,t,t-UA);if(a>.0){at(c,165,470,pop(p(a,.1,.3)),()=>tag(c,'楽しい?',0,0,54,{c:G}));at(c,440,470,pop(p(a,1.3,.3)),()=>tag(c,'気まずい?',0,0,54,{c:'#9fc9ff',s:BL}))}},
intro(c,s){const t=s.t;car(c,t);hero(c,t,{},540);wash(c,.45);journal(c,t,'J. Exp. Psychology: General','2014年 143巻5号','シカゴ大学の2人の研究',{y:560,z:54})},
cond(c,s){const t=s.t,a=s.L(1),b=s.L(2),d=s.L(3);if(a<0){bg(c);T(c,'シカゴ郊外の駅で',540,425,60);for(let i=0;i<3;i++)pict(c,250+i*290,640,2.1,[G,BL,GR][i]);['A','B','C'].forEach((q,i)=>at(c,250+i*290,930,pop(p(t,.9+i*.3,.3)),()=>{rr(c,-110,-140,220,280,18,'#fbf7ea',[G,BL,GR][i],8);T(c,'お願い',0,-70,46,NV2,{st:0});T(c,q,0,40,110,NV2,{st:0})}));T(c,'3つのうち、どれか1つ',540,1170,46);return}
 if(b<0){car(c,t);man(c,t,{mood:'smile',look:9});hero(c,t,{mood:'smile',look:-9});scarfW(c,t,-1);bubble(c,190,500,250,120,p(a,.2,.3),{tx:'通勤ですか',z:42,d:1});bubble(c,470,500,250,120,p(a,.55,.3),{tx:'ええ、毎日',z:42,d:-1})}
 else if(d<0)B(c,t,b-UB);else{car(c,t);man(c,t,{hands:'phone'});hero(c,t,{hands:'phone'});scarfW(c,t,-1)}
 const n=b<0?['1  知らない人と話す',a,G]:d<0?['2  ひとりの時間を楽しむ',b,BL]:['3  いつもどおり',d,GR];at(c,540,1210,pop(p(n[1],0,.25)),()=>tag(c,n[0],0,0,60,{c:n[2],s:n[2]}))},
pred(c,s){const t=s.t,a=s.L(1);bg(c);if(a<0){T(c,'別の66人は、予想だけ',540,425,62);person(c,540,1050,1.2,{t,mood:'think',hands:'think'});[['話す?',230,560],['ひとり?',850,560],['いつもどおり?',850,800]].forEach(([q,x,y],i)=>bubble(c,x,y,i==2?330:240,120,p(t,.4+i*.35,.3),{tx:q,z:46,tail:0,f:[G,'#a9d3ff','#a5e6bd'][i]}));return}
 T(c,'予想: 気分のよい通勤になるのは?',540,425,54);three(c,[['話す',.42,G,p(a,.2,.6)],['ひとり',.8,BL,p(a,.6,.6)],['いつもどおり',.8,GR,p(a,.9,.6)]]);if(a>1.6)at(c,250,790,pop(p(a,1.6,.35)),()=>T(c,'いちばん低い',0,0,44,'#ff9d9d'));T(c,'※66人の予想。棒は順番を示すイメージ',540,1190,34,'#b9c6d8',{w:700})},
res(c,s){const t=s.t,a=s.L(1),b=s.L(2),d=s.L(3);bg(c);if(b>0&&d<0){car(c,t);man(c,t,{mood:'smile',look:9});hero(c,t,{mood:'smile',look:-9});scarfW(c,t,-1);clock(c,270,540,120,14/60*p(b,.1,1),{arc:14/60*p(b,.1,1)});at(c,650,540,pop(p(b,.7,.35)),()=>tag(c,'平均 14分',0,0,84,{c:G}));return}
 T(c,'実際: 通勤のあとの気分',540,425,58);three(c,[['話す',.92,G,a>0?p(a,.1,.6):p(t,1.2,.6)],['ひとり',.4,BL,a>0?1:p(t,.6,.6)],['いつもどおり',.66,GR,a>0?1:p(t,.9,.6)]]);
 if(a<0&&t>2)at(c,540,560,pop(p(t,2.6,.35)),()=>tag(c,'逆だった',0,0,80,{c:G}));
 if(a>0&&d<0)al(c,p(a,1.0,.3),()=>{arrow(c,540,820,380,690,G,14);T(c,'はっきりした差',620,730,44,G)});
 if(d>0){al(c,p(d,.5,.3),()=>{ln(c,[[250,600],[250,560],[830,560],[830,700]],WH,6);tag(c,'差は、はっきりせず',540,560,50)})}
 T(c,'※97人の答え。棒は順番を示すイメージ',540,1190,34,'#b9c6d8',{w:700});T(c,'「隣に誰も座らなかった」7人などは除外',540,1238,32,'#b9c6d8',{w:700})},
why(c,s){const t=s.t,a=s.L(1),b=s.L(2);if(a<0){bg(c);T(c,'予想',290,520,60);T(c,'実際',790,520,60);person(c,290,1060,.95,{t,mood:'bored'});person(c,790,1060,.95,{t,mood:'smile'});at(c,540,790,pop(p(t,.3,.35)),()=>T(c,'≠',0,0,170,G));return}
 bg(c);person(c,280,1080,1.05,{t,mood:'think',look:9});person(c,800,1080,1.05,{t:t+1,f:1,hair:'#2f2a3a',shirt:'#9ad0b0',mood:'think',look:-9});if(b<0){bubble(c,290,500,430,190,p(a,.1,.3),{tx:'自分は、|話してもいいけど',z:46,d:1});bubble(c,790,500,430,190,p(a,.9,.3),{tx:'*自分は、|*話してもいいけど',z:40,d:-1,ec:'#1d5fb0'})}
 else{at(c,540,510,pop(p(b,.05,.3)),()=>{rr(c,-440,-130,880,260,26,'rgba(10,18,32,.95)',G,7);T(c,'相手の「話したい気持ち」を、',0,-70,50,G);T(c,'自分より低く見積もった',0,2,50);T(c,'研究者が考えた、理由の一つ',0,78,38,'#b9c6d8',{w:700})})}},
lon(c,s){const t=s.t,a=s.L(1),b=s.L(2);bg(c);if(a<0){T(c,'もう一度、確かめる',540,425,60);at(c,540,640,pop(p(t,.2,.35)),()=>{rr(c,-400,-120,800,240,24,'#142238',BL,7);T(c,'ロンドン周辺の4つの駅',0,-45,60);T(c,'383人が回答',0,50,72,G)});for(let i=0;i<30;i++)at(c,150+(i%10)*87,900+Math.floor(i/10)*110,pop(p(t,.9+i*.03,.2)),()=>pict(c,0,0,1,[G,BL,GR][i%3]));return}
 if(b<0){T(c,'前向きさの得点(平均)',540,425,58);three(c,[['話す',.89,G,p(a,.2,.6),'0.89'],['ひとり',.35,BL,p(a,.8,.5),'0.35'],['いつもどおり',.41,GR,p(a,1.1,.5),'0.41']],{h:480});T(c,'※頼まれた内容ごとの平均。話せなかった人も含む',540,1190,34,'#b9c6d8',{w:700});return}
 T(c,'「話して」と頼まれた人のうち',540,425,56);const k=p(b,.4,.9);for(let i=0;i<100;i++){const x=170+(i%20)*39,y=540+Math.floor(i/20)*95;pict(c,x,y,.72,i<78*k?G:'#44597a')}if(b>1.2)at(c,540,1090,pop(p(b,1.2,.35)),()=>T(c,'話せた 78%',0,0,110,G));T(c,'話す相手が見つからなかった、という人も',540,1215,38,'#b9c6d8',{w:700})},
limit(c,s){const t=s.t,a=s.L(1);C(c,t,a-UC);if(a<0){[['アメリカ',290],['イギリス',790]].forEach(([q,x],i)=>at(c,x,500,pop(p(t,.2+i*.6,.3)),()=>tag(c,q,0,0,72,{c:G})))}else at(c,400,1210,pop(p(a,.2,.3)),()=>tag(c,'日本では? → 分からない',0,0,54,{c:G}))},
end(c,s){const t=s.t,a=s.L(1);if(a<0){car(c,t);man(c,t,{hands:'phone'});hero(c,t,{hands:'phone'});scarfW(c,t,-1);const k=pop(p(t,1.0,.4));if(k>0){c.beginPath();c.ellipse(795,790,190*k,270*k,0,0,7);c.strokeStyle=RD;c.lineWidth=12;c.stroke()}return}
 bg(c);T(c,'話しかけようとした場面',540,420,58);[[A,UA,'hook',0],[B,UB,'cond',2],[C,UC,'limit',1]].forEach(([f,u0,sc,li],i)=>{const x=60+i*325,y=500,w=310,h=510;al(c,p(a,.1+i*.45,.25),()=>{c.save();c.beginPath();c.roundRect(x,y,w,h,20);c.clip();const z=.92;c.translate(x+w/2-805*z,y+h/2-735*z);c.scale(z,z);const u=((a+i*.3)%2.1);f(c,5+a,u);c.restore();rr(c,x,y,w,h,20,null,G,7);const q=(TM[sc]?.[li]||0)+u0+.3;T(c,`${i+1}回目`,x+w/2,y+h+50,48,G);T(c,`${Math.floor(q/60)}:${String(Math.floor(q%60)).padStart(2,'0')}ごろ`,x+w/2,y+h+106,40)})});T(c,'※この動画の演出です。実験ではありません',540,1225,36,'#dfe7f2',{w:700})}
};
let TM={};
const M={};for(const k in S)M[k]=['解説用イラスト'];
M.why=['解説用イラスト'];M.lon=['解説用イラスト','別の研究: Schroeder, Lyons & Epley (2021)'];
module.exports={cover:{sc:'hook',t:2.9,lines:['となりの知らない人と','[話したら、楽しい?]']},S,M,head:'通勤電車で話してみた',src:'出典: Epley & Schroeder, J. Exp. Psychol. Gen. 143(5) (2014)',init:async()=>{TM={};for(const l of JSON.parse(fs.readFileSync(__dirname+'/../../wav/P017.json')).lines)(TM[l.scene]??=[]).push(l.start)}};
