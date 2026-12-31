"use strict";
/* ---------- banques de questions : anglais, armée de Terre, intrus, logique, calcul ---------- */
const ENG=[
['She ___ to the gym every morning.',['goes','go','going','gone'],'Présent simple, 3e personne : on ajoute -s (go → goes).'],
['I ___ my keys yesterday.',['lost','lose','have lost','losing'],'« Yesterday » = moment passé précis → prétérit (lost).'],
['They ___ here since 2020.',['have lived','live','lived','are living'],'« Since » + durée jusqu\'à maintenant → present perfect.'],
['If I ___ rich, I would travel the world.',['were','am','will be','have been'],'Hypothèse irréelle : if + prétérit (were pour toutes les personnes).'],
['He is ___ than his brother.',['taller','more tall','tallest','the taller'],'Adjectif court : -er + than.'],
['This is the ___ day of my life.',['best','better','goodest','most good'],'Superlatif irrégulier : good → better → best.'],
['We ___ dinner when the phone rang.',['were having','had','have','are having'],'Action en cours interrompue → past continuous.'],
['Choose the synonym of « quickly ».',['rapidly','slowly','quietly','barely'],'Quickly = rapidly.'],
['Choose the opposite of « reliable ».',['untrustworthy','dependable','loyal','steady'],'Reliable = fiable ; contraire : untrustworthy.'],
['« To carry out » a mission means…',['to perform it','to cancel it','to delay it','to describe it'],'Carry out = exécuter, mener à bien.'],
['The soldier was ___ for his bravery.',['awarded','rewarding','award','awards'],'Passif : was + participe passé.'],
['I have ___ seen that movie.',['already','yet','still','ever since'],'Already dans une phrase affirmative au present perfect.'],
['Have you finished ___?',['yet','already','still','since'],'Yet en fin de question au present perfect.'],
['There isn\'t ___ milk left.',['any','some','no','many'],'Phrase négative + indénombrable → any.'],
['How ___ people came?',['many','much','lot','few of'],'People est dénombrable → many.'],
['He has been working here ___ five years.',['for','since','during','from'],'For + durée ; since + point de départ.'],
['The meeting is ___ Monday.',['on','in','at','by'],'On + jour de la semaine.'],
['I was born ___ 2008.',['in','on','at','by'],'In + année.'],
['The train leaves ___ 6 p.m.',['at','on','in','by'],'At + heure précise.'],
['She is good ___ languages.',['at','in','on','for'],'Good at something.'],
['« Headquarters » means…',['the main office of an organisation','a type of helmet','a military rank','a weapon'],'Headquarters (HQ) = quartier général.'],
['« To gather intelligence » means…',['to collect information','to become smarter','to hold a meeting','to train soldiers'],'Intelligence = renseignement.'],
['« A threat » is…',['a possible danger','a reward','a promise','an order'],'Threat = menace.'],
['« Reliable source » means…',['a source you can trust','a secret source','an old source','a foreign source'],'Reliable = fiable.'],
['Which word is a verb?',['investigate','investigation','investigator','investigative'],'Investigate est le verbe ; les autres sont nom, nom, adjectif.'],
['« Despite » is closest to…',['in spite of','because of','thanks to','instead of'],'Despite = in spite of = malgré.'],
['« Although » means…',['even though','because','so that','unless'],'Although = bien que.'],
['« Unless » means…',['if not','because','although','so'],'Unless = à moins que (= if… not).'],
['She asked me where I ___.',['lived','do live','live?','am living?'],'Discours indirect : pas d\'inversion, concordance au passé.'],
['By next year, I ___ my training.',['will have finished','will finish','finish','am finishing'],'By + futur → futur antérieur (will have + participe).'],
['You ___ wear a seatbelt. It\'s the law.',['must','might','could','would'],'Obligation → must.'],
['You ___ smoke here. It\'s forbidden.',['mustn\'t','don\'t have to','needn\'t','wouldn\'t'],'Interdiction → mustn\'t. Don\'t have to = pas obligé.'],
['The report ___ by the analyst last night.',['was written','wrote','has written','is writing'],'Passif au prétérit : was + participe passé.'],
['Choose the correct spelling.',['necessary','neccessary','necesary','neccesary'],'Necessary : un c, deux s.'],
['Choose the correct spelling.',['government','goverment','governement','govermint'],'Government : n avant m.'],
['« Sergeant » is a…',['rank','weapon','vehicle','country'],'Sergeant = sergent, un grade.'],
['« To enlist » means…',['to join the armed forces','to leave the army','to write a list','to arrest someone'],'Enlist = s\'engager.'],
['« Surveillance » means…',['close observation','a short holiday','a weapon test','a medal'],'Surveillance = observation attentive.'],
['« Stealthy » means…',['quiet and secret','loud','fast','heavy'],'Stealthy = furtif.'],
['« Accurate » means…',['correct and exact','fast','dangerous','approximate'],'Accurate = précis, exact.'],
['« To deploy » troops means…',['to send them into position','to pay them','to train them','to retire them'],'Deploy = déployer.'],
['« Ally » is the opposite of…',['enemy','friend','partner','neighbour'],'Ally = allié ; contraire : enemy.'],
['I\'m looking forward ___ you.',['to seeing','to see','seeing','see'],'Look forward to + -ing.'],
['He stopped ___ when he got tired.',['running','to running','run','ran'],'Stop + -ing = arrêter de faire.'],
['It\'s the man ___ car was stolen.',['whose','who','which','whom'],'Whose = dont (possession).'],
['The book ___ I read was great.',['that','who','whose','what'],'That/which pour une chose.'],
['« Briefing » is…',['a meeting to give instructions','a short holiday','a small bag','a written test'],'Briefing = réunion de consignes.'],
['« Countryside » means…',['rural area','a nation','a border','a coast'],'Countryside = campagne.'],
['Choose the plural of « child ».',['children','childs','childes','childrens'],'Pluriel irrégulier : children.'],
['Choose the past participle of « write ».',['written','wrote','writed','writing'],'Write – wrote – written.'],
['Choose the past tense of « catch ».',['caught','catched','cought','catching'],'Catch – caught – caught.'],
['Choose the past tense of « bring ».',['brought','bringed','brang','brung'],'Bring – brought – brought.'],
['« Neither » … ?',['nor','or','and','but'],'Neither… nor = ni… ni.'],
['He speaks English ___.',['fluently','fluent','fluency','more fluent'],'Adverbe (comment il parle) : fluently.'],
['« Mission accomplished » means…',['the task is completed','the mission failed','the mission starts','the mission is secret'],'Accomplished = accompli.'],
['« Weather forecast » is…',['a prediction of the weather','a type of storm','a war report','a calendar'],'Forecast = prévision.'],
['« Shortly » means…',['soon','rudely','in a small way','never'],'Shortly = bientôt.'],
['« Eventually » means…',['in the end','possibly','every time','immediately'],'Faux ami : eventually = finalement (pas « éventuellement »).'],
['« Actually » means…',['in fact','currently','nowadays','soon'],'Faux ami : actually = en fait (pas « actuellement »).'],
['« Sensible » means…',['reasonable','sensitive','emotional','visible'],'Faux ami : sensible = raisonnable ; sensitive = sensible.'],
['« Library » means…',['bibliothèque','librairie','livre','liberté'],'Faux ami : library = bibliothèque ; librairie = bookshop.']];
const KA=[
['Armée','Quel est le grade le plus bas des sous-officiers dans l\'armée de Terre ?',['Sergent','Caporal','Adjudant','Caporal-chef'],'Caporal et caporal-chef sont des militaires du rang.'],
['Armée','Où se trouve l\'école des sous-officiers de l\'armée de Terre (ENSOA) ?',['Saint-Maixent','Saint-Cyr Coëtquidan','Saumur','Aubagne'],'ENSOA à Saint-Maixent-l\'École. Coëtquidan forme les officiers.'],
['Armée','Où sont formés les officiers de l\'armée de Terre ?',['Saint-Cyr Coëtquidan','Saint-Maixent','Salon-de-Provence','Brest'],'Écoles de Saint-Cyr Coëtquidan, en Bretagne. Salon : armée de l\'Air. Brest : Marine.'],
['Armée','Quel régiment de Haguenau est spécialisé dans la recherche humaine ?',['2e régiment de hussards','1er régiment de chasseurs parachutistes','3e régiment d\'infanterie de marine','61e régiment d\'artillerie'],'Le 2e RH fait du renseignement d\'origine humaine.'],
['Armée','Quel régiment de Chaumont met en œuvre les drones de renseignement ?',['61e régiment d\'artillerie','2e régiment de hussards','13e régiment de dragons parachutistes','1er régiment étranger'],'Le 61e RA : renseignement par drones et imagerie.'],
['Armée','Quel est l\'ordre croissant correct ?',['Caporal, sergent, adjudant','Sergent, caporal, adjudant','Adjudant, sergent, caporal','Caporal, adjudant, sergent'],'Militaire du rang, puis sous-officiers : sergent, sergent-chef, adjudant, adjudant-chef, major.'],
['Armée','Combien d\'étoiles porte un général de brigade ?',['2','1','3','4'],'Brigade 2, division 3, corps d\'armée 4, armée 5.'],
['Armée','Où se trouve la maison mère de la Légion étrangère ?',['Aubagne','Saumur','Pau','Calvi'],'Le 1er régiment étranger est à Aubagne. Calvi : 2e REP.'],
['Armée','Que veut dire OTAN ?',['Organisation du traité de l\'Atlantique Nord','Organisation des troupes alliées nationales','Office de traité des armées du Nord','Organisation territoriale de l\'Atlantique Nord'],'Créée en 1949.'],
['Armée','Le 14 juillet, le défilé militaire a lieu sur…',['les Champs-Élysées','le Champ-de-Mars','la place de la Concorde uniquement','les Invalides'],'Il descend les Champs-Élysées.'],
['Armée','Qui est le chef des armées ?',['Le président de la République','Le Premier ministre','Le ministre des Armées','Le chef d\'état-major des armées'],'Article 15 de la Constitution.'],
['Armée','Qu\'est-ce que le renseignement d\'origine électromagnétique (ROEM) ?',['L\'interception des communications et signaux','L\'observation par satellite','Le recueil auprès de sources humaines','L\'analyse de la presse'],'ROEM = écoute des signaux. ROHUM = humain. ROIM = images.'],
['Armée','Que désigne « ROHUM » ?',['Le renseignement d\'origine humaine','Le renseignement par images','Le renseignement électronique','Un régiment d\'outre-mer'],'Recueil auprès de personnes, par contact ou observation.'],
['Armée','Que désigne « ROIM » ?',['Le renseignement d\'origine image','Le renseignement d\'origine humaine','Un grade d\'officier','Une opération interarmées'],'Images satellites, drones, photos aériennes.'],
['Armée','Que désigne « OSINT » ?',['Le renseignement en sources ouvertes','Une opération spéciale','Un service secret américain','Un satellite militaire'],'Presse, réseaux sociaux, publications : tout ce qui est public.'],
['Armée','Quel service de renseignement dépend du ministère des Armées et agit à l\'étranger ?',['DGSE','DGSI','TRACFIN','DNRED'],'La DGSI dépend de l\'Intérieur.'],
['Armée','Quel service renseigne l\'état-major sur les théâtres d\'opérations militaires ?',['DRM','DGSI','DRSD','TRACFIN'],'Direction du renseignement militaire.'],
['Armée','Quel service protège les armées contre l\'espionnage et l\'ingérence ?',['DRSD','DRM','DGSE','DNRED'],'Direction du renseignement et de la sécurité de la défense.'],
['Armée','Quelle inscription figure sur les drapeaux de l\'armée française ?',['Honneur et Patrie','Liberté, Égalité, Fraternité','Pour la Patrie, l\'honneur et le droit','Valeur et discipline'],'« Pour la Patrie… » est la devise de la gendarmerie.'],
['Armée','Le « Mali », le « Sahel » et l\'opération Barkhane concernent…',['l\'Afrique','le Moyen-Orient','l\'Asie centrale','les Balkans'],'Barkhane s\'est déroulée au Sahel de 2014 à 2022.']];
const NATO=['Alfa','Bravo','Charlie','Delta','Echo','Foxtrot','Golf','Hotel','India','Juliett','Kilo','Lima','Mike','November','Oscar','Papa','Quebec','Romeo','Sierra','Tango','Uniform','Victor','Whiskey','X-ray','Yankee','Zulu'];
let natoQ=()=>{const i=ri(0,25),L=String.fromCharCode(65+i);return ri(0,1)?mcq('Armée',`Alphabet OTAN : quel mot correspond à la lettre ${L} ?`,NATO[i],shuf(NATO.filter((_,k)=>k!==i)).slice(0,3),`${L} = ${NATO[i]}.`):mcq('Armée',`Alphabet OTAN : « ${NATO[i]} » correspond à quelle lettre ?`,L,shuf('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').filter(x=>x!==L)).slice(0,3),`${NATO[i]} = ${L}.`)};
const WORDS={
 'joie':['joyeux','gai','heureux','radieux','enjoué','ravi','jovial','content'],'tristesse':['triste','morose','mélancolique','abattu','chagriné','maussade','déprimé'],
 'courage':['courageux','brave','intrépide','audacieux','vaillant','hardi'],'peur':['craintif','peureux','timoré','effrayé','apeuré','anxieux'],
 'rapidité':['rapide','véloce','prompt','vif','preste','expéditif'],'lenteur':['lent','nonchalant','traînard','indolent','mou'],
 'grandeur':['immense','gigantesque','colossal','énorme','vaste','titanesque'],'petitesse':['minuscule','infime','exigu','microscopique','minime'],
 'honnêteté':['honnête','loyal','sincère','intègre','franc'],'malhonnêteté':['fourbe','hypocrite','sournois','perfide','déloyal','menteur'],
 'calme':['calme','serein','paisible','tranquille','posé','placide'],'agitation':['nerveux','agité','fébrile','excité','tendu'],
 'arbres':['chêne','hêtre','érable','bouleau','sapin','frêne','tilleul','peuplier'],'fleurs':['tulipe','lys','pivoine','orchidée','marguerite','jonquille'],
 'outils':['marteau','tournevis','scie','pince','rabot','perceuse'],'instruments':['violon','piano','flûte','trompette','guitare','harpe'],
 'oiseaux':['moineau','aigle','mésange','merle','faucon','hirondelle'],'poissons':['truite','saumon','brochet','carpe','sardine','thon'],
 'métaux':['fer','cuivre','zinc','plomb','étain','nickel'],'roches':['granit','marbre','calcaire','grès','ardoise','basalte'],
 'grades':['sergent','caporal','adjudant','lieutenant','capitaine','colonel'],'véhicules':['char','camion','jeep','blindé','moto','hélicoptère']};
