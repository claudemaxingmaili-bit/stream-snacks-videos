// Bengals 37, Ravens 30 (uzatma). 31 Aralık 2026, Paycor Stadium. ESPN uzatma: 8:35 4th&3 BAL 41 Burrow→Chase 31 yd (Starks); 7:07 2nd&goal BAL 8 Burrow→Iosivas TD; 4:50 4th&15 BAL 38 Brissett D.Lawrence tarafından -12 sack, maç bitti.
// AP: Chase 32'de yakalayıp sağ kenardan 22 yd koştu, Burrow sağa kaçıp attı, 410 yd, Bengals AFC North'u aldı. Diğer yerleşimler ve formalar temsili.
const TOPLAM=21.2,S1=4.3,A1=5.35,C1=6.0,G2=7.68,S2=7.95,A2=8.85,TD=9.4,G3=10.5,S3=11.9,SK=13.1,FIN=14.95;
const CI={hu:1,kask:'#fb4f14',kaskSerit:'#17171c',maske:'#17171c',forma:'#17171c',no:'#f7f5ee',noKenar:'#fb4f14',kolSerit:'#fb4f14',pant:'#f7f5ee',seritPant:'#fb4f14',corap:'#17171c',ayak:'#f7f5ee',eldiven:'#fb4f14',etk:'#fb4f14',etkYazi:'#17171c',etkAlt:'#17171c'};
const BA={kask:'#2a1370',kaskSerit:'#d0b240',maske:'#17171c',forma:'#f7f5ee',no:'#2a1370',noKenar:'#d0b240',kolSerit:'#2a1370',pant:'#f7f5ee',seritPant:'#2a1370',corap:'#2a1370',ayak:'#f7f5ee',eldiven:'#2a1370',etk:'#3f1f99',etkYazi:'#fff',etkAlt:'#d0b240'};
taraftar([['#fb4f14','#17171c'],['#17171c','#fb4f14'],['#fb4f14','#fff'],['#17171c','#fff'],['#fb4f14','#17171c'],['#f7f5ee','#fb4f14'],['#2a1370','#d0b240'],['#17171c','#fb4f14']]);
const U=Math.PI/2,A=-U,c1='#7a4a30',c2='#94603f',c3='#efc49c',OL=[75,63,64,74,71],DL=[92,98,93,56],P1=[],P2=[],P3=[];
const qb=(P,tk,no,ten,ad,y,s,a,b,hd,x1,bit)=>FB.ek(P)(tk,no,ten,{ad,yon:U,dur:'hazir',yol:[[0,26.67,y-5.4],[s,26.67,y-5.4],[s+.55,26.4,y-7.2],[a,x1,y-6.6],[b+.2,x1+.3,y-6.2]],poz:[[s+.05,a-.25,'tut',{bak:U}],[a-.28,a+.02,'kur',{bak:hd,gec:.1}],[a-.02,a+.4,'at',{bak:hd,gec:.08}],...(bit?[[b+.15,99,bit>0?'sevin':'kafa',{hop:7}]]:[])]});
const oy=(P,L,s)=>L.forEach(([t,n,ten,ad,yol,poz=[],o={}])=>FB.ek(P)(t,n,ten,{ad,yon:t.hu?U:A,dur:'hazir',yol:[[0,...yol[0].slice(-2)],[s,...yol[0].slice(-2)],...yol.slice(1)],poz,...o}));
const el=(T,a,ad)=>({h:ad,k:T>a-.28?'sag':'el'});
const BU='JOE BURROW',CH="JA'MARR CHASE";
FB.hat(P1,CI,BA,OL,DL,69,S1,C1+.3,{bit:1});qb(P1,CI,9,c3,BU,69,S1,A1,C1+1,[40,78],26.8,1);
oy(P1,[[CI,1,c1,CH,[[41,68.2],[5,41,73.6],[5.5,42,76.8],[C1,42.6,78.6],[6.5,44.6,84],[7.3,46,92],[7.8,46,96]],[[C1-.4,C1+.1,'kap',{bak:[27,62],gec:.12}]]],
 [BA,24,c1,'STARKS',[[40.6,74],[5,41.4,77],[C1,41,80.6],[6.5,42.4,83.4],[7.3,43.8,91],[7.8,44.4,95.4]],[[C1-.25,C1+.15,'uzan',{bak:[42,78]}]]],
 [CI,5,c2,,[[12,68.2],[C1,14,84]],[[6.4,99,'sevin',{hop:8,bak:A}]]],[CI,80,c2,,[[17,68.2],[C1,20,80]],[[6.4,99,'sevin',{hop:7,bak:A}]]],[BA,27,c1,,[[12.6,75],[C1,15,87]]],[BA,29,c1,,[[19,76],[C1,22,82]]],[BA,0,c2,,[[29,75],[C1,32,78],[7.3,40,92]]],[CI,30,c1,,[[22.6,64.4],[C1,21,66]]]],S1);
