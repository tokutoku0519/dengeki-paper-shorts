const L=require('../../lib.js');const {W,H,G,WH,BL,RD,GR,cl,p,pop,mix,ez,T,rr,ci,el,ln,at,al,arrow,cross,check,tag,bg,photo,loadImage}=L;
const I={};const R=Math.PI/180;const pol=(r,a)=>[r*Math.cos(a*R),-r*Math.sin(a*R)];
function bee(c,x,y,len,ang,o={}){const t=o.t??0,mv=o.mv?1:0,w=Math.sin(t*22+(o.ph||0))*.05*mv;const s=len/742;
 at(c,x,y,1,()=>{c.save();c.rotate(ang+w);c.scale(s,s);c.save();c.rotate(-ang-w);c.translate(18,34);c.rotate(ang+w);c.drawImage(I.sh,-401,-423);c.restore();c.drawImage(I.bee,-371,-393);c.restore();
  if(o.tag){const q=len*.13;ci(c,Math.cos(ang)*len*.05,Math.sin(ang)*len*.05,q,o.tag,'#1a1200',len*.02);if(o.tx)T(c,o.tx,Math.cos(ang)*len*.05,Math.sin(ang)*len*.05+1,q*1.25,'#1a1200',{st:0})}},0,o.al??1)}
const PX=-400,PY=120,BR=419;const bpos=k=>{const a=48+38*k;return[PX+BR*Math.cos(a*R),PY-BR*Math.sin(a*R),a]};const ra=k=>mix(100,232,k);
function plate(c,x,y,rot,col,hi){at(c,x,y,1,()=>{rr(c,-56,-19+7,112,40,12,'rgba(0,0,0,.35)');rr(c,-56,-20,112,40,12,col,'#0c1422',4);rr(c,-48,-15,96,12,6,hi)},rot)}
function box(c,x,y,s,o={}){const b=o.b||0,r=o.r||0,rw=o.rw??1;at(c,x,y,s,()=>{
 rr(c,-520,-400,900,760,40,'rgba(0,0,0,.35)');rr(c,-530,-412,900,760,40,'#c9d2dc','#8996a5',5);
 // 尾の通路
 c.lineCap='butt';c.beginPath();c.arc(PX,PY,BR,-100*R,-40*R);c.strokeStyle='#7c8a9a';c.lineWidth=150;c.stroke();c.strokeStyle='#eef2f6';c.lineWidth=126;c.stroke();
 ci(c,0,0,312,'#eef2f6','#7c8a9a',22);
 c.save();c.beginPath();c.arc(0,0,298,0,7);c.clip();c.beginPath();c.arc(PX,PY,BR,-60*R,-40*R);c.strokeStyle='#eef2f6';c.lineWidth=126;c.stroke();c.restore();
 c.beginPath();c.arc(PX,PY,BR,-62*R,-49*R);c.strokeStyle='#eef2f6';c.lineWidth=126;c.stroke();
 // 的
 const [tx,ty]=pol(208,205);ci(c,tx,ty,52,'#b7932a');ci(c,tx,ty,46,'#ffd21f');if(rw>0){ci(c,tx,ty,30*rw,'rgba(255,255,255,.85)','#e8b400',3);el(c,tx-9*rw,ty-10*rw,9*rw,6*rw,'#fff')}
 // 青の下のごほうび
 if(o.brw!=null){const q=bpos(0);ci(c,q[0],q[1],40,'#ffd21f','#b7932a',4);if(o.brw>0){ci(c,q[0],q[1],28*o.brw,'rgba(255,255,255,.9)','#e8b400',3)}}
 // 透明フタ
 const a=ra(r);if(o.lid!==0){c.save();c.beginPath();c.arc(0,0,284,0,7);const i=160,e=258;c.moveTo(...pol(e,a-10));c.arc(0,0,e,-(a-10)*R,-(a-46)*R);c.arc(0,0,i,-(a-46)*R,-(a-10)*R,true);c.closePath();c.fillStyle='rgba(135,195,240,.36)';c.fill('evenodd');c.strokeStyle='rgba(60,110,160,.75)';c.lineWidth=5;c.stroke();
  c.beginPath();c.arc(0,0,250,-1.0,-.25);c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=14;c.lineCap='round';c.stroke();if(o.gl){c.beginPath();c.arc(0,0,284,0,7);c.strokeStyle=`rgba(255,201,40,${o.gl})`;c.lineWidth=16;c.stroke()}c.restore()}
 ci(c,0,0,70,'#dbe2ea','#93a1b1',5);ci(c,0,0,17,'#2c3646');
 // 青
 const q=bpos(b),dx=o.sh||0;ln(c,[[PX,PY],[q[0],q[1]]],'#232b38',18);ci(c,PX,PY,62,'#f4f7fa','#93a1b1',5);ci(c,PX,PY,14,'#2c3646');plate(c,q[0],q[1],-q[2]*R,'#1d97d4','#7fd0f7');
 const [rx,ry]=pol(215,a+dx);plate(c,rx,ry,-(a+dx)*R,'#dd2b2b','#ff8d80');
 if(o.fn)o.fn()})}
