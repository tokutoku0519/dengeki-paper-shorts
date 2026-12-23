import sys,json,subprocess,numpy as np,wave
SR=48000
def dec(f,ch=2):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac',str(ch),'-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(r,np.float32).reshape(-1,ch).copy()
b=dec('bgm.mp3');on=np.argmax(np.abs(b).max(1)>.0008);b=b[on:]
# 120BPM・1小節2秒 → 72秒(36小節)で小節頭ループ
def lag(n0):
    a=b[:SR*2].mean(1);best=None
    return n0
LP=72*SR if len(b)>72*SR else 70*SR
print('onset',on/SR,'len',len(b)/SR,'loop',LP/SR)
for v in sys.argv[1:]:
    d=json.load(open(f'wav/{v}.json'));n=int(d['dur']*SR)
    vo=dec(f'wav/{v}.wav',1)[:,0];vo=np.pad(vo,(0,max(0,n-len(vo))))[:n]
    m=np.zeros((n+SR,2),np.float32);p=0
    while p<n:
        seg=b[:LP+SR//20] if p==0 or True else b
        s=seg.copy();f=SR//20;s[-f:]*=np.linspace(1,0,f)[:,None]
        if p>0:s[:240]*=np.linspace(0,1,240)[:,None]
        e=min(len(m)-p,len(s));m[p:p+e]+=s[:e];p+=LP
    m=m[:n]
    # 声の間だけ軽くダッキング
    env=np.abs(vo);k=int(.02*SR);e=np.sqrt(np.convolve(env[::48]**2,np.ones(20)/20,'same'));g=np.zeros(len(e));x=0
    for i,q in enumerate(e):
        t=1. if q>.01 else 0.;x+=(t-x)*(.02 if t>x else .0025);g[i]=x
    duck=np.interp(np.arange(n),np.arange(len(g))*48,1-.30*g)
    m*=duck[:,None]
    rm=np.sqrt((m**2).mean());rv=np.sqrt((vo[np.abs(vo)>.01]**2).mean())
    m*=rv*10**(-19/20)/rm
    fo=int(1.2*SR);m[-fo:]*=np.linspace(1,0,fo)[:,None];fi=int(.1*SR);m[:fi]*=np.linspace(0,1,fi)[:,None]
    o=m+vo[:,None];o*=.6/np.abs(o).max()
    with wave.open(f'wav/{v}_mix.wav','wb') as w: w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((o*32767).astype(np.int16).tobytes())
