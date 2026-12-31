"use strict";
/* ---------- quiz : nouvelles banques + tirage sans répétition ---------- */
/* Un paquet de cartes par banque : tout passe une fois avant qu'une question revienne. */
const DKEY='coach-prepa-decks';let DECKS={};try{DECKS=JSON.parse(localStorage.getItem(DKEY)||'{}')}catch(e){}
let DKT=null;const deckSave=()=>{clearTimeout(DKT);DKT=setTimeout(()=>{try{localStorage.setItem(DKEY,JSON.stringify(DECKS))}catch(e){}},300)};
function deal(name,n){let d=DECKS[name];if(!d||d.n!==n||!d.l.length){const last=d&&d.last;let l=shuf(Array.from({length:n},(_,i)=>i));if(n>1&&l[l.length-1]===last)l.unshift(l.pop());d=DECKS[name]={n,l,last}}
 const i=d.l.pop();d.last=i;deckSave();return i}
const draw=(name,arr)=>arr[deal(name,arr.length)];
/* niveau par thème : monte à 80 %, redescend sous 50 % */
const LVK='coach-prepa-lvl';let LVL={};try{LVL=JSON.parse(localStorage.getItem(LVK)||'{}')}catch(e){}
const lvl=m=>LVL[m]||1;
function lvlUp(m,r){if(!['calc','logic','mental'].includes(m))return 0;const o=lvl(m),n=r>=.8?Math.min(5,o+1):r<.5?Math.max(1,o-1):o;LVL[m]=n;try{localStorage.setItem(LVK,JSON.stringify(LVL))}catch(e){}return n-o}

