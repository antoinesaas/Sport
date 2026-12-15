"use strict";
/* ---------- quiz du jour, explications précises, leçons interactives ---------- */
/* 1. explications plus précises */
const WHY={'joie':'exprime la joie','tristesse':'exprime la tristesse','courage':'exprime le courage','peur':'exprime la peur','rapidité':'exprime la rapidité','lenteur':'exprime la lenteur','grandeur':'exprime une très grande taille','petitesse':'exprime une très petite taille','honnêteté':'exprime l\'honnêteté','malhonnêteté':'exprime la malhonnêteté','calme':'exprime le calme','agitation':'exprime l\'agitation','arbres':'est un arbre','fleurs':'est une fleur','outils':'est un outil','instruments':'est un instrument de musique','oiseaux':'est un oiseau','poissons':'est un poisson','métaux':'est un métal','roches':'est une roche','grades':'est un grade militaire','véhicules':'est un véhicule'};
intrusQ=function(){const pr=WPAIRS[ri(0,WPAIRS.length-1)],sw=ri(0,1),base=pr[sw],other=pr[1-sw];const good=shuf(WORDS[base]).slice(0,4),odd=WORDS[other][ri(0,WORDS[other].length-1)],o=shuf([...good,odd]);
 const why=o.map(x=>x===odd?`« ${x} » ${WHY[other]} : c'est lui l'intrus.`:`« ${x} » ${WHY[base]}, comme ${good.filter(g=>g!==x).slice(0,2).map(g=>'« '+g+' »').join(' et ')} : il est dans le groupe.`);
 const opp=['joie','courage','rapidité','grandeur','honnêteté','calme'].includes(base)||['joie','courage','rapidité','grandeur','honnêteté','calme'].includes(other);
 return{cat:'Intrus',q:'Quel mot est l\'intrus ?',o,a:o.indexOf(odd),why,e:`Groupe : ${good.join(', ')} → chacun ${WHY[base]}. « ${odd} » ${WHY[other]}${opp?' : c\'est le sens contraire, le piège classique':''}.`,t:20}};
const decomp=(a,b)=>{const t=Math.floor(a/10)*10,u=a%10;return u?`${a} × ${b} = ${t} × ${b} + ${u} × ${b} = ${t*b} + ${u*b} = ${a*b}`:`${a} × ${b} = ${a*b}`};
PSY[6]=()=>{const a=ri(12,49),b=ri(3,9);return mcq('Calcul',`${a} × ${b} = ?`,a*b,[a*b+b,a*b-10,a*b+10],`Décompose : ${decomp(a,b)}.`,{t:20})};
PSY[8]=()=>{const b=ri(3,9),n=ri(12,40);return mcq('Calcul',`${b*n} ÷ ${b} = ?`,n,[n+1,n-1,n+b],`Vérifie à l'envers : ${decomp(n,b)}.`,{t:20})};
CALC2[3]=()=>{const a=ri(120,480),b=ri(45,299),h=Math.floor(b/100)*100,r=b-h;return mcq('Calcul',`${a} − ${b} = ?`,a-b,[a-b+10,a-b-1,a-b+1],`Enlève d'abord les centaines puis le reste : ${a} − ${h} = ${a-h}, puis − ${r} = ${a-b}.`,{t:20})};
const _qrB=qRender;
qRender=function(){_qrB();if(!Q||Q.done||Q.ans==null)return;const q=Q.l[Q.i];
 if(q.why&&Q.ans>=0&&Q.ans!==q.a){const n=$('#qb .note');if(n)n.insertAdjacentHTML('afterend',`<p class="note" style="background:var(--sigs)">Ton choix : ${esc(q.why[Q.ans])}</p>`)}};
