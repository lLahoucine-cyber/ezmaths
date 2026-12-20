/* =====================================================================
   Programmes officiels : un bloc en fin de sommaire pour chaque classe.
   Sources : Bulletin officiel (BO n° 16 du 17-4-2025, BO n° 10 du 5-3-2026,
   BO n° 14 du 2-4-2026). Les numéros de page renvoient au PDF de l’annexe.
   Pour une rubrique : [titre, page, chapitres d’EZ Maths ('T' = transversal)].
   ===================================================================== */
const BO14='Arrêté du 26 février 2026 · BO n° 14 du 2 avril 2026',BOH14='https://www.education.gouv.fr/bo/2026/Hebdo14/',EDUDOC='https://www.education.gouv.fr/sites/default/files/document/';
const PC3={titre:'Programme de mathématiques pour le cycle 3',ref:'Arrêté du 10 avril 2025 · BO n° 16 du 17 avril 2025',bo:'https://education.gouv.fr/bo/2025/Hebdo16/MENE2504620A',pre:['Principes du programme',2]};
const PC4={titre:'Programme de mathématiques pour le cycle 4',ref:'Arrêté du 18 février 2026 · BO n° 10 du 5 mars 2026',bo:'https://www.education.gouv.fr/bo/2026/Hebdo10/MENE2602912A',
  pdf:EDUDOC+'Annexe%202%20%E2%80%93%20Programme%20de%20math%C3%A9matiques%20pour%20le%20cycle%204-480716.pdf',pre:['Principes du programme',2]};
const PRE_LYC=['Préambule : intentions, compétences, organisation',1];
const C4NOTE=n=>`Le texte couvre tout le cycle 4 (5e, 4e, 3e) : seules les parties de ${n} sont listées ici.`;

