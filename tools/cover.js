const L=require('./lib.js');const {createCanvas,W,H,G,WH,T,F}=L;const fs=require('fs');
(async()=>{for(const id of process.argv.slice(2)){
 const V=require('./episodes/'+id+'/scene.js');await V.init();const {sc,t,lines}=V.cover;const D=JSON.parse(fs.readFileSync(`wav/${id}.json`));const k=D.lines.filter(l=>l.scene==sc).map(l=>l.start);
 const cv=createCanvas(W,H),c=cv.getContext('2d');c.fillStyle='#0a1322';c.fillRect(0,0,W,H);c.save();c.translate(0,40);V.S[sc](c,{t,L:i=>t-(k[i]??1e9),k,dur:6,G:t});c.restore();
 const m=V.M[sc],ev=q=>typeof q=='function'?q(t,k):q;L.frame(c,V,ev(m[0]),ev(m[1]));
 lines.forEach((l,i)=>{const e=l[0]=='[',s=l.replace(/[\[\]]/g,'');let z=112;c.font=F(z);const w=c.measureText(s).width;if(w>980)z=z*980/w;T(c,s,540,1465+i*145,z,e?G:WH,{st:z*.18,sc:'#060c16'})});
 fs.writeFileSync(`out/${id}.jpg`,cv.toBuffer('image/jpeg',93))}})();
