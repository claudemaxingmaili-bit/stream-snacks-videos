// Iowa 25, Tennessee 24. CFP ilk tur, Neyland, 19 Aralık 2026. ESPN: 3rd & 7 at TENN 17, (02:42) Shotgun #9 H.Brown rush middle for 17 yards,
// fumbled at TENN03 forced by #20 T.Metcalf, recovered by #9 H.Brown at TENN00 TOUCHDOWN, clock 02:35. Diğer yerleşimler temsili.
const TOPLAM=20.5,SNAP=6.05,DUS=8.55,YAT=10.3,LOS=93,TK=[12.55,15.95],FIN=16.1;
const IO={kask:'#1c1b1a',kaskSerit:'#fcd116',maske:'#1c1b1a',forma:'#f7f5ee',no:'#1c1b1a',noKenar:'#fcd116',kolSerit:'#1c1b1a',pant:'#f2c21b',seritPant:'#1c1b1a',corap:'#1c1b1a',ayak:'#f7f5ee',eldiven:'#1c1b1a',etk:'#fcd116',etkYazi:'#1c1b1a',etkAlt:'#fcd116'};
const TN={kask:'#f7f5ee',kaskSerit:'#ff8200',maske:'#8b8f98',forma:'#ff8200',no:'#f7f5ee',noKenar:'#b85500',kolSerit:'#f7f5ee',pant:'#f7f5ee',seritPant:'#ff8200',corap:'#f7f5ee',ayak:'#f7f5ee',eldiven:'#f7f5ee',etk:'#ff8200',etkYazi:'#fff',etkAlt:'#ff8200'};
const HK={forma:'#f7f5ee',cizgili:1,no:'#17171c',pant:'#1c1c22',corap:'#1c1c22',ayak:'#1c1c22',eldiven:'#f0c49a',sapka:'#1c1c22'};
taraftar([['#ff8200','#fff'],['#ff8200','#58595b'],['#fff','#ff8200'],['#ff8200','#fff'],['#e8e4d8','#ff8200'],['#ff8200','#fff'],['#ff8200','#ffb066'],['#1c1b1a','#fcd116']]);
const U=Math.PI/2,A=-U,c1='#7a4a30',c2='#94603f',c3='#efc49c',c4='#c98d5e',S=SNAP,Q=DUS,Y=YAT,P=[],ek=(t,no,ten,o)=>P.push({t,no,ten,...o});
// Hat: ortada koridor açılır
[[59,22.2,c3],[72,24.4,c3],[53,26.67,c3],[58,28.9,c3],[75,31.2,c2]].forEach(([n,x,t],i)=>{const d=i<2?-1:i>2?1:-.45;ek(IO,n,t,{yon:U,dur:'cizgi',yol:[[0,x,LOS-.9],[S,x,LOS-.9],[S+.7,x+d*.7,LOS-.6],[Q-.6,x+d*2.4,LOS+1.6+Math.abs(d)],[Q+.4,x+d*2.6,LOS+3],[Y+.9,x+d*1.2,103+i%2*1.4]],poz:[[S+.1,Q+.3,'blok',{bak:U-d*.5}],[Y+.9+i*.1,99,'sevin',{hop:7}]]})});
[[9,20.8,c1,18.8,97.4],[2,25.2,c2,21.8,97.6],[5,28.4,c1,31.2,97.2],[15,32.6,c2,34.4,97]].forEach(([n,x,t,hx,hy],i)=>ek(TN,n,t,{yon:A,dur:i%3?'cizgi':'hazir',yol:[[0,x,LOS+1.1],[S,x,LOS+1.1],[S+.8,mix(x,hx,.55),LOS+1.3],[Q-.4,hx,hy],[Q+1,hx,hy+3]],poz:[[S+.3,Q-.1,'blok',{bak:A}],[Y+.8+i*.1,99,i%2?'kafa':'bel',{bak:A}]]}));
// Hank Brown
ek(IO,9,c3,{ad:'HANK BROWN',yon:U,dur:'hazir',yol:[[0,26.67,88],[S,26.67,88],[S+.55,26.7,87.6],[S+1,26.6,90],[S+1.5,26.5,96],[S+2,26,101.6],[Q,25.6,106.6],[Q+.4,25.9,108],[Q+.95,26.7,109.7],[Y-.1,27.4,111.6],[Y+.1,27.5,112],[Y+1.15,27.5,112.2]],poz:[[S,S+.75,'tut',{bak:U,gec:.12}],[Q+.98,Y+.12,'dal',{bak:1.2,zip:.5,gec:.14}],[Y,Y+1.1,'yat',{bak:1.2,gec:.12}],[Y+1.1,99,'sevin',{hop:7,bak:A}]]});
// Savunma arka alan
ek(TN,20,c1,{ad:'METCALF',yon:A,dur:'hazir',yol:[[0,29.4,104],[S,29.4,104],[S+1.2,29.2,104.8],[S+2,27.8,106.4],[Q,26.7,107.4],[Q+.35,27.2,108],[Q+1,30,109.6],[Y+.1,31.2,112.6]],poz:[[Q-.28,Q+.3,'at',{bak:[25.4,106.7],gec:.12}],[Q+1.25,Y+1.3,'dal',{bak:2.6,gec:.15}],[Y+1.3,99,'kafa',{bak:A}]]});
ek(TN,1,c1,{yon:A,dur:'hazir',yol:[[0,21,103],[S,21,103],[S+1.6,21.8,104.4],[Q,23.4,107],[Q+1,23.2,110],[Y+.15,23,112.4]],poz:[[Q+1.3,Y+1.4,'uzan',{bak:0,gec:.15}],[Y+1.4,99,'kafa',{bak:A}]]});
ek(TN,0,c2,{yon:A,dur:'hazir',yol:[[0,24.4,98],[S,24.4,98],[S+1,23.4,98.2],[Q,23,103],[Y,24.4,108]],poz:[[Y+.4,99,'bel',{bak:U}]]});
ek(TN,7,c1,{yon:A,dur:'hazir',yol:[[0,29,98],[S,29,98],[S+1,30.2,98],[Q,29.4,103.4],[Y,31,109]],poz:[[Y+.4,99,'kafa',{bak:A}]]});
[[2,9,c3,18,1],[14,44.5,c3,36,-1]].forEach(([n,x,t,ex,d])=>ek(IO,n,t,{yon:U,dur:'hazir',yol:[[0,x,LOS-.7],[S,x,LOS-.7],[S+1.3,x,103],[Q,x+d,109],[Y+1.3,ex+(27-ex)*.45,113.6]],poz:[[Y+1.3,99,'sevin',{hop:8,bak:[27.5,112]}]]}));
[[4,9.4,c1,20],[13,44,c2,36.6]].forEach(([n,x,t,ex])=>ek(TN,n,t,{yon:A,dur:'hazir',yol:[[0,x,100],[S,x,100],[S+1.4,x,107],[Q+.5,x,110],[Y+.6,ex,111]],poz:[[Y+.7,99,'bel',{bak:A}]]}));
ek(IO,85,c3,{yon:U,dur:'hazir',yol:[[0,36,LOS-.8],[S,36,LOS-.8],[S+1.2,36.6,101],[Q,38,107],[Y+1,34,113],[Y+1.7,31,113.6]],poz:[[Y+1.7,99,'sevin',{hop:8,bak:[27.5,112]}]]});
ek(IO,22,c1,{yon:U,dur:'hazir',yol:[[0,29.6,88],[S,29.6,88],[S+1,30.6,90],[Q,34,98],[Y+1,32.6,108],[Y+1.8,31.6,110.4]],poz:[[Y+1,99,'sevin',{hop:9,bak:U}]]});
ek(HK,null,c3,{sac:'#7a7a80',yon:A,dur:'dur',yol:[[0,35,115],[Y,33,114.6]],poz:[[Y+.25,Y+3.5,'sevin',{gec:.1,bak:A}]]});
const seker=T=>{// serbest top: 107 -> 112, üç sekme
 const u=cl((T-Q)/(Y-Q-.08)),h=u<.42?[0,.42,2.6]:u<.74?[.42,.74,1.5]:[.74,1,.7],v=(u-h[0])/(h[1]-h[0]);return[mix(25.9,27.7,u),mix(107,112.6,1-(1-u)**1.35),(u<.42?mix(1.9,.35,v):.35)+Math.sin(v*Math.PI)*h[2]]};
