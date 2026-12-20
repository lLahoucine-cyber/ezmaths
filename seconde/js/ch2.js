/* Chapitre 2 : Nombres entiers */
Object.assign(BUILD,{
  mdvf(r){const out=[];for(let i=0;i<8;i++){const b=ri(r,2,15),k=ri(r,2,15),t=r()<.5,a=t?b*k:b*k+ri(r,1,b-1),q=Math.floor(a/b);
      const ph=[`$${a}$ est un multiple de $${b}$.`,`$${b}$ est un diviseur de $${a}$.`,`$${b}$ divise $${a}$.`,`$${a}$ est divisible par $${b}$.`][ri(r,0,3)];
      out.push(qItem(i,ph,t?'vrai':'faux',VF,[t?R`$${a}=${k}\times${b}$, avec $k=${k}$ entier.`:R`$${b}\times${q}=${b*q}$ et $${b}\times${q+1}=${b*(q+1)}$ : $${a}$ est entre les deux, donc aucun entier $k$ ne vérifie $${a}=k\times${b}$.`],t?'VRAI':'FAUX'))}
    return out.join('')},
  divs(r){const out=[];const ns=shuffle(r,[24,28,30,36,40,42,45,48,54,56,60,63,64,72,75,80,84,90,96,100,108,120,126,144,150,180]).slice(0,3);
    ns.forEach((n,i)=>{const D=divisors(n),pairs=D.filter(d=>d*d<=n).map(d=>`${d}\\times${n/d}`);
      out.push(`<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">Dresser la liste des diviseurs de $${n}$.</span></div>${corr([`On cherche les produits égaux à $${n}$ : $${pairs.join(R`\;;\;`)}$.`,`On s'arrête là : le facteur suivant dépasserait $\\sqrt{${n}}\\approx${trunc(Math.sqrt(n),1)}$.`],`Diviseurs de $${n}$ : $${D.join(R`,\ `)}$ (${D.length} diviseurs).`)}</li>`)});
    const b=ri(r,7,25),m=ri(r,5,30)*10,M=m+b*ri(r,4,7),L=[];for(let x=Math.ceil(m/b)*b;x<=M;x+=b)L.push(x);
    out.push(`<li class="q"><div class="ql"><span class="lab">4.</span><span class="nb">Dresser la liste des multiples de $${b}$ compris entre $${m}$ et $${M}$.</span></div>${corr([R`$${b}\times${L[0]/b-1}=${L[0]-b}$ est trop petit, et $${b}\times${L[0]/b}=${L[0]}$ convient : c'est le premier.`,`On ajoute ensuite $${b}$ à chaque fois, sans dépasser $${M}$.`],`$${L.join(R`,\ `)}$`)}</li>`);
    return out.join('')},
  demo(r){const items=[];
    const p=pick(r,[3,5,7]),T=p*(p-1)/2,terms=[...Array(p).keys()].map(j=>j?`n+${j}`:'n');
    items.push([`Montrer que la somme de $${p}$ entiers consécutifs est un multiple de $${p}$.`,[`Les entiers s'écrivent $${terms.join(R`,\ `)}$, avec $n$ entier.`,`$S=${p}n+(${[...Array(p-1).keys()].map(j=>j+1).join('+')})=${p}n+${T}=${p}(n+${T/p})$.`],`$S=${p}\\times k$ avec $k=n+${T/p}$ entier : c'est un multiple de $${p}$.`]);
    for(let j=0;j<2;j++){const d=ri(r,2,9),a=d*ri(r,2,6),b=d*ri(r,1,9);
      items.push([`Montrer que, pour tout entier $n$, $${a}n+${b}$ est un multiple de $${d}$.`,[`$${a}=${d}\\times${a/d}$ et $${b}=${d}\\times${b/d}$.`,`Donc $${a}n+${b}=${d}\\times${a/d}n+${d}\\times${b/d}=${d}(${a/d}n+${b/d})$.`],`$${a}n+${b}=${d}\\times k$ avec $k=${a/d}n+${b/d}$ entier.`])}
    const d=pick(r,[7,9,11,12,13,15,17]),A=d*100*ri(r,1,9),B=d*ri(r,2,9),N=A+B;
    items.push([`Sans poser la division, montrer que $${big(N)}$ est un multiple de $${d}$.`,[`On découpe : $${big(N)}=${big(A)}+${B}$.`,`$${big(A)}=${d}\\times${A/d}$ et $${B}=${d}\\times${B/d}$ : ce sont deux multiples de $${d}$.`],`La somme de deux multiples de $${d}$ est un multiple de $${d}$ : $${big(N)}=${d}\\times${N/d}$.`]);
    return shuffle(r,items).map((x,i)=>`<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">${x[0]}</span></div>${corr(x[1],x[2])}</li>`).join('')},
  pargrand(r){return [...Array(6)].map((_,i)=>{const x=bigPar(r);return qItem(i,`Quelle est la parité de $${x.e}$ ?`,x.ans,PI,x.st,`$${x.e}$ est ${x.ans}.`)}).join('')},
  park(r){return [...Array(6)].map((_,i)=>{const x=kExpr(r);return qItem(i,`$${x.e}$`,x.ans,[['pair','Toujours pair'],['impair','Toujours impair'],['dep','Ça dépend de $k$']],x.st,x.ans==='dep'?`$${x.e}$ peut être pair ou impair.`:`$${x.e}$ est toujours ${x.ans}.`)}).join('')},
  parn(r){return [...Array(6)].map((_,i)=>{const odd=r()<.6,t=ri(r,0,4),a=ri(r,2,9),b=ri(r,1,9),pn=odd?1:0,w=odd?'impair':'pair';let e,res,st;
      if(t===0){e='n^2';res=pn;st=[`${w} × ${w} donne ${w}.`]}
      else if(t===1){e=`${a}n+${b}`;const pa=(a%2)*pn;res=(pa+b)%2;st=[`$${a}n$ : ${a%2?`impair × ${w}`:'pair × un entier'} donne ${pa?'impair':'pair'}.`,`On ajoute $${b}$, ${par(b)} : ${pa?'impair':'pair'} + ${par(b)} donne ${res?'impair':'pair'}.`]}
      else if(t===2){e=`n^2+${b}`;res=(pn+b)%2;st=[`$n^2$ est ${w}.`,`${w} + ${par(b)} donne ${res?'impair':'pair'}.`]}
      else if(t===3){e='n(n+1)';res=0;st=[`$n$ et $n+1$ sont consécutifs : l'un des deux est pair, donc le produit est pair.`]}
      else{e=`${a}n^2+${b}`;const pa=(a%2)*pn;res=(pa+b)%2;st=[`$n^2$ est ${w}, et $${a}n^2$ est ${pa?'impair':'pair'}.`,`On ajoute $${b}$, ${par(b)} : le total est ${res?'impair':'pair'}.`]}
      return qItem(i,`Si $n$ est ${w}, $${e}$ est :`,res?'impair':'pair',PI,st,`$${e}$ est ${res?'impair':'pair'}.`)}).join('')},
  prem(r){return [...Array(6)].map((_,i)=>{const n=r()<.5?pick(r,PRIMES.filter(p=>p>30&&p<400)):trapComposite(r),{st,prime}=primeSteps(n);
      return qItem(i,`$${n}$`,prime?'oui':'non',[['oui','Premier'],['non','Pas premier']],st,prime?`$${n}$ est premier.`:`$${n}$ n'est pas premier.`)}).join('')},
  decomp(r){return [...Array(4)].map((_,i)=>{const n=randDecomp(r),f=pf(n);
      return `<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">Décomposer $${big(n)}$ en produit de facteurs premiers.</span></div>${corr([`On divise par $2$ tant que c'est possible, puis par $3$, $5$, $7$…`,ladder(n),`$${n}=${f.join(R`\times `)}$`],`$${big(n)}=${powTex(f)}$`)}</li>`}).join('')},
  frac(r){return [...Array(4)].map((_,i)=>{const{N,D,a,b}=fracPair(r);
      return `<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">Rendre irréductible $\\dfrac{${N}}{${D}}$.</span></div>${corr([`<div class="ladders">${ladder(N)}${ladder(D)}</div>`,`$${N}=${powTex(pf(N))}$ et $${D}=${powTex(pf(D))}$.`,`$${cancelTex(N,D)}$`,`Il ne reste aucun facteur commun : $${a}$ et $${b}$ n'ont que $1$ comme diviseur commun.`],`$\\dfrac{${N}}{${D}}=\\dfrac{${a}}{${b}}$`)}</li>`}).join('')},
  qcm2(r){const Q={
      mult(){const b=ri(r,6,19),k=ri(r,4,20),good=b*k;return{q:`Lequel de ces nombres est un multiple de $${b}$ ?`,ch:[good,good+ri(r,1,b-1),good+b+ri(r,1,b-1)].map(v=>`$${v}$`),st:[R`$${good}=${k}\times${b}$.`]}},
      ndiv(){const n=pick(r,[12,18,20,24,28,30,36,40,45,48,60,72]),c=divisors(n).length;return{q:`Combien de diviseurs positifs a $${n}$ ?`,ch:[c,c-1,c+2].map(v=>`$${v}$`),st:[`Diviseurs de $${n}$ : $${divisors(n).join(R`,\ `)}$.`]}},
      par(){const x=bigPar(r);return{q:`Quelle est la parité de $${x.e}$ ?`,ch:x.ans==='pair'?['Pair','Impair']:['Impair','Pair'],st:x.st}},
      kx(){const x=kExpr(r),L={pair:'Toujours pair',impair:'Toujours impair',dep:'Ça dépend de $k$'};return{q:`$k$ est un entier. Le nombre $${x.e}$ est :`,ch:[L[x.ans],...Object.keys(L).filter(k=>k!==x.ans).map(k=>L[k])],st:x.st}},
      prime(){const p=pick(r,PRIMES.filter(p=>p>40&&p<300));let c1,c2;do{c1=trapComposite(r);c2=trapComposite(r)}while(c1===c2);return{q:'Lequel de ces nombres est premier ?',ch:[p,c1,c2].map(v=>`$${v}$`),st:[...primeSteps(p).st,`$${c1}=${pf(c1).join(R`\times `)}$ et $${c2}=${pf(c2).join(R`\times `)}$.`]}},
      dec(){let n;do{n=randDecomp(r,60,2000)}while(!pf(n).some((p,i,a)=>a.indexOf(p)!==i));const f=pf(n),good=powTex(f);
        const p=f.find((x,i,a)=>a.indexOf(x)!==i),rest=[...f];rest.splice(rest.indexOf(p),2);const wrong1=[`${p*p}`,...rest.map(String)].join(R`\times `);
        const wf=[...f];wf.splice(wf.indexOf(p),1);const wrong2=powTex(wf);
        return{q:`La décomposition de $${n}$ en facteurs premiers est :`,ch:[good,wrong1,wrong2].map(s=>`$${s}$`),st:[ladder(n),`$${p*p}$ n'est pas premier, et une décomposition doit redonner exactement $${n}$.`]}},
      fr(){const{N,D,a,b}=fracPair(r),g=N/a,p=pf(g)[0];return{q:`La forme irréductible de $\\dfrac{${N}}{${D}}$ est :`,ch:[R`\dfrac{${a}}{${b}}`,g===p?R`\dfrac{${a+1}}{${b}}`:R`\dfrac{${N/p}}{${D/p}}`,R`\dfrac{${b}}{${a}}`].map(s=>`$${s}$`),st:[`$${cancelTex(N,D)}=\\dfrac{${a}}{${b}}$`]}}};
    const keys=Object.keys(Q),list=[];let bag=[];while(list.length<8){if(!bag.length)bag=shuffle(r,[...keys]);list.push(Q[bag.pop()]())}
    return qcmRender(r,list)}
});
INIT[2]=root=>root.querySelectorAll('[data-ladders]').forEach(d=>d.innerHTML=d.dataset.ladders.split(',').map(Number).map(ladder).join(''));
