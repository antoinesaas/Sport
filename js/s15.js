"use strict";
/* ---------- quiz : modes, erreurs à revoir, fiches méthode, examen blanc hebdomadaire ---------- */
const EKEY='coach-prepa-err';
const errList=()=>{try{return JSON.parse(localStorage.getItem(EKEY)||'[]')}catch(e){return[]}};
const errSave=l=>{try{localStorage.setItem(EKEY,JSON.stringify(l.slice(-80)))}catch(e){}};
const errKey=q=>q.q+'|'+(q.word||'')+'|'+q.o.slice().sort().join('/');
function errAdd(q){if(q.flash||q.word||q.of||q.fig)return;const l=errList(),k=errKey(q);if(!l.some(x=>errKey(x)===k)){l.push({cat:q.cat,q:q.q,o:q.o,a:q.a,e:q.e||'',t:q.t||30});errSave(l)}}
function errDel(q){const k=errKey(q);errSave(errList().filter(x=>errKey(x)!==k))}
const reshuf=q=>{const good=q.o[q.a],o=shuf(q.o);return{...q,o,a:o.indexOf(good)}};
openQuiz=function(m){closeSheet();let l;
 if(m==='exam')return startExam();
 if(m==='err'){l=shuf(errList()).slice(0,15).map(reshuf);if(!l.length){toast('Aucune erreur à revoir pour l\'instant.');return}}
 else if(m==='calc')l=uniq(calcQ,10);else if(m==='psy'||m==='logic')l=uniq(logQ,10);else if(m==='intrus')l=uniq(intrusQ,10);
 else if(m==='eng')l=uniq(engQ,15);else if(m==='know')l=uniq(knowQ,10);
 else if(m==='mental')l=shuf([...Array.from({length:5},memQ),...Array.from({length:5},stroopQ)]);
 else l=shuf([...uniq(calcQ,2),...uniq(logQ,2),...uniq(intrusQ,2),...uniq(engQ,2),knowQ(),stroopQ()]);
 startQuiz(m,l)};
const _qAnsBase=qAns;
qAns=function(i){const q=Q.l[Q.i];_qAnsBase(i);if(i!==q.a)errAdd(q);else if(Q.m==='err')errDel(q)};
const _qRenderBase=qRender;
qRender=function(){_qRenderBase();if(!Q||Q.done||Q.ans==null)return;const q=Q.l[Q.i],f=FMAP[q.cat];
 if(f)$('#qb').insertAdjacentHTML('beforeend',`<button class="lk" data-a="fiche" data-c="${esc(f)}" style="margin:8px 0 0">Revoir la méthode : ${esc(FICHES[f].t)}</button>`)};
