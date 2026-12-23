import re,sys,os,numpy as np,soundfile as sf,subprocess
from concurrent.futures import ProcessPoolExecutor
LEX={"Akasaka":"ˌɑːkɑːsˈɑːkə","Tetsuo":"tˈɛtsuoʊ","Kanzaki":"kɑːnzˈɑːki","Mika":"mˈiːkə","Fujimori":"fˌuːdʒimˈoʊɹi","san":"sˈɑːn","Baba":"bˈɑːbɑː","Korakuen":"kˌɔːɹəkˈuːɛn","Noda":"nˈoʊdɑː","Ichinoseki":"ˌiːtʃinoʊsˈɛki","Koriyama":"kˌoʊɹijˈɑːmə","Tsukuba":"tskˈuːbə","Fukuchiyama":"fˌuːkutʃijˈɑːmə","Ueno":"uˈɛnoʊ","Seki":"sˈɛki","Osaka":"oʊsˈɑːkə","Amagasaki":"ˌɑːməɡəsˈɑːki","Ogaki":"oʊɡˈɑːki","Toyota":"tɔɪˈoʊtə","Kosugi":"koʊsˈuːɡi","Kashiwazaki":"kˌɑːʃiwɑːzˈɑːki","Omiya":"ˈoʊmijə","Nippon":"nˈiːpɑːn","Budokan":"bˈuːdoʊkˌɑːn","Sagamihara":"sˌɑːɡəmihˈɑːɹə","Jumbo":"dʒˈʌmboʊ","Tsuruta":"tsuɹˈuːtə","Kenta":"kˈɛntə","Kobashi":"koʊbˈɑːʃi","Mitsuharu":"mˌiːtsuhˈɑːɹuː","Misawa":"misˈɑːwə","Abdullah":"æbdˈʌlə","Masao":"mˈɑːsaʊ","Inoue":"inˈoʊeɪ","Yoshinari":"jˌoʊʃinˈɑːɹi","Ogawa":"oʊɡˈɑːwə","Tsuyoshi":"tsujˈoʊʃi","Kikuchi":"kikˈuːtʃi","Masanobu":"mˌɑːsənˈoʊbuː","Fuchi":"fˈuːtʃi","Furnas":"fˈɜːnəs","Kroffat":"kɹˈoʊfæt","Malenko":"məlˈɛŋkoʊ","Malenkos":"məlˈɛŋkoʊz","Perro":"pˈɛɹoʊ","Aguayo":"əɡwˈaɪoʊ","Spivey":"spˈaɪvi","Can-Am":"kˈænˌæm","Yokohama":"jˌoʊkəhˈɑːmə"}
pat=re.compile(r"\b("+"|".join(sorted(map(re.escape,LEX),key=len,reverse=True))+r")\b")
# voice: blend, speed, pitch shift in semitones
V={'T':({'bm_daniel':.55,'jm_kumo':.45},1.0,-.8),'R':({'jf_nezumi':.4,'bf_isabella':.6},1.04,0),
'BA':({'jm_kumo':.55,'am_onyx':.45},.88,-3.2),'JT':({'jm_kumo':.6,'am_michael':.4},.97,-2.4),'MI':({'jm_kumo':.7,'am_adam':.3},.93,-1),'KO':({'jm_kumo':.7,'am_michael':.3},1.08,-.4),
'FC':({'jm_kumo':.6,'bm_fable':.4},.92,.4),'OG':({'jm_kumo':.75,'am_echo':.25},1.04,.8),
'SW':({'am_fenrir':.45,'am_onyx':.55},1.0,-3.2),'TG':({'am_michael':.4,'am_onyx':.6},.95,-3.4),'TR':({'am_eric':.6,'am_michael':.4},1.04,-1.2),'JA':({'am_liam':.5,'am_michael':.5},1.02,-1.6),'DK':({'bm_lewis':1},1.05,-1.2),'DM':({'am_echo':.6,'am_onyx':.4},.98,-2),'DF':({'am_adam':.5,'am_onyx':.5},1.0,-3),
'PA':({'em_alex':1},.95,-3),'A':({'jm_kumo':1},1,0)}
DEEP={'BA','JT','SW','TG','TR','JA','DK','DM','DF','PA'} # big men: the formants go down with the pitch
K=J=None
def Q(x): y=J(x);return y[0] if isinstance(y,tuple) else y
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
def split(l): # speaker, english, original line, its language
    m=re.match(r'^([A-Z]{1,2}): (.*)$',l)
    if not m: return None
    a=re.split(r'\|\||\|es\|',m[2]);return m[1],a[0].strip(),a[1].strip() if len(a)>1 else None,'es' if '|es|' in l else 'ja'
