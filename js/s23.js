"use strict";
/* ---------- photo du plat → kcal, avec les modèles gratuits d'OpenRouter ----------
   Connexion sans copier de clé (OAuth PKCE). L'accès reste sur ce téléphone, hors des sauvegardes.
   Seuls des modèles à 0 $ sont appelés. */
const GK='coach-prepa-okey',gKey=()=>{try{return localStorage.getItem(GK)||''}catch(e){return ''}};
try{localStorage.removeItem('coach-prepa-gkey')}catch(e){}
const OR='https://openrouter.ai/api/v1/',ORM='coach-prepa-orm',ORD=['google/gemma-4-31b-it:free','google/gemma-4-26b-a4b-it:free','nvidia/nemotron-3.5-super-vl:free'];
/* la liste des modèles gratuits change souvent : on la relit une fois par jour */
async function freeModels(){let c=null;try{c=JSON.parse(localStorage.getItem(ORM)||'null')}catch(e){}
 if(c&&c.d===today()&&c.l.length)return c.l;
 try{const ab=new AbortController(),t=setTimeout(()=>ab.abort(),12000),r=await fetch(OR+'models',{signal:ab.signal});const j=await r.json();clearTimeout(t);
  const pr=id=>/gemma-4-31b/.test(id)?0:/qwen.*(vl|3\.[5-9])/.test(id)?1:/gemma/.test(id)?2:/vl|vision/.test(id)?3:4;
  const l=j.data.filter(m=>/:free$/.test(m.id)&&!/guard|safety|ocr|embed/i.test(m.id)&&m.pricing&&Number(m.pricing.prompt)===0&&Number(m.pricing.completion)===0&&m.architecture&&(m.architecture.input_modalities||[]).includes('image')&&(m.architecture.output_modalities||['text']).includes('text')).map(m=>m.id).sort((a,b)=>pr(a)-pr(b));
  if(l.length){try{localStorage.setItem(ORM,JSON.stringify({d:today(),l}))}catch(e){}return l}}catch(e){}
 return c&&c.l.length?c.l:ORD}
async function plateOf(img){const m=Math.min(1,1024/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*m);c.height=Math.round(img.height*m);c.getContext('2d').drawImage(img,0,0,c.width,c.height);return toBlob(c,.78)}
const b64=b=>new Promise((ok,ko)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=ko;r.readAsDataURL(b)});
async function askPlate(blob,det){const img=await b64(blob),t=`Tu es diététicien. Estime ce que contient cette assiette, le plus souvent un plat fait maison en France. Sers-toi de l'assiette et des couverts comme échelle pour les quantités. Compte aussi les matières grasses de cuisson et les sauces probables, dans l'aliment concerné. Donne 1 à 6 aliments, noms courts en français, avec les grammes, les kcal et les protéines en grammes pour la quantité visible. Réponds seulement avec ce JSON, sans texte autour : {"aliments":[{"nom":"Riz","grammes":200,"kcal":280,"proteines":6}]}. S'il n'y a pas de nourriture : {"aliments":[]}.${det?` Précision donnée par la personne sur le plat : ${JSON.stringify(det.slice(0,200))}.`:''}`;
 const rank={key:5,credit:5,policy:4,quota:3,srv:2,net:1};let last='net',info='';const fail=(k,d)=>{if(rank[k]>=rank[last]){last=k;info=d||info}};
 for(const m of [...(await freeModels()).slice(0,4),'openrouter/free']){const ab=new AbortController(),to=setTimeout(()=>ab.abort(),60000);
  try{const r=await fetch(OR+'chat/completions',{method:'POST',signal:ab.signal,headers:{'Content-Type':'application/json','Authorization':'Bearer '+gKey(),'X-Title':'Coach prepa'},body:JSON.stringify({model:m,max_tokens:4000,temperature:.2,messages:[{role:'user',content:[{type:'text',text:t},{type:'image_url',image_url:{url:'data:image/jpeg;base64,'+img}}]}]})});
   let j={};try{j=await r.json()}catch(e){}
   const er=j.error||(j.choices&&j.choices[0]&&j.choices[0].error);
   if(!r.ok||er){const c=r.ok?Number(er.code)||500:r.status,d=`${c} ${String((er&&er.message)||'').slice(0,160)}`;if(c===401){fail('key',d);break}if(c===402){fail('credit',d);break}fail(/data policy|privacy|guardrail/i.test(d)?'policy':c===429?'quota':'srv',d);continue}
   let x=null;try{x=pj(String(j.choices[0].message.content||'').replace(/<think>[\s\S]*?<\/think>/g,''))}catch(e){}
   if(Array.isArray(x))x={aliments:x};if(!x||!Array.isArray(x.aliments)){fail('srv','réponse illisible');continue}
   return x.aliments.map(a=>({n:String(a.nom||'').trim().slice(0,60),g:Math.round(+a.grammes||0),k:Math.round(+a.kcal||0),p:Math.round((+a.proteines||0)*10)/10})).filter(a=>a.n&&a.k>=0&&a.k<=4000&&a.g<=4000).slice(0,8)}
  catch(e){fail('net','');if(!navigator.onLine)break}finally{clearTimeout(to)}}
 const e=new Error(last);e.info=info;throw e}
