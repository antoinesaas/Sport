"use strict";
function vToday(){const d=today(),W=where(d),pl=plan(d),done=sessOn(d);
 let h=`<div class="top"><div><p class="m s">${esc(cap(fmt(d)))}</p><p class="s"><b>${W?`Phase ${W.p} · ${PH[W.p].name}`:'Coach prépa'}</b>${W?` · semaine ${W.w} sur ${PH[W.p].w}${isDeload(W)?' · allégée':''}`:''}</p></div><button class="x" data-a="settings" aria-label="Réglages">${GEAR}</button></div>`;
 if(surpriseDue())h+=`<div class="ban"><div><b>Examen surprise</b><span class="s">8 questions chronométrées, tout de suite.</span></div><button data-a="quiz" data-m="mix">C'est parti</button></div>`;
 if(!W){const k=diffD(d,S.set.start);
  h+=k>0?`<section class="card hero"><p class="m s">Programme de 6 mois</p><h1>Départ ${esc(fmt(S.set.start))}</h1><p class="m">Dans ${k} jour${k>1?'s':''}. D'ici là, repos. Tu peux déjà faire un quiz.</p><button class="btn sig" data-a="startnow">Commencer dès aujourd'hui</button><button class="btn g" data-a="free" data-d="${d}">Noter une séance faite aujourd'hui</button></section>`
  :`<section class="card hero"><h1>Programme terminé</h1><p class="m">Fais un dernier test, puis relance un cycle avec tes nouveaux maximums.</p><button class="btn sig" data-a="startnow">Relancer un cycle aujourd'hui</button></section>`}
 else if(pl.key==='R'){const y=addD(d,-1),yp=plan(y);
  h+=`<section class="card hero"><p class="m s">Aujourd'hui</p><h1>Repos</h1><p class="m">${esc(pl.sub)}</p>`;
  if(yp&&yp.key!=='R'&&!doneOn(y))h+=`<button class="btn sig" data-a="start" data-d="${y}">Rattraper la séance d'hier : ${esc(yp.title)}</button>`;
  h+=`<button class="btn g" data-a="runlog">Noter une course ou une marche</button><button class="btn g" data-a="free" data-d="${d}">Noter une séance libre</button></section>`}
 else{h+=`<section class="card hero"><p class="m s">${pl.key==='T'?'Jour de test':'Séance '+pl.key}${pl.deload?' · allégée':''}</p><h1>${esc(pl.title)}</h1>${pl.sub?`<p class="m">${esc(pl.sub)}</p>`:''}${rowsHtml(pl)}`+
  (done?`<p class="donel">✓ Faite · ressenti ${esc(RPE[done.rpe]||'–')}</p><button class="btn g" data-a="day" data-d="${d}">Voir le détail</button>`:altOn(d).length?`<p class="donel">✓ Journée validée : ${esc(altTxt(d))}</p><button class="btn g" data-a="start" data-d="${d}">${pl.key==='T'?'Faire aussi les tests':'Faire aussi la séance prévue'}</button><button class="btn g" data-a="day" data-d="${d}">Voir le détail</button>`:`<button class="btn sig" data-a="start" data-d="${d}">Commencer la séance</button><button class="btn g" data-a="alt" data-d="${d}">J'ai fait autre chose</button>`)+`</section>`}
 if(W){const s0=addD(d,-W.dow);h+=`<div class="wk" role="list">${[0,1,2,3,4,5,6].map(i=>{const dd=addD(s0,i),p2=plan(dd),sd=doneOn(dd);const c=(sd?'done':(p2&&p2.key!=='R'&&dd<d?'miss':''))+(dd===d?' now':'');return `<button role="listitem" class="${c}" data-a="day" data-d="${dd}">${JR[pd(dd).getDay()].slice(0,3)}<b>${p2?(p2.key==='R'?'·':p2.key):'–'}</b></button>`}).join('')}</div>`}
 h+=`<section class="card"><h2>Coach</h2><ul class="tips">${tips().map(t=>`<li>${esc(t)}</li>`).join('')}</ul>${COACH?`<p class="note" id="coachout">${esc(COACH)}</p>`:'<p class="s" id="coachout"></p>'}${SAMPLE?`<button class="btn g" data-a="bilan">Bilan de la semaine par Claude</button>`:''}</section>`;
 h+=`<div class="duo"><button class="btn g" data-a="runlog">+ Course ou marche</button><button class="btn g" data-a="quiz" data-m="mix">Quiz rapide</button></div>`;
 return h}
function vCal(){const t=today();if(!CALM){const b=pd(t);CALM=new Date(b.getFullYear(),b.getMonth(),1)}
 const y=CALM.getFullYear(),m=CALM.getMonth(),first=new Date(y,m,1),off=(first.getDay()+6)%7,n=new Date(y,m+1,0).getDate();
 let cells='';for(let i=0;i<off;i++)cells+='<button class="out" tabindex="-1" aria-hidden="true"></button>';
 for(let i=1;i<=n;i++){const d=ds(new Date(y,m,i)),pl=plan(d),s=doneOn(d);let c=[];
  if(!pl||pl.key==='R')c.push('rest');if(s)c.push('done');else if(pl&&pl.key!=='R'&&d<t)c.push('miss');if(d===t)c.push('now');if(pl&&pl.key==='T')c.push('test');
  cells+=`<button class="${c.join(' ')}" data-a="day" data-d="${d}" aria-label="${esc(fmt(d))}${pl?' : '+esc(pl.title):''}">${i}<i>${pl&&pl.key!=='R'?pl.key:''}</i></button>`}
 const a=adherence();
 return `<h1>Calendrier</h1><p class="m">${a.done} séance${a.done>1?'s':''} faite${a.done>1?'s':''} sur ${a.due} prévue${a.due>1?'s':''} jusqu'ici.</p>
 <div class="mnav"><button class="x" data-a="mprev" aria-label="Mois précédent">‹</button><h2>${MOL[m]} ${y}</h2><button class="x" data-a="mnext" aria-label="Mois suivant">›</button></div>
 <div class="cal">${['L','M','M','J','V','S','D'].map(x=>`<span class="h">${x}</span>`).join('')}${cells}</div>
 <div class="leg"><span><i style="background:var(--k)"></i>Faite</span><span><i style="box-shadow:inset 0 0 0 2px var(--sig)"></i>Manquée</span><span><i style="background:var(--card)"></i>Prévue</span><span style="color:var(--sig)">T = tests</span></div>
 <section class="card s"><b>A</b> endurance · <b>B</b> force · <b>C</b> course qualité · <b>D</b> volume + jambes · <b>E</b> sortie longue ou marche lestée. Touche un jour pour voir la séance, la lancer ou la rattraper.</section>`}
