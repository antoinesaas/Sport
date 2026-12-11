"use strict";
function ivNext(){const b=cur();R.iv.i++;R.iv.last=-1;
 if(R.iv.i>=b.steps.length){beep(1200,400);R.res[b.id]=Math.round(b.steps.reduce((a,s)=>a+s.s,0)/60);nextB();return}
 beep(1000,260);R.iv.left=b.steps[R.iv.i].s*1000;if(R.iv.run)R.iv.end=Date.now()+R.iv.left;rRender()}
function tick(){if(!R||R.pre||!R.pl)return;const now=Date.now();
 if(R.rest){const l=(R.rest.end-now)/1000,s=Math.ceil(l),e=$('#rtm');if(e)e.textContent=mmss(s);if(s<=3&&s>0&&s!==R.rest.last){R.rest.last=s;beep(660,90)}if(l<=0){beep(1200,300);R.rest=null;rRender()}return}
 const b=cur();if(!b)return;
 if(b.t==='iv'&&R.iv&&R.iv.run){const l=R.iv.end-now,s=Math.ceil(l/1000),e=$('#ivt');if(e)e.textContent=mmss(s);if(s<=3&&s>0&&s!==R.iv.last){R.iv.last=s;beep(660,90)}if(l<=0)ivNext()}
 if(R.sw){const el=swE(),e=$('#swt');if(e)e.textContent=mmss(el);if(b.t==='run'&&R.sw.st&&!R.sw.beeped&&el>=b.min*60){R.sw.beeped=true;beep(1200,300);setTimeout(()=>beep(1200,300),400);toast('Objectif de temps atteint.')}}}
function saveSession(){const pl=R.pl,d=R.d,res=R.res;
 put({id:'s-'+d,type:'session',date:d,key:pl.key,title:pl.title,res,rpe:R.rpe,energy:R.energy,sleep:R.sleep,light:R.light,min:Math.max(1,Math.round((Date.now()-R.t0)/60000)),note:F.note||'',at:Date.now()});
 const km=pn(F.km),mn=pn(F.min);
 if(pl.B.some(b=>['run','ruck','walk','int'].includes(b.id))&&(km||mn))put({id:uid('r'),type:'run',date:d,km,min:mn,hr:pn(F.hr),kind:pl.B.some(b=>b.id==='ruck')?'ruck':pl.B.some(b=>b.id==='walk')?'walk':'run',src:F.src||'manuel'});
 let msg='';
 if(pl.key==='T'){const t={id:'t-'+d,type:'test',date:d};for(const b of pl.B){const v=res[b.id];if(typeof v==='number'&&v>0)t[b.id]=v}put(t);
  const m=[];if(t.push){if(t.push!==S.set.max.push)m.push(`pompes ${S.set.max.push} → ${t.push}`);S.set.max.push=t.push;S.set.adj.push=1}if(t.pull){if(t.pull!==S.set.max.pull)m.push(`tractions ${S.set.max.pull} → ${t.pull}`);S.set.max.pull=t.pull;S.set.adj.pull=1}
  putSet();msg=m.length?'Records mis à jour : '+m.join(', ')+'. Tes séances suivent.':'Tests enregistrés.'}
 else msg=adapt(pl,res,R.rpe);
 R.saved=true;closeRun(true);toast(msg||'Séance enregistrée.')}
