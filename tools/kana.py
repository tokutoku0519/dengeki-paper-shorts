# 合成せずに読みだけ確認: python kana.py P007
import os,sys,glob,json,re
VV=os.environ.get('VV','/home/claude/vv')
from scripts import V
from voicevox_core.blocking import Onnxruntime,OpenJtalk,Synthesizer,VoiceModelFile,UserDict
from voicevox_core import UserDictWord
from fix import fix
oj=OpenJtalk(VV+'/dic/open_jtalk_dic_utf_8-1.11');ud=UserDict()
for s,p,a in json.load(open('dict.json')): ud.add_word(UserDictWord(s,p,a,priority=9))
oj.use_user_dict(ud)
o=Onnxruntime.load_once(filename=glob.glob(VV+'/ort/**/libvoicevox_onnxruntime.so',recursive=True)[0])
s=Synthesizer(o,oj)
with VoiceModelFile.open(VV+'/0.vvm') as m: s.load_voice_model(m)
for vid in sys.argv[1:]:
    print('==',vid)
    for i,(sc,cap,tts,g) in enumerate(V[vid]):
        t=tts or re.sub(r'[\[\]|「」]','',cap);k=s.create_audio_query(t,2).kana;print(i,fix(k))
