// Ravens 13, Steelers 13 (uzatma). 20 Aralık 2026, Acrisure Stadium. ESPN uzatma: 2:00 4th&1 PIT 39 direkt snap Freiermuth 1 yd; 1:27 Warren; 1:16 3rd&10 PIT 40 Rudolph→Metcalf kısa sol 9 yd; 0:38 4th&1; 0:03 4th&10 orta saha Rudolph→D.Washington kısa orta, tutulmadı, 0:00.
// AP: 33 sn ve 38 sn boşa aktı, son pas Washington'ın ayaklarının dibine düştü, seyirci yuhaladı. Diğer yerleşimler ve formalar temsili.
const TOPLAM=22.1,S1=4.0,W1=5.2,G2=6.25,G3=9.4,S3=9.75,A3=10.2,C3=10.7,G4=12.27,S4=12.95,A4=13.95,D4=14.75,FIN=16.45;
const PI={kask:'#17171c',kaskSerit:'#ffb612',maske:'#5a5d66',forma:'#17171c',no:'#f7f5ee',noKenar:'#ffb612',kolSerit:'#ffb612',pant:'#ffb612',seritPant:'#17171c',corap:'#17171c',ayak:'#f7f5ee',eldiven:'#ffb612',etk:'#ffb612',etkYazi:'#17171c',etkAlt:'#ffb612'};
const BA={kask:'#2a1370',kaskSerit:'#d0b240',maske:'#17171c',forma:'#f7f5ee',no:'#2a1370',noKenar:'#d0b240',kolSerit:'#2a1370',pant:'#f7f5ee',seritPant:'#2a1370',corap:'#2a1370',ayak:'#f7f5ee',eldiven:'#2a1370',etk:'#3f1f99',etkYazi:'#fff',etkAlt:'#d0b240'};
taraftar([['#17171c','#ffb612'],['#ffb612','#17171c'],['#ffb612','#fff'],['#17171c','#fff'],['#ffb612','#17171c'],['#17171c','#ffb612'],['#2a1370','#d0b240'],['#ffb612','#17171c']]);
const U=Math.PI/2,A=-U,c1='#7a4a30',c2='#94603f',c3='#efc49c',OL=[76,73,54,65,71],DL=[93,92,98,97],P1=[],P2=[],P3=[],P4=[];
FB.hat(P1,PI,BA,OL,DL,49,S1,W1,{it:1,bit:0});let e=FB.ek(P1);
e(PI,88,c3,{ad:'PAT FREIERMUTH',yon:U,dur:'hazir',yol:[[0,26.67,46.4],[S1,26.67,46.4],[S1+.45,26.67,47.4],[W1,26.75,49.6]],poz:[[S1+.2,99,'tut',{bak:U}]]});
[[2,24.8,44.6,c3],[30,28.6,44.6,c1]].forEach(([n,x,y,t])=>e(PI,n,t,{yon:U,dur:'hazir',yol:[[0,x,y],[S1,x,y],[S1+.6,x+(26.7-x)*.5,46.8],[W1,x+(26.7-x)*.5,48.2]],poz:[[S1+.5,W1+.2,'blok',{bak:U}]]}));
[[0,25,c1],[44,33,c1],[32,29,c1],[24,19,c2]].forEach(([n,x,t],i)=>e(BA,n,t,{yon:A,dur:'hazir',yol:[[0,x,52.6+i%2],[S1,x,52.6+i%2],[W1,mix(x,26.7,.35),51.8+i%2*.8]],poz:[[S1+.7,W1,'blok',{bak:A}]]}));
// 2) Saat akıyor, kimse acele etmiyor
OL.forEach((n,i)=>FB.ek(P2)(PI,n,[c1,c2,c3,c1,c3][i],{yon:A+.3*(i-2),dur:i%2?'bel':'dur',yol:[[6,21.4+i*2.5,48+i%2*1.4],[9.6,21+i*2.6,48.4+i%2*1.4]]}));e=FB.ek(P2);
e(PI,2,c3,{ad:'MASON RUDOLPH',yon:A+.5,dur:'bel',yol:[[6,25,44.4],[9.6,26.2,44.6]],poz:[[7.6,9.6,'izle',{bak:A}]]});e(PI,30,c1,{yon:.2,dur:'bel',yol:[[6,29.6,45]]});e(FB.HK,null,c3,{sac:'#7a7a80',yon:A,dur:'dur',yol:[[6,33.4,49.6]]});
[[92,23,c1],[93,26,c1],[0,29,c1],[24,32.4,c2]].forEach(([n,x,t],i)=>e(BA,n,t,{yon:A,dur:i%2?'bel':'dur',yol:[[6,x,52.6+i%2]]}));
// 3) Metcalf
const qb=(P,y,s,a,b,hd,bit)=>FB.ek(P)(PI,2,c3,{ad:'MASON RUDOLPH',yon:U,dur:'hazir',yol:[[0,26.67,y-5.4],[s,26.67,y-5.4],[s+.5,26.4,y-7],[b,26.8,y-6.6]],poz:[[s+.05,a-.2,'tut',{bak:U}],[a-.22,a+.02,'kur',{bak:hd,gec:.08}],[a-.02,a+.4,'at',{bak:hd,gec:.08}],...(bit?[[b+.15,99,'kafa',{bak:U}]]:[])]});
FB.hat(P3,PI,BA,OL,DL,50,S3,C3+.3,{bit:0});qb(P3,50,S3,A3,C3,[16,58]);e=FB.ek(P3);
e(PI,4,c1,{ad:'DK METCALF',yon:U,dur:'hazir',yol:[[0,14,49.2],[S3-.4,14,49.2],[10.2,15,54.6],[C3,17,57],[11.1,18.4,59]],poz:[[C3-.3,C3+.1,'kap',{bak:[26,46],gec:.1}],[11.2,99,'tut',{bak:U}]]});
e(BA,44,c1,{yon:A,dur:'hazir',yol:[[0,14.4,55.6],[S3-.3,14.4,55.6],[C3,17.4,60],[11.1,19.6,59.6]],poz:[[11,99,'tut',{bak:Math.PI}]]});e(BA,24,c2,{yon:A,dur:'hazir',yol:[[0,20,61],[C3,19.4,61.4],[11.1,18,60.6]],poz:[[11,99,'tut',{bak:A}]]});
// 4) Son oyun
FB.hat(P4,PI,BA,OL,DL,60,S4,D4,{bit:0});qb(P4,60,S4,A4,D4,[27,72],1);e=FB.ek(P4);
e(PI,80,c1,{ad:'DARNELL WASHINGTON',yon:U,dur:'hazir',yol:[[0,33,59.2],[S4,33,59.2],[13.6,31.4,66],[D4-.1,28.4,71],[D4+.4,28,71.6]],poz:[[D4-.35,D4+.2,'kap',{bak:[26.6,54],gec:.12}],[D4+.3,99,'kafa',{bak:A}]]});
[[0,24.6,70,26.2,72.6,c1],[14,30,74,29.8,73.6,c2],[27,13,70,15,76,c1],[44,41,70,40,76,c1]].forEach(([n,x,y,x2,y2,t],i)=>e(BA,n,t,{yon:A,dur:'hazir',yol:[[0,x,y],[S4,x,y],[D4,x2,y2]],poz:[[D4+.35,99,i%2?'kafa':'bel',{bak:A}]]}));
[[4,12,16,77],[14,42,39,77]].forEach(([n,x,x2,y2])=>e(PI,n,c1,{yon:U,dur:'hazir',yol:[[0,x,59.2],[S4,x,59.2],[D4,x2,y2]],poz:[[D4+.35,99,'bel',{bak:A}]]}));
const M={gok:'#14161e',sonRenk:'#17171c',sonYazi:'STEELERS',sonYaziRenk:'#ffb612',d1:'#17171c',d2:'#3a3320',dy:'#ffb612'},QA='MASON RUDOLPH',b3=FB.yay([26.8,43.6,3.7],[17.2,56.6,3],1),b4=FB.yay([26.8,53.4,3.7],[28.2,70.4,.35],1.7);
const kl=(T,s,a)=>T<a?{h:QA,k:T>a-.22?'sag':'el'}:null,O={S:[
 {s:0,P:P1,los:T=>T<S1+.3?49:0,ilk:()=>50,top:T=>T<S1+.25?FB.snap(T,S1,49,26.67,46.6):{h:'PAT FREIERMUTH'},K:[[0,32,29,9.6,27,50,1.2,43],[3.4,30,34.4,7.4,26.8,49.6,1.6,42],[W1,29,37,7.6,26.8,50,1.6,41],[6.3,28.6,38,7.4,26.8,50,1.6,40]]},
 {s:G2,P:P2,top:()=>({p:[26.67,50,.35],b:.8}),K:[[6.2,30.4,33.6,4.6,27.4,48,2.6,45],[9.5,25,33.6,4.4,26.4,48,2.6,43]]},
 {s:G3,P:P3,los:T=>T<A3?50:0,ilk:()=>60,top:T=>T<S3+.2?FB.snap(T,S3,50,26.67,44.6):kl(T,S3,A3)||(T<C3?FB.uc(T,A3,C3,b3):{h:'DK METCALF'}),K:[[G3,27,34,6.6,22.4,53,2,45],[A3,24,38.6,5.6,19.4,56,2.2,44],[C3,20.6,42.6,4.6,17.6,58,2.4,43],[12.3,20.4,45,4,18.2,59,2.3,42]]},
 {s:G4,P:P4,los:T=>T<A4?60:0,ilk:()=>70,top:T=>T<S4+.25?FB.snap(T,S4,60,26.67,54.4):kl(T,S4,A4)||(T<D4?FB.uc(T,A4,D4,b4):{p:[28.2+cl(T-D4)*1.2,70.4+cl(T-D4)*2,.35+Math.abs(Math.sin((T-D4)*8))*.8*cl(1-(T-D4))],yn:T*6*cl(2-(T-D4)),b:.85}),K:[[G4,29.4,41.4,7,27,61,1.8,43],[A4-.1,29,45.4,6.4,27.4,64,2.4,43],[D4-.05,28.8,55.4,8.6,28.2,71,1.6,42],[D4+.6,28.6,60,4,28.2,72,2.3,42],[16.6,28.4,60.6,3.8,28,72,2.4,41]]}],FIN,m:M,yaz:'PAPERCUT',kut:[],vur:[],
 cosku:(r,T)=>T>D4?0:T>W1&&T<G2?.9:T>G2&&T<G3?.05:T>C3&&T<G4?.15:.5,uzgun:(p,T)=>T>D4,sok:T=>T>G2&&T<G3||T>11&&T<G4||T>D4-.3,
 et:[['PAT FREIERMUTH',.4,S1-.05],['PAT FREIERMUTH',W1+.05,G2-.05],['MASON RUDOLPH',G2+.4,G3-.05],['DK METCALF',C3+.1,G4-.05],['MASON RUDOLPH',G4+.1,A4-.25],['DARNELL WASHINGTON',D4+.55,FIN]],
 say:[[G2+.6,G3-.45,33,'SEC'],[C3+.2,G4-.3,38,'SEC']],gec:[[G2,'#ffb612'],[G3,'#17171c'],[G4,'#ffb612']],
 tab:(T,fin)=>{const f=(a,b,p,q)=>{const s=Math.round(mix(p,q,cl((T-a)/(b-a))));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};return{saat:fin?'FINAL':T<G2?'2:00':T<G3?f(G2+.6,G3-.45,120,87):T<G4?(T<C3?'1:16':f(C3+.2,G4-.3,76,38)):T<A4?'0:03':T<D4?'0:01':'0:00',a:'BAL',b:'PIT',sa:13,sb:13,ra:'#3f1f99',rb:'#8a6410',ek:'OT',alt:BK.bas(T,[[W1,'FIRST DOWN!'],[G2,'HURRY UP...?'],[G3,'9-YARD CATCH'],[C3+.4,'TICK, TOCK...'],[G4,'LAST PLAY'],[D4,'IT\'S A TIE?!'],[FIN,'PAPERCUT PLAYS']],'4TH & 1'),cev:1}}};
const sahne=(T,cap)=>FB.oynat(T,cap,O);
