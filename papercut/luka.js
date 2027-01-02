// Lakers 121, Timberwolves 118. 16 Aralık 2026, Target Center. ESPN 1Ç Doncic üçlükleri: 5:34 (26 ft), 5:01 (24), 4:33 (25), 4:09 (25), 0:04.7 (27 ft). AP: 31 sayılık ilk çeyrek Lakers tarihinin rekoru (Bryant 30), 4 hücum üst üste üçlük, sonuncusu McDaniels üstünden; 42 sayı.
// Diğer yerleşimler ve formalar temsili.
const TOPLAM=19.9,Q1=2.6,Q2=3.3,Q3=4.0,FIN=12.25;
// [sahne başı, atış, sayı, x, y, önceki sayı, saat, LAL, MIN]
const AT=[[5.3,5.95,6.5,7,32.4,12,'5:34',28,15],[6.95,7.15,7.55,12.5,31.9,15,'5:01',31,17],[7.72,7.85,8.2,11.5,31.4,18,'4:33',34,19],[8.38,8.5,8.88,15,31.4,21,'4:09',37,19],[9.42,10.85,11.5,5.5,32.4,28,'0:04.7',49,30]];
const LA={forma:'#fdb927',no:'#552583',noKenar:'#f7f5ee',pant:'#fdb927',seritPant:'#552583',ayak:'#552583',kolsuz:1,etk:'#552583',etkYazi:'#fdb927',etkAlt:'#fdb927'};
const MN={forma:'#12315a',no:'#f7f5ee',noKenar:'#79bc43',pant:'#12315a',seritPant:'#79bc43',ayak:'#79bc43',kolsuz:1,etk:'#12315a',etkYazi:'#fff',etkAlt:'#79bc43'};
taraftar([['#12315a','#79bc43'],['#236192','#fff'],['#79bc43','#12315a'],['#12315a','#fff'],['#9ea2a2','#12315a'],['#fdb927','#552583'],['#236192','#79bc43'],['#f7f5ee','#12315a']]);
const c1='#7a4a30',c2='#94603f',c3='#efc49c',c4='#c98d5e',K={'LUKA DONCIC':[LA,77,c3,{sac:'#5a3a22',sakal:'#6a4526'}],REAVES:[LA,15,c3,{sac:'#8a5a2c'}],KESSLER:[LA,14,c3,{sac:'#3a2618'}],LARAVIA:[LA,12,c3,{sac:'#4a3020'}],MCDANIELS:[MN,3,c1],GOBERT:[MN,27,c2],DOSUNMU:[MN,13,c1],'LAMELO BALL':[MN,1,c4],KUMINGA:[MN,24,c1]};
const A=-Math.PI/2,w=BK.oy(K,LA),n=BK.oy(K,MN),{PO}=BK,L='LUKA DONCIC',ar=[w('REAVES',[22.6,35]),n('DOSUNMU',[20.8,36.8]),w('KESSLER',[17,41.4]),n('GOBERT',[15,40.8])];
const D0=w(L,[[0,12,23],[1.8,13,23.8],[3.4,11.6,23.4],[5.4,12.4,23.8]]);
const B0={s:0,P:[D0,n('MCDANIELS',[[0,12.6,27],[1.8,13.2,27.6],[3.4,12.2,27.2],[5.4,12.8,27.6]],[[0,99,'savun']]),...ar,w('LARAVIA',[3,36]),n('KUMINGA',[4.8,37.6])],top:T=>BK.sek(D0,T),K:[[0,15.4,10.8,4.4,12.8,26,2.9,46],[2.4,12.9,12.4,3.9,12.3,26,2.9,43],[5.4,12.7,13.2,3.8,12.3,26,2.9,42]]};
const S=[B0,...AT.map(([s,a,u,x,y],i)=>{const uz=a-s>.4,yp=uz?[[s-.1,x+2.4,y-1.6],[a-.75,x+1.4,y+.6],[a-.4,x+.9,y+1],[a-.08,x,y],[99,x,y]]:[[0,x,y]],D=w(L,yp,[[a-.4,a-.05,'gerdir',{bak:PO,gec:.1}],[a-.1,u-.02,'sut',{bak:PO,gec:.06,zip:.7}],[u+.08,99,'sevin',{hop:7,bak:A}]]);
 const sol=x<12,df=n(i==3?'MCDANIELS':i==4?'MCDANIELS':i%2?'DOSUNMU':'KUMINGA',uz?[[s-.1,x+2.6,y+2],[a-.5,x+2.2,y+3.4],[a+.1,x+1,y+2.7]]:[[0,x+1,y+2.6]],[[a-.02,a+.4,'kapat',{bak:[x,y],zip:.7}],[u+.1,99,'kafa',{bak:A}]]);
 return{s,P:[D,df,w('REAVES',[sol?22.6:3,35]),n('LAMELO BALL',[sol?20.6:5,36.8],[[u+.1,99,'bel',{bak:A}]]),w('KESSLER',[sol?17:8,41.4],[[u+.1,99,'sevin',{hop:6}]]),n('GOBERT',[sol?15.4:9.8,40.8],[[u+.1,99,'kafa',{bak:A}]])],
  top:T=>T<a-.4?BK.sek(D,T):T<a?{h:L}:BK.sut(T,a,u,[x+.25,y+.3,5.3],2.6),K:[[s-.1,mix(x,12.5,.2),y-15,4.2,mix(x,12.5,.3),y+5,3.5,47],[u,mix(x,12.5,.25),y-14,4,mix(x,12.5,.34),y+6,3.9,47],[u+1,mix(x,12.5,.2),y-13.4,3.8,mix(x,12.5,.24),y+5,3.4,45]]}})];
