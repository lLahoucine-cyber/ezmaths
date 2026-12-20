/* Chapitre 5 : Équations */
Object.assign(BUILD,{
/* ---------- Chapitre 5 : équations ---------- */
  eq1(r){return [...Array(6)].map((_,i)=>{let a,b,c,d,st=[],e,pre;const par=i>=3;
      if(!par){do{a=nz(r,-9,9);c=nz(r,-9,9)}while(a===c);b=nz(r,-15,15);d=nz(r,-15,15);e=`${msum([[a,1],[b,0]])}=${msum([[c,1],[d,0]])}`;pre=null}
      else{let k,A,m,B,f;do{k=nz(r,-5,5);A=randLin(r,4,6);m=nz(r,-4,4);B=randLin(r,4,6);f=nz(r,-9,9);a=k*A.a;b=k*A.b;c=m*B.a;d=m*B.b+f}while(a===c);
        e=`${k===-1?'-':k===1?'':k}(${lt(A)})=${m===-1?'-':m===1?'':m}(${lt(B)})${f<0?f:'+'+f}`;st.push(`On développe : $${msum([[a,1],[b,0]])}=${msum([[m*B.a,1],[m*B.b,0]])}${f<0?f:'+'+f}$, soit $${msum([[a,1],[b,0]])}=${msum([[c,1],[d,0]])}$.`)}
      const x=Fr(d-b,a-c);
      st.push(`On regroupe les termes en $x$ à gauche et les nombres à droite : $${mono(a,1)}${mono(-c,1).startsWith('-')?mono(-c,1):'+'+mono(-c,1)}=${d}${-b<0?-b:'+'+(-b)}$.`,`$${mono(a-c,1)}=${d-b}$, donc $x=${rawF(d-b,a-c)}${simpStep(d-b,a-c)}$.`);
      const L=fA(fM(Fr(a),x),Fr(b));st.push(`Vérification : avec $x=${ft(x)}$, les deux membres valent $${ft(L)}$. ✓`);
      return `<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">$${e}$</span></div>${corr(st,`$S=\\left\\{${ft(x)}\\right\\}$`)}</li>`}).join('')},
  eqpb(r){const T=[
      ()=>{const E=ri(r,5,12),x=ri(r,2,12),M=3*E+2*x;return[`Une mère a $${M}$ ans et son fils $${E}$ ans. Dans combien d'années l'âge de la mère sera-t-il le triple de celui de son fils ?`,`$x$ : le nombre d'années.`,`$${M}+x=3(${E}+x)$`,[`$${M}+x=${3*E}+3x$`,`$${M-3*E}=2x$`],x,`Dans $${x}$ ans : la mère aura $${M+x}$ ans et le fils $${E+x}$ ans, et $${M+x}=3\\times${E+x}$. ✓`]},
      ()=>{const P=ri(r,8,12),Rr=ri(r,4,P-2),N=ri(r,30,80),x=ri(r,5,N-5),Tt=P*(N-x)+Rr*x;return[`Un cinéma vend des places à $${P}$ € (plein tarif) et $${Rr}$ € (tarif réduit). Une séance a rempli $${N}$ places pour une recette de $${Tt}$ €. Combien de places à tarif réduit ont été vendues ?`,`$x$ : le nombre de places à tarif réduit, donc $${N}-x$ à plein tarif.`,`$${P}(${N}-x)+${Rr}x=${Tt}$`,[`$${P*N}-${P}x+${Rr}x=${Tt}$`,`$${-(P-Rr)}x=${Tt-P*N}$`],x,`$${x}$ places réduites et $${N-x}$ pleines : $${P}\\times${N-x}+${Rr}\\times${x}=${Tt}$. ✓`]},
      ()=>{const k=pick(r,[3,4,5]),n=ri(r,8,60),S=k*n+k*(k-1)/2;return[`La somme de $${k}$ entiers consécutifs vaut $${S}$. Quel est le plus petit de ces entiers ?`,`$n$ : le plus petit entier ; les suivants sont $${[...Array(k-1).keys()].map(j=>`n+${j+1}`).join(R`,\ `)}$.`,`${k}n+${k*(k-1)/2}=${S}`,[`$${k}n=${S-k*(k-1)/2}$`],n,`$${[...Array(k).keys()].map(j=>n+j).join('+')}=${S}$. ✓`]},
      ()=>{const x=ri(r,3,25),d=ri(r,2,12),P=2*(2*x+d);return[`Un rectangle a une longueur qui dépasse sa largeur de $${d}$ cm, et un périmètre de $${P}$ cm. Quelles sont ses dimensions ?`,`$x$ : la largeur en cm, donc la longueur vaut $x+${d}$.`,`2(x+x+${d})=${P}`,[`$4x+${2*d}=${P}$`,`$4x=${P-2*d}$`],x,`Largeur $${x}$ cm, longueur $${x+d}$ cm, et $2(${x}+${x+d})=${P}$. ✓`]},
      ()=>{const x=ri(r,3,9),r1=ri(r,2,2*x-1),r2=2*x-r1;return[`Avec mon argent, si j'achète $3$ carnets identiques il me reste $${r1}$ €, mais si j'en achète $5$ il me manque $${r2}$ €. Quel est le prix d'un carnet ?`,`$x$ : le prix d'un carnet en €. Mon argent vaut $3x+${r1}$ et aussi $5x-${r2}$.`,`3x+${r1}=5x-${r2}`,[`$${r1+r2}=2x$`],x,`Un carnet coûte $${x}$ € ; j'ai $${3*x+r1}$ €. ✓`]}];
    return shuffle(r,[0,1,2,3,4]).slice(0,4).map((t,i)=>{const[s,inc,eq,steps,x,ver]=T[t]();
      return `<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">${s}</span></div>${corr([`1. Choisir l'inconnue. ${inc}`,`2. Traduire : $${eq.replace(/^\$|\$$/g,'')}$.`,`3. Résoudre : ${steps.join(' ; ')} ; donc $${t===2?'n':'x'}=${x}$.`,`4. Vérifier et conclure. ${ver}`],`Réponse : $${x}$`)}</li>`}).join('')},
  eqprod(r){const root=p=>Fr(-p[0],p[1]),setT=L=>{const u=[];L.forEach(f=>{if(!u.some(g=>fEq(f,g)))u.push(f)});u.sort((a,b)=>a.n/a.d-b.n/b.d);return R`S=\left\{${u.map(ft).join(R`\,;\,`)}\right\}`};
    return [...Array(5)].map((_,i)=>{const t=i%4;let e,st=[],fs;
      if(t===0){const A=randLin(r),B=randLin(r);e=`(${lt(A)})(${lt(B)})=0`;fs=[A,B];st.push(`C'est déjà un produit nul : l'un des facteurs est nul.`)}
      else if(t===1){const k=nz(r,-9,9),m=nz(r,-9,9);e=`${msum([[k,2],[m,1]])}=0`;fs=[lin(1,0),lin(k,m)];st.push(`On factorise par $x$ : $x(${msum([[k,1],[m,0]])})=0$.`)}
      else if(t===2){let F;do{F=randLin(r,5,7)}while(gcd(F.a,F.b)!==1);let A,B,inner;do{A=randLin(r,5,8);B=randLin(r,5,8);inner=PL.add(A.p,PL.sc(B.p,-1))}while(!inner[1]);
        e=`(${lt(F)})(${lt(A)})-(${lt(F)})(${lt(B)})=0`;st.push(`On factorise par $${lt(F)}$ : $(${lt(F)})\\big[(${lt(A)})-(${lt(B)})\\big]=0$, soit $(${lt(F)})(${pt(inner)})=0$.`);fs=[F,{p:inner,T:null}]}
      else{const a=ri(r,1,5),c=ri(r,1,9);e=`${mono(a*a,2)}-${c*c}=0`;st.push(`$${mono(a*a,2)}-${c*c}=(${mono(a,1)})^2-${c}^2=(${mono(a,1)}-${c})(${mono(a,1)}+${c})$.`);fs=[lin(a,-c),lin(a,c)]}
      const sols=fs.map(f=>root(f.p));st.push(fs.map((f,j)=>`$${pt(f.p)}=0$ donne $x=${ft(sols[j])}$`).join(' ; ')+'.');
      return `<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">$${e}$</span></div>${corr(st,`$${setT(sols)}$`)}</li>`}).join('')},
  eqquot(r){const root=p=>Fr(-p[0],p[1]);return [...Array(5)].map((_,i)=>{const t=i%3;let e,st,ccl;
      if(t===0){const D=randLin(r);let N;if(r()<.3){const k=nz(r,-4,4);N=lin(k*D.a,k*D.b)}else N=randLin(r);const x0=root(D.p),z=root(N.p);
        e=`\\dfrac{${lt(N)}}{${lt(D)}}=0`;st=[`Valeur interdite : $${lt(D)}=0$ pour $x=${ft(x0)}$.`,`Le quotient est nul quand le numérateur est nul : $${lt(N)}=0$ donne $x=${ft(z)}$.`];
        if(fEq(z,x0)){st.push(`Mais $${ft(z)}$ est la valeur interdite : elle est rejetée.`);ccl=R`$S=\varnothing$`}else ccl=`$S=\\left\\{${ft(z)}\\right\\}$`}
      else if(t===1){const H=randLin(r),A=randLin(r),G=r()<.5?lin(H.a,H.b):randLin(r);const x0=root(H.p),s=[root(A.p),root(G.p)];
        e=`\\dfrac{(${lt(A)})(${lt(G)})}{${lt(H)}}=0`;const ok=s.filter((v,j,a)=>!fEq(v,x0)&&a.findIndex(w=>fEq(w,v))===j);
        st=[`Valeur interdite : $x=${ft(x0)}$.`,`Numérateur nul : $x=${ft(s[0])}$ ou $x=${ft(s[1])}$.`];if(ok.length<s.length)st.push(`On rejette la valeur interdite $${ft(x0)}$.`);
        ccl=ok.length?`$S=\\left\\{${ok.sort((a,b)=>a.n/a.d-b.n/b.d).map(ft).join(R`\,;\,`)}\\right\\}$`:R`$S=\varnothing$`}
      else{const D=randLin(r),N=randLin(r),k=nz(r,-5,5);const x0=root(D.p);e=`\\dfrac{${lt(N)}}{${lt(D)}}=${k}`;const A=N.a-k*D.a,B=k*D.b-N.b;
        st=[`Valeur interdite : $x=${ft(x0)}$.`,`Pour $x\\neq${ft(x0)}$, on multiplie par $${lt(D)}$ : $${lt(N)}=${k}(${lt(D)})$.`];
        if(!A){st.push(`On obtient $0x=${B}$.`);ccl=B?R`$S=\varnothing$`:R`$S=\mathbb{R}$ privé de la valeur interdite`}
        else{const z=Fr(B,A);st.push(`$${mono(A,1)}=${B}$, donc $x=${ft(z)}$.`);if(fEq(z,x0)){st.push('C’est la valeur interdite : rejetée.');ccl=R`$S=\varnothing$`}else ccl=`$S=\\left\\{${ft(z)}\\right\\}$`}}
      return `<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">$${e}$</span></div>${corr(st,ccl)}</li>`}).join('')},
  eqsq(r){return [...Array(6)].map((_,i)=>{const t=i%4;let e,st,ccl;
      if(t===0){const a=ri(r,1,12);e=`x^2=${a*a}`;st=[`Deux nombres ont pour carré $${a*a}$ : $${a}$ et $-${a}$.`];ccl=`$S=\\{-${a}\\,;${a}\\}$`}
      else if(t===1){const a=pick(r,SQF);e=`x^2=${a}`;st=[`$${a}$ est positif mais n'est pas un carré parfait : les solutions sont $\\sqrt{${a}}$ et $-\\sqrt{${a}}$.`];ccl=`$S=\\{-\\sqrt{${a}}\\,;\\sqrt{${a}}\\}$`}
      else if(t===2){const a=ri(r,1,20);e=`x^2=-${a}`;st=[`Un carré n'est jamais négatif : aucun réel ne convient.`];ccl=R`$S=\varnothing$`}
      else{const a=ri(r,2,6),c=ri(r,1,9);e=`${a*a}x^2=${c*c}`;st=[`$x^2=\\dfrac{${c*c}}{${a*a}}$, et $\\dfrac{${c*c}}{${a*a}}=\\left(${ft(Fr(c,a))}\\right)^2$.`];ccl=`$S=\\left\\{-${ft(Fr(c,a))}\\,;${ft(Fr(c,a))}\\right\\}$`}
      return `<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">$${e}$</span></div>${corr(st,ccl)}</li>`}).join('')},
  qcm5(r){const Q={
      l(){let a,b,c;do{a=nz(r,2,9);b=nz(r,-9,9);c=nz(r,-20,20)}while((c-b)%a);const x=(c-b)/a;return{q:`La solution de $${msum([[a,1],[b,0]])}=${c}$ est :`,ch:[String(x),ft(Fr(c+b,a)),String(c-b)],st:[`$${a}x=${c-b}$ donc $x=${x}$.`]}},
      p(){const a=nz(r,-9,9),b=nz(r,-9,9);return{q:`Les solutions de $(x${a<0?'+'+(-a):'-'+a})(x${b<0?'+'+(-b):'-'+b})=0$ sont :`,ch:[`${a}\\text{ et }${b}`,`${-a}\\text{ et }${-b}`,`${a*b}`],st:[`Chaque facteur peut être nul : $x=${a}$ ou $x=${b}$.`]}},
      z(){const k=ri(r,2,9);return{q:`Les solutions de $x^2=${k}x$ sont :`,ch:[`0\\text{ et }${k}`,`${k}`,`${-k}\\text{ et }${k}`],st:[`$x^2-${k}x=0$, soit $x(x-${k})=0$. Ne pas diviser par $x$ : on perdrait la solution $0$.`]}},
      v(){const a=ri(r,2,9);return{q:`$\\dfrac{x-${a}}{x-${a}}=0$ a pour solution(s) :`,ch:[`\\text{aucune}`,`${a}`,`0`],st:[`$${a}$ est la valeur interdite : le numérateur ne peut s'annuler qu'en $${a}$, qui est exclu.`]}},
      s(){const a=ri(r,2,11);return{q:`Les solutions de $x^2=${a*a}$ sont :`,ch:[`-${a}\\text{ et }${a}`,`${a}`,`${a*a/1}\\text{ et }-${a*a}`],st:[`$(-${a})^2=${a}^2=${a*a}$.`]}},
      n(){const a=ri(r,1,9);return{q:`L'équation $x^2=-${a}$ a :`,ch:[`\\text{aucune solution}`,`\\text{une solution}`,`\\text{deux solutions}`],st:[`Un carré est toujours positif ou nul.`]}}};
    const keys=Object.keys(Q),list=[];let bag=[];while(list.length<8){if(!bag.length)bag=shuffle(r,[...keys]);const x=Q[bag.pop()]();x.ch=x.ch.map(s=>`$${s}$`);if(new Set(x.ch).size===x.ch.length)list.push(x)}
    return qcmRender(r,list)}
});
