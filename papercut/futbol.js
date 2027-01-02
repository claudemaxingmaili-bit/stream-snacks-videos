// Futbol sahnelerinin ortak parçaları (diggs.js, kicksix.js, carlson.js örnek). Birim: yarda; gol çizgileri y=10 ve y=110.
Object.assign(PZ,{tekme:{lb:[-14,18,6],rb:[82,8,4],lk:[70,20,40],rk:[-40,20,30],egim:-10},diz:{lb:[88,96,10],rb:[4,96,10],lk:[70,20,6],rk:[70,20,6],egim:34},comel:{lb:[100,135,16],rb:[92,130,16],lk:[50,60,8],rk:[50,60,8],egim:22}});
const FB={HK:{forma:'#f7f5ee',cizgili:1,no:'#17171c',pant:'#1c1c22',corap:'#1c1c22',ayak:'#1c1c22',eldiven:'#f0c49a',sapka:'#1c1c22'},
 ek:P=>(t,no,ten,o)=>P.push({t,no,ten,...o}),
 // o: {P,T,k,m:{gok,sonRenk,sonYazi,sonYaziRenk,d1,d2,dy},yaz,cosku,los,ilk,top,sakla,uzgun,ys,dir}
 dunya(o){const{P,T,k,m}=o,s=o.sars||0;kamera([k[1]+s,k[2],k[3]+s*.5],[k[4]+s,k[5],k[6]],k[7]);g.fillStyle=m.gok;g.fillRect(0,0,W,H);tribun(T,o.cosku,{ys:o.ys??30});futbolSahasi({...m,los:o.los,ilk:o.ilk});duvar(m.d1,m.d2,o.yaz||'PAPERCUT',m.dy);
  const J=[{d:cam([26.67,121,0])[2],f:direk}],R={};P.forEach(p=>{if(o.sakla?.(p))return;const a=an(p,T),d=cam([a.x,a.y,0])[2];if(d<3)return;J.push({d,f:()=>{const r=oyuncu({...a,no:p.no,t:p.t,ten:p.ten,sac:p.sac,uzgun:o.uzgun?.(p)});if(p.ad)R[p.ad]=r}})});
  const q=Math.floor(T*30)/30,b=o.top(q);if(b?.p)J.push({d:cam([b.p[0],b.p[1],0])[2]-(b.on??.3),f:()=>{if(b.iz)for(let i=6;i>0;i--){const c=o.top(q-i*.03),z=c?.iz&&pr(c.p);if(z){g.globalAlpha=.42-i*.06;g.fillStyle='#fff';g.beginPath();g.arc(z[0],z[1],z[2]*.2,0,7);g.fill();g.globalAlpha=1}}futbolTopu(b.p,b.yn||0,q*20,b.b||.8)}});
  J.sort((x,y)=>y.d-x.d).forEach(j=>j.f());if(b?.h&&R[b.h])futbolTopu(R[b.h][b.k||'el'],-.5,1,.68);return R},
 et:(R,P,T)=>(ad,a,b)=>{const p=P.find(p=>p.ad==ad);if(p&&T>a&&T<b&&R[ad])etiket(R[ad].ust,String(p.no),ad,p.t,Math.min((T-a)/.25,(b-T)/.15))},
 yay:(a,b,h)=>u=>[mix(a[0],b[0],u),mix(a[1],b[1],u),mix(a[2],b[2],u)+Math.sin(u*Math.PI)*h]};
