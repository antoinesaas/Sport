"use strict";
/* ---------- courses : captures Apple Watch, lecture sur le téléphone, historique ---------- */
const IDB={db:null,open(){return this.db||(this.db=new Promise((ok,ko)=>{try{const r=indexedDB.open('coach-prepa-img',1);r.onupgradeneeded=()=>r.result.createObjectStore('img');r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)}catch(e){ko(e)}}))},
 async put(k,v){const d=await this.open();return new Promise((ok,ko)=>{const t=d.transaction('img','readwrite');t.objectStore('img').put(v,k);t.oncomplete=ok;t.onerror=()=>ko(t.error)})},
 async get(k){const d=await this.open();return new Promise((ok,ko)=>{const t=d.transaction('img').objectStore('img').get(k);t.onsuccess=()=>ok(t.result);t.onerror=()=>ko(t.error)})},
 async del(k){const d=await this.open();return new Promise(ok=>{const t=d.transaction('img','readwrite');t.objectStore('img').delete(k);t.oncomplete=ok;t.onerror=ok})}};
const MOIS_FR=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
function loadImg(f){return new Promise((ok,ko)=>{const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{ok(i);setTimeout(()=>URL.revokeObjectURL(u),1000)};i.onerror=ko;i.src=u})}
function toBlob(c,q){return new Promise(ok=>c.toBlob(ok,'image/jpeg',q))}
async function thumbOf(img){const w=Math.min(480,img.width),h=Math.round(img.height*w/img.width),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(img,0,0,w,h);return toBlob(c,.6)}
function ocrCanvas(img){const w=Math.min(1400,img.width),h=Math.round(img.height*w/img.width),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(img,0,0,w,h);
 const d=x.getImageData(0,0,w,h),p=d.data;let sum=0;for(let i=0;i<p.length;i+=16)sum+=p[i]+p[i+1]+p[i+2];const dark=sum/(p.length/16)/3<128;
 for(let i=0;i<p.length;i+=4){let g=Math.max(p[i],p[i+1],p[i+2]);if(dark)g=255-g;g=g<170?0:255;p[i]=p[i+1]=p[i+2]=g}x.putImageData(d,0,0);return c}
