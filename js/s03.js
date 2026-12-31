"use strict";
function sumB(b){switch(b.t){case'reps':return `${b.sets} × ${b.reps}${b.kg?` · +${b.kg} kg`:''}`;case'total':return `${b.total} au total`;case'iv':return b.desc;case'run':return `${b.min} min${b.kg?` · sac ${b.kg} kg`:''}`;case'chrono':return 'chronométré';case'max':return 'maximum';default:return 'à noter'}}
function missed7(){const t=today();let n=0;for(let i=1;i<=7;i++){const d=addD(t,-i),pl=plan(d);if(pl&&pl.key!=='R'&&!doneOn(d))n++}return n}
function surpriseDue(){const qs=logs('quiz').map(l=>l.date).sort(),t=today();if(qs.includes(t))return false;const last=qs[qs.length-1],gap=last?diffD(last,t):99;return gap>=4||(gap>=2&&hash(t)%2===0)}
function adherence(){const t=today();let due=0,done=0;for(let d=S.set.start;d<=t;d=addD(d,1)){const pl=plan(d);if(!pl||pl.key==='R')continue;const s=doneOn(d);if(d<t||s)due++;if(s)done++}return{due,done}}

/* ---------- adaptation ---------- */
function adapt(pl,res,rpe){const A=S.set.adj,out=[];
 for(const id of['push','pull']){const b=pl.B.find(x=>x.t==='reps'&&x.id===id);const g=res[id]||[];if(!b||!g.length)continue;
  const all=g.length>=b.sets&&g.every(x=>x>=b.reps),fail=g.length<b.sets||g.some(x=>x<b.reps-1),o=A[id];
  if(all&&rpe!=='dur'&&!pl.light&&!pl.deload)A[id]=Math.min(1.35,o+.04);else if(fail||rpe==='dur')A[id]=Math.max(.7,o-.06);
  const dl=Math.round((A[id]-o)*100);if(dl)out.push(`${id==='push'?'pompes':'tractions'} ${dl>0?'+':''}${dl} %`)}
 /* totaux du vendredi : si le total n'est pas atteint, on repart un peu au-dessus de ce qui a été fait */
 for(const[id,k]of[['pushT','push'],['pullT','pull']]){const b=pl.B.find(x=>x.t==='total'&&x.id===id),g=res[id]||[];if(!b||!g.length)continue;
  const r=g.reduce((a,x)=>a+x,0)/b.total,o=A[k];if(r<.9)A[k]=Math.max(.6,o*Math.max(.7,r*1.03));else if(r>=1&&rpe!=='dur'&&!pl.light&&!pl.deload)A[k]=Math.min(1.35,o+.04);
  const dl=Math.round((A[k]-o)*100);if(dl)out.push(`${k==='push'?'pompes':'tractions'} ${dl>0?'+':''}${dl} %`)}
 if(pl.B.some(b=>['run','ruck','int'].includes(b.id))){const o=A.run;if(rpe==='dur')A.run=Math.max(.75,o-.05);else if(rpe==='facile'&&!pl.light&&!pl.deload)A.run=Math.min(1.2,o+.03);const dl=Math.round((A.run-o)*100);if(dl)out.push(`course ${dl>0?'+':''}${dl} %`)}
 const txt=out.length?'Ajusté pour la suite : '+out.join(', ')+'.':'';if(txt)S.set.last={d:today(),t:txt};putSet();return txt}
function tips(){const t=today(),W=where(t),o=[];
 if(S.set.last&&diffD(S.set.last.d,t)<=6)o.push(S.set.last.t);
 const low=logs('session').filter(s=>diffD(s.date,t)<=3&&diffD(s.date,t)>=0&&s.energy&&s.energy<=2);
 if(low.length)o.push("Ton énergie était basse ces derniers jours. Le sommeil passe avant tout : les séances peuvent être allégées. Si la fatigue dure, parles-en à un médecin.");
 if(W&&isDeload(W))o.push("Semaine allégée : c'est là que le corps progresse. N'ajoute rien.");
 const big=logs('run').filter(r=>diffD(r.date,t)>=0&&diffD(r.date,t)<=2&&(r.km||0)>=20)[0];if(big)o.push(`${nf(big.km,1)} km ${fmt(big.date)} : grosse charge pour les jambes et les pieds. Prends la version allégée tant que tu te sens lourd.`);
 const m=missed7();if(W&&m>=3)o.push(`${m} séances manquées sur 7 jours. Pas de rattrapage en force : la prochaine séance est allégée par défaut.`);
 for(let i=0;i<=3;i++){const pl=plan(addD(t,i));if(pl&&pl.key==='T'){o.push(i===0?"Jour de test aujourd'hui. Échauffe-toi 10 min avant le premier maximum.":`Tests ${fmt(pl.d)} : garde de l'énergie la veille.`);break}}
 const nl=Object.keys(S.logs).length;if(nl>=8&&(!S.set.bk||diffD(S.set.bk,t)>=14))o.unshift('Pense à sauvegarder tes données : Réglages, puis « Enregistrer un fichier de sauvegarde ».');
 if(W)o.push(PH[W.p].goal);else o.push(diffD(t,S.set.start)>0?'Avant le départ : dors, mange bien et profite de ce temps pour souffler.':'Cycle terminé : refais tes tests, puis relance un cycle avec tes nouveaux maximums.');
 return o.slice(0,4)}
/* ---------- vues ---------- */
let TAB='today',CALM=null,ROs=[];
try{TAB=localStorage.getItem(KEY+'-tab')||'today'}catch(e){}
const GEAR='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/></svg>';
const rowsHtml=pl=>`<ul class="rows">${pl.B.map(b=>`<li><b>${esc(b.name)}</b><span>${esc(sumB(b))}</span></li>`).join('')}</ul>`;
function render(){ROs.forEach(r=>r.disconnect());ROs=[];
 document.querySelectorAll('.tabs button').forEach(b=>{if(b.dataset.tab===TAB)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 const v=$('#view');v.innerHTML=TAB==='cal'?vCal():TAB==='quiz'?vQuiz():TAB==='prog'?vProg():vToday()+runsBlock();
 if(TAB==='today')fillThumbs();
 if(TAB==='prog')drawCharts()}
