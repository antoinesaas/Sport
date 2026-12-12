"use strict";
function importFile(inp){const f=inp.files&&inp.files[0];if(!f)return;f.text().then(doImport).catch(()=>toast('Lecture du fichier impossible.'));inp.value=''}
/* ---------- séance guidée ---------- */
let R=null,TK=null,AC=null,WL=null;
function beep(fq=880,ms=140){try{if(!AC)return;const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=fq;o.connect(g);g.connect(AC.destination);g.gain.setValueAtTime(.3,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+ms/1000);o.start();o.stop(AC.currentTime+ms/1000)}catch(e){}}
function audioOn(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.resume)AC.resume()}catch(e){}try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(w=>{WL=w}).catch(()=>{})}catch(e){}}
const cur=()=>R&&R.pl?R.pl.B[R.bi]:null;
const swE=()=>R.sw?(R.sw.acc+(R.sw.st?Date.now()-R.sw.st:0))/1000:0;
const chunk=b=>{const done=(R.res[b.id]||[]).reduce((a,x)=>a+x,0),m=b.id==='pushT'?S.set.max.push:S.set.max.pull;return Math.max(1,Math.min(b.total-done,Math.round(m*.6)))};
const RUNIDS=['run','ruck','walk','int','wu','cd'];
const runMins=()=>R.pl.B.filter(b=>RUNIDS.includes(b.id)).reduce((s,b)=>s+(typeof R.res[b.id]==='number'?R.res[b.id]:0),0);
function openRun(d){closeSheet();R={d,pre:true,energy:3,sleep:8,light:missed7()>=3,res:{}};$('#run').classList.add('open');document.body.style.overflow='hidden';rRender()}
function closeRun(force){if(!force&&R&&!R.pre&&!R.saved&&!R.confirm){R.confirm=true;toast('Touche encore × pour quitter sans enregistrer.');setTimeout(()=>{if(R)R.confirm=false},3000);return}
 R=null;clearInterval(TK);TK=null;$('#run').classList.remove('open','work','rst');document.body.style.overflow='';try{if(WL)WL.release()}catch(e){}WL=null;render()}
function enterBlock(){const b=cur();R.si=0;R.iv=null;R.sw=null;R.rest=null;if(!b)return;
 if(b.t==='reps')R.val=b.reps;else if(b.t==='total')R.val=chunk(b);else if(b.t==='max')R.val=S.set.max[b.id]||10;else if(b.t==='input')R.val=b.id==='epg'?240:b.id==='squat1'?40:8;
 if(b.t==='iv')R.iv={i:0,left:b.steps[0].s*1000,end:0,run:false,last:-1};
 if(b.t==='run'||b.t==='chrono')R.sw={acc:0,st:0,beeped:false}}
