/* Chapitre 3 : Calcul littéral */
Object.assign(BUILD,{dev1(r){return [...Array(6)].map((_,n)=>{const F=randLin(r),t=ri(r,0,3);let k,kt,expr;
      if(t===0){k=[nz(r,-9,9),0];if(Math.abs(k[0])===1)k[0]*=ri(r,2,7)}else if(t===1){k=[-1,0]}else{k=[0,pick(r,[1,2,3,-2,-3,4,-5])]}
      const K=k[1]?[k[1],1]:[k[0],0],ktex=K[0]===-1&&K[1]===0?'-':mono(K[0],K[1]);
      expr=t===3?`(${lt(F)})\\times${pa(ktex)}`:`${ktex}(${lt(F)})`;
      const st=[];if(t===1)st.push(`Le signe $-$ devant la parenthèse revient à multiplier par $-1$ : chaque signe à l'intérieur change.`);
      st.push(`$=${F.T.map(([c,i])=>`${pa(mono(K[0],K[1]))}\\times${pa(mono(c,i))}`).join('+')}$`);
      const res=F.T.map(([c,i])=>[c*K[0],i+K[1]]);
      return `<li class="q"><div class="ql"><span class="lab">${n+1}.</span><span class="nb">$${expr}$</span></div>${corr(st,`$${expr}=${msum(res)}$`)}</li>`}).join('')},
  dev2(r){return [...Array(4)].map((_,n)=>{const F=randLin(r);let G;do{G=randLin(r)}while(lt(G)===lt(F));const {prods,terms,res}=dev2Steps(F,G),extra=r()<.35?[nz(r,-6,6),ri(r,0,1)]:null;
      let expr=`(${lt(F)})(${lt(G)})`,fin=res;const st=[`On multiplie chaque terme du premier facteur par chaque terme du second :`,gridHTML(F,G),`$=${prods.join('+')}$`,`$=${msum(terms)}$`];
      if(extra){const e=mono(extra[0],extra[1]);expr+=(e.startsWith('-')?e:'+'+e);fin=PL.add(res,extra[1]?[0,extra[0]]:[extra[0]]);st[2]=`$=${prods.join('+')}${e.startsWith('-')?e:'+'+e}$`;st[3]=`$=${msum(terms)}${e.startsWith('-')?e:'+'+e}$`}
      return `<li class="q"><div class="ql"><span class="lab">${n+1}.</span><span class="nb">$${expr}$</span></div>${corr(st,`$${expr}=${pt(fin)}$`)}</li>`}).join('')},
  erreur(r){return [...Array(5)].map((_,n)=>{const F=randLin(r),G=randLin(r),good=PL.mul(F.p,G.p),e=r()<.35?-1:ri(r,0,2);let bad=[...good],why='';
      if(e===0){const x=F.T[0],y=G.T[1];bad=PL.add(good,PL.sc(PL.mul(x[1]?[0,x[0]]:[x[0]],y[1]?[0,y[0]]:[y[0]]),-2));why=`Erreur de signe sur le produit $${pa(mono(x[0],x[1]))}\\times${pa(mono(y[0],y[1]))}$.`}
      else if(e===1){bad=[F.b*G.b,0,F.a*G.a];why=`Il manque les deux produits « croisés » : il y a quatre produits, pas deux.`}
      else if(e===2){bad=[good[0],good[1]+good[2]];why=`$x\\times x$ a été transformé en $x$ au lieu de $x^2$ : les termes en $x^2$ et en $x$ ont été mélangés.`}
      if(e>=0&&bad.every((c,i)=>c===(good[i]||0))){bad=PL.add(good,[2]);why='Le terme constant est faux.'}
      const tv=PL.ev(bad,1)!==PL.ev(good,1)||e<0?1:2,L=PL.ev(F.p,tv)*PL.ev(G.p,tv),W=PL.ev(bad,tv),ok=e<0,expr=`(${lt(F)})(${lt(G)})`;
      const st=[`Développement correct : $${expr}=${pt(good)}$.`,`Test rapide avec $x=${tv}$ : à gauche $${PL.ev(F.p,tv)}\\times${pa(String(PL.ev(G.p,tv)))}=${L}$, à droite $${W}$. ${ok?'Les deux valeurs sont égales : le calcul est cohérent.':'Les valeurs sont différentes : il y a forcément une erreur.'}`];
      if(!ok)st.push(why);
      return qItem(n,`Un élève a écrit : $${expr}=${pt(bad)}$`,ok?'juste':'faux',[['juste','C’est juste'],['faux','Il y a une erreur']],st,ok?'Le calcul est juste.':'Le calcul est faux.')}).join('')},

  fac1(r){return [...Array(6)].map((_,n)=>{const t=ri(r,0,2);let p,q;do{p=nz(r,-7,9);q=nz(r,-9,9)}while(gcd(p,q)!==1||p<0&&q<0);
      const g=t===1?1:ri(r,2,9),f=t===0?[g,0]:t===1?[1,1]:[g,1],ft=mono(f[0],f[1]),terms=[[p*f[0],1+f[1]],[q*f[0],f[1]]];if(r()<.3)terms.reverse();
      const expr=msum(terms),st=[`Le facteur commun est $${ft}$.`,`$${expr}=${terms.map(([c,i])=>`${ft}\\times${pa(mono(c/f[0],i-f[1]))}`).join('+')}$`];
      const inner=msum(terms.map(([c,i])=>[c/f[0],i-f[1]]));
      return `<li class="q"><div class="ql"><span class="lab">${n+1}.</span><span class="nb">$${expr}$</span></div>${corr(st,`$${expr}=${ft}(${inner})$`)}</li>`}).join('')},
  fac2(r){return [...Array(4)].map((_,n)=>{let F;do{F=randLin(r,5,7)}while(gcd(F.a,F.b)!==1);const t=ri(r,0,3),s=r()<.5?1:-1,S=s<0?'-':'+';let A,B,expr,inner;
      const prod=(X,Y,sw)=>sw?`(${lt(Y)})(${lt(X)})`:`(${lt(X)})(${lt(Y)})`;
      if(t===0||t===1){A=randLin(r,5,8);B=randLin(r,5,8);expr=`${prod(F,A,r()<.4)}${S}${prod(F,B,r()<.4)}`}
      else if(t===2){A=F;B=randLin(r,5,8);expr=`(${lt(F)})^2${S}${prod(F,B,r()<.4)}`}
      else{A=randLin(r,5,8);B=lin(0,1);expr=`${prod(F,A,r()<.4)}${S}(${lt(F)})`}
      inner=PL.add(A.p,PL.sc(B.p,s));if(inner.every(c=>!c))inner=[1];
      const Bt=t===3?'1':`(${lt(B)})`,opened=msum([...A.T,...(t===3?[[s,0]]:B.T.map(([c,i])=>[c*s,i]))]);
      const st=[`Le facteur commun est $${lt(F)}$.`+(t===3?` Le second terme s'écrit $(${lt(F)})\\times1$ : c'est le « 1 caché ».`:t===2?` Le carré s'écrit $(${lt(F)})(${lt(F)})$.`:''),
        `$=(${lt(F)})\\big[(${lt(A)})${S}${Bt}\\big]$`,`$=(${lt(F)})(${opened})$`+(s<0&&t!==3?' : le signe $-$ change les signes de la seconde parenthèse.':'')];
      const cst=inner.slice(1).every(c=>!c);return `<li class="q"><div class="ql"><span class="lab">${n+1}.</span><span class="nb">$${expr}$</span></div>${corr(st,cst?`$${expr}=${inner[0]}(${lt(F)})$`:`$${expr}=(${lt(F)})(${pt(inner)})$`)}</li>`}).join('')},
  facornot(r){return [...Array(8)].map((_,n)=>{const F=randLin(r),G=randLin(r),k=ri(r,2,9),fac=r()<.5,t=ri(r,0,3);let e,last;
      if(fac){e=[`${k}(${lt(F)})`,`(${lt(F)})(${lt(G)})`,`(${lt(F)})^2`,`x(${lt(G)})`][t];last=`une multiplication : c'est un produit de facteurs.`}
      else{e=[`(${lt(F)})(${lt(G)})+${k}`,`${k}(${lt(F)})-(${lt(G)})`,`${k}x^2+${ri(r,1,9)}`,`(${lt(F)})^2-${k}`][t];last=`une addition ou une soustraction : c'est une somme.`}
      return qItem(n,`$${e}$`,fac?'oui':'non',[['oui','Factorisée'],['non','Pas factorisée']],[`Si l'on calculait cette expression pour une valeur de $x$, la dernière opération serait ${last}`],fac?'Expression factorisée.':'Expression non factorisée.')}).join('')},

  devir(r){return [...Array(6)].map((_,n)=>{const a=ri(r,1,7),b=ri(r,1,9),t=ri(r,0,2),swap=r()<.3;let A=[a,1],B=[b,0];if(swap)[A,B]=[B,A];
      const At=mono(A[0],A[1]),Bt=mono(B[0],B[1]);let expr,res,st;
      let L;if(t<2){const sg=t?'-':'+';expr=`(${At}${sg}${Bt})^2`;L=msum([[A[0]*A[0],2*A[1]],[(t?-2:2)*A[0]*B[0],A[1]+B[1]],[B[0]*B[0],2*B[1]]]);
        st=[`On reconnaît $(A${sg}B)^2=A^2${sg}2AB+B^2$ avec $A=${At}$ et $B=${Bt}$.`,`$=${sqTex(A[0],A[1])}${sg}2\\times${At}\\times${Bt}+${sqTex(B[0],B[1])}$`]}
      else{const o=r()<.5;expr=o?`(${At}+${Bt})(${At}-${Bt})`:`(${At}-${Bt})(${At}+${Bt})`;L=msum([[A[0]*A[0],2*A[1]],[-B[0]*B[0],2*B[1]]]);
        st=[`On reconnaît $(A+B)(A-B)=A^2-B^2$ avec $A=${At}$ et $B=${Bt}$.`,`$=${sqTex(A[0],A[1])}-${sqTex(B[0],B[1])}$`]}
      return `<li class="q"><div class="ql"><span class="lab">${n+1}.</span><span class="nb">$${expr}$</span></div>${corr(st,`$${expr}=${L}$`)}</li>`}).join('')},
  facir(r){return [...Array(6)].map((_,n)=>{const a=ri(r,1,6),b=ri(r,1,9),t=ri(r,0,4),ax=mono(a,1);let expr,res,st;
      if(t<2){const sg=t?'-':'+';expr=msum([[a*a,2],[(t?-2:2)*a*b,1],[b*b,0]]);res=`(${ax}${sg}${b})^2`;
        st=[`$${mono(a*a,2)}=${sqTex(a,1)}$ et $${b*b}=${b}^2$ : on pense à $(A${sg}B)^2$ avec $A=${ax}$ et $B=${b}$.`,`On vérifie le double produit : $2\\times${ax}\\times${b}=${mono(2*a*b,1)}$. ✓`]}
      else if(t===2){const rev=r()<.4;expr=rev?`${b*b}-${mono(a*a,2)}`:`${mono(a*a,2)}-${b*b}`;const A=rev?`${b}`:ax,B=rev?ax:`${b}`;res=`(${A}-${B})(${A}+${B})`;
        st=[`C'est une différence de deux carrés : $A^2-B^2$ avec $A=${A}$ et $B=${B}$.`,`$A^2-B^2=(A-B)(A+B)$.`]}
      else{const F=lin(nz(r,1,4),nz(r,-6,6)),e=ri(r,1,7),rev=t===4;expr=rev?`${e*e}-(${lt(F)})^2`:`(${lt(F)})^2-${e*e}`;
        const P1=rev?[e-F.b,-F.a]:[F.b-e,F.a],P2=rev?[e+F.b,F.a]:[F.b+e,F.a];res=`(${pt(P1)})(${pt(P2)})`;
        const A=rev?`${e}`:`(${lt(F)})`,B=rev?`(${lt(F)})`:`${e}`;
        st=[`$${e*e}=${e}^2$ : c'est $A^2-B^2$ avec $A=${A.replace(/^\(|\)$/g,'')}$ et $B=${B.replace(/^\(|\)$/g,'')}$.`,`$=\\big[${A}-${B}\\big]\\big[${A}+${B}\\big]$`,`On enlève les parenthèses intérieures, en changeant les signes après un $-$.`]}
      return `<li class="q"><div class="ql"><span class="lab">${n+1}.</span><span class="nb">$${expr}$</span></div>${corr(st,`$${expr}=${res}$`)}</li>`}).join('')},
  mental(r){const seen=new Set();return [...Array(6)].map((_,n)=>{let t,k,e,v,st;do{t=ri(r,0,3);k=ri(r,1,4);
      if(t===0){const B=pick(r,[10,20,30,50,100,1000]),x=B+k;e=`${x}^2`;v=x*x;st=[`$${x}^2=(${B}+${k})^2=${B}^2+2\\times${B}\\times${k}+${k}^2=${big(B*B)}+${2*B*k}+${k*k}$`]}
      else if(t===1){const B=pick(r,[20,30,50,100,1000]),x=B-k;e=`${x}^2`;v=x*x;st=[`$${x}^2=(${B}-${k})^2=${B}^2-2\\times${B}\\times${k}+${k}^2=${big(B*B)}-${2*B*k}+${k*k}$`]}
      else{const B=pick(r,[20,30,40,50,60,100]);e=`${B-k}\\times${B+k}`;v=B*B-k*k;st=[`$${B-k}\\times${B+k}=(${B}-${k})(${B}+${k})=${B}^2-${k}^2=${big(B*B)}-${k*k}$`]}}while(seen.has(e));seen.add(e);
      return `<li class="q"><div class="ql"><span class="lab">${n+1}.</span><span class="nb">$${e}$</span></div>${corr(st,`$${e}=${big(v)}$`)}</li>`}).join('')},
  qcm3(r){const Q={
      d1(){const F=randLin(r),k=pick(r,[-7,-6,-5,-4,-3,-2,2,3,4,5,6,7]),res=PL.sc(F.p,k);return{q:`$${k}(${lt(F)})$ est égal à :`,ch:[pt(res),pt([-res[0],res[1]]),pt([F.b,k*F.a])].map(s=>`$${s}$`),st:[`On multiplie chaque terme par $${k}$.`]}},
      d2(){let F,G,g;do{F=randLin(r);G=randLin(r);g=PL.mul(F.p,G.p)}while(!g[1]);return{q:`$(${lt(F)})(${lt(G)})$ est égal à :`,ch:[pt(g),pt([g[0],0,g[2]]),pt([g[0],-g[1]||1,g[2]])].map(s=>`$${s}$`),st:[gridHTML(F,G)]}},
      isf(){const F=randLin(r),G=randLin(r),k=ri(r,2,9);return{q:'Laquelle de ces expressions est factorisée ?',ch:[`(${lt(F)})(${lt(G)})`,`(${lt(F)})(${lt(G)})+${k}`,`${k}x-(${lt(G)})`].map(s=>`$${s}$`),st:['La dernière opération doit être une multiplication.']}},
      f1(){let p,q;do{p=ri(r,1,7);q=nz(r,-9,9)}while(gcd(p,q)!==1);const g=ri(r,2,7),e=msum([[g*p,1],[g*q,0]]);return{q:`$${e}$ se factorise en :`,ch:[`${g}(${msum([[p,1],[q,0]])})`,`${g}(${msum([[p,1],[g*q,0]])})`,`${g}x(${msum([[p,0],[q,0]])})`].map(s=>`$${s}$`),st:[`Le facteur commun est $${g}$ : $${e}=${g}\\times${mono(p,1)}+${g}\\times${pa(String(q))}$.`]}},
      ir1(){const a=ri(r,1,5),b=ri(r,1,9),sg=r()<.5?1:-1,S=sg<0?'-':'+';return{q:`$(${mono(a,1)}${S}${b})^2$ est égal à :`,ch:[msum([[a*a,2],[2*a*b*sg,1],[b*b,0]]),msum([[a*a,2],[b*b,0]]),msum([[a*a,2],[a*b*sg,1],[b*b,0]])].map(s=>`$${s}$`),st:[`$(A${S}B)^2=A^2${S}2AB+B^2$ : n'oublie pas le double produit.`]}},
      ir2(){const a=ri(r,1,6),b=ri(r,1,9),ax=mono(a,1);return{q:`$${mono(a*a,2)}-${b*b}$ se factorise en :`,ch:[`(${ax}-${b})(${ax}+${b})`,`(${ax}-${b})^2`,`(${ax}+${b})^2`].map(s=>`$${s}$`),st:[`$A^2-B^2=(A-B)(A+B)$ avec $A=${ax}$ et $B=${b}$.`]}},
      mm(){const B=pick(r,[50,100,1000]),k=ri(r,1,3),x=B+k;return{q:`$${x}^2$ est égal à :`,ch:[x*x,B*B+k*k,B*B+B*k+k*k].map(v=>`$${big(v)}$`),st:[`$(${B}+${k})^2=${B*B}+${2*B*k}+${k*k}$.`]}}};
    const keys=Object.keys(Q),list=[];let bag=[];while(list.length<8){if(!bag.length)bag=shuffle(r,[...keys]);list.push(Q[bag.pop()]())}
    return qcmRender(r,list)}
});