const KY=[[0,29.6,77.6,6.4,26.4,94,1.8,42],[3.1,28.8,78.6,6.2,26.5,95,2,42],[S,28.2,79.8,5.6,26.7,95,2,42],[S+1.1,28,82.5,5.4,26.6,97,1.9,42],[Q-.15,27.6,95.5,4.4,26,107,1.8,42],[Q+.55,27.4,97.8,4.2,26.6,109.4,1.6,40],[Y,28,102.4,3.9,27.4,111.6,1.2,40],[Y+.7,28.4,102.4,3.9,27.6,112,1.4,40],[Y+1.6,28.8,99.6,4,27.4,112.4,2,40],[TOPLAM,28.4,98.6,4.2,27.4,112.4,2.1,40]];
function dunya(T,k,rep,T0){const sa=!rep&&(T0>Q&&T0<Q+.4?(1-(T0-Q)/.4):T0>Y&&T0<Y+.4?(1-(T0-Y)/.4):0)*.2*Math.sin(T0*60);kamera([k[1]+sa,k[2],k[3]+sa*.5],[k[4]+sa,k[5],k[6]],k[7]);g.fillStyle='#3a2a52';g.fillRect(0,0,W,H);
 const td=T-Y-.1;tribun(T,r=>/1c1b1a/.test(r)?(td>0?1:.4):td>0?0:T>Q?.95:T>S?.6:.4);futbolSahasi({sonRenk:'#ff8200',sonYazi:'',sonYaziRenk:'#fff',los:T<Q&&!rep?LOS:0,ilk:T<Q&&!rep?100:0});
 for(let i=0;i<22;i++)for(let j=0;j<4;j++)if((i+j)%2)yer(i*53.33/22,110+j*2.5,(i+1)*53.33/22,112.5+j*2.5,'#f7f5ee');yer(0,109.84,53.33,110.16,'#f7f5ea');
 duvar('#58595b','#6d6e71',td>0&&!rep?'TOUCHDOWN':'PAPERCUT',td>0&&!rep?'#fcd116':'#ff8200');
 const J=[{d:cam([26.67,121,0])[2],f:direk}],R={};P.forEach(p=>{const a=an(p,T),d=cam([a.x,a.y,0])[2];if(d<(rep?4:3))return;if(rep&&(p.no!=9&&p.no!=20&&p.no!=1&&p.no!=2&&p.no!=4||p.no==9&&p.t==TN||p.no==2&&p.t==TN))return;J.push({d,f:()=>{const r=oyuncu({...a,no:p.no,t:p.t,ten:p.ten,sac:p.sac});if(p.ad)R[p.ad]=r}})});
 const tq=Math.floor(T*30)/30;let el=1;if(tq<S+.32){const u=cl((tq-S)/.32),b=[26.67,mix(LOS-.5,88,u),mix(.35,1.9,u)+Math.sin(u*3.14)*.3];el=0;J.push({d:cam(b)[2],f:()=>futbolTopu(b,.3,tq*20,.62)})}else if(tq>=Q&&tq<Y){const b=seker(tq);el=0;J.push({d:cam([b[0],b[1],0])[2]-.3,f:()=>futbolTopu(b,tq*13,tq*20,.8)})}
 J.sort((a,b)=>b.d-a.d).forEach(j=>j.f());const h=R['HANK BROWN'];if(T>=Y&&T<Y+1.05){const a=an(P.find(p=>p.ad=='HANK BROWN'),T);futbolTopu([a.x+.45,a.y+2.6,.45],.2,1,.75)}else if(el&&h)futbolTopu(h[T>Y+1?'sag':'el'],-.5,1,.68);return R}