// Dizilişler, saha golü ve ortak sahne akışı (henry.js, butler.js, tie.js örnek)
Object.assign(FB,{
 hat(P,tk,rk,ns,ds,y,sn,son,o={}){const ek=FB.ek(P),tn=['#7a4a30','#94603f','#efc49c','#c98d5e'],A=-Math.PI/2,sv=(iyi,i)=>iyi?['sevin',{hop:6+i%3}]:[i%2?'kafa':'bel',{}];
  ns.forEach((n,i)=>{const x=26.67+(i-2)*2.2;ek(tk,n,tn[i*3%4],{yon:-A,dur:'cizgi',yol:[[0,x,y-.9],[sn,x,y-.9],[sn+.8,x+(i-2)*.4,y-(o.it?-.4:2.1)],[son,x+(i-2)*.7,y-(o.it?-.9:3)]],poz:[[sn+.05,son,'blok',{bak:-A}],...(o.bit===0?[]:[[son+.1,99,...sv(o.bit>0,i)]])]})});
  ds.forEach((n,i)=>{const x=26.67+(i-(ds.length-1)/2)*2.7;ek(rk,n,tn[(i*3+1)%4],{yon:A,dur:'cizgi',yol:[[0,x,y+1.1],[sn,x,y+1.1],[sn+.8,x+(i-(ds.length-1)/2)*.5,y-(o.it?-1.6:.4)],[son,x+(i-(ds.length-1)/2)*.8,y-(o.it?-1.9:1.3)]],poz:[[sn+.05,son,'blok',{bak:A}],...(o.bit===0?[]:[[son+.1,99,...sv(o.bit<0,i)]])]})})},
 // vuruş takımı: y topun konduğu yer, V vuruş anı, son sonuç anı, iyi: girdi mi
 vurus(P,tk,rk,kad,kno,hno,y,V,son,ns,ds,iyi){const ek=FB.ek(P),U=Math.PI/2,A=-U,tn=['#7a4a30','#94603f','#efc49c','#c98d5e'],z=(i,b)=>b?['sevin',{hop:6+i%3,bak:A}]:[i%2?'kafa':'bel',{bak:A}];
  ek(tk,kno,tn[2],{ad:kad,yon:U,dur:'dur',yol:[[0,23.8,y-4],[V-.42,23.8,y-4],[V-.06,26,y-.8],[V+.32,26.7,y+.6],[son+.1,26.8,y+.8],[son+.7,25.6,y-3]],poz:[[V-.1,V+.5,'tekme',{bak:U,gec:.08}],[son+.05,99,...z(1,iyi)]]});ek(tk,hno,tn[2],{yon:0,dur:'diz',yol:[[0,25.2,y+.1]],poz:[[son+.1,99,...z(2,iyi)]]});
  ns.forEach((n,i)=>{const x=20.6+i*2.02;ek(tk,n,tn[(i*3+1)%4],{yon:U,dur:'cizgi',yol:[[0,x,y+7.1]],poz:[[V-.35,V+.6,'blok',{bak:U}],[son+.1,99,...z(i,iyi)]]});ek(rk,ds[i],tn[i%2],{yon:A,dur:'cizgi',yol:[[0,x+.3,y+9],[V-.3,x+.3,y+9],[V,x+.3,y+8.6]],poz:[[V-.25,V+.9,i%2?'uzan':'blok',{bak:A,zip:i%2?.8:0}],[son+.1,99,...z(i,!iyi)]]})})},
 vurTop:(T,V,y)=>T<V-.4?{p:[26.67,y+7.6,.35],b:.7}:T<V-.18?{p:[26.5,mix(y+7.6,y+.4,(T-V+.4)/.22),1],b:.75}:T<V?{p:[26.2,y+.4,.55],yn:Math.PI/2}:null,
 uc:(T,a,b,f,e)=>({p:f(cl((T-a)/(b-a))),iz:1,yn:.3,...e}),
 snap:(T,s,y,x1,y1)=>T<s?{p:[26.67,y-.5,.35],b:.7}:{p:[mix(26.67,x1,cl((T-s)*4)),mix(y-.5,y1,cl((T-s)*4)),mix(.5,2,cl((T-s)*4))],b:.7},
 // o: {S:[{s,P,top,K,los(T),ilk}],FIN,m,yaz,cosku,uzgun,kut,et,tab,say:[[a,b,yarda,birim]],gec,sok,vur,zaman(T),ys,ust}
 oynat(T,cap,o){let i=0;while(o.S[i+1]&&T>=o.S[i+1].s)i++;const B=o.S[i],Z=B.z?B.z(T):T,fin=T>o.FIN,ku=!fin&&o.kut.find(([a,b])=>T>a&&T<b),v=(o.vur||[]).find(t=>T>t&&T<t+.4);
  const R=FB.dunya({P:B.P,T:Z,k:kamYol(B.K,T),m:B.m||o.m,ys:o.ys??-8,yaz:o.yaz,cosku:r=>o.cosku(r,T),los:B.los?.(Z),ilk:B.ilk?.(Z),top:B.top,sakla:B.sakla,uzgun:p=>o.uzgun(p,T),sars:v?(1-(T-v)/.4)*.25*Math.sin(T*60):0}),et=FB.et(R,B.P,T);if(!fin)o.et.forEach(e=>et(...e));
  if(ku)konfeti(T-ku[0],ku[2],1);BK.karart(T,o.FIN);if(!fin)tabelaSnip(T,{sok:o.sok(T),gul:!!ku});tabela(o.tab(T,fin));if(!fin&&!ku)eller();
  for(const[a,b,f,u,tut]of o.say)if(T>a+.1&&T<b+(tut??.4))sayac(Math.round(f*cl((T-a)/(b-a))),540,520,Math.min(pop((T-a-.1)/.25),cl((b+(tut??.4)-T)/.15)),u);o.ust?.(T);
  if(!fin)altyazi(cap);else bitis(T-o.FIN,cap);for(const[t,r]of o.gec)gecis((T-t+.2)/.42,r);gecis((T-o.FIN+.1)/.5,'#ffce1f')}});
