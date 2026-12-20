/* Chapitre 13 : Systèmes d'équations */
const pa13=x=>x<0?`(${d13(x)})`:d13(x);
const d13=x=>{const s=String(+(+x).toFixed(4)),[i,f]=s.replace('-','').split('.'),g=i.length>4?i.replace(/\B(?=(\d{3})+(?!\d))/g,'\\,'):i;return(s[0]==='-'?'-':'')+g+(f?'{,}'+f:'')};
const li13=(n,q,st,ccl)=>`<li class="q"><div class="ql"><span class="lab">${n+1}.</span><span class="nb">${q}</span></div>${corr(st,ccl)}</li>`;
const V13=['x','y'];
const eur13=x=>Number.isInteger(x)?`${x}`:x.toFixed(2).replace('.',',');
/* coefficient devant une lettre */
const cf13=(k,v,first)=>!k?'':(k<0?'-':first?'':'+')+(Math.abs(k)===1?'':d13(Math.abs(k)))+v;
/* terme k×valeur, signé */
const tm13=(k,x,first)=>(k<0?'-':first?'':'+')+(Math.abs(k)===1?pa13(x):`${d13(Math.abs(k))}\\times${pa13(x)}`);
const eq13=(a,b,c)=>{const s=cf13(a,'x',true)+cf13(b,'y',!a);return(s||'0')+'='+d13(c)};
const sys13=(e1,e2)=>`\\begin{cases}${e1}\\\\${e2}\\end{cases}`;
const sysE13=(E,F)=>sys13(eq13(...E),eq13(...F));
const chk13=(E,P)=>`${tm13(E[0],P[0],true)}${tm13(E[1],P[1],false)}=${d13(E[0]*P[0]+E[1]*P[1])}`;
const gcd13=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};
const ord13=i=>i===0?'1<sup>re</sup>':'2<sup>e</sup>';
const lx13=(f,x0,side)=>{for(const d of[4,3,5,2]){const x=x0+side*d;if(x>=-5.5&&x<=4.6&&Math.abs(f(x))<=4.6)return x}return x0+side};

