"use strict";
function sheetDay(d){const pl=plan(d),s=sessOn(d),rs=runsOn(d),t=today();
 let h=`<p class="m s">${esc(cap(fmt(d)))}${pl?` · phase ${pl.p} · semaine ${pl.w}${pl.deload?' · allégée':''}`:''}</p><h2>${pl?esc(pl.title):'Hors programme'}</h2>`;
 if(pl&&pl.sub)h+=`<p class="m">${esc(pl.sub)}</p>`;if(pl&&pl.B.length)h+=rowsHtml(pl);
 if(s)h+=`<p class="donel">✓ Faite${s.manual?' (hors app)':''} · ressenti ${esc(RPE[s.rpe]||'–')}${s.min?` · ${s.min} min`:''}${s.light?' · allégée':''}</p>${s.note?`<p class="s">${esc(s.note)}</p>`:''}`;
 h+=rs.map(r=>`<p class="s">${esc(KIND[r.kind]||'Course')} : ${r.km!=null?esc(nf(r.km))+' km':''}${r.min!=null?' · '+esc(nf(r.min,0))+' min':''}${r.hr?' · '+esc(r.hr)+' bpm':''}${r.km&&r.min?' · '+esc(mmss(r.min*60/r.km))+'/km':''}<button class="lk" data-a="delrun" data-id="${esc(r.id)}">Supprimer</button></p>`).join('');
 h+=freeOn(d).map(f=>`<p class="s"><b>Séance libre</b>${f.min?' · '+esc(f.min)+' min':''} · ${esc(RPE[f.rpe]||'')} : ${esc(f.text)}<button class="lk" data-a="delrun" data-id="${esc(f.id)}">Supprimer</button></p>`).join('');
 if(pl&&pl.key!=='R'&&!s&&altOn(d).length)h+=`<p class="donel">✓ Journée validée avec une autre activité</p>`;
 if(pl&&pl.key!=='R'&&!s&&d<=t)h+=`<button class="btn sig" data-a="start" data-d="${d}">${d===t?'Commencer la séance':'Faire cette séance maintenant'}</button>`;
 if(pl&&pl.key!=='R'&&pl.key!=='T'&&!s&&d<=t)h+=`<button class="btn g" data-a="markdone" data-d="${d}">Je l'ai faite sans l'app</button>`;
 if(s)h+=`<button class="btn g" data-a="undo" data-d="${d}">Annuler la validation</button>`;
 if(d<=t)h+=`<button class="btn g" data-a="alt" data-d="${d}">J'ai fait autre chose</button>`;
 openSheet(h)}
function sheetSet(){const A=S.set.adj;
 openSheet(`<h2>Réglages</h2><label class="fl"><span>Début du programme (un lundi, c'est mieux)</span><input type="date" id="st-start" value="${S.set.start}"></label>
 <div class="g2"><label class="fl"><span>Pompes max actuel</span><input inputmode="numeric" id="st-push" value="${S.set.max.push}"></label><label class="fl"><span>Tractions max actuel</span><input inputmode="numeric" id="st-pull" value="${S.set.max.pull}"></label></div>
 <p class="s m">Ajustement automatique en cours : pompes ×${nf(A.push,2)}, tractions ×${nf(A.pull,2)}, course ×${nf(A.run,2)}. Il bouge après chaque séance selon ce que tu valides et ton ressenti. Un test le remet à 1.</p>
 <button class="btn sig" data-a="saveset">Enregistrer</button><button class="btn g" data-a="resetadj">Remettre les ajustements à zéro</button>
 <h2 class="sec">Sauvegarde</h2><p class="s m">Tes données restent sur ce téléphone, dans l'app. Fais une sauvegarde de temps en temps : si tu supprimes l'app, elles partent avec.${S.set.bk?` Dernière sauvegarde : ${esc(fmt(S.set.bk))}.`:' Aucune sauvegarde pour l\'instant.'}</p>
 <button class="btn g" data-a="exportf">Enregistrer un fichier de sauvegarde</button><button class="btn g" data-a="export">Copier mes données</button>
 <label class="btn g file">Restaurer une sauvegarde<input type="file" accept="application/json,.json,text/plain" data-import></label>
 <label class="fl"><span>Ou colle ici des données copiées</span><textarea id="imptxt" rows="2"></textarea></label><button class="btn g" data-a="imptxt">Importer le texte collé</button>`)}
function doImport(t){let j;try{j=JSON.parse(t)}catch(e){toast('Ce texte n\'est pas une sauvegarde valide.');return}
 if(!j||typeof j!=='object'||!j.set||typeof j.logs!=='object'){toast('Ce texte n\'est pas une sauvegarde valide.');return}
 const n=Object.values(j.logs).filter(l=>l&&typeof l==='object'&&typeof l.id==='string'&&typeof l.type==='string'&&typeof l.date==='string');
 n.forEach(l=>{S.logs[l.id]=l});S.set=fixSet(j.set);saveL();closeSheet();render();toast(`${n.length} entrée${n.length>1?'s':''} restaurée${n.length>1?'s':''}.`)}
