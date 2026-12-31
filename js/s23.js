"use strict";
/* ---------- photo du plat → kcal, avec l'accès gratuit de Gemini (Google) ----------
   La clé reste sur ce téléphone, hors des sauvegardes. La photo part directement chez Google. */
const GK='coach-prepa-gkey',gKey=()=>{try{return localStorage.getItem(GK)||''}catch(e){return ''}};
const GURL='https://generativelanguage.googleapis.com/v1beta/',GMOD=['gemini-flash-latest','gemini-3.5-flash','gemini-3.1-flash-lite','gemini-2.5-flash'];
async function plateOf(img){const m=Math.min(1,1024/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*m);c.height=Math.round(img.height*m);c.getContext('2d').drawImage(img,0,0,c.width,c.height);return toBlob(c,.78)}
const b64=b=>new Promise((ok,ko)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=ko;r.readAsDataURL(b)});
const GSCH={type:'OBJECT',properties:{aliments:{type:'ARRAY',items:{type:'OBJECT',properties:{nom:{type:'STRING'},grammes:{type:'NUMBER'},kcal:{type:'NUMBER'},proteines:{type:'NUMBER'}},required:['nom','grammes','kcal','proteines']}}},required:['aliments']};
async function askPlate(blob,det){const img=await b64(blob),t=`Tu es diététicien. Estime ce que contient cette assiette, le plus souvent un plat fait maison en France. Sers-toi de l'assiette et des couverts comme échelle pour les quantités. Compte aussi les matières grasses de cuisson et les sauces probables, dans l'aliment concerné. Donne 1 à 6 aliments, noms courts en français, avec les grammes, les kcal et les protéines en grammes pour la quantité visible. S'il n'y a pas de nourriture, renvoie une liste vide.${det?` Précision donnée par la personne sur le plat : ${JSON.stringify(det.slice(0,200))}.`:''}`;
 let last='net';
 for(const m of GMOD){let r;const ab=new AbortController(),to=setTimeout(()=>ab.abort(),45000);
  try{r=await fetch(`${GURL}models/${m}:generateContent`,{method:'POST',signal:ab.signal,headers:{'Content-Type':'application/json','x-goog-api-key':gKey()},body:JSON.stringify({contents:[{role:'user',parts:[{inlineData:{mimeType:'image/jpeg',data:img}},{text:t}]}],generationConfig:{responseMimeType:'application/json',responseSchema:GSCH}})});
   if(!r.ok){const e=await r.text();if(/API_KEY_INVALID|API key not valid/i.test(e)||r.status===401){last='key';break}last=r.status===429?'quota':r.status===403?'key':'srv';continue}
   const j=await r.json(),x=pj(((((j.candidates||[])[0]||{}).content||{}).parts||[]).filter(p=>!p.thought).map(p=>p.text||'').join(''));
   if(!x||!Array.isArray(x.aliments)){last='srv';continue}
   return x.aliments.map(a=>({n:String(a.nom||'').trim().slice(0,60),g:Math.round(+a.grammes||0),k:Math.round(+a.kcal||0),p:Math.round((+a.proteines||0)*10)/10})).filter(a=>a.n&&a.k>=0&&a.k<=4000&&a.g<=4000).slice(0,8)}
  catch(e){last='net';if(!navigator.onLine||ab.signal.aborted)break}finally{clearTimeout(to)}}
 throw new Error(last)}
const GERR={net:'Pas de réponse. Vérifie ta connexion et réessaie.',key:'La clé Google n\'est pas acceptée.',quota:'La limite gratuite est atteinte pour le moment. Réessaie plus tard, ta photo est gardée.',srv:'Google n\'a pas réussi à répondre. Réessaie dans un instant.'};
let EST=null;
async function estim(d,s,det){ML={d,s};if(!gKey())return sheetKey();const id=mealId(d,s),me=EST={id,x:1,det:det||''};
 openSheet(`<h2>Analyse de la photo…</h2><img alt="Photo du plat" data-img="${esc(id)}" class="plate"><p class="m s">Quelques secondes.</p>`);fillThumbs();
 try{const b=await IDB.get('img-'+id);if(!b)throw new Error('img');me.l=await askPlate(b,det)}catch(e){me.err=GERR[e.message]||'Photo introuvable. Reprends-la.';me.key=e.message==='key'}
 if(EST!==me||!$('#sh').classList.contains('open'))return;estDraw()}