FB.hat(P2,CI,BA,OL,DL,102,S2,TD,{bit:1});qb(P2,CI,9,c3,BU,102,S2,A2,TD,[40,112],33.4,1);
oy(P2,[[CI,80,c2,'ANDREI IOSIVAS',[[38,101.2],[8.6,37,107],[9.1,38.4,111],[TD,41.4,112.6],[TD+.4,42.2,113]],[[TD-.35,TD+.12,'kap',{bak:[33,96],gec:.12}],[TD+.4,99,'sevin',{hop:7,bak:A}]]],
 [BA,2,c1,,[[38.4,106.6],[8.7,36.6,110],[TD,39.4,114.4]],[[TD-.3,TD+.15,'uzan',{bak:A}],[TD+.3,99,'kafa',{bak:A}]]],[CI,1,c1,,[[13,101.2],[TD,15,113]],[[TD+.15,99,'sevin',{hop:9,bak:A}]]],[BA,29,c1,,[[14,107],[TD,15.6,115]],[[TD+.2,99,'bel',{bak:A}]]],[CI,5,c2,,[[43,101.2],[TD,46.6,114]],[[TD+.15,99,'sevin',{hop:8,bak:A}]]],[BA,24,c1,,[[30,109],[TD,33.4,112.4]],[[TD+.3,99,'kafa',{bak:A}]]],[BA,0,c2,,[[26,108],[TD,27,110]],[[TD+.2,99,'bel',{bak:A}]]]],S2);
FB.hat(P3,BA,CI,[79,71,64,54,70],[99,53],48,S3,SK,{bit:-1});
oy(P3,[[BA,11,c1,'JACOBY BRISSETT',[[26.67,42.6],[12.4,26.3,39.4],[12.8,25.4,37.4],[SK,25,36.4],[SK+.3,24.8,35.6]],[[S3+.05,SK,'tut',{bak:U}],[SK,99,'dal',{bak:U}]],{yon:U}],
 [CI,97,c1,'DEXTER LAWRENCE',[[31.4,49.1],[12.3,31.6,46.6],[12.7,29,41.6],[SK,26,37.4],[13.5,27,38.6]],[[S3+.1,12.3,'blok',{bak:A}],[SK-.25,SK+.3,'kapat',{bak:[25,36],zip:.3}],[SK+.35,99,'sevin',{hop:7,bak:A}]]],
 [CI,93,c2,,[[22.6,49.1],[12.6,21.8,43],[SK,22.4,39]],[[S3+.1,12.5,'blok',{bak:A}],[SK+.1,99,'sevin',{hop:8,bak:A}]]],[BA,22,c1,,[[30,43],[12.6,29.6,43.4]],[[S3+.4,SK,'blok',{bak:U}],[SK+.1,99,'kafa',{bak:A}]],{yon:U}],
 [BA,4,c1,,[[10,47],[SK,13,62]],[],{yon:U}],[CI,0,c1,,[[10.6,55],[SK,13.6,65]]],[CI,45,c3,,[[27,55],[SK,26,52]],[[SK+.1,99,'sevin',{hop:7,bak:A}]]]],S3);
