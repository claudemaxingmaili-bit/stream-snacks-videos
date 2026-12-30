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
