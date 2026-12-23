const L=require('./lib.js');const {createCanvas,W,H,cl}=L;const fs=require('fs');require('fs').mkdirSync('out/stills',{recursive:true});const _=0,{spawn}=require('child_process');
(async()=>{const id=process.argv[2],mode=process.argv[3];const V=require('./episodes/'+id+'/scene.js');await V.init();const D=JSON.parse(fs.readFileSync(`wav/${id}.json`));
 const S=[];D.lines.forEach((l,i)=>{let s=S[S.length-1];if(!s||s.n!=l.scene){const pe=i?D.lines[i-1].end:0;s={n:l.scene,a:i?(pe+l.start)/2:0,k:[],e:[]};if(S.length)S[S.length-1].b=s.a;S.push(s)}s.k.push(l.start);s.e.push(l.end)});S[S.length-1].b=D.dur;
 const cv=createCanvas(W,H),c=cv.getContext('2d'),c2=createCanvas(W,H),d=c2.getContext('2d');
 const one=(x,s,t)=>{x.save();x.globalAlpha=1;x.fillStyle='#0a1322';x.fillRect(0,0,W,H);x.translate(0,40);const f=V.S[s.n];if(!f)throw s.n;const o={t:t-s.a,dur:s.b-s.a,L:i=>t-(s.k[i]??1e9),k:s.k.map(q=>q-s.a),G:t};f(x,o);x.restore();return f};
 const draw=t=>{let i=S.findIndex(s=>t<s.b);if(i<0)i=S.length-1;const s=S[i];c.globalAlpha=1;let f;const X=.28;
  f=one(c,s,t);if(i&&t-s.a<X){one(d,S[i-1],t);c.save();c.globalAlpha=1-L.ez((t-s.a)/X);c.drawImage(c2,0,0);c.restore()}
  const m=V.M[s.n]||[];const ev=q=>typeof q=='function'?q(t-s.a,s.k.map(z=>z-s.a)):q;L.frame(c,V,ev(m[0]),ev(m[1]));
  const li=D.lines.findIndex((l,j)=>t>=l.start-.04&&t<((D.lines[j+1]?Math.min(D.lines[j+1].start-.04,l.end+.45):l.end+.8)));if(li>=0){const l=D.lines[li];L.cap(c,l.cap,cl((t-l.start+.04)/.1))}
 };
 if(mode=='stills'){const ts=process.argv.slice(4);let n=0;const sheet=[];for(const l of (ts.length?ts.map(Number).map(x=>({x})):D.lines.map(l=>({x:Math.max(l.start+.1,l.end-.12)})))){draw(l.x);const m=createCanvas(360,640);m.getContext('2d').drawImage(cv,0,0,360,640);sheet.push(m);if(process.env.FULL)fs.writeFileSync(`out/stills/${id}_${n}.jpg`,cv.toBuffer('image/jpeg',92));n++}
  const per=10;for(let q=0;q<sheet.length;q+=per){const a=sheet.slice(q,q+per),s=createCanvas(5*360,Math.ceil(a.length/5)*640),x=s.getContext('2d');a.forEach((m,i)=>x.drawImage(m,(i%5)*360,Math.floor(i/5)*640));fs.writeFileSync(`out/stills/${id}_s${q/per}.jpg`,s.toBuffer('image/jpeg',85))}return}
 const N=Math.round(D.dur*30);const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s','1080x1920','-r','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','19','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',`out/${id}_v.tmp.mp4`],{stdio:['pipe','inherit','inherit']});
 for(let i=0;i<N;i++){draw(i/30);if(!ff.stdin.write(Buffer.from(cv.data())))await new Promise(r=>ff.stdin.once('drain',r));if(i%600==0)console.log(id,i,N)}
 ff.stdin.end();await new Promise((r,j)=>ff.on('close',x=>x?j(x):r()));fs.renameSync(`out/${id}_v.tmp.mp4`,`out/${id}_v.mp4`);console.log('done',id)})();
