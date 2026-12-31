"use strict";
/* ---------- repas : code-barres, photo du plat, portions ; poids du matin ---------- */
/* [nom, groupe, portion normale (g), kcal/100 g, protéines/100 g, unité si on compte à la pièce]
   Valeurs moyennes, arrondies : le but est de savoir si on mange assez, pas de viser au gramme. */
const FOODS=[
['Pâtes cuites','Féculents',250,150,5.5],['Riz cuit','Féculents',220,140,3],['Semoule cuite','Féculents',200,150,5],['Pommes de terre','Féculents',250,80,2],['Purée','Féculents',250,95,2],['Frites','Féculents',150,290,3.5],['Spätzle','Féculents',220,165,6],['Lentilles cuites','Féculents',200,115,9],['Baguette','Féculents',60,275,9],['Pain complet','Féculents',40,245,9,'tranche'],['Pain de mie','Féculents',30,270,8,'tranche'],
['Poulet, dinde','Viande, poisson, œufs',130,150,28],['Steak haché','Viande, poisson, œufs',125,210,24],['Bœuf','Viande, poisson, œufs',150,190,27],['Porc','Viande, poisson, œufs',150,220,26],['Saucisse, knack','Viande, poisson, œufs',60,290,13,'pièce'],['Jambon','Viande, poisson, œufs',40,115,20,'tranche'],['Lardons','Viande, poisson, œufs',50,280,16],['Saumon','Viande, poisson, œufs',130,200,21],['Poisson blanc','Viande, poisson, œufs',150,95,20],['Thon en boîte','Viande, poisson, œufs',100,115,26],['Œuf','Viande, poisson, œufs',55,145,12.5,'œuf'],['Tofu','Viande, poisson, œufs',120,140,14],['Nuggets','Viande, poisson, œufs',20,250,14,'pièce'],['Poisson pané','Viande, poisson, œufs',60,210,12,'pièce'],
['Pâtes bolognaise','Plats',400,140,7],['Pâtes carbonara','Plats',380,195,8],['Lasagnes','Plats',350,145,8],['Pizza','Plats',400,250,10.5],['Tarte flambée (flammekueche)','Plats',300,265,8],['Burger','Plats',220,250,12.5,'burger'],['Kebab','Plats',350,215,10,'kebab'],['Tacos français','Plats',400,225,10,'tacos'],['Sandwich','Plats',220,235,10,'sandwich'],['Croque-monsieur','Plats',150,265,13,'pièce'],['Wrap','Plats',220,205,9.5,'wrap'],['Quiche','Plats',180,260,9.5],['Gratin dauphinois','Plats',250,130,3.5],['Choucroute garnie','Plats',500,120,6.5],['Couscous','Plats',500,130,7],['Curry de poulet et riz','Plats',450,140,8],['Riz cantonais','Plats',300,165,5.5],['Sushis','Plats',30,150,6,'pièce'],['Raclette (plat complet)','Plats',500,190,10],['Fondue','Plats',350,260,13],['Omelette','Plats',150,170,11.5],['Soupe','Plats',300,40,1.2],['Salade composée','Plats',300,130,6],['Hachis parmentier','Plats',350,130,6.5],['Poke bowl','Plats',450,140,7],
['Légumes cuits','Légumes',200,40,2],['Salade verte','Légumes',60,15,1.3],['Crudités','Légumes',150,30,1],['Avocat','Légumes',70,170,1.8,'demi'],
['Banane','Fruits',120,90,1.1,'banane'],['Pomme','Fruits',150,53,.3,'pomme'],['Orange','Fruits',150,47,.9,'orange'],['Clémentine','Fruits',60,47,.8,'pièce'],['Fruits secs','Fruits',40,290,2.5],['Compote','Fruits',100,70,.3,'pot'],
['Céréales','Petit-déj, laitages',60,390,8],['Flocons d\'avoine','Petit-déj, laitages',60,370,13],['Muesli','Petit-déj, laitages',60,400,9],['Lait demi-écrémé','Petit-déj, laitages',250,46,3.3],['Yaourt nature','Petit-déj, laitages',125,60,4,'pot'],['Yaourt aux fruits','Petit-déj, laitages',125,95,3.5,'pot'],['Skyr','Petit-déj, laitages',150,62,10.5],['Fromage blanc','Petit-déj, laitages',150,75,7.5],['Fromage','Petit-déj, laitages',35,360,24],['Croissant','Petit-déj, laitages',55,410,8,'croissant'],['Pain au chocolat','Petit-déj, laitages',65,415,7.5,'pièce'],['Confiture, miel','Petit-déj, laitages',20,270,.4],['Pâte à tartiner','Petit-déj, laitages',25,540,6],['Beurre','Petit-déj, laitages',12,745,.7],
['Beurre de cacahuète','En-cas',25,600,25],['Amandes, noix','En-cas',30,620,20],['Barre protéinée','En-cas',55,370,33,'barre'],['Whey (avec de l\'eau)','En-cas',30,385,78,'dose'],['Chocolat','En-cas',25,550,6],['Biscuits','En-cas',12,480,6,'biscuit'],['Bredele','En-cas',12,470,7,'pièce'],['Gâteau, brioche','En-cas',80,370,6.5],['Kougelhopf','En-cas',80,350,8],['Chips','En-cas',40,535,6],['Glace','En-cas',100,200,3.5],['Crêpe sucrée','En-cas',70,230,5.5,'crêpe'],['Bretzel','En-cas',90,290,8,'bretzel'],
['Huile, vinaigrette','Sauces',12,750,0],['Mayonnaise','Sauces',15,700,1],['Ketchup','Sauces',20,105,1.2],['Crème fraîche','Sauces',30,290,2.3],['Fromage râpé','Sauces',30,370,27],
['Jus de fruits','Boissons',200,45,.5],['Soda','Boissons',330,42,0,'canette'],['Chocolat chaud','Boissons',250,80,3.5],['Bière','Boissons',330,43,.4],['Boisson de l\'effort','Boissons',500,25,0]].map(([n,g,w,k,p,u])=>({n,g,w,k,p,u}));
const SLOTS=[['m','Petit-déj'],['d','Déjeuner'],['g','Goûter'],['s','Dîner']];
const slotNow=()=>{const h=new Date().getHours()+new Date().getMinutes()/60;return h<10.5?'m':h<15?'d':h<18.5?'g':'s'};
const slotN=s=>(SLOTS.find(x=>x[0]===s)||['','Repas'])[1];
const FKEY='coach-prepa-foods';let MYF={};try{MYF=JSON.parse(localStorage.getItem(FKEY)||'{}')}catch(e){}
const myfSave=()=>{try{localStorage.setItem(FKEY,JSON.stringify(MYF))}catch(e){}};
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe');
const mealId=(d,s)=>`m-${d}-${s}`,mealsOn=d=>SLOTS.map(([s])=>S.logs[mealId(d,s)]).filter(Boolean);
const mSum=(m,k)=>(m.items||[]).reduce((a,x)=>a+(x[k]||0),0),dSum=(d,k)=>mealsOn(d).reduce((a,m)=>a+mSum(m,k),0);
const weights=()=>logs('weight').sort((a,b)=>a.date<b.date?-1:1);
const kgOf=()=>{const w=weights();return w.length?w[w.length-1].kg:(S.set.body&&S.set.body.kg)||0};
const bodyOk=()=>S.set.body&&S.set.body.h&&S.set.body.age&&kgOf();
/* besoins du jour : métabolisme (Mifflin-St Jeor) × vie courante, + ce que coûte l'activité */
function actParts(d){const kg=kgOf(),t=today(),rs=runsOn(d),s=sessOn(d),o=[],add=(n,k,src)=>{if(k>0)o.push({n,k,src})};
 const per={run:.14,walk:.045,ruck:.07},cost=(kind,km,min)=>km?km*kg*({run:.95,walk:.5,ruck:.65}[kind]||.7):(min||0)*kg*(per[kind]||.1);
 for(const r of rs)add(`${KIND[r.kind]||'Course'}${r.km?' '+nf(r.km,2)+' km':r.min?' '+Math.round(r.min)+' min':''}`,r.kcal||cost(r.kind,r.km,r.min),r.kcal?'mesuré par ta montre':'estimé');
 for(const f of freeOn(d))add(`${f.act||'Séance libre'}${f.min?' '+Math.round(f.min)+' min':''}`,(f.min||40)*kg*(f.act==='Vélo'?.09:.07),'estimé');
 /* muscu : durée réelle si elle est plausible (sinon 55 min) et ressenti, soit environ 4,3 / 5 / 6,1 MET */
 const RK={facile:.055,ok:.07,dur:.09},est=(pl,res,min,rpe)=>{let x=['B','D','T'].includes(pl.key)?(min>=20&&min<=150?min:55)*kg*(RK[rpe]||.07):0;if(!rs.length)for(const b of pl.B){const mn=res?(typeof res[b.id]==='number'?res[b.id]:0):b.t==='run'?b.min:b.t==='iv'?b.steps.reduce((a,z)=>a+z.s,0)/60:0;if(['run','int','wu','cd'].includes(b.id))x+=mn*kg*.13;else if(b.id==='walk')x+=mn*kg*.045;else if(b.id==='ruck')x+=mn*kg*.07}return x};
 if(s){const pl=plan(d);if(pl)add(pl.title,s.manual&&!rs.length?est(pl,null,0,s.rpe):est(pl,s.res||{},s.min,s.rpe),'estimé')}
 else if(d===t&&!altOn(d).length){const pl=plan(d);if(pl&&pl.key!=='R')add(pl.title,est(pl,null),'prévu, pas encore fait')}
 return o}
