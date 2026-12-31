"use strict";
const isDeload=W=>(W.p>=1&&W.w%4===0&&W.w!==PH[W.p].w)||(W.p===3&&W.w===PH[3].w);
function steps(pairs,n){const o=[];for(let i=0;i<n;i++)for(const[l,s,k]of pairs)o.push({l,s,k});if(o.length&&o[o.length-1].k==='rest')o.pop();return o}
function circuit(items,sec,rounds){const o=[];for(let r=0;r<rounds;r++){items.forEach((it,i)=>{o.push({l:it,s:sec,k:'work'});if(i<items.length-1)o.push({l:'Change de position',s:10,k:'rest'})});if(r<rounds-1)o.push({l:'Récupération',s:45,k:'rest'})}return o}
function plan(d,o={}){
 const W=where(d);if(!W)return null;
 const{p,dow,abs}=W,w=W.p===0?3:W.w;let key=MAP[dow];
 if(dow===1&&((p>=1&&W.w%4===1)||(p===3&&W.w===PH[3].w)))key='T';
 const deload=isDeload(W),f=(deload?.65:1)*(o.light?.6:1);
 const M=S.set.max,A=S.set.adj,r1=x=>Math.max(1,Math.round(x));
 const sets=n=>Math.max(2,Math.round(n*f)),mins=x=>Math.max(10,Math.round(x*f*A.run)),cnt=n=>Math.max(3,Math.round(n*f));
 const pushR=r1(M.push*([.45,.55,.65,.7][p]+.015*(w-1))*A.push),pullR=r1(M.pull*([.4,.5,.6,.55][p]+.015*(w-1))*A.pull);
 const cs=Math.min(90,30+10*Math.floor(abs/2)),cr=f<1?2:3;
 const core={t:'iv',id:'core',name:'Gainage',desc:`${cr} tours · ${cs} s par position`,steps:circuit(['Planche','Planche côté gauche','Planche côté droit','Superman'],cs,cr)};
 const DR=['Montées de genoux','Talons-fesses','Cercles de hanches','Fentes marchées','Pas chassés'];
 const wuRun=walk=>({t:'iv',id:'wuA',name:'Échauffement',desc:`${walk?'3 min de marche rapide + ':''}5 éducatifs de 30 s`,steps:[...(walk?[{l:'Marche rapide',s:180,k:'work'}]:[]),...DR.flatMap((l,i)=>[{l,s:30,k:'work'},...(i<DR.length-1?[{l:'Trot léger',s:15,k:'rest'}]:[])])]});
 const SR=[['Jumping jacks',45],['Rotations des bras',30],["Cercles d'épaules",30],['Squats lents',30],['Pompes faciles',30],['Suspension à la barre',20]];
 const wuStr={t:'iv',id:'wuS',name:'Échauffement',desc:'6 mouvements, 4 min',steps:SR.flatMap(([l,s],i)=>[{l,s,k:'work'},...(i<SR.length-1?[{l:'Enchaîne',s:10,k:'rest'}]:[])])};
 const CORE=[{t:'reps',id:'knees',name:'Relevés de genoux suspendu à la barre',sets:sets(3),reps:p===0?8:p===1?12:15,rest:60,note:'Suspendu bras tendus, monte les genoux vers la poitrine sans balancer. Travaille les abdos et la poigne pour les tractions.'},{t:'reps',id:'pallof',name:'Pallof press à la poulie, par côté',sets:sets(3),reps:10,rest:45,note:'Debout de profil à la poulie, pousse la poignée devant toi et résiste à la rotation pendant 2 s. Gainage sans être au sol.'}];
 const B=[];let title='',sub='';
 if(key==='R'){title='Repos';sub='Marche tranquille si tu en as envie. La récupération fait partie du programme.'}
 else if(key==='A'){title='Course en endurance';sub='Allure où tu peux parler. En forêt si possible.';B.push(wuRun(true));
  if(p===0){if(w===1){const n=cnt(6);B.push({t:'iv',id:'run',name:'Course et marche',desc:`${n} × (3 min course + 1 min marche)`,steps:steps([['Course',180,'work'],['Marche',60,'rest']],n)})}
   else if(w===2){const n=cnt(5);B.push({t:'iv',id:'run',name:'Course et marche',desc:`${n} × (5 min course + 1 min marche)`,steps:steps([['Course',300,'work'],['Marche',60,'rest']],n)})}
   else B.push({t:'run',id:'run',name:'Course continue',min:mins(35)})}
  else{const base=p===1?Math.min(50,30+2.5*(w-1)):p===2?Math.min(60,45+2*(w-1)):60;B.push({t:'run',id:'run',name:p===3?(w<=4?'Course, dont 3 × 10 min plus vite':'Course + 6 accélérations de 20 s'):p===2?'Course, 10 dernières min un peu plus vite':'Course continue',min:mins(base)})}
  B.push(...CORE)}
 else if(key==='B'){title='Force haut du corps';sub='Garde 1 ou 2 répétitions en réserve à chaque série.';B.push(wuStr);
  const kg=p===3&&M.pull>=15?Math.min(10,2.5*Math.ceil(w/2)):0;
  B.push({t:'reps',id:'pull',name:kg?'Tractions lestées':'Tractions',kg,sets:sets(p===0||(p===1&&w<=4)?3:p===1?4:5),reps:kg?(w<=4?5:4):pullR,rest:120,note:kg?'Sac à dos chargé ou ceinture lestée.':''});
  B.push({t:'reps',id:'lat',name:'Tirage vertical à la poulie haute',sets:sets(3),reps:10,rest:75,note:'8 à 10 répétitions. Tire la barre vers le haut de la poitrine, coudes vers le bas.'});
  B.push({t:'reps',id:'bench',name:'Développé couché haltères',sets:sets(3),reps:10,rest:90,note:'8 à 10 répétitions, ou des pompes lestées. Charge où les 2 dernières répétitions sont dures.'});
  B.push({t:'reps',id:'dips',name:'Dips aux barres parallèles',sets:sets(p<=1?3:4),reps:p===0?6:p===1?8:12,rest:75});
  B.push({t:'reps',id:'row',name:'Rowing haltère, par bras',sets:sets(3),reps:p===0?10:12,rest:60,note:'Haltère à la salle, ou sac chargé à la maison. Dos plat, tire le coude vers la hanche.'});
  B.push({t:'reps',id:'ohp',name:'Développé épaules haltères',sets:sets(3),reps:10,rest:60});
  B.push(CORE[0]);
  B.push({t:'reps',id:'farmer',name:'Marche du fermier, 30 m',sets:sets(3),reps:1,rest:60,note:'Haltères lourds, une dans chaque main, épaules basses. En superset avec les relevés de genoux, ou suspension passive à la barre si la salle est pleine.'})}
 else if(key==='C'){title='Course qualité';sub='Échauffe-toi bien avant les accélérations.';
  if(p===0){if(w===1){title='Marche en côte';B.push({t:'run',id:'walk',name:'Marche rapide en côte',min:mins(30)})}else if(w===2){const n=cnt(6);B.push(wuRun(true));B.push({t:'iv',id:'run',name:'Course et marche',desc:`${n} × (4 min course + 1 min marche)`,steps:steps([['Course',240,'work'],['Marche',60,'rest']],n)})}else{B.push(wuRun(true));B.push({t:'run',id:'run',name:'Course continue',min:mins(30)})}B.push(...CORE)}
  else{B.push({t:'run',id:'wu',name:'Échauffement : footing',min:10});B.push(wuRun(false));
   if(p===1){const n=cnt(Math.min(15,8+(w-1)));B.push({t:'iv',id:'int',name:'Fractionné 30/30',desc:`${n} × (30 s vite + 30 s trot)`,steps:steps([['Vite',30,'work'],['Trot',30,'rest']],n)})}
   else if(p===2){if(w<=4){const n=cnt(10);B.push({t:'iv',id:'int',name:'Fractionné 30/30',desc:`2 blocs de ${n} × 30/30`,steps:[...steps([['Vite',30,'work'],['Trot',30,'rest']],n),{l:'Récupération',s:240,k:'rest'},...steps([['Vite',30,'work'],['Trot',30,'rest']],n)]})}else{const n=cnt(6);B.push({t:'iv',id:'int',name:'Fractionné long',desc:`${n} × (2 min vite + 1 min lent)`,steps:steps([['Vite',120,'work'],['Lent',60,'rest']],n)})}}
   else if(w%2===1){title='Luc Léger blanc';sub="Fais un vrai Luc Léger avec une appli de bande-son, sur 20 m bien plats.";B.push({t:'input',id:'legerS',name:'Luc Léger : palier atteint',unit:'Objectif : palier 11 à 12 et plus'})}
   else{const n=cnt(3);B.push({t:'iv',id:'int',name:'Fractionné 3 min',desc:`${n} × (3 min vite + 2 min récup)`,steps:steps([['Vite',180,'work'],['Récup',120,'rest']],n)})}
   B.push({t:'run',id:'cd',name:'Retour au calme',min:5});B.push(...CORE)}}
 else if(key==='D'){title='Volume haut du corps + jambes';sub='Le total compte, pas la taille des séries. Arrête chaque série 2 répétitions avant de bloquer.';B.push(wuStr);
  B.push({t:'total',id:'pushT',name:'Pompes au total',total:r1(M.push*(p===0?1.5:p===1?1.5+.11*(w-1):p===2?2.5+.09*(w-1):3.5+.06*(w-1))*A.push*f),rest:60});
  B.push({t:'total',id:'pullT',name:'Tractions au total',total:r1(M.pull*(p===0?1.5:p===1?1.5+.11*(w-1):p===2?2.5+.12*(w-1):4+.06*(w-1))*A.pull*f),rest:90});
  B.push({t:'reps',id:'lat',name:'Tirage vertical à la poulie haute',sets:sets(3),reps:10,rest:75,note:'8 à 10 répétitions, charge un peu plus lourde que mardi.'});
  const light2=abs<2?' Charges modérées ces 2 premières semaines, pour garder des jambes pour la marche lestée du samedi.':'';
  B.push({t:'reps',id:'press',name:'Presse à cuisses',sets:sets(3),reps:12,rest:90,note:'Pieds largeur d\'épaules, descends jusqu\'à 90° aux genoux, ne verrouille pas les genoux en haut.'});
  B.push({t:'reps',id:'rdl',name:'Soulevé de terre jambes tendues, haltères',sets:sets(3),reps:10,rest:75,note:'Dos plat, descends en poussant les fesses en arrière.'+(light2||' Charge modérée.')});
  B.push({t:'reps',id:'bwsq',name:'Squats au poids du corps, rapides',sets:sets(3),reps:p===0?20:25,rest:60,note:'Prépare le test de squats en 1 minute : rythme rapide mais cuisses à l\'horizontale à chaque répétition.'});
  B.push({t:'reps',id:'chestp',name:'Développé à la machine (chest press)',sets:sets(3),reps:10,rest:75,note:'Assis, pousse les poignées devant toi. Complète les pompes du début de séance.'});
  if(p>=2)B.push({t:'reps',id:'carry',name:'Porté de sac lourd sur 15 m',sets:sets(5),reps:1,rest:90,note:"Sac de sable ou gros sac chargé, porté avec les bras. Monte petit à petit vers 45 kg, le poids de l'épreuve."});
  B.push(...CORE)}
 else if(key==='E'){const long=abs%2===0;
  if(p===0){title=w===3?'Marche lestée':'Marche';sub='Bon rythme, sans courir.';B.push(w===3?{t:'run',id:'ruck',name:'Marche avec sac',min:mins(60),kg:5}:{t:'run',id:'walk',name:'Marche active',min:mins(w===1?60:75)})}
  else if(long){title='Sortie longue';sub='Lent et régulier. Tu dois pouvoir parler tout du long.';B.push(wuRun(true));B.push({t:'run',id:'run',name:'Sortie longue',min:mins(p===1?45+1.5*(w-1):p===2?60+1.5*(w-1):Math.min(90,75+(w-1)))})}
  else{title='Marche lestée';sub='Sac bien serré, dos droit. Monte le poids seulement si le dos va bien.';const kg=p===1?6+Math.floor((w-1)/3):p===2?10+2*Math.floor((w-1)/4):(w>4?15:12);B.push({t:'run',id:'ruck',name:p===3?'Marche de 8 km':'Marche avec sac',min:mins(p===1?75+2*(w-1):p===2?105+2*(w-1):90),kg})}}
 else if(key==='T'){title='Tests';sub='Repose-toi bien la veille. Note honnêtement : ces chiffres règlent toutes tes séances.';B.push(wuStr);
  B.push({t:'max',id:'push',name:"Pompes : maximum d'affilée",note:'Corps gainé, poitrine à 5 cm du sol, bras tendus en haut.'});
  B.push({t:'max',id:'pull',name:'Tractions strictes : maximum',note:'Bras tendus en bas, menton au-dessus de la barre, sans élan.'});
  B.push({t:'input',id:'leger',name:'Luc Léger : palier atteint',unit:'Objectif renseignement : palier 11 à 12 et plus'});
  B.push({t:'input',id:'squat1',name:'Squats en 1 minute',unit:'Objectif : 50 et plus'});
  if(p===3)B.push({t:'input',id:'epg',name:'Simulation épreuve physique : temps',unit:'Optionnel, en minutes:secondes'})}
 return{d,key,title,sub,B,p,w:W.w,deload,light:!!o.light};
}