/* ---- Animation « développer pas à pas » ---- */
INIT[3]=root=>{
  const box=root.querySelector('#adv');if(!box)return;
  const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),P=a=>a[Math.floor(Math.random()*a.length)];
  /* un terme : {k:coefficient, p:puissance de x (0,1,2)} */
  const mono=(t,first)=>{const k=t.k,ak=Math.abs(k),s=k<0?'−':first?'':'+',num=t.p&&ak===1?'':String(ak),v=t.p===0?'':t.p===1?'<i>x</i>':'<i>x</i><sup>2</sup>';
    return (first?s:s?` ${s} `:'')+num+v};
  const fac=t=>t.k<0?`(${mono(t,true)})`:mono(t,true);
  const mul=(a,b)=>({k:a.k*b.k,p:a.p+b.p});
  const EX={
    simple:()=>{let k;do{k=R(-7,7)}while(Math.abs(k)<2);return{F:[{k,p:0}],G:[{k:P([1,2,3,-2]),p:1},{k:P([-6,-5,-3,-2,2,3,4,5]),p:0}]}},
    moins:()=>({F:[{k:-1,p:0}],G:[{k:P([1,2,3,4]),p:1},{k:P([-7,-6,-5,-3,2,4,6]),p:0}],neg:true}),
    double:()=>({F:[{k:P([1,2,3,-2]),p:1},{k:P([-5,-4,-3,-1,1,2,3,5]),p:0}],G:[{k:P([1,2,-1,4]),p:1},{k:P([-6,-4,-2,-1,1,3,5,7]),p:0}]})};
  const COL=['var(--c1)','var(--c2)'];
  box.innerHTML=`<div class="adv-top"><div class="adv-modes" role="group" aria-label="Type de développement">
      <button type="button" data-m="simple" aria-pressed="true">k(a + b)</button><button type="button" data-m="moins" aria-pressed="false">−(a + b)</button><button type="button" data-m="double" aria-pressed="false">(a + b)(c + d)</button></div>
      <div class="adv-ctl"><button type="button" data-a="new">Nouvel exemple</button></div></div>
    <div class="adv-stage"><svg class="adv-svg" aria-hidden="true"></svg><div class="adv-expr"></div></div>
    <div class="adv-prods"></div><div class="adv-res"></div><p class="adv-cap" aria-live="polite"></p>
    <div class="adv-ctl"><button type="button" data-a="prev">◀ Retour</button><button type="button" data-a="play">▶ Lecture</button><button type="button" data-a="next">Étape suivante ▶</button><span class="adv-n"></span><button type="button" data-a="reset">↺ Recommencer</button></div>`;
  const $=s=>box.querySelector(s),svg=$('.adv-svg'),expr=$('.adv-expr'),prods=$('.adv-prods'),res=$('.adv-res'),cap=$('.adv-cap'),stage=$('.adv-stage');
  let mode='simple',E,steps=[],cur=0,timer=null;
  const build=()=>{E=EX[mode]();const{F,G}=E,pairs=[];F.forEach((f,i)=>G.forEach((g,j)=>pairs.push({i,j,f,g,r:mul(f,g)})));E.pairs=pairs;
    /* l'expression, chaque terme dans une pastille colorée */
    const t=(x,cls,col,first)=>`<span class="adv-t ${cls}" style="color:${col}">${mono(x,first)}</span>`;
    const left=E.neg?`<span class="adv-t f0" style="color:var(--c1)">−</span>`:F.length===1?t(F[0],'f0',COL[0],true):`(${t(F[0],'f0',COL[0],true)}${t(F[1],'f1',COL[1],false)})`;
    expr.innerHTML=`${left}(${t(G[0],'g0','var(--c3)',true)}${t(G[1],'g1','var(--c4)',false)})`;
    /* étapes */
    const terms=pairs.map(p=>p.r),sum=terms.map((x,i)=>`<span class="lk${x.p===1?' x1':''}">${mono(x,i===0)}</span>`).join('');
    const red={};terms.forEach(x=>red[x.p]=(red[x.p]||0)+x.k);const fin=[2,1,0].filter(p=>red[p]!==undefined&&red[p]!==0).map((p,i)=>mono({k:red[p],p},i===0)).join('')||'0';
    const nx=terms.filter(x=>x.p===1).length;
    steps=[{cap:E.neg?'Un signe − devant une parenthèse, c’est multiplier par −1 : chaque terme va changer de signe.':F.length===1?'Le facteur devant la parenthèse va multiplier chaque terme à l’intérieur.':'Chaque terme de la 1<sup>re</sup> parenthèse va multiplier chaque terme de la 2<sup>e</sup> : 2 × 2 = 4 produits.'}];
    pairs.forEach((p,n)=>steps.push({pair:n,cap:`${E.neg?'(−1)':fac(p.f)} × ${fac(p.g)} = <b>${mono(p.r,true)}</b>`+(p.f.k<0&&p.g.k<0?' : moins par moins, ça donne plus !':p.f.k*p.g.k<0?' : un seul facteur négatif, le produit est négatif.':'')}));
    steps.push({sum,cap:'On écrit la somme de tous les produits.'});
    if(nx>1)steps.push({sum,hl:true,cap:'On regroupe les termes de même nature (les termes en <i>x</i>), puis on réduit.'});
    steps.push({sum,fin,cap:`Résultat : l’expression est développée${nx>1?' et réduite':''}.`});
    cur=0;render()};
  const arcs=n=>{const sr=stage.getBoundingClientRect();let h='';
    for(let m=1;m<=n;m++){const p=E.pairs[m-1],a=expr.querySelector('.f'+p.i).getBoundingClientRect(),b=expr.querySelector('.g'+p.j).getBoundingClientRect(),below=E.F.length>1&&p.i===1;
      const x1=a.left+a.width/2-sr.left,x2=b.left+b.width/2-sr.left,y=below?a.bottom-sr.top+4:a.top-sr.top-4,y2=below?b.bottom-sr.top+4:b.top-sr.top-4,hh=(below?1:-1)*(26+Math.abs(x2-x1)*.18),
        d=`M${x1},${y} C${x1},${y+hh} ${x2},${y2+hh} ${x2},${y2}`,col=COL[p.i],last=m===n;
      h+=`<path d="${d}" style="stroke:${col}" ${last?'class="draw" data-new="1"':''}/><path d="M${x2-6},${y2+(below?9:-9)} L${x2},${y2} L${x2+6},${y2+(below?9:-9)}" style="stroke:${col};${last?'opacity:0;animation:advdraw 0s .6s forwards;':''}"/>`}
    svg.innerHTML=h;const np=svg.querySelector('[data-new]');if(np){const L=np.getTotalLength();np.style.strokeDasharray=L;np.style.strokeDashoffset=L}
    svg.querySelectorAll('path[style*="opacity:0"]').forEach(e=>setTimeout(()=>e.style.opacity=1,600))};
  const render=()=>{const st=steps[cur],np=Math.min(cur,E.pairs.length);
    expr.querySelectorAll('.adv-t').forEach(e=>e.classList.remove('on'));
    if(st.pair!=null){const p=E.pairs[st.pair];expr.querySelector('.f'+p.i).classList.add('on');expr.querySelector('.g'+p.j).classList.add('on')}
    arcs(np);
    prods.innerHTML=E.pairs.slice(0,np).map((p,n)=>`<span class="adv-p${n<np-1?' show':''}" style="border-color:${COL[p.i]}"><span style="color:${COL[p.i]}">${E.neg?'(−1)':fac(p.f)}</span> × <span style="color:${p.j?'var(--c4)':'var(--c3)'}">${fac(p.g)}</span> = <b>${mono(p.r,true)}</b></span>`).join('');
    const last=prods.lastElementChild;if(last)requestAnimationFrame(()=>requestAnimationFrame(()=>last.classList.add('show')));
    res.innerHTML=st.sum?`= ${st.sum}${st.fin?` <br>= <span style="color:var(--blue)">${st.fin}</span>`:''}`:'';
    if(st.hl)res.querySelectorAll('.x1').forEach(e=>e.classList.add('hl'));
    cap.innerHTML=st.cap;$('.adv-n').textContent=`Étape ${cur+1} / ${steps.length}`;
    box.querySelector('[data-a=prev]').disabled=cur===0;box.querySelector('[data-a=next]').disabled=cur===steps.length-1};
  const stop=()=>{clearInterval(timer);timer=null;box.querySelector('[data-a=play]').textContent='▶ Lecture'};
  box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.m){stop();mode=b.dataset.m;box.querySelectorAll('[data-m]').forEach(x=>x.setAttribute('aria-pressed',x===b));build();return}
    const a=b.dataset.a;if(a==='new'){stop();build()}else if(a==='reset'){stop();cur=0;render()}else if(a==='prev'){stop();cur=Math.max(0,cur-1);render()}else if(a==='next'){stop();cur=Math.min(steps.length-1,cur+1);render()}
    else if(a==='play'){if(timer){stop();return}if(cur===steps.length-1){cur=0;render()}b.textContent='❚❚ Pause';timer=setInterval(()=>{if(cur>=steps.length-1){stop();return}cur++;render()},1700)}});
  window.addEventListener('resize',()=>{if(box.isConnected)arcs(Math.min(cur,E.pairs.length))});
  build()};