let TESS=null;
function loadTess(){return TESS||(TESS=new Promise((ok,ko)=>{if(window.Tesseract)return ok(window.Tesseract);const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';s.onload=()=>ok(window.Tesseract);s.onerror=()=>{TESS=null;ko(new Error('load'))};document.head.appendChild(s)}))}
function parseWatch(t){t=t.replace(/[’‘`´]/g,"'").replace(/[”“″]/g,'"').replace(/\s+/g,' ');const o={};
 const hms=[...t.matchAll(/\b(\d{1,2}):(\d{2}):(\d{2})\b/g)].map(m=>(+m[1])*60+(+m[2])+(+m[3])/60);if(hms[0])o.min=Math.round(hms[0]*10)/10;if(hms[1])o.elapsed=Math.round(hms[1]*10)/10;
 const km=[...t.matchAll(/(\d{1,3}[.,]\d{1,2})\s*KM\b(?!\s*\/)/gi)].map(m=>parseFloat(m[1].replace(',','.')));if(km.length)o.km=km.sort((a,b)=>b-a)[0];
 const hr=t.match(/(\d{2,3})\s*B\s?PM/i);if(hr)o.hr=+hr[1];
 const pa=t.match(/(\d{1,2})\s*'\s*(\d{2})\s*"?\s*\/\s*KM/i);if(pa)o.pace=(+pa[1])+(+pa[2])/60;
 const el=t.match(/D[ée]nivel[ée]\D{0,25}?(\d{1,4})\s*M\b/i)||t.match(/\b(\d{1,4})\s*M\b(?!\s*\/)/);if(el)o.elev=+el[1];
 const kc=t.match(/(\d{2,4})\s*KCAL/i);if(kc)o.kcal=+kc[1];
 const ca=t.match(/(\d{2,3})\s*PPM/i);if(ca)o.cad=+ca[1];
 const dt=t.match(/(\d{1,2})\s+(janvier|f[ée]vrier|mars|avril|mai|juin|juillet|ao[uû]t|septembre|octobre|novembre|d[ée]cembre)\s+(20\d\d)/i);
 if(dt){const mi=MOIS_FR.findIndex(m=>m.normalize('NFD').replace(/[̀-ͯ]/g,'')===dt[2].toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,''));if(mi>=0)o.date=`${dt[3]}-${pad(mi+1)}-${pad(+dt[1])}`}
 if(!o.min&&o.km&&o.pace)o.min=Math.round(o.km*o.pace*10)/10;
 if(/marche|randonn/i.test(t))o.kind='walk';else if(/course/i.test(t))o.kind='run';
 return o}
async function readCapLocal(inp){const f=inp.files&&inp.files[0];inp.value='';if(!f)return;const st=$('#capst');const say=x=>{if(st)st.textContent=x};
 try{say('Préparation de la capture…');const img=await loadImg(f);F.blob=await thumbOf(img);const pv=$('#cappv');if(pv){pv.src=URL.createObjectURL(F.blob);pv.hidden=false}
  say('Lecture des chiffres… (quelques secondes, la 1re fois un peu plus)');const T=await loadTess();
  const r=await T.recognize(ocrCanvas(img),'fra');const o=parseWatch(r.data.text||'');
  const set=(k,v)=>{if(v==null)return;F[k]=String(v);const e=document.querySelector(`[data-f="${k}"]`);if(e)e.value=F[k]};
  set('km',o.km!=null?fr(o.km):null);set('min',o.min!=null?fr(o.min):null);set('hr',o.hr);set('elev',o.elev);if(o.date)set('date',o.date);
  F.pace=o.pace||null;F.kcal=o.kcal||null;F.cad=o.cad||null;F.elapsed=o.elapsed||null;F.src='capture';
  if(o.kind&&document.querySelector('#kinds')){F.kind=o.kind;document.querySelectorAll('#kinds button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===o.kind))}
  const n=['km','min','hr'].filter(k=>o[k]!=null).length;say(n?`Capture lue : vérifie les chiffres avant d'enregistrer.`:`Je n'ai pas réussi à lire les chiffres. La capture est gardée : entre-les à la main.`)}
 catch(e){say(F.blob?'Lecture impossible (connexion internet nécessaire la 1re fois). La capture est gardée : entre les chiffres à la main.':'Image illisible.')}}
async function saveRunLog(base){const km=pn(F.km),mn=pn(F.min);
 const l={id:uid('r'),type:'run',date:F.date||base.date||today(),km,min:mn,hr:pn(F.hr),elev:pn(F.elev),kcal:F.kcal||null,cad:F.cad||null,elapsed:F.elapsed||null,kind:F.kind||base.kind||'run',src:F.src||'manuel',...base,at:Date.now()};
 if(F.blob){try{await IDB.put('img-'+l.id,F.blob);l.img=true}catch(e){}}put(l);return l}
const paceOf=r=>r.km&&r.min?r.min/r.km:null;
const runRow=r=>`<button class="rli" data-a="rundet" data-id="${esc(r.id)}">${r.img?`<img alt="" data-img="${esc(r.id)}">`:`<span class="rph">${esc((KIND[r.kind]||'Course').slice(0,1))}</span>`}<span class="rtx"><b>${r.km!=null?esc(nf(r.km,2))+' km':esc(KIND[r.kind]||'Course')}</b><span>${esc(cap(fmt(r.date)))} · ${esc(KIND[r.kind]||'Course')}</span><span>${r.min?Math.round(r.min)+' min · ':''}${paceOf(r)?pfmt(paceOf(r))+'/km':''}${r.hr?' · '+esc(r.hr)+' bpm':''}</span></span></button>`;
const runsSorted=()=>logs('run').sort((a,b)=>a.date<b.date?1:a.date>b.date?-1:(b.at||0)-(a.at||0));
function runsBlock(){const rs=runsSorted();
 return `<section class="sec"><div class="top"><h2>Mes courses</h2>${rs.length>2?`<button class="lk" data-a="allruns">Tout voir (${rs.length})</button>`:''}</div>${rs.length?`<div class="rl">${rs.slice(0,2).map(runRow).join('')}</div>`:`<p class="m s">Après une sortie, ajoute la capture du résumé Apple Watch avec « + Course ou marche » : les chiffres sont lus automatiquement.</p>`}</section>`}
const pfmt=p=>p?`${Math.floor(p)}'${pad(Math.round((p%1)*60)%60)}"`:'–';
function vRuns(){const rs=logs('run').sort((a,b)=>a.date<b.date?1:a.date>b.date?-1:(b.at||0)-(a.at||0));
 const run=rs.filter(r=>r.kind==='run'),tot=rs.reduce((s,r)=>s+(r.km||0),0),best=run.map(paceOf).filter(Boolean).sort((a,b)=>a-b)[0],lng=Math.max(0,...rs.map(r=>r.km||0));
 let h=`<h2>Toutes mes courses</h2>
 <div class="kpi"><div><small>Total</small><div class="num">${nf(tot)}</div><small>km sur ${rs.length} sortie${rs.length>1?'s':''}</small></div><div><small>Plus longue</small><div class="num">${nf(lng,2)}</div><small>km</small></div><div><small>Meilleure allure</small><div class="num">${pfmt(best)}</div><small>par km, en course</small></div><div><small>Dénivelé cumulé</small><div class="num">${nf(rs.reduce((s,r)=>s+(r.elev||0),0),0)}</div><small>mètres</small></div></div>`;
 if(!rs.length)h+=`<section class="card"><p>Aucune course pour l'instant.</p><p class="m s">Après une sortie, ouvre l'app Forme sur ton iPhone, fais une capture du résumé et ajoute-la ici : les chiffres sont lus automatiquement.</p><button class="btn sig" data-a="runlog">Ajouter une capture</button></section>`;
 else{const g={};rs.forEach(r=>{const k=r.date.slice(0,7);(g[k]=g[k]||[]).push(r)});
  h+=Object.entries(g).map(([k,l])=>{const[y,m]=k.split('-');return `<h2 class="sec" style="font-size:22px">${MOL[+m-1]} ${y} <span class="m s" style="font-family:Inter">· ${nf(l.reduce((x,r)=>x+(r.km||0),0),1)} km · ${l.length} sortie${l.length>1?'s':''}</span></h2><div class="rl" style="margin-top:8px">${l.map(runRow).join('')}</div>`}).join('')}
 return h}
async function fillThumbs(){for(const im of document.querySelectorAll('img[data-img]')){try{const b=await IDB.get('img-'+im.dataset.img);if(b)im.src=URL.createObjectURL(b)}catch(e){}}}
async function sheetRunDet(id){const r=S.logs[id];if(!r)return;const p=paceOf(r);
 openSheet(`<p class="m s">${esc(cap(fmt(r.date)))} · ${esc(KIND[r.kind]||'Course')}${r.src==='capture'?' · depuis une capture':''}</p><h2>${r.km!=null?esc(nf(r.km,2))+' km':'Sortie'}</h2>
 <ul class="rows">${[['Durée',r.min?mmss(r.min*60*60/60):null],['Temps écoulé',r.elapsed?mmss(r.elapsed*60):null],['Allure moyenne',p?pfmt(p)+' /km':null],['FC moyenne',r.hr?r.hr+' bpm':null],['Dénivelé',r.elev!=null?r.elev+' m':null],['Cadence',r.cad?r.cad+' ppm':null],['Calories actives',r.kcal?r.kcal+' kcal':null]].filter(x=>x[1]).map(([a,b])=>`<li><b>${a}</b><span>${esc(b)}</span></li>`).join('')}</ul>
 ${r.hr&&r.kind==='run'?`<p class="note">${r.hr>165?'Effort soutenu : pour une sortie d\'endurance, vise plutôt 140 à 155 bpm, quitte à marcher.':r.hr>=135?'Bonne zone d\'endurance.':'Effort très facile.'}</p>`:''}
 ${r.img?'<img id="detimg" alt="Capture Apple Watch" style="width:100%;border-radius:14px;margin-top:10px">':''}
 <button class="btn g" data-a="delrun" data-id="${esc(r.id)}">Supprimer cette course</button>`);
 if(r.img){try{const b=await IDB.get('img-'+id),e=$('#detimg');if(b&&e)e.src=URL.createObjectURL(b)}catch(e){}}}
ACT.allruns=()=>{openSheet(vRuns());fillThumbs()};
ACT.rundet=a=>sheetRunDet(a.dataset.id);
ACT.saverun=async()=>{const km=pn(F.km),mn=pn(F.min);if(!km&&!mn&&!F.blob){toast('Ajoute une capture, ou au moins la distance ou la durée.');return}await saveRunLog({});closeSheet();render();toast('Course enregistrée.')};
{const od=ACT.delrun;ACT.delrun=a=>{IDB.del('img-'+a.dataset.id);od(a)}}
document.addEventListener('change',e=>{if(e.target.matches('[data-cap]'))readCapLocal(e.target)});

/* les captures de plus de 90 jours sont supprimées, les chiffres restent */
(async()=>{try{const lim=addD(today(),-90);for(const r of logs('run')){if(r.img&&r.date<lim){await IDB.del('img-'+r.id);put({...r,img:false})}}}catch(e){}})();
