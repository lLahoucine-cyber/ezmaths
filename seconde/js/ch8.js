/* Chapitre 8 : Les fonctions de référence */
const PAR8=[['paire','Paire'],['impaire','Impaire'],['aucune','Ni l’une ni l’autre']];
const CMP8=[['lt','$\\lt$'],['eq','$=$'],['gt','$\\gt$']];
const SYM8={lt:'\\lt',eq:'=',gt:'\\gt'},OP8={'<':'\\lt','<=':'\\leq','>':'\\gt','>=':'\\geq'};
const cmp8=(a,b)=>Math.abs(a-b)<1e-12?'eq':a<b?'lt':'gt';
const dn8=x=>String(+x.toFixed(4)).replace('.','{,}');
const ev8=(T,x)=>T.reduce((s,[c,i])=>s+c*x**i,0);
const subN8=T=>T.map(([c,i],k)=>{const a=Math.abs(c),s=c<0?'-':(k?'+':'');return s+(i===0?`${a}`:(a===1?'':`${a}`)+(i===1?'(-x)':`(-x)^${i}`))}).join('');
const sqrt8=k=>{const s=Math.sqrt(k);return Number.isInteger(s)?`${s}`:`\\sqrt{${k}}`};
const sols8=k=>k<0?[]:k===0?['0']:[`-${sqrt8(k)}`,sqrt8(k)];
const S8=L=>L.length?`S=\\{${L.join('\\,;')}\\}`:'S=\\varnothing';
const I8=(a,ca,b,cb)=>`${ca?'[':']'}${a}\\,;${b}${cb?']':'['}`;
const CCL8={paire:'Paire : sa courbe est symétrique par rapport à l’axe des ordonnées.',impaire:'Impaire : sa courbe est symétrique par rapport à l’origine.',aucune:'Ni paire ni impaire.'};
const li8=(n,q,st,ccl)=>`<li class="q"><div class="ql"><span class="lab">${n+1}.</span><span class="nb">${q}</span></div>${corr(st,ccl)}</li>`;
const coef8=a=>a===1?'':a===-1?'-':`${a}`;
const sg8=b=>b<0?`${b}`:`+${b}`;
function parPoly(r){const kind=pick(r,['paire','impaire','aucune']);let T;
  if(kind==='paire')T=shuffle(r,[0,2,4]).slice(0,ri(r,2,3)).map(i=>[nz(r,-7,7),i]);
  else if(kind==='impaire')T=shuffle(r,[1,3,5]).slice(0,2).map(i=>[nz(r,-7,7),i]);
  else{const e=pick(r,[0,2,4]);T=[[nz(r,-7,7),e],[nz(r,-7,7),pick(r,[1,3])]];if(r()<.4)T.push([nz(r,-5,5),pick(r,[0,2,4].filter(x=>x!==e))])}
  T.sort((a,b)=>b[1]-a[1]);return{T,kind}}
const KN8=[-4,-3,-2,-1,0,1,2,3,4];
const walk8=(r,n,y0,lo,hi)=>{const o=[y0];while(o.length<n)o.push(Math.max(lo,Math.min(hi,o[o.length-1]+pick(r,[-2,-1,1,2]))));return o};