/* ---- outils communs aux animations ---- */
const R3=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),P3=a=>a[Math.floor(Math.random()*a.length)];
const M3=(k,p,first)=>{const ak=Math.abs(k),s=k<0?'−':first?'':'+',num=p&&ak===1?'':String(ak),v=p===0?'':p===1?'<i>x</i>':'<i>x</i><sup>2</sup>';return (first?s:` ${s} `)+num+v};
const ctl3=()=>`<p class="adv-cap" aria-live="polite"></p><div class="adv-ctl"><button type="button" data-a="prev">◀ Retour</button><button type="button" data-a="play">▶ Lecture</button><button type="button" data-a="next">Étape suivante ▶</button><span class="adv-n"></span><button type="button" data-a="reset">↺ Recommencer</button></div>`;
/* moteur pas à pas : o.build() renvoie le nombre d'étapes, o.show(k) affiche l'étape k */
function stepper3(box,o){let cur=0,n=1,timer=null;const q=s=>box.querySelector(s);
  const stop=()=>{clearInterval(timer);timer=null;const b=q('[data-a=play]');if(b)b.textContent='▶ Lecture'};
  const go=()=>{o.show(cur);q('.adv-n').textContent=`Étape ${cur+1} / ${n}`;q('[data-a=prev]').disabled=cur===0;q('[data-a=next]').disabled=cur===n-1};
  const build=()=>{n=o.build();cur=0;go()};
  box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.m){stop();o.mode=b.dataset.m;box.querySelectorAll('[data-m]').forEach(x=>x.setAttribute('aria-pressed',x===b));build();return}
    const a=b.dataset.a;if(a==='new'){stop();build()}else if(a==='reset'){stop();cur=0;go()}else if(a==='prev'){stop();cur=Math.max(0,cur-1);go()}else if(a==='next'){stop();cur=Math.min(n-1,cur+1);go()}
    else if(a==='play'){if(timer){stop();return}if(cur===n-1){cur=0;go()}b.textContent='❚❚ Pause';timer=setInterval(()=>{if(cur>=n-1){stop();return}cur++;go()},1900)}});
  window.addEventListener('resize',()=>{if(box.isConnected&&o.resize)o.resize(cur)});
  build()}