const actKcal=d=>Math.min(3000,actParts(d).reduce((a,x)=>a+x.k,0));
const baseK=()=>{const b=S.set.body;return(10*kgOf()+6.25*b.h-5*b.age+(b.f?-161:5))*1.45};
const need=d=>Math.round((baseK()+actKcal(d))/50)*50;
ACT.needs=()=>{const d=today(),p=actParts(d),k=dSum(d,'k');openSheet(`<h2>Ton besoin aujourd'hui</h2><p class="kc"><b>${k0(need(d))}</b> <span>kcal environ</span></p><ul class="rows"><li><b>Ton corps et ta journée</b><span>${k0(baseK())} kcal</span></li>${p.map(x=>`<li><b>${esc(x.n)}<br><small class="m">${esc(x.src)}</small></b><span>+ ${k0(x.k)} kcal</span></li>`).join('')}<li><b>Déjà mangé</b><span>${k0(k)} kcal</span></li></ul>${p.length?'':'<p class="m s">Aucune activité comptée aujourd\'hui.</p>'}<p class="note">Chaque séance, course ou activité que tu enregistres est ajoutée toute seule. C'est une estimation, à 10 ou 15 % près.</p>`)};
const k0=n=>nf(Math.round(n/10)*10,0);
/* une journée compte dans la moyenne si au moins 2 repas sont notés */
const fullDay=d=>mealsOn(d).filter(m=>mSum(m,'k')>0).length>=2;
function week7(){const t=today(),l=[];for(let i=7;i>=1;i--){const d=addD(t,-i);if(fullDay(d))l.push({d,k:dSum(d,'k'),p:dSum(d,'p'),n:need(d)})}
 if(l.length<3)return{l};const a=x=>l.reduce((s,y)=>s+y[x],0)/l.length,r=a('k')/a('n');return{l,k:a('k'),n:a('n'),p:a('p'),r,v:r<.88?'low':r>1.15?'high':'ok'}}