const OFFICIELS={
 '6e':{...PC3,debut:2025,en:'en sixième',cycle:'Le texte couvre tout le cycle 3 (CM1, CM2, 6e) : seules les parties de sixième sont listées ici.',blocs:[
  {t:'Nombres, calcul et résolution de problèmes',p:13,items:[['Les nombres entiers et décimaux',13],['Les fractions',14],['Algèbre',16]]},
  {t:'Grandeurs et mesures',p:19,items:[['Les longueurs',19],['Les aires',19],['Les volumes',20],['Le repérage dans le temps et les durées',20]]},
  {t:'Espace et géométrie',p:22,items:[['Étude de configurations planes',22],['La vision dans l’espace',23]]},
  {t:'Organisation et gestion de données, probabilités',p:25,items:[['Organisation et gestion de données',25],['Les probabilités',26]]},
  {t:'La proportionnalité',p:27},
  {t:'Initiation à la pensée informatique',p:28}]},
 '5e':{...PC4,debut:2026,en:'en cinquième',cycle:C4NOTE('cinquième'),blocs:[
  {t:'Nombres et calculs',p:7,items:[['Opérations',7],['Nombres relatifs',7],['Nombres rationnels',8],['Puissances',8],['Calcul littéral et algébrique',8]]},
  {t:'Espace et géométrie',p:12,items:[['Repérage sur une droite et dans le plan',12],['Représentation de l’espace',12],['Transformations',12],['Angles',13],['Triangles',13],['Parallélogrammes',13]]},
  {t:'Organisation et gestion de données, probabilités',p:16,items:[['Statistiques',16],['Probabilités',16]]},
  {t:'Proportionnalité, fonctions',p:18,items:[['Proportionnalité',18],['Fonctions',19]]},
  {t:'La pensée informatique',p:20}]},
 '4e':{...PC4,debut:2027,en:'en quatrième',ancien:'D’ici là, la quatrième suit l’ancien programme du cycle 4.',cycle:C4NOTE('quatrième'),blocs:[
  {t:'Nombres et calculs',p:9,items:[['Opérations sur les nombres relatifs',9],['Nombres rationnels',9],['Puissances',9],['Racine carrée',10],['Calcul littéral et algébrique',10]]},
  {t:'Espace et géométrie',p:14,items:[['Transformations',14],['Repérage sur une droite et dans le plan',14],['Représentation de l’espace',14],['Parallélogrammes et translations',14],['Triangles',14]]},
  {t:'Organisation et gestion de données, probabilités',p:17,items:[['Statistiques',17],['Probabilités',17]]},
  {t:'Proportionnalité, fonctions',p:19,items:[['Proportionnalité',19],['Fonctions',19]]},
  {t:'La pensée informatique',p:20}]},
 '3e':{...PC4,debut:2028,en:'en troisième',ancien:'D’ici là, la troisième suit l’ancien programme du cycle 4.',cycle:C4NOTE('troisième'),blocs:[
  {t:'Nombres et calculs',p:10,items:[['Nombres rationnels',10],['Puissances',10],['Racine carrée',11],['Multiples et diviseurs',11],['Calcul littéral et algébrique',11]]},
  {t:'Espace et géométrie',p:15,items:[['Repérage sur une droite et dans le plan',15],['Représentation de l’espace',15],['Triangles',15],['Translations et vecteurs',15]]},
  {t:'Organisation et gestion de données, probabilités',p:17,items:[['Statistiques',17],['Probabilités',18]]},
  {t:'Proportionnalité, fonctions',p:19,items:[['Proportionnalité',19],['Fonctions',19]]},
  {t:'La pensée informatique',p:20}]},
 '2de':{titre:'Programme d’enseignement de mathématiques de la classe de seconde générale et technologique',ref:BO14,h:'4 h par semaine',debut:2026,en:'en seconde',bo:BOH14+'MENE2602914A',
  pdf:EDUDOC+'Annexe%20%E2%80%93%20Programme%20d%26%23039%3Benseignement%20de%20math%C3%A9matiques%20de%20la%20classe%20de%20seconde%20g%C3%A9n%C3%A9rale%20et%20technologique-515402.pdf',pre:PRE_LYC,blocs:[
  {t:'Vocabulaire ensembliste et logique',p:4,ch:[1,'T']},
  {t:'Algorithmique et programmation',p:4,items:[['Variables et instructions élémentaires',4,[17]],['Notion de fonction',5,[17]]]},
  {t:'Automatismes',p:5,ch:['T']},
  {t:'Nombres et calculs, algèbre',p:6,items:[['Arithmétique',7,[2]],['Nombres réels',7,[1]],['Algèbre',7,[3,4,5,6]]]},
  {t:'Géométrie',p:8,items:[['Vecteurs et problèmes de géométrie',9,[10,11]],['Droites du plan',9,[12,13]]]},
  {t:'Fonctions',p:10,items:[['Représentation algébrique et graphique des fonctions',10,[6,7,8]],['Variations et extrémums d’une fonction',11,[8,9]]]},
  {t:'Statistiques et probabilités',p:11,items:[['Information chiffrée et statistique descriptive',11,[14,15]],['Croisement de deux variables qualitatives',12,[15]],['Probabilités',12,[16]]]}]},
 '1re-es':{titre:'Programme de mathématiques intégré à l’enseignement scientifique en classe de première générale',ref:BO14,debut:2026,en:'en première',bo:BOH14+'MENE2602916A',
  pdf:EDUDOC+'Annexe%20%E2%80%93%20Programme%20de%20math%C3%A9matiques%20int%C3%A9gr%C3%A9%20%C3%A0%20l%26%23039%3Benseignement%20scientifique%20en%20classe%20de%20premi%C3%A8re%20g%C3%A9n%C3%A9rale-515405.pdf',
  pre:['Préambule : intentions, lignes directrices, organisation',1],blocs:[
  {t:'Automatismes',p:3},
  {t:'Analyse de l’information chiffrée',p:4},
  {t:'Phénomènes aléatoires',p:5},
  {t:'Phénomènes d’évolution, modélisation par des fonctions',p:5,items:[['Variation linéaire',5],['Modélisation quadratique',6],['Variation exponentielle',6]]}]},
 '1re-spe':{titre:'Programme d’enseignement de spécialité de mathématiques de la classe de première de la voie générale',ref:BO14,h:'4 h par semaine',debut:2026,en:'en première',bo:BOH14+'MENE2602917A',
  pdf:EDUDOC+'Annexe%20%E2%80%93%20Programme%20d%26%23039%3Benseignement%20de%20sp%C3%A9cialit%C3%A9%20de%20math%C3%A9matiques%20de%20la%20classe%20de%20premi%C3%A8re%20de%20la%20voie%20g%C3%A9n%C3%A9rale-515408.pdf',pre:PRE_LYC,blocs:[
  {t:'Vocabulaire ensembliste et logique',p:3},
  {t:'Algorithmique et programmation',p:4,items:[['Notion de liste',4]]},
  {t:'Automatismes',p:4,items:[['Évolutions et variations',5],['Calcul numérique et algébrique',5],['Fonctions et représentations',5],['Statistiques',5],['Probabilités',5]]},
  {t:'Algèbre',p:5,items:[['Suites numériques, modèles discrets',6],['Équations, fonctions polynômes du second degré',6]]},
  {t:'Analyse',p:7,items:[['Dérivation',7],['Variations et courbes représentatives des fonctions',8],['Fonction exponentielle',8],['Trigonométrie',8]]},
  {t:'Géométrie',p:9,items:[['Calcul vectoriel et produit scalaire',9],['Géométrie repérée',9]]},
  {t:'Probabilités et statistiques',p:10,items:[['Probabilités conditionnelles et indépendance',10],['Variables aléatoires réelles',10],['Expérimentations',11]]}]},
 'tle-spe':{titre:'Programme de l’enseignement de spécialité de mathématiques de la classe terminale de la voie générale',ref:BO14,h:'6 h par semaine',debut:2027,en:'en terminale',ancien:'D’ici là, les élèves de terminale suivent le programme de 2019.',bo:BOH14+'MENE2602919A',pre:PRE_LYC,blocs:[
  {t:'Vocabulaire ensembliste et logique',p:4},
  {t:'Algorithmique et programmation',p:4},
  {t:'Algèbre et géométrie',p:5,items:[['Combinatoire et dénombrement',5],['Manipulation des vecteurs, des droites et des plans de l’espace',6],['Orthogonalité et distances dans l’espace',6],['Représentations paramétriques et équations cartésiennes',7]]},
  {t:'Analyse',p:7,items:[['Suites',8],['Limites des fonctions',9],['Compléments sur la dérivation',9],['Continuité des fonctions d’une variable réelle',10],['Fonction logarithme',10],['Fonctions sinus et cosinus',11],['Primitives, équations différentielles',11],['Calcul intégral',11]]},
  {t:'Probabilités',p:12,items:[['Succession d’épreuves indépendantes, schéma de Bernoulli',13],['Sommes de variables aléatoires',13],['Concentration, loi des grands nombres',14]]}]},
 'tle-comp':{titre:'Programme de l’enseignement optionnel de mathématiques complémentaires de la classe terminale de la voie générale',ref:BO14,h:'3 h par semaine',debut:2027,en:'en terminale',ancien:'D’ici là, les élèves de terminale suivent le programme de 2019.',bo:BOH14+'MENE2902920A',pre:PRE_LYC,blocs:[
  {t:'Vocabulaire ensembliste et logique',p:3},
  {t:'Thèmes d’étude',p:4,items:[['Modèles définis par une fonction d’une variable',4],['Modèles d’évolution',4],['Approche historique de la fonction logarithme',5],['Calculs d’aires',5],['Répartition des richesses, inégalités',5],['Inférence bayésienne',6],['Répétition d’expériences indépendantes, échantillonnage',6],['Temps d’attente',7],['Corrélation et causalité',7]]},
  {t:'Analyse',p:8,items:[['Suites numériques, modèles discrets',8],['Fonctions : continuité, dérivabilité, limites, représentation graphique',9],['Primitives et équations différentielles',9],['Fonctions convexes',10],['Intégration',10]]},
  {t:'Probabilités et statistique',p:10,items:[['Lois discrètes',11],['Lois à densité',11],['Statistique à deux variables quantitatives',11]]},
  {t:'Algorithmique et programmation',p:12}]}
};