/* === ANGLAIS === */
const GR2=[
['She has worked here ___ 2019.',['since','for','from','during'],'Since + point de départ (2019).'],
['We haven\'t seen him ___ three weeks.',['for','since','during','ago'],'For + durée.'],
['I met her two years ___.',['ago','since','before','for'],'Ago = il y a, toujours avec le prétérit.'],
['If it ___ tomorrow, we will stay inside.',['rains','will rain','rained','would rain'],'Condition réelle : if + présent, will + verbe.'],
['If I had known, I ___ you.',['would have called','would call','will call','had called'],'Regret : if + past perfect, would have + participe.'],
['I wish I ___ more time.',['had','have','will have','would have had'],'Wish + prétérit pour un souhait sur le présent.'],
['He asked me what I ___ doing.',['was','am','did','were'],'Discours indirect au passé, sans inversion.'],
['The house ___ in 1950.',['was built','built','has built','is building'],'Passif au prétérit : was + participe.'],
['A new base ___ next year.',['will be opened','will open it','opens by','is opening them'],'Passif futur : will be + participe.'],
['He is used to ___ early.',['getting up','get up','got up','gets up'],'Be used to + -ing = être habitué à.'],
['I used to ___ football as a child.',['play','playing','played','plays'],'Used to + verbe = habitude passée, terminée.'],
['She avoided ___ the question.',['answering','to answer','answer','answered'],'Avoid + -ing.'],
['They decided ___ the operation.',['to cancel','cancelling','cancel','cancelled'],'Decide + to + verbe.'],
['He managed ___ the door.',['to open','opening','open','opened'],'Manage + to = réussir à.'],
['Let me ___ you.',['help','to help','helping','helped'],'Let + personne + verbe sans to.'],
['The officer made them ___ again.',['run','to run','running','ran'],'Make + personne + verbe sans to.'],
['It\'s ___ expensive car I\'ve ever seen.',['the most','the more','most','more'],'Superlatif d\'un adjectif long : the most.'],
['This route is ___ as the other one.',['as long','so long','longer','more long'],'Égalité : as + adjectif + as.'],
['The more you train, ___ you get.',['the stronger','the strongest','stronger','more strong'],'The more…, the + comparatif.'],
['There are ___ people than yesterday.',['fewer','less','least','little'],'Fewer + dénombrable, less + indénombrable.'],
['I have ___ money left.',['little','few','many','a few'],'Money est indénombrable → little.'],
['She bought ___ umbrella.',['an','a','some','any'],'An devant un son voyelle.'],
['He studies at ___ university in Leeds.',['a','an','some','any'],'University commence par le son « you » → a.'],
['Neither of them ___ right.',['is','are','be','were being'],'Neither of + singulier en anglais soigné.'],
['Everybody ___ ready.',['is','are','be','have'],'Everybody se conjugue au singulier.'],
['The news ___ bad.',['is','are','were','have'],'News est singulier.'],
['The police ___ looking for him.',['are','is','was','has'],'Police est pluriel en anglais.'],
['You ___ better leave now.',['had','have','would','should'],'Had better = ferais mieux de.'],
['He ___ be at home, his lights are on.',['must','can\'t','mustn\'t','shall'],'Forte probabilité → must.'],
['She ___ be the thief, she was with me.',['can\'t','must','should','has to'],'Impossibilité logique → can\'t.'],
['You ___ have told me earlier!',['should','must','can','may'],'Reproche : should have + participe.'],
['___ I borrow your pen?',['May','Must','Will','Ought'],'Demande polie : may ou could.'],
['We don\'t ___ to hurry, we have time.',['have','must','need to','should'],'Don\'t have to = pas obligé.'],
['She speaks ___ than me.',['more slowly','slowlier','more slow','most slowly'],'Adverbe en -ly : more slowly.'],
['He works very ___.',['hard','hardly','harder','hardness'],'Hard = dur. Hardly = à peine.'],
['I ___ know him.',['hardly','hard','harder','hardest'],'Hardly = à peine.'],
['He was tired, ___ he kept walking.',['yet','because','so','unless'],'Yet = pourtant.'],
['___ the rain, they went out.',['Despite','Although','Because','However'],'Despite + nom. Although + phrase.'],
['___ it was raining, they went out.',['Although','Despite','In spite of','Because of'],'Although + sujet + verbe.'],
['Take a map ___ you get lost.',['in case','unless','so','whereas'],'In case = au cas où.'],
['I\'ll wait ___ you come back.',['until','by','since','during'],'Until = jusqu\'à ce que.'],
['Finish the report ___ Friday.',['by','until','since','at'],'By = au plus tard.'],
['He arrived ___ the airport at noon.',['at','to','in to','on'],'Arrive at + lieu précis, arrive in + ville ou pays.'],
['They arrived ___ London yesterday.',['in','at','to','on'],'Arrive in + ville.'],
['She is afraid ___ heights.',['of','from','by','with'],'Afraid of.'],
['He is responsible ___ the team.',['for','of','to','with'],'Responsible for.'],
['It depends ___ the weather.',['on','of','from','at'],'Depend on.'],
['He apologised ___ being late.',['for','of','about to','from'],'Apologise for + -ing.'],
['I\'m interested ___ history.',['in','by','for','on'],'Interested in.'],
['She succeeded ___ passing the test.',['in','to','at to','for'],'Succeed in + -ing.'],
['They walked ___ the bridge.',['across','through to','along of','into of'],'Across = d\'un côté à l\'autre.'],
['The cat is hiding ___ the bed.',['under','among','during','above of'],'Under = sous.'],
['Whose jacket is this? It\'s ___.',['mine','my','me','to me'],'Pronom possessif : mine.'],
['They hurt ___ during training.',['themselves','theirselves','theirself','their'],'Pronom réfléchi : themselves.'],
['The soldiers ___ boots were wet stopped.',['whose','who','which','whom'],'Whose = dont (possession).'],
['This is the town ___ I was born.',['where','which','when','that'],'Where pour un lieu.'],
['I don\'t know ___ he is angry.',['why','which','what','whose'],'Why = pourquoi.'],
['He left without ___ goodbye.',['saying','to say','say','said'],'Préposition + -ing.'],
['It\'s worth ___.',['trying','to try','try','tried'],'Worth + -ing.'],
['While I ___, the alarm went off.',['was sleeping','slept','have slept','sleep'],'Action en cours interrompue.'],
['When we arrived, the train ___.',['had already left','has already left','already leaves','was already leave'],'Action antérieure au passé → past perfect.'],
['This time tomorrow, I ___ to Paris.',['will be driving','will have drive','drive','am drive'],'Action en cours dans le futur : will be + -ing.'],
['How long ___ English?',['have you been learning','are you learning','do you learn','did you learning'],'Durée jusqu\'à maintenant → present perfect.'],
['She ___ to Germany twice.',['has been','has being','was being','goes'],'Been to = y être allé et revenu.'],
['Look at those clouds! It ___ rain.',['is going to','will to','shall be','is'],'Indice visible → be going to.'],
['Would you mind ___ the window?',['closing','to close','close','closed'],'Mind + -ing.'],
['He asked me ___ quiet.',['to be','be','being','that I am'],'Ask + personne + to.'],
['I\'d rather ___ at home.',['stay','to stay','staying','stayed'],'Would rather + verbe sans to.'],
['It was ___ cold that we left.',['so','such','too','very'],'So + adjectif + that.'],
['It was ___ a long march that he fell asleep.',['such','so','too','very'],'Such + a + nom.'],
['The bag is ___ heavy to carry.',['too','enough','so','such'],'Too + adjectif + to = trop… pour.'],
['He isn\'t old ___ to drive.',['enough','too','so','as'],'Adjectif + enough.'],
['You like it, ___ you?',['don\'t','do','aren\'t','isn\'t'],'Question tag : affirmatif → négatif.'],
['She can\'t swim, ___ she?',['can','can\'t','does','is'],'Question tag : négatif → affirmatif.'],
['Choose the correct spelling.',['beginning','begining','beggining','beginnig'],'Beginning : deux n au milieu.'],
['Choose the correct spelling.',['successful','succesful','successfull','sucessful'],'Successful : deux c, deux s, un l.'],
['Choose the correct spelling.',['address','adress','addres','adresse'],'Address : deux d, deux s.'],
['Choose the correct spelling.',['environment','environnement','enviroment','environement'],'Environment, attention au français.'],
['Choose the correct spelling.',['foreign','foriegn','foreing','forein'],'Foreign = étranger.'],
['« Currently » means…',['at the moment','in fact','finally','usually'],'Faux ami : currently = actuellement.'],
['« To attend a meeting » means…',['to be present at it','to wait for it','to cancel it','to prepare it'],'Faux ami : attend = assister à.'],
['« To rest » means…',['to relax','to stay somewhere','to arrest','to leave'],'Faux ami : rest = se reposer.'],
['« A journey » is…',['a trip','a day','a newspaper','a diary'],'Faux ami : journey = trajet, voyage.'],
['« Injury » means…',['a wound','an insult','a jury','a mistake'],'Faux ami : injury = blessure.'],
['« Eager » means…',['keen','angry','bitter','lazy'],'Eager = impatient, désireux.'],
['« To resume » work means…',['to start again','to summarise it','to stop it','to resign'],'Faux ami : resume = reprendre.'],
['« To give up » means…',['to stop trying','to offer','to wake up','to grow'],'Give up = abandonner.'],
['« To look after » someone means…',['to take care of them','to search for them','to follow them','to resemble them'],'Look after = s\'occuper de.'],
['« To put off » a meeting means…',['to postpone it','to attend it','to cancel it','to start it'],'Put off = reporter.'],
['« To find out » means…',['to discover','to lose','to go outside','to invent'],'Find out = découvrir, apprendre.'],
['« To run out of » water means…',['to have none left','to pour it','to drink it','to look for it'],'Run out of = ne plus avoir de.'],
['« To set up » a camp means…',['to install it','to leave it','to attack it','to burn it'],'Set up = installer.'],
['« To break down » means…',['to stop working','to break in half','to calm down','to enter'],'Break down = tomber en panne.'],
['« To turn down » an offer means…',['to refuse it','to accept it','to read it','to make it'],'Turn down = refuser.']];
const VOC={n:[['border','frontière'],['weapon','arme'],['soldier','soldat'],['battlefield','champ de bataille'],['shelter','abri'],['wound','blessure'],['prisoner','prisonnier'],['witness','témoin'],['evidence','preuves'],['spy','espion'],['tank','char'],['aircraft','avion'],['ship','navire'],['bullet','balle'],['helmet','casque'],['bridge','pont'],['trench','tranchée'],['ambush','embuscade'],['ceasefire','cessez-le-feu'],['peacekeeping','maintien de la paix'],['training','entraînement'],['leadership','sens du commandement'],['duty','devoir'],['rank','grade'],['target','cible'],['network','réseau'],['threat','menace'],['strength','force'],['weakness','faiblesse'],['skill','compétence'],['knowledge','connaissance'],['behaviour','comportement'],['law','loi'],['trial','procès'],['crime scene','scène de crime'],['government','gouvernement'],['election','élection'],['tax','impôt'],['health','santé'],['road','route'],['forest','forêt'],['hill','colline'],['river','rivière'],['coast','côte'],['storm','tempête'],['fog','brouillard'],['map','carte'],['shovel','pelle'],['rope','corde'],['flashlight','lampe torche'],['engine','moteur'],['fuel','carburant'],['tool','outil'],['luggage','bagages'],['schedule','emploi du temps'],['deadline','date limite'],['wage','salaire'],['advice','conseil'],['neighbour','voisin'],['stranger','inconnu']],
 v:[['to hide','se cacher'],['to protect','protéger'],['to shoot','tirer'],['to surrender','se rendre'],['to retreat','battre en retraite'],['to obey','obéir'],['to warn','avertir'],['to threaten','menacer'],['to gather','rassembler'],['to spread','répandre'],['to improve','améliorer'],['to increase','augmenter'],['to decrease','diminuer'],['to achieve','accomplir'],['to fail','échouer'],['to avoid','éviter'],['to allow','permettre'],['to forbid','interdire'],['to require','exiger'],['to provide','fournir'],['to deny','nier'],['to admit','admettre'],['to lie','mentir'],['to trust','faire confiance'],['to follow','suivre'],['to lead','mener'],['to carry','porter'],['to climb','grimper'],['to crawl','ramper'],['to swim','nager'],['to dig','creuser'],['to cross','traverser'],['to reach','atteindre'],['to escape','s\'échapper'],['to rescue','secourir'],['to investigate','enquêter'],['to disguise','déguiser'],['to encrypt','chiffrer'],['to translate','traduire'],['to share','partager']],
 a:[['brave','courageux'],['careful','prudent'],['dangerous','dangereux'],['safe','en sécurité'],['wounded','blessé'],['exhausted','épuisé'],['thirsty','assoiffé'],['hungry','affamé'],['silent','silencieux'],['loud','bruyant'],['narrow','étroit'],['wide','large'],['deep','profond'],['shallow','peu profond'],['heavy','lourd'],['light','léger'],['steep','raide'],['flat','plat'],['useful','utile'],['useless','inutile'],['rude','impoli'],['polite','poli'],['lazy','paresseux'],['clever','intelligent'],['selfish','égoïste'],['proud','fier'],['ashamed','honteux'],['aware','conscient'],['former','ancien'],['foreign','étranger'],['cheap','bon marché'],['strict','sévère'],['weak','faible'],['skilled','qualifié']]};
