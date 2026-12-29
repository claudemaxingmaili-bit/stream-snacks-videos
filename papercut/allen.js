// Bills 24, Broncos 20. 25 Aralık 2026. ESPN hamle dökümü: 1st & 5 at DEN 46, J.Allen pass deep middle to D.Moore for 46 yards, TOUCHDOWN [M.Roach].
const TOPLAM=25,SNAP=4.75,AT=7.5,TUT=9.75,LOS=64;
const BUF={kask:'#cf1f34',kaskSerit:'#f7f5ee',maske:'#f7f5ee',forma:'#f7f5ee',no:'#0b3a94',noKenar:'#cf1f34',kolSerit:'#0b3a94',pant:'#f7f5ee',seritPant:'#cf1f34',corap:'#cf1f34',ayak:'#f7f5ee',eldiven:'#0b3a94',etk:'#0b3a94',etkYazi:'#fff',etkAlt:'#cf1f34'};
const DEN={kask:'#f4f3ee',kaskSerit:'#fb5a1c',maske:'#12294d',forma:'#17305c',no:'#f7f5ee',noKenar:'#fb5a1c',kolSerit:'#fb5a1c',pant:'#f4f3ee',seritPant:'#fb5a1c',corap:'#17305c',ayak:'#f7f5ee',eldiven:'#fb5a1c',etk:'#fb5a1c',etkYazi:'#fff',etkAlt:'#fb5a1c'};
const HK={forma:'#f7f5ee',cizgili:1,no:'#17171c',pant:'#1c1c22',corap:'#1c1c22',ayak:'#1c1c22',eldiven:'#f0c49a',sapka:'#1c1c22'};
taraftar([['#fb5a1c','#17305c'],['#fb5a1c','#fff'],['#17305c','#fb5a1c'],['#17305c','#fff'],['#e8e4d8','#fb5a1c'],['#fb5a1c','#17305c'],['#0b3a94','#cf1f34'],['#cf1f34','#fff']]);
const U=Math.PI/2,A=-Math.PI/2,c1='#8a5636',c2='#6b4028',c3='#efc49c',c4='#c98d5e';
const P=[];const ek=(tk,no,ten,o)=>P.push({t:tk,no,ten,...o});
// Hücum hattı ve beş kişilik baskı
const S2=SNAP,ol=[[73,22.4,c2],[65,24.5,c3],[66,26.67,c3],[64,28.8,c2],[79,31,c3]];
ol.forEach(([n,x,t],i)=>ek(BUF,n,t,{yon:U,dur:'cizgi',yol:[[0,x,LOS-.9],[S2,x,LOS-.9],[S2+.9,x+(i-2)*.35,LOS-3-Math.abs(i-2)*.4],[AT,x+(i-2)*.55+(i==3?.9:0),LOS-4.6-Math.abs(i-2)*.7],[AT+1.2,x+(i-2)*.6,LOS-4.8]],poz:[[S2+.1,AT+1.4,'blok',{bak:U+(i-2)*-.12}],[TUT+1+i*.13,99,'sevin',{hop:7}]]}));
const rush=[[15,19.6,c2,20.4,59.4],[99,24.2,c3,24.3,60.9],[97,27.8,c2,28,55.6],[0,33.6,c1,32.6,59.2],[40,29.6,c3,30.2,60.4]];
rush.forEach(([n,x,t,hx,hy],i)=>ek(DEN,n,t,{yon:A,dur:i==3||i==0?'hazir':'cizgi',yol:[[0,x,LOS+1.1],[S2,x,LOS+1.1],[S2+.8,mix(x,hx,.4),LOS-1.4],[AT+.1,hx,hy],[AT+.7,n==97?27.3:hx,n==97?54.9:hy-.3]],poz:[[S2+.7,AT-(n==97?.7:0),'blok',{bak:A}],...(n==97?[[AT-.5,AT+.7,'uzan',{bak:[26.4,54]}]]:[]),[TUT+.6+i*.1,99,i%2?'kafa':'bel']]}));
// Oyun kurucu
ek(BUF,17,c3,{ad:'JOSH ALLEN',yon:U,dur:'hazir',yol:[[0,26.67,58.6],[S2,26.67,58.6],[S2+.9,26.3,56],[S2+1.7,26,54.6],[AT-.15,26.4,54.4],[AT+.35,26.6,55],[TUT+.4,26.8,55.6],[TUT+2.2,27.2,74],[TUT+4,28,92]],poz:[[S2,AT-.25,'tut',{bak:U}],[AT-.35,AT+.02,'kur',{bak:U,gec:.12}],[AT-.02,AT+.6,'at',{bak:U,gec:.08}],[TUT+.1,TUT+.9,'sevin',{hop:8}],[TUT+4,99,'sevin']]});
ek(BUF,4,c2,{yon:U,dur:'hazir',yol:[[0,29.3,58.4],[S2,29.3,58.4],[S2+1,29.6,58.8],[AT,29.4,58.2]],poz:[[S2+.9,AT+.8,'blok',{bak:U}],[TUT+.7,99,'sevin',{hop:8}]]});
// Alıcılar ve savunma
ek(BUF,2,c2,{ad:'DJ MOORE',yon:U,dur:'hazir',yol:[[0,12.5,LOS-.7],[S2,12.5,LOS-.7],[S2+.6,12.6,67],[S2+1.6,13.4,77],[S2+2.6,17,88],[AT+.7,21,95.4],[TUT,26.2,107.6],[TUT+.55,28,112.6],[TUT+1.1,29.2,115.6],[TUT+1.6,29.6,116.2]],poz:[[TUT-.35,TUT+.2,'uzan',{gec:.18,zip:.75}],[TUT+.2,TUT+1.2,'tut'],[TUT+1.45,99,'sevin',{hop:7,bak:A}]]});
ek(DEN,29,c1,{ad:'McMILLIAN',yon:A,dur:'hazir',yol:[[0,13.4,70],[S2,13.4,70],[S2+.7,13.6,73],[S2+1.6,14.8,79.5],[S2+2.6,18.6,88.6],[AT+.7,22.3,95],[TUT,27.6,106],[TUT+.45,29.6,108.6],[TUT+.8,30.3,109.4]],poz:[[TUT-.3,TUT+.35,'uzan',{gec:.15}],[TUT+.3,TUT+2.6,'yat',{gec:.25,bak:.9}],[TUT+2.6,99,'kafa',{bak:A}]]});
ek(DEN,22,c2,{yon:A,dur:'dur',yol:[[0,33,80],[S2,33,80],[S2+1.4,34,85],[AT,34.4,92],[TUT,31.6,105.4],[TUT+.8,31.8,110]],poz:[[TUT+.9,99,'kafa',{bak:A}]]});
ek(DEN,9,c4,{yon:A,dur:'dur',yol:[[0,20,76],[S2,20,76],[S2+1.6,20,78],[AT+.4,20.6,84],[TUT+.6,22.4,99],[TUT+1,22.8,100.5]],poz:[[TUT+1,99,'bel',{bak:U}]]});
ek(DEN,49,c3,{yon:A,dur:'hazir',yol:[[0,25,69.5],[S2,25,69.5],[S2+1.5,25,73],[AT,25,74.5]],poz:[[TUT+.5,99,'kafa']]});
ek(BUF,10,c1,{yon:U,dur:'hazir',yol:[[0,41,LOS-.7],[S2,41,LOS-.7],[S2+1.8,40.5,80],[AT+.3,37,88],[TUT,33.5,97],[TUT+1.7,30.8,113.6]],poz:[[TUT+1.7,99,'sevin',{hop:8,bak:[29.6,116]}]]});
ek(DEN,31,c1,{yon:A,dur:'hazir',yol:[[0,41,70],[S2,41,70],[S2+1.8,41.6,82],[AT+.3,38.4,89],[TUT+.6,36,100]],poz:[[TUT+.8,99,'bel',{bak:U}]]});
ek(BUF,0,c2,{yon:U,dur:'hazir',yol:[[0,48.4,LOS-.7],[S2,48.4,LOS-.7],[S2+2,48,82],[TUT,46,102],[TUT+2.2,32.6,115.6]],poz:[[TUT+2.2,99,'sevin',{hop:8,bak:[29.6,116]}]]});
ek(DEN,2,c2,{yon:A,dur:'hazir',yol:[[0,48.4,71],[S2,48.4,71],[S2+2,49,84],[TUT,47.4,101]],poz:[[TUT+.8,99,'kafa',{bak:Math.PI}]]});
ek(BUF,86,c3,{yon:U,dur:'hazir',yol:[[0,34,LOS-.8],[S2,34,LOS-.8],[S2+1.2,34.6,70.5],[AT,31,73],[TUT+.6,30,82],[TUT+3,27.4,112]],poz:[[TUT+3,99,'sevin',{hop:8}]]});
ek(HK,null,c3,{sac:'#7a7a80',yon:A,dur:'dur',yol:[[0,36,112],[AT,36,113],[TUT+.5,35,113.4]],poz:[[TUT+.55,TUT+3.4,'sevin',{gec:.1,bak:A}]]});
const KY=[[0,41,40,18,25,67,1,44],[3.6,36.5,42.5,14.5,25.8,65,1,42],[S2+.4,34.5,41,13.5,26,62,1,41],[AT-.7,31.5,40.6,9.5,26.4,60,1.6,40],[AT+.25,30.5,41,8.6,26.2,62,3.2,40],[AT+1.15,24,73,12,23,97,3,38],[TUT-.35,24,88.5,8.6,26,107,2,35],[TUT+.6,24.5,91.5,7.4,28.2,111.6,1.8,38],[TUT+2.4,25,95,6.4,29.2,115.6,1.8,38],[17.2,34.5,96,7.4,29.2,115.4,2,39],[25,36,95,8.4,29.2,115.4,2.2,40]];
const saat=T=>T<S2?'1:17':T<TUT+.6?'1:'+String(Math.max(10,17-Math.floor((T-S2)*1.27))):'1:10';
const TK=[13.74,17.36];
function dunya(T,k,tekrar){const sa=T>TUT&&T<TUT+.5&&!tekrar?(1-(T-TUT)*2)*.25*Math.sin(T*60):0;kamera([k[1]+sa,k[2],k[3]+sa*.5],[k[4]+sa,k[5],k[6]],k[7]);g.fillStyle='#141830';g.fillRect(0,0,W,H);
 const td=T-TUT-.45,bills=r=>/0b3a94|cf1f34/.test(r);tribun(T,r=>T<SNAP?.35:td<0?.6:bills(r)?1:.03);futbolSahasi({sonRenk:'#d9490f',sonYazi:'BRONCOS',sonYaziRenk:'#17305c',los:T<TUT&&!tekrar?LOS:0,ilk:T<TUT&&!tekrar?69:0});duvar('#17305c','#1f3d72',td>0?'TOUCHDOWN':'PAPERCUT',td>0?'#ffd23f':'#f7f5ee');
 const J=[{d:cam([26.67,121,0])[2],f:direk}],R={};P.forEach(p=>{const a=an(p,T),c=cam([a.x,a.y,0]);if(c[2]<3||tekrar&&(p.no==9||p.no==22||p.no==86))return;J.push({d:c[2],f:()=>{const r=oyuncu({...a,no:p.no,t:p.t,ten:p.ten,sac:p.sac});if(p.ad)R[p.ad]=r}})});
 const tq=Math.floor(T*30)/30;if(tq<S2+.3){const u=cl((tq-S2)/.3),b=[26.67,mix(LOS-.5,58,u),mix(.35,1.9,u)+Math.sin(u*3.14)*.3];J.push({d:cam(b)[2],f:()=>futbolTopu(b,.3,tq*20,.62)})}
 else if(tq>AT&&tq<TUT){const u=(tq-AT)/(TUT-AT),f=v=>[mix(26.9,26.5,v),mix(55.4,108.4,v),mix(3.6,3.5,v)+Math.sin(v*Math.PI)*9.5],b=f(u),a=pr(b),z=pr(f(cl(u+.03)))||a;J.push({d:cam(b)[2]-3,f:()=>{for(let i=5;i>0&&u>.12;i--){const q=pr(f(Math.max(0,u-i*.022)));if(q){g.globalAlpha=.42-i*.07;g.fillStyle='#fff';g.beginPath();g.arc(q[0],q[1],q[2]*.2,0,7);g.fill();g.globalAlpha=1}}futbolTopu(b,a?Math.atan2(z[1]-a[1],z[0]-a[0]):0,tq*25,.85)}})}
 J.sort((a,b)=>b.d-a.d).forEach(j=>j.f());
 const el=(p,k='el')=>{const r=R[p];if(r)futbolTopu(r[k],-.5,1,.68)};if(tq>=S2+.3&&tq<=AT)el('JOSH ALLEN',tq>AT-.35?'sag':'el');if(tq>=TUT)el('DJ MOORE',tq>TUT+1.4?'sag':'el');return R}