/* 2. quiz du jour */
const DAILY=[['err','Revoir mes erreurs'],['calc','Calcul et problèmes'],['logic','Logique numérique et spatiale'],['intrus','Intrus verbaux'],['eng','Anglais'],['know','Armée de Terre'],['exam','Examen blanc']];
const dailyMode=()=>{const d=pd(today()).getDay(),m=DAILY[d];if(m[0]==='err'&&!errList().length)return['mix','Quiz mixte'];return m};
const doneToday=m=>logs('quiz').some(x=>x.date===today()&&x.mode===m);
/* 3. leçons interactives */
const LQ={
 x5:()=>{const a=ri(14,98);return{cat:'Calcul',q:`${a} × 5 = ?`,...opt4(a*5,[a*5+5,a*5-10,a*10]),e:`${a} × 10 = ${a*10}, puis ÷ 2 = ${a*5}.`,t:60}},
 x9:()=>{const a=ri(12,89);return{cat:'Calcul',q:`${a} × 9 = ?`,...opt4(a*9,[a*9+9,a*9-1,a*10-1]),e:`${a} × 10 = ${a*10}, puis − ${a} = ${a*9}.`,t:60}},
 x11:()=>{const a=ri(12,81),s=Math.floor(a/10)+a%10;return{cat:'Calcul',q:`${a} × 11 = ?`,...opt4(a*11,[a*11+10,a*11-11,a*10+1]),e:`Écarte les chiffres et mets leur somme au milieu : ${Math.floor(a/10)} _ ${a%10} avec ${Math.floor(a/10)}+${a%10}=${s}${s>9?' (on retient 1)':''} → ${a*11}.`,t:60}},
 pct:()=>{const p=[10,5,15,20,25][ri(0,4)],v=ri(4,40)*20,n=p*v/100;const how={10:`÷ 10`,5:`÷ 10 puis ÷ 2`,15:`10 % (${v/10}) + 5 % (${v/20})`,20:`10 % × 2`,25:`÷ 4`}[p];return{cat:'Calcul',q:`${p} % de ${v} = ?`,...opt4(fr(n),[fr(n*2),fr(n+v/20),fr(n-p/5)]),e:`${p} % = ${how} → ${fr(n)}.`,t:60}},
 vdt:()=>CALC2[[0,5][ri(0,1)]](),
 sui:()=>PSY[ri(0,4)](),
 rot:()=>SPA[ri(0,3)](),
 intr:()=>intrusQ(),
 tense:()=>{const L=ENG.slice(0,13);const[q,o,e]=L[ri(0,L.length-1)],s=shuf(o);return{cat:'Anglais',q,o:s,a:s.indexOf(o[0]),e,t:60}},
 prep:()=>{const L=[...ENG.slice(13,20),...ENG.slice(56)];const[q,o,e]=L[ri(0,L.length-1)],s=shuf(o);return{cat:'Anglais',q,o:s,a:s.indexOf(o[0]),e,t:60}},
 army:()=>ri(0,2)===0?natoQ():kq(KA[ri(0,KA.length-1)])};
