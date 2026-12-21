"use strict";
/* ---------- charges utilisées par exercice + évolution ---------- */
const WEX={lat:'Tirage poulie haute',bench:'Développé couché haltères',row:'Rowing haltère',ohp:'Développé épaules',farmer:'Marche du fermier',squat:'Goblet squat / squat barre',lunge:'Fentes marchées',rdl:'Soulevé de terre jambes tendues',curl:'Leg curl',assist:'Tractions assistées (contrepoids)',calf:'Mollets debout',press:'Presse à cuisses',chestp:'Chest press',pallof:'Pallof press',pull:'Tractions lestées',dips:'Dips (lest)'};
const kgHist=id=>logs('session').filter(s=>s.res&&Array.isArray(s.res[id+'@kg'])&&s.res[id+'@kg'].some(x=>x>0)).sort((a,b)=>a.date<b.date?-1:1).map(s=>{const k=s.res[id+'@kg'],r=s.res[id]||[],m=Math.max(...k),i=k.indexOf(m);return{d:s.date,kg:m,reps:r[i]||null}});
const lastKg=id=>{const h=kgHist(id);return h.length?h[h.length-1].kg:0};
const kgStep=kg=>kg<10?1:2.5;
const _rRenderKg=rRender;
rRender=function(){_rRenderKg();if(!R||R.pre||R.rest||!R.pl)return;const b=R.pl.B[R.bi];if(!b||b.t!=='reps'||!WEX[b.id])return;
 if(R.kgFor!==b.id){R.kgFor=b.id;R.kgCur=lastKg(b.id)}
 const h=kgHist(b.id),l=h[h.length-1];
 const html=`<div style="margin:4px 0"><p class="s">Charge utilisée${b.id==='farmer'?' (par main)':b.id==='pull'||b.id==='dips'?' (lest ajouté)':''}</p><div class="step"><button data-a="kgdv" data-v="-1" aria-label="Moins de charge">−</button><output id="kgv">${nf(R.kgCur,1)} kg</output><button data-a="kgdv" data-v="1" aria-label="Plus de charge">+</button></div>${l?`<p class="s m">Dernière fois : ${nf(l.kg,1)} kg${l.reps?' × '+l.reps:''} (${esc(fmt(l.d))})</p>`:'<p class="s m">Première fois : note la charge de chaque série.</p>'}</div>`;
 const lab=[...document.querySelectorAll('#rb p.s')].find(x=>x.textContent==='Réellement fait')||$('#rb .step');if(lab)lab.insertAdjacentHTML('beforebegin',html)};
ACT.kgdv=a=>{const d=+a.dataset.v;R.kgCur=Math.max(0,Math.round((R.kgCur+d*kgStep(d<0?R.kgCur-0.1:R.kgCur))*10)/10);const e=$('#kgv');if(e)e.textContent=nf(R.kgCur,1)+' kg'};
{const so=ACT.setok;ACT.setok=a=>{const b=cur();if(b&&WEX[b.id]&&R.kgFor===b.id)(R.res[b.id+'@kg']=R.res[b.id+'@kg']||[]).push(R.kgCur||0);so(a)}}
function sheetKg(id){const h=kgHist(id);if(!h.length)return;const f=h[0],l=h[h.length-1];
 openSheet(`<p class="m s">Évolution des charges</p><h2>${esc(WEX[id])}</h2><p class="m">${nf(f.kg,1)} kg → ${nf(l.kg,1)} kg${l.kg>f.kg?` · +${nf(l.kg-f.kg,1)} kg`:''}</p><div class="fig" id="kgch" style="min-height:180px"><svg></svg></div><ul class="rows">${h.slice().reverse().map(x=>`<li><b>${esc(cap(fmt(x.d)))}</b><span>${nf(x.kg,1)} kg${x.reps?' × '+x.reps:''}</span></li>`).join('')}</ul>`);
 const box=$('#kgch');if(box)lineChart(box,[{c:'var(--k)',u:' kg',pts:h.map(x=>({x:diffD(f.d,x.d),y:x.kg})),fx:x=>fmt(addD(f.d,Math.round(x)))}])}
ACT.kgsheet=a=>sheetKg(a.dataset.id);
const _vProgKg=vProg;
vProg=function(){let h=_vProgKg();const rows=Object.keys(WEX).map(id=>({id,h:kgHist(id)})).filter(x=>x.h.length);
 const card=`<section class="card"><h2>Charges</h2>${rows.length?`<p class="m s">La charge la plus lourde de chaque séance. Touche un exercice pour voir sa courbe.</p><div class="rl">${rows.map(({id,h})=>{const f=h[0].kg,l=h[h.length-1].kg;return `<button class="qm" style="margin:0" data-a="kgsheet" data-id="${id}"><div><b>${esc(WEX[id])}</b><span>${h.length} séance${h.length>1?'s':''}${l>f?` · +${nf(l-f,1)} kg depuis le début`:''}</span></div><em>${nf(l,1)} kg</em></button>`}).join('')}</div>`:`<p class="m s">Pendant les séances, note la charge de chaque série avec les boutons + et −. Ton évolution apparaîtra ici.</p>`}</section>`;
 const i=h.indexOf('<section class="card"><h2>Kilomètres par semaine');return i>=0?h.slice(0,i)+card+h.slice(i):h+card};