function sheetFiche(k){const f=FICHES[k];if(!f)return;openSheet(`<p class="m s">Fiche méthode</p><h2>${esc(f.t)}</h2><ul class="tips">${f.p.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`)}
ACT.fiche=a=>sheetFiche(a.dataset.c);
const QM2=[['calc','Calcul et problèmes','Calcul mental, vitesses, pourcentages'],['logic','Logique numérique et spatiale','Suites, grilles, rotations, miroirs'],['intrus','Intrus verbaux','Trouve le mot hors contexte'],['eng','Anglais','Grammaire, vocabulaire, faux amis'],['know','Armée de Terre et culture générale','Grades, renseignement, institutions, alphabet OTAN'],['mental','Mémoire et concentration','Chiffres à retenir, couleurs piégées']];
const examDue=()=>{const t=today(),dw=pd(t).getDay(),last=logs('quiz').filter(x=>x.mode==='exam').map(x=>x.date).sort().pop();return(dw===6||dw===0)&&(!last||diffD(last,t)>=6)};
vQuiz=function(){const q=logs('quiz').sort((a,b)=>(b.at||0)-(a.at||0)),ne=errList().length;
 const lastEx=q.find(x=>x.mode==='exam');
 let h=`<h1>Quiz</h1><p class="m">Tout est orienté vers les tests de l'armée de Terre. Après chaque réponse, la méthode est à un clic. Tes erreurs reviennent jusqu'à ce que tu les maîtrises.</p>`;
 h+=`<button class="qm" data-a="quiz" data-m="exam" style="background:var(--ink);color:var(--bg)"><div><b>Examen blanc de la semaine</b><span style="color:inherit;opacity:.75">85 questions, 4 épreuves chronométrées, 33 min · le samedi</span></div><em>${lastEx?Math.round(lastEx.score/lastEx.total*100)+' %':'›'}</em></button>`;
 if(ne)h+=`<button class="qm" data-a="quiz" data-m="err"><div><b>Revoir mes erreurs</b><span>${ne} question${ne>1?'s':''} ratée${ne>1?'s':''} à retravailler</span></div><em>${ne}</em></button>`;
 for(const[k,t,s]of QM2){const l=q.find(x=>x.mode===k||(k==='logic'&&x.mode==='psy'));h+=`<button class="qm" data-a="quiz" data-m="${k}"><div><b>${t}</b><span>${s}</span></div><em>${l?Math.round(l.score/l.total*100)+' %':'›'}</em></button>`}
 h+=`<section class="card"><h2>Apprendre</h2><p class="m s">Les méthodes pour progresser, pas seulement pour te tester.</p><div class="rl">${Object.entries(FICHES).map(([k,f])=>`<button class="qm" style="margin:0" data-a="fiche" data-c="${esc(k)}"><div><b>${esc(f.t)}</b></div><em>›</em></button>`).join('')}</div></section>`;
 const ex=q.filter(x=>x.mode==='exam').slice(0,4);
 if(ex.length)h+=`<section class="card"><h2>Examens blancs</h2><ul class="rows">${ex.map(x=>`<li><b>${esc(fmt(x.date))}</b><span>${x.score}/${x.total} · ${Object.entries(x.cats||{}).map(([k,v])=>`${esc(k.split(' ')[0])} ${Math.round(v[0]/v[1]*100)}%`).join(' · ')}</span></li>`).join('')}</ul></section>`;
 return h};
/* examen blanc */
const EXS=[['Calcul mental et problèmes',15,480,calcQ,'Calcul'],['Logique numérique et spatiale',15,600,logQ,'Logique'],['Intrus verbaux',15,300,intrusQ,'Intrus'],['Anglais',40,600,engQ,'Anglais']];
let EX=null,EXT=null;
function startExam(){EX={s:0,ph:'intro',res:[],wrong:[]};$('#qz').classList.add('open');document.body.style.overflow='hidden';clearInterval(EXT);EXT=setInterval(exTick,250);exRender()}
function exRender(){const box=$('#qb'),act=$('#qa');
 if(EX.ph==='intro'){const[n,c,sec]=EXS[EX.s];$('#qp').textContent=`Épreuve ${EX.s+1} sur ${EXS.length}`;
  box.innerHTML=`<h2>${esc(n)}</h2><div class="giant sm">${mmss(sec)}</div><p class="m">${c} questions, sans pause. Une question sans réponse compte comme fausse. Tu peux passer une question et ne pas y revenir.</p>`;act.innerHTML=`<button class="btn sig" data-a="exgo">Commencer l'épreuve</button>`;return}
 if(EX.ph==='run'){const q=EX.list[EX.i];$('#qp').textContent=`${EXS[EX.s][0]} · ${EX.i+1}/${EX.list.length}`;
  box.innerHTML=`<p class="chip" id="ext">${mmss((EX.end-Date.now())/1000)}</p>${q.word?`<div class="giant sm" style="text-align:center;color:${q.ink}">${esc(q.word)}</div>`:''}<h2 class="qq">${esc(q.q)}</h2><div class="opts">${q.o.map((o,i)=>`<button data-a="exans" data-v="${i}">${esc(o)}</button>`).join('')}</div>`;
  act.innerHTML=`<button class="btn g" data-a="exans" data-v="-1">Passer</button>`;return}
 const tot=EX.res.reduce((s,r)=>s+r.ok,0),n=EX.res.reduce((s,r)=>s+r.n,0),weak=EX.res.slice().sort((a,b)=>a.ok/a.n-b.ok/b.n)[0];$('#qp').textContent='Résultat';
 box.innerHTML=`<h2>Examen blanc</h2><div class="giant">${Math.round(tot/n*100)}<small> %</small></div><p class="m">${tot} bonnes réponses sur ${n}.</p><div class="bars">${EX.res.map(r=>`<div><b>${esc(r.name.split(' ')[0])}</b><span><i style="width:${r.ok/r.n*100}%"></i></span><em>${r.ok}/${r.n}</em></div>`).join('')}</div>
  <p class="note">Point le plus faible : ${esc(weak.name)}. Une seule note faible plombe un profil psychotechnique : c'est là qu'il faut s'entraîner cette semaine.</p><button class="lk" data-a="fiche" data-c="${esc(weak.f)}">Ouvrir la fiche méthode</button>
  ${EX.wrong.length?`<h2 class="sec">Corrections</h2><ul class="rows">${EX.wrong.filter(q=>!q.of).slice(0,12).map(q=>`<li style="display:block"><b>${esc(q.q)}</b><br><span style="white-space:normal">Réponse : ${esc(q.o[q.a])}${q.e?' — '+esc(q.e):''}</span></li>`).join('')}</ul>${EX.wrong.length>12?`<p class="s m">Les ${EX.wrong.length-12} autres sont dans « Revoir mes erreurs ».</p>`:''}`:''}`;
 act.innerHTML=`<button class="btn sig" data-a="exclose">Fermer</button>`}