Object.assign(BUILD,{
  parg(r){const kinds=shuffle(r,['paire','impaire','aucune']);
    return kinds.map((k,n)=>{let f,st;const t=ri(r,0,2);
      if(k==='paire'){if(t===0){const a=pick(r,[.5,-.5,1,-1,.25]),b=ri(r,-3,2);f=x=>a*x*x+b}else if(t===1){const a=pick(r,[1,-1,.5]),b=ri(r,-2,2);f=x=>a*Math.abs(x)+b}
        else{const h=walk8(r,5,ri(r,-2,3),-3,4);f=spline(KN8,[h[4],h[3],h[2],h[1],h[0],h[1],h[2],h[3],h[4]])}
        st=[`Plier le long de l'axe des ordonnées superpose les deux moitiés : par exemple, les points d'abscisses $-2$ et $2$ ont la même ordonnée.`]}
      else if(k==='impaire'){if(t===0){const a=pick(r,[.25,-.25,.125]),b=pick(r,[-1,1,-.5,.5,0]);f=x=>a*x**3+b*x}else if(t===1){const a=pick(r,[1,2,-1,-2,3]);f=x=>x?a/x:NaN}
        else{let h;do{h=walk8(r,5,0,-4,4)}while(h.every(v=>!v));f=spline(KN8,[-h[4],-h[3],-h[2],-h[1],0,h[1],h[2],h[3],h[4]])}
        st=[`Un demi-tour autour de l'origine laisse la courbe inchangée : par exemple, les points d'abscisses $-2$ et $2$ ont des ordonnées opposées.`]}
      else{if(t===0){const c=pick(r,[-2,-1,1,2]),b=ri(r,-3,1);f=x=>.5*(x-c)**2+b;st=[`C'est une parabole, mais son axe de symétrie est la droite d'équation $x=${c}$, pas l'axe des ordonnées.`,'Elle n’est pas non plus symétrique par rapport à l’origine.']}
        else if(t===1){const a=pick(r,[1,1.5,2]);f=x=>x>=0?a*Math.sqrt(x):NaN;st=['La fonction n’existe que pour $x\\geq0$ : la courbe n’a pas de partie à gauche de l’axe, aucune symétrie n’est possible.']}
        else{let ys;do{ys=walk8(r,9,ri(r,-3,4),-3,4)}while(ys.every((y,i)=>y===ys[8-i])||ys.every((y,i)=>y===-ys[8-i]));f=spline(KN8,ys);st=['La courbe n’a pas de miroir vertical, et un demi-tour autour de l’origine la change.']}}
      return qItem(n,`${plot({xmin:-4.5,xmax:4.5,ymin:-4.5,ymax:4.5,fns:[{f}]})}La fonction représentée est :`,k,PAR8,st,CCL8[k])}).join('')},
  parc(r){return [...Array(5)].map((_,n)=>{
      if(n===4||(n===2&&r()<.5)){const a=nz(r,-6,6),b=nz(r,-5,5),t=ri(r,0,2);
        const S=[{f:`\\dfrac{${a}}{x}`,d:'\\mathbb{R}\\setminus\\{0\\}',k:'impaire',st:['L’ensemble $\\mathbb{R}\\setminus\\{0\\}$ est symétrique par rapport à $0$.',`$f(-x)=\\dfrac{${a}}{-x}=-\\dfrac{${a}}{x}=-f(x)$.`]},
          {f:`\\sqrt{x}${sg8(b)}`,d:'[0\\,;+\\infty[',k:'aucune',st:['L’ensemble de définition $[0\\,;+\\infty[$ n’est pas symétrique par rapport à $0$ : $f(1)$ existe, mais pas $f(-1)$.']},
          {f:`${coef8(a)}|x|${sg8(b)}`,d:'\\mathbb{R}',k:'paire',st:[`$f(-x)=${coef8(a)}|-x|${sg8(b)}$.`,`Or $|-x|=|x|$, donc $f(-x)=${coef8(a)}|x|${sg8(b)}=f(x)$.`]}][t];
        return qItem(n,`$f(x)=${S.f}$, définie sur $${S.d}$. La fonction $f$ est :`,S.k,PAR8,S.st,CCL8[S.k])}
      const{T,kind}=parPoly(r),fx=msum(T),fm=msum(T.map(([c,i])=>[i%2?-c:c,i])),mf=msum(T.map(([c,i])=>[-c,i]));
      const st=['$\\mathbb{R}$ est symétrique par rapport à $0$.',`$f(-x)=${subN8(T)}=${fm}$.`];
      if(kind==='paire')st.push('On retrouve exactement $f(x)$.');
      else if(kind==='impaire')st.push(`Et $-f(x)=-(${fx})=${mf}$ : on retrouve $-f(x)$.`);
      else{let a=1;while(a<5&&(ev8(T,a)===ev8(T,-a)||ev8(T,a)===-ev8(T,-a)))a++;st.push(`Ce n'est ni $f(x)$, ni $-f(x)=${mf}$.`,`Contre-exemple : $f(${a})=${ev8(T,a)}$ et $f(-${a})=${ev8(T,-a)}$.`)}
      return qItem(n,`$f(x)=${fx}$, définie sur $\\mathbb{R}$. La fonction $f$ est :`,kind,PAR8,st,CCL8[kind])}).join('')},
  parv(r){return [...Array(5)].map((_,n)=>{const k=pick(r,['paire','impaire','paire','impaire','aucune']),a=nz(r,-6,6),b=nz(r,-9,9),ans=k==='paire'?'p':k==='impaire'?'m':'n';
      return qItem(n,`$f$ ${k==='aucune'?'n’est ni paire ni impaire':'est '+k} sur $\\mathbb{R}$, et $f(${a})=${b}$. Que vaut $f(${-a})$ ?`,ans,[['p',`$${b}$`],['m',`$${-b}$`],['n','On ne peut pas savoir']],
        [k==='paire'?`Paire : $f(-x)=f(x)$, donc $f(${-a})=f(${a})$.`:k==='impaire'?`Impaire : $f(-x)=-f(x)$, donc $f(${-a})=-f(${a})$.`:`Sans parité, connaître $f(${a})$ ne dit rien sur $f(${-a})$.`],k==='aucune'?'On ne peut pas savoir.':`$f(${-a})=${k==='paire'?b:-b}$`)}).join('')},
  sqcomp(r){return [...Array(6)].map((_,n)=>{const t=n<3?'sq':n===3?'abs':n===4?'rac':pick(r,['sq','abs']);let a,b;
      if(t==='rac'){a=ri(r,1,99)/pick(r,[10,100]);do{b=ri(r,1,99)/pick(r,[10,100])}while(b===a)}
      else{a=nz(r,-60,60)/10;b=r()<.2?-a:nz(r,-60,60)/10;if(b===a)b=-a}
      const A=dn8(a),B=dn8(b);
      if(t==='sq'){const c=cmp8(a*a,b*b);return qItem(n,`Sans calculatrice, comparer $${pa(A)}^2$ et $${pa(B)}^2$.`,c,CMP8,
        [`On compare les distances à $0$ : $${dn8(Math.abs(a))}$ et $${dn8(Math.abs(b))}$.`,c==='eq'?'Les deux nombres sont à la même distance de $0$ : leurs carrés sont égaux.':'Le plus éloigné de $0$ a le plus grand carré.'],`$${pa(A)}^2${SYM8[c]}${pa(B)}^2$`)}
      if(t==='abs'){const c=cmp8(Math.abs(a),Math.abs(b));return qItem(n,`$f$ est la fonction valeur absolue. Comparer $f(${A})$ et $f(${B})$.`,c,CMP8,
        [`$f(${A})=${dn8(Math.abs(a))}$ et $f(${B})=${dn8(Math.abs(b))}$ : ce sont les distances à $0$.`],`$f(${A})${SYM8[c]} f(${B})$`)}
      const c=cmp8(a,b);return qItem(n,`Sans calculatrice, comparer $\\sqrt{${A}}$ et $\\sqrt{${B}}$.`,c,CMP8,
        [`La racine carrée range les nombres positifs dans le même ordre, et $${A}${SYM8[c]}${B}$.`],`$\\sqrt{${A}}${SYM8[c]}\\sqrt{${B}}$`)}).join('')},
  sqeq(r){return [...Array(6)].map((_,n)=>{const t=n%3;let q,st,sol;
      if(t===0){const k=pick(r,[pick(r,[1,4,9,16,25,36,49,64,81,100,121,144]),pick(r,[2,3,5,6,7,10,11]),0,-pick(r,[1,4,9,16])]);q=`x^2=${k}`;sol=sols8(k);
        st=[k<0?'Un carré n’est jamais négatif.':k===0?'Seul $0$ a pour carré $0$.':`$${k}\\gt0$ : deux solutions opposées, $\\sqrt{${k}}$ et $-\\sqrt{${k}}$.`]}
      else if(t===1){const a=pick(r,[2,3,4,5,-2,-3]),k=pick(r,[1,4,9,16,25,3,5,0,-4]),b=nz(r,-12,12),c=a*k+b;q=`${mono(a,2)}${sg8(b)}=${c}`;sol=sols8(k);
        st=[`$${mono(a,2)}=${c-b}$, donc $x^2=\\dfrac{${c-b}}{${a}}=${k}$.`,k<0?'Un carré n’est jamais négatif : pas de solution.':k===0?'Une seule solution : $0$.':'Deux solutions opposées.']}
      else{const p=nz(r,-6,6),s=pick(r,[1,2,3,4,5,6,-1,-4]),ps=sg8(p);q=`(x${ps})^2=${s>0?s*s:-s*s}`;
        if(s<0){sol=[];st=[`$${-s*s}\\lt0$ et un carré n’est jamais négatif.`]}
        else{const x1=s-p,x2=-s-p,m=p<0?`+${-p}`:`-${p}`;sol=[Math.min(x1,x2),Math.max(x1,x2)].map(String);
          st=[`Le nombre $x${ps}$ a pour carré $${s*s}$ : donc $x${ps}=${s}$ ou $x${ps}=-${s}$.`,`$x=${s}${m}=${x1}$ ou $x=-${s}${m}=${x2}$.`]}}
      return li8(n,`Résoudre $${q}$.`,st,`$${S8(sol)}$`)}).join('')},
  sqineq(r){return [...Array(6)].map((_,n)=>{const t=[0,0,1,2,pick(r,[0,1,2]),3][n],op=pick(r,['<','<=','>','>=']),O=OP8[op],strict=op.length===1,low=op[0]==='<';let q,st,S;
      if(t===0){const k=pick(r,[1,4,9,16,25,2,3,5]),s=sqrt8(k);q=`x^2${O}${k}`;
        if(low){S=I8(`-${s}`,!strict,s,!strict);st=[`La parabole est ${strict?'strictement ':''}sous la droite $y=${k}$ entre ses points communs d'abscisses $-${s}$ et $${s}$.`]}
        else{S=`${I8('-\\infty',false,`-${s}`,!strict)}\\cup${I8(s,!strict,'+\\infty',false)}`;st=[`La parabole est au-dessus de la droite $y=${k}$ à gauche de $-${s}$ et à droite de $${s}$.`]}}
      else if(t===1){const k=pick(r,[1,2,3,4,5,.5]),K=dn8(k*k);q=`\\sqrt{x}${O}${dn8(k)}`;
        st=[`$\\sqrt{x}$ n'existe que pour $x\\geq0$, et la racine carrée range les nombres dans le même ordre : il faut $x${O}${pa(dn8(k))}^2=${K}$.`];
        S=low?I8('0',true,K,!strict):I8(K,!strict,'+\\infty',false)}
      else if(t===2){const k=ri(r,1,7);q=`|x|${O}${k}`;
        if(low){S=I8(`-${k}`,!strict,`${k}`,!strict);st=[`$|x|$ est la distance de $x$ à $0$ : elle est ${strict?'strictement inférieure':'inférieure ou égale'} à $${k}$ entre $-${k}$ et $${k}$.`]}
        else{S=`${I8('-\\infty',false,`-${k}`,!strict)}\\cup${I8(`${k}`,!strict,'+\\infty',false)}`;st=[`La distance de $x$ à $0$ dépasse $${k}$ à gauche de $-${k}$ et à droite de $${k}$.`]}}
      else{const k=-pick(r,[1,2,4,9]);q=`x^2${O}${k}`;S=low?'\\varnothing':'\\mathbb{R}';
        st=[low?'Un carré est toujours positif ou nul : il ne peut pas être inférieur à un nombre négatif.':'Un carré est toujours positif ou nul, donc toujours supérieur à un nombre négatif.']}
      return li8(n,`Résoudre $${q}$.`,st,`$S=${S}$`)}).join('')},
  invcube(r){return [...Array(4)].map((_,n)=>{
      if(n%2===0){const a=nz(r,-5,5),b=pick(r,[2,3,4,6,8,12,-6,-4,-12]),D=divisors(Math.abs(b)),c=pick(r,D)*(r()<.5?-1:1);let x0;do{x0=pick(r,D)*(r()<.5?-1:1)}while(x0===c);const k=a+b/x0;
        const fx=`${a}${b<0?'-':'+'}\\dfrac{${Math.abs(b)}}{x}`;
        return li8(n,`$f(x)=${fx}$ pour $x\\neq0$. Calculer l'image de $${c}$, puis l'antécédent de $${k}$.`,
          [`$f(${c})=${a}${b<0?'-':'+'}\\dfrac{${Math.abs(b)}}{${c}}=${a}${sg8(b/c)}=${a+b/c}$.`,`$${fx}=${k}$ donne $\\dfrac{${b}}{x}=${k-a}$, donc $x=\\dfrac{${b}}{${k-a}}=${x0}$.`],`$f(${c})=${a+b/c}$ ; l'antécédent de $${k}$ est $${x0}$.`)}
      const m=pick(r,[1,2,-1,3,-2]),p=nz(r,-9,9),c=nz(r,-3,3),x0=nz(r,-4,4),k=m*x0**3+p,gx=`${mono(m,3)}${sg8(p)}`;
      return li8(n,`$g(x)=${gx}$. Calculer l'image de $${c}$, puis l'antécédent de $${k}$.`,
        [`$g(${c})=${m===1?'':m===-1?'-':m+'\\times'}${pa(String(c))}^3${sg8(p)}=${m*c**3+p}$.`,m===1?`$${gx}=${k}$ donne $x^3=${k-p}$.`:`$${gx}=${k}$ donne $${mono(m,3)}=${k-p}$, puis $x^3=${(k-p)/m}$.`,`Un seul nombre a pour cube $${(k-p)/m}$ : $x=${x0}$.`],`$g(${c})=${m*c**3+p}$ ; l'antécédent de $${k}$ est $${x0}$.`)}).join('')},
  ineq3(r){return [...Array(6)].map((_,n)=>{const op=pick(r,['<','<=','>','>=']),O=OP8[op],strict=op.length===1,low=op[0]==='<';
      if(n%2===0){const c=nz(r,-4,4),k=c**3;
        return li8(n,`Résoudre $x^3${O}${k}$.`,[`$${pa(String(c))}^3=${k}$, et la fonction cube range les nombres dans le même ordre.`,`Donc $x^3${O}${k}$ revient à $x${O}${c}$.`],`$S=${low?I8('-\\infty',false,`${c}`,!strict):I8(`${c}`,!strict,'+\\infty',false)}$`)}
      const k=pick(r,[1,2,4,5,-1,-2,-4,-5]),iv=ft(Fr(1,k));let S,st;
      if(k>0){S=low?`${I8('-\\infty',false,'0',false)}\\cup${I8(iv,!strict,'+\\infty',false)}`:I8('0',false,iv,!strict);
        st=[`Pour $x\\lt0$, $\\frac1x$ est négatif, donc ${low?'toujours inférieur':'jamais supérieur'} à $${k}$.`,`Pour $x\\gt0$, l'hyperbole est ${low?'sous':'au-dessus de'} la droite $y=${k}$ ${low?'après':'avant'} l'abscisse $${iv}$ ($${iv}$ est l'inverse de $${k}$).`]}
      else{S=low?I8(iv,!strict,'0',false):`${I8('-\\infty',false,iv,!strict)}\\cup${I8('0',false,'+\\infty',false)}`;
        st=[`Pour $x\\gt0$, $\\frac1x$ est positif, donc ${low?'jamais inférieur':'toujours supérieur'} à $${k}$.`,`Pour $x\\lt0$, l'hyperbole est ${low?`sous la droite $y=${k}$ entre $${iv}$ et $0$`:`au-dessus de la droite $y=${k}$ avant l'abscisse $${iv}$`} ($${iv}$ est l'inverse de $${k}$).`]}
      st.push('$x=0$ est toujours exclu.');
      return li8(n,`Résoudre $\\dfrac1x${O}${k}$.`,st,`$S=${S}$`)}).join('')},
  qcm8(r){const NOM={paire:'\\text{paire}',impaire:'\\text{impaire}',aucune:'\\text{ni paire ni impaire}'};const Q={
      par(){const{T,kind}=parPoly(r);return{q:`La fonction $f(x)=${msum(T)}$ est :`,ch:[NOM[kind],...Object.keys(NOM).filter(k=>k!==kind).map(k=>NOM[k])],st:['On calcule $f(-x)$ en remplaçant $x$ par $(-x)$, puis on compare à $f(x)$ et à $-f(x)$.']}},
      nsol(){const k=pick(r,[pick(r,[-9,-4,-1]),0,pick(r,[3,9,16,20])]);const T=['\\text{aucune solution}','\\text{une solution}','\\text{deux solutions}'],i=k<0?0:k===0?1:2;
        return{q:`L'équation $x^2=${k}$ a :`,ch:[T[i],...T.filter((_,j)=>j!==i)],st:[k<0?'Un carré n’est jamais négatif.':k===0?'Seul $0$ a pour carré $0$.':`$\\sqrt{${k}}$ et $-\\sqrt{${k}}$.`]}},
      inv(){const a=pick(r,[2,3,4,5,-2,-4,10]);return{q:`L'image de $${a}$ par la fonction inverse est :`,ch:[ft(Fr(1,a)),`${-a}`,ft(Fr(-1,a))],st:[`$\\dfrac{1}{${a}}$.`]}},
      cube(){const v=pick(r,[2,3,4,5,-2,-3,-4]);return{q:`L'antécédent de $${v**3}$ par la fonction cube est :`,ch:[`${v}`,`${-v}`,`${3*v}`],st:[`$${pa(String(v))}^3=${v**3}$, et c'est le seul.`]}},
      dom(){const t=r()<.5;return{q:`La fonction ${t?'racine carrée':'inverse'} est définie sur :`,ch:t?['[0\\,;+\\infty[','\\mathbb{R}','\\mathbb{R}\\setminus\\{0\\}']:['\\mathbb{R}\\setminus\\{0\\}','\\mathbb{R}','[0\\,;+\\infty['],st:[t?'On ne prend pas la racine carrée d’un nombre négatif.':'On ne divise pas par $0$.']}},
      abs(){const a=ri(r,2,9)*(r()<.5?-1:1);return{q:`$|${a}|$ vaut :`,ch:[`${Math.abs(a)}`,`${-Math.abs(a)}`,`${a*a}`],st:['La valeur absolue est une distance à $0$ : elle est toujours positive.']}},
      cmp(){return{q:'Si $0\\lt x\\lt 1$, alors :',ch:['x^2\\lt x','x^2\\gt x','x^2=x'],st:['$x^2-x=x(x-1)$ : $x$ est positif et $x-1$ négatif, donc le produit est négatif.']}},
      sym(){const t=pick(r,['cube','inverse','carré','valeur absolue']),odd=t==='cube'||t==='inverse';
        return{q:`La courbe de la fonction ${t} est symétrique par rapport :`,ch:odd?['\\text{à l’origine du repère}','\\text{à l’axe des ordonnées}','\\text{à l’axe des abscisses}']:['\\text{à l’axe des ordonnées}','\\text{à l’origine du repère}','\\text{à l’axe des abscisses}'],st:[odd?'Elle est impaire.':'Elle est paire.']}}};
    const keys=Object.keys(Q),list=[];let bag=[];while(list.length<8){if(!bag.length)bag=shuffle(r,[...keys]);const x=Q[bag.pop()]();x.ch=x.ch.map(s=>`$${s}$`);if(new Set(x.ch).size===x.ch.length)list.push(x)}
    return qcmRender(r,list)}
});
INIT[8]=root=>{
  const put=(id,h)=>{const d=root.querySelector('#'+id);if(d)d.innerHTML=h};
  const SQ=x=>x*x,RC=x=>x>=0?Math.sqrt(x):NaN,IV=x=>x?1/x:NaN,CU=x=>x**3,AB=Math.abs,ID=x=>x;
  put('pl8a',plot({xmin:-3.5,xmax:3.5,ymin:-2,ymax:4,fns:[{f:x=>x*x/2-1,name:'𝒞f',lx:2.6}],pts:[{x:-2,y:1,label:'A'},{x:2,y:1,label:'A′'}],hl:[1]}));
  put('pl8b',plot({xmin:-3.5,xmax:3.5,ymin:-3,ymax:3,fns:[{f:x=>x**3/4-x/2,name:'𝒞f',lx:2.5}],pts:[{x:2,y:1,label:'B'},{x:-2,y:-1,label:'B′'},{x:0,y:0,col:'var(--ok)'}]}));
  put('pl8c',plot({xmin:-3.5,xmax:3.5,ymin:-2,ymax:6,fns:[{f:SQ,name:'y = x²',lx:-2.3}],hl:[4,-1.5],pts:[{x:-2,y:4},{x:2,y:4},{x:0,y:0,col:'var(--ok)'}]}));
  put('pl8d',plot({xmin:-.5,xmax:4.5,ymin:-.5,ymax:4.5,fns:[{f:ID,col:'var(--mut)',name:'y = x',lx:3.6},{f:SQ,dom:[0,2.2],name:'y = x²',lx:1.55},{f:RC,dom:[0,4.5],col:'var(--red)',name:'y = √x',lx:3.3}],pts:[{x:1,y:1,col:'var(--ok)',label:'(1 ; 1)'}]}));
  put('pl8e',plot({xmin:-4.5,xmax:4.5,ymin:-1,ymax:4.5,fns:[{f:AB,name:'y = |x|',lx:2.6}],pts:[{x:-3,y:3},{x:3,y:3}]}));
  put('pl8f',plot({xmin:-4.5,xmax:4.5,ymin:-4.5,ymax:4.5,fns:[{f:IV,name:'y = 1/x',lx:1.6}],pts:[{x:1,y:1},{x:-1,y:-1}]}));
  put('pl8g',plot({xmin:-3.5,xmax:3.5,ymin:-4,ymax:5,fns:[{f:IV}],hl:[2],bands:[{a:0,b:.5,ca:false,cb:true}],pts:[{x:.5,y:2}]}));
  put('pl8h',plot({xmin:-2.5,xmax:2.5,ymin:-4.5,ymax:4.5,fns:[{f:CU,name:'y = x³',lx:1.3}],pts:[{x:1,y:1},{x:-1,y:-1}]}));
  put('pl8i',plot({xmin:-2.5,xmax:4.5,ymin:-.5,ymax:4.5,fns:[{f:SQ,dom:[-2,1]},{f:IV,dom:[1,4]}],hl:[.25],pts:[{x:-.5,y:.25},{x:.5,y:.25},{x:4,y:.25},{x:1,y:1,col:'var(--ok)'}]}));
  put('pl8j',plot({xmin:-.25,xmax:1.75,ymin:-.25,ymax:3,step:.5,stepy:.5,fns:[{f:ID,col:'var(--mut)',name:'y = x',lx:1.55},{f:SQ,dom:[0,1.7],name:'y = x²',lx:1.45},{f:CU,dom:[0,1.44],col:'var(--red)',name:'y = x³',lx:1.12}],pts:[{x:1,y:1,col:'var(--ok)'}]}));
};