const b1=FB.yay([27,62.8,3.7],[42.4,78.2,3.3],3.2),b2=FB.yay([33.6,95.8,3.7],[41.2,112.2,3.2],1.6);
const M={gok:'#150d0a',sonRenk:'#fb4f14',sonYazi:'BENGALS',sonYaziRenk:'#17171c',d1:'#17171c',d2:'#8f2d0b',dy:'#f7f5ee'};
const kt=['#fb4f14','#17171c','#f7f5ee'],O={S:[
 {s:0,P:P1,los:T=>T<A1?69:0,ilk:()=>72,top:T=>T<S1+.25?FB.snap(T,S1,69,26.67,63.4):T<A1?el(T,A1,BU):T<C1?FB.uc(T,A1,C1,b1):{h:CH},K:[[0,31.6,49,9,27.4,70,1.6,43],[3.3,29.4,51.4,6.6,26.6,70,1.9,43],[A1-.1,27.6,51,6.2,27.2,72,2.3,46],[C1,38.8,63.6,6.4,41,79,2.6,44],[6.8,41.4,71,4.2,44,88,2.5,44],[7.7,43,79,4,45.4,96,2.4,43]]},
 {s:G2,P:P2,los:T=>T<A2?102:0,top:T=>T<S2+.25?FB.snap(T,S2,102,26.67,96.4):T<A2?el(T,A2,BU):T<TD?FB.uc(T,A2,TD,b2):{h:'ANDREI IOSIVAS',k:T>TD+.4?'sag':'el'},K:[[G2,30,84,6.6,28.4,102,1.9,45],[8.4,28.2,84.2,6.2,27.4,101,2.1,46],[A2-.05,33.6,85,5.6,34,102,2.6,47],[TD,39,97,4.6,40.4,113,3.2,44],[TD+.7,40.4,101,3.9,41.8,113,2.9,43],[10.6,40.6,101.4,3.8,41.8,113,2.9,42]]},
 {s:G3,P:P3,los:T=>T<SK?48:0,ilk:()=>63,top:T=>T<S3+.25?FB.snap(T,S3,48,26.67,42.6):T<SK?{h:'JACOBY BRISSETT'}:{p:[24.4,36.6,.5],b:.8},K:[[G3,30.6,29,7.4,27,48,1.8,44],[S3,29,30,6,27,46,2,43],[12.7,28.4,26,4.8,27,40,2.2,44],[SK,27.6,24.6,4,26,37,2.1,43],[15,27.4,25.4,3.6,26,38,2.3,41]]}],FIN,m:M,yaz:'PAPERCUT',kut:[[TD+.1,G3,kt],[SK+.15,FIN,kt]],vur:[TD,SK],
 cosku:(r,T)=>/2a1370/.test(r)?.03:T>SK||T>TD&&T<G3||T>C1&&T<G2?1:.55,uzgun:(p,T)=>p.t==BA&&(T>C1+.1&&T<G2||T>TD&&T<G3||T>SK),sok:T=>T>A1&&T<C1||T>A2&&T<TD||T>S3+.3&&T<SK,
 et:[[BU,.3,A1-.3],[CH,C1+.15,G2-.05],['ANDREI IOSIVAS',TD+.4,G3-.05],['JACOBY BRISSETT',G3+.15,S3+.3],['DEXTER LAWRENCE',SK+.3,FIN]],say:[[C1-.35,7.45,31,'YDS',.2]],gec:[[G2,'#fb4f14'],[G3,'#3f1f99']],
 tab:(T,fin)=>({saat:fin?'FINAL':BK.bas(T,[[A1,'8:32'],[C1+.4,'8:29'],[G2,'7:14'],[A2,'7:10'],[TD,'7:07'],[G3,'4:50'],[12.5,'4:46'],[SK,'4:42']],'8:35'),a:'BAL',b:'CIN',sa:30,sb:T<TD+.25?30:T<G3?36:37,ra:'#3f1f99',rb:'#c93c0a',ek:'OT',alt:BK.bas(T,[[3.25,'4TH & 3'],[C1,'FIRST DOWN!'],[G2,'2ND & GOAL'],[TD,'TOUCHDOWN, BENGALS!'],[G3,'4TH & 15'],[SK,'SACKED! GAME OVER!'],[FIN,'AFC NORTH CHAMPIONS']],'FOR THE DIVISION'),cev:BK.cev(T,[TD+.12])})};
const sahne=(T,cap)=>FB.oynat(T,cap,O);
