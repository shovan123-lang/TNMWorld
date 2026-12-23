import re,sys,os,numpy as np,soundfile as sf
from concurrent.futures import ProcessPoolExecutor
LEX={"DiBiase":"dˌiːbiˈɑːsi","Mustafa":"mˈuːstɑːfə","Adnan":"ˈædnɑːn","Jannetty":"dʒənˈɛti","Knobbs":"nˈɑːbz","Mountie":"mˈaʊnti","Nastys":"nˈæstiz","Tito":"tˈiːtoʊ",
"Masahiro":"mɑːsəhˈiɹoʊ","Chono":"tʃˈoʊnoʊ","Keiji":"kˈeɪdʒi","Mutoh":"mˈuːtoʊ","Riki":"ɹˈiːki","Choshu":"tʃˈoʊʃuː","Genichiro":"ɡˌɛnitʃˈiɹoʊ","Tenryu":"tˈɛnɹjuː",
"Sangre":"sˈɑːŋɡɹeɪ","Chicana":"tʃikˈɑːnə","Zbyszko":"zbˈɪskoʊ","USWA":"jˌuːˌɛsdˌʌbəljuːˈeɪ","IWGP":"ˌaɪdˌʌbəljuːdʒˌiːpˈiː",
"SATO":"sˈɑːtoʊ","Tosu":"tˈoʊsuː","Arriba":"əɹˈiːbə","Badstreet":"bˈædstɹiːt","S W S":"ˌɛsdˌʌbəljuːˈɛs","STF":"ˌɛstˌiːˈɛf","Pruitt":"pɹˈuːɪt","Koloff":"kˈoʊlɔf","Yokohama":"jˌoʊkəhˈɑːmə","Nagasaki":"nˌɑːɡəsˈɑːki","Sumo":"sˈuːmoʊ","Erich":"ˈɛɹɪk","Angel Azteca":"ˈɑːnhɛl ɑːstˈɛkə","Hayes":"hˈeɪz"}
pat=re.compile(r"\b("+"|".join(sorted(map(re.escape,LEX),key=len,reverse=True))+r")\b")
V={'R':('am_michael',1.04),'D':('af_heart',1.06)}
K=None
def init():
    global K
    os.environ['OMP_NUM_THREADS']='1'
    import onnxruntime as o
    so=o.SessionOptions();so.intra_op_num_threads=1
    from kokoro_onnx import Kokoro
    K=Kokoro.from_session(o.InferenceSession('kokoro-v1.0.onnx',so,providers=['CPUExecutionProvider']),'voices-v1.0.bin')
def phon(t):
    out=''
    for p in pat.split(t):
        if p in LEX: out+=LEX[p]
        elif p.strip(" "):
            m=re.match(r'^(\s*)(.*?)(\s*)$',p,re.S)
            b=m[2]
            out+=m[1]+(b if re.fullmatch(r"[.,!?;:]+",b) else K.tokenizer.phonemize(b,'en-us').strip())+m[3]
        else: out+=p
    return re.sub(r'\s+([.,!?])',r'\1',out)
def job(a):
    i,s,t=a
    f=f'seg/{i:03d}.wav'
    v,sp=V[s]
    w,r=K.create(phon(t),voice=v,speed=sp,is_phonemes=True)
    sf.write(f,w,r); return i,len(w)/r
if __name__=='__main__':
    os.makedirs('seg',exist_ok=True)
    only=set(map(int,sys.argv[1:]))
    J=[(i,l[0],l[3:].strip()) for i,l in enumerate(open('script.txt').read().splitlines()) if l[:2] in('R:','D:')]
    if only: J=[j for j in J if j[0] in only]
    with ProcessPoolExecutor(4,initializer=init) as ex: r=list(ex.map(job,J))
    print(len(r),sum(x[1] for x in r)/60)