function opt4(ans,d){const A=String(ans),o=[A];for(const x of d){const s=String(x);if(!o.includes(s)&&o.length<4)o.push(s)}let k=1;while(o.length<4&&k<20){const s=String(Number(ans)+k);if(!o.includes(s))o.push(s);k++}const s=shuf(o);return{o:s,a:s.indexOf(A)}}
const LESSONS=[
 {id:'mult',t:'Multiplier vite',c:'Calcul',s:[{h:'Le principe',b:['En test, on ne pose jamais une multiplication. On la transforme en calculs simples : ×10, ÷2, + ou −.']},{h:'× 5',b:['× 5, c\'est × 10 puis ÷ 2.','Exemple : 48 × 5 → 480 → 240.']},{q:'x5'},{q:'x5'},{h:'× 9',b:['× 9, c\'est × 10 puis on retire le nombre.','Exemple : 37 × 9 → 370 − 37 = 333.']},{q:'x9'},{q:'x9'},{h:'× 11 (deux chiffres)',b:['Écarte les deux chiffres et mets leur somme au milieu.','Exemple : 36 × 11 → 3 (3+6) 6 = 396. Si la somme dépasse 9, retiens 1 : 57 × 11 → 5 (12) 7 → 627.']},{q:'x11'},{q:'x11'},{h:'À retenir',b:['× 5 = × 10 ÷ 2','× 9 = × 10 − le nombre','× 11 = somme au milieu','Entraîne-toi 5 minutes par jour : la vitesse vient en deux semaines.']}]},
 {id:'pct',t:'Pourcentages',c:'Calcul',s:[{h:'Tout part de 10 %',b:['10 % = diviser par 10. Tous les autres pourcentages se construisent à partir de là.','5 % = la moitié de 10 %. 20 % = le double. 15 % = 10 % + 5 %. 25 % = un quart.']},{h:'Exemple',b:['15 % de 240 : 10 % = 24, 5 % = 12, donc 36.']},{q:'pct'},{q:'pct'},{q:'pct'},{h:'Augmentations',b:['+20 % = × 1,2. −20 % = × 0,8.','Un prix de 80 € qui augmente de 15 % : 80 + 12 = 92 €.']},{q:'pct'},{h:'À retenir',b:['Passe toujours par 10 %, puis combine.']}]},
 {id:'vdt',t:'Vitesse, distance, temps',c:'Calcul',s:[{h:'Une seule formule',b:['Distance = vitesse × temps. Donc vitesse = distance ÷ temps, et temps = distance ÷ vitesse.','Attention : le temps doit être en heures.']},{h:'Les conversions à connaître',b:['15 min = 0,25 h · 20 min = 1/3 h · 30 min = 0,5 h · 45 min = 0,75 h.','Pour passer d\'heures en minutes : × 60.']},{h:'Exemple',b:['10 km en 50 min : 50 min = 5/6 h. Vitesse = 10 ÷ 5/6 = 12 km/h.']},{q:'vdt'},{q:'vdt'},{q:'vdt'},{h:'À retenir',b:['Convertis le temps en heures avant tout calcul.']}]},
 {id:'suites',t:'Suites logiques',c:'Suites',s:[{h:'La méthode',b:['1. Calcule l\'écart entre chaque nombre.','2. Écart constant : on ajoute toujours la même chose.','3. Écart qui grandit vite : teste × 2 ou × 3.','4. Écarts qui alternent : regarde un nombre sur deux.']},{h:'Exemple',b:['3, 6, 12, 24 → les écarts doublent : c\'est × 2 → 48.','10, 15, 13, 18, 16 → +5, −2, +5, −2 → 21.']},{q:'sui'},{q:'sui'},{q:'sui'},{q:'sui'},{h:'À retenir',b:['Écris les écarts sous la suite. La règle saute aux yeux.']}]},
 {id:'spatial',t:'Rotations, boussole, miroirs',c:'Spatial',s:[{h:'Rotations',b:['Un quart de tour = 90°. 4 quarts = un tour complet.','Astuce : 7 quarts de tour = 7 − 4 = 3 quarts.']},{h:'Boussole',b:['Nord → droite = Est → droite = Sud → droite = Ouest.','Gauche fait l\'inverse. Demi-tour = l\'opposé.']},{h:'Miroirs',b:['Miroir sur le côté : gauche ↔ droite (b devient d).','Miroir dessous : haut ↔ bas (b devient p).']},{q:'rot'},{q:'rot'},{q:'rot'},{q:'rot'},{h:'À retenir',b:['Suis les étapes une par une en notant la direction à chaque fois.']}]},
 {id:'intrus',t:'Trouver l\'intrus',c:'Intrus',s:[{h:'La méthode',b:['1. Trouve ce que la majorité a en commun : le thème, le sens, ou la nature (nom, adjectif, verbe).','2. Cherche celui qui ne colle pas.','3. Méfie-toi du piège du contraire : « peureux » au milieu de mots du courage.']},{h:'Exemple',b:['chêne, hêtre, tulipe, érable, frêne → 4 arbres, « tulipe » est une fleur.']},{q:'intr'},{q:'intr'},{q:'intr'},{q:'intr'},{h:'Pour progresser',b:['Lis 10 minutes par jour et cherche les synonymes des mots que tu ne connais pas.']}]},
 {id:'tenses',t:'Anglais : les temps',c:'Anglais',s:[{h:'Prétérit',b:['Une action terminée, à un moment précis : yesterday, last week, in 2020.','I lost my keys yesterday.']},{h:'Present perfect',b:['Un lien avec maintenant : since, for, already, yet, ever, never.','They have lived here since 2020.','Since + point de départ. For + durée.']},{h:'Le conditionnel',b:['If + prétérit, would + verbe : If I were rich, I would travel.']},{q:'tense'},{q:'tense'},{q:'tense'},{q:'tense'},{q:'tense'},{h:'À retenir',b:['Un moment précis → prétérit. Une durée jusqu\'à maintenant → present perfect.']}]},
 {id:'faux',t:'Anglais : prépositions et faux amis',c:'Anglais',s:[{h:'Prépositions de temps',b:['at + heure (at 6 p.m.) · on + jour (on Monday) · in + mois, année (in 2008).']},{h:'Faux amis',b:['actually = en fait · eventually = finalement · sensible = raisonnable · library = bibliothèque.']},{q:'prep'},{q:'prep'},{q:'prep'},{q:'prep'},{h:'À retenir',b:['Note chaque faux ami rencontré dans une liste et relis-la chaque semaine.']}]},
 {id:'army',t:'Grades et renseignement',c:'Armée',s:[{h:'Les grades',b:['Militaires du rang : soldat, caporal, caporal-chef.','Sous-officiers : sergent, sergent-chef, adjudant, adjudant-chef, major.','Officiers : sous-lieutenant → colonel, puis généraux de 2 à 5 étoiles.']},{h:'Le renseignement',b:['ROHUM = humain (2e RH, Haguenau). ROEM = signaux (54e RT). ROIM = images (61e RA, drones). OSINT = sources ouvertes.','DGSE à l\'étranger, DGSI à l\'intérieur, DRM pour les opérations militaires.']},{q:'army'},{q:'army'},{q:'army'},{q:'army'},{q:'army'},{h:'À retenir',b:['Apprends 5 lettres de l\'alphabet OTAN par jour.']}]}];