const IRR=[['begin','began','begun','commencer'],['break','broke','broken','casser'],['build','built','built','construire'],['buy','bought','bought','acheter'],['choose','chose','chosen','choisir'],['come','came','come','venir'],['drink','drank','drunk','boire'],['drive','drove','driven','conduire'],['eat','ate','eaten','manger'],['fall','fell','fallen','tomber'],['feel','felt','felt','ressentir'],['fight','fought','fought','combattre'],['find','found','found','trouver'],['fly','flew','flown','voler'],['forget','forgot','forgotten','oublier'],['give','gave','given','donner'],['go','went','gone','aller'],['grow','grew','grown','grandir'],['hide','hid','hidden','cacher'],['hold','held','held','tenir'],['keep','kept','kept','garder'],['know','knew','known','savoir'],['lead','led','led','mener'],['leave','left','left','partir'],['lose','lost','lost','perdre'],['meet','met','met','rencontrer'],['ride','rode','ridden','monter à'],['ring','rang','rung','sonner'],['run','ran','run','courir'],['see','saw','seen','voir'],['sell','sold','sold','vendre'],['shake','shook','shaken','secouer'],['sing','sang','sung','chanter'],['sleep','slept','slept','dormir'],['speak','spoke','spoken','parler'],['steal','stole','stolen','voler, dérober'],['swim','swam','swum','nager'],['take','took','taken','prendre'],['teach','taught','taught','enseigner'],['think','thought','thought','penser'],['throw','threw','thrown','lancer'],['wake','woke','woken','réveiller'],['wear','wore','worn','porter (vêtement)'],['win','won','won','gagner']];
const GRALL=[...ENG,...GR2],VOCL=Object.entries(VOC).flatMap(([k,l])=>l.map(([en,f])=>({k,en,f})));
function vocQ(){const i=deal('voc',VOCL.length*2),x=VOCL[i>>1],toF=i%2===0,oth=shuf(VOCL.filter(y=>y.k===x.k&&y!==x)).slice(0,3);
 return mcq('Anglais',toF?`Que veut dire « ${x.en} » ?`:`Comment dit-on « ${x.f} » en anglais ?`,toF?x.f:x.en,oth.map(y=>toF?y.f:y.en),`${x.en} = ${x.f}.`,{t:15})}