const WPAIRS=[['joie','tristesse'],['courage','peur'],['rapidité','lenteur'],['grandeur','petitesse'],['honnêteté','malhonnêteté'],['calme','agitation'],['arbres','fleurs'],['outils','instruments'],['oiseaux','poissons'],['métaux','roches'],['grades','véhicules']];
function intrusQ(){const pr=WPAIRS[ri(0,WPAIRS.length-1)],sw=ri(0,1),base=pr[sw],other=pr[1-sw];const good=shuf(WORDS[base]).slice(0,4),odd=WORDS[other][ri(0,WORDS[other].length-1)],o=shuf([...good,odd]);
 return{cat:'Intrus',q:'Quel mot est l\'intrus ?',o,a:o.indexOf(odd),e:`« ${odd} » relève de « ${other} », les autres de « ${base} ».`,t:20}}
const DIRS=['↑','→','↓','←'],DN=['haut','droite','bas','gauche'];
const SPA=[
 ()=>{const s=ri(0,3),n=ri(1,7),cw=ri(0,1),e=((s+(cw?n:-n))%4+4)%4;return mcq('Spatial',`La flèche ${DIRS[s]} tourne ${n} fois d'un quart de tour dans le sens ${cw?'des aiguilles d\'une montre':'inverse des aiguilles'}. Où pointe-t-elle ?`,DIRS[e],DIRS.filter((_,k)=>k!==e),`${n} quarts de tour ${cw?'horaires':'antihoraires'} : elle finit vers le ${DN[e]}.`,{t:35})},
 ()=>{const C=['Nord','Est','Sud','Ouest'];let d=ri(0,3);const st=d,m=[];for(let i=0;i<ri(2,4);i++){const r=ri(0,2);if(r===0){d=(d+1)%4;m.push('à droite')}else if(r===1){d=(d+3)%4;m.push('à gauche')}else{d=(d+2)%4;m.push('demi-tour')}}
  return mcq('Spatial',`Tu fais face au ${C[st]}. Tu tournes ${m.join(', puis ')}. Vers où regardes-tu ?`,C[d],C.filter((_,k)=>k!==d),'Suis chaque rotation sur une rose des vents : droite = +90°, gauche = −90°.',{t:35})},
 ()=>{const L=['b','d','p','q'],i=ri(0,3),v=ri(0,1);const map=v?{b:'d',d:'b',p:'q',q:'p'}:{b:'p',p:'b',d:'q',q:'d'};const ans=map[L[i]];
  return mcq('Spatial',`Quel est le reflet de la lettre « ${L[i]} » dans un miroir posé ${v?'à sa droite (reflet gauche-droite)':'en dessous (reflet haut-bas)'} ?`,ans,L.filter(x=>x!==ans),v?'Un miroir sur le côté inverse gauche et droite : b ↔ d, p ↔ q.':'Un miroir dessous inverse haut et bas : b ↔ p, d ↔ q.',{t:30})},
 ()=>{const h=ri(1,11),a=Math.min(30*h,360-30*h);return mcq('Spatial',`Il est ${h} h 00 pile. Quel est le plus petit angle entre les deux aiguilles ?`,a+'°',[(a+30)+'°',Math.abs(a-30)+'°',(a+60)+'°'],`Chaque heure vaut 30° : ${h} × 30 = ${30*h}°${30*h>180?`, soit ${a}° de l'autre côté`:''}.`,{t:30})},
 ()=>{const f=ri(1,6);return mcq('Spatial',`Sur un dé classique, la somme de deux faces opposées vaut 7. Quelle face est opposée au ${f} ?`,7-f,[1,2,3,4,5,6].filter(x=>x!==7-f&&x!==f).slice(0,3),`7 − ${f} = ${7-f}.`,{t:20})},
 ()=>{const n=ri(2,4);return mcq('Spatial',`Un grand cube est fait de ${n} × ${n} × ${n} petits cubes. On peint toute sa surface. Combien de petits cubes ont exactement 3 faces peintes ?`,8,[4,6,12],'Seuls les 8 coins ont 3 faces peintes, quelle que soit la taille.',{t:40})}];
const MAT=[()=>{const r=[0,1,2].map(()=>{const a=ri(2,15),b=ri(2,15);return[a,b,a+b]});const ans=r[2][2];return mcq('Logique',`Grille : ${r[0].join(' · ')} | ${r[1].join(' · ')} | ${r[2][0]} · ${r[2][1]} · ?`,ans,[ans+1,ans-2,r[2][0]*r[2][1]],'Sur chaque ligne, le 3e nombre est la somme des deux premiers.',{t:40})},
 ()=>{const r=[0,1,2].map(()=>{const a=ri(2,9),b=ri(2,9);return[a,b,a*b]});const ans=r[2][2];return mcq('Logique',`Grille : ${r[0].join(' · ')} | ${r[1].join(' · ')} | ${r[2][0]} · ${r[2][1]} · ?`,ans,[ans+r[2][0],r[2][0]+r[2][1],ans-1],'Sur chaque ligne, le 3e nombre est le produit des deux premiers.',{t:40})}];
const CALC2=[
 ()=>{const d=[6,8,9,10,12,15][ri(0,5)],t=[30,40,45,50,60][ri(0,4)],v=Math.round(d/(t/60)*10)/10;return mcq('Calcul',`Tu parcours ${d} km en ${t} min. Quelle est ta vitesse moyenne ?`,fr(v)+' km/h',[fr(Math.round((v+2)*10)/10)+' km/h',fr(Math.round(d/t*100)/10)+' km/h',fr(Math.round((v-1.5)*10)/10)+' km/h'],`Vitesse = distance ÷ temps en heures : ${d} ÷ ${fr(t/60)} = ${fr(v)} km/h.`,{t:40})},
 ()=>{const p=ri(2,9)*10,x=[10,15,20,25,30][ri(0,4)],n=p*(1+x/100);return mcq('Calcul',`Un prix de ${p} € augmente de ${x} %. Nouveau prix ?`,fr(n)+' €',[fr(p+x)+' €',fr(n+p/10)+' €',fr(p*x/100)+' €'],`${p} × ${fr(1+x/100)} = ${fr(n)} €.`,{t:35})},
 ()=>{const u=ri(2,6),pr=ri(3,9)*0.5,k=ri(7,12);const t=Math.round(pr*k*10)/10;return mcq('Calcul',`${u} cahiers coûtent ${fr(pr*u)} €. Combien coûtent ${k} cahiers ?`,fr(t)+' €',[fr(Math.round((t+pr)*10)/10)+' €',fr(Math.round((t-pr)*10)/10)+' €',fr(pr*u+k)+' €',fr(Math.round((t+2*pr)*10)/10)+' €'],`Prix d'un cahier : ${fr(pr)} €, × ${k} = ${fr(t)} €.`,{t:40})},
 ()=>{const a=ri(120,480),b=ri(45,299);return mcq('Calcul',`${a} − ${b} = ?`,a-b,[a-b+10,a-b-1,a-b+1],'',{t:20})},
 ()=>{const d=[2,3,4,5][ri(0,3)],n=ri(1,d-1),v=d*ri(5,40);return mcq('Calcul',`${n}/${d} de ${v} = ?`,v*n/d,[v/d,v*n/d+d,v-v*n/d],`${v} ÷ ${d} × ${n} = ${v*n/d}.`,{t:25})},
 ()=>{const v=ri(9,15),d=[3,5,6,10][ri(0,3)],m=Math.round(d/v*60);return mcq('Calcul',`À ${v} km/h, combien de temps pour faire ${d} km (arrondi à la minute) ?`,m+' min',[(m+5)+' min',(m-4)+' min',Math.round(v/d*10)+' min'],`Temps = ${d} ÷ ${v} h × 60 = ${m} min.`,{t:40})}];
let engQ=()=>{const[q,o,e]=ENG[ri(0,ENG.length-1)],s=shuf(o);return{cat:'Anglais',q,o:s,a:s.indexOf(o[0]),e,t:20}};
let calcQ=()=>ri(0,1)?PSY[ri(6,9)]():CALC2[ri(0,CALC2.length-1)]();
let logQ=()=>{const r=ri(0,9);return r<4?PSY[ri(0,5)]():r<8?SPA[ri(0,SPA.length-1)]():MAT[ri(0,1)]()};
let knowQ=()=>ri(0,4)===0?natoQ():kq(ri(0,1)?KA[ri(0,KA.length-1)]:K[ri(0,K.length-1)]);
function uniq(gen,n){const out=[],seen=new Set();let g=0;while(out.length<n&&g<n*8){g++;const q=gen();const k=q.q+'|'+(q.word||'')+'|'+q.o.join();if(!seen.has(k)){seen.add(k);out.push(q)}}return out}
const FICHES={
 Calcul:{t:'Calcul mental et problèmes',p:['Multiplier par 5 : multiplie par 10 puis divise par 2 (48 × 5 = 480 ÷ 2 = 240).','Multiplier par 9 : × 10 puis retire le nombre (37 × 9 = 370 − 37 = 333).','Pourcentages : 10 % = diviser par 10. 5 % = la moitié de 10 %. 15 % = 10 % + 5 %. 25 % = un quart.','Augmenter de x % = multiplier par (1 + x/100). Baisser de 20 % = × 0,8.','Vitesse = distance ÷ temps (en heures). 15 min = 0,25 h, 20 min = 1/3 h, 45 min = 0,75 h.','Règle de trois : ramène toujours à 1 unité, puis multiplie.','Méthode : 10 min par jour, chrono en main. Vise la justesse d\'abord, la vitesse ensuite.']},
 Suites:{t:'Suites logiques',p:['Calcule toujours l\'écart entre deux nombres consécutifs. S\'il est constant : suite +k.','Si l\'écart grandit vite, teste la multiplication (×2, ×3).','Si les écarts alternent (+5, −2, +5…), regarde un nombre sur deux.','Connais par cœur les carrés jusqu\'à 20² et les cubes jusqu\'à 10³.','Suite de Fibonacci : chaque terme = somme des deux précédents.','Pour les lettres, convertis en rang : A=1, B=2… et cherche l\'écart.']},
 Logique:{t:'Grilles et logique numérique',p:['Dans une grille, cherche la règle sur une ligne complète, puis vérifie-la sur la 2e avant de l\'appliquer.','Les règles fréquentes : somme, différence, produit, +k par colonne.','Si rien ne marche en ligne, teste en colonne.','Ne reste jamais bloqué : en épreuve chronométrée, passe et reviens.']},
 Spatial:{t:'Raisonnement spatial',p:['Rotations : un quart de tour = 90°. 4 quarts = retour au départ, donc ne garde que le reste de la division par 4.','Boussole : droite = +90°, gauche = −90°, demi-tour = 180°. Note la direction après chaque étape.','Miroir sur le côté : gauche et droite s\'inversent (b ↔ d). Miroir dessous : haut et bas s\'inversent (b ↔ p).','Horloge : 1 heure = 30°, 1 minute = 6° pour la grande aiguille.','Dé : faces opposées = 7. Cube peint : 8 coins à 3 faces, toujours.','Entraînement : dessine, puis fais-le de tête. Les jeux comme Tetris ou les patrons de cubes aident vraiment.']},
 Intrus:{t:'Intrus verbaux',p:['Trouve d\'abord ce qu\'ont en commun la majorité des mots (thème, sens, nature grammaticale).','Méfie-toi du piège du thème proche : « peureux » au milieu de synonymes de « courageux » parle bien de courage, mais en sens inverse.','Vérifie la nature : un nom au milieu d\'adjectifs, un verbe au milieu de noms.','Pour progresser : lis 10 min par jour (presse, romans) et cherche les synonymes des mots que tu ne connais pas.']},
 Anglais:{t:'Anglais',p:['Temps : prétérit avec un moment passé précis (yesterday, in 2020). Present perfect avec since / for / already / yet.','Prépositions : at + heure, on + jour, in + mois/année.','Faux amis fréquents : actually = en fait, eventually = finalement, sensible = raisonnable, library = bibliothèque.','Must = obligation, mustn\'t = interdiction, don\'t have to = pas obligé.','Look forward to / stop / enjoy + -ing.','Méthode : 15 min par jour. Une série ou un podcast en anglais sous-titré anglais, et 10 mots nouveaux notés par semaine.','Vocabulaire du renseignement à connaître : intelligence, threat, source, surveillance, deploy, briefing, headquarters.']},
 Mémoire:{t:'Mémoire',p:['Découpe une suite de chiffres en paquets : 4 8 1 9 3 7 → « 48 – 19 – 37 ».','Répète-la une fois dans ta tête pendant qu\'elle est affichée.','Associe à des repères : une année, un âge, un numéro connu.']},
 Concentration:{t:'Concentration (couleurs piégées)',p:['Le cerveau lit le mot avant de voir la couleur : force-toi à regarder la couleur, pas les lettres.','Astuce : fixe un bord des lettres plutôt que le mot entier.','Le sommeil et le sport améliorent directement ce score.']},
 Armée:{t:'Armée de Terre et renseignement',p:['Militaires du rang : soldat, caporal, caporal-chef. Sous-officiers : sergent, sergent-chef, adjudant, adjudant-chef, major. Officiers : sous-lieutenant, lieutenant, capitaine, commandant, lieutenant-colonel, colonel, puis généraux (2 à 5 étoiles).','Écoles : ENSOA à Saint-Maixent (sous-officiers), Saint-Cyr Coëtquidan (officiers).','Types de renseignement : ROHUM (humain), ROEM (signaux), ROIM (images), OSINT (sources ouvertes).','Premier cercle : DGSE (étranger), DGSI (intérieur), DRM (militaire), DRSD (protection défense), DNRED (douanes), Tracfin (finances).','Régiments à connaître : 2e RH à Haguenau (recherche humaine), 61e RA à Chaumont (drones), 54e RT à Haguenau (guerre électronique).','Alphabet OTAN : apprends 5 lettres par jour, en épelant ton nom, ta ville, les plaques d\'immatriculation.']},
 Connaissances:{t:'Culture générale et institutions',p:['Constitution du 4 octobre 1958. Président élu pour 5 ans, chef des armées (article 15).','577 députés, 348 sénateurs. 9 membres nommés au Conseil constitutionnel.','Infractions : contravention, délit, crime → tribunal de police, tribunal correctionnel, cour d\'assises.','Méthode : 10 min d\'actualité par jour (un journal, pas les réseaux) et une fiche par semaine sur un thème.']}};
const FMAP={Calcul:'Calcul',Suites:'Suites',Logique:'Logique',Spatial:'Spatial',Intrus:'Intrus',Anglais:'Anglais',Mémoire:'Mémoire',Concentration:'Concentration',Armée:'Armée',Grades:'Armée',Défense:'Armée',Gendarmerie:'Connaissances',Institutions:'Connaissances',Justice:'Connaissances',Europe:'Connaissances','Culture générale':'Connaissances'};
