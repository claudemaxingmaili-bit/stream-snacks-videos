// Buccaneers 33, Ravens 32. 13 Aralık 2026, M&T Bank Stadium. ESPN 4Ç: 0:07 4th&goal BAL 10 Mayfield kısa sol, C.Otton 10 yd TD, süre 0:00, inceleme sonrası karar geçerli.
// AP: Mayfield sola kaçtı, Otton T.J. Tampa'yı dışarıdan geçip sahanın arka köşesinde yakaladı; koç Bowles maç topunu yanlışlıkla Bauer Sharp'a verdi. Top verme sahnesinin yeri, diğer yerleşimler ve formalar temsili.
const TOPLAM=18.5,SN=3.0,AT=5.1,C1=6.5,G1=8.25,TO=9.85,TU=10.35,FIN=12.95;
const TB={hu:1,kask:'#6b6459',kaskSerit:'#d50a0a',maske:'#17171c',forma:'#f7f5ee',no:'#d50a0a',noKenar:'#17171c',kolSerit:'#d50a0a',pant:'#6b6459',seritPant:'#d50a0a',corap:'#d50a0a',ayak:'#f7f5ee',eldiven:'#d50a0a',etk:'#d50a0a',etkYazi:'#fff',etkAlt:'#6b6459'};
const BA={kask:'#17171c',kaskSerit:'#4b2aa8',maske:'#17171c',forma:'#3b1f8f',no:'#f7f5ee',noKenar:'#d0b240',kolSerit:'#d0b240',pant:'#17171c',seritPant:'#3b1f8f',corap:'#17171c',ayak:'#17171c',eldiven:'#17171c',etk:'#3b1f8f',etkYazi:'#fff',etkAlt:'#d0b240'};
const KO={forma:'#d50a0a',no:'#f7f5ee',pant:'#17171c',corap:'#17171c',ayak:'#17171c',eldiven:'#94603f',sapka:'#d50a0a',etk:'#17171c',etkYazi:'#fff',etkAlt:'#d50a0a'};
taraftar([['#3b1f8f','#d0b240'],['#17171c','#3b1f8f'],['#3b1f8f','#fff'],['#f7f5ee','#3b1f8f'],['#17171c','#d0b240'],['#3b1f8f','#17171c'],['#d50a0a','#fff'],['#17171c','#fff']]);
const U=Math.PI/2,A=-U,c1='#7a4a30',c2='#94603f',c3='#efc49c',BM='BAKER MAYFIELD',CO='CADE OTTON',P1=[],P2=[],L=100;
FB.hat(P1,TB,BA,[78,68,62,69,67],[9,92,98,15],L,SN,C1,{bit:1});const e=FB.ek(P1),q=FB.ek(P2);
e(TB,6,c3,{ad:BM,yon:U,dur:'hazir',yol:[[0,26.67,L-5.4],[SN,26.67,L-5.4],[3.7,26.4,L-7.6],[4.3,22,L-8],[AT,15.6,L-6],[C1,14.6,L-5]],poz:[[SN+.05,3.6,'tut',{bak:U}],[AT-.28,AT+.02,'kur',{bak:[5,118],gec:.1}],[AT-.02,AT+.4,'at',{bak:[5,118],gec:.08}],[C1+.15,99,'sevin',{hop:8}]]});
e(BA,92,c1,{yon:A,dur:'hazir',yol:[[0,20,L+3],[SN,20,L+3],[4.2,21.6,L-3],[AT,17.8,L-5.2],[C1,16.6,L-4.6]],poz:[[AT-.2,AT+.4,'uzan',{bak:[15.6,94]}],[C1+.15,99,'kafa',{bak:U}]]});
[[TB,88,c3,CO,[[12,L-1],[3.8,11.6,L+6],[4.8,9,L+12],[5.8,6,L+16.6],[C1,5,L+17.8],[7.1,4.8,L+18.2]],[[C1-.35,C1+.12,'kap',{bak:[16,94],gec:.12}],[C1+.7,99,'sevin',{hop:7,bak:A}]]],
 [BA,27,c1,'T.J. TAMPA',[[11.6,L+6],[3.8,11.8,L+9],[4.8,10.4,L+13],[5.8,8.2,L+16.2],[C1,7.4,L+17]],[[C1-.3,C1+.2,'uzan',{bak:[5,118]}],[C1+.3,99,'kafa',{bak:A}]]],
 [TB,17,c1,,[[40,L-1],[C1,36,L+14]],[[C1+.15,99,'sevin',{hop:9,bak:A}]]],[BA,44,c1,,[[39.6,L+6],[C1,35,L+15]],[[C1+.15,99,'bel',{bak:A}]]],[TB,2,c2,,[[17.6,L-1],[C1,20,L+9]],[[C1+.15,99,'sevin',{hop:7,bak:A}]]],[BA,24,c1,,[[20,L+9],[C1,18,L+12]],[[C1+.15,99,'kafa',{bak:A}]]],[BA,0,c2,,[[28,L+6],[C1,23,L+5]],[[C1+.15,99,'bel',{bak:A}]]]
].forEach(([t,n,ten,ad,yol,poz])=>e(t,n,ten,{ad,yon:t.hu?U:A,dur:'hazir',yol:[[0,...yol[0]],[SN,...yol[0]],...yol.slice(1)],poz}));
q(KO,'HC',c2,{ad:'HEAD COACH',yon:0,dur:'dur',yol:[[0,8.6,60]],poz:[[G1,TO-.3,'tut',{bak:-.9}],[TO-.3,TU+.1,'pas',{bak:-.25}],[TU+.3,11.3,'sevin',{hop:5,bak:-1}],[11.5,99,'kafa',{bak:-1}]]});
q(TB,84,c3,{ad:'BAUER SHARP',yon:-2.4,dur:'dur',yol:[[0,12.4,59.8]],poz:[[TO-.1,TU+.15,'kap',{bak:Math.PI}],[TU+.4,11.4,'sevin',{hop:7,bak:A}],[11.6,99,'bel',{bak:A}]]});
q(TB,88,c3,{ad:CO,yon:-2.2,dur:'dur',yol:[[0,16.2,60.4]],poz:[[TU+.2,11.25,'bel',{bak:-2.2}],[11.3,99,'sevin',{hop:6,bak:A}]]});
q(TB,6,c3,{yon:A,dur:'dur',yol:[[0,20,63]],poz:[[G1,99,'sevin',{hop:8}]]});q(TB,7,c1,{yon:A,dur:'dur',yol:[[0,5,63.6]],poz:[[G1,99,'sevin',{hop:6}]]});q(TB,50,c1,{yon:A,dur:'dur',yol:[[0,14.4,65]],poz:[[G1,99,'sevin',{hop:7}]]});
const bt=FB.yay([15.4,94.4,3.7],[5.1,117.6,3.5],3.6);
const M={gok:'#0d0a1a',sonRenk:'#17171c',sonYazi:'RAVENS',sonYaziRenk:'#8d74e0',d1:'#17171c',d2:'#3b1f8f',dy:'#f7f5ee'};
const kt=['#d50a0a','#6b6459','#f7f5ee'],O={S:[
 {s:0,P:P1,los:T=>T<AT?L:0,top:T=>T<SN+.25?FB.snap(T,SN,L,26.67,L-5.6):T<AT?{h:BM,k:T>AT-.28?'sag':'el'}:T<C1?FB.uc(T,AT,C1,bt):{h:CO,k:T>C1+.7?'sag':'el'},K:[[0,31.6,80,9,27.6,101,1.6,43],[SN,28.6,82.4,6.6,26.6,101,1.9,43],[4.2,21.6,81,6,20.6,98,2.3,46],[AT,17,83,5.6,13.6,101,2.8,49],[6,11.4,94,5.2,7.6,116,3.4,48],[C1,8.8,102.6,4.6,6,117.6,3.2,46],[7.3,7.2,106.6,3.9,5.2,118,3,43],[8.4,7,107.2,3.8,5.2,118,3,42]]},
 {s:G1,P:P2,los:()=>0,top:T=>T<TO?{h:'HEAD COACH'}:T<TU?{p:[mix(9.5,11.6,(T-TO)/(TU-TO)),59.4,2.6],b:.7}:{h:'BAUER SHARP',k:T>TU+.4&&T<11.4?'sag':'el'},K:[[G1,11.2,42.6,3.9,10.3,60,2.6,43],[11.1,11.4,43.4,3.8,10.6,60,2.6,43],[11.7,15.3,47,3.6,15.7,60,2.6,42],[13,15.5,47.2,3.5,15.9,60,2.6,42]]}],FIN,m:M,yaz:'PAPERCUT',kut:[[C1+.1,G1,kt],[11.35,FIN,kt]],vur:[C1],
 cosku:(r,T)=>/d50a0a/.test(r)?(T>C1?1:.5):T>C1?.03:.75,uzgun:(p,T)=>p.t==BA?T>C1+.1:p.ad==CO&&T>TU+.1&&T<11.3,sok:T=>T>SN+.5&&T<C1+.05||T>TU&&T<11.3,
 et:[[BM,.3,SN-.1],[CO,C1+.75,G1-.05],['HEAD COACH',G1+.2,TO-.15],['BAUER SHARP',TU+.35,11.25],[CO,11.5,FIN]],say:[],gec:[[G1,'#d50a0a']],
 tab:(T,fin)=>({saat:fin||T>G1?'FINAL':BK.bas(T,[[3.4,'0:06'],[3.9,'0:05'],[4.4,'0:04'],[4.9,'0:03'],[5.4,'0:02'],[5.9,'0:01'],[C1-.05,'0:00']],'0:07'),a:'TB',b:'BAL',sa:T<C1+.25?27:33,sb:32,ra:'#d50a0a',rb:'#3b1f8f',ek:'Q4',alt:BK.bas(T,[[3.78,'LAST PLAY'],[C1,'TOUCHDOWN, BUCS!'],[G1,'GAME BALL GOES TO...'],[TU,'WRONG GUY!'],[11.2,'SORRY, CADE'],[FIN,'PAPERCUT PLAYS']],'4TH & GOAL'),cev:BK.cev(T,[C1+.12])})};
const sahne=(T,cap)=>FB.oynat(T,cap,O);