function irrQ(){const i=deal('irr',IRR.length*2),[b,p,pp,f]=IRR[i>>1],past=i%2===0,ans=past?p:pp;
 const reg=b+(b.endsWith('e')?'d':'ed'),d=[past?pp:p,reg,b,b+'en',b+'t'].filter(x=>x!==ans);
 return mcq('Anglais',past?`Prétérit de « ${b} » ?`:`Participe passé de « ${b} » ?`,ans,d,`${b} – ${p} – ${pp} (${f}).`,{t:15})}
engQ=function(){const k=draw('engType',['g','g','g','g','v','v','v','i']);if(k==='v')return vocQ();if(k==='i')return irrQ();const[q,o,e]=draw('gram',GRALL),s=shuf(o);return{cat:'Anglais',q,o:s,a:s.indexOf(o[0]),e,t:20}};

/* === ARMÉE ET CULTURE === */
const KA2=[
['Armée','Combien d\'hommes compte environ un groupe de combat d\'infanterie ?',['Une dizaine','Une trentaine','Une centaine','Trois cents'],'Groupe ≈ 10, section ≈ 30 à 40, compagnie ≈ 100 à 200.'],
['Armée','Qui commande en général une section ?',['Un lieutenant','Un colonel','Un caporal','Un général de brigade'],'Lieutenant ou sous-officier supérieur pour une section, sergent pour un groupe.'],
['Armée','Qui commande en général une compagnie ?',['Un capitaine','Un sergent','Un lieutenant-colonel','Un major'],'Le capitaine est « commandant d\'unité ».'],
['Armée','Qui commande un régiment ?',['Un colonel','Un capitaine','Un commandant','Un général de division'],'Le « chef de corps » est un colonel (ou un lieutenant-colonel).'],
['Armée','Quel est l\'ordre du plus petit au plus grand ?',['Groupe, section, compagnie, régiment','Section, groupe, régiment, compagnie','Compagnie, section, groupe, régiment','Groupe, compagnie, section, régiment'],'Puis viennent la brigade et la division.'],
['Armée','Dans la cavalerie, comment appelle-t-on l\'équivalent d\'une section ?',['Un peloton','Une batterie','Un escadron','Une escouade'],'Peloton = section, escadron = compagnie.'],
['Armée','Dans l\'artillerie, l\'équivalent d\'une compagnie est…',['une batterie','un peloton','un escadron','un bataillon'],'Compagnie (infanterie), escadron (cavalerie), batterie (artillerie).'],
['Armée','Comment s\'appelle le fusil d\'assaut qui remplace le FAMAS ?',['HK416 F','AK-47','MAS 36','FN Minimi'],'Le HK416 F est livré à l\'armée française depuis 2017.'],
['Armée','Le char de combat principal de l\'armée française est…',['le Leclerc','le Leopard 2','l\'Abrams','l\'AMX-30'],'Leopard 2 : Allemagne. Abrams : États-Unis.'],
['Armée','Le « Griffon » est…',['un véhicule blindé de transport','un hélicoptère','un missile','un drone'],'Le Griffon remplace le VAB, dans le programme Scorpion.'],
['Armée','Le « Jaguar » actuel de l\'armée de Terre est…',['un blindé de reconnaissance et de combat','un avion de chasse en service','un fusil de précision','un navire'],'Blindé à roues qui remplace l\'AMX-10 RC. L\'avion Jaguar a été retiré en 2005.'],
['Armée','Le canon CAESAR est…',['un canon de 155 mm monté sur camion','un char léger','un lance-roquettes antichar','un canon antiaérien'],'CAmion Équipé d\'un Système d\'ARtillerie.'],
['Armée','Le « Tigre » est…',['un hélicoptère de combat','un char','un drone','un sous-marin'],'Utilisé par l\'aviation légère de l\'armée de Terre (ALAT).'],
['Armée','Que signifie ALAT ?',['Aviation légère de l\'armée de Terre','Artillerie légère antichar de Terre','Avant-garde logistique de l\'armée de Terre','Atelier logistique de l\'armée de Terre'],'Ce sont les hélicoptères de l\'armée de Terre.'],
['Armée','Que signifie CIRFA ?',['Centre d\'information et de recrutement des forces armées','Centre interarmées de recherche et de formation','Commandement interrégional des forces armées','Centre d\'instruction rapide des forces armées'],'C\'est la porte d\'entrée pour s\'engager.'],
['Armée','Que veut dire « OPEX » ?',['Opération extérieure','Opération exceptionnelle','Ordre d\'exécution','Officier expérimenté'],'Une opération sur le territoire national est une « OPINT » ou « MISSINT ».'],
['Armée','L\'opération Sentinelle a été lancée après…',['les attentats de janvier 2015','la tempête de 1999','les JO de 2024','la guerre du Golfe'],'Protection du territoire national contre le terrorisme.'],
['Armée','Le CEMA est…',['le chef d\'état-major des armées','le centre d\'entraînement militaire avancé','le commandant de l\'école militaire','le conseil européen des ministres des Armées'],'Il conseille le gouvernement et commande les opérations, sous l\'autorité du président.'],
['Armée','Combien y a-t-il d\'armées au sens strict en France ?',['3 : Terre, Marine, Air et Espace','2 : Terre et Air','5 avec la police','4 avec les pompiers'],'La gendarmerie est une force armée à part, rattachée à l\'Intérieur.'],
['Armée','La Marine nationale a son école navale…',['près de Brest','à Toulon','à Marseille','au Havre'],'L\'École navale est à Lanvéoc, dans la rade de Brest.'],
['Armée','Qu\'est-ce qu\'un azimut ?',['Un angle mesuré depuis le nord','Une altitude','Une distance à vol d\'oiseau','Une vitesse de marche'],'On le mesure dans le sens des aiguilles d\'une montre.'],
['Armée','Sur une carte au 1/25 000, 1 cm représente…',['250 m','25 m','2,5 km','25 km'],'25 000 cm = 250 m.'],
['Armée','Des courbes de niveau très serrées indiquent…',['une pente raide','un terrain plat','une rivière','une forêt dense'],'Plus elles sont proches, plus ça monte vite.'],
['Armée','Sur une carte topographique, la couleur bleue indique…',['l\'eau','la végétation','les routes principales','le relief'],'Vert : végétation. Orange ou brun : relief.'],
['Armée','À quelle heure correspond 1830 en langage militaire ?',['18 h 30','8 h 30','6 h 30 du matin','18 min 30'],'On utilise toujours l\'heure sur 24 h.'],
['Armée','Le « secret professionnel » pour un militaire du renseignement signifie…',['ne rien divulguer, même à ses proches','ne parler qu\'à sa famille','publier après un an','ne rien dire à ses chefs'],'Seules les personnes qui ont le besoin d\'en connaître sont informées.'],
['Armée','Que signifie le « besoin d\'en connaître » ?',['On n\'accède qu\'aux informations utiles à sa mission','On doit tout savoir sur ses collègues','On peut demander tout document','On doit apprendre en continu'],'Être habilité ne suffit pas : il faut aussi en avoir besoin.'],
['Armée','Depuis 2021, quels sont les deux niveaux de classification en France ?',['Secret et Très secret','Confidentiel et Secret','Privé et Public','Restreint et Interdit'],'Le « Confidentiel Défense » a disparu en juillet 2021.'],
['Armée','Quelles sont les étapes du cycle du renseignement ?',['Orientation, recherche, exploitation, diffusion','Observation, tir, repli, rapport','Écoute, codage, destruction, silence','Recrutement, formation, mission, repos'],'La boucle recommence avec de nouvelles questions.'],
['Armée','Qu\'est-ce que le contre-espionnage ?',['Empêcher les services étrangers d\'agir','Espionner un pays voisin','Surveiller la presse','Coder les messages'],'En France, c\'est surtout le rôle de la DGSI.'],
['Armée','Le 13e RDP est connu pour…',['le renseignement humain en profondeur','les chars lourds','le secours en montagne','la musique militaire'],'13e régiment de dragons parachutistes, forces spéciales.'],
['Armée','Le COS est…',['le commandement des opérations spéciales','le centre opérationnel de sécurité civile','le corps des officiers supérieurs','le conseil des opérations de santé'],'Créé en 1992 après la guerre du Golfe.'],
['Armée','Le VBCI est…',['un véhicule blindé d\'infanterie à 8 roues','un missile','un char à chenilles','un avion de transport'],'Véhicule blindé de combat d\'infanterie.'],
['Armée','L\'A400M est…',['un avion de transport militaire','un avion de chasse','un hélicoptère','un satellite'],'Il transporte troupes, véhicules et parachutistes.'],
['Armée','Le Rafale est…',['un avion de combat polyvalent','un porte-avions','un hélicoptère d\'attaque','un drone'],'Construit par Dassault, utilisé par l\'armée de l\'Air et la Marine.'],
['Armée','Quel est le porte-avions français en service ?',['Charles de Gaulle','Clemenceau','Foch','Jeanne d\'Arc'],'À propulsion nucléaire, en service depuis 2001.'],
['Armée','Le bleuet est, en France, le symbole…',['du soutien aux anciens combattants et victimes de guerre','de la Marine','de la paix européenne','de la Résistance uniquement'],'L\'équivalent britannique est le coquelicot (poppy).'],
['Armée','Le saint patron des parachutistes est…',['saint Michel','sainte Barbe','sainte Geneviève','saint Georges'],'Sainte Barbe : artilleurs et pompiers. Saint Georges : cavalerie.'],
['Armée','Que commémore le 11 novembre ?',['L\'armistice de 1918','La victoire de 1945','Le débarquement','La libération de Paris'],'8 mai : victoire de 1945.'],
['Histoire','Quand a eu lieu le débarquement de Normandie ?',['6 juin 1944','8 mai 1945','18 juin 1940','15 août 1944'],'15 août 1944 : débarquement de Provence.'],
['Histoire','Quand de Gaulle lance-t-il son appel depuis Londres ?',['18 juin 1940','6 juin 1944','25 août 1944','3 septembre 1939'],'Sur les ondes de la BBC.'],
['Histoire','En quelle année a eu lieu la bataille de Verdun ?',['1916','1914','1918','1940'],'De février à décembre 1916.'],
['Histoire','Quand Strasbourg a-t-elle été libérée par la 2e DB ?',['Novembre 1944','Juin 1944','Mai 1945','Août 1944'],'Le 23 novembre 1944, par les troupes du général Leclerc.'],
['Histoire','Que promettait le serment de Koufra (1941) ?',['Combattre jusqu\'à ce que le drapeau flotte sur Strasbourg','Défendre Paris jusqu\'au bout','Ne jamais quitter l\'Afrique','Libérer la Corse'],'Prononcé par Leclerc et ses hommes en Libye.'],
['Histoire','Qui étaient les « malgré-nous » ?',['Des Alsaciens et Mosellans enrôlés de force dans l\'armée allemande','Des déserteurs de 1917','Des volontaires de la Résistance','Des soldats coloniaux'],'Environ 130 000 hommes à partir de 1942.'],
['Histoire','Qui a unifié la Résistance intérieure en 1943 ?',['Jean Moulin','Philippe Leclerc','Pierre Brossolette seul','Jean de Lattre'],'Il a présidé le Conseil national de la Résistance.'],
['Histoire','Quand le mur de Berlin est-il tombé ?',['1989','1991','1985','1968'],'9 novembre 1989. L\'URSS disparaît en 1991.'],
['Histoire','La guerre d\'Algérie s\'est déroulée de…',['1954 à 1962','1946 à 1954','1962 à 1968','1939 à 1945'],'1946-1954 : guerre d\'Indochine.'],
['Histoire','Quelle bataille perdue marque la fin de la guerre d\'Indochine en 1954 ?',['Diên Biên Phu','Camerone','Bir Hakeim','Sedan'],'Camerone (1863) est célébrée par la Légion étrangère.'],
['Histoire','Que commémore la Légion étrangère le 30 avril ?',['Le combat de Camerone','La victoire de Verdun','Le débarquement de Provence','La création de l\'OTAN'],'Au Mexique, en 1863 : une soixantaine de légionnaires contre environ 2 000 hommes.'],
['Histoire','En quelle année la France a-t-elle suspendu le service militaire obligatoire (loi) ?',['1997','1981','2007','1968'],'Loi du 28 octobre 1997, derniers appelés en 2001.'],
['International','Combien de membres permanents compte le Conseil de sécurité de l\'ONU ?',['5','15','10','7'],'États-Unis, Russie, Chine, France, Royaume-Uni, avec droit de veto.'],
['International','Où se trouve le siège de l\'OTAN ?',['Bruxelles','Genève','New York','Strasbourg'],'New York : ONU. Strasbourg : Parlement européen.'],
['International','L\'article 5 du traité de l\'OTAN prévoit…',['qu\'une attaque contre un membre concerne tous les membres','la dissolution de l\'alliance','la création d\'une monnaie','l\'interdiction du nucléaire'],'Invoqué une seule fois, après le 11 septembre 2001.'],
['International','Quels sont deux pays entrés dans l\'OTAN en 2023 et 2024 ?',['La Finlande et la Suède','L\'Ukraine et la Géorgie','L\'Autriche et la Suisse','L\'Irlande et Malte'],'Finlande en avril 2023, Suède en mars 2024.'],
['International','Combien d\'États membres compte l\'Union européenne depuis 2020 ?',['27','28','25','30'],'28 avant le départ du Royaume-Uni.'],
['International','Quelle est la capitale de l\'Ukraine ?',['Kyiv','Minsk','Varsovie','Odessa'],'Minsk : Biélorussie. Varsovie : Pologne.'],
['International','Où siège la Cour pénale internationale ?',['La Haye','Genève','Strasbourg','Bruxelles'],'Aux Pays-Bas. Strasbourg accueille la Cour européenne des droits de l\'homme.'],
['International','Quel détroit relie la Méditerranée à l\'Atlantique ?',['Gibraltar','Ormuz','Le Bosphore','Malacca'],'Ormuz : golfe Persique, passage majeur du pétrole.'],
['International','Quel canal relie la Méditerranée à la mer Rouge ?',['Suez','Panama','Corinthe','Kiel'],'En Égypte, ouvert en 1869.'],
['Institutions','Qui vote la loi en France ?',['Le Parlement','Le Conseil constitutionnel','Le président','Les préfets'],'Assemblée nationale et Sénat.'],
['Institutions','Qui représente l\'État dans un département ?',['Le préfet','Le maire','Le président du conseil départemental','Le député'],'Nommé par décret du président.'],
['Institutions','Qui nomme le Premier ministre ?',['Le président de la République','L\'Assemblée nationale','Le Sénat','Le Conseil d\'État'],'Article 8 de la Constitution.'],
['Institutions','Les lois sur la laïcité datent d\'abord de…',['1905','1789','1958','1881'],'Loi de séparation des Églises et de l\'État. Elle ne s\'applique pas en Alsace-Moselle.'],
['Cyber','Le « phishing » consiste à…',['tromper quelqu\'un pour lui voler ses identifiants','chiffrer ses propres données','réparer un réseau','surveiller une salle serveur'],'Hameçonnage : faux mail, faux site.'],
['Cyber','Un « rançongiciel »…',['bloque des données et exige un paiement','accélère un ordinateur','protège un réseau','efface les cookies'],'En anglais : ransomware.'],
['Cyber','Quelle agence française est chargée de la sécurité informatique de l\'État ?',['L\'ANSSI','La CNIL','L\'Arcep','La DRM'],'La CNIL protège les données personnelles.'],
['Cyber','La double authentification consiste à…',['prouver son identité avec deux éléments différents','taper deux fois son mot de passe','avoir deux comptes','changer de mot de passe chaque jour'],'Par exemple un mot de passe et un code sur le téléphone.']];
const KALL=[...K.filter(x=>x[0]!=='Gendarmerie'&&!/gendarmerie|chef des armées selon|OTAN a-t-elle/i.test(x[1])),...KA,...KA2];
const natoN=natoQ;natoQ=function(){const w=['ALSACE','HUSSARD','RADAR','DRONE','CARTE','SIGNAL','PATROUILLE','BOUSSOLE'];if(ri(0,2))return natoN();const s=w[ri(0,w.length-1)].slice(0,ri(3,4)).split(''),sp=x=>x.map(c=>NATO[c.charCodeAt(0)-65]).join(' '),d=[0,1,2].map(()=>{const y=s.slice(),i=ri(0,y.length-1);y[i]=String.fromCharCode(65+(y[i].charCodeAt(0)-65+ri(1,24))%26);return sp(y)});return mcq('Armée',`Épelle « ${s.join('')} » en alphabet OTAN.`,sp(s),d,`${s.map(c=>c+' = '+NATO[c.charCodeAt(0)-65]).join(', ')}.`,{t:25})};
knowQ=function(){return deal('knowType',8)===0?natoQ():kq(draw('know',KALL))};
Object.assign(FMAP,{Histoire:'Connaissances',International:'Connaissances',Cyber:'Armée',Vocabulaire:'Intrus',Verbal:'Logique',Figures:'Figures',Dominos:'Dominos',Attention:'Concentration'});