/* Les liens externes s’ouvrent dans un nouvel onglet quand le site est servi seul ;
   dans la visionneuse Claude, un lien simple est ouvert hors de la page. */
const OF_TAB=(()=>{try{return window.self===window.top}catch(e){return false}})()?' target="_blank" rel="noopener"':'';
function ofStatut(o){const on=new Date()>=new Date(o.debut,8,1);
  return on?{on,t:`En vigueur ${o.en} depuis la rentrée ${o.debut}`}:{on,t:`S’applique ${o.en} à la rentrée ${o.debut}`,n:o.ancien}}
function ofChips(ch){if(!ch)return'';return`<span class="of-ch">${ch.map(n=>{if(n==='T')return'<span class="of-c t">Dans chaque chapitre</span>';
  const c=CHAPTERS.find(x=>x.n===n);if(!c)return'';return c.parts?`<a class="of-c on" href="#${c.parts[0][0]}" title="${c.t}">Ch. ${n} · ${c.t}</a>`:`<span class="of-c" title="${c.t} : bientôt">Ch. ${n}</span>`}).join('')}</span>`}
function ofHTML(key){const o=OFFICIELS[key];if(!o)return'';const st=ofStatut(o);
  const lk=(t,p)=>o.pdf?`<a href="${o.pdf}#page=${p}"${OF_TAB}>${t}</a>`:t,pg=p=>`<span class="of-pg">p.&nbsp;${p}</span>`;
  /* couverture : rubriques (hors transversales) ayant au moins un chapitre en ligne */
  const leaves=o.blocs.flatMap(b=>b.items?b.items.map(i=>i[2]):[b.ch]).filter(ch=>ch&&ch.some(n=>n!=='T'));
  const done=leaves.filter(ch=>ch.some(n=>{const c=CHAPTERS.find(x=>x.n===n);return c&&c.parts})).length;
  const cov=leaves.length?`<div class="of-cov"><span><b>${done} rubrique${done>1?'s':''} sur ${leaves.length}</b> ont déjà au moins un chapitre en ligne sur EZ Maths.</span><span class="of-bar"><i style="width:${Math.round(100*done/leaves.length)}%"></i></span></div>`:'';
  const blocs=o.blocs.map(b=>`<section class="of-b${!b.items&&b.ch?' solo':''}"><h3><span>${lk(b.t,b.p)}</span>${pg(b.p)}</h3>${
    b.items?`<ul>${b.items.map(([t,p,ch])=>`<li><span class="of-it">${lk(t,p)}</span>${pg(p)}${ofChips(ch)}</li>`).join('')}</ul>`:b.ch?`<div class="of-solo">${ofChips(b.ch)}</div>`:''}</section>`).join('');
  return`<section class="offi" id="officiel-${key}" aria-labelledby="oft-${key}">
  <div class="of-head"><div class="of-txt"><h2 id="oft-${key}">Programme officiel</h2><p class="of-t">${o.titre}</p>
    <p class="of-meta"><span class="of-st${st.on?' on':''}">${st.t}</span><span>${o.ref}</span>${o.h?`<span>${o.h}</span>`:''}</p>
    ${st.n?`<p class="of-note">${st.n}</p>`:''}${o.cycle?`<p class="of-note">${o.cycle}</p>`:''}</div>
    <div class="of-act">${o.pdf?`<a class="of-btn pri" href="${o.pdf}"${OF_TAB}>Lire le texte officiel <small>PDF</small></a>`:''}<a class="of-btn" href="${o.bo}"${OF_TAB}>Voir au Bulletin officiel</a></div></div>
  ${cov}
  <p class="of-pre">${lk(o.pre[0],o.pre[1])} ${pg(o.pre[1])}</p>
  <div class="of-grid">${blocs}</div>
  <p class="of-foot">${o.pdf?'Un clic sur une rubrique ouvre le texte officiel à la bonne page.':'Les numéros de page renvoient au PDF de l’annexe, à télécharger depuis la page du Bulletin officiel.'}</p></section>`}

/* Page d’une classe sans chapitres : en-tête, mention « en préparation », programme officiel. */
const NOMS={'6':'sixième','5':'cinquième','4':'quatrième','3':'troisième','2':'seconde','1':'première','T':'terminale'};
function buildClasse(L){const el=document.getElementById('classe');if(el.dataset.k===L.id)return;el.dataset.k=L.id;
  const nom=NOMS[L.k],col=L.c==='col',has=!!OFFICIELS[L.id];
  const h1=col?`Sommaire de ${nom}`:`${nom[0].toUpperCase()+nom.slice(1)} · ${L.lab}`;
  el.innerHTML=`<div class="wrap"><p class="crumb"><a href="#accueil">← Toutes les classes</a></p><p class="kick">${col?'Collège':'Lycée'} · Classe de ${nom}</p><h1>${h1}</h1>
  <p class="lead">Les chapitres de cette classe sont en préparation.${has?' Le programme officiel est déjà là, ci-dessous.':''}</p>${ofHTML(L.id)}</div>`}
