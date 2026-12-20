/* Chapitre 6 : Inéquations */
const OPS={'<':'<','<=':R`\leq`,'>':'>','>=':R`\geq`};
const OPT=o=>({'<':R`\lt`,'<=':R`\leq`,'>':R`\gt`,'>=':R`\geq`})[o];
const FLIP={'<':'>','<=':'>=','>':'<','>=':'<='};
const lf=(a,b)=>({p:[b,a]});
function ineqSol(op,v){const I=op[0]==='<'?{a:-INF,b:v,ca:false,cb:op.length>1}:{a:v,b:INF,ca:op.length>1,cb:false};return[I]}
Object.assign(BUILD,{
  in1(r){return [...Array(6)].map((_,i)=>{let a,b,c,d,st=[],e;const op=pick(r,['<','<=','>','>=']),par=i>=3;
      if(!par){do{a=nz(r,-9,9);c=nz(r,-9,9)}while(a===c);b=nz(r,-12,12);d=nz(r,-12,12);e=`${msum([[a,1],[b,0]])}${OPT(op)}${msum([[c,1],[d,0]])}`}
      else{let k,A,m,f;do{k=nz(r,-5,5);A=randLin(r,4,6);m=nz(r,-6,6);f=nz(r,-9,9);a=k*A.a;b=k*A.b;c=m;d=f}while(a===c);
        e=`${k===-1?'-':k===1?'':k}(${lt(A)})${OPT(op)}${msum([[c,1],[d,0]])}`;st.push(`On développe : $${msum([[a,1],[b,0]])}${OPT(op)}${msum([[c,1],[d,0]])}$.`)}
      const A=a-c,B=d-b,v=Fr(B,A),op2=A<0?FLIP[op]:op;
      st.push(`On regroupe : $${mono(A,1)}${OPT(op)}${B}$.`);
      st.push(A<0?`On divise par $${A}$, un nombre <b>négatif</b> : le sens de l'inégalité change. $x${OPT(op2)}${rawF(B,A)}${simpStep(B,A)}$.`:`On divise par $${A}$, positif : le sens ne change pas. $x${OPT(op2)}${rawF(B,A)}${simpStep(B,A)}$.`);
      const L=ineqSol(op2,v);st.push(setAxis(L.map(I=>({...I})),[v]));
      return `<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">$${e}$</span></div>${corr(st,`$S=${setTex(L)}$`)}</li>`}).join('')},
  inpb(r){const eur=c=>(c%100?(c/100).toFixed(2):String(c/100)).replace('.','{,}');const T=[
      ()=>{const F=ri(r,15,40)*100,q=ri(r,40,90)*10,p=0;return[`Une salle de sport propose un abonnement à $${eur(F)}$ € par mois avec entrées libres, ou $${eur(q)}$ € l'entrée sans abonnement. À partir de combien d'entrées par mois l'abonnement est-il plus avantageux ?`,F,p,q,`$${eur(q)}x\\gt ${eur(F)}$`]},
      ()=>{const F1=ri(r,5,20)*100,p1=ri(r,10,25)*10,F2=F1+ri(r,3,10)*100,p2=p1-ri(r,3,8)*10;return[`Pour un même trajet en train, le tarif A coûte $${eur(F1)}$ € d'abonnement puis $${eur(p1)}$ € par trajet ; le tarif B coûte $${eur(F2)}$ € d'abonnement puis $${eur(p2)}$ € par trajet. À partir de combien de trajets le tarif B est-il plus avantageux ?`,F2-F1,p2,p1,`$${eur(F1)}+${eur(p1)}x\\gt ${eur(F2)}+${eur(p2)}x$`]},
      ()=>{const F=ri(r,20,60)*100,p=ri(r,10,30),q=p+ri(r,10,40);return[`Une agence loue une voiture $${eur(F)}$ € la journée plus $${eur(p)}$ € par km. Une autre ne demande aucun forfait mais $${eur(q)}$ € par km. À partir de combien de km (entiers) la première agence est-elle la moins chère ?`,F,p,q,`$${eur(q)}x\\gt ${eur(F)}+${eur(p)}x$`]}];
    return shuffle(r,[0,1,2,0,1,2]).slice(0,4).map((t,i)=>{const[s,F,p,q,ineq]=T[t](),lim=Fr(F,q-p),n=Math.floor(F/(q-p))+1;
      return `<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">${s}</span></div>${corr([`Soit $x$ le nombre cherché. L'option moins chère doit coûter moins que l'autre : ${ineq}.`,`On regroupe : $${eur(q-p)}x\\gt ${eur(F)}$, donc $x\\gt ${rawF(eur(F),eur(q-p))}\\approx${trunc(fNum(lim),2)}$.`,`$x$ est un nombre entier, le plus petit qui convient est $${n}$.`],`À partir de $${n}$.`)}</li>`}).join('')},
  sgtab(r){return [...Array(4)].map((_,i)=>{let A,B;do{A=randLin(r,6,9);B=randLin(r,6,9)}while(fEq(Fr(-A.b,A.a),Fr(-B.b,B.a)));const k=i===3?pick(r,[-2,-3,2,3]):1,lab=`${k===1?'':k}(${lt(A)})(${lt(B)})`;
      const fs=[lf(A.a,A.b),lf(B.a,B.b)];
      return `<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">Dresser le tableau de signes de $${lab}$.</span></div>${corr([`$${lt(A)}=0$ pour $x=${ft(Fr(-A.b,A.a))}$ et $${lt(B)}=0$ pour $x=${ft(Fr(-B.b,B.a))}$.`,`Astuce : $ax+b$ a le signe de $a$ à droite de sa racine, et le signe contraire à gauche.`,signTable(fs,k,`$${lab}$`)],'On applique la règle des signes sur chaque colonne.')}</li>`}).join('')},
  inprod(r){return [...Array(5)].map((_,i)=>{const op=pick(r,['<','<=','>','>=']),t=i%3;let fs,e,pre=[];
      if(t===0){let A,B;do{A=randLin(r,6,9);B=randLin(r,6,9)}while(fEq(Fr(-A.b,A.a),Fr(-B.b,B.a)));fs=[lf(A.a,A.b),lf(B.a,B.b)];e=`(${lt(A)})(${lt(B)})${OPT(op)}0`}
      else if(t===1){const a=ri(r,1,5),c=ri(r,1,9);fs=[lf(a,-c),lf(a,c)];e=`${mono(a*a,2)}-${c*c}${OPT(op)}0`;pre=[`On factorise : $(${mono(a,1)}-${c})(${mono(a,1)}+${c})${OPT(op)}0$.`]}
      else{const k=nz(r,-7,7),m=nz(r,-9,9);fs=[lf(1,0),lf(k,m)];e=`${msum([[k,2],[m,1]])}${OPT(op)}0`;pre=[`On factorise par $x$ : $x(${msum([[k,1],[m,0]])})${OPT(op)}0$.`]}
      const L=signSolve(fs,1,op),{roots}=signData(fs);
      return `<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">$${e}$</span></div>${corr([...pre,signTable(fs,1,'produit'),`On cherche où le produit est ${op[0]==='<'?'négatif':'positif'}${op.length>1?' ou nul':' (strictement)'}.`,setAxis(L,roots)],`$S=${setTex(L)}$`)}</li>`}).join('')},
  inquot(r){return [...Array(5)].map((_,i)=>{const op=pick(r,['<','<=','>','>=']);let N,D,e,pre=[];
      do{N=randLin(r,6,9);D=randLin(r,6,9)}while(fEq(Fr(-N.b,N.a),Fr(-D.b,D.a)));
      if(i>=3){const k=nz(r,-4,4);let P;do{P=randLin(r,6,9)}while(P.a===k*D.a||fEq(Fr(-(P.b-k*D.b),P.a-k*D.a),Fr(-D.b,D.a)));e=`\\dfrac{${lt(P)}}{${lt(D)}}${OPT(op)}${k}`;
        N=lin(P.a-k*D.a,P.b-k*D.b);pre=[`On ramène tout à gauche : $\\dfrac{${lt(P)}}{${lt(D)}}-${pa(String(k))}${OPT(op)}0$, soit $\\dfrac{${lt(P)}-${pa(String(k))}(${lt(D)})}{${lt(D)}}${OPT(op)}0$, donc $\\dfrac{${lt(N)}}{${lt(D)}}${OPT(op)}0$.`,`Attention : on ne multiplie pas par $${lt(D)}$, dont on ne connaît pas le signe.`]}
      else e=`\\dfrac{${lt(N)}}{${lt(D)}}${OPT(op)}0`;
      const fs=[lf(N.a,N.b),{...lf(D.a,D.b),den:true}],L=signSolve(fs,1,op),{roots}=signData(fs);
      return `<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">$${e}$</span></div>${corr([...pre,`Valeur interdite : $x=${ft(Fr(-D.b,D.a))}$ (double barre dans le tableau).`,signTable(fs,1,'quotient'),setAxis(L,roots)],`$S=${setTex(L)}$`)}</li>`}).join('')},
  qcm6(r){const Q={
      flip(){const a=ri(r,2,9),b=ri(r,1,20);return{q:`$-${a}x\\lt ${b}$ équivaut à :`,ch:[`x\\gt ${ft(Fr(-b,a))}`,`x\\lt ${ft(Fr(-b,a))}`,`x\\gt ${ft(Fr(b,a))}`],st:[`On divise par $-${a}$, négatif : le sens change.`]}},
      sol(){const a=ri(r,2,6),v=ri(r,-5,5),b=nz(r,-9,9);return{q:`L'ensemble des solutions de $${a}x${b<0?b:'+'+b}\\geq ${a*v+b}$ est :`,ch:[`[${v}\\,;+\\infty[`,`]${v}\\,;+\\infty[`,`]-\\infty\\,;${v}]`],st:[`$${a}x\\geq ${a*v}$ donc $x\\geq ${v}$, borne incluse.`]}},
      sgn(){const a=nz(r,-6,6),b=nz(r,-9,9);return{q:`À droite de sa racine, $${msum([[a,1],[b,0]])}$ est :`,ch:[a>0?'\\text{positif}':'\\text{négatif}',a>0?'\\text{négatif}':'\\text{positif}',`\\text{nul}`],st:[`$ax+b$ a le signe de $a$ à droite de sa racine ; ici $a=${a}$.`]}},
      prod(){const p=ri(r,-5,0),q=ri(r,1,6);return{q:`$(x${p<0?'+'+(-p):'-'+p})(x-${q})\\lt 0$ pour :`,ch:[`x\\in]${p}\\,;${q}[`,`x\\in]-\\infty\\,;${p}[\\cup]${q}\\,;+\\infty[`,`x\\in[${p}\\,;${q}]`],st:[`Le produit de deux facteurs affines (coefficients de $x$ positifs) est négatif entre les deux racines.`]}},
      quot(){const a=ri(r,1,8);return{q:`Dans le tableau de signes de $\\dfrac{x+1}{x-${a}}$, la valeur $${a}$ est marquée par :`,ch:[`\\text{une double barre}`,`\\text{un zéro}`,`\\text{rien}`],st:[`$${a}$ annule le dénominateur : c'est la valeur interdite.`]}}};
    const keys=Object.keys(Q),list=[];let bag=[];while(list.length<8){if(!bag.length)bag=shuffle(r,[...keys]);const x=Q[bag.pop()]();x.ch=x.ch.map(s=>`$${s}$`);if(new Set(x.ch).size===x.ch.length)list.push(x)}
    return qcmRender(r,list)}
});
INIT[6]=root=>{
  const T=(id,fs,k,lab)=>{const d=root.querySelector('#'+id);if(d)d.innerHTML=signTable(fs,k,lab)};
  T('st6a',[lf(2,-6),lf(-1,4)],1,'$(2x-6)(4-x)$');
  T('st6b',[lf(5,-10),{...lf(1,3),den:true}],1,R`$\dfrac{5x-10}{x+3}$`);
  const ax=root.querySelector('#ax6a');if(ax)ax.innerHTML=setAxis(ineqSol('<=',Fr(-5,3)),[Fr(-5,3)]);
};