const VTX={low:['Pas assez','Tu manges moins que ce que tu dépenses. Ajoute un vrai goûter ou une plus grosse part de féculents.'],ok:['Assez','Tes repas couvrent ton entraînement. Continue comme ça.'],high:['Plus que tes besoins','Rien de grave si ton poids est stable : c\'est sa tendance qui tranche.']};
function mealCard(){if(S.set.mealOff)return '';const d=today();
 if(!bodyOk())return `<section class="card"><h2>Repas</h2><p class="m s">Scanne tes produits ou choisis dans la liste, et vois si tu manges assez pour ton entraînement.</p><button class="btn" data-a="bodyset">Activer (10 secondes)</button></section>`;
 const k=dSum(d,'k'),p=dSum(d,'p'),n=need(d),kg=kgOf(),w=weights(),wt=w[w.length-1],l=n-k,todo=mealsOn(d).filter(m=>m.img&&!(m.items||[]).length);
 const msg=!k?'Rien de noté pour l\'instant.':l>n*.1?`Encore environ ${k0(l)} kcal à manger.`:l>-n*.15?'Tu as assez mangé aujourd\'hui.':'Au-dessus de tes besoins du jour. Sur une seule journée, ça ne compte pas.';
 return `<section class="card" id="meals"><div class="top"><h2>Repas</h2><button class="lk" data-a="wsheet">${wt?`${nf(wt.kg,1)} kg · ${esc(fmt(wt.date))}`:'Noter mon poids'}</button></div>
 <p class="kc"><b>${k0(k)}</b> <span>sur ${k0(n)} kcal environ</span><button class="lk" data-a="needs">Détail</button></p><div class="bar"><i style="width:${Math.min(100,k/n*100)}%"></i></div><p class="s">${msg} <span class="m">Protéines : ${Math.round(p)} g sur ${Math.round(kg*1.6)} g.</span></p>
 ${todo.map(m=>`<button class="lk" style="margin:2px 0 6px" data-a="meal" data-s="${m.slot}">Photo à compléter : ${esc(slotN(m.slot).toLowerCase())}</button>`).join('')}
 <div class="slots">${SLOTS.map(([s,t])=>{const m=S.logs[mealId(d,s)],v=m?mSum(m,'k'):0;return `<button data-a="meal" data-s="${s}" class="${v?'on':''}">${t}<b>${v?k0(v):'+'}</b></button>`}).join('')}</div>
 <div class="duo" style="margin-top:10px"><button class="btn" data-a="scan">Scanner</button><label class="btn g file">Photo du plat<input type="file" accept="image/*" capture="environment" data-plate></label></div></section>`}
{const v=vToday;vToday=function(){const h=v(),i=h.indexOf('<section class="card"><h2>Coach</h2>'),c=mealCard();return i>=0?h.slice(0,i)+c+h.slice(i):h+c}}
/* réglage : taille, âge, poids */
function sheetBody(){const b=S.set.body||{},on=!S.set.mealOff;
 openSheet(`<h2>Repas et poids</h2><p class="m s">Sert à estimer ce que tu dépenses. Reste sur ton téléphone.</p><div class="g3"><label class="fl"><span>Taille (cm)</span><input id="bh" inputmode="numeric" value="${b.h||''}"></label><label class="fl"><span>Poids (kg)</span><input id="bk" inputmode="decimal" value="${kgOf()?fr(kgOf()):''}"></label><label class="fl"><span>Âge</span><input id="ba" inputmode="numeric" value="${b.age||''}"></label></div><div class="seg" id="bs"><button data-a="bsex" data-v="0" aria-pressed="${!b.f}">Homme</button><button data-a="bsex" data-v="1" aria-pressed="${!!b.f}">Femme</button></div><button class="btn sig" data-a="bodysave">Enregistrer</button>${b.h?`<button class="btn g" data-a="mealoff">${on?'Masquer les repas':'Afficher les repas'}</button>`:''}`)}