/* === INTRUS ET VOCABULAIRE === */
const FAM={
 nature:{'fruits':['pomme','poire','cerise','abricot','framboise','mangue','raisin'],'légumes':['carotte','poireau','navet','brocoli','courgette','épinard'],'arbres':WORDS.arbres,'fleurs':WORDS.fleurs,'céréales':['blé','orge','avoine','seigle','maïs','riz']},
 animaux:{'oiseaux':WORDS.oiseaux,'poissons':WORDS.poissons,'mammifères':['renard','chevreuil','sanglier','loup','castor','blaireau'],'insectes':['fourmi','abeille','moustique','libellule','coccinelle','guêpe'],'reptiles':['lézard','vipère','tortue','crocodile','couleuvre','iguane']},
 matière:{'métaux':WORDS.métaux,'roches':WORDS.roches,'tissus':['coton','lin','soie','laine','velours','satin'],'gaz':['oxygène','azote','hélium','méthane','argon','ozone']},
 objets:{'outils':WORDS.outils,'instruments':WORDS.instruments,'ustensiles de cuisine':['casserole','louche','passoire','poêle','spatule','fouet'],'meubles':['armoire','commode','buffet','table','bibliothèque','tabouret'],'vêtements':['pantalon','chemise','veste','manteau','gilet','pull']},
 armée:{'grades':WORDS.grades,'véhicules':WORDS.véhicules,'unités':['section','compagnie','régiment','brigade','division','bataillon'],'armes':['fusil','pistolet','mortier','grenade','mitrailleuse','lance-roquettes'],'équipements':['casque','gourde','boussole','jumelles','treillis','sac à dos']},
 géo:{'capitales':['Rome','Madrid','Vienne','Lisbonne','Athènes','Oslo'],'pays':['Italie','Espagne','Norvège','Portugal','Grèce','Pologne'],'fleuves français':['Loire','Seine','Garonne','Rhône','Rhin'],'montagnes':['Vosges','Alpes','Pyrénées','Jura','Andes','Himalaya']},
 métiers:{'métiers du bâtiment':['maçon','couvreur','plombier','charpentier','carreleur','électricien'],'métiers de santé':['infirmier','chirurgien','dentiste','sage-femme','pharmacien','kinésithérapeute'],'métiers du droit':['avocat','magistrat','notaire','greffier','procureur','huissier']},
 nature_mots:{'verbes':['courir','marcher','ramper','nager','sauter','grimper'],'noms de mouvement':['course','marche','saut','nage','escalade','chute'],'adverbes':['rapidement','lentement','doucement','souvent','jamais','toujours']},
 comportement:{'prudence':['prudent','vigilant','avisé','circonspect','attentif'],'imprudence':['téméraire','imprudent','inconscient','irréfléchi','écervelé'],'générosité':['généreux','charitable','altruiste','désintéressé'],'avarice':['avare','radin','pingre','cupide'],'orgueil':['orgueilleux','vaniteux','prétentieux','arrogant','hautain'],'modestie':['modeste','humble','effacé','discret'],'obstination':['têtu','obstiné','entêté','tenace','buté']},
 parole:{'parler fort':['crier','hurler','vociférer','brailler','s\'égosiller'],'parler bas':['chuchoter','murmurer','susurrer','marmonner'],'critiquer':['blâmer','réprimander','désapprouver','condamner','fustiger'],'louer':['féliciter','complimenter','louer','encenser','acclamer']},
 sentiments:{'joie':WORDS.joie,'tristesse':WORDS.tristesse,'colère':['furieux','irrité','courroucé','exaspéré','enragé'],'peur':WORDS.peur,'calme':WORDS.calme},
 taille:{'grandeur':WORDS.grandeur,'petitesse':WORDS.petitesse,'rapidité':WORDS.rapidité,'lenteur':WORDS.lenteur}};
