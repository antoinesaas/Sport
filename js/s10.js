"use strict";
const kq=([cat,q,o,e])=>{const s=shuf(o);return{cat,q,o:s,a:s.indexOf(o[0]),e,t:30}};
function mcq(cat,q,ans,dist,e,x={}){const A=String(ans),opts=[A];for(const d of dist){const s=String(d);if(!opts.includes(s)&&opts.length<4)opts.push(s)}
 let k=1;while(opts.length<4&&k<30&&isFinite(Number(ans))){const s=String(Number(ans)+(k%2?1:-1)*Math.ceil(k/2)*ri(1,3));if(!opts.includes(s))opts.push(s);k++}
 const o=shuf(opts);return{cat,q,o,a:o.indexOf(A),e,t:x.t||25,...x}}
const fr=n=>String(n).replace('.',',');
const PSY=[
 ()=>{const a=ri(2,30),d=ri(3,12),s=[0,1,2,3].map(i=>a+i*d),n=a+4*d;return mcq('Suites',`Complète : ${s.join(' · ')} · ?`,n,[n+d,n-1,n+2],`On ajoute ${d} à chaque fois.`)},
 ()=>{const a=ri(2,6),r=ri(2,3),s=[0,1,2,3].map(i=>a*r**i),n=a*r**4;return mcq('Suites',`Complète : ${s.join(' · ')} · ?`,n,[n+s[3],n-r,s[3]+(s[3]-s[2])],`On multiplie par ${r}.`)},
 ()=>{const a=ri(10,40),x=ri(4,9),y=ri(1,3),s=[a,a+x,a+x-y,a+2*x-y,a+2*x-2*y],n=a+3*x-2*y;return mcq('Suites',`Complète : ${s.join(' · ')} · ?`,n,[n-y,n+y,n+x],`On alterne +${x} et −${y}.`)},
 ()=>{const k=ri(2,7),s=[k,k+1,k+2,k+3].map(v=>v*v),n=(k+4)**2;return mcq('Suites',`Complète : ${s.join(' · ')} · ?`,n,[n-1,n+k+4,n+2],`Ce sont les carrés de ${k} à ${k+4}.`)},
 ()=>{const s=[ri(1,5),ri(1,5)];for(let i=0;i<4;i++)s.push(s[s.length-1]+s[s.length-2]);const n=s[5];return mcq('Suites',`Complète : ${s.slice(0,5).join(' · ')} · ?`,n,[n+1,n-2,s[4]*2],'Chaque nombre est la somme des deux précédents.')},
 ()=>{const L='ABCDEFGHIJKLMNOPQRSTUVWXYZ',st=ri(2,3),i0=ri(0,6),s=[0,1,2,3].map(i=>L[i0+i*st]);return mcq('Logique',`Complète : ${s.join(' · ')} · ?`,L[i0+4*st],[L[i0+4*st+1],L[i0+4*st-1],L[i0+5*st]],`On avance de ${st} lettres.`)},
 ()=>{const a=ri(12,49),b=ri(3,9);return mcq('Calcul',`${a} × ${b} = ?`,a*b,[a*b+b,a*b-10,a*b+10],'',{t:20})},
 ()=>{const p=[5,10,15,20,25,30,40][ri(0,6)],v=ri(2,24)*20,n=p*v/100;return mcq('Calcul',`${p} % de ${v} = ?`,fr(n),[fr(n+v/20),fr(n*2),fr(n-p/5)],`${p} % = ${p}/100.`,{t:20})},
 ()=>{const b=ri(3,9),n=ri(12,40);return mcq('Calcul',`${b*n} ÷ ${b} = ?`,n,[n+1,n-1,n+b],'',{t:20})},
 ()=>{const v=ri(8,16),t=[15,20,30,45][ri(0,3)],d=Math.round(v*t/60*10)/10;return mcq('Calcul',`À ${v} km/h, quelle distance parcours-tu en ${t} min ?`,fr(d)+' km',[fr(Math.round((d+1)*10)/10)+' km',fr(Math.round(v*t/100*10)/10)+' km',fr(Math.round((d+.5)*10)/10)+' km'],`${v} × ${t} ÷ 60 = ${fr(d)} km.`,{t:30})}];
const psyQ=()=>PSY[ri(0,PSY.length-1)]();
function memQ(){const n=ri(5,7),dg=Array.from({length:n},()=>ri(0,9)).join(''),v=new Set();
 while(v.size<3){const s=dg.split('');if(ri(0,1)){const i=ri(0,n-2);[s[i],s[i+1]]=[s[i+1],s[i]]}else{const i=ri(0,n-1);s[i]=String((+s[i]+ri(1,8))%10)}const j=s.join('');if(j!==dg)v.add(j)}
 return mcq('Mémoire','Quelle suite était affichée ?',dg,[...v],'',{flash:dg,ms:2600+n*300,t:15})}
const COL=[['Rouge','#d8342a'],['Bleu','#2457d6'],['Vert','#2c8a3e'],['Jaune','#d6a300']];
function stroopQ(){const w=ri(0,3);let c=ri(0,3);if(c===w)c=(c+1)%4;const o=shuf(COL.map(x=>x[0]));return{cat:'Concentration',q:"De quelle couleur est l'encre ?",word:COL[w][0].toUpperCase(),ink:COL[c][1],o,a:o.indexOf(COL[c][0]),e:'Il faut lire la couleur, pas le mot.',t:5}}
let Q=null,QT=null;
function openQuiz(m){closeSheet();let l;
 if(m==='know')l=shuf(K).slice(0,10).map(kq);
 else if(m==='psy')l=Array.from({length:10},psyQ);
 else if(m==='mental')l=shuf([...Array.from({length:5},memQ),...Array.from({length:5},stroopQ)]);
 else l=shuf([...shuf(K).slice(0,3).map(kq),psyQ(),psyQ(),psyQ(),memQ(),stroopQ()]);
 startQuiz(m,l)}
function startQuiz(m,l){Q={m,l,i:0,ok:0,cats:{}};$('#qz').classList.add('open');document.body.style.overflow='hidden';qShow();clearInterval(QT);QT=setInterval(qTick,100)}
function qShow(){const q=Q.l[Q.i];Q.ans=null;Q.flash=!!q.flash;Q.fe=Date.now()+(q.ms||0);Q.end=Date.now()+q.t*1000;qRender()}
