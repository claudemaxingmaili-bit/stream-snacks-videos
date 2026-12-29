# Tribün uğultusunu sentezler ve anlatımla karıştırır: python ses_karisim.py ID toplam snap at tut
import sys,numpy as np,soundfile as sf
id,top,snap,at,tut=sys.argv[1],*map(float,sys.argv[2:6]);v,sr=sf.read(id+'.wav');n=int(top*sr);v=np.pad(v,(0,max(0,n-len(v))))[:n];r=np.random.default_rng(4);t=np.arange(n)/sr
def bant(a,b):
    f=np.fft.rfft(r.standard_normal(n));q=np.fft.rfftfreq(n,1/sr);f*=np.exp(-((np.log(q+1)-np.log((a*b)**.5))**2)/(2*(np.log(b/a)/2.2)**2));x=np.fft.irfft(f,n);return x/np.abs(x).max()
z=np.interp(t,[0,snap-1,snap,at,tut-.2,tut+.05,tut+.5,tut+3,tut+6,top-1,top],[.28,.34,.5,.62,.8,.35,1,.7,.36,.22,0])
dal=np.interp(t,np.linspace(0,top,int(top*3)),1+.18*r.standard_normal(int(top*3)))
k=(bant(220,1100)*.75+bant(700,2600)*.3*np.clip(z*1.6-.6,0,1))*z*dal
def vur(t0,f,s,g):
    u=t-t0;return np.where(u>0,np.sin(2*np.pi*f*np.maximum(u,0)*np.exp(-u*3).clip(0,1))*np.exp(-np.maximum(u,0)*s)*g,0)
hs=bant(1500,6000)*(np.exp(-((t-at-.12)/.09)**2)*.5+np.exp(-((t-13.74)/.12)**2)*.45+np.exp(-((t-17.36)/.12)**2)*.45)
dd=sum(np.where((t>a)&(t<a+d),np.sign(np.sin(2*np.pi*2350*t))*.08*(.6+.4*np.sign(np.sin(2*np.pi*38*t))),0) for a,d in((snap-1.2,.18),(tut+.55,.5)))
m=v*1.0+k*.34+hs*.35+vur(snap+.05,90,14,.35)+vur(tut,70,10,.6)+dd
sf.write(id+'_mix.wav',m/np.abs(m).max()*.95,sr)
