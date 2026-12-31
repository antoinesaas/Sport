"use strict";
/* ---------- lecteur de code-barres (sur le téléphone) + Open Food Facts ---------- */
let ZX=null,SC=null;
function loadZX(){return ZX||(ZX=new Promise((ok,ko)=>{const s=document.createElement('script');s.src='/vendor/zxing-reader.js';s.onload=()=>{try{ZXingWASM.prepareZXingModule({overrides:{locateFile:p=>p.endsWith('.wasm')?'/vendor/zxing_reader.wasm':p}});ok(ZXingWASM)}catch(e){ko(e)}};s.onerror=()=>{ZX=null;ko(new Error('zx'))};document.head.appendChild(s)}))}
const ZOPT={formats:['EAN13','EAN8','UPCA','UPCE'],tryHarder:true,tryRotate:true,maxNumberOfSymbols:1};
const eanOk=c=>{if(!/^(\d{8}|\d{12,13})$/.test(c))return false;const d=c.split('').map(Number),k=d.pop();return(10-d.reverse().reduce((a,x,i)=>a+x*(i%2?1:3),0)%10)%10===k};
async function readFrame(src,w,h){const Z=await loadZX(),m=Math.min(1,1280/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.round(w*m);c.height=Math.round(h*m);const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(src,0,0,c.width,c.height);const r=await Z.readBarcodes(x.getImageData(0,0,c.width,c.height),ZOPT);const t=r.map(y=>y.text).find(eanOk);return t||null}
async function openScan(){closeScan();SC={on:true};let e=$('#scan');if(!e){e=document.createElement('section');e.id='scan';e.className='ov';e.setAttribute('aria-label','Scanner un code-barres');document.body.appendChild(e)}
 e.innerHTML=`<div class="ovh"><strong>Code-barres</strong><button class="x" data-a="scx" aria-label="Fermer">×</button></div><div class="cam"><video playsinline muted autoplay></video><i></i></div><p class="m s" id="scst" style="text-align:center">Ouverture de l'appareil photo…</p><div class="acts"><label class="btn g file">Prendre le code en photo<input type="file" accept="image/*" capture="environment" data-bar></label><label class="fl"><span>Ou taper les chiffres</span><input id="scn" inputmode="numeric" maxlength="13" placeholder="3017620422003"></label></div>`;
 e.classList.add('open');document.body.style.overflow='hidden';const me=SC,say=t=>{const s=$('#scst');if(s)s.textContent=t};
 loadZX().catch(()=>say('Lecteur indisponible hors connexion la première fois.'));
 try{const st=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}}});if(SC!==me||!me.on){st.getTracks().forEach(t=>t.stop());return}
  me.st=st;const v=e.querySelector('video');v.srcObject=st;await v.play().catch(()=>{});say('Place le code-barres dans le cadre, à 15 cm environ.');
  while(SC===me&&me.on){if(v.videoWidth){let c=null;try{c=await readFrame(v,v.videoWidth,v.videoHeight)}catch(x){}if(SC!==me||!me.on)return;if(c&&c===me.last){try{navigator.vibrate&&navigator.vibrate(60)}catch(x){}closeScan();return gotCode(c)}me.last=c||me.last}await new Promise(r=>setTimeout(r,120))}}
 catch(x){if(SC===me)say('Appareil photo bloqué. Utilise « Prendre le code en photo » ou tape les chiffres.')}}
function closeScan(){if(SC){SC.on=false;if(SC.st)SC.st.getTracks().forEach(t=>t.stop());SC=null}const e=$('#scan');if(e){e.classList.remove('open');e.innerHTML=''}document.body.style.overflow=''}
ACT.scan=a=>{if(!a.dataset.k)ML={d:today(),s:slotNow()};closeSheet();openScan()};
ACT.scx=()=>{closeScan();render()};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&SC&&SC.st)closeScan()});
document.addEventListener('input',e=>{if(e.target.id==='scn'){const c=e.target.value.replace(/\D/g,'');if(c.length===13&&eanOk(c)){closeScan();gotCode(c)}}});
document.addEventListener('keydown',e=>{if(e.target.id==='scn'&&e.key==='Enter'){const c=e.target.value.replace(/\D/g,'');if(eanOk(c)){closeScan();gotCode(c)}else toast('Ce code n\'est pas complet ou contient une erreur.')}});
document.addEventListener('change',async e=>{if(!e.target.matches('[data-bar]'))return;const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;try{const i=await loadImg(f),c=await readFrame(i,i.width,i.height);if(c){closeScan();gotCode(c)}else toast('Code illisible. Approche-toi, bien à plat et net.')}catch(x){toast('Lecture impossible.')}});
function fromOFF(p,code){const n=p.nutriments||{},num=v=>{const x=Number(v);return isFinite(x)&&v!=null&&v!==''?x:null};let k=num(n['energy-kcal_100g']);if(k==null){const j=num(n['energy-kj_100g'])??num(n.energy_100g);if(j!=null)k=j/4.184}
 const nm=[p.product_name_fr||p.product_name,String(p.brands||'').split(',')[0]].map(x=>String(x||'').trim()).filter(Boolean),w=num(p.serving_quantity);
 return{n:(nm.length>1&&!norm(nm[0]).includes(norm(nm[1]))?nm.join(', '):nm[0]||'Produit '+code).slice(0,60),k,p:num(n.proteins_100g)||0,w:w>0&&w<=1000?w:100,code}}
