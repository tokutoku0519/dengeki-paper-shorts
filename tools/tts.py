import os,glob,json,re,sys,wave,io
from scripts import V
from voicevox_core.blocking import Onnxruntime,OpenJtalk,Synthesizer,VoiceModelFile,UserDict
from voicevox_core import UserDictWord
import numpy as np
from fix import fix
SPK=2;VV=os.environ.get('VV','/home/claude/vv');os.makedirs('wav',exist_ok=True)
o=Onnxruntime.load_once(filename=glob.glob(VV+'/ort/**/libvoicevox_onnxruntime.so',recursive=True)[0])
oj=OpenJtalk(VV+'/dic/open_jtalk_dic_utf_8-1.11')
ud=UserDict()
for s,p,a in json.load(open('dict.json')): ud.add_word(UserDictWord(s,p,a,priority=9))
oj.use_user_dict(ud)
s=Synthesizer(o,oj)
with VoiceModelFile.open(VV+'/0.vvm') as m: s.load_voice_model(m)
for vid,lines in V.items():
    if len(sys.argv)>1 and vid not in sys.argv[1:]: continue
    t=.15;tl=[];buf=[np.zeros(int(.15*24000))]
    print('==',vid)
    for i,(sc,cap,tts,gap) in enumerate(lines):
        txt=tts or re.sub(r'[\[\]|「」]','',cap)
        q=s.create_audio_query(txt,SPK);k0=q.kana;k=fix(k0)
        if k!=k0: q=s.create_audio_query_from_kana(k,SPK)
        q.speed_scale=1.15;q.intonation_scale=1.08;q.pre_phoneme_length=.04;q.post_phoneme_length=.04
        for ap in q.accent_phrases:
            if ap.pause_mora: ap.pause_mora['vowel_length']*=.62
        w=wave.open(io.BytesIO(s.synthesis(q,SPK)));a=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
        g=gap+.1
        tl.append(dict(scene=sc,cap=cap,tts=txt,kana=k,start=round(t,3),end=round(t+len(a)/24000,3)))
        buf+=[a,np.zeros(int(g*24000))];t+=len(a)/24000+int(g*24000)/24000
        print(i,q.kana) if k!=k0 else None
    a=np.concatenate(buf)
    with wave.open(f'wav/{vid}.wav','wb') as f: f.setnchannels(1);f.setsampwidth(2);f.setframerate(24000);f.writeframes((np.clip(a,-1,1)*32767).astype(np.int16).tobytes())
    json.dump(dict(id=vid,dur=round(t,3),lines=tl),open(f'wav/{vid}.json','w'),ensure_ascii=False,indent=1)
    print('DUR',t,'peak',abs(a).max())
