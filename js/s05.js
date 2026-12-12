"use strict";
const QM=[['mix','Examen mixte','8 questions : connaissances, calcul, mémoire'],['know','Connaissances','Grades, gendarmerie, institutions, justice'],['psy','Psychotechnique','Suites logiques et calcul mental chronométrés'],['mental','Mémoire et concentration','Retenir des chiffres, couleurs piégées']];
function vQuiz(){const q=logs('quiz').sort((a,b)=>(b.at||0)-(a.at||0));
 let h=`<h1>Quiz</h1><p class="m">Des examens surprise tombent tous les 2 à 4 jours sur l'écran d'accueil. Ici, tu t'entraînes quand tu veux.</p>`;
 for(const[k,t,s]of QM){if(k==='claude'&&!SAMPLE)continue;const l=q.find(x=>x.mode===k);h+=`<button class="qm" data-a="quiz" data-m="${k}"><div><b>${t}</b><span>${s}</span></div><em>${l?Math.round(l.score/l.total*100)+' %':'›'}</em></button>`}
 if(q.length)h+=`<section class="card"><h2>Derniers résultats</h2><ul class="rows">${q.slice(0,6).map(x=>`<li><b>${esc((QM.find(m=>m[0]===x.mode)||['',x.mode])[1])}</b><span>${esc(fmt(x.date))} · ${x.score}/${x.total}</span></li>`).join('')}</ul></section>`;
 return h}
function vProg(){const a=adherence(),M=S.set.max,I=S.set.init,t=today();
 const km7=logs('run').filter(r=>diffD(r.date,t)<7&&diffD(r.date,t)>=0).reduce((s,r)=>s+(r.km||0),0);
 const q=logs('quiz').slice(-10),qa=q.length?Math.round(q.reduce((s,x)=>s+x.score/x.total,0)/q.length*100):null;
 const dlt=(n,o)=>n-o?` <small>${n-o>0?'+':''}${n-o} depuis le début</small>`:'';
 let h=`<h1>Progrès</h1><div class="kpi">
 <div><small>Séances faites</small><div class="num">${a.due?Math.round(a.done/a.due*100):0} %</div><small>${a.done} sur ${a.due}</small></div>
 <div><small>Km sur 7 jours</small><div class="num">${nf(km7)}</div><small>course et marche</small></div>
 <div><small>Pompes max</small><div class="num">${M.push}</div>${dlt(M.push,I.push)||'<small>objectif 50</small>'}</div>
 <div><small>Tractions max</small><div class="num">${M.pull}</div>${dlt(M.pull,I.pull)||'<small>objectif 20</small>'}</div></div>`;
 h+=`<section class="card"><h2>Tests</h2><div class="lgd"><span><i style="background:var(--ink)"></i>Pompes</span><span><i style="background:var(--sig)"></i>Tractions</span></div><div class="fig" id="ch1"><svg></svg></div></section>`;
 const mon=addD(t,-((pd(t).getDay()+6)%7));let wk=[];
 for(let k=7;k>=0;k--){const st=addD(mon,-7*k),e=addD(st,7),d0=pd(st);wk.push({lab:k===0?'Cette sem.':`${d0.getDate()} ${MO[d0.getMonth()]}`,v:logs('run').filter(r=>r.date>=st&&r.date<e).reduce((x,r)=>x+(r.km||0),0)})}
 const mx=Math.max(1,...wk.map(x=>x.v));
 h+=`<section class="card"><h2>Kilomètres par semaine</h2><div class="bars">${wk.map(x=>`<div><b>${esc(x.lab)}</b><span><i style="width:${x.v/mx*100}%"></i></span><em>${nf(x.v,1)} km</em></div>`).join('')}</div></section>`;
 const ep=[...logs('test').filter(x=>x.epg).map(x=>({d:x.date,v:x.epg})),...logs('session').filter(x=>x.res&&x.res.epgs).map(x=>({d:x.date,v:x.res.epgs}))].sort((a,b)=>a.d<b.d?-1:1);
 if(ep.length)h+=`<section class="card"><h2>Simulations épreuve physique</h2><ul class="rows">${ep.slice(-5).reverse().map(x=>`<li><b>${esc(fmt(x.d))}</b><span>${mmss(x.v)}</span></li>`).join('')}</ul><p class="s m">Cible : 4:00 vaut 10/20, 3:10 vaut 20/20.</p></section>`;
 h+=`<section class="card"><h2>Quiz</h2><p class="m s">${qa!=null?`Moyenne sur les 10 derniers : ${qa} %`:'Pas encore de quiz.'}</p><div class="fig" id="ch2" style="min-height:150px"><svg></svg></div></section>`;
 const tl=logs('test').sort((x,y)=>x.date<y.date?1:-1),lg=(tl.find(x=>x.leger)||{}).leger,sq=(tl.find(x=>x.squat1)||{}).squat1;
 h+=`<section class="card"><h2>Objectifs renseignement</h2><ul class="rows"><li><b>Luc Léger</b><span>${lg?'palier '+lg+' / ':''}11 à 12+</span></li><li><b>Tractions strictes</b><span>${M.pull} / 12 à 15+</span></li><li><b>Squats en 1 min</b><span>${sq?sq+' / ':''}50+</span></li><li><b>Psychotechnique</b><span>score homogène</span></li><li><b>Anglais</b><span>tous les jours</span></li></ul><p class="s m">Objectifs que tu t'es fixés pour viser le haut du classement en renseignement. Les barèmes exacts sont à confirmer avec le CIRFA.</p></section>`;
 h+=`<button class="btn g" data-a="settings">Réglages et sauvegarde</button>`;
 return h}