ACT.bodyset=()=>sheetBody();
ACT.bsex=a=>document.querySelectorAll('#bs button').forEach(b=>b.setAttribute('aria-pressed',b===a));
ACT.bodysave=()=>{const h=pn($('#bh').value),kg=pn($('#bk').value),age=pn($('#ba').value);if(!(h>=120&&h<=230&&kg>=35&&kg<=200&&age>=14&&age<=100)){toast('Vérifie : taille en cm, poids en kg, âge.');return}
 const f=$('#bs [aria-pressed=true]').dataset.v==='1',old=kgOf();S.set.body={h,kg,age,f};S.set.mealOff=false;putSet();if(kg!==old&&weights().length)saveW(kg,today());closeSheet();render();toast('C\'est prêt.')};
ACT.mealoff=()=>{S.set.mealOff=!S.set.mealOff;putSet();closeSheet();render()};
{const s=sheetSet;sheetSet=function(){s();const h=[...document.querySelectorAll('#sb h2')].find(x=>x.textContent==='Sauvegarde');if(h)h.insertAdjacentHTML('beforebegin','<button class="btn g" data-a="bodyset">Repas et poids</button>')}}
/* poids */
const saveW=(kg,d)=>put({id:'w-'+d,type:'weight',date:d,kg:Math.round(kg*10)/10,at:Date.now()});
function sheetW(){F={kg:kgOf()?fr(kgOf()):'',date:today()};const w=weights();
 openSheet(`<h2>Poids</h2><p class="m s">Le matin au réveil, après les toilettes, avant de manger. Une à trois fois par semaine suffit.</p><div class="g2"><label class="fl"><span>Poids (kg)</span><input data-f="kg" inputmode="decimal" value="${esc(F.kg)}"></label><label class="fl"><span>Date</span><input type="date" data-f="date" value="${F.date}"></label></div><button class="btn sig" data-a="wsave">Enregistrer</button>${w.length?`<ul class="rows">${w.slice(-8).reverse().map(x=>`<li><b>${esc(cap(fmt(x.date)))}</b><span>${nf(x.kg,1)} kg<button class="lk" data-a="wdel" data-id="${esc(x.id)}">Supprimer</button></span></li>`).join('')}</ul>`:''}`)}