FIX=[('小橋','こばし'),('三本目','さんぼんめ'),('二本','にほん'),('私一人','わたしひとり'),('首','くび'),('何人','なんにん'),('上を','うえを'),('後楽園','こうらくえん'),('日にち','ひにち'),('止め','とめ'),('試合','しあい'),('あの晩','あのばん'),('乗せて','のせて'),('俺','おれ'),('その後で','そのあとで'),('頃','ころ')]
def sents(t,lg): return re.findall(r'[^。！]+[。！]' if lg=='ja' else r'[^.!?]+[.!?]',t)
def job(a):
    i,s,en,o,lg=a;mixv,sp,st=V[s]
    if s=='A':
        W=[]
        for q,(v,ps) in enumerate((('jm_kumo',-3),('jm_kumo',0),('am_onyx',-2),('am_michael',1),('jf_alpha',0),('am_fenrir',-1))):
            y,_=K.create(Q('かんぱーい！'),voice=K.voices[v],speed=.95+q*.02,is_phonemes=True);f=f'seg/a{i}_{q}.wav';sf.write(f,y,24000)
            subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-af',f'rubberband=pitch={2**(ps/12)}:formant=preserved','-ar','24000',f+'.t.wav'],check=True);y=sf.read(f+'.t.wav')[0];os.remove(f);os.remove(f+'.t.wav');W.append(np.concatenate([np.zeros(int(q*.03*24000)),y]))
        n=max(map(len,W));sf.write(f'seg/{i:03d}.wav',sum(np.pad(y,(0,n-len(y))) for y in W)/3,24000);return i,n/24000
    st_=sum(w*K.voices[k] for k,w in mixv.items())
    if o:
        r=o
        if lg=='ja':
            for x,y in FIX: r=r.replace(x,y)
        ph=[Q(x) for x in sents(r,lg)] if lg=='ja' else [K.tokenizer.phonemize(x.strip(),'es-419') for x in sents(r,lg)]
        w=[]
        for x in ph:
            y,rate=K.create(x,voice=st_,speed=sp,is_phonemes=True);w+=[y,np.zeros(int(.12*24000),np.float32)]
        w=np.concatenate(w)
    else: w,rate=K.create(phon(en.replace('^','')),voice=st_,speed=sp,is_phonemes=True)
    f=f'seg/{i:03d}.wav';sf.write(f,w,24000)
    if st:
        subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-af',f'rubberband=pitch={2**(st/12)}:formant={"shifted" if s in DEEP else "preserved"}','-ar','24000',f+'.t.wav'],check=True);os.replace(f+'.t.wav',f)
    return i,len(w)/24000
if __name__=='__main__':
    os.makedirs('seg',exist_ok=True);only=set(map(int,sys.argv[1:]))
    J_=[(i,*split(l)) for i,l in enumerate(open('script.txt').read().splitlines()) if split(l)]
    if only: J_=[j for j in J_ if j[0] in only]
    with ProcessPoolExecutor(4,initializer=init) as ex: r=list(ex.map(job,J_))
    print(len(r),sum(x[1] for x in r)/60)