const FAMP=Object.entries(FAM).flatMap(([f,g])=>{const k=Object.keys(g);return k.flatMap(a=>k.filter(b=>b!==a&&!(f==='comportement'&&g[a].length<4)).map(b=>[f,a,b]))});
intrusQ=function(){const[f,a,b]=draw('intrus',FAMP),A=FAM[f][a],good=shuf(A).slice(0,4),odd=shuf(FAM[f][b].filter(x=>!A.includes(x)))[0],o=shuf([...good,odd]);
 const why=o.map(x=>x===odd?`« ${x} » appartient à « ${b} » : c'est l'intrus.`:`« ${x} » appartient à « ${a} », comme ${good.filter(g=>g!==x).slice(0,2).map(g=>'« '+g+' »').join(' et ')}.`);
 return{cat:'Intrus',q:'Quel mot est l\'intrus ?',o,a:o.indexOf(odd),why,e:`Groupe « ${a} » : ${good.join(', ')}. « ${odd} » relève de « ${b} ».`,t:20}};
EXS[2][3]=intrusQ;
const SYN=[['éphémère','passager',['éternel','fragile','brillant']],['laconique','bref',['triste','bavard','élégant']],['prolixe','bavard',['riche','bref','fertile']],['exhaustif','complet',['fatigant','partiel','rapide']],['succinct','court',['détaillé','sucré','exact']],['perspicace','clairvoyant',['tenace','naïf','pressé']],['obsolète','dépassé',['moderne','interdit','rare']],['inéluctable','inévitable',['impossible','improbable','injuste']],['pugnace','combatif',['malodorant','paresseux','peureux']],['véhément','passionné',['calme','mécanique','violet']],['probité','honnêteté',['probabilité','richesse','prudence']],['concis','bref',['confus','long','précieux']],['altruiste','généreux',['égoïste','élevé','distant']],['stoïque','impassible',['nerveux','joyeux','stupide']],['candide','naïf',['rusé','malade','sucré']],['pragmatique','réaliste',['rêveur','politique','lent']],['futile','insignifiant',['utile','fragile','secret']],['cupide','avide',['amoureux','stupide','généreux']],['taciturne','silencieux',['nocturne','bavard','têtu']],['opiniâtre','persévérant',['changeant','drogué','indécis']],['corroborer','confirmer',['contredire','collaborer','détruire']],['entraver','gêner',['aider','ouvrir','traverser']],['élucider','éclaircir',['cacher','éviter','illuminer']],['réfuter','contredire',['approuver','refuser poliment','répéter']],['dissimuler','cacher',['imiter','montrer','disperser']],['préconiser','recommander',['interdire','prévoir','précéder']],['atténuer','diminuer',['aggraver','attendre','atteindre']],['divulguer','révéler',['cacher','diviser','amuser']],['proscrire','interdire',['autoriser','écrire','prescrire']],['enfreindre','violer une règle',['respecter','ralentir','casser un objet']],['scinder','diviser',['unir','briller','signer']],['fallacieux','trompeur',['véridique','fatal','facile']],['tangible','concret',['abstrait','tendre','fragile']],['imminent','tout proche',['célèbre','lointain','dangereux']],['éminent','remarquable',['proche','ordinaire','élevé en altitude']],['sporadique','occasionnel',['constant','sportif','spontané']],['ambigu','équivoque',['clair','large','ambitieux']],['intègre','honnête',['corrompu','entier','intégral']],['antagoniste','adversaire',['allié','ancien','héros']],['subalterne','subordonné',['supérieur','souterrain','remplaçant']]];
const ANT=[['vigilant','distrait',['attentif','prudent','éveillé']],['aggraver','atténuer',['empirer','alourdir','accuser']],['loquace','silencieux',['bavard','local','rapide']],['hostile','amical',['ennemi','étranger','froid']],['superflu','nécessaire',['inutile','luxueux','excessif']],['s\'enrichir','s\'appauvrir',['gagner','économiser','vendre']],['accélérer','ralentir',['courir','précipiter','avancer']],['transparent','opaque',['clair','fin','visible']],['victoire','défaite',['succès','combat','triomphe']],['construire','démolir',['bâtir','réparer','dessiner']],['précis','vague',['exact','court','net']],['offensif','défensif',['agressif','choquant','rapide']],['novice','expert',['débutant','jeune','moine']],['augmenter','diminuer',['croître','ajouter','monter']],['souple','rigide',['élastique','mince','doux']],['unanime','partagé',['commun','anonyme','général']],['fertile','stérile',['riche','vert','cultivé']],['nier','avouer',['refuser','mentir','cacher']],['optimiste','pessimiste',['joyeux','confiant','réaliste']],['rassembler','disperser',['réunir','trier','compter']],['permanent','temporaire',['durable','constant','présent']],['méfiant','confiant',['prudent','soupçonneux','craintif']],['audacieux','timoré',['hardi','rusé','rapide']],['homogène','disparate',['uniforme','régulier','mélangé avec soin']]];
function synQ(){const i=deal('syn',SYN.length+ANT.length),s=i<SYN.length,[w,a,d]=s?SYN[i]:ANT[i-SYN.length];return mcq('Vocabulaire',s?`Quel mot est le plus proche de « ${w} » ?`:`Quel est le contraire de « ${w} » ?`,a,d,s?`${cap(w)} = ${a}.`:`${cap(w)} ≠ ${a}.`,{t:20})}
const verbQ=()=>draw('vType',[0,0,1])?synQ():intrusQ();
