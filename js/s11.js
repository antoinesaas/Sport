"use strict";
function qRender(){const q=Q.l[Q.i],box=$('#qb');$('#qp').textContent=Q.done?'Résultat':`${Q.i+1} / ${Q.l.length}`;
 if(Q.done){const c=Object.entries(Q.cats);box.innerHTML=`<h2>Score</h2><div class="giant">${Q.ok}<small> / ${Q.l.length}</small></div><ul class="rows">${c.map(([k,v])=>`<li><b>${esc(k)}</b><span>${v[0]} / ${v[1]}</span></li>`).join('')}</ul><p class="m">${Q.ok/Q.l.length>=.8?'Solide. Les prochains seront plus durs.':Q.ok/Q.l.length>=.5?'Correct. Revois les explications des erreurs.':'À retravailler : refais ce quiz demain.'}</p>`;$('#qa').innerHTML=`<button class="btn sig" data-a="qclose">Fermer</button>`;return}
 let h=`<p class="chip">${esc(q.cat)}</p>`;
 if(Q.flash){box.innerHTML=h+`<p class="m">Mémorise :</p><div class="giant sm" style="text-align:center;letter-spacing:4px">${esc(q.flash)}</div>`;$('#qa').innerHTML='';return}
 h+=`<div class="tbar"><i id="qbar"></i></div>`;if(q.word)h+=`<div class="giant sm" style="text-align:center;color:${q.ink}">${esc(q.word)}</div>`;
 h+=`<h2 class="qq">${esc(q.q)}</h2><div class="opts">${q.o.map((o,i)=>`<button data-a="qans" data-v="${i}" class="${Q.ans==null?'':i===q.a?'ok':i===Q.ans?'ko':''}" ${Q.ans!=null?'disabled':''}>${esc(o)}</button>`).join('')}</div>`;
 if(Q.ans!=null)h+=`<p class="note">${Q.ans===q.a?'Juste.':Q.ans===-1?'Temps écoulé.':'Raté.'} ${esc(q.e||'')}</p>`;
 box.innerHTML=h;$('#qa').innerHTML=Q.ans!=null?`<button class="btn sig" data-a="qnext">${Q.i+1<Q.l.length?'Question suivante':'Voir le score'}</button>`:''}
function qTick(){if(!Q||Q.done)return;const q=Q.l[Q.i],now=Date.now();
 if(Q.flash){if(now>=Q.fe){Q.flash=false;Q.end=now+q.t*1000;qRender()}return}
 if(Q.ans!=null)return;const fr2=(Q.end-now)/(q.t*1000),e=$('#qbar');if(e)e.style.width=Math.max(0,fr2*100)+'%';if(fr2<=0)qAns(-1)}
function qAns(i){const q=Q.l[Q.i];Q.ans=i;const c=Q.cats[q.cat]=Q.cats[q.cat]||[0,0];c[1]++;if(i===q.a){Q.ok++;c[0]++}qRender()}
function qEnd(){Q.done=true;put({id:uid('q'),type:'quiz',date:today(),mode:Q.m,score:Q.ok,total:Q.l.length,cats:Q.cats,at:Date.now()});qRender()}
function closeQuiz(){Q=null;clearInterval(QT);$('#qz').classList.remove('open');document.body.style.overflow='';render()}

