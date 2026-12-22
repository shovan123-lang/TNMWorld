import sherpa_onnx as so,soundfile as sf,glob,re,difflib,os
from concurrent.futures import ProcessPoolExecutor
D=glob.glob('asr/*/')[0]
def init():
    global R
    R=so.OfflineRecognizer.from_whisper(encoder=D+'base.en-encoder.int8.onnx',decoder=D+'base.en-decoder.int8.onnx',tokens=D+'base.en-tokens.txt',num_threads=1)
def f(p):
    x,r=sf.read(p,dtype='float32');o=[]
    for k in range(0,len(x),28*r):
        s=R.create_stream();s.accept_waveform(r,x[k:k+28*r]);R.decode_stream(s);o.append(s.result.text)
    return p,' '.join(o)
if __name__=='__main__':
    L=open('script.txt').read().splitlines()
    n=lambda s:re.sub(r"[^a-z0-9' ]",' ',s.lower()).split()
    with ProcessPoolExecutor(4,initializer=init) as ex:
        for p,h in ex.map(f,sorted(glob.glob('seg/*.wav'))):
            i=int(os.path.basename(p)[:3]);a,b=n(L[i][3:]),n(h)
            d=[(' '.join(a[x1:x2]),' '.join(b[y1:y2])) for t,x1,x2,y1,y2 in difflib.SequenceMatcher(None,a,b).get_opcodes() if t!='equal']
            if d: print(i,d)
