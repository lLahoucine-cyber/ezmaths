/* Chapitre 1 : Nombres réels */
Object.assign(BUILD,{
  petit(r){return draw(r,6).map((x,i)=>`<li class="q" data-a="${x.set}"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">$${x.tex}$</span>${choiceBtns(SETS.map(s=>[s,SYM[s],NAME[s]]))}</div>${corr(x.steps,`Plus petit ensemble : $${TX[x.set]}$`)}</li>`).join('')},
  appart(r){return draw(r,8).map((x,i)=>{
    const ins=SETS.filter(s=>RANK[s]>=RANK[x.set]),outs=SETS.filter(s=>RANK[s]<RANK[x.set]);
    const S=(outs.length&&r()<.5)?pick(r,outs):pick(r,ins),inn=RANK[x.set]<=RANK[S];
    const ccl=inn?`$${x.tex}\\in${TX[S]}$`+(x.set!==S?` car $${TX[x.set]}\\subset${TX[S]}$`:''):`$${x.tex}\\notin${TX[S]}$ : son plus petit ensemble, $${TX[x.set]}$, n'est pas inclus dans $${TX[S]}$`;
    return `<li class="q" data-max="1" data-a="${inn?'in':'out'}"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">$${x.tex}\\;\\ldots\\;${TX[S]}$</span>${choiceBtns([['in','∈','appartient'],['out','∉',"n'appartient pas"]])}</div>${corr([...x.steps,`Le plus petit ensemble qui le contient est $${TX[x.set]}$.`],ccl)}</li>`}).join('')},
  tableau(r){const xs=draw(r,5);
    return `<div class="scroll"><table><thead><tr><th></th>${SETS.map(s=>`<th>${SYM[s]}</th>`).join('')}</tr></thead><tbody>${xs.map(x=>`<tr><td class="x">$${x.tex}$</td>${SETS.map(s=>{const a=RANK[x.set]<=RANK[s]?'∈':'∉';return `<td><button type="button" class="cell" data-a="${a}" aria-label="${NAME[s]}"><span class="u"></span><span class="s">${a}</span></button></td>`}).join('')}</tr>`).join('')}</tbody></table></div><ol class="qs">${xs.map(x=>`<li class="q"><span class="nb">$${x.tex}$</span>${corr(x.steps,`Plus petit ensemble : $${TX[x.set]}$, donc il appartient à ${SETS.filter(s=>RANK[s]>=RANK[x.set]).map(s=>`$${TX[s]}$`).join(', ')}.`)}</li>`).join('')}</ol>`},
  encadr(r){return draw(r,4,['qFrac','rSqrt','rPi']).map((x,i)=>{
    const n=ri(r,1,4),p=10**n,L=Math.floor(x.v*p),lo=comma((L/p).toFixed(n)),hi=comma(((L+1)/p).toFixed(n));
    return `<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">Encadrer $${x.tex}$ à $10^{-${n}}$ près.</span></div>${corr([`La calculatrice donne $${x.tex}\\approx${trunc(x.v,8)}\\ldots$`,`On garde ${n} chiffre${n>1?'s':''} après la virgule ; les deux bornes sont écartées de $10^{-${n}}=${comma((1/p).toFixed(n))}$.`],`$${lo}<${x.tex}<${hi}$`)}</li>`}).join('')},

  inI(r){const out=[];for(let i=0;i<8;i++){const I=randIv(r);const fins=[I.a,I.b].filter(isFinite);let x;
      if(r()<.4)x=pick(r,fins);else{const lo=Math.min(...fins)-3,hi=Math.max(...fins)+3;x=ri(r,lo,hi)+(r()<.3?.5:0)}
      const ok=inI(I,x),xt=tn(x),T=texI(I),st=[];
      if(ok)st.push(R`$${ineq(I,xt)}$ est vrai.`+(x===I.a||x===I.b?' Ce nombre est une borne, et le crochet est tourné vers lui : il est inclus.':''));
      else if(x===I.a||x===I.b)st.push(R`$${xt}$ est une borne de l'intervalle, mais le crochet est tourné vers l'extérieur : elle est exclue.`);
      else st.push(x<I.a?R`$${xt}<${tn(I.a)}$ : le nombre est à gauche de l'intervalle.`:R`$${xt}>${tn(I.b)}$ : le nombre est à droite de l'intervalle.`);
      st.push(AX({ivs:[{...I,name:'I'}],pts:[{v:x,col:C2}]}));
      out.push(`<li class="q" data-max="1" data-a="${ok?'in':'out'}"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">$${xt}\\;\\ldots\\;${T}$</span>${choiceBtns([['in','∈','appartient'],['out','∉',"n'appartient pas"]])}</div>${corr(st,ok?`$${xt}\\in${T}$`:`$${xt}\\notin${T}$`)}</li>`)}
    return out.join('')},
  conv(r){const out=[];for(let i=0;i<6;i++){const I=randIv(r),d=i%2,T=texI(I),E=ineq(I);
      out.push(`<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">${d?`Écrire $x\\in${T}$ avec des inégalités.`:`Écrire $${E}$ sous forme d'intervalle.`}</span></div>${corr([...boundTxt(I),AX({ivs:[{...I}],onAxis:true})],d?`$${E}$`:`$x\\in${T}$`)}</li>`)}
    return shuffle(r,out).map((h,i)=>h.replace(/<span class="lab">\d+\./,`<span class="lab">${i+1}.`)).join('')},
  interun(r){const out=[];for(let i=0;i<3;i++){let I,J,K,U,t=0;const want=r()<.75;
      do{I=randIv(r);J=randIv(r);K=inter(I,J);U=union(I,J);t++}while(t<60&&(!!K!==want||(K&&K.a===K.b)||texI(I)===texI(J)||(I.a===-INF&&J.a===-INF)||(I.b===INF&&J.b===INF)));
      const ivs=[{...I,lv:0,col:C1,name:'I'},{...J,lv:1,col:C2,name:'J'}];
      if(K)ivs.push({...K,lv:2,col:C3,name:'I∩J'});U.forEach(u=>ivs.push({...u,lv:K?3:2,col:C4,name:'I∪J'}));
      const st=[AX({ivs}),K?R`Les tracés se superposent de $${tn(K.a)}$ à $${tn(K.b)}$ : la borne gauche est la plus grande des deux, la borne droite la plus petite.`:R`Les deux tracés n'ont aucune zone commune : l'intersection est vide.`,
        U.length===1?R`Ensemble, ils couvrent la droite de $${tn(U[0].a)}$ à $${tn(U[0].b)}$ sans trou.`:R`Les tracés ne se touchent pas : la réunion s'écrit avec deux morceaux.`];
      out.push(`<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">$I=${texI(I)}$ et $J=${texI(J)}$</span></div>${corr(st,`$I\\cap J=${K?texI(K):R`\varnothing`}$ et $I\\cup J=${texU(U)}$`)}</li>`)}
    return out.join('')},

  calcabs(r){const T=[
      ()=>{const n=ri(r,2,40);return[`|-${n}|`,[`$-${n}$ est à $${n}$ unités de $0$.`],n]},
      ()=>{const a=ri(r,-9,9),b=a+ri(r,2,12);return[`|${a}-${b<0?`(${b})`:b}|`,[`$${a}-${b<0?`(${b})`:b}=${a-b}$, puis $|${a-b}|=${b-a}$.`],b-a]},
      ()=>{const k=ri(r,2,6),n=ri(r,2,12);return[R`${k}\times|-${n}|`,[`$|-${n}|=${n}$, donc le résultat vaut $${k}\\times${n}$.`],k*n]},
      ()=>{const a=ri(r,2,15),b=ri(r,2,15);return[`|${a}|+|-${b}|`,[`$|${a}|=${a}$ et $|-${b}|=${b}$.`],a+b]},
      ()=>{const a=ri(r,2,15),b=ri(r,2,15);return[`|-${a}|-|-${b}|`,[`$|-${a}|=${a}$ et $|-${b}|=${b}$, donc on calcule $${a}-${b}$. Le résultat peut être négatif : le signe moins est hors des barres.`],a-b]},
      ()=>{const a=ri(r,-12,6)+(r()<.5?.5:0),b=a+ri(r,2,10)+(r()<.5?.5:0);return[R`\text{distance entre }${tn(a)}\text{ et }${tn(b)}`,[`La distance vaut $|${tn(a)}-${b<0?`(${tn(b)})`:tn(b)}|=|${tn(a-b)}|$.`],b-a]}];
    return shuffle(r,[0,1,2,3,4,5]).map((t,i)=>{const[e,st,v]=T[t]();return `<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">$${e}$</span></div>${corr(st,`$${e.startsWith('\\text')?'':e+'='}${tn(v)}$`+(e.startsWith('\\text')?' unités':''))}</li>`}).join('')},
  eqabs(r){const ops=shuffle(r,['=',R`\leq`,'<',R`\geq`,'>']);return ops.map((op,i)=>{const c=ri(r,-6,6),rr=ri(r,1,5),{st,ccl}=absSolve(c,rr,op);
      return `<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">Résoudre $${absX(c)}${op}${rr}$.</span></div>${corr(st,ccl)}</li>`}).join('')},
  lire(r){return [0,1,2,3].map(i=>{const c=ri(r,-5,5),rr=ri(r,1,4),cl=r()<.5,inside=i<2||r()<.3,a=c-rr,b=c+rr;
      const ivs=inside?[{a,b,ca:cl,cb:cl}]:[{a:-INF,b:a,ca:false,cb:cl},{a:b,b:INF,ca:cl,cb:false}];
      const op=inside?(cl?R`\leq`:'<'):(cl?R`\geq`:'>');
      const st=[R`Les bornes sont $${a}$ et $${b}$. Le centre est leur milieu : $\dfrac{${a}+${b<0?`(${b})`:b}}{2}=${c}$, et chaque borne est à $${rr}$ du centre.`,
        inside?R`Les réels dessinés sont à ${cl?'au plus':'moins de'} $${rr}$ de $${c}$ (bornes ${cl?'incluses':'exclues'}).`:R`Les réels dessinés sont à ${cl?'au moins':'plus de'} $${rr}$ de $${c}$ (bornes ${cl?'incluses':'exclues'}).`,
        AX({ivs:ivs.map(I=>({...I,col:C3})),onAxis:true,arcs:{c,r:rr}})];
      return `<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb" style="flex-basis:100%">${AX({ivs,onAxis:true})}</span></div>${corr(st,`$${absX(c)}${op}${rr}$`)}</li>`}).join('')},

  qcm(r){const Q={
      set(){const x=G[pick(r,POOL)](r);return{q:`Le plus petit ensemble qui contient $${x.tex}$ est :`,ch:[x.set,...shuffle(r,SETS.filter(s=>s!==x.set)).slice(0,2)].map(s=>`$${TX[s]}$`),st:x.steps}},
      ineq(){const I=randIv(r,false),v=[{...I,ca:!I.ca},{...I,cb:!I.cb},{...I,ca:!I.ca,cb:!I.cb}];
        return{q:`L'ensemble des réels $x$ tels que $${ineq(I)}$ est :`,ch:[I,...shuffle(r,v).slice(0,2)].map(J=>`$${texI(J)}$`),st:boundTxt(I)}},
      memb(){const I=randIv(r,false);let x;do{x=ri(r,I.a,I.b)}while(!inI(I,x));
        const outs=[];if(!I.ca)outs.push(I.a);if(!I.cb)outs.push(I.b);outs.push(I.a-ri(r,1,3),I.b+ri(r,1,3));
        return{q:`Quel nombre appartient à $${texI(I)}$ ?`,ch:[x,...shuffle(r,outs).slice(0,2)].map(v=>`$${tn(v)}$`),st:[R`$${ineq(I,tn(x))}$ est vrai.`,...boundTxt(I)]}},
      dist(){const a=ri(r,-9,5),b=a+ri(r,2,9),c=b-a,w=[a-b,Math.abs(a)+Math.abs(b),Math.abs(Math.abs(b)-Math.abs(a)),c+1,c-1].filter((v,i,A)=>v!==c&&A.indexOf(v)===i);
        return{q:`La distance entre $${a}$ et $${b}$ vaut :`,ch:[c,...shuffle(r,w).slice(0,2)].map(v=>`$${v}$`),st:[`$|${a}-${b<0?`(${b})`:b}|=|${a-b}|=${c}$.`]}},
      eq(){const c=ri(r,1,6)*(r()<.5?-1:1),rr=ri(r,1,5),{st}=absSolve(c,rr,'=');
        return{q:`Les solutions de $${absX(c)}=${rr}$ sont :`,ch:[R`\{${c-rr}\,;${c+rr}\}`,R`\{${-c-rr}\,;${-c+rr}\}`,R`\{${c+rr}\}`].map(s=>`$${s}$`),st}},
      ineqabs(){const c=ri(r,-5,5),rr=ri(r,1,5),op=pick(r,[R`\leq`,'<',R`\geq`]),a=c-rr,b=c+rr,{st}=absSolve(c,rr,op);
        const cl=`[${a}\\,;${b}]`,opn=`]${a}\\,;${b}[`,un=`]-\\infty\\,;${a}]\\cup[${b}\\,;+\\infty[`,good=op==='<'?opn:op===R`\geq`?un:cl;
        return{q:`L'ensemble des solutions de $${absX(c)}${op}${rr}$ est :`,ch:[good,...[cl,opn,un].filter(s=>s!==good)].map(s=>`$${s}$`),st}},
      inter(){let I,J,K,U;do{I=randIv(r,false);J=randIv(r,false);K=inter(I,J);U=union(I,J)}while(!K||K.a===K.b||U.length>1||texI(K)===texI(U[0])||texI(K)===texI(I)||texI(K)===texI(J));
        const f={...K,cb:!K.cb};return{q:`Si $I=${texI(I)}$ et $J=${texI(J)}$, alors $I\\cap J$ vaut :`,ch:[texI(K),texI(U[0]),texI(f)].map(s=>`$${s}$`),
          st:[AX({ivs:[{...I,lv:0,col:C1,name:'I'},{...J,lv:1,col:C2,name:'J'},{...K,lv:2,col:C3,name:'I∩J'}]}),`On garde la zone où les deux tracés se superposent.`]}}};
    const keys=Object.keys(Q),list=[];let bag=[];while(list.length<8){if(!bag.length)bag=shuffle(r,[...keys]);list.push(Q[bag.pop()]())}
    return list.map((x,i)=>{const ord=shuffle(r,[0,1,2]);return `<li class="q" data-max="1" data-a="${ord.indexOf(0)}"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">${x.q}</span><div class="pick qcm">${ord.map((k,j)=>`<button type="button" data-v="${j}">${x.ch[k]}</button>`).join('')}</div></div>${corr(x.st,`Bonne réponse : ${x.ch[0]}`)}</li>`}).join('')}
});
INIT[1]=root=>{
const STATIC={
  t1:{ivs:[iv(-2,4,true,true,{lv:0,col:C1,name:'I'}),iv(1,6,false,false,{lv:1,col:C2,name:'J'}),iv(1,4,false,true,{lv:2,col:C3,name:'I∩J'}),iv(-2,6,true,false,{lv:3,col:C4,name:'I∪J'})]},
  t2:{ivs:[iv(-3,5,false,true,{lv:0,col:C1}),iv(-INF,2,false,false,{lv:1,col:C2}),iv(-3,2,false,false,{lv:2,col:C3,name:'∩'})]},
  v1:{ivs:[iv(-3,2,true,true,{lv:0,col:C2,name:'5 unités'})],pts:[{v:-3,col:C1},{v:2,col:C1}]},
  v2:{arcs:{c:4,r:3},pts:[{v:1,name:'x'},{v:7,name:'x'}]},
  v3:{arcs:{c:-1,r:2},ivs:[iv(-3,1,true,true,{col:C3})],onAxis:true},
  b1:{ivs:[iv(-1,5,true,true,{lv:0,col:C1,name:'I'}),iv(-5,3,false,false,{lv:1,col:C2,name:'J'}),iv(-1,3,true,false,{lv:2,col:C3,name:'I∩J'}),iv(-5,5,false,true,{lv:3,col:C4,name:'I∪J'})]}};
root.querySelectorAll('[data-static]').forEach(d=>d.innerHTML=axis(STATIC[d.dataset.static]));
root.querySelector('#ivgrid').innerHTML=[[1,1],[0,0],[1,0],[0,1]].map(([ca,cb])=>iv(-1,3,!!ca,!!cb)).concat([iv(-1,INF,true,false),iv(-1,INF,false,false),iv(-INF,3,false,true),iv(-INF,3,false,false)])
  .map(I=>`<div class="ivc"><div class="t"><span>$${ineq(I)}$</span><b>$x\\in${texI(I)}$</b></div>${AX({ivs:[I],onAxis:true})}</div>`).join('');
};