function estDraw(){const e=EST,x=e.x,sum=k=>(e.l||[]).reduce((a,i)=>a+i[k],0)*x;
 if(e.err)openSheet(`<h2>Pas d'estimation</h2><p class="m">${esc(e.err)}</p>${e.key?'<button class="btn sig" data-a="gkey">Changer la clé</button>':'<button class="btn sig" data-a="estim">Réessayer</button>'}<button class="btn g" data-a="fback">Choisir dans la liste</button>`);
 else if(!e.l.length)openSheet(`<h2>Aucun plat reconnu</h2><p class="m">Prends l'assiette entière, de trois quarts, avec de la lumière.</p><button class="btn sig" data-a="fback">Retour</button>`);
 else openSheet(`<p class="m s">${esc(slotN(ML.s))} · estimation</p><p class="kc"><b>${k0(sum('k'))}</b> <span>kcal · ${Math.round(sum('p'))} g de protéines</span></p><img alt="Photo du plat" data-img="${esc(e.id)}" class="plate" style="max-height:150px">
  <ul class="rows">${e.l.map((i,n)=>`<li><b>${esc(i.n)}</b><span>${Math.round(i.g*x)} g · ${k0(i.k*x)} kcal<button class="lk" data-a="mdel2" data-i="${n}" aria-label="Retirer ${esc(i.n)}">✕</button></span></li>`).join('')}</ul>
  <p class="s m">Ma portion était</p><div class="seg">${[[.75,'Plus petite'],[1,'Comme ça'],[1.3,'Plus grosse']].map(([v,t])=>`<button data-a="estx" data-v="${v}" aria-pressed="${x===v}">${t}</button>`).join('')}</div>
  <button class="btn sig" data-a="estok">Ajouter au repas</button>
  <label class="fl"><span>Un détail qui ne se voit pas ?</span><input id="estd" maxlength="200" placeholder="avec crème, cuit au beurre, resservi…" value="${esc(e.det)}"></label><button class="btn g" data-a="estre">Recalculer</button><button class="btn g" data-a="fback">Annuler</button>`);
 fillThumbs()}
ACT.estim=()=>estim(ML.d,ML.s,EST&&EST.id===mealId(ML.d,ML.s)?EST.det:'');
ACT.estx=a=>{EST.det=($('#estd')||{}).value||EST.det;EST.x=+a.dataset.v;estDraw()};
ACT.mdel2=a=>{EST.det=($('#estd')||{}).value||EST.det;EST.l.splice(+a.dataset.i,1);estDraw()};
ACT.estre=()=>estim(ML.d,ML.s,($('#estd')||{}).value||'');
/* une nouvelle estimation remplace l'ancienne de la photo, pas ce qui a été ajouté à la main */
ACT.estok=()=>{const x=EST.x,m=mealGet();m.items=m.items.filter(i=>!i.ph||i.ph!==m.phid);m.phid=uid('ph');
 EST.l.forEach(i=>m.items.push({n:i.n,g:Math.round(i.g*x),q:Math.round(i.g*x)+' g',k:Math.round(i.k*x),p:Math.round(i.p*x*10)/10,ph:m.phid}));m.at=Date.now();put(m);EST=null;closeSheet();render();toast('Repas ajouté.')};
/* clé */
function sheetKey(){const k=gKey();
 openSheet(`<h2>Kcal par photo, gratuit</h2><p class="m s">L'app utilise l'accès gratuit de Google. À faire une seule fois, 2 minutes.</p><ol class="tips"><li>Ouvre la page de Google et connecte-toi.</li><li>Touche « Créer une clé API » et copie-la.</li><li>Reviens ici et colle-la.</li></ol><a class="btn" style="text-decoration:none" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Ouvrir la page Google</a><label class="fl"><span>${k?'Nouvelle clé (une clé est déjà enregistrée)':'Ta clé'}</span><input id="gk" type="password" autocomplete="off" autocapitalize="off" spellcheck="false"></label><button class="btn sig" data-a="gsave">Tester et enregistrer</button>${k?'<button class="btn g" data-a="gdel">Supprimer la clé</button>':''}<p class="note">N'active jamais la facturation chez Google : sans elle, rien ne peut t'être débité. Tes photos de repas sont envoyées à Google pour l'analyse. La clé reste sur ce téléphone.</p>`)}
ACT.gkey=()=>sheetKey();
ACT.gdel=()=>{try{localStorage.removeItem(GK)}catch(e){}closeSheet();toast('Clé supprimée.')};
ACT.gsave=async()=>{const v=(($('#gk')||{}).value||'').trim();if(v.length<20||/\s/.test(v)){toast('Colle la clé entière.');return}
 toast('Test de la clé…');try{const r=await fetch(GURL+'models?pageSize=1',{headers:{'x-goog-api-key':v}});if(!r.ok){toast(r.status>=500?'Google ne répond pas, réessaie.':'Google refuse cette clé. Recopie-la en entier.');return}}catch(e){toast('Pas de connexion.');return}
 try{localStorage.setItem(GK,v)}catch(e){toast('Enregistrement impossible.');return}
 const m=S.logs[mealId(ML.d,ML.s)];if(m&&m.img&&!(m.items||[]).length)return estim(ML.d,ML.s);closeSheet();render();toast('C\'est prêt : prends ton plat en photo.')};
{const s=sheetBody;sheetBody=function(){s();if(S.set.body)$('#sb').insertAdjacentHTML('beforeend',`<button class="btn g" data-a="gkey">Kcal par photo : ${gKey()?'activé':'activer (gratuit)'}</button>`)}}
