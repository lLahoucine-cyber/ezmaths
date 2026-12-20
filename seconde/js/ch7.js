/* Chapitre 7 : Notion de fonction */
const frT=f=>f.d===1?String(f.n):ft(f);
const parT=t=>/^-|\\dfrac|\\sqrt/.test(t)?`\\left(${t}\\right)`:t;
function evalP(P,v){return P.reduce((s,c,i)=>{let p=Fr(c);for(let j=0;j<i;j++)p=fM(p,v);return fA(s,p)},Fr(0))}
function substT(P,vt){const L=P.map((c,i)=>[c,i]).reverse().filter(([c])=>c);let s='';
  L.forEach(([c,i],j)=>{const a=Math.abs(c),core=i===0?`${a}`:(a===1?'':`${a}\\times`)+(i===1?parT(vt):`${parT(vt)}^2`);s+=(j===0?(c<0?'-':''):(c<0?'-':'+'))+core});return s}
Object.assign(BUILD,{
  prog(r){return [...Array(4)].map((_,n)=>{let P=[0,1],E='x',comp=false,sq=false;const ops=[];
      for(let i=0,m=ri(r,3,4);i<m;i++){let t=pick(r,['add','sub','mul','mul','sq']);if(t==='sq'&&sq)t='add';
        if(t==='add'){const k=ri(r,1,9);ops.push(['Ajouter',k,(v)=>v+k,`+${k}`]);P=PL.add(P,[k]);E=`${E}+${k}`;comp=true}
        else if(t==='sub'){const k=ri(r,1,9);ops.push(['Soustraire',k,(v)=>v-k,`-${k}`]);P=PL.add(P,[-k]);E=`${E}-${k}`;comp=true}
        else if(t==='mul'){const k=pick(r,[-3,-2,2,3,4,5]);ops.push(['Multiplier par',k,(v)=>v*k]);P=PL.sc(P,k);E=comp?`${k}(${E})`:E==='x'?`${k}x`:`${k}\\times${E}`;comp=false}
        else{sq=true;ops.push(['Élever au carré',null,(v)=>v*v]);P=PL.mul(P,P);E=comp||E!=='x'?`(${E})^2`:'x^2';comp=false}}
      const a=nz(r,-4,6);let v=a;const chain=ops.map(([l,k,f])=>{const w=f(v),t=k===null?`$(${v<0?`(${v})`:v})^2=${w}$`:l==='Multiplier par'?`$${v<0?`(${v})`:v}\\times${pa(String(k))}=${w}$`:l==='Ajouter'?`$${v}+${k}=${w}$`:`$${v}-${k}=${w}$`;v=w;return t});
      const prog=`<ul class="progbox"><li>Choisir un nombre</li>${ops.map(([l,k])=>`<li>${l}${k===null?'':` $${k}$`}</li>`).join('')}</ul>`;
      return `<li class="q"><div class="ql"><span class="lab">${n+1}.</span><span class="nb">${prog}Appliquer le programme à $${a}$, puis donner l'expression $f(x)$ du résultat en partant de $x$.</span></div>${corr([`Avec $${a}$ : `+chain.join(' ; ')+'.',`En partant de $x$, on obtient $f(x)=${E}$.`,`En développant : $f(x)=${pt(P)}$.`],`$f(${a})=${v}$ et $f(x)=${E}$`)}</li>`}).join('')},
  imgc(r){return [...Array(5)].map((_,n)=>{let P;const t=ri(r,0,2);
      if(t===0)P=[nz(r,-9,9),nz(r,-6,6),nz(r,-3,3)];else if(t===1)P=[nz(r,-9,9),nz(r,-5,5)];else P=[nz(r,-6,6),0,pick(r,[1,-1,2])];
      const v=r()<.2?Fr(pick(r,[1,-1,3]),2):Fr(nz(r,-5,5)),vt=frT(v),res=evalP(P,v);
      return `<li class="q"><div class="ql"><span class="lab">${n+1}.</span><span class="nb">$f(x)=${pt(P)}$. Calculer l'image de $${vt}$.</span></div>${corr([`On remplace $x$ par $${vt}$, sans oublier les parenthèses : $f(${vt})=${substT(P,vt)}$.`],`$f(${vt})=${frT(res)}$`)}</li>`}).join('')},
  antc(r){return [...Array(5)].map((_,n)=>{const t=n%3;let st,ccl,q;
      if(t===0){const a=nz(r,-7,7),b=nz(r,-9,9),k=nz(r,-15,15),x=Fr(k-b,a);q=`$f(x)=${msum([[a,1],[b,0]])}$. Trouver le ou les antécédents de $${k}$.`;
        st=[`On cherche $x$ tel que $f(x)=${k}$ : $${msum([[a,1],[b,0]])}=${k}$.`,`$${mono(a,1)}=${k-b}$, donc $x=${rawF(k-b,a)}${simpStep(k-b,a)}$.`];ccl=`Un seul antécédent : $${frT(x)}$.`}
      else if(t===1){const c=nz(r,-6,6),s=pick(r,[pick(r,[1,4,9,16,25,36]),0,-pick(r,[1,4,9]),pick(r,[2,3,5,7])]),k=s+c;q=`$f(x)=x^2${c<0?c:'+'+c}$. Trouver les antécédents de $${k}$.`;
        st=[`$x^2${c<0?c:'+'+c}=${k}$, donc $x^2=${s}$ (chapitre 5).`];
        ccl=s<0?'Aucun antécédent : un carré n’est jamais négatif.':s===0?'Un seul antécédent : $0$.':Number.isInteger(Math.sqrt(s))?`Deux antécédents : $-${Math.sqrt(s)}$ et $${Math.sqrt(s)}$.`:`Deux antécédents : $-\\sqrt{${s}}$ et $\\sqrt{${s}}$.`}
      else{const m=pick(r,[6,8,12,18,24]),k=pick(r,[0,...divisors(m),-2,-3]);q=`$f(x)=\\dfrac{${m}}{x}$ (pour $x\\neq0$). Trouver les antécédents de $${k}$.`;
        st=k===0?[`Un quotient est nul seulement si son numérateur l'est ; or $${m}\\neq0$.`]:[`$\\dfrac{${m}}{x}=${k}$ donne $x=\\dfrac{${m}}{${k}}$.`];ccl=k===0?'Aucun antécédent.':`Un antécédent : $${frT(Fr(m,k))}$.`}
      return `<li class="q"><div class="ql"><span class="lab">${n+1}.</span><span class="nb">${q}</span></div>${corr(st,ccl)}</li>`}).join('')},
  tabread(r){const xs=shuffle(r,[...Array(14).keys()].map(i=>i-5)).slice(0,7).sort((a,b)=>a-b),ys=xs.map(()=>nz(r,-5,9));const j=ri(r,1,6);ys[j]=ys[(j+3)%7];
    const tab=`<div class="scroll"><table class="vtable"><tr><th>$x$</th>${xs.map(x=>`<td>$${x}$</td>`).join('')}</tr><tr><th>$h(x)$</th>${ys.map(y=>`<td>$${y}$</td>`).join('')}</tr></table></div>`;
    const i1=ri(r,0,6),v=ys[j],ants=xs.filter((x,k)=>ys[k]===v),i2=ri(r,0,6),w=ys[i2],aw=xs.filter((x,k)=>ys[k]===w),i3=ri(r,0,6);
    const Q=[[`Quelle est l'image de $${xs[i1]}$ par $h$ ?`,`On lit sous $${xs[i1]}$ : $h(${xs[i1]})=${ys[i1]}$.`],[`Donner tous les antécédents de $${v}$.`,`$${v}$ apparaît ${ants.length} fois dans la ligne du bas : ${ants.map(x=>`$${x}$`).join(' et ')}.`],[`Compléter : $h(\\ldots)=${w}$.`,`$h(${aw[0]})=${w}$`+(aw.length>1?` (ou $h(${aw[1]})=${w}$).`:'.')],[`Compléter : $h:${xs[i3]}\\mapsto\\ldots$`,`$h:${xs[i3]}\\mapsto${ys[i3]}$.`]];
    return `<li class="q"><div class="ql"><span class="nb">Voici un tableau de valeurs d'une fonction $h$.${tab}</span></div></li>`+Q.map(([q,a],i)=>`<li class="q"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">${q}</span></div>${corr([],a)}</li>`).join('')},
  grread(r){return [0,1].map(n=>{const f=randCurve(r),[xs,ys]=f.knots,a=pick(r,xs),cnt={};ys.forEach(y=>cnt[y]=(cnt[y]||0)+1);
      const k=+Object.keys(cnt).sort((u,v)=>cnt[v]-cnt[u])[0],ant=solveK(f,k,-4,6),g={xmin:-4.5,xmax:6.5,ymin:-4,ymax:6,fns:[{f,dom:[-4,6]}]};
      return `<li class="q"><div class="ql"><span class="lab">${n+1}.</span><span class="nb">Courbe de $f$ sur $[-4\\,;6]$ :${plot(g)}Lire l'image de $${a}$, puis les antécédents de $${k}$.</span></div>${corr([`Image : on part de l'abscisse $${a}$, on rejoint la courbe, on lit l'ordonnée.`,`Antécédents : on part de l'ordonnée $${k}$, on rejoint la courbe, on lit les abscisses.`,plot({...g,imgs:[{x:a,y:f(a)}],ants:[{y:k,xs:ant}]})],`$f(${a})=${dc(f(a))}$ ; antécédents de $${k}$ : ${ant.map(x=>`$${Number.isInteger(r1(x))?'':'\\approx'}${dc(x)}$`).join(', ')}.`)}</li>`}).join('')},
  grsolve(r){return [0,1].map(n=>{const f=randCurve(r,-4,6,-3,5),[,ys]=f.knots,k=pick(r,ys.slice(1,-1)),op=pick(r,['>','>=','<','<=']),g={xmin:-4.5,xmax:6.5,ymin:-4,ymax:6,fns:[{f,dom:[-4,6]}]};
      const ant=solveK(f,k,-4,6),L=solveIneqK(f,k,op,-4,6);
      return `<li class="q"><div class="ql"><span class="lab">${n+1}.</span><span class="nb">Courbe de $f$ sur $[-4\\,;6]$ :${plot(g)}Résoudre graphiquement $f(x)=${k}$, puis $f(x)${OPT2(op)}${k}$.</span></div>${corr([`$f(x)=${k}$ : abscisses des points de la courbe d'ordonnée $${k}$ (pointillés verts).`,`$f(x)${OPT2(op)}${k}$ : abscisses des points de la courbe situés ${op[0]==='>'?'au-dessus':'en dessous'} de la droite d'ordonnée $${k}$${op.length>1?', droite comprise':''}. Les bornes sont lues approximativement.`,plot({...g,hl:[k],ants:[{y:k,xs:ant}],bands:L.filter(I=>I.b>I.a)})],`$S=\\{${ant.map(dc).join(R`\,;\,`)}\\}$ et $S=${ivTexD(L)}$`)}</li>`}).join('')},
  ptc(r){return [...Array(6)].map((_,n)=>{const P=[nz(r,-6,6),nz(r,-4,4),pick(r,[1,-1,2])],a=nz(r,-4,4),fa=PL.ev(P,a),t=ri(r,0,3),b=t<2?fa:t===2?fa+pick(r,[-2,-1,1,2]):PL.ev([P[0],-P[1],P[2]],a);
      return qItem(n,`$f(x)=${pt(P)}$. Le point $(${a}\\,;${b})$ est-il sur la courbe de $f$ ?`,b===fa?'oui':'non',[['oui','Oui'],['non','Non']],[`On calcule $f(${a})=${substT(P,String(a))}=${fa}$.`,b===fa?`C'est bien l'ordonnée $${b}$.`:`L'ordonnée du point est $${b}\\neq${fa}$.`],b===fa?'Oui, il est sur la courbe.':'Non, il n’est pas sur la courbe.')}).join('')},
  qcm7(r){const Q={
      voc(){const a=nz(r,-6,9),b=nz(r,-6,9);return{q:`Si $f(${a})=${b}$, alors :`,ch:[`${b}\\text{ est l'image de }${a}`,`${a}\\text{ est l'image de }${b}`,`${b}\\text{ est un antécédent de }${a}`],st:[`$f(\\text{antécédent})=\\text{image}$.`]}},
      sq(){const a=ri(r,2,6),c=nz(r,-5,5);return{q:`L'image de $-${a}$ par $f(x)=x^2${c<0?c:'+'+c}$ est :`,ch:[`${a*a+c}`,`${-a*a+c}`,`${-2*a+c}`],st:[`$(-${a})^2=${a*a}$, puis on ajoute $${c}$.`]}},
      ant(){const a=ri(r,2,9);return{q:`Les antécédents de $${a*a}$ par $f(x)=x^2$ sont :`,ch:[`-${a}\\text{ et }${a}`,`${a}`,`${a**4}`],st:[`$x^2=${a*a}$ a deux solutions.`]}},
      pt(){const a=ri(r,1,5),b=nz(r,-5,5),x=nz(r,-3,3),y=a*x+b,ok=r()<.5;return{q:`Le point $(${x}\\,;${ok?y:y+1})$ est sur la courbe de $f(x)=${msum([[a,1],[b,0]])}$ :`,ch:ok?['\\text{vrai}','\\text{faux}']:['\\text{faux}','\\text{vrai}'],st:[`$f(${x})=${y}$.`]}},
      uni(){return{q:'Un nombre peut avoir, par une fonction :',ch:['\\text{une seule image}','\\text{deux images}','\\text{aucune image s’il est négatif}'],st:['Une fonction associe à chaque nombre de départ un seul nombre. En revanche, un nombre peut avoir plusieurs antécédents.']}}};
    const keys=Object.keys(Q),list=[];let bag=[];while(list.length<8){if(!bag.length)bag=shuffle(r,[...keys]);const x=Q[bag.pop()]();x.ch=x.ch.map(s=>`$${s}$`);if(new Set(x.ch).size===x.ch.length)list.push(x)}
    return qcmRender(r,list)}
});
const OPT2=o=>({'<':R`\lt`,'<=':R`\leq`,'>':R`\gt`,'>=':R`\geq`})[o];
INIT[7]=root=>{
  const F7=x=>4*x-x*x,G7=x=>x*x-2,ID=x=>x,H7=t=>20*t-5*t*t,D7=v=>(v/10)**2;
  const put=(id,h)=>{const d=root.querySelector('#'+id);if(d)d.innerHTML=h};
  put('pl7a',plot({xmin:-1.5,xmax:5.5,ymin:-2,ymax:5,fns:[{f:F7,dom:[-1,5],name:'𝒞f'}]}));
  put('pl7b',plot({xmin:-1.5,xmax:5.5,ymin:-2,ymax:5,fns:[{f:F7,dom:[-1,5]}],imgs:[{x:4,y:0}],ants:[{y:3,xs:[1,3]}],pts:[{x:4,y:0,label:'(4 ; 0)'}]}));
  put('pl7c',plot({xmin:-1.5,xmax:5.5,ymin:-2,ymax:5,fns:[{f:F7,dom:[-1,5]}],hl:[3],fills:[{f:F7,k:3,a:1,b:3}],bands:[{a:1,b:3,ca:false,cb:false}]}));
  put('pl7d',plot({xmin:-3,xmax:3.5,ymin:-3,ymax:5,fns:[{f:G7,name:'𝒞f',lx:-2.4},{f:ID,col:'var(--red)',name:'𝒞g',lx:2.6}],fills:[{f:ID,g:G7,a:-1,b:2,col:'var(--e4)'}],pts:[{x:-1,y:-1},{x:2,y:2}],bands:[{a:-1,b:2,ca:false,cb:false}]}));
  put('pl7e',plot({xmin:-.5,xmax:4.5,ymin:-2,ymax:22,stepy:5,fns:[{f:H7,dom:[0,4]}],ants:[{y:15,xs:[1,3]}]}));
  put('pl7f',plot({xmin:-10,xmax:140,ymin:-10,ymax:180,step:20,stepy:20,fns:[{f:D7,dom:[0,130]}],ants:[{y:64,xs:[80]}]}));
  /* la machine à fonction */
  const M=root.querySelector('#machine');if(!M)return;
  const FN={a:{t:'f(x)=2(x-2)+3',f:x=>2*(x-2)+3,c:x=>`2\\times(${pa(dc(x))}-2)+3`},b:{t:'g(x)=x^2',f:x=>x*x,c:x=>`${pa(dc(x))}^2`},c:{t:'h(x)=20+12x',f:x=>20+12*x,c:x=>`20+12\\times${pa(dc(x))}`},d:{t:'k(x)=\\dfrac{12}{x}',f:x=>x?12/x:NaN,c:x=>`\\dfrac{12}{${pa(dc(x))}}`}};
  const sel=M.querySelector('select'),inp=M.querySelector('input'),out=M.querySelector('.out'),tb=M.querySelector('.mtab'),pl=M.querySelector('.mplot');let pts=[];
  const draw=()=>{const F=FN[sel.value];tb.innerHTML=pts.length?`<table class="vtable"><tr><th>$x$</th>${pts.map(p=>`<td>$${dc(p[0])}$</td>`).join('')}</tr><tr><th>image</th>${pts.map(p=>`<td>$${isNaN(p[1])?'\\times':dc(p[1])}$</td>`).join('')}</tr></table>`:'';
    const ys=pts.map(p=>p[1]).filter(isFinite),xs=pts.map(p=>p[0]);const xmin=Math.min(-5,...xs)-1,xmax=Math.max(5,...xs)+1,yv=[0,...ys,...[xmin,xmax].map(F.f).filter(isFinite)];
    pl.innerHTML=pts.length?plot({xmin,xmax,ymin:Math.max(-30,Math.min(...yv)-1),ymax:Math.min(60,Math.max(...yv)+1),step:xmax-xmin>14?2:1,stepy:Math.max(...yv)-Math.min(...yv)>20?5:1,fns:[{f:F.f,col:'var(--mut)'}],pts:pts.filter(p=>isFinite(p[1])).map(p=>({x:p[0],y:p[1]}))}):'';math(M)};
  const go=()=>{const x=parseFloat(String(inp.value).replace(',','.'));if(isNaN(x)){out.textContent='Écris un nombre, par exemple 3 ou -1,5.';return}const F=FN[sel.value],y=F.f(x);
    out.innerHTML=isNaN(y)?`$${dc(x)}$ n'a pas d'image : on ne peut pas diviser par $0$.`:`$${F.t.split('=')[0].replace('x',dc(x))}=${F.c(x)}=${dc(y)}$`;if(!pts.some(p=>p[0]===x))pts.push([x,y]);pts=pts.sort((a,b)=>a[0]-b[0]).slice(-8);draw()};
  M.querySelector('button').addEventListener('click',go);inp.addEventListener('keydown',e=>{if(e.key==='Enter')go()});
  sel.addEventListener('change',()=>{pts=[];out.textContent='';draw()});
  sel.innerHTML=Object.entries(FN).map(([k,F])=>`<option value="${k}">${F.t.replace('\\dfrac{12}{x}','12/x').replace('^2','²')}</option>`).join('');
};