/* ---- Animation : identités remarquables avec des aires ---- */
function air3(root){const box=root.querySelector('#air');if(!box)return;
  box.innerHTML=`<div class="adv-top"><div class="adv-modes" role="group" aria-label="Identité">
    <button type="button" data-m="p" aria-pressed="true">(a + b)²</button><button type="button" data-m="m" aria-pressed="false">(a − b)²</button><button type="button" data-m="d" aria-pressed="false">(a + b)(a − b)</button></div>
    <div class="adv-ctl"><button type="button" data-a="new">Nouvel exemple</button></div></div>
    <svg class="air-fig" viewBox="0 0 440 330" role="img" aria-label="Carré découpé pour illustrer l'identité"></svg><div class="air-f"></div>${ctl3()}`;
  const svg=box.querySelector('svg'),F=box.querySelector('.air-f'),cap=box.querySelector('.adv-cap');
  const C={a:'var(--c1)',b:'var(--c3)',ab:'var(--c2)',m:'var(--red)'};
  const rect=(id,x,y,w,h,col,extra='')=>`<rect class="pc" data-id="${id}" x="${x}" y="${y}" width="${w}" height="${h}" style="fill:${col};stroke:var(--bg);stroke-width:2;${extra}"/>`;
  const txt=(id,x,y,t,cls='pt',col)=>`<text class="${cls}" data-id="${id}" x="${x}" y="${y}" text-anchor="middle"${col?` style="fill:${col}"`:''}>${t}</text>`;
  const o={mode:'p',S:[]};
  const set=(on,mv={})=>{svg.querySelectorAll('[data-id]').forEach(e=>{const id=e.dataset.id;e.classList.toggle('on',on.includes(id));e.style.transform=mv[id]||''})};
  o.build=()=>{const md=o.mode,p=R3(1,5),qq=R3(1,7);let g='<defs><pattern id="airh" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" style="fill:color-mix(in srgb,var(--red) 18%,var(--bg))"/><line x1="0" y1="0" x2="0" y2="10" style="stroke:var(--red);stroke-width:4"/></pattern></defs>';
    const A=`${p===1?'':p}<i>x</i>`,ex=md==='p'?`(${A} + ${qq})<sup>2</sup>`:md==='m'?`(${A} − ${qq})<sup>2</sup>`:`(${A} + ${qq})(${A} − ${qq})`;
    const sq=M3(p*p,2,true),db=2*p*qq,b2=qq*qq;
    const appA={cap:`Avec des <i>x</i> : dans ${ex}, on repère <span style="color:var(--c1)">A = ${A}</span> et <span style="color:var(--c3)">B = ${qq}</span>.`,f:ex};
    if(md==='p'){/* a=180, b=90 */
      g+=rect('A2',40,40,180,180,C.a)+rect('AB1',220,40,90,180,C.ab)+rect('AB2',40,220,180,90,C.ab)+rect('B2',220,220,90,90,C.b)+`<rect x="40" y="40" width="270" height="270" style="fill:none;stroke:var(--ink);stroke-width:2.5"/>`
        +txt('tA2',130,138,'a²')+txt('tAB1',265,138,'ab')+txt('tAB2',130,273,'ab')+txt('tB2',265,273,'b²')
        +txt('la',130,30,'a','lb',C.a)+txt('lb',265,30,'b','lb',C.b)+txt('la2',24,138,'a','lb',C.a)+txt('lb2',24,273,'b','lb',C.b);
      const L=['la','lb','la2','lb2'],mv={AB2:'translate(225px,-135px) rotate(90deg)',tAB2:'translate(225px,-135px)'};
      o.S=[{on:L,cap:'Un carré de côté <b>a + b</b> a pour aire (a + b)².',f:'(<span class="ta">a</span> + <span class="tb">b</span>)²'},
        {on:[...L,'A2','tA2'],cap:'On le découpe. En haut à gauche : un carré de côté a, d’aire a².',f:'(a + b)² = <span class="ta">a²</span>'},
        {on:[...L,'A2','tA2','AB1','tAB1'],cap:'À droite : un rectangle a × b.',f:'(a + b)² = <span class="ta">a²</span> + <span class="tab">ab</span>'},
        {on:[...L,'A2','tA2','AB1','tAB1','AB2','tAB2'],cap:'En bas : un deuxième rectangle a × b.',f:'(a + b)² = <span class="ta">a²</span> + <span class="tab">ab</span> + <span class="tab">ab</span>'},
        {on:[...L,'A2','tA2','AB1','tAB1','AB2','tAB2','B2','tB2'],cap:'Dans le coin : un petit carré de côté b, d’aire b².',f:'(a + b)² = <span class="ta">a²</span> + <span class="tab">ab</span> + <span class="tab">ab</span> + <span class="tb">b²</span>'},
        {on:[...L,'A2','tA2','AB1','tAB1','AB2','tAB2','B2','tB2'],mv,cap:'Les deux rectangles sont identiques : on les met côte à côte, ça fait <b>2ab</b>.',f:'(a + b)² = <span class="ta">a²</span> + <span class="tab">2ab</span> + <span class="tb">b²</span>'},
        appA,{cap:`(${A})² = ${sq} ; 2 × ${A} × ${qq} = ${M3(db,1,true)} ; ${qq}² = ${b2}.`,f:`${ex} = <span class="ta">${sq}</span> + <span class="tab">${M3(db,1,true)}</span> + <span class="tb">${b2}</span>`}]}
    else if(md==='m'){/* a=240, b=80 */
      g+=rect('A2',40,40,240,240,C.a)+rect('S1',200,40,80,240,'url(#airh)')+rect('S2',40,200,240,80,'url(#airh)')+rect('B2',200,200,80,80,C.b)
        +`<rect class="pc" data-id="F" x="40" y="40" width="160" height="160" style="fill:none;stroke:var(--ink);stroke-width:5"/><rect x="40" y="40" width="240" height="240" style="fill:none;stroke:var(--ink);stroke-width:2.5"/>`
        +txt('tA2',120,128,'a²')+txt('tS1',240,128,'− ab','pt',C.m)+txt('tS2',120,248,'− ab','pt',C.m)+txt('tB2',240,248,'+ b²')+txt('tF',120,128,'(a − b)²','lb','var(--ink)')
        +txt('la',160,30,'a','lb',C.a)+txt('lb',240,302,'b','lb',C.b)+txt('lc',120,302,'a − b','lb','var(--ink)');
      const L=['la'];
      o.S=[{on:[...L,'A2','tA2'],cap:'On part d’un carré de côté <b>a</b>, d’aire a².',f:'<span class="ta">a²</span>'},
        {on:[...L,'lb','lc','A2','S1','tS1'],cap:'On veut un carré de côté a − b. On retire une bande de b sur a à droite : − ab.',f:'<span class="ta">a²</span> <span class="tm">− ab</span>'},
        {on:[...L,'lb','lc','A2','S1','S2','tS1','tS2'],cap:'On retire aussi une bande de b sur a en bas : − ab.',f:'<span class="ta">a²</span> <span class="tm">− ab − ab</span>'},
        {on:[...L,'lb','lc','A2','S1','S2','B2','tB2'],cap:'Mais le petit carré du coin a été retiré deux fois ! On le rajoute une fois : + b².',f:'<span class="ta">a²</span> <span class="tm">− 2ab</span> + <span class="tb">b²</span>'},
        {on:[...L,'lb','lc','A2','F','tF'],cap:'Il reste bien le carré de côté a − b.',f:'(a − b)² = <span class="ta">a²</span> <span class="tm">− 2ab</span> + <span class="tb">b²</span>'},
        appA,{cap:`(${A})² = ${sq} ; 2 × ${A} × ${qq} = ${M3(db,1,true)} ; ${qq}² = ${b2}.`,f:`${ex} = <span class="ta">${sq}</span> <span class="tm">− ${M3(db,1,true)}</span> + <span class="tb">${b2}</span>`}]}
    else{/* a=240, b=80 */
      g+=rect('T',40,40,240,160,C.a)+rect('BL',40,200,160,80,C.ab)+rect('B2',200,200,80,80,'url(#airh)')+`<rect class="pc" data-id="O" x="40" y="40" width="240" height="240" style="fill:none;stroke:var(--ink);stroke-width:2.5"/>`
        +txt('tB2',240,248,'− b²','pt',C.m)+txt('tA',150,128,'a²')+txt('la',160,30,'a','lb',C.a)+txt('lb',240,302,'b','lb',C.b)
        +txt('w',200,30,'a + b','lb','var(--ink)')+`<text class="lb" data-id="h" x="24" y="120" text-anchor="middle" transform="rotate(-90 24 120)" style="fill:var(--ink)">a − b</text>`;
      const mv={BL:'translate(200px,-120px) rotate(90deg)'};
      o.S=[{on:['la','O','T','BL','B2','tA'],cap:'On part d’un carré de côté <b>a</b>, d’aire a².',f:'<span class="ta">a²</span>'},
        {on:['la','lb','O','T','BL','B2','tB2'],cap:'On enlève le petit carré de côté b dans le coin : il reste a² − b².',f:'<span class="ta">a²</span> <span class="tm">− b²</span>'},
        {on:['T','BL'],cap:'Il reste une forme en L, d’aire a² − b².',f:'<span class="ta">a²</span> <span class="tm">− b²</span>'},
        {on:['T','BL','w','h'],mv,cap:'On découpe le bas du L et on le fait pivoter à droite : on obtient un rectangle de côtés a + b et a − b.',f:'(a + b)(a − b) = <span class="ta">a²</span> <span class="tm">− b²</span>'},
        appA,{cap:`(${A})² = ${sq} et ${qq}² = ${b2}. Pas de terme en <i>x</i> : les doubles produits se compensent.`,f:`${ex} = <span class="ta">${sq}</span> <span class="tm">− ${b2}</span>`}]}
    svg.innerHTML=g;return o.S.length};
  o.show=k=>{let last={on:[],mv:{}};for(let i=0;i<=k;i++)if(o.S[i].on)last=o.S[i];const st=o.S[k];set(last.on,st.on?st.mv||{}:last.mv||{});F.innerHTML=st.f;cap.innerHTML=st.cap};
  stepper3(box,o)}