function sahne(T,cap){const rep=T>TK[0]&&T<TK[1],Tw=rep?mix(AT+.95,TUT+1.3,(T-TK[0])/(TK[1]-TK[0])):T,rk=[0,mix(9.5,12.5,ss((T-TK[0])/3.4)),mix(99,104.5,ss((T-TK[0])/3.2)),4.4,mix(24,28.4,ss((T-TK[0])/2.6)),mix(101.5,111,ss((T-TK[0])/2.6)),2.6,40];
 const R=dunya(Tw,rep?rk:kamYol(KY,T),rep),fin=T>17.45,td=T-TUT-.45;
 const et=(ad,no,t,a,b)=>{if(T>a&&T<b&&R[ad])etiket(R[ad].ust,no,ad,t,Math.min((T-a)/.25,(b-T)/.15))};et('JOSH ALLEN','17',BUF,1.2,S2+1.7);et('DJ MOORE','2',BUF,AT+.95,TUT-.15);et('McMILLIAN','29',DEN,TUT+.75,TUT+2);et('DJ MOORE','2',BUF,TUT+2.2,TK[0]-.1);if(rep){et('DJ MOORE','2',BUF,TK[0]+.4,TK[1]-1.4);}
 const sk=T<TUT+1.05?17:T>13.3?24:23,cv_=t0=>{const u=(T-t0)/.36;return u>0&&u<1?Math.abs(Math.cos(u*Math.PI)):1};
 if(T>TUT+.5&&T<TK[0]+.1)konfeti(T-TUT-.5,['#cf1f34','#0b3a94','#f7f5ee'],1);
 if(fin){g.fillStyle='#0b0f24'+Math.round(cl((T-17.45)/.4)*160).toString(16).padStart(2,'0');g.fillRect(0,0,W,H)}
 if(!fin)tabelaSnip(T,{sok:T>AT&&T<TUT+.1||T>S2+1.4&&T<AT,gul:T>=TUT+.1&&T<TK[0]});
 tabela({saat:fin?'FINAL':rep?'REPLAY':saat(T),a:'BUF',b:'DEN',sa:sk,sb:20,ra:'#0b3a94',rb:'#e2500f',ek:'Q4',alt:td>0&&T<TK[0]?'TOUCHDOWN! MOORE 46 YDS':'PAPERCUT PLAYS',cev:cv_(TUT+.87)*cv_(13.12)});
 if(!fin&&!(T>=TUT+.1&&T<TK[0]))eller();
 if(T>AT+.1&&T<TUT+.7)sayac(Math.round(46*cl((T-AT)/(TUT-AT))),540,520,Math.min(pop((T-AT-.1)/.3),cl((TUT+.7-T)/.15)));
 if(!fin)altyazi(cap);else bitis(T-17.45,cap);gecis((T-TK[0]+.3)/.6);gecis((T-TK[1]+.25)/.55,'#ffce1f')}
