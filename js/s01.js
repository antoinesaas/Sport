"use strict";
/* ---------- utilitaires ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const ds=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const pd=s=>{const[y,m,d]=String(s).split('-').map(Number);return new Date(y,m-1,d)};
const addD=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return ds(d)};
const diffD=(a,b)=>Math.round((pd(b)-pd(a))/864e5);
const today=()=>ds(new Date());
const MO=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];
const MOL=['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'];
const JR=['dim.','lun.','mar.','mer.','jeu.','ven.','sam.'];
const fmt=s=>{const d=pd(s);return `${JR[d.getDay()]} ${d.getDate()} ${MO[d.getMonth()]}`};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const mmss=s=>{s=Math.max(0,Math.round(s));return `${Math.floor(s/60)}:${pad(s%60)}`};
const nf=(n,d=1)=>Number(n).toLocaleString('fr-FR',{maximumFractionDigits:d});
const pn=v=>{const x=parseFloat(String(v??'').replace(',','.'));return isFinite(x)?x:null};
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
const clone=o=>JSON.parse(JSON.stringify(o));
const uid=p=>p+'-'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const pj=t=>{const m=String(t||'').match(/[\[{][\s\S]*[\]}]/);return m?JSON.parse(m[0]):null};
let TT=null;function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(TT);TT=setTimeout(()=>e.classList.remove('on'),3200)}
const RPE={facile:'facile',ok:'correct',dur:'dur'};
const KIND={run:'Course',ruck:'Marche lestée',walk:'Marche'};

/* ---------- données ---------- */
const DEF={start:'2026-12-14',max:{push:30,pull:8},init:{push:30,pull:8},adj:{push:1,pull:1,run:1},last:null};
const fixSet=v=>({...clone(DEF),...(v||{}),max:{...DEF.max,...(v&&v.max)},init:{...DEF.init,...(v&&v.init)},adj:{...DEF.adj,...(v&&v.adj)}});
const KEY='coach-prepa-v1';
let S={set:clone(DEF),logs:{}};
try{const j=JSON.parse(localStorage.getItem(KEY)||'null');if(j&&j.set){S.set=fixSet(j.set);S.logs=j.logs||{}}}catch(e){}
if(S.set.start==='2026-11-30'&&!S.set.mig2){S.set.start='2026-12-14';S.set.mig2=1;try{localStorage.setItem('coach-prepa-v1',JSON.stringify(S))}catch(e){}}
const saveL=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const DB=null,BASE=null,SAMPLE=null,IMG=false,COACH='';
function put(l){S.logs[l.id]=l;saveL();if(DB)DB.doc(BASE+'/'+l.id).set(l).catch(()=>toast('Sauvegarde en ligne impossible, gardée sur ce téléphone.'))}
function del(id){delete S.logs[id];saveL();if(DB)DB.doc(BASE+'/'+id).delete().catch(()=>{})}
function putSet(){saveL();if(DB)DB.doc(BASE+'/settings').set({kind:'settings',value:S.set}).catch(()=>{})}
const logs=t=>Object.values(S.logs).filter(l=>l.type===t);
const sessOn=d=>S.logs['s-'+d]||null;
const runsOn=d=>logs('run').filter(l=>l.date===d);
const freeOn=d=>logs('free').filter(l=>l.date===d);
/* une autre activité compte comme la journée faite, si elle est consistante */
const altOk=r=>r.kind==='walk'?(r.km||0)>=5||(r.min||0)>=45:r.kind==='ruck'?(r.km||0)>=3||(r.min||0)>=30:(r.km||0)>=2||(r.min||0)>=15;
const altOn=d=>[...runsOn(d).filter(altOk),...freeOn(d)];
const doneOn=d=>sessOn(d)||altOn(d).length>0;
const altTxt=d=>altOn(d).map(l=>l.type==='free'?(l.act||String(l.text||'Séance libre').slice(0,40))+(l.min?` ${Math.round(l.min)} min`:''):`${KIND[l.kind]||'Course'}${l.km!=null?' '+nf(l.km,2)+' km':''}${l.min?(l.km!=null?', ':' ')+Math.round(l.min)+' min':''}`).join(' + ');

/* ---------- programme ---------- */
const PH=[{name:'Mise en route',w:1,goal:"Prendre le rythme de 5 séances par semaine, avec de la marge."},{name:'Fondation',w:10,goal:'Construire le moteur : course facile et beaucoup de volume en pompes et tractions.'},{name:'Développement',w:12,goal:'Allonger les séries, durcir le fractionné, commencer le porté lourd.'},{name:'Spécifique concours',w:16,goal:"Être prêt pour l'épreuve physique : explosivité, tractions lestées, simulations chronométrées."}];
const MAP=['A','B','R','C','D','E','R'];
function where(d){const k=diffD(S.set.start,d);if(k<0)return null;let wk=Math.floor(k/7);const abs=wk;for(let p=0;p<PH.length;p++){if(wk<PH[p].w)return{p,w:wk+1,dow:k%7,abs};wk-=PH[p].w}return null}