const LKEY='coach-prepa-lessons';
const lessonsDone=()=>{try{return JSON.parse(localStorage.getItem(LKEY)||'{}')}catch(e){return{}}};
let LS=null;
function openLesson(id){const les=LESSONS.find(x=>x.id===id);if(!les)return;closeSheet();LS={les,i:0,ok:0,n:0,q:null,ans:null};$('#qz').classList.add('open');document.body.style.overflow='hidden';lsRender()}
function lsRender(){const st=LS.les.s[LS.i],box=$('#qb'),act=$('#qa');$('#qp').textContent=`${LS.les.t} · ${LS.i+1}/${LS.les.s.length}`;
 if(!st){const d=lessonsDone();d[LS.les.id]={d:today(),ok:LS.ok,n:LS.n};try{localStorage.setItem(LKEY,JSON.stringify(d))}catch(e){}
  box.innerHTML=`<h2>Leçon terminée</h2><div class="giant">${LS.ok}<small> / ${LS.n}</small></div><p class="m">${LS.ok===LS.n?'Parfait. Passe au quiz du thème pour ancrer.':'Refais la leçon demain : c\'est la répétition qui fixe.'}</p>`;act.innerHTML=`<button class="btn sig" data-a="lsclose">Fermer</button>`;return}
 if(st.h){box.innerHTML=`<p class="chip">${esc(LS.les.c)}</p><h2 class="qq">${esc(st.h)}</h2>${st.b.map(x=>`<p style="font-size:18px">${esc(x)}</p>`).join('')}`;act.innerHTML=`<button class="btn sig" data-a="lsnext">${LS.i===0?'Commencer':'Continuer'}</button>`;return}
 if(!LS.q){LS.q=LQ[st.q]();LS.ans=null}const q=LS.q;
 box.innerHTML=`<p class="chip">À toi</p>${q.word?`<div class="giant sm" style="text-align:center;color:${q.ink}">${esc(q.word)}</div>`:''}<h2 class="qq">${esc(q.q)}</h2><div class="opts">${q.o.map((o,i)=>`<button data-a="lsans" data-v="${i}" class="${LS.ans==null?'':i===q.a?'ok':i===LS.ans?'ko':''}" ${LS.ans!=null?'disabled':''}>${esc(o)}</button>`).join('')}</div>${LS.ans!=null?`<p class="note">${LS.ans===q.a?'Juste.':'Pas tout à fait.'} ${esc(q.e||'')}</p>${q.why&&LS.ans!==q.a?`<p class="note" style="background:var(--sigs)">Ton choix : ${esc(q.why[LS.ans])}</p>`:''}`:''}`;
 act.innerHTML=LS.ans!=null?`<button class="btn sig" data-a="lsnext">Continuer</button>`:''}
