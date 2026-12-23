import sherpa_onnx as so,soundfile as sf,glob,re,difflib,os,sys,numpy as np
from concurrent.futures import ProcessPoolExecutor
from voice import split
D=glob.glob('asr/*/')[0];R={}
def init():
    for l in('en','ja','es'): R[l]=so.OfflineRecognizer.from_whisper(encoder=D+'small-encoder.int8.onnx',decoder=D+'small-decoder.int8.onnx',tokens=D+'small-tokens.txt',num_threads=1,language=l)
def f(a):
    i,s,en,jp,lg=a;x,r=sf.read(f'seg/{i:03d}.wav',dtype='float32');o=[]
    for k in range(0,len(x),28*r):
        st=R[lg if jp else 'en'].create_stream();st.accept_waveform(r,x[k:k+28*r]);R[lg if jp else 'en'].decode_stream(st);o.append(st.result.text)
    return i,s,en,jp,' '.join(o)
if __name__=='__main__':
    only=set(map(int,sys.argv[1:]))
    A=[(i,*split(l)) for i,l in enumerate(open('script.txt').read().splitlines()) if split(l)]
    if only:A=[a for a in A if a[0] in only]
    n=lambda s:re.sub(r"[^a-z0-9' ]",' ',s.lower()).split()
    with ProcessPoolExecutor(4,initializer=init) as ex:
        for i,s,en,jp,h in ex.map(f,A):
            if jp: print(i,s,'JP',re.sub(r'\{([^|]*)\|[^}]*\}',r'\1',jp),'\n      ->',h);continue
            a,b=n(en.replace('^','')),n(h)
            d=[(' '.join(a[x1:x2]),' '.join(b[y1:y2])) for t,x1,x2,y1,y2 in difflib.SequenceMatcher(None,a,b).get_opcodes() if t!='equal']
            if d: print(i,s,d)
