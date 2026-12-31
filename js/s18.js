"use strict";
/* ---------- « J'ai fait autre chose » : une autre activité valide la journée ---------- */
const ALTS=[['run','Course'],['walk','Marche'],['ruck','Marche lestée'],['bike','Vélo'],['gym','Muscu'],['other','Autre']];
function sheetAlt(d){F={kind:'run',date:d||today(),km:'',min:'',hr:'',text:'',rpe:'ok'};altDraw()}
function altDraw(){const run=['run','walk','ruck'].includes(F.kind);
 openSheet(`<h2>Ce que tu as fait</h2><p class="m s">${esc(cap(fmt(F.date)))} · ça valide la journée</p><div class="seg wrap">${ALTS.map(([k,l])=>`<button data-a="altk" data-v="${k}" aria-pressed="${F.kind===k}">${l}</button>`).join('')}</div>${run?runForm(F):`<label class="fl"><span>Durée (min)</span><input inputmode="numeric" data-f="min" value="${esc(F.min)}"></label><label class="fl"><span>Détail (optionnel)</span><input data-f="text" value="${esc(F.text)}"></label>`}<button class="btn sig" data-a="altsave">Valider la journée</button>`)}
ACT.alt=a=>sheetAlt(a.dataset.d);
ACT.altk=a=>{F.kind=a.dataset.v;altDraw();if(F.blob){const pv=$('#cappv');if(pv){pv.src=URL.createObjectURL(F.blob);pv.hidden=false}}};
ACT.altsave=async()=>{const run=['run','walk','ruck'].includes(F.kind),km=pn(F.km),mn=pn(F.min),d=F.date;
 if(!mn&&!(run&&km)){toast(run?'Ajoute la durée ou la distance.':'Ajoute la durée.');return}
 if(run)await saveRunLog({});
 else{const act=ALTS.find(x=>x[0]===F.kind)[1],tx=String(F.text||'').trim();put({id:uid('f'),type:'free',date:d,act,text:tx||act,min:mn,rpe:'ok',at:Date.now()})}
 closeSheet();render();toast(doneOn(d)?'Journée validée.':'Noté. Trop court pour remplacer la séance du jour.')};