ACT.wsheet=()=>sheetW();ACT.wdel=a=>{del(a.dataset.id);render();sheetW()};
ACT.wsave=()=>{const kg=pn(F.kg);if(!(kg>=35&&kg<=200)||!F.date||F.date>today()){toast('Vérifie le poids et la date.');return}saveW(kg,F.date);closeSheet();render();toast('Poids enregistré.')};
/* feuille d'un repas */
let ML={d:'',s:''};
function sheetMeal(d,s){ML={d:d||today(),s:s||slotNow()};const m=S.logs[mealId(ML.d,ML.s)]||{items:[]};
 openSheet(`<h2>${esc(slotN(ML.s))}</h2><p class="m s">${ML.d===today()?'Aujourd\'hui':esc(cap(fmt(ML.d)))}</p><div class="seg">${SLOTS.map(([k,t])=>`<button data-a="mslot" data-v="${k}" aria-pressed="${k===ML.s}">${t}</button>`).join('')}</div>
 ${m.img?`<img alt="Photo du plat" data-img="${esc(m.id)}" class="plate"><button class="btn sig" data-a="estim">${m.items.length?'Estimer à nouveau avec la photo':'Calculer les kcal de la photo'}</button>`:''}
 ${m.items.length?`<ul class="rows">${m.items.map((x,i)=>`<li><b>${esc(x.n)}</b><span>${esc(x.q)} · ${k0(x.k)} kcal<button class="lk" data-a="mdel" data-i="${i}" aria-label="Retirer ${esc(x.n)}">✕</button></span></li>`).join('')}<li><b>Total</b><span>${k0(mSum(m,'k'))} kcal · ${Math.round(mSum(m,'p'))} g de protéines</span></li></ul><button class="btn sig" data-a="shclose2">Terminé</button>`:''}
 <div class="duo" style="margin-top:10px"><button class="btn" data-a="scan" data-k="1">Scanner</button><label class="btn g file">${m.img?'Changer la photo':'Photo du plat'}<input type="file" accept="image/*" capture="environment" data-plate="1"></label></div>
 <label class="fl"><span>Chercher un aliment</span><input id="mq" type="search" autocomplete="off" placeholder="pâtes, poulet, kebab…"></label><div id="mres">${foodList('')}</div>`);fillThumbs()}
const freqF=()=>{const c={};for(const m of logs('meal'))for(const x of m.items||[])if(x.f){const o=c[x.f]=c[x.f]||{n:0,at:0};o.n++;o.at=Math.max(o.at,m.at||0)}return Object.entries(c).sort((a,b)=>b[1].n-a[1].n||b[1].at-a[1].at).map(x=>x[0])};
const getF=id=>MYF[id]||FOODS.find(f=>f.n===id);
const fBtn=(id,f)=>`<button data-a="food" data-id="${esc(id)}">${esc(f.n)}</button>`;
function foodList(q){const n=norm(q).trim(),mine=Object.entries(MYF).map(([id,f])=>[id,f]);
 if(n){const l=[...mine,...FOODS.map(f=>[f.n,f])].map(([id,f])=>{const x=norm(f.n);return[id,f,x.startsWith(n)?0:n.split(/\s+/).every(w=>(' '+x).includes(' '+w))?1:n.split(/\s+/).every(w=>x.includes(w))?2:n.length>3&&norm(f.g||'').includes(n)?3:9]}).filter(x=>x[2]<9).sort((a,b)=>a[2]-b[2]).slice(0,24);return `<div class="chips">${l.map(([id,f])=>fBtn(id,f)).join('')}<button data-a="newfood">+ Autre plat</button></div>`}
 const fr8=freqF().map(id=>[id,getF(id)]).filter(x=>x[1]).slice(0,8),g={};FOODS.forEach(f=>(g[f.g]=g[f.g]||[]).push(f));
 const prev=S.logs[mealId(addD(ML.d,-1),ML.s)],emp=!((S.logs[mealId(ML.d,ML.s)]||{}).items||[]).length;
 return (emp&&prev&&(prev.items||[]).length?`<button class="btn g" data-a="msame">Comme hier (${k0(mSum(prev,'k'))} kcal)</button>`:'')+(fr8.length?`<p class="s m gh">Tes habituels</p><div class="chips">${fr8.map(([id,f])=>fBtn(id,f)).join('')}</div>`:'')+Object.entries(g).map(([t,l])=>`<details><summary>${esc(t)}</summary><div class="chips">${l.map(f=>fBtn(f.n,f)).join('')}</div></details>`).join('')+`<button class="btn g" data-a="newfood">+ Autre plat</button>`}
