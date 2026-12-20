/* Chapitre 14 : Information chiffrée */
const r14=(x,k=2)=>{const p=10**k;return Math.round((x+Math.sign(x)*1e-9)*p)/p};
const d14=x=>{const s=String(r14(+x,6)),[i,f]=s.replace('-','').split('.'),g=i.length>3?i.replace(/\B(?=(\d{3})+(?!\d))/g,'\\,'):i;return(s[0]==='-'?'-':'')+g+(f?'{,}'+f:'')};
const pc14=x=>`${d14(x)}\\,\\%`;
const eur14=x=>{if(Number.isInteger(r14(x,6)))return d14(x);const[i,f]=Math.abs(r14(x,2)).toFixed(2).split('.');return(x<0?'-':'')+(i.length>3?i.replace(/\B(?=(\d{3})+(?!\d))/g,'\\,'):i)+'{,}'+f};
const sgn14=x=>(x>0?'+':'')+pc14(x);
const gcd14=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};
const li14=(n,q,st,ccl)=>`<li class="q"><div class="ql"><span class="lab">${n+1}.</span><span class="nb">${q}</span></div>${corr(st,ccl)}</li>`;
const cmT14=t=>`1${t<0?'-':'+'}${d14(Math.abs(t)/100)}=${d14(1+t/100)}`;
const app14=t=>`${t>0?'augmenter':'diminuer'} de $${pc14(Math.abs(t))}$`;
const de14=w=>/^[aeéèiouyh]/i.test(w)?'d’':'de ';
const CTX14=[['un','lycée','élèves','viennent à vélo'],['un','club de sport','adhérents','sont des filles'],['un','village','habitants','ont plus de 65 ans'],['une','entreprise','salariés','travaillent à temps partiel'],['un','festival','spectateurs','ont moins de 25 ans'],['un','collège','élèves','sont demi-pensionnaires']];

