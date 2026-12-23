import sys,json,re
def tc(x):
    ms=round(x*1000);return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'
for v in sys.argv[1:]:
    L=json.load(open(f'wav/{v}.json'))['lines'];o=''
    for i,l in enumerate(L):
        e=min(l['end']+.25,L[i+1]['start']-.02) if i+1<len(L) else l['end']+.6
        o+=f"{i+1}\n{tc(l['start'])} --> {tc(e)}\n{re.sub(r'[\[\]]','',l['cap']).replace('|',chr(10))}\n\n"
    open(f'out/{v}.srt','w').write(o)