function exTick(){if(!EX||EX.ph!=='run')return;const l=(EX.end-Date.now())/1000,e=$('#ext');if(e)e.textContent=mmss(l);if(l<=0)exEnd()}
function exEnd(){const[n,c,,,f]=EXS[EX.s];for(let k=EX.i;k<EX.list.length;k++)EX.wrong.push(EX.list[k]);EX.res.push({name:n,ok:EX.ok,n:c,f});EX.s++;
 if(EX.s<EXS.length){EX.ph='intro';beep(1000,250)}else{EX.ph='done';clearInterval(EXT);EX.wrong.forEach(errAdd);
  const cats={};EX.res.forEach(r=>cats[r.name]=[r.ok,r.n]);put({id:uid('q'),type:'quiz',mode:'exam',date:today(),score:EX.res.reduce((s,r)=>s+r.ok,0),total:EX.res.reduce((s,r)=>s+r.n,0),cats,at:Date.now()})}
 exRender()}
ACT.exgo=()=>{audioOn();const[,c,sec,gen]=EXS[EX.s];EX.list=uniq(gen,c);while(EX.list.length<c)EX.list.push(gen());EX.i=0;EX.ok=0;EX.end=Date.now()+sec*1000;EX.ph='run';exRender()};
ACT.exans=a=>{if(!EX||EX.ph!=='run')return;const v=+a.dataset.v,q=EX.list[EX.i];if(v===q.a)EX.ok++;else EX.wrong.push(q);EX.i++;if(EX.i>=EX.list.length)exEnd();else exRender()};
ACT.exclose=()=>{const done=EX&&EX.ph==='done';if(!done&&EX&&!EX.confirm){EX.confirm=true;toast('Touche encore pour abandonner l\'examen.');setTimeout(()=>{if(EX)EX.confirm=false},3000);return}
 EX=null;clearInterval(EXT);$('#qz').classList.remove('open');document.body.style.overflow='';render()};
{const qc=ACT.qclose;ACT.qclose=a=>{if(EX)return ACT.exclose(a);qc(a)}}
const _vTodayBase=vToday;
vToday=function(){let h=_vTodayBase();if(!examDue())return h;const b=`<div class="ban"><div><b>Examen blanc de la semaine</b><span class="s">33 min chrono : calcul, logique, intrus, anglais.</span></div><button data-a="quiz" data-m="exam">Lancer</button></div>`;
 const i=[h.indexOf('<div class="ban"'),h.indexOf('<section')].filter(x=>x>=0).sort((a,b)=>a-b)[0];return i>=0?h.slice(0,i)+b+h.slice(i):h+b};