document.addEventListener('input',e=>{if(e.target.id==='mq')$('#mres').innerHTML=foodList(e.target.value);if(e.target.id==='fg'){FD.g=pn(e.target.value)||0;fdUp()}});
function mealGet(){const id=mealId(ML.d,ML.s);return S.logs[id]?clone(S.logs[id]):{id,type:'meal',date:ML.d,slot:ML.s,items:[],at:Date.now()}}
ACT.meal=a=>sheetMeal(a.dataset.d||today(),a.dataset.s);
ACT.mslot=a=>sheetMeal(ML.d,a.dataset.v);
ACT.shclose2=()=>{closeSheet();render()};
ACT.mdel=a=>{const m=mealGet();m.items.splice(+a.dataset.i,1);if(!m.items.length&&!m.img)del(m.id);else put(m);sheetMeal(ML.d,ML.s)};
ACT.msame=()=>{const p=S.logs[mealId(addD(ML.d,-1),ML.s)],m=mealGet();if(!p)return;m.items=clone(p.items);m.at=Date.now();put(m);sheetMeal(ML.d,ML.s)};
{const c=ACT.shclose;ACT.shclose=a=>{c(a);if(TAB==='today'||TAB==='prog')render()}}
/* choix de la quantité */
let FD=null;
/* repères visuels : la main et l'assiette */
const HINT={'Féculents':['1 poing fermé','1 poing et demi','plus de 2 poings'],'Légumes':['1 poing fermé','1 poing et demi','plus de 2 poings'],'Viande, poisson, œufs':['ta paume, sans les doigts','ta paume, bien épaisse','toute ta main'],'Plats':['demi-assiette','une assiette','assiette pleine ou resservi'],'Petit-déj, laitages':['petit bol ou fine couche','portion habituelle','grand bol ou double'],'En-cas':['quelques bouchées','une poignée ou une part','grosse part'],'Sauces':['un filet','1 à 2 cuillères à soupe','3 cuillères ou plus'],'Boissons':['petit verre','grand verre','très grand verre'],'Fruits':['un petit','une portion','une grosse portion']};
function sheetFood(id,f){FD={id,f,g:f.w,q:''};
 const opt=f.u?[1,2,3,4].map(n=>[n+(n>1&&!/[sx]$|^demi$/.test(f.u)?` ${f.u}s`:` ${f.u}`),f.w*n]):f.code?[...(f.w!==100?[['1 portion',f.w]]:[]),['50 g',50],['100 g',100],['200 g',200]].slice(0,4):[['Petite',f.w*.65],['Normale',f.w],['Grosse',f.w*1.5]];
 openSheet(`<p class="m s">${esc(slotN(ML.s))}</p><h2>${esc(f.n)}</h2><p class="m s">${nf(f.k,0)} kcal pour 100 g${f.p!=null?` · ${nf(f.p,1)} g de protéines`:''}</p><div class="qtys${!f.u&&!f.code?' one':''}">${opt.map(([t,g],i)=>`<button data-a="fadd" data-g="${Math.round(g)}" data-q="${esc(t)}"><b>${esc(t)}</b>${!f.u&&!f.code&&HINT[f.g]?`<span class="hn">${esc(HINT[f.g][i])}</span>`:''}<span>${Math.round(g/5)*5} g · ${k0(g*f.k/100)} kcal</span></button>`).join('')}</div>
 <label class="fl"><span>Ou la quantité exacte (g ou ml)</span><input id="fg" inputmode="decimal" placeholder="${Math.round(f.w)}"></label><button class="btn sig" data-a="fadd" data-x="1" id="fb" disabled>Ajouter</button><button class="btn g" data-a="fback">Retour</button>${MYF[id]?`<button class="lk" data-a="fdrop">Retirer de mes aliments</button>`:''}`)}