const GERR={net:'Pas de réponse. Vérifie ta connexion et réessaie.',key:'La connexion à OpenRouter a expiré. Reconnecte-toi.',credit:'OpenRouter bloque ton compte pour une question de solde. Ne paie rien et envoie cet écran à Claude.',policy:'Il reste un réglage à activer chez OpenRouter : autorise les modèles gratuits dans la page Confidentialité, puis réessaie.',quota:'Les modèles gratuits sont occupés ou la limite du jour est atteinte. Réessaie dans quelques minutes, ta photo est gardée.',srv:'Aucun modèle gratuit n\'a réussi à répondre. Réessaie dans un instant.'};
let EST=null;
async function estim(d,s,det){ML={d,s};if(!gKey())return sheetKey();const id=mealId(d,s),me=EST={id,x:1,det:det||''};
 openSheet(`<h2>Analyse de la photo…</h2><img alt="Photo du plat" data-img="${esc(id)}" class="plate"><p class="m s">Quelques secondes.</p>`);fillThumbs();
 try{const b=await IDB.get('img-'+id);if(!b)throw new Error('img');me.l=await askPlate(b,det)}catch(e){me.err=GERR[e.message]||'Photo introuvable. Reprends-la.';me.key=e.message==='key';me.pol=e.message==='policy';me.info=e.info}
 if(EST!==me||!$('#sh').classList.contains('open'))return;estDraw()}
function estDraw(){const e=EST,x=e.x,sum=k=>(e.l||[]).reduce((a,i)=>a+i[k],0)*x;
 if(e.err)openSheet(`<h2>Pas d'estimation</h2><p class="m">${esc(e.err)}</p>${e.info?`<p class="s m">Détail : ${esc(e.info)}</p>`:''}${e.pol?'<a class="btn" style="text-decoration:none" href="https://openrouter.ai/settings/privacy" target="_blank" rel="noopener">Ouvrir le réglage</a>':''}${e.key?'<button class="btn sig" data-a="gkey">Me reconnecter</button>':'<button class="btn sig" data-a="estim">Réessayer</button>'}<button class="btn g" data-a="fback">Choisir dans la liste</button>`);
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
/* connexion */
const ORV='coach-prepa-orv',u64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
function sheetKey(){const k=gKey();
 openSheet(`<h2>Kcal par photo, gratuit</h2><p class="m s">Connecte-toi une fois à OpenRouter, un service qui donne accès à des IA gratuites. Aucune carte, aucune clé à copier.</p><button class="btn sig" data-a="orgo">${k?'Me reconnecter':'Me connecter'}</button>${k?'<button class="btn g" data-a="gdel">Me déconnecter</button>':''}<p class="note">N'ajoute jamais de crédits ni de carte : l'app n'utilise que des modèles gratuits. Tes photos de repas partent chez OpenRouter et ses partenaires, et certains modèles gratuits peuvent s'en servir pour s'entraîner. Photographie seulement l'assiette.</p><details><summary>J'ai un code ou une clé</summary><label class="fl"><span>Colle-le ici</span><input id="gk" type="password" autocomplete="off" autocapitalize="off" spellcheck="false"></label><button class="btn g" data-a="gsave">Valider</button></details>`)}
ACT.gkey=()=>sheetKey();
ACT.gdel=()=>{try{localStorage.removeItem(GK)}catch(e){}closeSheet();toast('Déconnecté.')};
ACT.orgo=async()=>{try{const v=u64(crypto.getRandomValues(new Uint8Array(48))),st=u64(crypto.getRandomValues(new Uint8Array(12))),c=u64(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)));
 localStorage.setItem(ORV,JSON.stringify({v,st,d:ML.d,s:ML.s,at:Date.now()}));
 location.href='https://openrouter.ai/auth?'+new URLSearchParams({callback_url:location.origin+'/',code_challenge:c,code_challenge_method:'S256',state:st,key_label:'Coach prepa',limit:'0.01',expiration:'never'})}catch(e){toast('Connexion impossible sur ce navigateur.')}};
