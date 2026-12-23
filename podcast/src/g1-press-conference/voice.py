import re,sys,os,numpy as np,soundfile as sf,subprocess
from concurrent.futures import ProcessPoolExecutor
LEX={"Masahiro":"mɑːsəhˈiɹoʊ","Chono":"tʃˈoʊnoʊ","Keiji":"kˈeɪdʒi","Mutoh":"mˈuːtoʊ","Riki":"ɹˈiːki","Choshu":"tʃˈoʊʃuː","Shinya":"ʃˈiːnjɑː","Hashimoto":"hˌɑːʃimˈoʊtoʊ","Tatsumi":"tɑːtsˈuːmi","Fujinami":"fˌuːdʒinˈɑːmi","Bigelow":"bˈɪɡəloʊ","Ryogoku":"ɹioʊɡˈoʊkuː","Kokugikan":"koʊkˈuːɡikˌɑːn","Korakuen":"kˌɔːɹəkˈuːɛn","IWGP":"ˌaɪdˌʌbəljuːdʒˌiːpˈiː","STF":"ˌɛstˌiːˈɛf","lariato":"lˌæɹiˈɑːtoʊ","lariats":"lˈæɹiəts","Niigata":"niːɡˈɑːtə","Sapporo":"sˈɑːpɔːɹoʊ","Sendai":"sˈɛndaɪ","Nagoya":"nəɡˈɔɪə","Aichi":"ˈaɪtʃi","Inoki":"ɪnˈoʊki","Kensuke":"kˈɛnskeɪ","Sasaki":"səsˈɑːki","Hiro":"hˈiɹoʊ","Saito":"sˈaɪtoʊ","Junji":"dʒˈuːndʒi","Hirata":"hiɹˈɑːtə","Rotunda":"ɹoʊtˈʌndə","enzuigiri":"ˌɛnzuiɡˈiɹi","Koichi":"kˈoʊitʃi","Shirakawa":"ʃˌiɹəkˈɑːwə","Emi":"ˈɛmi","Hayasaka":"hˌɑːjəsˈɑːkə","san":"sˈɑːn","Sumo":"sˈuːmoʊ","Samoans":"səmˈoʊənz","Jersey":"dʒˈɜːzi"}
pat=re.compile(r"\b("+"|".join(sorted(map(re.escape,LEX),key=len,reverse=True))+r")\b")
# voice: blend, speed, pitch shift in semitones (formants kept), then optional: a shift that moves the formants too (bigger body), extra ffmpeg filter
V={'K':({'jm_kumo':1},1.0,1.5),'E':({'jf_alpha':1},1.0,0),
'CH':({'jm_kumo':.5,'am_onyx':.5},1.0,-1.5),'MU':({'jm_kumo':.6,'am_puck':.4},1.0,1.6),'HA':({'jm_kumo':.5,'am_fenrir':.5},1.02,-1.4),
'CS':({'jm_kumo':.4,'bm_lewis':.6},.95,-2.2),'FU':({'jm_kumo':.6,'bm_george':.4},.95,0),
'ST':({'am_michael':.6,'am_fenrir':.4},1.06,-1.8,-1.5,'volume=3dB,asoftclip=type=tanh:threshold=0.8,tremolo=f=52:d=0.14,bass=g=2:f=130'),'BB':({'am_onyx':.7,'am_adam':.3},1.11,.6,-1.8,'volume=4dB,asoftclip=type=tanh:threshold=0.75,tremolo=f=44:d=0.2,bass=g=3:f=120'),'SN':({'am_fenrir':.6,'am_onyx':.4},1.0,-4.2,-2.6,'volume=5dB,asoftclip=type=tanh:threshold=0.7,tremolo=f=37:d=0.24,bass=g=4:f=110,highshelf=g=-2:f=6000'),
'P':({'jm_kumo':.6,'am_echo':.4},1.06,1.2),'Q':({'jf_tebukuro':.5,'af_kore':.5},1.02,0)}
SPD={33:1.14,64:1.16,122:1.17,126:1.12,154:1.12,160:0.9,158:1.03,175:1.23,185:1.17} # line number: speed factor, to fit a re-recorded line into its old slot
K=J=None
def init():
    global K,J
    import onnxruntime as o
    so=o.SessionOptions();so.intra_op_num_threads=1
    from kokoro_onnx import Kokoro
    from misaki import ja
    K=Kokoro.from_session(o.InferenceSession('kokoro-v1.0.onnx',so,providers=['CPUExecutionProvider']),'voices-v1.0.bin');J=ja.JAG2P()
def phon(t):
    out=''
    for p in pat.split(t):
        if p in LEX: out+=LEX[p]
        elif p.strip(" "):
            m=re.match(r'^(\s*)(.*?)(\s*)$',p,re.S);b=m[2]
            out+=m[1]+(b if re.fullmatch(r"[.,!?;:\-]+",b) else K.tokenizer.phonemize(b,'en-us').strip())+m[3]
        else: out+=p
    return re.sub(r'\s+([.,!?])',r'\1',out).replace('-',' ')
def split(l):
    m=re.match(r'^([A-Z]{1,2}): (.*)$',l)
    if not m: return None
    a=m[2].split('||');return m[1],a[0].strip(),a[1].strip() if len(a)>1 else None
def job(a):
    i,s,en,jp=a;mixv,sp,st,fs,fx=(V[s]+(0,''))[:5] if len(V[s])==3 else V[s];sp*=SPD.get(i,1)
    st_=sum(w*K.voices[k] for k,w in mixv.items())
    if jp:
        r=re.sub(r'\{[^|]*\|([^}]*)\}',r'\1',jp).replace('蝶野','ちょうの').replace('武藤','むとう').replace('お前','おまえ').replace('王者','おうじゃ').replace('口から','くちから')
        # sentence by sentence keeps the rhythm natural
        ph=[J(x)[0] if isinstance(J(x),tuple) else J(x) for x in re.findall(r'[^。]+。',r)]
        w=[]
        for x in ph:
            y,rate=K.create(x,voice=st_,speed=sp,is_phonemes=True);w+=[y,np.zeros(int(.12*24000),np.float32)]
        w=np.concatenate(w)
    else: w,rate=K.create(phon(en.replace('^','')),voice=st_,speed=sp,is_phonemes=True)
    f=f'seg/{i:03d}.wav';sf.write(f,w,24000)
    if fs or fx:
        af=','.join(([f'rubberband=pitch={2**(fs/12)}:formant=shifted'] if fs else [])+([f'rubberband=pitch={2**(st/12)}:formant=preserved'] if st else [])+([fx] if fx else []))
        subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-af',af,'-ar','24000',f+'.t.wav'],check=True);os.replace(f+'.t.wav',f)
    elif st:
        subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-af',f'rubberband=pitch={2**(st/12)}:formant=preserved','-ar','24000',f+'.t.wav'],check=True);os.replace(f+'.t.wav',f)
    return i,len(w)/24000
if __name__=='__main__':
    os.makedirs('seg',exist_ok=True);only=set(map(int,sys.argv[1:]))
    J_=[(i,*split(l)) for i,l in enumerate(open('script.txt').read().splitlines()) if split(l)]
    if only: J_=[j for j in J_ if j[0] in only]
    with ProcessPoolExecutor(4,initializer=init) as ex: r=list(ex.map(job,J_))
    print(len(r),sum(x[1] for x in r)/60)
