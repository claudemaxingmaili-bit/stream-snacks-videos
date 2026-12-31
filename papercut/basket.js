// Basketbol sahnelerinin ortak parçaları (randle.js ve ray.js örnek). Birim: 2 fit; pota [12.5,44.4,5].
const BK={PO:[12.5,44.4],
 hav:(a,b,h)=>u=>[mix(a[0],b[0],u),mix(a[1],b[1],u),mix(a[2],b[2],u)+Math.sin(u*Math.PI)*h],
 uc:(T,a,b,f)=>f(cl((T-a)/(b-a))),
 oy:(K,hucum)=>(ad,yol,poz=[],o={})=>{const[t,no,ten,ek]=K[ad];if(typeof yol[0]=='number')yol=[[0,...yol]];return{ad,no,ten,t:{...t,corap:ten},...ek,dur:t==hucum?'dur':'savun',yon:t==hucum?Math.PI/2:-Math.PI/2,yol,poz,...o}},
 // o: {B,T,k,tema,cosku,sakla,uzgun,golge,sars}
 dunya(o){const{B,T,k,tema:m}=o,s0=o.sars||0;kamera([k[1]+s0,k[2],k[3]+s0],[k[4]+s0,k[5],k[6]],k[7]);g.fillStyle=m.gok;g.fillRect(0,0,W,H);tribun(T,o.cosku,{Y0:53.5,X0:-5.5,X1:30.5,ys:-8,xs:-42});basketSahasi(m);basketDuvari(m.d1,m.d2,'PAPERCUT',m.dy);
  const J=[],R={},h=cam([12.5,44.4,0])[2],u=B.dus?T-B.dus:-1,sal=u>0&&u<.6?Math.sin(u*14)*(1-u/.6):0;J.push({d:h+.9,f:()=>pota(0,o.isik)},{d:h+.04,f:()=>cember(0,sal)},{d:h-.5,f:()=>cember(1,sal)});
  B.P.forEach(p=>{if(o.sakla?.(p))return;const a=an(p,T),d=cam([a.x,a.y,0])[2];if(d>1.6)J.push({d,f:()=>{const gl=o.golge?.(p),c='#0d0d18',r=oyuncu({...a,no:gl?null:p.no,t:gl?{forma:c,pant:c,corap:c,ayak:c,kolsuz:1}:p.t,ten:gl?c:p.ten,sac:gl?c:p.sac,sakal:gl?0:p.sakal,uzgun:o.uzgun?.(p)});if(r)R[p.ad]=r}})});
  const tq=Math.floor(T*30)/30,b=B.top(tq);if(b.p)J.push({d:cam([b.p[0],b.p[1],0])[2],f:()=>{if(b.iz)for(let i=6;i>0;i--){const c=B.top(tq-i*.03),q=c.iz&&pr(c.p);if(q){g.globalAlpha=.45-i*.06;g.fillStyle='#ffd23f';g.beginPath();g.arc(q[0],q[1],q[2]*.2,0,7);g.fill();g.globalAlpha=1}}basketTopu(b.p,b.d||0)}});
  J.sort((a,b)=>b.d-a.d).forEach(j=>j.f());if(b.h&&R[b.h]){const q=[...R[b.h][b.k||'el']];q[2]+=.12;basketTopu(q,.4)}return R},
 et:(R,K,T)=>(ad,a,b)=>{if(T>a&&T<b&&R[ad]){const[t,no]=K[ad];etiket(R[ad].ust,String(no),ad,t,Math.min((T-a)/.25,(b-T)/.15))}},
 cev:(T,l)=>l.reduce((s,t0)=>{const u=(T-t0)/.36;return s*(u>0&&u<1?Math.abs(Math.cos(u*Math.PI)):1)},1),
 bas:(T,l,y)=>{let r=y;for(const[t,v]of l)if(T>=t)r=v;return r},// [[an,değer]] basamakları
 karart(T,F){if(T>F){g.fillStyle='#0b0f24'+Math.round(cl((T-F)/.4)*160).toString(16).padStart(2,'0');g.fillRect(0,0,W,H)}},
 araf:(a,b,k)=>k.map((v,i)=>v)};
// Top yardımcıları ve ortak sahne akışı (smart.js, lowe.js, dame.js örnek)
Object.assign(BK,{sek:(p,T)=>{const q=an(p,T),c=Math.cos(q.yon),s=Math.sin(q.yon);return{p:[q.x+.75*s+.3*c,q.y-.75*c+.3*s,.35+Math.abs(Math.sin(T*7.5))*1.9],d:T*6}},
 pas:(T,a,b,p,q,h=.5)=>({p:BK.uc(T,a,b,BK.hav(p,q,h)),d:T*9}),
 sut:(T,a,i,p,h=2.6)=>T<i?{p:BK.uc(T,a,i,BK.hav(p,[12.5,44.4,5.1],h)),d:-T*8,iz:1}:{p:BK.uc(T,i,i+.4,BK.hav([12.5,44.4,5],[12.5,44.1,.35],0)),d:T*4},
 // o: {S:[{s,P,top,K,dus}],FIN,K,tema,cosku(r,T),uzgun(p,T),kut:[[a,b,renkler]],et:[[ad,a,b]],tab(T,fin),say:[[a,b,fit]],gec:[[t,renk]],sok(T),vur:[t],isik(T),ust(T)}
 oynat(T,cap,o){let i=0;while(o.S[i+1]&&T>=o.S[i+1].s)i++;const B=o.S[i],fin=T>o.FIN,ku=!fin&&o.kut.find(([a,b])=>T>a&&T<b),v=(o.vur||[]).find(t=>T>t&&T<t+.4);
  const R=BK.dunya({B,T,k:kamYol(B.K,T),tema:o.tema,isik:o.isik?.(T),cosku:r=>o.cosku(r,T),uzgun:p=>o.uzgun(p,T),sars:v?(1-(T-v)/.4)*.13*Math.sin(T*60):0}),et=BK.et(R,o.K,T);if(!fin)o.et.forEach(e=>et(...e));
  if(ku)konfeti(T-ku[0],ku[2],1);BK.karart(T,o.FIN);if(!fin)tabelaSnip(T,{sok:o.sok(T),gul:!!ku});tabela(o.tab(T,fin));if(!fin&&!ku)eller();
  for(const[a,b,f]of o.say)if(T>a+.1&&T<b+.4)sayac(Math.round(f*cl((T-a)/(b-a))),540,520,Math.min(pop((T-a-.1)/.25),cl((b+.4-T)/.15)),'FT');o.ust?.(T);
  if(!fin)altyazi(cap);else bitis(T-o.FIN,cap);for(const[t,r]of o.gec)gecis((T-t+.2)/.42,r);gecis((T-o.FIN+.1)/.5,'#ffce1f')}});