/* ---- Animation : factoriser pas à pas ---- */
function afac3(root){const box=root.querySelector('#afac');if(!box)return;
  box.innerHTML=`<div class="adv-top"><div class="adv-modes" role="group" aria-label="Type de facteur commun">
    <button type="button" data-m="n" aria-pressed="true">un nombre</button><button type="button" data-m="x" aria-pressed="false">avec x</button><button type="button" data-m="p" aria-pressed="false">une parenthèse</button></div>
    <div class="adv-ctl"><button type="button" data-a="new">Nouvel exemple</button></div></div>
    <div class="afc-stage"><svg class="adv-svg" aria-hidden="true"></svg><div class="afc-l l0"></div><div class="afc-l afc-line l1"></div><div class="afc-l afc-line l2"></div><div class="afc-l afc-line l3"></div></div>${ctl3()}`;
  const q=s=>box.querySelector(s),svg=q('.adv-svg'),stage=q('.afc-stage'),cap=q('.adv-cap'),Ls=[0,1,2,3].map(i=>q('.l'+i));
  const g=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
  const o={mode:'n',S:[]};
  const K=t=>`<span class="afc-k">${t}</span>`;
  o.build=()=>{const md=o.mode;let L0,L1,L2,L3,c3,kk;
    if(md==='n'){let k,a,b;do{k=R3(2,9);a=R3(1,7);b=P3([-7,-5,-4,-3,-2,-1,1,2,3,5,7])}while(g(a,b)>1);kk=String(k);
      L0=`${M3(k*a,1,true)}${M3(k*b,0,false)}`;L1=`${K(k)} × <span class="afc-r1">${M3(a,1,true)}</span> ${k*b<0?'−':'+'} ${K(k)} × <span class="afc-r2">${Math.abs(b)}</span>`;
      L2=`${K(k)}(<span class="afc-r1">${M3(a,1,true)}</span><span class="afc-r2">${M3(b,0,false)}</span>)`;c3=`On vérifie en développant : ${k} × ${M3(a,1,true)} = ${M3(k*a,1,true)} et ${k} × ${b<0?'('+b+')':b} = ${k*b}. ✓`;
      o.c1=`Dans ${M3(k*a,1,true)} et ${Math.abs(k*b)}, le nombre <b>${k}</b> est dans les deux termes (c’est leur plus grand diviseur commun).`}
    else if(md==='x'){let k,a,b;do{k=P3([1,1,2,3,5]);a=R3(1,6);b=P3([-7,-5,-4,-3,-2,-1,1,2,3,5,7])}while(g(a,b)>1);const kx=`${k===1?'':k}<i>x</i>`;kk=kx;
      L0=`${M3(k*a,2,true)}${M3(k*b,1,false)}`;L1=`${K(kx)} × <span class="afc-r1">${M3(a,1,true)}</span> ${k*b<0?'−':'+'} ${K(kx)} × <span class="afc-r2">${Math.abs(b)}</span>`;
      L2=`${K(kx)}(<span class="afc-r1">${M3(a,1,true)}</span><span class="afc-r2">${M3(b,0,false)}</span>)`;c3=`On vérifie : ${kx} × ${M3(a,1,true)} = ${M3(k*a,2,true)} et ${kx} × ${b<0?'('+b+')':b} = ${M3(k*b,1,true)}. ✓`;
      o.c1=`<i>x</i><sup>2</sup> = <i>x</i> × <i>x</i> : les deux termes contiennent <b>${kx}</b>.`}
    else{const u=P3([1,2,3,-1,-2,-3,4]),a=R3(1,4),b=R3(-6,6)||1,c=R3(1,3),d=R3(-6,6)||2,P=`(<i>x</i>${M3(u,0,false)})`;kk=P;
      L0=`${P}(${M3(a,1,true)}${M3(b,0,false)}) + ${P}(${M3(c,1,true)}${M3(d,0,false)})`;L1=`${K(P)} × <span class="afc-r1">(${M3(a,1,true)}${M3(b,0,false)})</span> + ${K(P)} × <span class="afc-r2">(${M3(c,1,true)}${M3(d,0,false)})</span>`;
      L2=`${K(P)}[<span class="afc-r1">(${M3(a,1,true)}${M3(b,0,false)})</span> + <span class="afc-r2">(${M3(c,1,true)}${M3(d,0,false)})</span>]`;
      L3=`= ${K(P)}(${M3(a+c,1,true)}${b+d?M3(b+d,0,false):''})`;c3='On réduit ce qui est dans les crochets.';o.c1=`La parenthèse <b>${P}</b> apparaît dans les deux termes : c’est le facteur commun.`}
    Ls[0].innerHTML=L0;Ls[1].innerHTML='= '+L1;Ls[2].innerHTML='= '+L2;Ls[3].innerHTML=md==='p'?L3:'';
    o.S=[{n:0,cap:'Une somme de deux termes. On veut l’écrire comme un <b>produit</b>.'},{n:1,hl:true,cap:o.c1},{n:1,hl:true,cap:'On écrit chaque terme comme un produit qui fait apparaître ce facteur commun (en orange).'},
      {n:2,arc:true,cap:`On « sort » le facteur commun ${kk} devant une parenthèse, et on garde ce qui reste de chaque terme.`},...(md==='p'?[{n:3,arc:true,cap:c3}]:[]),{n:md==='p'?3:2,arc:true,fin:true,cap:md==='p'?'C’est factorisé : la dernière opération est une multiplication.':c3}];
    return o.S.length};
  const arcs=on=>{if(!on){svg.innerHTML='';return}const sr=stage.getBoundingClientRect(),src=[...Ls[1].querySelectorAll('.afc-k')],dst=Ls[2].querySelector('.afc-k');if(!dst||src.length<2){svg.innerHTML='';return}
    const d=dst.getBoundingClientRect(),x2=d.left+d.width/2-sr.left,y2=d.top-sr.top+2;let h='';
    src.forEach(s=>{const r=s.getBoundingClientRect(),x1=r.left+r.width/2-sr.left,y1=r.bottom-sr.top-2;h+=`<path d="M${x1},${y1} C${x1},${y1+26} ${x2},${y2-26} ${x2},${y2}" style="stroke:var(--c2)"/>`});
    h+=`<path d="M${x2-6},${y2-9} L${x2},${y2} L${x2+6},${y2-9}" style="stroke:var(--c2)"/>`;svg.innerHTML=h};
  o.show=k=>{const st=o.S[k];Ls.forEach((l,i)=>{if(i)l.classList.toggle('on',i<=st.n&&l.innerHTML!=='')});
    box.querySelectorAll('.afc-k').forEach(e=>e.classList.toggle('hl',!!st.hl||!!st.fin));cap.innerHTML=st.cap;requestAnimationFrame(()=>arcs(st.arc))};
  o.resize=k=>arcs(o.S[k]&&o.S[k].arc);
  stepper3(box,o)}

{const _i3=INIT[3];INIT[3]=root=>{_i3(root);air3(root);afac3(root)}}