Object.assign(BUILD,{
  prop14(r){const T=shuffle(r,['part','tout','p','part','tout']);return T.map((t,n)=>{const[art,lieu,pop,verb]=pick(r,CTX14);
      const P=pick(r,t==='p'?[5,8,12,15,20,25,30,35,40,45,60,65,75,80]:[5,8,10,12,15,20,25,30,35,40,45,55,60,65,75,80]),q=100/gcd14(P,100);let N;do{N=q*ri(r,1,Math.floor(2000/q))}while(N<40);const k=P*N/100;
      if(t==='part')return li14(n,`Dans ${art} ${lieu} de $${d14(N)}$ ${pop}, $${pc14(P)}$ ${verb}. Combien ${de14(pop)}${pop} cela représente-t-il ?`,
        [`On cherche la partie : $\\text{partie}=p\\times\\text{tout}$.`,`$${d14(P/100)}\\times${d14(N)}=${d14(k)}$.`],`$${d14(k)}$ ${pop}`);
      if(t==='tout')return li14(n,`Dans ${art} ${lieu}, $${d14(k)}$ ${pop} ${verb}, ce qui représente $${pc14(P)}$ des ${pop}. Combien y a-t-il ${de14(pop)}${pop} en tout ?`,
        [`On cherche le tout : $\\text{tout}=\\dfrac{\\text{partie}}{p}$.`,`$\\dfrac{${d14(k)}}{${d14(P/100)}}=${d14(N)}$. Vérification : $${d14(P/100)}\\times${d14(N)}=${d14(k)}$ ✓.`],`$${d14(N)}$ ${pop}`);
      const g=gcd14(k,N);
      return li14(n,`Dans ${art} ${lieu} de $${d14(N)}$ ${pop}, $${d14(k)}$ ${verb}. Quelle est leur proportion ? La donner sous forme de fraction irréductible, puis en écriture décimale et en pourcentage.`,
        [`$p=\\dfrac{\\text{partie}}{\\text{tout}}=\\dfrac{${d14(k)}}{${d14(N)}}=\\dfrac{${k/g}}{${N/g}}$, en simplifiant par $${g}$.`],`$p=\\dfrac{${k/g}}{${N/g}}=${d14(P/100)}=${pc14(P)}$`)}).join('')},
  pdp14(r){const C=shuffle(r,[['Dans un lycée','des élèves sont demi-pensionnaires','d’entre eux mangent végétarien le jeudi','des élèves du lycée','élèves'],
      ['Un samedi, dans un cinéma','des spectateurs viennent voir un film d’animation','d’entre eux sont des enfants','des spectateurs','spectateurs'],
      ['Dans une entreprise','des salariés viennent en transports en commun','d’entre eux prennent le train','des salariés','salariés'],
      ['Dans un festival','des festivaliers ont un pass 3 jours','d’entre eux campent sur place','des festivaliers','festivaliers'],
      ['Dans un club de tennis','des adhérents jouent en compétition','d’entre eux ont moins de 18 ans','des adhérents','adhérents']]);
    return [0,1,2,3].map(n=>{const[intro,g1,g2,tot,pop]=C[n],p1=pick(r,[20,25,30,40,45,50,60,70,75,80]),p2=pick(r,[10,15,20,25,30,35,40,50,60,75]),p=p1*p2/100;
      const q=10000/gcd14(p1*p2,10000);let N=0;if(q<=600){do{N=q*ri(r,1,Math.floor(3000/q))}while(N<100)}
      const st=[`On multiplie les proportions : $${d14(p1/100)}\\times${d14(p2/100)}=${d14(p/100)}$.`];if(N)st.push(`Sur $${d14(N)}$ ${pop} : $${d14(p/100)}\\times${d14(N)}=${d14(p*N/100)}$.`);
      return li14(n,`${intro}, $${pc14(p1)}$ ${g1}, et $${pc14(p2)}$ ${g2}. Quel pourcentage ${tot} cela représente-t-il ?${N?` Il y a $${d14(N)}$ ${pop} au total : combien sont concernés ?`:''}`,st,`$${pc14(p)}$ ${tot}${N?`, soit $${d14(p*N/100)}$ ${pop}`:''}`)}).join('')},
  propevol14(r){const P=['$T$ des élèves du lycée sont demi-pensionnaires','Les filles représentent $T$ de la classe','Ce jus de fruits contient $T$ de sucre','$T$ des billets ont été vendus en ligne','La batterie du téléphone est chargée à $T$','Seuls $T$ des candidats ont obtenu la note maximale','Les abonnés premium représentent $T$ des inscrits'],
      E=['Le prix du ticket de bus a augmenté de $T$','Le nombre de visiteurs du musée a baissé de $T$ en un an','Les ventes de vélos ont progressé de $T$','Le loyer augmente de $T$ au 1<sup>er</sup> janvier','En soldes, les baskets sont à $-T$','La population du village a diminué de $T$','Le nombre d’abonnés a bondi de $T$ depuis l’an dernier'];
    const L=shuffle(r,[...shuffle(r,[...P]).slice(0,3).map(s=>['p',s]),...shuffle(r,[...E]).slice(0,3).map(s=>['e',s])]).slice(0,5);
    return L.map(([t,s],n)=>qItem(n,`« ${s.replace('T',pc14(pick(r,[3,5,8,12,15,20,25,30,40,60])))} ». Ici, le pourcentage exprime :`,t,[['p','Une proportion'],['e','Une évolution']],
      [t==='p'?'Le pourcentage compare une partie à l’ensemble, au même moment.':'Le pourcentage compare une valeur à une valeur précédente : il y a un avant et un après.'],t==='p'?'Une proportion (une part d’un tout).':'Une évolution (une hausse ou une baisse).')).join('')},
  cm14(r){return [...Array(5)].map((_,n)=>{let t,O;
      for(;;){t=pick(r,[2,3,4,5,8,12,15,20,25,30,40,50,75,150,200]);if(t<100&&r()<.5)t=-t;const cm=1+t/100;
        if(n%2===0){O=[cm,Math.abs(t)/100,1-t/100,Math.abs(t)].filter(v=>v>=0).map(v=>`$${d14(v)}$`)}
        else{const dir=t>0?'augmenter':'diminuer',opp=t>0?'diminuer':'augmenter';O=[app14(t),`${opp} de $${pc14(Math.abs(t))}$`,`augmenter de $${pc14(cm*100)}$`,`${dir} de $${pc14(cm)}$`]}
        if(O.length>=3&&new Set(O).size===O.length)break}
      const cm=1+t/100,opts=shuffle(r,O.map((s,i)=>['abcd'[i],s]));
      if(n%2===0)return qItem(n,`${t>0?'Augmenter':'Diminuer'} une quantité de $${pc14(Math.abs(t))}$ revient à la multiplier par :`,'a',opts,[`$CM=${cmT14(t)}$.`],`$${d14(cm)}$`);
      return qItem(n,`Multiplier une quantité par $${d14(cm)}$ revient à :`,'a',opts,[`$${d14(cm)}=${cmT14(t).split('=')[0]}$ : le taux est $${sgn14(t)}$.`],app14(t).replace(/^./,c=>c.toUpperCase())+'.')}).join('')},
  appl14(r){const O=[['Une console','console',200,600],['Un casque audio','casque',40,180],['Un vélo','vélo',150,900],['Un abonnement annuel','abonnement',60,240],['Un billet d’avion','billet',80,400],['Un sweat','sweat',30,90]];
    const T=shuffle(r,['new','old','new','old','new']);return T.map((ty,n)=>{const[Obj,o,lo,hi]=pick(r,O),V0=5*ri(r,lo/5,hi/5),t=pick(r,[5,8,10,12,15,20,25,30,35,40])*(r()<.5?1:-1),cm=1+t/100,V1=r14(V0*cm,2);
      const ev=t>0?`une hausse de $${pc14(t)}$`:`une baisse de $${pc14(-t)}$`;
      if(ty==='new')return li14(n,`${Obj} coûte $${eur14(V0)}$ €. Son prix ${t>0?'augmente':'baisse'} de $${pc14(Math.abs(t))}$. Quel est son nouveau prix ?`,
        [`$CM=${cmT14(t)}$.`,`$${eur14(V0)}\\times${d14(cm)}=${eur14(V1)}$.`],`$${eur14(V1)}$ €`);
      return li14(n,`Après ${ev}, ${Obj.toLowerCase()} coûte $${eur14(V1)}$ €. Quel était son prix avant ?`,
        [`$CM=${cmT14(t)}$ et $V_0\\times${d14(cm)}=${eur14(V1)}$.`,`On divise : $V_0=\\dfrac{${eur14(V1)}}{${d14(cm)}}=${eur14(V0)}$.`,`Piège : on ne fait pas ${t>0?'une baisse':'une hausse'} de $${pc14(Math.abs(t))}$ sur $${eur14(V1)}$, car la base de calcul n'est plus la même.`],`$${eur14(V0)}$ €`)}).join('')},
  taux14(r){const C=shuffle(r,[['Le nombre d’abonnés d’une chaîne vidéo','abonnés',2000,40000],['La population d’une commune','habitants',800,20000],['Le nombre de visiteurs d’un musée','visiteurs',5000,90000],['Le nombre d’élèves d’un lycée','élèves',600,1800],['Le nombre de vélos vendus par un magasin','vélos',100,900]]);
    return C.map(([s,u,lo,hi],n)=>{let V0,V1;do{V0=ri(r,lo,hi);V1=Math.round(V0*(.6+r()*.9))}while(Math.abs(V1-V0)<V0*.02);
      const cm=V1/V0,t=(V1-V0)/V0*100,tr=r14(t,1),ex=Math.abs(tr-t)<1e-9;
      return li14(n,`${s} passe de $${d14(V0)}$ à $${d14(V1)}$. Calculer la variation absolue, le coefficient multiplicateur (arrondi au millième) et le taux d'évolution (en %, arrondi au dixième).`,
        [`Variation absolue : $${d14(V1)}-${d14(V0)}=${V1>V0?'+':''}${d14(V1-V0)}$ ${u}.`,`$CM=\\dfrac{${d14(V1)}}{${d14(V0)}}\\approx${d14(r14(cm,3))}$.`,
         `$t=\\dfrac{V_1-V_0}{V_0}=\\dfrac{${d14(V1-V0)}}{${d14(V0)}}${ex?'=':'\\approx'}${d14(r14(t/100,4))}$, soit $${sgn14(tr)}$ : ${t>0?'une hausse':'une baisse'}.`],`$t${ex?'=':'\\approx'}${sgn14(tr)}$`)}).join('')},
  succ14(r){const S=['Le prix d’un article','Le nombre de visiteurs d’un parc','Le loyer d’un appartement','Le nombre d’abonnés d’un journal'];return [0,1,2,3].map(n=>{const k=n===3?3:2;let T;
      do{T=[...Array(k)].map(()=>pick(r,[2,3,4,5,6,8,10,12,15,20,25,30,40,50])*(r()<.5?1:-1))}while(new Set(T).size<k);
      const C=T.map(t=>1+t/100),P=C.reduce((a,b)=>a*b,1),g=(P-1)*100,gr=r14(g,2),ex=Math.abs(gr-g)<1e-9,sum=T.reduce((a,b)=>a+b,0);
      const yr=[2023,2024,2025].slice(3-k),txt=T.map((t,i)=>`${t>0?'augmente':'baisse'} de $${pc14(Math.abs(t))}$ en ${yr[i]}`).join(', puis ');
      return li14(n,`${S[n]} ${txt}. Quel est le taux d'évolution global${k===3?' sur les trois années':''} ?`,
        [`Coefficients : ${C.map((c,i)=>`$${cmT14(T[i])}$`).join(', ')}.`,`On multiplie : $${C.map(d14).join('\\times')}${ex?'=':'\\approx'}${d14(r14(P,6))}$.`,
         `$t=${d14(r14(P,6))}-1${ex?'=':'\\approx'}${d14(r14(P-1,6))}$, soit $${sgn14(gr)}$. Ce n'est pas la somme des taux, qui donnerait $${sgn14(sum)}$.`],`$${ex?'':'\\approx '}${sgn14(gr)}$`)}).join('')},
  recip14(r){return [0,1,2,3].map(n=>{const t=pick(r,[5,10,15,20,25,30,40,50,60,75])*(n%2?1:-1),cm=1+t/100,ci=1/cm,tr=(ci-1)*100,trr=r14(tr,1),ex=Math.abs(trr-tr)<1e-9;
      const what=pick(r,['Le prix d’un article','Le nombre de clients d’une boutique','La production d’une usine','Le nombre de visiteurs d’un site']);
      return li14(n,`${what} ${t>0?'augmente':'baisse'} de $${pc14(Math.abs(t))}$. Quelle évolution faut-il ensuite pour revenir à la valeur de départ ? Arrondir au dixième de pourcent.`,
        [`$CM=${cmT14(t)}$.`,`Coefficient réciproque : $CM'=\\dfrac{1}{${d14(cm)}}${ex?'=':'\\approx'}${d14(r14(ci,4))}$.`,
         `Taux réciproque : $${d14(r14(ci,4))}-1${ex?'=':'\\approx'}${d14(r14(ci-1,4))}$, soit $${sgn14(trr)}$, et non $${sgn14(-t)}$.`],`${ex?'':'Environ '}$${sgn14(trr)}$`)}).join('')},
  vf14(r){const G={
      comp(){const a=pick(r,[5,10,20,30,40]);return[`Une hausse de $${pc14(a)}$ suivie d’une baisse de $${pc14(a)}$ se compensent.`,false,`$(1+${d14(a/100)})(1-${d14(a/100)})=1-${d14(a/100)}^2=${d14(1-a*a/1e4)}$ : on perd $${pc14(a*a/100)}$.`]},
      dbl(){const a=pick(r,[5,10,20,50]);return[`Deux hausses successives de $${pc14(a)}$ équivalent à une hausse de $${pc14(2*a)}$.`,false,`$${d14(1+a/100)}^2=${d14((1+a/100)**2)}$ : c’est $+${pc14(((1+a/100)**2-1)*100)}$.`]},
      surp(){const[u,v]=pick(r,[[25,20],[100,50],[150,60],[300,75],[400,80]]);return[`Une hausse de $${pc14(u)}$ suivie d’une baisse de $${pc14(v)}$ se compensent.`,true,`$${d14(1+u/100)}\\times${d14(1-v/100)}=1$ : on revient exactement au départ.`]},
      mult(){const k=pick(r,[2,3,4,5]),ok=r()<.5,p=ok?100*(k-1):100*k;return[`Multiplier une quantité par $${k}$, c’est l’augmenter de $${pc14(p)}$.`,ok,`$${k}=1+${k-1}$ : c’est une hausse de $${pc14(100*(k-1))}$.`]},
      perte(){const a=pick(r,[10,20,30]);return[`Une baisse de $${pc14(a)}$ suivie d’une hausse de $${pc14(a)}$ fait perdre $${pc14(a*a/100)}$.`,true,`$(1-${d14(a/100)})(1+${d14(a/100)})=${d14(1-a*a/1e4)}=1-${d14(a*a/1e4)}$.`]},
      tout(){return['Diminuer une quantité de $100\\,\\%$ la fait disparaître.',true,'Le coefficient multiplicateur vaut $1-1=0$.']},
      rec(){const v=pick(r,[20,40,50]);return[`Après une baisse de $${pc14(v)}$, une hausse de $${pc14(v)}$ ramène au départ.`,false,`Il faut $\\dfrac{1}{${d14(1-v/100)}}${v===40?'\\approx':'='}${d14(r14(1/(1-v/100),4))}$, soit ${v===40?'environ ':''}$+${pc14(r14((1/(1-v/100)-1)*100,1))}$.`]}};
    return shuffle(r,Object.keys(G)).slice(0,5).map((k,n)=>{const[s,ok,why]=G[k]();return qItem(n,s,ok?'vrai':'faux',VF,[why],ok?'Vrai.':'Faux.')}).join('')},
  qcm14(r){const Q={
      part(){const p=pick(r,[15,20,25,40,60]),N=pick(r,[80,120,240,360]);return{q:`$${pc14(p)}$ de $${N}$ vaut :`,ch:[d14(p*N/100),d14(r14(N/p,2)),d14(p+N)],st:[`$${d14(p/100)}\\times${N}$.`]}},
      tout(){const[k,p]=pick(r,[[6,20],[9,30],[12,40],[8,25],[12,30],[18,40]]);return{q:`$${k}$ élèves représentent $${pc14(p)}$ d’une classe. La classe compte :`,ch:[`${k*100/p}`,`${k+p}`,`${k*p/10}`],st:[`$\\text{tout}=${k}\\div${d14(p/100)}$.`]}},
      cm(){const t=pick(r,[3,6,15,35]);return{q:`Augmenter de $${pc14(t)}$ revient à multiplier par :`,ch:[d14(1+t/100),d14(t/100),d14(1-t/100)],st:['$CM=1+t$.']}},
      taux(){const a=pick(r,[40,50,80,200,400]),t=pick(r,[10,20,25,50]),b=a*(1+t/100);return{q:`Une valeur passe de $${a}$ à $${d14(b)}$. Le taux d’évolution est :`,ch:[sgn14(t),sgn14(r14((b-a)/b*100,1)),pc14(b/a*100)],st:[`$\\dfrac{${d14(b)}-${a}}{${a}}=${d14(t/100)}$ : on divise par la valeur de départ.`]}},
      vabs(){const a=pick(r,[400,500,800]),d=pick(r,[40,100,200]);return{q:`Un lycée passe de $${a}$ à $${a+d}$ élèves. La variation absolue est :`,ch:[`+${d}\\text{ élèves}`,sgn14(d/a*100),`\\times${d14((a+d)/a)}`],st:['La variation absolue est une différence, exprimée dans l’unité de départ.']}},
      succ(){let a,b;do{a=pick(r,[5,10,20]);b=pick(r,[5,10,20])}while(!a);return{q:`Une hausse de $${pc14(a)}$ puis une hausse de $${pc14(b)}$ donnent au total :`,ch:[sgn14(r14(((1+a/100)*(1+b/100)-1)*100,2)),sgn14(a+b),sgn14(a*b)],st:[`$${d14(1+a/100)}\\times${d14(1+b/100)}$.`]}},
      rec(){const[v,u]=pick(r,[[20,25],[50,100],[75,300],[80,400]]);return{q:`Après une baisse de $${pc14(v)}$, pour revenir au départ, il faut une hausse de :`,ch:[pc14(u),pc14(v),pc14(100+v)],st:[`$\\dfrac{1}{${d14(1-v/100)}}=${d14(1+u/100)}$.`]}},
      pdp(){const a=pick(r,[40,50,60]),b=pick(r,[20,30,50]);return{q:`$${pc14(b)}$ de $${pc14(a)}$ d’une population représentent :`,ch:[pc14(a*b/100),pc14(a+b),pc14(Math.abs(a-b))],st:['On multiplie les proportions.']}}};
    const keys=Object.keys(Q),list=[];let bag=[];while(list.length<8){if(!bag.length)bag=shuffle(r,[...keys]);const x=Q[bag.pop()]();x.ch=x.ch.map(s=>`$${s}$`);if(new Set(x.ch).size===x.ch.length)list.push(x)}
    return qcmRender(r,list)}
});
INIT[14]=root=>{
  const put=(id,h)=>{const d=root.querySelector('#'+id);if(d)d.innerHTML=h};
  /* grille de 100 : 60 demi-pensionnaires dont 15 végétariens le jeudi */
  {let s='<svg viewBox="0 0 250 290" style="max-width:250px" role="img" aria-label="Grille de 100 élèves">';
   for(let i=0;i<100;i++){const c=Math.floor(i/10),l=i%10,f=i<15?'var(--red)':i<60?'color-mix(in srgb,var(--blue) 45%,transparent)':'var(--line)';s+=`<rect x="${c*25+1.5}" y="${l*25+1.5}" width="22" height="22" rx="4" style="fill:${f}"/>`}
   s+='<rect x="2" y="258" width="14" height="14" rx="3" style="fill:color-mix(in srgb,var(--blue) 45%,transparent)"/><text x="22" y="270" class="vfl" style="fill:var(--ink);font-size:13px">60 demi-pens.</text>';
   s+='<rect x="130" y="258" width="14" height="14" rx="3" style="fill:var(--red)"/><text x="150" y="270" class="vfl" style="fill:var(--ink);font-size:13px">dont 15</text>';
   put('f14a',`<div class="vf">${s}</svg></div>`)}
  /* le triangle des proportions */
  put('f14b',`<div class="vf"><svg viewBox="0 0 260 170" style="max-width:260px" role="img" aria-label="Triangle : partie en haut, p et tout en bas"><path d="M130 8L18 162H242Z" style="fill:color-mix(in srgb,var(--blue) 10%,transparent);stroke:var(--blue);stroke-width:2.5"/><line x1="66" y1="96" x2="194" y2="96" style="stroke:var(--blue);stroke-width:2.5"/><line x1="130" y1="96" x2="130" y2="162" style="stroke:var(--blue);stroke-width:1.5;stroke-dasharray:4 4"/><text x="130" y="76" text-anchor="middle" class="vfl" style="fill:var(--red)">partie</text><text x="86" y="138" text-anchor="middle" class="vfl" style="fill:var(--ink)">p</text><text x="174" y="138" text-anchor="middle" class="vfl" style="fill:var(--ink)">tout</text><text x="130" y="138" text-anchor="middle" class="vfl" style="fill:var(--mut)">×</text></svg></div>`);
  /* aller et retour */
  {const ar=(x1,x2,y,c)=>{const d=x2>x1?-1:1;return `<line x1="${x1}" y1="${y}" x2="${x2+d*9}" y2="${y}" style="stroke:${c};stroke-width:2.2"/><path d="M${x2} ${y}l${d*11} -6v12z" style="fill:${c}"/>`};
   put('f14c',`<div class="vf"><svg viewBox="0 0 420 130" style="max-width:420px" role="img" aria-label="On passe de 60 à 48 en multipliant par 0,8, et de 48 à 60 en divisant par 0,8"><rect x="10" y="40" width="100" height="48" rx="10" style="fill:var(--soft);stroke:var(--line)"/><rect x="310" y="40" width="100" height="48" rx="10" style="fill:var(--soft);stroke:var(--line)"/><text x="60" y="70" text-anchor="middle" class="vfl" style="fill:var(--ink)">V₀ = 60 €</text><text x="360" y="70" text-anchor="middle" class="vfl" style="fill:var(--ink)">V₁ = 48 €</text>${ar(118,302,48,'var(--blue)')}<text x="210" y="36" text-anchor="middle" class="vfl" style="fill:var(--blue)">× 0,8</text>${ar(302,118,82,'var(--red)')}<text x="210" y="108" text-anchor="middle" class="vfl" style="fill:var(--red)">÷ 0,8</text></svg></div>`)}
  /* le simulateur d'évolutions successives */
  const S=root.querySelector('#evolsim');if(!S)return;const ins=S.querySelectorAll('input'),pl=S.querySelector('.tplot'),out=S.querySelector('.tout');
  const f=x=>String(+x.toFixed(2)).replace('.',',').replace('-','−'),sg=x=>(x>0?'+':'')+f(x)+' %';
  const go=()=>{const v={};ins.forEach(i=>v[i.dataset.k]=+i.value);const a=v.a,b=v.b,c1=1+a/100,c2=1+b/100,V=[100,100*c1,100*c1*c2],g=(c1*c2-1)*100;
    const H=150,mx=225,bars=V.map((x,i)=>{const h=x/mx*H,X=40+i*110;return `<rect x="${X}" y="${178-h}" width="70" height="${h}" rx="6" style="fill:${i===0?'var(--mut)':i===1?'var(--blue)':'var(--red)'};opacity:.85"/><text x="${X+35}" y="${170-h}" text-anchor="middle" class="vfl" style="fill:var(--ink)">${f(x)}</text><text x="${X+35}" y="198" text-anchor="middle" class="vfl" style="fill:var(--mut);font-size:13px">${['départ','après t₁','après t₂'][i]}</text>`}).join('');
    pl.innerHTML=`<div class="vf"><svg viewBox="0 0 360 206" style="max-width:360px" role="img" aria-label="Valeurs successives">${bars}</svg></div>`;
    out.textContent=`t₁ = ${sg(a)}, t₂ = ${sg(b)}  ·  CM global = ${f(c1)} × ${f(c2)} = ${f(c1*c2)}, soit ${sg(g)}  ·  somme des taux : ${sg(a+b)}${Math.abs(g-(a+b))<1e-9?' (ici, égal par hasard : un des taux est nul)':' (faux)'}`};
  ins.forEach(i=>i.addEventListener('input',go));go();
};
