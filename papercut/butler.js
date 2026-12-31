// Super Bowl XLIX: Patriots 28, Seahawks 24. 1 Şubat 2015, State Farm Stadium. ESPN: 1:06 Lynch 4 yd, NE 1; 0:26 2nd&Goal NE 1 (Shotgun) Wilson kısa sağ, hedef Lockette, M.Butler -1'de yakaladı, 3 yd. AP: Butler Lockette'in önüne girdi, seçilmemiş çaylak, ilk pas kapması.
// Kearse ve Browner'ın yeri bilinen dizilişe göre; diğer yerleşimler ve formalar temsili.
const TOPLAM=21.1,LY1=2.8,SN=6.75,AT=7.95,INT=8.55,R0=10.15,R1=14.85,FIN=15.0,LOS=109;
const SE={kask:'#12294d',kaskSerit:'#69be28',maske:'#12294d',forma:'#12294d',no:'#f7f5ee',noKenar:'#69be28',kolSerit:'#69be28',pant:'#12294d',seritPant:'#69be28',corap:'#12294d',ayak:'#69be28',eldiven:'#69be28',etk:'#69be28',etkYazi:'#12294d',etkAlt:'#69be28'};
const NE={kask:'#c3c8cf',kaskSerit:'#c60c30',maske:'#c60c30',forma:'#f7f5ee',no:'#0b2a55',noKenar:'#c60c30',kolSerit:'#0b2a55',pant:'#c3c8cf',seritPant:'#0b2a55',corap:'#0b2a55',ayak:'#f7f5ee',eldiven:'#c60c30',etk:'#c60c30',etkYazi:'#fff',etkAlt:'#c60c30'};
taraftar([['#12294d','#69be28'],['#69be28','#12294d'],['#0b2a55','#c60c30'],['#c60c30','#f7f5ee'],['#12294d','#fff'],['#c3c8cf','#0b2a55'],['#69be28','#fff'],['#0b2a55','#c3c8cf']]);
const U=Math.PI/2,A=-U,c1='#7a4a30',c2='#94603f',c3='#efc49c',P=[],e=FB.ek(P);
FB.hat(P,SE,NE,[76,77,60,64,68],[75,97,50,95,54],LOS,SN,INT+.4,{bit:-1});
e(SE,3,c2,{ad:'RUSSELL WILSON',yon:U,dur:'hazir',yol:[[0,26.67,LOS-5.4],[SN,26.67,LOS-5.4],[7.4,27,LOS-6.8],[INT+.5,27.6,LOS-6]],poz:[[SN+.05,AT-.25,'tut',{bak:[34,112]}],[AT-.28,AT+.02,'kur',{bak:[36,111],gec:.1}],[AT-.02,AT+.4,'at',{bak:[36,111],gec:.08}],[INT+.3,99,'kafa',{bak:U}]]});
e(SE,24,c1,{ad:'MARSHAWN LYNCH',yon:U,dur:'hazir',yol:[[0,23.6,LOS-5.6],[SN,23.6,LOS-5.6],[7.6,21,LOS-3.4],[INT,18,LOS-1.6]],poz:[[INT+.3,99,'bel',{bak:.4}]]});
e(SE,15,c1,{ad:'KEARSE',yon:U,dur:'hazir',yol:[[0,38.6,LOS-1],[SN,38.6,LOS-1],[7.5,38.6,LOS+.3]],poz:[[INT+.3,99,'kafa',{bak:A}]]});
e(NE,39,c2,{ad:'BROWNER',yon:A,dur:'hazir',yol:[[0,38.6,LOS+1.7],[SN,38.6,LOS+1.7],[7.5,38.7,LOS+2]],poz:[[7,INT+.2,'blok',{bak:A}],[INT+.3,99,'sevin',{hop:8,bak:A}]]});
e(SE,83,c1,{ad:'LOCKETTE',yon:U,dur:'hazir',yol:[[0,40.6,LOS-2.6],[SN,40.6,LOS-2.6],[7.4,39.8,LOS-.6],[8,37.2,LOS+.7],[INT,35.2,LOS+1.3],[INT+.4,34.2,LOS+1.8]],poz:[[INT-.25,INT+.1,'kap',{bak:[27,103],gec:.1}],[INT+.5,99,'kafa',{bak:A}]]});
e(NE,21,c1,{ad:'MALCOLM BUTLER',yon:A,dur:'hazir',yol:[[0,40.4,LOS+5.2],[SN,40.4,LOS+5.2],[7.5,39.6,LOS+4.4],[8,37,LOS+3],[INT,34.4,LOS+1.8],[INT+.35,34.8,LOS+.3],[9.3,36,LOS-1]],poz:[[INT-.3,INT+.12,'kap',{bak:[27,103],gec:.1,zip:.3}],[9.4,99,'sevin',{hop:7,bak:A}]]});
[[25,14,16,113],[32,22,24,113.4],[91,30.4,29,111.6],[24,11,12,112]].forEach(([n,x,x2,y2],i)=>e(NE,n,i==2?c2:c1,{yon:A,dur:'hazir',yol:[[0,x,LOS+3.6],[SN,x,LOS+3.6],[AT,x2,y2]],poz:[[INT+.2,99,'sevin',{hop:7+i,bak:A}]]}));
e(SE,89,c2,{yon:U,dur:'hazir',yol:[[0,13,LOS-1],[SN,13,LOS-1],[AT,14.4,112]],poz:[[INT+.3,99,'bel',{bak:A}]]});
const bt=FB.yay([27.6,102.6,3.7],[34.2,110.4,3.1],.35),z=T=>7.35+(T-R0)/(R1-R0)*1.75;
const top_=T=>T<SN+.25?FB.snap(T,SN,LOS,26.67,103.6):T<AT?{h:'RUSSELL WILSON',k:T>AT-.28?'sag':'el'}:T<INT?FB.uc(T,AT,INT,bt,{b:.85}):{h:'MALCOLM BUTLER',k:T>9.45?'sag':'el'};
const M={gok:'#0c1526',sonRenk:'#12294d',sonYazi:'SEAHAWKS',sonYaziRenk:'#69be28',d1:'#12294d',d2:'#0b2a55',dy:'#f7f5ee'};
const kt=['#0b2a55','#c60c30','#c3c8cf'],O={S:[{s:0,P,los:T=>T<AT?LOS:0,top:top_,K:[[0,31,86,9.6,28.6,108,1.4,43],[2.6,29.8,90.4,7,27.4,109,1.8,43],[LY1+.25,26.4,93.4,4.2,24,104.6,2.4,42],[4.6,26,94.4,4,24,104.6,2.4,41],[5.5,29.6,91,6.2,29.6,108,2,44],[SN,29.2,88.6,7.6,29.4,108,1.8,46],[AT-.1,31,91,8.6,31.4,109.5,1.5,46],[INT,33.4,97,9.2,34,111,1.2,42],[8.9,34.6,97,8.6,35,109.6,1.6,42],[9.5,35.2,97.6,6.6,35.6,108,2.2,42],[10.2,35.2,97.8,6.4,35.6,108,2.2,41]]},
 {s:R0,z,P,top:top_,sakla:p=>!p.ad||p.no==24,K:[[R0,37.6,98.4,3.6,38.6,112,2.3,45],[12.4,35.8,98.6,3.8,37,112,2.3,45],[13.8,33.6,98.8,3.8,34.6,111,2.6,43],[14.6,32.6,98.8,3.7,33.4,110,2.6,42]]}],FIN,m:M,yaz:'PAPERCUT',kut:[[INT+.12,R0,kt]],vur:[INT],
 cosku:(r,T)=>/0b2a55|c60c30|c3c8cf/.test(r)?(T>INT?1:.2):T>INT?.02:T>5.6?.7:.5,uzgun:(p,T)=>p.t==SE&&(T>INT+.1&&T<R0||T>R0&&z(T)>INT+.1),sok:T=>T>7.3&&T<INT+.1||T>R0,
 et:[['MARSHAWN LYNCH',LY1+.2,5],['RUSSELL WILSON',5.8,AT-.3],['MALCOLM BUTLER',9,R0-.05],['MALCOLM BUTLER',R0+.2,13.2],['LOCKETTE',13.25,R1-.6]],say:[],gec:[[R0,'#c60c30']],
 tab:(T,fin)=>({saat:fin?'FINAL':T>R0?'REPLAY':BK.bas(T,[[1.2,'0:29'],[2.4,'0:28'],[4,'0:27'],[5.75,'0:26'],[AT,'0:23'],[INT,'0:20']],'0:30'),a:'SEA',b:'NE',sa:24,sb:28,ra:'#3d8a14',rb:'#0b2a55',ek:'Q4',alt:BK.bas(T,[[LY1,'BEAST MODE?'],[5.7,'2ND & GOAL'],[7.3,'A PASS?!'],[INT,'INTERCEPTED!'],[R0,'UNDRAFTED ROOKIE'],[FIN,'SUPER BOWL XLIX']],'1 YARD TO WIN'),cev:1})};
const sahne=(T,cap)=>FB.oynat(T,cap,O);