Object.assign(BUILD,{
  verif13(r){return [...Array(5)].map((_,n)=>{let E,F,P,Q,yes,half;
      for(;;){P=[ri(r,-5,5),ri(r,-5,5)];E=[nz(r,-5,5),nz(r,-5,5)];F=[nz(r,-5,5),nz(r,-5,5)];if(E[0]*F[1]-E[1]*F[0]===0)continue;
        E.push(E[0]*P[0]+E[1]*P[1]);F.push(F[0]*P[0]+F[1]*P[1]);yes=r()<.45;
        if(yes){Q=P;break}
        /* un couple qui vérifie une seule des deux équations, ou aucune */
        half=r()<.7;const G=r()<.5?E:F,t=ri(r,1,3);Q=half?[P[0]+t*G[1],P[1]-t*G[0]]:[P[0]+ri(r,1,2),P[1]-ri(r,1,2)];if(Math.abs(Q[0])<=12&&Math.abs(Q[1])<=12&&(Q[0]!==P[0]||Q[1]!==P[1]))break}
      const ok=G=>G[0]*Q[0]+G[1]*Q[1]===G[2],st=[E,F].map((G,i)=>`${ord13(i)} équation : $${chk13(G,Q)}$ ${ok(G)?'✓':`$\\neq${d13(G[2])}$ ✗`}`);
      return qItem(n,`Le couple $(${Q[0]}\\,;${Q[1]})$ est-il solution de $${sysE13(E,F)}$ ?`,yes?'oui':'non',[['oui','Oui'],['non','Non']],st,
        yes?'Les deux équations sont vérifiées : c’est une solution.':ok(E)||ok(F)?'Une seule équation est vérifiée : ce n’est pas une solution.':'Aucune équation n’est vérifiée : ce n’est pas une solution.')}).join('')},
  subst13(r){return [...Array(4)].map((_,n)=>{let P,E,F,iso,s;
      for(;;){P=[ri(r,-6,6),ri(r,-6,6)];iso=ri(r,0,1);s=pick(r,[1,-1]);E=iso===0?[s,nz(r,-5,5)]:[nz(r,-5,5),s];F=[nz(r,-6,6),nz(r,-6,6)];
        if(E[0]*F[1]-E[1]*F[0]===0||Math.abs(F[0])===1&&Math.abs(F[1])===1)continue;E.push(E[0]*P[0]+E[1]*P[1]);F.push(F[0]*P[0]+F[1]*P[1]);break}
      const first=r()<.5,ie=first?0:1,v=V13[iso],w=V13[1-iso],k0=s*E[2],k1=-s*E[1-iso],ex=k0?`${d13(k0)}${cf13(k1,w,false)}`:cf13(k1,w,true);
      const Y=F[iso]*k1+F[1-iso],R=F[2]-F[iso]*k0,aF=F[iso],sys=first?sysE13(E,F):sysE13(F,E);
      const st=[`Dans la ${ord13(ie)} équation, $${v}$ a pour coefficient $${s}$ : on l'isole, $${v}=${ex}$.`,
        `On remplace dans l'autre équation : $${aF===1?'':aF===-1?'-':d13(aF)}(${ex})${cf13(F[1-iso],w,false)}=${d13(F[2])}$.`,
        `On développe et on regroupe : $${F[iso]*k0?d13(F[iso]*k0):''}${cf13(F[iso]*k1,w,!(F[iso]*k0))}${cf13(F[1-iso],w,false)}=${d13(F[2])}$, soit $${cf13(Y,w,true)}=${d13(R)}$${Math.abs(Y)===1&&Y===1?'':`, donc $${w}=${P[1-iso]}$`}.`,
        `On revient à $${v}=${k0?d13(k0):''}${k1<0?'-':k0?'+':''}${Math.abs(k1)===1?pa13(P[1-iso]):`${Math.abs(k1)}\\times${pa13(P[1-iso])}`}=${P[iso]}$.`,
        `Vérification : $${chk13(E,P)}$ ✓ et $${chk13(F,P)}$ ✓.`];
      return li13(n,`Résoudre $${sys}$.`,st,`$S=\\{(${P[0]}\\,;${P[1]})\\}$`)}).join('')},
  combi13(r){return [...Array(4)].map((_,n)=>{let P,E,F;
      for(;;){P=[ri(r,-6,6),ri(r,-6,6)];E=[nz(r,-7,7),nz(r,-7,7)];F=[nz(r,-7,7),nz(r,-7,7)];
        if(E[0]*F[1]-E[1]*F[0]===0||[...E,...F].some(v=>Math.abs(v)===1)||gcd13(E[0],E[1])>1||gcd13(F[0],F[1])>1)continue;E.push(E[0]*P[0]+E[1]*P[1]);F.push(F[0]*P[0]+F[1]*P[1]);break}
      const L=i=>Math.abs(E[i]*F[i])/gcd13(E[i],F[i]),e=L(0)<=L(1)?0:1,o=1-e,Lm=L(e),k1=Lm/Math.abs(E[e]),k2=Lm/Math.abs(F[e]),same=Math.sign(E[e])===Math.sign(F[e]);
      const E2=E.map(v=>k1*v),F2=F.map(v=>k2*v),B=same?E2[o]-F2[o]:E2[o]+F2[o],C=same?E2[2]-F2[2]:E2[2]+F2[2];
      const st=[];
      if(k1===1&&k2===1)st.push(`Les coefficients de $${V13[e]}$ sont déjà ${same?'égaux':'opposés'}.`);
      else st.push(`On multiplie ${k1!==1?`la 1<sup>re</sup> équation par $${k1}$`:''}${k1!==1&&k2!==1?' et ':''}${k2!==1?`la 2<sup>e</sup> par $${k2}$`:''} pour obtenir le même coefficient $${Lm}$ (au signe près) devant $${V13[e]}$ : $${sysE13(E2,F2)}$.`);
      st.push(`On ${same?'soustrait':'additionne'} les deux équations : $${V13[e]}$ disparaît, $${cf13(B,V13[o],true)}=${d13(C)}$${B===1?'':`, donc $${V13[o]}=${P[o]}$`}.`);
      const rest=E[2]-E[o]*P[o];
      st.push(`On remplace $${V13[o]}$ par $${P[o]}$ dans la 1<sup>re</sup> équation : $${e===0?`${cf13(E[0],'x',true)}${tm13(E[1],P[1],false)}`:`${tm13(E[0],P[0],true)}${cf13(E[1],'y',false)}`}=${d13(E[2])}$, donc $${cf13(E[e],V13[e],true)}=${d13(rest)}$${Math.abs(E[e])===1&&E[e]===1?'':` et $${V13[e]}=${P[e]}$`}.`);
      st.push(`Vérification dans la 2<sup>e</sup> équation : $${chk13(F,P)}$ ✓.`);
      return li13(n,`Résoudre $${sysE13(E,F)}$.`,st,`$S=\\{(${P[0]}\\,;${P[1]})\\}$`)}).join('')},
  pb13(r){const T=shuffle(r,['achat','billets','pieces','achat']);return [0,1,2].map(n=>{let txt,ok,bad,sol,expl;
      for(;;){const t=T[n];
        if(t==='achat'){const[o1,o2,pl1,pl2,lieu]=pick(r,[['crêpe','jus de fruits','crêpes','jus de fruits','Au stand de la fête du lycée'],['gaufre','boisson','gaufres','boissons','À la buvette du gymnase'],['badge','porte-clés','badges','porte-clés','À la boutique du club'],['ticket de bus','ticket de tram','tickets de bus','tickets de tram','Au guichet de la station']]);
          const x0=pick(r,[1.5,2,2.5,3,3.5,4]),y0=pick(r,[.5,1,1.5,2,2.5]),q=[ri(r,1,5),ri(r,1,5),ri(r,1,5),ri(r,1,5)];if(q[0]*q[3]-q[1]*q[2]===0||q[0]===q[1]||q[1]===q[2])continue;
          const T1=q[0]*x0+q[1]*y0,T2=q[2]*x0+q[3]*y0;if(T1===T2)continue;const[N1,N2]=pick(r,[['Yanis','Léna'],['Sacha','Inès'],['Nolan','Maëlys']]);
          const pl=(k,a,b)=>k===1?a:b;
          txt=`${lieu}, ${N1} achète ${q[0]} ${pl(q[0],o1,pl1)} et ${q[1]} ${pl(q[1],o2,pl2)} pour ${eur13(T1)} €. ${N2} achète ${q[2]} ${pl(q[2],o1,pl1)} et ${q[3]} ${pl(q[3],o2,pl2)} pour ${eur13(T2)} €. On note $x$ le prix d'un${/^(crêpe|gaufre)$/.test(o1)?'e':''} ${o1} et $y$ celui d'un${o2==='boisson'?'e':''} ${o2}, en euros.`;
          ok=sys13(eq13(q[0],q[1],T1),eq13(q[2],q[3],T2));bad=[sys13(eq13(q[1],q[0],T1),eq13(q[3],q[2],T2)),sys13(eq13(q[0],q[2],T1),eq13(q[1],q[3],T2)),sys13(eq13(q[0],q[1],T2),eq13(q[2],q[3],T1))];
          sol=`On trouve $x=${d13(x0)}$ et $y=${d13(y0)}$.`;expl=`Chaque équation traduit un achat : quantité de ${pl1} fois $x$, plus quantité de ${pl2} fois $y$, égale au prix payé.`}
        else if(t==='billets'){const a=pick(r,[12,15,18,20,25]),b=pick(r,[6,8,9,10]),x0=ri(r,20,120),y0=ri(r,20,120),N=x0+y0,R=a*x0+b*y0;
          txt=`Pour un spectacle, ${N} billets ont été vendus, au tarif plein de ${a} € ou au tarif réduit de ${b} €. La recette est de ${d13(R).replace('\\,',' ')} €. On note $x$ le nombre de billets plein tarif et $y$ le nombre de billets à tarif réduit.`;
          ok=sys13(eq13(1,1,N),eq13(a,b,R));bad=[sys13(eq13(1,1,R),eq13(a,b,N)),sys13(eq13(1,1,N),eq13(b,a,R)),sys13(eq13(1,-1,N),eq13(a,b,R))];
          sol=`On trouve $x=${x0}$ et $y=${y0}$.`;expl=`$x+y$ compte les billets ; $${a}x+${b}y$ est la recette.`}
        else{const x0=ri(r,5,30),y0=ri(r,5,30),N=x0+y0,S=x0+2*y0;
          txt=`Une tirelire contient ${N} pièces, des pièces de 1 € et de 2 €, pour un total de ${S} €. On note $x$ le nombre de pièces de 1 € et $y$ le nombre de pièces de 2 €.`;
          ok=sys13(eq13(1,1,N),eq13(1,2,S));bad=[sys13(eq13(1,1,S),eq13(1,2,N)),sys13(eq13(1,1,N),eq13(2,1,S)),sys13(eq13(1,1,N),eq13(2,2,S))];
          sol=`On trouve $x=${x0}$ et $y=${y0}$.`;expl='$x+y$ compte les pièces ; $x+2y$ est la somme en euros.'}
        if(new Set([ok,...bad]).size===4)break}
      const O=shuffle(r,[['a',ok],['b',bad[0]],['c',bad[1]],['d',bad[2]]]).map(([k,s])=>[k,`$${s}$`]);
      return qItem(n,`${txt} Quel système traduit l'énoncé ?`,'a',O,[expl,sol],`$${ok}$`)}).join('')},
  nbsol13(r){const bag=shuffle(r,['un','zero','inf','un','zero']);return bag.map((t,n)=>{let E,F,k;
      for(;;){E=[nz(r,-6,6),nz(r,-6,6),ri(r,-9,9)];if(gcd13(E[0],E[1])>1)continue;k=pick(r,[2,3,-1,-2,-3]);
        if(t==='inf')F=E.map(v=>k*v);else if(t==='zero'){F=[k*E[0],k*E[1],k*E[2]+pick(r,[1,-1,2,-3,5])]}else{F=[nz(r,-8,8),nz(r,-8,8),ri(r,-9,9)];if(E[0]*F[1]-F[0]*E[1]===0)continue}break}
      const D=E[0]*F[1]-F[0]*E[1],st=[`Déterminant : $${E[0]}\\times${pa13(F[1])}-${pa13(F[0])}\\times${pa13(E[1])}=${D}$.`];
      if(D)st.push('Il n’est pas nul : les deux droites sont sécantes, elles ont un seul point commun.');
      else st.push('Il est nul : les droites sont parallèles.',`En multipliant la 1<sup>re</sup> équation par $${k}$, on obtient $${eq13(k*E[0],k*E[1],k*E[2])}$. ${t==='inf'?'C’est exactement la 2<sup>e</sup> équation : les droites sont confondues.':`Même premier membre que la 2<sup>e</sup> équation, mais pas le même second membre ($${d13(k*E[2])}\\neq${d13(F[2])}$) : les droites sont parallèles et distinctes.`}`);
      return qItem(n,`Combien de solutions le système $${sysE13(E,F)}$ a-t-il ?`,t,[['un','Une seule'],['zero','Aucune'],['inf','Une infinité']],st,{un:'Une seule solution.',zero:'Aucune solution : $S=\\varnothing$.',inf:'Une infinité de solutions.'}[t])}).join('')},
  graph13(r){return [0,1,2].map(n=>{let K,m1,m2,O;
      for(;;){K=[ri(r,-4,4),ri(r,-4,4)];m1=ri(r,-3,3);m2=ri(r,-3,3);if(m1===m2||K[0]===K[1])continue;const p1=K[1]-m1*K[0],p2=K[1]-m2*K[0];if(Math.abs(p1)>8||Math.abs(p2)>8)continue;
        O=[[K[0],K[1]],[K[1],K[0]],[0,p1],[K[0],K[1]+pick(r,[1,-1])]].map(p=>`(${p[0]}\\,;${p[1]})`);if(new Set(O).size===4)break}
      const p1=K[1]-m1*K[0],p2=K[1]-m2*K[0],s1=pick(r,[1,-1]),s2=pick(r,[1,-1]),E=[-m1*s1,s1,p1*s1],F=[-m2*s2,s2,p2*s2],f1=x=>m1*x+p1,f2=x=>m2*x+p2;
      const fig=plot({xmin:-6,xmax:6,ymin:-6,ymax:6,fns:[{f:f1,col:'var(--blue)',name:'d₁',lx:lx13(f1,K[0],-1)},{f:f2,col:'var(--red)',name:'d₂',lx:lx13(f2,K[0],1)}]});
      return qItem(n,`${fig}$d_1$ et $d_2$ ont pour équations $${eq13(...E)}$ et $${eq13(...F)}$. Quelle est la solution du système formé par ces deux équations ?`,'a',shuffle(r,O.map((s,i)=>['abcd'[i],`$${s}$`])),
        [`On lit le point commun aux deux droites : $(${K[0]}\\,;${K[1]})$. Attention à l'ordre : l'abscisse d'abord.`,`Vérification : $${chk13(E,K)}$ ✓ et $${chk13(F,K)}$ ✓.`],`$S=\\{(${K[0]}\\,;${K[1]})\\}$`)}).join('')},
  qcm13(r){const Q={
      sol(){let P,E,F;do{P=[nz(r,-4,4),nz(r,-4,4)];E=[nz(r,-4,4),nz(r,-4,4)];F=[nz(r,-4,4),nz(r,-4,4)]}while(E[0]*F[1]-E[1]*F[0]===0||P[0]===P[1]);E.push(E[0]*P[0]+E[1]*P[1]);F.push(F[0]*P[0]+F[1]*P[1]);
        const H=[P[0]+E[1],P[1]-E[0]];return{q:`La solution de $${sysE13(E,F)}$ est :`,ch:[`(${P[0]}\\,;${P[1]})`,`(${P[1]}\\,;${P[0]})`,`(${H[0]}\\,;${H[1]})`],st:['On teste chaque couple dans les deux équations.']}},
      nb(){const t=ri(r,0,2),a=nz(r,-4,4),b=nz(r,-4,4),c=ri(r,-5,5),k=pick(r,[2,3,-2]);const F=t===0?[k*a,k*b,k*c]:t===1?[k*a,k*b,k*c+1]:[a+1,b,c];
        const D=a*F[1]-F[0]*b,ch=['\\text{une infinité de solutions}','\\text{aucune solution}','\\text{une seule solution}'];const good=D?2:t===0?0:1;
        return{q:`Le système $${sysE13([a,b,c],F)}$ a :`,ch:[ch[good],...ch.filter((_,i)=>i!==good)],st:[D?'Le déterminant n’est pas nul.':t===0?'Les deux équations sont proportionnelles : même droite.':'Coefficients proportionnels, seconds membres non : droites parallèles distinctes.']}},
      det(){return{q:'$\\begin{cases}ax+by=c\\\\a\'x+b\'y=c\'\\end{cases}$ a une unique solution si et seulement si :',ch:['ab\'-a\'b\\neq0','ab\'-a\'b=0','a=a\'\\text{ et }b=b\''],st:['C’est le déterminant des vecteurs directeurs des deux droites.']}},
      graph(){return{q:'Résoudre graphiquement un système de deux équations linéaires, c’est chercher :',ch:['\\text{le point commun aux deux droites}','\\text{les points où les droites coupent l’axe des abscisses}','\\text{les pentes des deux droites}'],st:['Une solution vérifie les deux équations : c’est un point des deux droites.']}},
      par(){return{q:'Si les deux droites d’un système sont parallèles et distinctes, le système a :',ch:['\\text{aucune solution}','\\text{une seule solution}','\\text{une infinité de solutions}'],st:['Des droites parallèles distinctes n’ont aucun point commun.']}},
      sd(){let s,d;do{s=ri(r,8,30);d=ri(r,2,10)}while((s+d)%2);return{q:`Si $x+y=${s}$ et $x-y=${d}$, alors $x$ vaut :`,ch:[`${(s+d)/2}`,`${(s-d)/2}`,`${s-d}`],st:[`En additionnant : $2x=${s+d}$.`]}},
      dbl(){const k=pick(r,[2,3,4]),y=ri(r,2,6),t=(k+1)*y;return{q:`Si $x=${k}y$ et $x+y=${t}$, alors le couple $(x\\,;y)$ vaut :`,ch:[`(${k*y}\\,;${y})`,`(${y}\\,;${k*y})`,`(${t-y-1}\\,;${y+1})`],st:[`Par substitution : $${k}y+y=${t}$, donc $${k+1}y=${t}$ et $y=${y}$.`]}},
      comb(){let a,b;do{a=ri(r,2,7);b=ri(r,2,7)}while(a===b||gcd13(a,b)>1);return{q:`Pour éliminer $x$ dans $\\begin{cases}${a}x+y=1\\\\${b}x-2y=3\\end{cases}$ sans fraction, on peut multiplier la 1<sup>re</sup> équation et la 2<sup>e</sup> respectivement par :`,ch:[`${b}\\text{ et }${a}`,`${a}\\text{ et }${b}`,`${a}\\text{ et }${a}`],st:[`On obtient $${a*b}x$ dans les deux, puis on soustrait.`]}}};
    const keys=Object.keys(Q),list=[];let bag=[];while(list.length<8){if(!bag.length)bag=shuffle(r,[...keys]);const x=Q[bag.pop()]();x.ch=x.ch.map(s=>`$${s}$`);if(new Set(x.ch).size===x.ch.length)list.push(x)}
    return qcmRender(r,list)}
});
INIT[13]=root=>{
  const put=(id,h)=>{const d=root.querySelector('#'+id);if(d)d.innerHTML=h};
  const W={xmin:-4,xmax:5,ymin:-4,ymax:5};
  put('f13a',`<div><h4>Sécantes : une seule solution</h4>${plot({...W,fns:[{f:x=>x+1,col:'var(--blue)'},{f:x=>-x+3,col:'var(--red)'}],pts:[{x:1,y:2,label:'(1 ; 2)',col:'var(--ink)'}]})}</div>`+
    `<div><h4>Parallèles distinctes : aucune solution</h4>${plot({...W,fns:[{f:x=>x+1,col:'var(--blue)'},{f:x=>x-2,col:'var(--red)'}]})}</div>`+
    `<div><h4>Confondues : une infinité de solutions</h4>${plot({...W,fns:[{f:x=>.5*x+1,col:'var(--vio)'}],pts:[{x:-2,y:0,col:'var(--ink)'},{x:0,y:1,col:'var(--ink)'},{x:2,y:2,col:'var(--ink)'},{x:4,y:3,col:'var(--ink)'}]})}</div>`);
  put('f13b',plot({xmin:-2,xmax:7,ymin:-1,ymax:7,fns:[{f:x=>x/2+2,col:'var(--blue)',name:'−x + 2y = 4',lx:3.6},{f:x=>-x+5,col:'var(--red)',name:'x + y = 5',lx:4.3}],pts:[{x:2,y:3,label:'(2 ; 3)',col:'var(--ink)'}]}));
  put('f13c',plot({xmin:0,xmax:6,ymin:0,ymax:45,stepy:5,fns:[{f:x=>4*x+10,col:'var(--blue)',name:'A',lx:5.2},{f:x=>7*x,col:'var(--red)',name:'B',lx:5.4}],pts:[{x:10/3,y:70/3,col:'var(--ink)'}]}));
  const T=root.querySelector('#sysint');if(!T)return;const ins=T.querySelectorAll('input'),pl=T.querySelector('.tplot'),out=T.querySelector('.tout');
  const go=()=>{const v={};ins.forEach(i=>v[i.dataset.k]=+i.value);const{m,p}=v,f2=x=>m*x+p;let msg,pts=[];
    const e2=(m===0?'−y':(m===1?'':m===-1?'−':sv(m))+'x − y')+' = '+sv(-p);
    if(m!==2){const x=(p+1)/(2-m),y=2*x-1;msg=`déterminant ${sv(m-2)} ≠ 0 : une seule solution, (${sv(+x.toFixed(2))} ; ${sv(+y.toFixed(2))})`;if(Math.abs(x)<=5&&Math.abs(y)<=5)pts=[{x,y,col:'var(--ink)'}]}
    else msg=p===-1?'déterminant nul et mêmes équations : droites confondues, une infinité de solutions':'déterminant nul : droites parallèles distinctes, aucune solution';
    pl.innerHTML=plot({xmin:-5,xmax:5,ymin:-5,ymax:5,fns:[{f:x=>2*x-1,col:'var(--blue)',name:'d₁',lx:-1.6},{f:f2,col:'var(--red)',name:'d₂',lx:lx13(f2,0,1)}],pts});
    out.textContent=`Système : 2x − y = 1 et ${e2}  ·  ${msg}`};
  ins.forEach(i=>i.addEventListener('input',go));go();
};