/* ---------- quiz ---------- */
const K=[
['Grades','Quel est le premier grade de sous-officier de carrière dans la gendarmerie ?',['Gendarme','Brigadier','Caporal-chef','Aspirant'],"Après l'école, l'élève gendarme devient gendarme, l'équivalent de maréchal des logis dans l'armée."],
['Grades','Quel grade vient juste après « gendarme » ?',['Maréchal des logis-chef','Adjudant','Major','Brigadier-chef'],'Gendarme, maréchal des logis-chef, adjudant, adjudant-chef, major.'],
['Grades','Quel est le grade le plus élevé des sous-officiers ?',['Major','Adjudant-chef','Aspirant','Lieutenant'],"Le major est au sommet ; l'aspirant est un élève officier."],
['Grades','Combien d\'étoiles porte un général de division ?',['3','2','4','5'],'Brigade 2, division 3, corps d\'armée 4, armée 5.'],
['Grades','Dans la gendarmerie, quel grade correspond à « commandant » ?',["Chef d'escadron",'Chef de bataillon','Capitaine de corvette','Commandant de brigade'],"Comme dans la cavalerie, on dit chef d'escadron(s)."],
['Grades','Quel ordre est correct, du plus bas au plus haut ?',['Sous-lieutenant, lieutenant, capitaine','Lieutenant, sous-lieutenant, capitaine','Capitaine, lieutenant, colonel','Lieutenant, capitaine, sous-lieutenant'],'Ensuite viennent commandant, lieutenant-colonel et colonel.'],
['Grades','Dans l\'infanterie, quel grade équivaut à « maréchal des logis » ?',['Sergent','Caporal','Adjudant','Brigadier'],'Maréchal des logis dans la cavalerie, l\'artillerie et la gendarmerie, sergent ailleurs.'],
['Gendarmerie','Depuis 2009, la gendarmerie est rattachée au ministère…',["de l'Intérieur",'des Armées','de la Justice','des Outre-mer'],"La loi du 3 août 2009 l'a rattachée à l'Intérieur. Les gendarmes gardent leur statut militaire."],
['Gendarmerie','Quelle est la devise de la gendarmerie ?',["Pour la Patrie, l'honneur et le droit",'Honneur et Patrie','Servir et protéger','Qui ose gagne'],"« Honneur et Patrie » est inscrit sur les drapeaux de l'armée."],
['Gendarmerie','Qui est la sainte patronne des gendarmes ?',['Sainte Geneviève','Sainte Barbe','Saint Michel','Jeanne d\'Arc'],'Fêtée le 26 novembre. Sainte Barbe : pompiers et artilleurs. Saint Michel : parachutistes.'],
['Gendarmerie','En quelle année le GIGN a-t-il été créé ?',['1974','1968','1983','1995'],'Créé en 1974, après la prise d\'otages des JO de Munich en 1972.'],
['Gendarmerie','Que veut dire PSIG ?',["Peloton de surveillance et d'intervention de la gendarmerie","Patrouille spéciale d'intervention de gendarmerie","Pôle de sécurité et d'investigation générale","Peloton spécialisé d'interpellation"],"Unité d'intervention rapide des compagnies de gendarmerie départementale."],
['Gendarmerie','Le PGHM est spécialisé dans…',['le secours en montagne','la sécurité routière','la cybercriminalité','le maintien de l\'ordre'],'Peloton de gendarmerie de haute montagne.'],
['Gendarmerie','De quelle institution la gendarmerie est-elle l\'héritière ?',['La maréchaussée','La garde nationale','Les mousquetaires','La garde impériale'],'La maréchaussée devient gendarmerie nationale en 1791.'],
['Gendarmerie','Qui commande la gendarmerie nationale ?',['Le directeur général de la gendarmerie nationale','Le chef d\'état-major des armées','Le préfet de police','Le ministre des Armées'],'Le DGGN, un général d\'armée.'],
['Gendarmerie','Quelle part de la population française la gendarmerie protège-t-elle environ ?',['La moitié','Un quart','Les trois quarts','10 %'],'Environ la moitié de la population, sur la grande majorité du territoire.'],
['Institutions','Qui est le chef des armées selon la Constitution ?',['Le président de la République','Le Premier ministre','Le ministre des Armées','Le chef d\'état-major des armées'],'Article 15 de la Constitution.'],
['Institutions','Quand la Constitution de la Ve République a-t-elle été adoptée ?',['1958','1946','1962','1981'],'Promulguée le 4 octobre 1958.'],
['Institutions','Quelle est la durée du mandat présidentiel ?',['5 ans','7 ans','4 ans','6 ans'],'Le quinquennat est appliqué depuis 2002.'],
['Institutions','Combien y a-t-il de députés à l\'Assemblée nationale ?',['577','348','500','925'],'348, c\'est le nombre de sénateurs.'],
['Institutions','Combien de membres nommés siègent au Conseil constitutionnel ?',['9','12','7','15'],'Nommés pour 9 ans, renouvelés par tiers.'],
['Institutions','L\'article 1er de la Constitution dit que la France est une République…',['indivisible, laïque, démocratique et sociale','libre, égale et fraternelle','une, souveraine et indépendante','laïque, unie et solidaire'],'Liberté, Égalité, Fraternité est la devise, pas l\'article 1er.'],
['Institutions','Où Rouget de Lisle a-t-il composé La Marseillaise en 1792 ?',['Strasbourg','Marseille','Paris','Lyon'],'Chant de guerre pour l\'armée du Rhin, composé à Strasbourg.'],
['Institutions','En quelle année a été adoptée la Déclaration des droits de l\'homme et du citoyen ?',['1789','1793','1848','1905'],'26 août 1789.'],
['Justice','Quelles sont les trois catégories d\'infractions ?',['Contraventions, délits, crimes','Fautes, délits, crimes','Amendes, délits, peines','Contraventions, fautes, crimes'],'Du moins grave au plus grave.'],
['Justice','Quelle juridiction juge les délits ?',['Le tribunal correctionnel','La cour d\'assises','Le tribunal de police','Le Conseil d\'État'],'Tribunal de police : contraventions. Cour d\'assises : crimes.'],
['Justice','Quelle est la durée de base d\'une garde à vue ?',['24 h, renouvelable une fois','12 h','48 h, non renouvelable','72 h'],'Soit 48 h au total en droit commun.'],
['Justice','Sous la direction de qui s\'exerce la police judiciaire ?',['Le procureur de la République','Le préfet','Le maire','Le juge des enfants'],'Code de procédure pénale, article 12.'],
['Défense','Quel service de renseignement extérieur dépend du ministère des Armées ?',['La DGSE','La DGSI','TRACFIN','La DNRED'],'La DGSI dépend du ministère de l\'Intérieur.'],
['Défense','En quelle année l\'OTAN a-t-elle été créée ?',['1949','1945','1957','1966'],'En 1966, la France quitte le commandement intégré. Elle le réintègre en 2009.'],
['Europe','Quelle institution européenne siège à Strasbourg ?',['Le Parlement européen','La Commission européenne','La Banque centrale européenne','La Cour de justice de l\'UE'],'Commission à Bruxelles, BCE à Francfort, CJUE à Luxembourg.'],
['Europe','De quelle organisation dépend la Cour européenne des droits de l\'homme ?',['Le Conseil de l\'Europe','L\'Union européenne','L\'ONU','L\'OTAN'],'Elle siège aussi à Strasbourg.'],
['Europe','Quel est le numéro d\'urgence européen ?',['112','17','15','911'],'17 : police et gendarmerie. 15 : SAMU. 18 : pompiers.']];