const TEMA={gok:'#07131f',dis:'#12315a',boya:'#236192',yazi:'MINNESOTA',yaziRenk:'#f7f5ee',d1:'#12315a',d2:'#2c6a2a',dy:'#f7f5ee'},kt=['#fdb927','#552583','#f7f5ee'];
const secim=(t,x,y,k,r,w_=250,f=120)=>{if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.rotate((x-540)/7000);yirtik(-w_/2,-85,w_,170,r,t.length+x%7);g.textAlign='center';g.textBaseline='middle';g.font=f+'px "Archivo Black"';g.fillStyle=r=='#1f2140'?'#fffdf4':'#191b2b';g.fillText(t,0,6);g.restore()};
const puan=T=>{let p=12;for(const a of AT){if(T>=a[0])p=a[5];if(T>=a[2])p=a[5]+3}return p};
const O={S,FIN,K,tema:TEMA,isik:T=>T>11.45,kut:[[AT[3][2]+.06,AT[4][0],kt],[AT[4][2]+.06,FIN,kt]],vur:[],cosku:(r,T)=>/fdb927/.test(r)?(AT.some(a=>T>a[2]&&T<a[2]+1)?1:.5):AT.some(a=>T>a[2]&&T<a[2]+.6)?.08:.45,uzgun:(p,T)=>p.t.forma==MN.forma&&AT.some(a=>T>a[2]&&T<a[2]+.9),sok:T=>AT.some(a=>T>a[1]&&T<a[2]+.1),
 et:[[L,.3,Q1-.1],['MCDANIELS',9.6,10.6]],say:[],gec:[[AT[0][0],'#552583'],[AT[4][0],'#fdb927']],
 ust:T=>{const c=cl((AT[0][0]-.1-T)/.15);secim('21',215,1150,Math.min(pop((T-Q1)/.3),c),'#1f2140');secim('26',540,1150,Math.min(pop((T-Q2)/.3),c),'#1f2140');secim('31',865,1150,Math.min(pop((T-Q3)/.3),c),'#1f2140');
  if(T>AT[0][0]+.1&&T<FIN){const v=puan(T),t0=AT.find(a=>T>=a[2]&&T<a[2]+.3);secim(v+' PTS',540,560,1+(t0?Math.sin((T-t0[2])/.3*Math.PI)*.18:0),v==31?'#ffce1f':'#1f2140',v==31?440:400,96)}},
 tab:(T,fin)=>{let a=AT[0],ok=0;for(const q of AT)if(T>=q[0]){a=q;ok=T>=q[2]+.15}const z=T<AT[0][0];return{saat:fin?'FINAL':z?'12:00':a[6]=='0:04.7'?(T<a[2]?(4.7+(a[2]-T)*1.6).toFixed(1):'4.7'):a[6],a:'LAL',b:'MIN',sa:fin?121:z?0:ok?a[7]:a[7]-3,sb:fin?118:z?0:a[8],ra:'#552583',rb:'#236192',ek:fin?'Q4':'Q1',alt:BK.bas(T,[[AT[0][0],'WATCH...'],[AT[3][2],'4 IN A ROW!'],[AT[4][0],'BEFORE THE HORN...'],[AT[4][2],'31 IN ONE QUARTER!'],[FIN,'LAKERS RECORD']],'LUKA IN 1 QUARTER'),cev:BK.cev(T,AT.map(q=>q[2]+.1))}}};
const sahne=(T,cap)=>BK.oynat(T,cap,O);