ACT.lesson=a=>openLesson(a.dataset.l);
ACT.lsnext=()=>{LS.i++;LS.q=null;lsRender()};
ACT.lsans=a=>{if(LS.ans!=null)return;LS.ans=+a.dataset.v;LS.n++;if(LS.ans===LS.q.a)LS.ok++;else errAdd(LS.q);lsRender()};
ACT.lsclose=()=>{LS=null;$('#qz').classList.remove('open');document.body.style.overflow='';render()};
{const qc=ACT.qclose;ACT.qclose=a=>{if(LS)return ACT.lsclose(a);qc(a)}}
/* 4. écran Quiz et Aujourd'hui */
const _vQ2=vQuiz;
vQuiz=function(){let h=_vQ2();const[m,t]=dailyMode(),done=doneToday(m),ld=lessonsDone();
 const top=`<button class="qm" data-a="quiz" data-m="${m}" style="background:var(--sig);color:#fff"><div><b>Quiz du jour : ${esc(t)}</b><span style="color:inherit;opacity:.85">${done?'Fait aujourd\'hui ✓ · tu peux le refaire':'15 minutes, le thème change chaque jour'}</span></div><em>›</em></button>`;
 const les=`<section class="card"><h2>Leçons</h2><p class="m s">Un concept, un exemple, puis tu t'entraînes tout de suite. 5 minutes chacune.</p><div class="rl">${LESSONS.map(l=>`<button class="qm" style="margin:0" data-a="lesson" data-l="${l.id}"><div><b>${esc(l.t)}</b><span>${ld[l.id]?`Faite le ${esc(fmt(ld[l.id].d))} · ${ld[l.id].ok}/${ld[l.id].n}`:esc(l.c)}</span></div><em>${ld[l.id]?'✓':'›'}</em></button>`).join('')}</div></section>`;
 const i=h.indexOf('<button class="qm"');h=i>=0?h.slice(0,i)+top+h.slice(i):h+top;
 const j=h.indexOf('<section class="card"><h2>Apprendre</h2>');return j>=0?h.slice(0,j)+les+h.slice(j):h+les};
const _vT2=vToday;
vToday=function(){const[m,t]=dailyMode();return _vT2().replace('data-a="quiz" data-m="mix">Quiz rapide',`data-a="quiz" data-m="${m}">Quiz du jour${doneToday(m)?' ✓':''}`)};
EXS[2][3]=intrusQ;
{const sb=sumB;sumB=b=>b.id==='farmer'?`${b.sets} × 30 m`:b.id==='carry'?`${b.sets} × 15 m`:sb(b)}