function sahne(T,cap){const on=T<2.15,rep=T>TK[0]&&T<TK[1],q=(T-TK[0])/(TK[1]-TK[0]),Tw=rep?mix(Q-.75,Y+.55,q):on?mix(Q-1,Q+.75,T/2.15):T,rk=[0,mix(40,38.5,q),mix(106.5,110.5,q),mix(3.4,3,q),mix(25.8,27.3,ss(q*1.2)),mix(104.6,111.6,ss(q*1.25)),1.5,38];
 const R=dunya(Tw,rep?rk:kamYol(KY,Tw),rep,T),fin=T>FIN,ku=T>Y+.2&&T<TK[0];
 const et=(ad,no,t,a,b)=>{if(T>a&&T<b&&R[ad])etiket(R[ad].ust,no,ad,t,Math.min((T-a)/.25,(b-T)/.15))};et('HANK BROWN','9',IO,2.5,4.4);et('HANK BROWN','9',IO,S+.9,Q-.35);et('METCALF','20',TN,Q-.1,Q+.95);et('HANK BROWN','9',IO,Y+1.2,TK[0]-.1);
 const cv_=t0=>{const u=(T-t0)/.36;return u>0&&u<1?Math.abs(Math.cos(u*Math.PI)):1},sn=T<S?42:Math.max(35,42-Math.floor((T-S)*1.65));
 if(ku)konfeti(T-Y-.2,['#fcd116','#1c1b1a','#f7f5ee'],1);if(fin){g.fillStyle='#0b0f24'+Math.round(cl((T-FIN)/.4)*160).toString(16).padStart(2,'0');g.fillRect(0,0,W,H)}
 if(!fin)tabelaSnip(T,{sok:T>Q&&T<Y+.2,gul:ku});tabela({saat:fin?'FINAL':rep?'REPLAY':'2:'+sn,a:'IOWA',b:'TENN',sa:T<Y+.65?19:25,sb:24,ra:'#1c1b1a',rb:'#e87400',ek:'Q4',alt:T>Q&&T<Y?'FUMBLE!':ku?'BROWN RECOVERS HIS OWN FUMBLE!':T<S&&T>3.27?'3RD & 7 AT THE 17':'COLLEGE FOOTBALL PLAYOFF',cev:cv_(Y+.47)});
 if(!fin&&!ku)eller();if(T>S+1&&T<Q+.05)sayac(Math.round(cl((an(P.find(p=>p.ad=='HANK BROWN'),T).y-LOS),0,14)),540,520,Math.min(pop((T-S-1)/.3),cl((Q+.05-T)/.15)));
 if(!fin)altyazi(cap);else bitis(T-FIN,cap);gecis((T-2.15+.22)/.45,'#fcd116');gecis((T-TK[0]+.3)/.6,'#fcd116');gecis((T-TK[1]+.25)/.55,'#ff8200')}
