/* Chapitre 16 : Probabilités et échantillonnage */
const gcd16=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};
const d16=x=>String(+(+x).toFixed(6)).replace('.','{,}');
const fr16=(a,b)=>{const g=gcd16(a,b)||1;let s=`\\dfrac{${a}}{${b}}`;if(g>1)s+='='+(b/g===1?`${a/g}`:`\\dfrac{${a/g}}{${b/g}}`);return s};
const frs16=(a,b)=>{const g=gcd16(a,b)||1;return b/g===1?`${a/g}`:`\\dfrac{${a/g}}{${b/g}}`};
const ap16=(a,b,k=3)=>{const v=a/b,r=Math.round(v*10**k)/10**k;return(Math.abs(v-r)<1e-12?'=':'\\approx')+d16(r)};
const set16=a=>a.length?`\\{${a.join('\\,;')}\\}`:'\\varnothing';
const li16=(n,q,st,ccl)=>`<li class="q"><div class="ql"><span class="lab">${n+1}.</span><span class="nb">${q}</span></div>${corr(st,ccl)}</li>`;
const tab16=rows=>`<div class="scroll"><table class="stab">${rows.map((r,i)=>`<tr>${r.map((c,j)=>i===0||j===0?`<th>${c}</th>`:`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
const isP16=n=>n>1&&[...Array(n).keys()].slice(2).every(d=>d*d>n||n%d);
const h16=x=>d16(x/100);
const ht16=x=>String(+(x/100).toFixed(6)).replace('.',',');
const sum16=a=>a.reduce((s,v)=>s+v,0);

/* ---- arbre : T=[{l,bar,w,leaf,ch:[{l,bar,w,leaf}]}] ---- */
function tree16(T,o={}){const W=o.W||440,dy=o.dy||40,top=o.h?26:8,x0=16,x1=o.x1||140,x2=o.x2||290,nl=T.reduce((s,n)=>s+(n.ch?n.ch.length:1),0),H=top+nl*dy+6,ry=top+nl*dy/2;
  const lab=(x,y,n,c='var(--ink)')=>`<text x="${x}" y="${y+5}" text-anchor="middle" class="vfl" style="fill:${c}">${n.l}</text>`+(n.bar?`<line x1="${x-6}" y1="${y-10}" x2="${x+6}" y2="${y-10}" style="stroke:${c};stroke-width:1.6"/>`:'');
  const br=(xa,ya,xb,yb,w)=>`<line x1="${xa}" y1="${ya}" x2="${xb}" y2="${yb}" style="stroke:var(--mut);stroke-width:1.6"/>`+(w!=null?`<text x="${(xa+xb)/2-(yb>ya?4:0)}" y="${(ya+yb)/2+(yb>ya?15:-6)}" text-anchor="middle" class="vfl" style="fill:${w==='?'?'var(--red)':'var(--blue)'};font-size:13px">${w}</text>`:'');
  const leaf=(x,y,t)=>t?`<text x="${x}" y="${y+5}" class="vfl" style="fill:var(--ink);font-size:13px;font-weight:500">${t}</text>`:'';
  let s=`<svg viewBox="0 0 ${W} ${H}" style="max-width:${W}px" role="img" aria-label="${o.alt||'Arbre de probabilités'}"><circle cx="${x0}" cy="${ry}" r="3" style="fill:var(--mut)"/>`;
  if(o.h)o.h.forEach((t,i)=>s+=`<text x="${[x1,x2][i]}" y="14" text-anchor="middle" class="pxt">${t}</text>`);
  let k=0;T.forEach(n=>{const m=n.ch?n.ch.length:1,ys=[...Array(m)].map((_,i)=>top+dy*(k+i+.5)),y1=ys.reduce((a,b)=>a+b,0)/m;k+=m;
    s+=br(x0+4,ry,x1-14,y1,n.w)+lab(x1,y1,n);
    if(n.ch)n.ch.forEach((c,i)=>{s+=br(x1+12,y1,x2-14,ys[i],c.w)+lab(x2,ys[i],c)+leaf(x2+18,ys[i],c.leaf)});else s+=leaf(x1+18,y1,n.leaf)});
  return `<div class="vf">${s}</svg></div>`}

Object.assign(BUILD,{
  probeq16(r){return [0,1,2].map(n=>{const N=pick(r,[8,10,12,20]);let A,B;
      const mk=()=>{const t=ri(r,0,6),k=ri(r,3,N-2);return[[`obtenir un nombre pair`,x=>x%2===0],[`obtenir un nombre impair`,x=>x%2===1],[`obtenir un multiple de 3`,x=>x%3===0],[`obtenir un multiple de 4`,x=>x%4===0],[`obtenir un nombre premier`,isP16],[`obtenir au moins ${k}`,x=>x>=k],[`obtenir au plus ${k}`,x=>x<=k]][t]};
      const O=[...Array(N)].map((_,i)=>i+1);let SA,SB,SI;
      for(;;){A=mk();B=mk();if(A[0]===B[0])continue;SA=O.filter(A[1]);SB=O.filter(B[1]);SI=SA.filter(x=>SB.includes(x));if(SI.length&&SI.length<Math.min(SA.length,SB.length))break}
      const SU=O.filter(x=>A[1](x)||B[1](x));
      return li16(n,`On lance un dé équilibré à ${N} faces. $A$ : « ${A[0]} » ; $B$ : « ${B[0]} ». Calculer $P(A)$, $P(B)$, $P(A\\cap B)$, $P(A\\cup B)$ et $P(\\overline A)$.`,
        [`$A=${set16(SA)}$, $B=${set16(SB)}$, donc $A\\cap B=${set16(SI)}$.`,`$P(A)=${fr16(SA.length,N)}$, $P(B)=${fr16(SB.length,N)}$, $P(A\\cap B)=${fr16(SI.length,N)}$.`,
         `$P(A\\cup B)=\\dfrac{${SA.length}}{${N}}+\\dfrac{${SB.length}}{${N}}-\\dfrac{${SI.length}}{${N}}=${fr16(SU.length,N)}$. Vérification : $A\\cup B$ a bien ${SU.length} issues.`,`$P(\\overline A)=1-\\dfrac{${SA.length}}{${N}}=${fr16(N-SA.length,N)}$.`],
        `$P(A)=${frs16(SA.length,N)}$, $P(B)=${frs16(SB.length,N)}$, $P(A\\cap B)=${frs16(SI.length,N)}$, $P(A\\cup B)=${frs16(SU.length,N)}$, $P(\\overline A)=${frs16(N-SA.length,N)}$`)}).join('')},
  loi16(r){const C=shuffle(r,[['Couleur',['Rouge','Bleu','Vert','Jaune','Noir'],'une roue de loterie'],['Numéro',['1','2','3','4','5'],'un dé truqué à 5 faces'],['Fruit',['Fraise','Kiwi','Poire','Pomme','Prune'],'un paquet de bonbons dont on pioche un bonbon']]);
    return C.map(([h,I,ctx],n)=>{const k=ri(r,4,5),L=I.slice(0,k);let v;do{v=[...Array(k)].map(()=>ri(r,1,8))}while(sum16(v)!==20);v=v.map(x=>x*5);
      const m=ri(r,0,k-1),[a,b]=shuffle(r,[...Array(k).keys()].filter(i=>i!==m)).slice(0,2),z=ri(r,0,k-1);
      return li16(n,`Loi de probabilité pour ${ctx} :${tab16([[h,...L],['Probabilité',...v.map((x,i)=>i===m?'?':`$${h16(x)}$`)]])}1. Compléter le tableau. 2. Calculer la probabilité d'obtenir « ${L[a]} » ou « ${L[b]} ». 3. Calculer la probabilité de ne pas obtenir « ${L[z]} ».`,
        [`1. La somme vaut $1$ : $1-(${v.filter((_,i)=>i!==m).map(h16).join('+')})=${h16(v[m])}$.`,`2. On ajoute les probabilités des deux issues : $${h16(v[a])}+${h16(v[b])}=${h16(v[a]+v[b])}$.`,`3. Par le contraire : $1-${h16(v[z])}=${h16(100-v[z])}$.`],
        `1. $${h16(v[m])}$ ; 2. $${h16(v[a]+v[b])}$ ; 3. $${h16(100-v[z])}$`)}).join('')},
  union16(r){const T=shuffle(r,['u','i','b','n']);return T.map((t,n)=>{let a,b,c;do{c=5*ri(r,1,6);a=c+5*ri(r,1,9);b=c+5*ri(r,1,9)}while(a+b-c>100);const u=a+b-c;
      const F='$P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$.';
      if(t==='u')return li16(n,`$P(A)=${h16(a)}$, $P(B)=${h16(b)}$ et $P(A\\cap B)=${h16(c)}$. Calculer $P(A\\cup B)$.`,[F],`$P(A\\cup B)=${h16(a)}+${h16(b)}-${h16(c)}=${h16(u)}$`);
      if(t==='i')return li16(n,`$P(A)=${h16(a)}$, $P(B)=${h16(b)}$ et $P(A\\cup B)=${h16(u)}$. Calculer $P(A\\cap B)$.`,[F,`Donc $P(A\\cap B)=P(A)+P(B)-P(A\\cup B)$.`],`$P(A\\cap B)=${h16(a)}+${h16(b)}-${h16(u)}=${h16(c)}$`);
      if(t==='b')return li16(n,`$P(A)=${h16(a)}$, $P(A\\cap B)=${h16(c)}$ et $P(A\\cup B)=${h16(u)}$. Calculer $P(B)$.`,[F,`Donc $P(B)=P(A\\cup B)-P(A)+P(A\\cap B)$.`],`$P(B)=${h16(u)}-${h16(a)}+${h16(c)}=${h16(b)}$`);
      return li16(n,`$P(A)=${h16(a)}$, $P(B)=${h16(b)}$ et $P(A\\cap B)=${h16(c)}$. Quelle est la probabilité que ni $A$ ni $B$ ne se réalise ?`,[`« Ni $A$ ni $B$ » est le contraire de $A\\cup B$.`,`$P(A\\cup B)=${h16(a)}+${h16(b)}-${h16(c)}=${h16(u)}$.`],`$1-${h16(u)}=${h16(100-u)}$`)}).join('')},
  cond16(r){const C=shuffle(r,[{pop:'élève',A:'F',B:'C',rA:['Filles','Garçons'],cB:['Club','Pas de club'],tA:'l’élève est une fille',tB:'l’élève fait partie d’un club'},
      {pop:'client',A:'J',B:'K',rA:['Moins de 30 ans','30 ans ou plus'],cB:['Carte de fidélité','Pas de carte'],tA:'le client a moins de 30 ans',tB:'le client a la carte de fidélité'},
      {pop:'salarié',A:'T',B:'L',rA:['Transports en commun','Autre moyen'],cB:['Habite à plus de 10 km','À moins de 10 km'],tA:'le salarié vient en transports en commun',tB:'le salarié habite à plus de 10 km'}]);
    return C.map((c,n)=>{const M=[[ri(r,15,90),ri(r,15,90)],[ri(r,15,90),ri(r,15,90)]],RA=M[0][0]+M[0][1],CB=M[0][0]+M[1][0],N=M[0][0]+M[0][1]+M[1][0]+M[1][1],x=M[0][0];
      const T=tab16([['',...c.cB],[c.rA[0],M[0][0],M[0][1]],[c.rA[1],M[1][0],M[1][1]]]);
      return li16(n,`Sur ${N} ${c.pop}s :${T}On choisit un ${c.pop} au hasard. $${c.A}$ : « ${c.tA} » ; $${c.B}$ : « ${c.tB} ». Calculer $P(${c.A})$, $P(${c.A}\\cap ${c.B})$, $P_{${c.A}}(${c.B})$ et $P_{${c.B}}(${c.A})$, en arrondissant au millième.`,
        [`Totaux utiles : $${c.A}$ compte $${RA}$ ${c.pop}s, $${c.B}$ en compte $${CB}$, et $${c.A}\\cap ${c.B}$ en compte $${x}$.`,`$P(${c.A})=\\dfrac{${RA}}{${N}}${ap16(RA,N)}$ et $P(${c.A}\\cap ${c.B})=\\dfrac{${x}}{${N}}${ap16(x,N)}$.`,
         `$P_{${c.A}}(${c.B})=\\dfrac{${x}}{${RA}}${ap16(x,RA)}$ : on ne regarde que la ligne des « ${c.rA[0]} ».`,`$P_{${c.B}}(${c.A})=\\dfrac{${x}}{${CB}}${ap16(x,CB)}$ : on ne regarde que la colonne « ${c.cB[0]} ».`],
        `$P_{${c.A}}(${c.B})${ap16(x,RA)}$ et $P_{${c.B}}(${c.A})${ap16(x,CB)}$ : ce n'est pas la même chose`)}).join('')},
  condlang16(r){const C=[{pop:'un élève',p:'il',A:'I',a:'soit interne',dA:'l’élève est interne',B:'L',b:'fasse du latin',dB:'l’élève fait du latin',art:'un interne'},
      {pop:'une personne',p:'elle',A:'M',a:'soit malade',dA:'la personne est malade',B:'T',b:'ait un test positif',dB:'son test est positif',art:'une personne malade'},
      {pop:'un mail',p:'il',A:'S',a:'soit un spam',dA:'le mail est un spam',B:'D',b:'soit détecté par le filtre',dB:'le mail est détecté par le filtre',art:'un spam'}];
    const K=shuffle(r,['inter','agb','agb2','bga','inter','bga']).slice(0,4);return K.map((k,n)=>{const c=pick(r,C),A=c.A,B=c.B,q=`qu'${c.p}`;
      const ph={inter:`la probabilité ${q} ${c.a} et ${q} ${c.b}`,agb:`sachant ${q} ${c.a.replace(/^soit/,'est').replace(/^ait/,'a')}, la probabilité ${q} ${c.b}`,agb2:`la probabilité qu'${c.art} ${c.b}`,bga:`sachant ${q} ${c.b.replace(/^soit/,'est').replace(/^ait/,'a').replace(/^fasse/,'fait')}, la probabilité ${q} ${c.a}`}[k];
      const ans={inter:'i',agb:'ab',agb2:'ab',bga:'ba'}[k],O=[['i',`$P(${A}\\cap ${B})$`],['ab',`$P_{${A}}(${B})$`],['ba',`$P_{${B}}(${A})$`],['b',`$P(${B})$`]];
      const why={i:'« et » : les deux événements à la fois, sans condition.',ab:k==='agb2'?`« ${c.art} » : on sait déjà que $${A}$ est réalisé, c'est la condition.`:`Ce qui suit « sachant » est la condition : $${A}$.`,ba:`Ce qui suit « sachant » est la condition : $${B}$.`}[ans];
      return qItem(n,`On choisit ${c.pop} au hasard ; $${A}$ : « ${c.dA} », $${B}$ : « ${c.dB} ». « ${ph[0].toUpperCase()+ph.slice(1)} » se note :`,ans,shuffle(r,[...O]),[why],O.find(o=>o[0]===ans)[1])}).join('')},
  possibles16(r){const X=[
      {t:'On lance une pièce, puis un dé à 6 faces.',L:['P','F'].flatMap(a=>[1,2,3,4,5,6].map(b=>[a,b])),n:'2\\times6=12',E:[['obtenir pile et un nombre pair',([a,b])=>a==='P'&&b%2===0],['obtenir face ou un 6',([a,b])=>a==='F'||b===6]]},
      {t:'On lance trois fois une pièce.',L:['P','F'].flatMap(a=>['P','F'].flatMap(b=>['P','F'].map(c=>[a,b,c]))),n:'2\\times2\\times2=8',E:[['obtenir exactement deux pile',x=>x.filter(v=>v==='P').length===2],['obtenir au moins un face',x=>x.includes('F')],['obtenir trois fois le même côté',x=>x[0]===x[1]&&x[1]===x[2]]]},
      {t:'Une urne contient une boule rouge $R$, une verte $V$ et une bleue $B$. On tire deux boules, l’une après l’autre, sans remise.',L:['R','V','B'].flatMap(a=>['R','V','B'].filter(b=>b!==a).map(b=>[a,b])),n:'3\\times2=6',E:[['la boule bleue fait partie du tirage',x=>x.includes('B')],['la boule rouge sort en premier',x=>x[0]==='R']]},
      {t:'On forme un code de deux chiffres pris parmi 1, 2 et 3, avec répétition possible.',L:[1,2,3].flatMap(a=>[1,2,3].map(b=>[a,b])),n:'3\\times3=9',E:[['les deux chiffres sont différents',([a,b])=>a!==b],['la somme des chiffres vaut 4',([a,b])=>a+b===4]]}];
    return shuffle(r,[...X]).slice(0,3).map((x,n)=>{const[e,f]=pick(r,x.E),F=x.L.filter(f),T=x.L.length,cp=i=>`(${i.join('\\,;')})`;
      return li16(n,`${x.t} Les issues sont équiprobables. Quelle est la probabilité de l'événement « ${e} » ?`,
        [`L'arbre des possibles a $${x.n}$ chemins : $${x.L.map(cp).join('\\ ')}$.`,`Chemins favorables (${F.length}) : $${F.map(cp).join('\\ ')}$.`],`$P=${fr16(F.length,T)}$`)}).join('')},
  arbre16(r){const C=shuffle(r,[{A:'I',a:'il pleut',B:'R',b:'le bus est en retard',bq:'le bus soit en retard',aq:'qu’il pleut',lo:10,hi:60},{A:'U',a:'la pièce vient de l’usine U',B:'D',b:'la pièce est défectueuse',bq:'la pièce soit défectueuse',aq:'qu’elle vient de l’usine U',lo:2,hi:9},{A:'S',a:'l’élève a révisé',B:'M',b:'l’élève a la moyenne',bq:'l’élève ait la moyenne',aq:'qu’il a révisé',lo:30,hi:90}]);
    return C.map((c,n)=>{let pa,b1,b2;do{pa=5*ri(r,4,16);b1=c.lo<10?ri(r,c.lo,c.hi):5*ri(r,c.lo/5,c.hi/5);b2=c.lo<10?ri(r,c.lo,c.hi):5*ri(r,c.lo/5,c.hi/5)}while(new Set([pa,100-pa,b1,100-b1]).size<4||b1===b2||b2===100-b1);const A=c.A,B=c.B;
      const tr=full=>tree16([{l:A,w:ht16(pa),ch:[{l:B,w:ht16(b1)},{l:B,bar:1,w:full?ht16(100-b1):'?'}]},{l:A,bar:1,w:full?ht16(100-pa):'?',ch:[{l:B,w:ht16(b2)},{l:B,bar:1,w:full?ht16(100-b2):'?'}]}]);
      return li16(n,`$${A}$ : « ${c.a} » ; $${B}$ : « ${c.b} ».${tr(false)}1. Compléter l'arbre. 2. Calculer $P(${A}\\cap ${B})$ et $P(\\overline{${A}}\\cap\\overline{${B}})$. 3. Que représente le nombre $${h16(b1)}$ ?`,
        [`1. Les branches issues d'un même nœud ont pour somme $1$ : $1-${h16(pa)}=${h16(100-pa)}$, $1-${h16(b1)}=${h16(100-b1)}$, $1-${h16(b2)}=${h16(100-b2)}$.`,tr(true),
         `2. $P(${A}\\cap ${B})=${h16(pa)}\\times${h16(b1)}=${d16(pa*b1/1e4)}$ et $P(\\overline{${A}}\\cap\\overline{${B}})=${h16(100-pa)}\\times${h16(100-b2)}=${d16((100-pa)*(100-b2)/1e4)}$.`,
         `3. C'est $P_{${A}}(${B})$ : la probabilité que ${c.bq}, sachant ${c.aq}.`],`$P(${A}\\cap ${B})=${d16(pa*b1/1e4)}$ ; $P(\\overline{${A}}\\cap\\overline{${B}})=${d16((100-pa)*(100-b2)/1e4)}$`)}).join('')},
  test16(r){const C=shuffle(r,[{t:'Un test de dépistage d’une maladie',rows:['Malades','Non malades'],cols:['Test positif','Test négatif'],pop:'personnes',m:'malade',pos:'testée positive',q:'une personne testée positive soit malade'},
      {t:'Un détecteur d’objets interdits dans les bagages',rows:['Objet interdit','Pas d’objet interdit'],cols:['Alarme','Pas d’alarme'],pop:'bagages',m:'avec objet interdit',pos:'qui déclenche l’alarme',q:'un bagage qui déclenche l’alarme contienne vraiment un objet interdit'},
      {t:'Un contrôle antidopage',rows:['Dopés','Non dopés'],cols:['Contrôle positif','Contrôle négatif'],pop:'sportifs',m:'dopé',pos:'contrôlé positif',q:'un sportif contrôlé positif soit vraiment dopé'}]);
    return C.map((c,n)=>{const pr=pick(r,[1,2,4,5,10]),se=pick(r,[90,95,98,99]),sp=pick(r,[90,95,97,99]),N=10000,M=100*pr,TP=pr*se,FP=(100-pr)*(100-sp),FN=M-TP,TN=N-M-FP;
      return li16(n,`${c.t} : la situation concerne $${pr}\\,\\%$ des ${c.pop}. La sensibilité est de $${se}\\,\\%$ et la spécificité de $${sp}\\,\\%$. Sur $10\\,000$ ${c.pop}, dresser le tableau croisé, puis calculer la probabilité qu'${c.q} (au centième).`,
        [`${c.rows[0]} : $${d16(pr/100)}\\times10\\,000=${M}$, dont $${d16(se/100)}\\times${M}=${TP}$ positifs (sensibilité).`,`${c.rows[1]} : $${N-M}$, dont $${d16((100-sp)/100)}\\times${N-M}=${FP}$ faux positifs, car la spécificité est de $${sp}\\,\\%$.`,
         tab16([['',...c.cols,'Total'],[c.rows[0],TP,FN,M],[c.rows[1],FP,TN,N-M],['Total',TP+FP,FN+TN,N]]),`On se place parmi les positifs : $\\dfrac{${TP}}{${TP+FP}}${ap16(TP,TP+FP,2)}$. Cela n'a rien à voir avec la sensibilité, $${d16(se/100)}$ : on n'a pas le même conditionnement.`],
        `$P${ap16(TP,TP+FP,2)}$`)}).join('')},
  simu16(r){const B=[['r = randint(1, 6)','obtenir un nombre pair',['r % 2 == 0','r == 2','r % 2 == 1','r / 2 == 0'],'Pair : le reste de la division par 2 vaut 0, ce que teste <code>%</code>.'],
      ['r = randint(1, 6)','obtenir un multiple de 3',['r % 3 == 0','r == 3','r <= 3','r % 3 == 1'],'Les multiples de 3 sont 3 et 6 : reste nul dans la division par 3.'],
      ['r = randint(1, 6)','obtenir au moins 5',['r >= 5','r > 5','r == 5','r <= 5'],'« Au moins 5 » : 5 ou 6, donc <code>r >= 5</code>.'],
      ['r = randint(1, 6)','obtenir un 1 ou un 6',['r == 1 or r == 6','r == 1 and r == 6','1 <= r <= 6','r != 1 or r != 6'],'« ou » se traduit par <code>or</code> ; avec <code>and</code>, ce serait impossible.'],
      ['x = random()','un événement de probabilité 0,3',['x < 0.3','x == 0.3','x > 0.3','randint(0, 3) == 0'],'<code>random()</code> tombe dans [0 ; 0,3[ avec une probabilité de 0,3. <code>x == 0.3</code> n’arrive pratiquement jamais.'],
      ['r = randint(1, 20)','obtenir au plus 4 avec un dé à 20 faces',['r <= 4','r < 4','r == 4','r >= 4'],'« Au plus 4 » : 1, 2, 3 ou 4.']];
    return shuffle(r,[...B]).slice(0,4).map(([l,e,O,w],n)=>qItem(n,`Après <code>${l}</code>, quelle condition traduit l'événement « ${e} » ?`,'a',shuffle(r,O.map((s,i)=>['abcd'[i],`<code>${s}</code>`])),[w],`<code>${O[0]}</code>`)).join('')},
  llgn16(r){const n=pick(r,[10,20,50]),k=ri(r,4,7),N=pick(r,[10000,50000,100000]);const B=[
      [`On lance ${n} fois une pièce équilibrée : on obtient forcément ${n/2} fois pile.`,false,'Le nombre de pile fluctue : il peut être différent, surtout pour un petit nombre de lancers.'],
      [`Après ${k} « pile » de suite, « face » devient plus probable au lancer suivant.`,false,'La pièce n’a pas de mémoire : la probabilité reste $\\frac12$.'],
      [`Sur ${N.toLocaleString('fr-FR')} lancers d’un dé équilibré, la fréquence du 6 est, sauf exception, proche de $\\frac16$.`,true,'C’est la loi des grands nombres.'],
      ['Deux échantillons de même taille donnent toujours la même fréquence.',false,'C’est la fluctuation d’échantillonnage : les fréquences varient d’un échantillon à l’autre.'],
      ['Plus l’échantillon est grand, moins la fréquence observée fluctue d’un échantillon à l’autre.',true,'Les écarts sont de l’ordre de $\\frac1{\\sqrt n}$, qui diminue quand $n$ augmente.'],
      ['Une fréquence observée sur un très grand nombre d’essais permet d’estimer une probabilité inconnue.',true,'C’est ainsi qu’on construit un modèle pour une punaise, par exemple.'],
      ['Pour un grand nombre de lancers, la fréquence observée est toujours exactement égale à la probabilité.',false,'Elle en est proche, sauf exception, mais rarement égale.']];
    return shuffle(r,B).slice(0,5).map(([s,ok,w],i)=>qItem(i,s,ok?'vrai':'faux',VF,[w],ok?'Vrai.':'Faux.')).join('')},
  qcm16(r){const Q={
      contr(){const a=ri(r,11,89);return{q:`$P(A)=${h16(a)}$, alors $P(\\overline A)=$`,ch:[h16(100-a),h16(a),d16(1+a/100)],st:['$P(\\overline A)=1-P(A)$.']}},
      union(){let a,b,c;do{c=5*ri(r,1,4);a=c+5*ri(r,1,8);b=c+5*ri(r,1,8)}while(a+b>100);return{q:`$P(A)=${h16(a)}$, $P(B)=${h16(b)}$, $P(A\\cap B)=${h16(c)}$. Alors $P(A\\cup B)=$`,ch:[h16(a+b-c),h16(a+b),h16(a+b+c)],st:['On retire l’intersection, comptée deux fois.']}},
      cond(){const I=pick(r,[40,60,80]),d=pick(r,[10,15,20]),N=200;return{q:`Sur ${N} élèves, ${I} sont internes ($I$), dont ${d} en 2<sup>de</sup> ($D$). On choisit un élève au hasard. $P_I(D)=$`,ch:[frs16(d,I),frs16(d,N),frs16(I,N)],st:['On se restreint aux internes.']}},
      sum(){const a=pick(r,[15,35,45,65]);return{q:`D’un même nœud d’un arbre partent deux branches. L’une porte $${h16(a)}$ ; l’autre porte :`,ch:[h16(100-a),h16(a),'1'],st:['La somme des branches issues d’un nœud vaut 1.']}},
      path(){const a=pick(r,[20,40,60]),b=pick(r,[30,50,70]);return{q:`$P(A)=${h16(a)}$ et $P_A(B)=${h16(b)}$. Alors $P(A\\cap B)=$`,ch:[d16(a*b/1e4),h16(a+b),h16(Math.abs(b-a)||5)],st:['On multiplie le long du chemin.']}},
      lln(){return{q:'La loi des grands nombres dit que, pour $n$ grand, sauf exception, la fréquence observée est :',ch:['\\text{proche de la probabilité}','\\text{égale à la probabilité}','\\text{de plus en plus éloignée de la probabilité}'],st:['« Proche », pas « égale ».']}},
      mere(){return{q:'On lance deux fois un dé équilibré. La probabilité d’obtenir au moins un 6 est :',ch:['\\dfrac{11}{36}','\\dfrac{2}{6}','\\dfrac{1}{36}'],st:['Contraire : aucun 6, probabilité $\\frac{25}{36}$.']}},
      nota(){return{q:'« La probabilité qu’une personne malade ($M$) ait un test positif ($T$) » se note :',ch:['P_M(T)','P_T(M)','P(M\\cap T)'],st:['On sait déjà que la personne est malade : $M$ est la condition.']}}};
    const keys=Object.keys(Q),list=[];let bag=[];while(list.length<8){if(!bag.length)bag=shuffle(r,[...keys]);const x=Q[bag.pop()]();x.ch=x.ch.map(s=>`$${s}$`);if(new Set(x.ch).size===x.ch.length)list.push(x)}
    return qcmRender(r,list)}
});
INIT[16]=root=>{
  const put=(id,h)=>{const d=root.querySelector('#'+id);if(d)d.innerHTML=h};
  put('f16a',tree16([{l:'P',ch:[{l:'P',leaf:'(P ; P)'},{l:'F',leaf:'(P ; F)'}]},{l:'F',ch:[{l:'P',leaf:'(F ; P)'},{l:'F',leaf:'(F ; F)'}]}],{h:['1er lancer','2e lancer'],alt:'Arbre des possibles pour deux lancers de pièce'}));
  put('f16b',tree16([{l:'A',w:'0,3',ch:[{l:'B',w:'0,8',leaf:'0,3 × 0,8 = 0,24'},{l:'B',bar:1,w:'0,2',leaf:'0,3 × 0,2 = 0,06'}]},{l:'A',bar:1,w:'0,7',ch:[{l:'B',w:'0,1',leaf:'0,7 × 0,1 = 0,07'},{l:'B',bar:1,w:'0,9',leaf:'0,7 × 0,9 = 0,63'}]}],{alt:'Arbre pondéré'}));
  put('f16c',tree16([{l:'B',w:'0,4',ch:[{l:'R',w:'0,25',leaf:'0,4 × 0,25 = 0,1'},{l:'R',bar:1,w:'0,75',leaf:'0,4 × 0,75 = 0,3'}]},{l:'B',bar:1,w:'0,6',ch:[{l:'R',w:'0,1',leaf:'0,6 × 0,1 = 0,06'},{l:'R',bar:1,w:'0,9',leaf:'0,6 × 0,9 = 0,54'}]}]));
  put('f16d',tree16([{l:'A',w:'1/2',leaf:'A gagne'},{l:'B',w:'1/2',ch:[{l:'A',w:'1/2',leaf:'A gagne'},{l:'B',w:'1/2',leaf:'B gagne'}]}],{h:['4e manche','5e manche'],alt:'Arbre de la fin de partie'}));
  /* loi des grands nombres */
  const G=root.querySelector('#lln');if(G){const pl=G.querySelector('.tplot'),out=G.querySelector('.tout');let n=0,c=0,H=[];
    const draw=()=>{const W=440,Hh=200,L=40,Rm=12,T=10,B=28,X=i=>L+(n?i/n:0)*(W-L-Rm),Y=v=>T+(1-Math.min(v,.5)/.5)*(Hh-T-B);
      let s=`<svg viewBox="0 0 ${W} ${Hh}" style="max-width:${W}px" role="img" aria-label="Fréquence des 6 en fonction du nombre de lancers"><g class="grd">`;
      for(let v=0;v<=.5001;v+=.1)s+=`<line x1="${L}" y1="${Y(v)}" x2="${W-Rm}" y2="${Y(v)}"/>`;s+='</g>';
      for(let v=0;v<=.5001;v+=.1)s+=`<text x="${L-6}" y="${Y(v)+4}" text-anchor="end" class="pxt">${String(+v.toFixed(1)).replace('.',',')}</text>`;
      s+=`<line x1="${L}" y1="${Y(1/6)}" x2="${W-Rm}" y2="${Y(1/6)}" style="stroke:var(--red);stroke-width:1.5;stroke-dasharray:6 4"/><text x="${W-Rm}" y="${Y(1/6)-6}" text-anchor="end" class="pxt" style="fill:var(--red)">1/6</text>`;
      if(n){const K=Math.min(n,400);let p='';for(let k=0;k<=K;k++){const i=Math.max(1,Math.round(k*n/K));p+=(k?'L':'M')+X(i).toFixed(1)+','+Y(H[i-1]).toFixed(1)}s+=`<path d="${p}" fill="none" style="stroke:var(--blue);stroke-width:2"/>`;
        s+=`<text x="${W-Rm}" y="${Hh-8}" text-anchor="end" class="pxt">n = ${n.toLocaleString('fr-FR')}</text>`}
      s+=`<line x1="${L}" y1="${Y(0)}" x2="${W-Rm}" y2="${Y(0)}" class="axl"/><line x1="${L}" y1="${Y(0)}" x2="${L}" y2="${T}" class="axl"/>`;
      pl.innerHTML=`<div class="vf">${s}</svg></div>`;
      out.textContent=n?`${n.toLocaleString('fr-FR')} lancers · ${c.toLocaleString('fr-FR')} fois le 6 · fréquence ≈ ${String((c/n).toFixed(3)).replace('.',',')} (probabilité ≈ 0,167)`:'Clique sur un bouton pour lancer le dé.'};
    G.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{const k=+b.dataset.n;if(!k){n=0;c=0;H=[]}else if(n<100000)for(let i=0;i<k;i++){n++;if(Math.random()<1/6)c++;H.push(c/n)}draw()}));draw()}
  /* fluctuation d'échantillonnage */
  const F=root.querySelector('#fluct');if(F){const inp=F.querySelector('input'),pl=F.querySelector('.tplot'),out=F.querySelector('.tout'),NS=[25,100,400,1600];
    const go=()=>{const n=NS[+inp.value],e=1/Math.sqrt(n),fs=[...Array(100)].map(()=>{let s=0;for(let i=0;i<n;i++)if(Math.random()<.5)s++;return s/n}),inb=fs.filter(f=>Math.abs(f-.5)<=e).length;
      const W=440,Hh=220,L=40,Rm=12,T=10,B=24,X=i=>L+(i+.5)/100*(W-L-Rm),Y=v=>T+(1-v)*(Hh-T-B);
      let s=`<svg viewBox="0 0 ${W} ${Hh}" style="max-width:${W}px" role="img" aria-label="Fréquences de pile dans 100 échantillons"><rect x="${L}" y="${Y(.5+e)}" width="${W-L-Rm}" height="${Y(.5-e)-Y(.5+e)}" style="fill:color-mix(in srgb,var(--ok) 18%,transparent)"/><g class="grd">`;
      for(let v=0;v<=1.0001;v+=.25)s+=`<line x1="${L}" y1="${Y(v)}" x2="${W-Rm}" y2="${Y(v)}"/>`;s+='</g>';
      for(let v=0;v<=1.0001;v+=.25)s+=`<text x="${L-6}" y="${Y(v)+4}" text-anchor="end" class="pxt">${String(v).replace('.',',')}</text>`;
      s+=`<line x1="${L}" y1="${Y(.5)}" x2="${W-Rm}" y2="${Y(.5)}" style="stroke:var(--red);stroke-width:1.5;stroke-dasharray:6 4"/>`;
      fs.forEach((f,i)=>s+=`<circle cx="${X(i).toFixed(1)}" cy="${Y(f).toFixed(1)}" r="2.6" style="fill:${Math.abs(f-.5)<=e?'var(--blue)':'var(--red)'}"/>`);
      s+=`<line x1="${L}" y1="${Y(0)}" x2="${W-Rm}" y2="${Y(0)}" class="axl"/><line x1="${L}" y1="${Y(0)}" x2="${L}" y2="${T}" class="axl"/>`;
      pl.innerHTML=`<div class="vf">${s}</svg></div>`;
      out.textContent=`n = ${n} · bande 0,5 ± ${String(e.toFixed(3)).replace('.',',')} · ${inb} échantillons sur 100 dans la bande`};
    inp.addEventListener('input',go);F.querySelector('button').addEventListener('click',go);go()}
};