async function gotCode(c){const id='c'+c;if(MYF[id])return sheetFood(id,MYF[id]);
 openSheet('<h2>Recherche du produit…</h2><p class="m s">Dans la base libre Open Food Facts.</p>');
 try{const ab=new AbortController(),t=setTimeout(()=>ab.abort(),12000),r=await fetch(`https://world.openfoodfacts.org/api/v2/product/${c}.json?fields=product_name,product_name_fr,brands,nutriments,serving_quantity`,{signal:ab.signal});clearTimeout(t);
  if(r.status!==404&&!r.ok)throw new Error('http');const j=await r.json();if(!j.product||j.status===0)return sheetNew(c);
  const f=fromOFF(j.product,c);if(f.k==null||f.k>950)return sheetNew(c,f.n);MYF[id]=f;myfSave();sheetFood(id,f)}
 catch(e){openSheet(`<h2>Pas de réponse</h2><p class="m">La base de produits ne répond pas. Vérifie ta connexion.</p><button class="btn sig" data-a="rescan" data-c="${c}">Réessayer</button><button class="btn g" data-a="bylabel" data-c="${c}">Recopier l'étiquette</button><button class="btn g" data-a="fback">Choisir dans la liste</button>`)}}
ACT.rescan=a=>gotCode(a.dataset.c);ACT.bylabel=a=>sheetNew(a.dataset.c);
/* ---------- Progrès : bien-être sur 7 jours ---------- */
function wellCard(){const t=today(),ss=logs('session').filter(s=>diffD(s.date,t)<7&&diffD(s.date,t)>=0),av=k=>{const l=ss.filter(s=>s[k]);return l.length?l.reduce((a,s)=>a+s[k],0)/l.length:null},sl=av('sleep'),en=av('energy'),w=weights(),wk=week7(),ok=bodyOk()&&!S.set.mealOff;
 if(!w.length&&sl==null&&!ok)return '';
 const last=w[w.length-1],ref=last&&w.slice().reverse().find(x=>diffD(x.date,last.date)>=12),dl=ref?last.kg-ref.kg:null;
 let h=`<section class="card"><h2>Bien-être</h2><p class="m s">Sur les 7 derniers jours.</p><ul class="rows">`;
 if(ok)h+=`<li><b>Je mange assez ?</b><span>${wk.v?`${VTX[wk.v][0]} · ${k0(wk.k)} sur ${k0(wk.n)} kcal`:`${wk.l.length} jour${wk.l.length>1?'s':''} noté${wk.l.length>1?'s':''} sur 3`}</span></li>`+(wk.v?`<li><b>Protéines</b><span>${Math.round(wk.p)} g par jour, vise ${Math.round(kgOf()*1.6)} g</span></li>`:'');
 if(sl!=null)h+=`<li><b>Sommeil</b><span>${nf(sl,1)} h par nuit</span></li>`;if(en!=null)h+=`<li><b>Énergie</b><span>${nf(en,1)} sur 5</span></li>`;
 if(last)h+=`<li><b>Poids</b><span>${nf(last.kg,1)} kg${dl!=null?` · ${Math.abs(dl)<.3?'stable':(dl>0?'+':'−')+nf(Math.abs(dl),1)+' kg'} depuis le ${esc(fmt(ref.date))}`:''}</span></li>`;
 h+='</ul>';if(ok)h+=`<p class="note">${wk.v?VTX[wk.v][1]:'Le verdict arrive après 3 jours avec au moins 2 repas notés.'}</p>`;
 if(w.length>1)h+='<div class="fig" id="wch" style="min-height:160px"><svg></svg></div>';
 return h+`<button class="btn g" data-a="wsheet">Noter mon poids</button></section>`}
{const v=vProg;vProg=function(){const h=v(),i=h.indexOf('<section');return h.slice(0,i)+wellCard()+h.slice(i)}}
{const d=drawCharts;drawCharts=function(){d();const c=$('#wch'),w=weights();if(c&&w.length>1){const y=w.map(x=>x.kg);lineChart(c,[{c:'var(--k)',u:' kg',df:1,pts:w.map(x=>({x:diffD(w[0].date,x.date),y:x.kg})),fx:x=>fmt(addD(w[0].date,Math.round(x)))}],Math.ceil(Math.max(...y)+1),Math.floor(Math.min(...y)-1))}}}
