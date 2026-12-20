/* Chapitre 4 : Fractions, puissances, racines carrées */
Object.assign(BUILD,{
  fcalc(r){const T=[];for(let i=0;i<6;i++){const t=i%6,q=()=>{let d=ri(r,2,12),n;do{n=nz(r,-11,11)}while(gcd(n,d)!==1);return{n,d}};let a=q(),b=q(),st=[],res,e;
      if(t===0||t===1){const op=t?'-':'+';e=`${rawF(a.n,a.d)}${op}${rawF(b.n,b.d)}`;const o=addSub(a,b,op);st=[`Dénominateur commun : $${o.L}$, le plus petit multiple commun de $${a.d}$ et $${b.d}$.`,o.s];res=o.res}
      else if(t===2){e=`${rawF(a.n,a.d)}\\times${rawF(b.n,b.d)}`;const N=a.n*b.n,D=a.d*b.d;st=[`On multiplie les numérateurs entre eux et les dénominateurs entre eux.`,`$=${rawF(`${pa(String(a.n))}\\times${pa(String(b.n))}`,`${a.d}\\times${b.d}`)}=${rawF(N,D)}${simpStep(N,D)}$`];res=Fr(N,D)}
      else if(t===3){e=`${rawF(a.n,a.d)}:${rawF(b.n,b.d)}`;const N=a.n*b.d,D=a.d*b.n;st=[`Diviser par une fraction, c'est multiplier par son inverse : $${rawF(a.n,a.d)}\\times${rawF(b.d,b.n)}$.`,`$=${rawF(N,D)}${simpStep(N,D)}$`];res=Fr(N,D)}
      else if(t===4){const k=nz(r,-6,6);e=`${k}-${rawF(a.n,a.d)}`;const o=addSub({n:k,d:1},a,'-');st=[`$${k}=${rawF(k*a.d,a.d)}$.`,`$=${rawF(k*a.d,a.d)}-${rawF(a.n,a.d)}=${rawF(k*a.d-a.n,a.d)}${simpStep(k*a.d-a.n,a.d)}$`];res=o.res}
      else{const c=q();e=`${rawF(a.n,a.d)}-${rawF(b.n,b.d)}\\times${rawF(c.n,c.d)}`;const p=Fr(b.n*c.n,b.d*c.d),o=addSub(a,p,'-');st=[`La multiplication est prioritaire : $${rawF(b.n,b.d)}\\times${rawF(c.n,c.d)}=${rawF(b.n*c.n,b.d*c.d)}${simpStep(b.n*c.n,b.d*c.d)}$.`,o.s];res=o.res}
      T.push(`<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">$${e}$</span></div>${corr(st,`$${e}=${ft(res)}$`)}</li>`)}
    return T.join('')},
  fden(r){return [...Array(4)].map((_,i)=>{const t=i%3;let e,st,N,D;
      if(t===0){const k=nz(r,-6,6),A=lin(ri(r,1,7),0),B=randLin(r);e=`${k}+\\dfrac{${lt(A)}}{${lt(B)}}`;N=PL.add(PL.sc(B.p,k),A.p);D=lt(B);
        st=[`$${k}=\\dfrac{${k}(${lt(B)})}{${lt(B)}}$`,`$=\\dfrac{${k}(${lt(B)})+${lt(A)}}{${lt(B)}}$`]}
      else if(t===1){const A=randLin(r),B=randLin(r),e2=nz(r,-7,7),C=randLin(r),S=r()<.5?1:-1,op=S>0?'+':'-';e=`\\dfrac{${lt(A)}}{${lt(B)}}${op}\\dfrac{${e2}}{${lt(C)}}`;N=PL.add(PL.mul(A.p,C.p),PL.sc(B.p,S*e2));D=`(${lt(B)})(${lt(C)})`;
        st=[`Dénominateur commun : $${D}$.`,`$=\\dfrac{(${lt(A)})(${lt(C)})}{${D}}${op}\\dfrac{${e2}(${lt(B)})}{${D}}$`]}
      else{const a=nz(r,-7,7),b=nz(r,-7,7),C=randLin(r),S=r()<.5?1:-1,op=S>0?'+':'-';e=`\\dfrac{${a}}{x}${op}\\dfrac{${b}}{${lt(C)}}`;N=PL.add(PL.sc(C.p,a),[0,S*b]);D=`x(${lt(C)})`;
        st=[`Dénominateur commun : $${D}$.`,`$=\\dfrac{${a}(${lt(C)})}{${D}}${op}\\dfrac{${b}x}{${D}}$`]}
      st.push(`On développe et on réduit le numérateur.`);
      return `<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">$${e}$</span></div>${corr(st,`$${e}=\\dfrac{${pt(N)}}{${D}}$`)}</li>`}).join('')},
  pw(r){return [...Array(6)].map((_,i)=>{const a=ri(r,2,9),n=nz(r,-6,9),p=nz(r,-6,9),t=i%6,E=x=>x<0?`(${x})`:`${x}`;let e,st,res;
      if(t===0){e=`${a}^{${n}}\\times${a}^{${p}}`;st=[`On ajoute les exposants : $${a}^{${n}+${E(p)}}$.`];res=n+p}
      else if(t===1){e=`\\dfrac{${a}^{${n}}}{${a}^{${p}}}`;st=[`On soustrait les exposants : $${a}^{${n}-${E(p)}}$.`];res=n-p}
      else if(t===2){e=`(${a}^{${n}})^{${p}}`;st=[`On multiplie les exposants : $${a}^{${n}\\times${E(p)}}$.`];res=n*p}
      else if(t===3){const m=ri(r,2,8);e=`\\dfrac{1}{${a}^{${m}}}`;st=[`$\\dfrac{1}{a^n}=a^{-n}$.`];res=-m}
      else if(t===4){const b=ri(r,2,6),m=ri(r,2,7);e=`${a}^{${m}}\\times${b}^{${m}}`;return `<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">$${e}$</span></div>${corr([`Même exposant : $a^n\\times b^n=(a\\times b)^n$.`],`$${e}=${a*b}^{${m}}$`)}</li>`}
      else{const q=nz(r,-4,6),s=nz(r,-4,6);e=`\\dfrac{(${a}^{${n}})^{2}\\times${a}^{${q}}}{${a}^{${s}}}`;st=[`$(${a}^{${n}})^2=${a}^{${2*n}}$.`,`Numérateur : $${a}^{${2*n}+${E(q)}}=${a}^{${2*n+q}}$.`,`Puis $${a}^{${2*n+q}-${E(s)}}$.`];res=2*n+q-s}
      return `<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">$${e}$</span></div>${corr(st,`$${e}=${a}^{${res}}$`)}</li>`}).join('')},
  pwval(r){const out=[];for(let i=0;i<8;i++){const a=ri(r,2,5),n=ri(r,2,4),t=i%6;let e,v,w1,w2,st;
      if(t===0){e=`(-${a})^{${n}}`;v=(-a)**n;w1=-v;w2=-a*n;st=[`La parenthèse contient $-${a}$ : on multiplie $${n}$ fois $-${a}$. Exposant ${n%2?'impair : résultat négatif':'pair : résultat positif'}.`]}
      else if(t===1){e=`-${a}^{${n}}`;v=-(a**n);w1=a**n;w2=-a*n;st=[`Pas de parenthèse : la puissance porte seulement sur $${a}$, puis on ajoute le signe $-$. $-${a}^{${n}}=-(${a}^{${n}})$.`]}
      else if(t===2){e=`${a}^{0}`;v=1;w1=0;w2=a;st=[`Tout nombre non nul à la puissance $0$ vaut $1$.`]}
      else if(t===3){const m=ri(r,3,9);e=`(-1)^{${m}}`;v=m%2?-1:1;w1=-v;w2=-m;st=[`$(-1)$ à une puissance ${m%2?'impaire':'paire'} vaut $${v}$.`]}
      else if(t===4){e=`${a}^{-1}`;v=Fr(1,a);w1=Fr(-a,1);w2=Fr(-1,a);st=[`$a^{-1}=\\dfrac{1}{a}$ : c'est l'inverse, pas l'opposé.`]}
      else{e=`10^{-${n}}`;v=`0{,}${'0'.repeat(n-1)}1`;w1=`-${10**n}`;w2=`0{,}${'0'.repeat(n)}1`;st=[`$10^{-${n}}=\\dfrac{1}{10^{${n}}}$ : le chiffre $1$ est à la ${n}${n>1?'e':'re'} place après la virgule.`]}
      const T=x=>typeof x==='object'?ft(x):`${x}`,ch=[T(v),T(w1),T(w2)];if(new Set(ch).size<3)ch[2]=T(typeof v==='number'?v+1:'2');
      out.push({q:`$${e}$ vaut :`,ch:ch.map(s=>`$${s}$`),st})}
    return qcmRender(r,out)},

  rsimp(r){return [...Array(6)].map((_,i)=>{const t=i%5,c=pick(r,SQF),m=ri(r,1,5),n=ri(r,2,6);let e,st,v;
      if(t===0){e=`\\sqrt{${c*m*m}}\\times\\sqrt{${c*n*n}}`;st=[`$\\sqrt{a}\\times\\sqrt{b}=\\sqrt{a\\times b}$ : $\\sqrt{${c*m*m*c*n*n}}$.`,`$${c*m*m*c*n*n}=${c*m*n}^2$.`];v=`${c*m*n}`}
      else if(t===1){e=`\\dfrac{\\sqrt{${c*m*m}}}{\\sqrt{${c*n*n}}}`;st=[`$\\dfrac{\\sqrt a}{\\sqrt b}=\\sqrt{\\dfrac ab}$ : $\\sqrt{\\dfrac{${c*m*m}}{${c*n*n}}}=\\sqrt{\\dfrac{${m*m}}{${n*n}}}$.`];v=ft(Fr(m,n))}
      else if(t===2){const k=ri(r,2,7);e=`(${k}\\sqrt{${c}})^2`;st=[`$(${k}\\sqrt{${c}})^2=${k}^2\\times(\\sqrt{${c}})^2=${k*k}\\times${c}$.`];v=`${k*k*c}`}
      else if(t===3){const a=ri(r,2,15);e=`\\sqrt{(-${a})^2}`;st=[`$(-${a})^2=${a*a}$ et $\\sqrt{${a*a}}=${a}$. Une racine carrée n'est jamais négative : $\\sqrt{x^2}=|x|$.`];v=`${a}`}
      else{const s=ri(r,2,9);e=`\\sqrt{${c}}\\times\\sqrt{${s*s}}\\times\\sqrt{${c}}`;st=[`$\\sqrt{${c}}\\times\\sqrt{${c}}=${c}$ et $\\sqrt{${s*s}}=${s}$.`];v=`${c*s}`}
      return `<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">$${e}$</span></div>${corr(st,`$${e}=${v}$`)}</li>`}).join('')},
  rext(r){const seen=new Set();return [...Array(6)].map((_,i)=>{let c,s,k,n;do{c=pick(r,SQF);s=ri(r,2,10);k=r()<.35?nz(r,-5,5):1;n=s*s*c}while(seen.has(n)||n>1500);seen.add(n);
      const e=k===1?`\\sqrt{${n}}`:`${k}\\sqrt{${n}}`;
      return `<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">$${e}$</span></div>${corr([`Le plus grand carré parfait qui divise $${n}$ est $${s*s}=${s}^2$ : $${n}=${s*s}\\times${c}$.`,`$\\sqrt{${n}}=\\sqrt{${s*s}}\\times\\sqrt{${c}}=${s}\\sqrt{${c}}$.`+(k!==1?` Puis on multiplie par $${k}$.`:''),`$${c}$ ne contient plus de carré parfait : on s'arrête.`],`$${e}=${rt(k*s,c)}$`)}</li>`}).join('')},
  rred(r){return [...Array(5)].map((_,i)=>{const t=i%4;let e,st,v;
      if(t===0){const c=pick(r,[2,3,5,6,7]),a1=ri(r,2,5),a2=ri(r,2,6),p=nz(r,-4,5),q=nz(r,-4,5),s=nz(r,-6,6);
        e=`${p===1?'':p===-1?'-':p}\\sqrt{${a1*a1*c}}${q<0?'-':'+'}${Math.abs(q)===1?'':Math.abs(q)}\\sqrt{${a2*a2*c}}${s<0?'-':'+'}${Math.abs(s)===1?'':Math.abs(s)}\\sqrt{${c}}`;
        const tot=p*a1+q*a2+s;st=[`$\\sqrt{${a1*a1*c}}=${a1}\\sqrt{${c}}$ et $\\sqrt{${a2*a2*c}}=${a2}\\sqrt{${c}}$ : ce sont des « $\\sqrt{${c}}$ déguisées ».`,`On additionne les coefficients : $${p}\\times${a1}+${pa(String(q))}\\times${a2}+${pa(String(s))}=${tot}$.`];v=tot?rt(tot,c):'0'}
      else if(t===1){const a=pick(r,[2,3,5,6,7,10,11]);let b;do{b=pick(r,[2,3,5,6,7,10,11])}while(b===a);e=`(\\sqrt{${a}}+\\sqrt{${b}})(\\sqrt{${a}}-\\sqrt{${b}})`;st=[`$(A+B)(A-B)=A^2-B^2$ : $(\\sqrt{${a}})^2-(\\sqrt{${b}})^2=${a}-${b}$.`];v=`${a-b}`}
      else if(t===2){const a=pick(r,[2,3,5,6,7]),k=nz(r,-5,5),S=k<0?'-':'+';e=`(\\sqrt{${a}}${S}${Math.abs(k)})^2`;st=[`$(A${S}B)^2=A^2${S}2AB+B^2$ : $${a}${S}2\\times${Math.abs(k)}\\sqrt{${a}}+${k*k}$.`];v=`${a+k*k}${S}${rt(2*Math.abs(k),a)}`}
      else{const a=pick(r,[2,3,5,7]),k=ri(r,1,6),m=ri(r,1,6);e=`(${k}+\\sqrt{${a}})(${m}-\\sqrt{${a}})`;const c0=k*m-a,c1=m-k;
        st=[`Double distributivité : $${k}\\times${m}-${k}\\sqrt{${a}}+${m}\\sqrt{${a}}-(\\sqrt{${a}})^2$.`,`$=${k*m}-${k}\\sqrt{${a}}+${m}\\sqrt{${a}}-${a}$.`];v=c1?`${c0}${c1>0?'+':''}${rt(c1,a)}`:`${c0}`}
      return `<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">$${e}$</span></div>${corr(st,`$${e}=${v}$`)}</li>`}).join('')},
  qcm4(r){const Q={
      add(){let a,b;do{a=Fr(nz(r,1,9),ri(r,2,9));b=Fr(nz(r,1,9),ri(r,2,9))}while(a.d===1||b.d===1||a.d===b.d);const s=fA(a,b);return{q:`$${ft(a)}+${ft(b)}=$`,ch:[ft(s),ft(Fr(a.n+b.n,a.d+b.d)),ft(Fr(a.n*b.n+1,a.d*b.d))],st:[addSub(a,b,'+').s]}},
      div(){const a=Fr(ri(r,1,9),ri(r,2,9)),b=Fr(ri(r,1,9),ri(r,2,9));const ok=fD(a,b),w=fM(a,b),w2=fD(b,a);return{q:`$${ft(a)}:${ft(b)}=$`,ch:[ok,w,w2].map(ft),st:[`On multiplie par l'inverse : $${ft(a)}\\times${rawF(b.d,b.n)}$.`]}},
      pw(){const a=ri(r,2,7),n=ri(r,2,6),p=ri(r,2,6);return{q:`$${a}^{${n}}\\times${a}^{${p}}=$`,ch:[`${a}^{${n+p}}`,`${a}^{${n*p}}`,`${a*a}^{${n+p}}`],st:[`On ajoute les exposants.`]}},
      sg(){const a=ri(r,2,4),n=pick(r,[2,4]);return{q:`$-${a}^{${n}}=$`,ch:[`${-(a**n)}`,`${a**n}`,`${-a*n}`],st:[`La puissance ne porte que sur $${a}$ : $-(${a}^{${n}})$.`]}},
      inv(){const a=ri(r,2,9);return{q:`$${a}^{-1}=$`,ch:[`\\dfrac{1}{${a}}`,`-${a}`,`-\\dfrac{1}{${a}}`],st:[`$a^{-1}$ est l'inverse de $a$.`]}},
      ext(){const c=pick(r,SQF),s=ri(r,2,9);return{q:`$\\sqrt{${s*s*c}}=$`,ch:[rt(s,c),rt(s*s,c),rt(c,s)],st:[`$${s*s*c}=${s}^2\\times${c}$.`]}},
      sum(){const a=pick(r,[9,16,36,64]),b=pick(r,[16,36,49,81]);return{q:`$\\sqrt{${a}}+\\sqrt{${b}}=$`,ch:[`${Math.sqrt(a)+Math.sqrt(b)}`,`\\sqrt{${a+b}}`,`${Math.sqrt(a)*Math.sqrt(b)}`],st:[`On calcule chaque racine : $${Math.sqrt(a)}+${Math.sqrt(b)}$. Attention, $\\sqrt{a}+\\sqrt{b}\\neq\\sqrt{a+b}$.`]}}};
    const keys=Object.keys(Q),list=[];let bag=[];while(list.length<8){if(!bag.length)bag=shuffle(r,[...keys]);const x=Q[bag.pop()]();x.ch=x.ch.map(s=>`$${s}$`);if(new Set(x.ch).size===x.ch.length)list.push(x)}
    return qcmRender(r,list)}
});
INIT[4]=root=>{root.querySelector('#sqgrid').innerHTML=[...Array(16).keys()].map(k=>`<span>$\\sqrt{${k*k}}=${k}$</span>`).join('')};