const fdUp=()=>{const b=$('#fb');if(!b)return;b.disabled=!FD.g;b.textContent=FD.g?`Ajouter ${k0(FD.g*FD.f.k/100)} kcal`:'Ajouter'};
ACT.food=a=>{const f=getF(a.dataset.id);if(f)sheetFood(a.dataset.id,f)};
ACT.fback=()=>sheetMeal(ML.d,ML.s);
ACT.fdrop=()=>{delete MYF[FD.id];myfSave();sheetMeal(ML.d,ML.s)};
ACT.fadd=a=>{const x=a.dataset.x,g=x?FD.g:+a.dataset.g,f=FD.f;if(!g||g>5000)return;const m=mealGet();m.items.push({f:FD.id,n:f.n,g,q:x?`${nf(g,0)} g`:a.dataset.q,k:Math.round(g*f.k/100),p:Math.round(g*(f.p||0)/10)/10});m.at=Date.now();put(m);sheetMeal(ML.d,ML.s);toast(`${f.n} ajouté.`)};
/* aliment absent : saisie libre */
function sheetNew(code,name){F={nn:name||'',nk:'',np:'',ng:'',code:code||''};
 openSheet(`<h2>${code?'Produit inconnu':'Autre plat'}</h2><p class="m s">${code?'Recopie l\'étiquette « pour 100 g ». Il sera reconnu au prochain scan.':'Regarde les kcal sur l\'emballage ou le menu, ou estime.'}</p><label class="fl"><span>Nom</span><input data-f="nn" value="${esc(F.nn)}"></label><div class="g2"><label class="fl"><span>${code?'kcal pour 100 g':'kcal en tout'}</span><input data-f="nk" inputmode="decimal"></label><label class="fl"><span>${code?'Protéines pour 100 g':'Protéines (g), optionnel'}</span><input data-f="np" inputmode="decimal"></label></div><button class="btn sig" data-a="nfsave">${code?'Continuer':'Ajouter'}</button><button class="btn g" data-a="fback">Retour</button>`)}
ACT.newfood=()=>sheetNew('',($('#mq')||{}).value);
ACT.nfsave=()=>{const n=String(F.nn).trim(),k=pn(F.nk),p=pn(F.np);if(!n||!(k>0)){toast('Il faut un nom et les kcal.');return}
 if(F.code){if(k>900){toast('Maximum 900 kcal pour 100 g : vérifie l\'étiquette.');return}const id='c'+F.code;MYF[id]={n:n.slice(0,60),w:100,k,p:p||0,code:F.code};myfSave();sheetFood(id,MYF[id]);return}
 if(k>5000){toast('Vérifie les kcal.');return}const m=mealGet();m.items.push({n:n.slice(0,60),q:'1 plat',g:0,k:Math.round(k),p:p||0});put(m);sheetMeal(ML.d,ML.s)};
/* photo du plat */
document.addEventListener('change',async e=>{if(!e.target.matches('[data-plate]'))return;const f=e.target.files&&e.target.files[0],keep=e.target.dataset.plate;e.target.value='';if(!f)return;
 if(!keep)ML={d:today(),s:slotNow()};const{d,s}=ML;
 try{const m=mealGet();await IDB.put('img-'+m.id,await plateOf(await loadImg(f)));m.img=true;put(m);render();if(gKey())return estim(d,s);sheetMeal(d,s);toast('Photo gardée.')}catch(x){toast('Photo illisible.')}});
(async()=>{try{const lim=addD(today(),-30);for(const m of logs('meal'))if(m.img&&m.date<lim){await IDB.del('img-'+m.id);if((m.items||[]).length)put({...m,img:false});else del(m.id)}}catch(e){}})();
/* repas d'un autre jour, depuis le calendrier */
{const s=sheetDay;sheetDay=function(d){s(d);if(d<=today()&&bodyOk()&&!S.set.mealOff){const k=dSum(d,'k');$('#sb').insertAdjacentHTML('beforeend',`<button class="btn g" data-a="meal" data-d="${d}" data-s="${d===today()?slotNow():'m'}">Repas de ce jour${k?` · ${k0(k)} kcal`:''}</button>`)}}}