const rbee=(c,k,len,o)=>{const a=ra(k)-27+(o.sh||0),[x,y]=pol(210,a);bee(c,x,y,len,Math.atan2(-Math.cos((a+14)*R),-Math.sin((a+14)*R)),o)};
const bbee=(c,k,len,o)=>{const q=bpos(k),a=q[2]-13;const x=PX+BR*Math.cos(a*R),y=PY-BR*Math.sin(a*R);bee(c,x,y,len,Math.atan2(-Math.cos((a+6)*R),-Math.sin((a+6)*R)),o)};
const drink=(c,len,o)=>{const [x,y]=pol(118,200);bee(c,x,y,len,Math.atan2(.42,-.9),o)};
function open(c,t,o={}){// t:0-1 青→赤→飲む
 const b=p(t,.05,.35),r=p(t,.45,.35);return{b,r,fn:()=>{if(t<.43)bbee(c,b,185,{...o,mv:1});else if(t<.86)rbee(c,r,185,{...o,mv:1});else drink(c,185,o)}}}
function table(c){bg(c,'#29456b','#0b1424')}
const S={
hook(c,s){const k=s.L(1);if(k<-.02){table(c);const t=s.t;box(c,590,820,1.0,{fn:()=>{const u=t*1.5;bee(c,Math.cos(u)*150-20,Math.sin(u*1.3)*150,185,Math.atan2(Math.cos(u*1.3)*1.3,-Math.sin(u)),{t,mv:1})}});if(t>.9)cross(c,540,820,190*pop(p(t,.9,.25)));at(c,540,1185,pop(p(t,1.2,.3)),()=>tag(c,'最長24日間で、開けたハチ 0匹',0,0,52,{s:RD}))}else{table(c);const q=cl((k)/1.9);const u=open(c,q,{t:s.t,tag:G,tx:'1'});box(c,590,840,1.0,{...u,fn:()=>{u.fn();bee(c,190,150,185,-2.6+Math.sin(s.t*3)*.1,{t:s.t,mv:0,tag:WH,tx:'2'})}})}},
intro(c,s){c.fillStyle='#e9edf2';c.fillRect(0,0,W,H);const g=c.createRadialGradient(540,800,100,540,800,900);g.addColorStop(0,'#fff');g.addColorStop(1,'#c2ccd8');c.fillStyle=g;c.fillRect(0,0,W,H);const k=p(s.L(1),0,.5);
 bee(c,540,mix(930,860,k),mix(560,760,k),-.35+Math.sin(s.t*2)*.02,{t:s.t});
 at(c,540,440,pop(p(s.t,.15,.4)),()=>{rr(c,-420,-90,840,180,18,'#fff','#c8d1dc',4);T(c,'nature',-255,-2,84,'#111',{st:0,w:700});T(c,'2024年3月6日 公開',150,-32,40,'#1b2738',{st:0});T(c,'ロンドン大学クイーン・メアリー校 ほか',150,28,27,'#44536a',{st:0,w:700})});
 al(c,k,()=>tag(c,'マルハナバチ',540,1200,62,{c:G}))},
fig(c,s){table(c);const z=1;at(c,540,800,pop(p(s.t,0,.35)),()=>{rr(c,-508,-350,1016,700,20,'#fff',G,8);c.save();c.beginPath();c.roundRect(-500,-342,1000,684,16);c.clip();const w=1000*z,h=w*I.fig.height/I.fig.width;c.drawImage(I.fig,-w/2,-h/2,w,h);c.restore()});tag(c,'論文に載った装置の設計図',540,1195,42)},
box1(c,s){table(c);const k=p(s.L(1),0,.5),z=mix(1.9,1.0,k);const q=mix(0,1,k);box(c,mix(540+190*1.9,590,q),mix(820-88*1.9,840,q),z,{lid:p(s.L(1),.0,.4)>.05?1:0,gl:.9*(.5+.5*Math.sin(s.t*9))*k});
 al(c,1-k,()=>{tag(c,'砂糖水',540,1010,56,{c:G})});al(c,p(s.L(1),.35,.3),()=>{tag(c,'透明なフタ',760,1130,52)})},
box2(c,s){table(c);const u=.5-.5*Math.cos(cl((s.t-.3)/1.6)*Math.PI);box(c,590,840,1,{b:0,r:0,fn:()=>{c.setLineDash([22,16]);c.beginPath();c.arc(0,0,215,-112*R,-(112+110*u)*R,true);c.strokeStyle=RD;c.lineWidth=14;c.stroke();c.setLineDash([]);const e=112+110*u,[x,y]=pol(215,e),[x0,y0]=pol(215,e-6);if(u>.05)arrow(c,x0,y0,x+(x-x0)*.6,y+(y-y0)*.6,RD,16)}});tag(c,'赤い板',800,500,52,{s:RD});ln(c,[[690,512],[588,600]],RD,6);al(c,p(s.t,1.2,.3),()=>tag(c,'ここまで回すと、砂糖水に届く',540,1180,42))},
box3(c,s){table(c);const t=s.t,stuck=t<1.25;const b=p(t,1.5,.75),r=0;const sh=stuck?Math.abs(Math.sin(t*11))*4.5:0;box(c,590,840,1,{b,r,sh,fn:()=>{if(t<1.45)rbee(c,0,185,{t,mv:1,sh});else bbee(c,b,185,{t,mv:1})}});
 if(t>.5&&t<1.45)at(c,560,480,pop(p(t,.5,.25)),()=>{ci(c,0,0,62,'#0d1726',RD,8);cross(c,0,0,26)});al(c,p(t,1.4,.25),()=>{tag(c,'先に青',250,1010,54,{s:BL});arrow(c,480,520,350,430,BL,16,p(t,1.5,.5))})},
box4(c,s){table(c);const t=s.t,k=s.L(1);box(c,590,840,1,{b:1,r:0,fn:()=>{bee(c,-120,-150,185,-2.4+Math.sin(t*2.6)*.25,{t})}});
 at(c,540,1185,pop(p(t,.7,.35)),()=>tag(c,'青を動かした時点のごほうび 0',0,0,50,{s:RD}));
 al(c,p(k,0,.3),()=>{for(let i=0;i<3;i++)at(c,600+i*95,470-(i%2)*36,pop(p(k,i*.16,.3)),()=>T(c,'?',0,0,120,G),(i-1)*.2)})},
alone(c,s){table(c);const t=s.t,a=s.L(1),z=s.L(2);const day=a<0?0:Math.round(24*ez(cl(a/1.25)));
 [[285,560,12],[795,560,12],[540,960,24]].forEach(([x,y,mx],i)=>at(c,x,y,pop(p(t,.1+i*.14,.35)),()=>{const hot=mx==24&&a>0;rr(c,-235,-180,470,360,26,'#16263d',hot?G:'#4a607e',hot?8:4);c.save();c.beginPath();c.roundRect(-231,-176,462,352,24);c.clip();box(c,30,20,.42,{});for(let j=0;j<5;j++){const h=j*1.3+i,u=t*.9+h*2;const bx=Math.cos(u*.8+h)*150,by=Math.sin(u*1.1+h*1.7)*105+10;bee(c,bx,by,74,Math.atan2(Math.cos(u*1.1+h*1.7)*1.1*105,-Math.sin(u*.8+h)*.8*150),{t,mv:1,ph:j})}c.restore();tag(c,`群れ${i+1}`,-150,-150,30);tag(c,a<0?`${mx}日間`:`${Math.min(day,mx)}日目`,130,-150,34,{c:hot?G:WH})}));
 if(z>0){al(c,p(z,0,.3)*.6,()=>{c.fillStyle='#070d18';c.fillRect(0,0,W,H)});at(c,540,780,mix(1.8,1,p(z,.75,.22)),()=>{rr(c,-400,-150,800,300,24,'rgba(10,18,32,.95)',RD,12);T(c,'開けたハチ',0,-70,56);T(c,'0匹',0,50,170,RD)},-.05,p(z,.75,.15))}},
train(c,s){table(c);const t=s.t,a=s.L(1),b=s.L(2),d=s.L(3);const rw=b<0?1:1-p(b,.1,1.1);const cyc=a<0?0:cl(((a)%2.0)/1.1);const bb=d>0?1:ez(cyc);box(c,590,810,.96,{b:bb,r:0,brw:a>-.1?rw:null,fn:()=>{bbee(c,bb,185,{t,mv:bb>0&&bb<1,tag:G,tx:'1'})}});
 al(c,1-p(a,-.1,.2),()=>tag(c,'お手本役(訓練中)',540,1185,48,{c:G}));if(a>0&&d<0){al(c,p(a,.1,.3),()=>{tag(c,'青でも、ごほうび',690,1130,46);rr(c,800,430,44,300,20,'#0d1726','#fff',4);const h=288*rw;rr(c,806,436+288-h,32,h,14,G);T(c,'青の',822,362,32);T(c,'ごほうび',822,402,32)})}
 if(d>0){al(c,p(d,0,.3)*.62,()=>{c.fillStyle='#070d18';c.fillRect(0,0,W,H)});at(c,540,780,pop(p(d,.5,.35)),()=>{bee(c,-250,0,300,-.3,{t,tag:G,tx:'1'});T(c,'1匹に',160,-90,64);T(c,'約2日',160,40,150,G)})}},
pair(c,s){table(c);const t=s.t,a=s.L(1),b=s.L(2),d=s.L(3);if(d<0){const cyc=b<0?cl((a+.2)/2.6):cl((b%1.05)/1.0);const v=a<0?0:cyc;const u=open(c,v,{t,tag:G,tx:'1'});box(c,590,830,1,{...u,fn:()=>{u.fn();const f=v;const a2=mix(20,95,f);const [x,y]=v<.43?[110,-40]:pol(120,mix(60,95,p(v,.45,.4)));bee(c,x,y,180,v<.43?-2.5:Math.atan2(-Math.cos(a2*R),-Math.sin(a2*R))-.4,{t,mv:1,ph:2,tag:WH,tx:'?'})}});
  al(c,p(a,0,.3)*(1-p(b,-.1,.2)),()=>{tag(c,'1 お手本役',300,1190,46,{c:G});tag(c,'? 初めてのハチ',745,1190,46)});if(b>0)at(c,540,1180,1,()=>{tag(c,`合同練習 ${Math.min(40,1+Math.floor(39*cl(b/2.3)))} 回目`,0,0,60,{c:G})})}
  else{box(c,590,830,1,{fn:()=>{bee(c,mix(250,60,p(d,0,1.4)),mix(200,-60,p(d,0,1.4)),190,-2.4,{t,mv:1,tag:WH,tx:'?'})}});al(c,1-p(d,.1,.6),()=>bee(c,760,560,185,-.6,{t,tag:G,tx:'1'}));tag(c,'お手本なし・1匹だけ',540,1185,50,{c:G})}},
result(c,s){table(c);const t=s.t,a=s.L(1),b=s.L(2);const n=5;const hit=[1,4,8,9,12];al(c,1-p(b,0,.3),()=>{for(let i=0;i<15;i++){const x=180+(i%5)*180,y=520+Math.floor(i/5)*205,h=hit.indexOf(i),on=h>=0?p(t,1.15+h*.13,.2):0;at(c,x,y,pop(p(t,i*.035,.25)),()=>{ci(c,0,0,82,on>.5?'#5a4708':'#1b2d47',on>.5?G:'#44597a',on>.5?9:4);bee(c,0,0,120,-.5+(i%3)*.3,{t,al:on>.5||t<1.1?1:.45});if(on>.5)at(c,56,-52,pop(on),()=>{ci(c,0,0,28,GR,'#0b1424',5);check(c,0,0,13,WH)})})}});
 al(c,p(a,0,.25)*(1-p(b,0,.2)),()=>{T(c,'3匹に1匹が成功',540,1150,78,G)});
 if(b>0)at(c,540,800,1,()=>{box(c,64,-10,.86,{b:.9,r:0});at(c,0,300,pop(p(b,.5,.35)),()=>{rr(c,-440,-95,880,190,24,'rgba(10,18,32,.96)',G,8);T(c,'青を押した時のごほうび',0,-42,46);T(c,'0回',0,40,88,G)})},0,p(b,0,.3))},
spread(c,s){table(c);const t=s.t,k=s.L(1);const P=[[190,1130],[370,900],[560,1070],[730,830],[900,630]];P.forEach((q,i)=>{const on=p(t,.3+i*.55,.35);if(i<4)arrow(c,q[0]+62,q[1]-66*Math.sign(q[1]-P[i+1][1]),P[i+1][0]-70,P[i+1][1]+62*Math.sign(q[1]-P[i+1][1]),G,12,p(t,.45+i*.55,.4));ci(c,q[0],q[1],104,on>.5?'#5a4708':'#1b2d47',on>.5?G:'#44597a',on>.5?9:4);bee(c,q[0],q[1],160,-.6,{t,mv:on>.5,ph:i})});
 al(c,p(k,.1,.4),()=>{tag(c,'誰も自力では見つけなかった技を',540,390,46);tag(c,'他者から学ぶ力',540,480,62,{c:G})})},
limit(c,s){const k=s.L(2),j=s.L(1);if(k<0){table(c);for(let i=0;i<15;i++)at(c,250+(i%5)*145,620+Math.floor(i/5)*150,pop(p(s.t,i*.03,.2)),()=>{const f=[1,8].includes(i)&&j>.3;if(f)ci(c,0,0,70,'#5a4708',G,8);bee(c,0,0,118,-.5+(i%4)*.25,{t:s.t,al:j>.3&&!f?.35:1})});if(j<0){T(c,'観察役 15匹',540,1100,80,G);T(c,'(お手本役とのペア15組)',540,1185,42)}else{T(c,'安定して開けた 2匹',540,1100,76,G);T(c,'※テスト合格は5匹。安定=その後も10回以上',540,1185,36)}}else{photo(c,I.nectar,.3,.5,1.25,.5);at(c,540,760,pop(p(k,.15,.35)),()=>{T(c,'野生では?',0,0,150,G)})}},
end(c,s){photo(c,I.pieris,.47,.47,1.25+.035*s.t,.0)}
};
const M={hook:['解説用イラスト'],intro:['イメージ写真','写真: Marco Almbauer(CC0)'],fig:['論文の図','図: Bridges et al. (2024) Fig.1a 一部を拡大・加工 / CC BY 4.0'],end:['イメージ写真','写真: 5snake5(CC0)']};
for(const k of['box1','box2','box3','box4','alone','train','pair','result','spread'])M[k]=['解説用イラスト'];
M.limit=[(t,k)=>t<k[2]?'解説用イラスト':'イメージ写真',(t,k)=>t<k[2]?'':'写真: Iwan Gabovitch(パブリックドメイン)'];
module.exports={cover:{sc:'hook',t:3.0,lines:['24日間、誰も','[開けられなかった箱]']},S,M,head:'仲間に学ぶハチ',src:'出典: Bridges et al., Nature 627, 572–578 (2024)',init:async()=>{for(const [k,f] of[['sh','bee_sh.png'],['bee','bee.png'],['nectar','nectar.jpg'],['pieris','pieris.jpg'],['fig','fig1a.png']])I[k]=await loadImage('img/'+f)}};
