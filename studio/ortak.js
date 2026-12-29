const E=t=>1-(1-Math.min(1,Math.max(0,t)))**3,B=t=>{t=Math.min(1,Math.max(0,t));return t<=0?0:1+2.2*(t-1)**3+1.2*(t-1)**2},N=n=>Math.round(n).toLocaleString('en-US');
const at=(x,y,h,s='')=>`<div style="position:absolute;left:${x}px;top:${y}px;${s}">${h}</div>`;let W;function init(w){W=w}
function parca(txt,t,d,k=4){const ws=txt.split(' '),n=Math.ceil(ws.length/k),L=ws.join('').length;let acc=0,r='';for(let i=0;i<n;i++){const p=ws.slice(Math.round(i*ws.length/n),Math.round((i+1)*ws.length/n));if(t>=acc)r=p.join(' ');acc+=p.join('').length/L*(d-.2)}return r}
function draw(T){let i=W.t.findIndex(x=>T<x[1]);if(i<0)i=W.t.length-1;const[a,b]=W.t[i];document.getElementById('root').innerHTML=sahne(i,T-a,b-a,T,parca(W.cap[i],T-a,b-a),T/W.total)}
