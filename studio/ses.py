import json,sys,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
import onnxruntime as o
so=o.SessionOptions();so.intra_op_num_threads=4
k=Kokoro.from_session(o.InferenceSession('/home/user/ses-model/kokoro-v1.0.onnx',so,providers=['CPUExecutionProvider']),'/home/user/ses-model/voices-v1.0.bin')
for f in sys.argv[1:]:
    m=json.load(open(f));out=[];t=0;T=[]
    for p in m['say']:
        a,sr=k.create(p,voice='am_puck',speed=1.1,lang='en-us');a=np.concatenate([a,np.zeros(int(sr*.2),np.float32)]);T.append([round(t,3),round(t+len(a)/sr,3)]);t+=len(a)/sr;out.append(a)
    x=np.concatenate(out);x=x/max(1,abs(x).max()/.95);sf.write(m['id']+'.wav',x,sr);json.dump(T,open(m['id']+'.t.json','w'));print(m['id'],round(t,1))