function keyOk(k,w){try{localStorage.setItem(GK,k);localStorage.removeItem(ORV)}catch(e){toast('Enregistrement impossible.');return}
 if(w&&w.d)ML={d:w.d,s:w.s||slotNow()};const m=S.logs[mealId(ML.d,ML.s)];if(m&&m.img&&!(m.items||[]).length)return estim(ML.d,ML.s);closeSheet();TAB='today';render();toast('Connecté : prends ton plat en photo.')}
async function orCode(code){let w=null;try{w=JSON.parse(localStorage.getItem(ORV)||'null')}catch(e){}if(!w){toast('Relance la connexion depuis ce téléphone.');return}
 openSheet('<h2>Connexion…</h2>');try{const r=await fetch(OR+'auth/keys',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code,code_verifier:w.v,code_challenge_method:'S256'})}),j=await r.json();if(!r.ok||!j.key)throw new Error(r.status);keyOk(j.key,w)}
 catch(e){openSheet(`<h2>Connexion non terminée</h2><p class="m">Le code n'est plus valable ou la connexion a coupé.</p><p class="s m">Détail : ${esc(e.message)}</p><button class="btn sig" data-a="orgo">Recommencer</button>`)}}
ACT.gsave=async()=>{const v=(($('#gk')||{}).value||'').trim();if(v.length<8||/\s/.test(v)){toast('Colle le code entier.');return}
 if(!/^sk-or-/.test(v))return orCode(v);
 try{const r=await fetch(OR+'key',{headers:{Authorization:'Bearer '+v}});if(!r.ok){toast('Clé refusée.');return}}catch(e){toast('Pas de connexion.');return}keyOk(v)};
/* retour d'OpenRouter : ?code=… */
(()=>{const q=new URLSearchParams(location.search),c=q.get('code');if(!c)return;history.replaceState(null,'','/');let w=null;try{w=JSON.parse(localStorage.getItem(ORV)||'null')}catch(e){}
 setTimeout(()=>{if(w&&(!q.get('state')||q.get('state')===w.st))return orCode(c);
  /* ouvert dans Safari au lieu de l'app : on donne le code à recopier */
  openSheet(`<h2>Presque fini</h2><p class="m">Copie ce code, puis dans ton app : Réglages, Repas et poids, Kcal par photo, « J'ai un code ou une clé ». Il est valable 10 minutes.</p><p class="note" style="word-break:break-all">${esc(c)}</p><button class="btn sig" data-a="orcopy" data-c="${esc(c)}">Copier le code</button>`)},0)})();
ACT.orcopy=async a=>{try{await navigator.clipboard.writeText(a.dataset.c);toast('Code copié.')}catch(e){toast('Appuie longtemps sur le code pour le copier.')}};
{const s=sheetBody;sheetBody=function(){s();if(S.set.body)$('#sb').insertAdjacentHTML('beforeend',`<button class="btn g" data-a="gkey">Kcal par photo : ${gKey()?'activé':'activer (gratuit)'}</button>`)}}