/* ---------- actions ---------- */
const ACT={
 settings:()=>sheetSet(),shclose:()=>closeSheet(),day:a=>sheetDay(a.dataset.d),runlog:a=>sheetRun(a.dataset.d),
 start:a=>openRun(a.dataset.d),quiz:a=>openQuiz(a.dataset.m),
 startnow:()=>{S.set.start=today();putSet();render();toast('Programme lancé aujourd\'hui.')},
 mprev:()=>{CALM=new Date(CALM.getFullYear(),CALM.getMonth()-1,1);render()},mnext:()=>{CALM=new Date(CALM.getFullYear(),CALM.getMonth()+1,1);render()},
 kind:a=>{F.kind=a.dataset.v;document.querySelectorAll('#kinds button').forEach(b=>b.setAttribute('aria-pressed',b===a))},
 saverun:()=>{const km=pn(F.km),mn=pn(F.min);if(!km&&!mn){toast('Ajoute au moins la distance ou la durée.');return}put({id:uid('r'),type:'run',date:F.date||today(),km,min:mn,hr:pn(F.hr),kind:F.kind||'run',src:F.src||'manuel'});closeSheet();render();toast('Enregistré.')},
 free:a=>sheetFree(a.dataset.d||today()),
 frpe:a=>{F.rpe=a.dataset.v;document.querySelectorAll('#frpe button').forEach(b=>b.setAttribute('aria-pressed',b===a))},
 savefree:()=>{const tx=String(F.text||'').trim();if(!tx){toast('Décris ce que tu as fait.');return}put({id:uid('f'),type:'free',date:F.date||today(),text:tx.slice(0,500),min:pn(F.min),rpe:F.rpe||'ok',at:Date.now()});closeSheet();render();toast('Séance libre enregistrée.')},
 delrun:a=>{del(a.dataset.id);closeSheet();render();toast('Supprimé.')},
 markdone:a=>{const d=a.dataset.d,pl=plan(d);put({id:'s-'+d,type:'session',date:d,key:pl.key,title:pl.title,res:{},rpe:'ok',manual:true,at:Date.now()});closeSheet();render();toast('Séance marquée comme faite.')},
 undo:a=>{del('s-'+a.dataset.d);closeSheet();render();toast('Validation annulée.')},
 saveset:()=>{const st=$('#st-start').value,p=parseInt($('#st-push').value,10),q=parseInt($('#st-pull').value,10);if(/^\d{4}-\d{2}-\d{2}$/.test(st))S.set.start=st;if(p>0)S.set.max.push=p;if(q>0)S.set.max.pull=q;putSet();closeSheet();render();toast('Réglages enregistrés.')},
 resetadj:()=>{S.set.adj={push:1,pull:1,run:1};putSet();closeSheet();toast('Ajustements remis à zéro.')},
 exportf:async()=>{const t=JSON.stringify(S),name=`coach-prepa-${today()}.json`;
  try{const f=new File([t],name,{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Sauvegarde Coach prépa'});S.set.bk=today();putSet();toast('Sauvegarde prête.');return}}catch(e){if(e&&e.name==='AbortError')return}
  try{const u=URL.createObjectURL(new Blob([t],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);S.set.bk=today();putSet();toast('Fichier enregistré.')}catch(e){toast('Enregistrement impossible : utilise « Copier mes données ».')}},
 imptxt:()=>{const v=($('#imptxt')||{}).value||'';if(v.trim())doImport(v.trim())},
 export:async()=>{const t=JSON.stringify(S);try{await navigator.clipboard.writeText(t);S.set.bk=today();putSet();toast('Données copiées. Colle-les dans tes notes pour les garder.')}catch(e){openSheet(`<h2>Mes données</h2><p class="m s">Copie ce texte pour le garder.</p><textarea class="fl" style="width:100%;min-height:200px" readonly>${esc(t)}</textarea>`)}},
 rclose:()=>closeRun(),
 en:a=>{R.energy=+a.dataset.v;if(R.energy<=2)R.light=true;rRender()},sl:a=>{R.sleep=Math.min(14,Math.max(0,R.sleep+ +a.dataset.v));rRender()},light:()=>{R.light=!R.light;rRender()},
 go:()=>{R.pl=plan(R.d,{light:R.light});R.pre=false;R.bi=0;R.res={};R.t0=Date.now();audioOn();clearInterval(TK);TK=setInterval(tick,200);enterBlock();rRender()},
 dv:a=>{const b=cur();const stp=b&&b.id==='epg'?5:1;R.val=Math.max(b&&b.t==='input'?0:0,R.val+ +a.dataset.v*stp);const e=$('#val');if(e)e.textContent=b&&b.id==='epg'?mmss(R.val):R.val},
 setok:()=>{const b=cur();(R.res[b.id]=R.res[b.id]||[]).push(R.val);
  if(b.t==='reps'){R.si++;if(R.si>=b.sets){beep(1200,200);nextB()}else{R.val=b.reps;rest(b.rest,`${b.name}, série ${R.si+1}`)}}
  else{const sum=R.res[b.id].reduce((x,y)=>x+y,0);if(sum>=b.total){beep(1200,200);nextB()}else{R.val=chunk(b);rest(b.rest,`${b.name}, encore ${b.total-sum}`)}}},
 skip:()=>{beep(800,120);nextB()},rskip:()=>{R.rest=null;rRender()},rplus:()=>{R.rest.end+=15000},
 ivtog:()=>{audioOn();const v=R.iv;if(v.run){v.left=v.end-Date.now();v.run=false}else{v.end=Date.now()+v.left;v.run=true}rRender()},ivnx:()=>ivNext(),
 swtog:()=>{audioOn();const w=R.sw;if(w.st){w.acc+=Date.now()-w.st;w.st=0}else w.st=Date.now();rRender()},
 swdone:()=>{const b=cur(),el=swE();if(R.sw.st){R.sw.acc+=Date.now()-R.sw.st;R.sw.st=0}R.res[b.id]=b.t==='run'?Math.max(1,Math.round(el/60)):Math.round(el);if(b.t==='chrono'&&el>5)toast('Temps : '+mmss(el));nextB()},
 valok:()=>{const b=cur();R.res[b.id]=R.val;nextB()},
 rpe:a=>{R.rpe=a.dataset.v;rRender()},save:()=>saveSession(),
 qans:a=>{if(Q&&Q.ans==null)qAns(+a.dataset.v)},qnext:()=>{Q.i++;if(Q.i>=Q.l.length)qEnd();else qShow()},qclose:()=>closeQuiz()};