function nextB(){R.bi++;enterBlock();rRender()}
function rest(sec,nx){R.rest={end:Date.now()+sec*1000,nx,last:-1};rRender()}
function rRender(){const ov=$('#run');ov.classList.remove('work','rst');
 const pl=R.pl||plan(R.d,{light:R.light});$('#rt').textContent=pl.title;
 $('#rp').innerHTML=R.pre?'':pl.B.map((b,i)=>`<i class="${i<R.bi?'on':i===R.bi?'cur':''}"></i>`).join('');
 let h='',f='';const stp=`<div class="step"><button data-a="dv" data-v="-1" aria-label="Moins">−</button><output id="val">${R.val}</output><button data-a="dv" data-v="1" aria-label="Plus">+</button></div>`;
 if(R.pre){h=`<p class="m">${esc(cap(fmt(R.d)))}</p><h2>Comment tu te sens ?</h2><div class="seg">${[1,2,3,4,5].map(n=>`<button data-a="en" data-v="${n}" aria-pressed="${R.energy===n}">${n}</button>`).join('')}</div><p class="s m">${['','Vidé','Fatigué','Correct','Bien','En forme'][R.energy]}</p>
  <p class="s">Sommeil cette nuit</p><div class="step"><button data-a="sl" data-v="-0.5" aria-label="Moins">−</button><output>${nf(R.sleep)} h</output><button data-a="sl" data-v="0.5" aria-label="Plus">+</button></div>
  <button class="tog" data-a="light" aria-pressed="${R.light}">Version allégée (−40 %)</button>${R.energy<=2?`<p class="note">Énergie basse : la version allégée est activée. Si tu es vraiment vidé, 30 min de marche suffisent aujourd'hui.</p>`:''}${rowsHtml(pl)}`;
  f=`<button class="btn sig" data-a="go">Commencer</button>`}
 else if(R.rest){ov.classList.add('rst');h=`<p class="m">Repos</p><div class="giant" id="rtm">${mmss((R.rest.end-Date.now())/1000)}</div><p class="s m">Ensuite : ${esc(R.rest.nx)}</p>`;f=`<div class="duo"><button class="btn g" data-a="rplus">+15 s</button><button class="btn sig" data-a="rskip">Passer</button></div>`}
 else if(R.bi>=pl.B.length){if(!R.endInit){R.endInit=true;const rm=runMins();F={km:'',min:rm?String(rm):'',hr:''}}
  const hasRun=pl.B.some(b=>['run','ruck','walk','int'].includes(b.id));
  h=`<h2>Séance terminée</h2><p class="m">${Math.max(1,Math.round((Date.now()-R.t0)/60000))} min</p><p>Comment c'était ?</p><div class="seg">${Object.entries(RPE).map(([k,v])=>`<button data-a="rpe" data-v="${k}" aria-pressed="${R.rpe===k}">${cap(v)}</button>`).join('')}</div>${hasRun?runForm(F):''}<label class="fl"><span>Note (optionnel)</span><textarea data-f="note" rows="2">${esc(F.note||'')}</textarea></label>`;
  f=`<button class="btn sig" data-a="save" ${R.rpe?'':'disabled'}>Enregistrer la séance</button>`}
 else{const b=pl.B[R.bi];
  if(b.t==='reps'){const g=R.res[b.id]||[];h=`<p class="m">${esc(b.name)}</p><p class="s m">Série ${R.si+1} sur ${b.sets}${b.kg?` · +${b.kg} kg`:''} · repos ${mmss(b.rest)}</p><div class="giant">${b.reps}</div><p class="s m">répétitions visées</p>${b.note?`<p class="note">${esc(b.note)}</p>`:''}<p class="s">Réellement fait</p>${stp}${g.length?`<p class="s m">Séries faites : ${g.join(' · ')}</p>`:''}`;
   f=`<button class="btn sig" data-a="setok">Série validée</button><button class="btn g" data-a="skip">Passer l'exercice</button>`}
  else if(b.t==='total'){const sum=(R.res[b.id]||[]).reduce((a,x)=>a+x,0);h=`<p class="m">${esc(b.name)}</p><div class="giant">${sum}<small> / ${b.total}</small></div><div class="bar"><i style="width:${Math.min(100,sum/b.total*100)}%"></i></div><p class="s m">Séries propres, garde 1 ou 2 répétitions en réserve.</p><p class="s">Cette série</p>${stp}`;
   f=`<button class="btn sig" data-a="setok">Série validée</button><button class="btn g" data-a="skip">Passer l'exercice</button>`}
  else if(b.t==='iv'){const st=b.steps[R.iv.i],nx=b.steps[R.iv.i+1];ov.classList.add(st.k==='work'?'work':'rst');
   h=`<p class="m">${esc(b.name)} · étape ${R.iv.i+1} sur ${b.steps.length}</p><h2>${esc(st.l)}</h2><div class="giant" id="ivt">${mmss(R.iv.left/1000)}</div><p class="s m">${nx?'Ensuite : '+esc(nx.l)+' '+mmss(nx.s):'Dernière étape'}</p>${R.iv.i===0&&!R.iv.run&&!R.iv.end&&!['core','wuS'].includes(b.id)&&!R.pl.B.slice(0,R.bi).some(x=>RUNIDS.includes(x.id)||x.id==='wuA')?`<p class="note">Lance aussi l'exercice sur ton Apple Watch. Les bips marquent chaque changement.</p>`:''}`;
   f=`<button class="btn sig" data-a="ivtog">${R.iv.run?'Pause':(R.iv.end?'Reprendre':'Démarrer')}</button><button class="btn g" data-a="ivnx">Étape suivante</button>`}
  else if(b.t==='run'||b.t==='chrono'){h=`<p class="m">${esc(b.name)}${b.kg?` · sac de ${b.kg} kg`:''}</p><div class="giant" id="swt">${mmss(swE())}</div><p class="s m">${b.t==='run'?`Objectif ${b.min} min`:'Chronomètre'}</p>${b.note?`<p class="note">${esc(b.note)}</p>`:''}${b.t==='run'&&!['wu','cd'].includes(b.id)?`<p class="note">Lance aussi l'exercice sur ton Apple Watch : tu ajouteras la capture à la fin.</p>`:''}`;
   f=`<button class="btn sig" data-a="swtog">${R.sw.st?'Pause':(R.sw.acc?'Reprendre':'Démarrer')}</button><button class="btn g" data-a="swdone">Terminé</button>`}
  else{h=`<p class="m">${esc(b.name)}</p>${b.note?`<p class="note">${esc(b.note)}</p>`:''}<div class="step"><button data-a="dv" data-v="-1" aria-label="Moins">−</button><output id="val" class="giant sm">${b.id==='epg'?mmss(R.val):R.val}</output><button data-a="dv" data-v="1" aria-label="Plus">+</button></div><p class="s m">${b.t==='max'?`Record actuel : ${S.set.max[b.id]}`:esc(b.unit)}</p>`;
   f=`<button class="btn sig" data-a="valok">Valider</button>${b.t==='input'?'<button class="btn g" data-a="skip">Passer</button>':''}`}}
 $('#rb').innerHTML=h;$('#ra').innerHTML=f}
