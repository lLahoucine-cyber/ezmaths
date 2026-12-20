/* Chapitre 9 : Variations d'une fonction */
const CMP9=[['lt','$\\lt$'],['eq','$=$'],['gt','$\\gt$']],SYM9={lt:'\\lt',eq:'=',gt:'\\gt'};
const cmp9=(a,b)=>Math.abs(a-b)<1e-12?'eq':a<b?'lt':'gt';
const dn9=x=>String(+x.toFixed(4)).replace('.','{,}');
const sg9=b=>b<0?`${b}`:`+${b}`;
const OP9={'<':'\\lt','<=':'\\leq','>':'\\gt','>=':'\\geq'};
const li9=(n,q,st,ccl)=>`<li class="q"><div class="ql"><span class="lab">${n+1}.</span><span class="nb">${q}</span></div>${corr(st,ccl)}</li>`;
const iv9=(a,b)=>`[${a}\\,;${b}]`;
/* expression mx+p avec m, p fractions */
const affT=(m,p)=>{let s='';if(m.n!==0){const a=Math.abs(m.n),c=m.d===1?(a===1?'':`${a}`):`\\frac{${a}}{${m.d}}`;s=(m.n<0?'-':'')+c+'x'}
  if(p.n!==0||!s){const t=ft(p);s+=s?(p.n<0?t:'+'+t):t}return s};
/* courbe à sommets entiers : nk nœuds, sens alternés */
function genVar(r,nk){const xs=[ri(r,-6,-3)];while(xs.length<nk)xs.push(xs[xs.length-1]+ri(r,2,3));
  let up=r()<.5;const ys=[ri(r,-2,3)];
  for(let i=1;i<nk;i++){const p=ys[i-1];ys.push(up?ri(r,p+2,Math.min(5,p+5)):ri(r,Math.max(-4,p-5),p-2));up=!up}
  return{xs,ys,f:spline(xs,ys),dirs:ys.slice(1).map((y,i)=>y>ys[i]?'u':'d')}}
const vtOf=(V,lab)=>varTable(V.xs.map(String),V.ys.map(String),V.dirs,lab);
function varText(V){const inc=[],dec=[];V.dirs.forEach((d,i)=>(d==='u'?inc:dec).push(iv9(V.xs[i],V.xs[i+1])));
  const j=L=>L.join(' et ');return [inc.length?`croissante sur ${j(inc.map(s=>`$${s}$`))}`:'',dec.length?`décroissante sur ${j(dec.map(s=>`$${s}$`))}`:''].filter(Boolean).join(', ')}
function extText(V,a=0,b=V.xs.length-1){const ys=V.ys.slice(a,b+1),xs=V.xs.slice(a,b+1),M=Math.max(...ys),m=Math.min(...ys);
  const at=v=>xs.filter((x,i)=>ys[i]===v).map(x=>`$x=${x}$`).join(' et ');return{M,m,t:`Le maximum est $${M}$, atteint en ${at(M)}. Le minimum est $${m}$, atteint en ${at(m)}.`}}

Object.assign(BUILD,{
  varlire(r){const V=genVar(r,ri(r,4,5)),a=V.xs[0],b=V.xs[V.xs.length-1];
    const pl=plot({xmin:a-1,xmax:b+1,ymin:-5,ymax:6,fns:[{f:V.f,dom:[a,b]}]});
    return li9(0,`${pl}1. Sur quel intervalle $f$ est-elle définie ? &nbsp;2. Donner ses variations. &nbsp;3. Donner ses extremums. &nbsp;4. Dresser son tableau de variations.`,
      [`1. $f$ est définie sur $${iv9(a,b)}$ : on regarde où commence et où finit la courbe.`,`2. $f$ est ${varText(V)}.`,`3. ${extText(V).t}`,'4. Le tableau de variations :',vtOf(V)],'On n’oublie pas les valeurs aux extrémités : ce sont parfois elles, les extremums.')},
  vtq(r){const V=genVar(r,ri(r,4,5)),n=V.xs.length,X=V.xs,Y=V.ys,out=[];
    const OPT=(p,q)=>[['lt',`$f(${p})\\lt f(${q})$`],['gt',`$f(${p})\\gt f(${q})$`],['n','On ne peut pas savoir']];
    /* 1. même intervalle */
    {const i=ri(r,0,n-2),L=X[i+1]-X[i],h=[...Array(2*L+1).keys()].map(k=>X[i]+k/2),s=shuffle(r,h).slice(0,2).sort((u,v)=>u-v),p=dn9(s[0]),q=dn9(s[1]),up=V.dirs[i]==='u';
      out.push(qItem(0,`Comparer $f(${p})$ et $f(${q})$.`,up?'lt':'gt',OPT(p,q),[`$${p}$ et $${q}$ sont dans $${iv9(X[i],X[i+1])}$, où $f$ est ${up?'croissante : elle garde':'décroissante : elle renverse'} l'ordre.`,`$${p}\\lt ${q}$ donc $f(${p})${up?'\\leq':'\\geq'}f(${q})$.`],up?`$f(${p})\\lt f(${q})$`:`$f(${p})\\gt f(${q})$`))}
    /* 2. deux morceaux différents */
    {const i=ri(r,0,n-3),p=dn9(X[i]+.5),q=dn9(X[i+2]-.5);
      out.push(qItem(1,`Comparer $f(${p})$ et $f(${q})$.`,'n',OPT(p,q),[`$${p}$ est dans $${iv9(X[i],X[i+1])}$ et $${q}$ dans $${iv9(X[i+1],X[i+2])}$ : $f$ ${V.dirs[i]==='u'?'monte':'descend'} puis ${V.dirs[i+1]==='u'?'monte':'descend'}.`,`Les deux images sont toutes deux proches de $${Y[i+1]}$ sans qu'on sache laquelle est la plus grande.`],'On ne peut pas savoir.'))}
    /* 3. maximum sur tout l'intervalle, 4. minimum sur un morceau */
    const ex=(k,a,b,isMax)=>{const ys=Y.slice(a,b+1),v=isMax?Math.max(...ys):Math.min(...ys),xv=X[a+ys.indexOf(v)];
      const other=Y.find(y=>y!==v&&y!==xv);const labs=[[`${v}`,'a'],[`${xv}`,'b'],[`${other}`,'c']];
      const uniq=new Set(labs.map(l=>l[0])).size===3?labs:[[`${v}`,'a'],[`${v+(isMax?-1:1)}`,'c']];
      const opts=shuffle(r,uniq.map(([t,k2])=>[k2,`$${t}$`]));
      return qItem(k,`Le ${isMax?'maximum':'minimum'} de $f$ sur $${iv9(X[a],X[b])}$ est :`,'a',opts,[`On cherche la valeur ${isMax?'la plus haute':'la plus basse'} de la ligne des $f(x)$ entre $${X[a]}$ et $${X[b]}$, extrémités comprises.`,`Attention : $${xv}$ est l'abscisse où il est atteint, pas sa valeur.`],`$${v}$, atteint en $x=${xv}$`)};
    out.push(ex(2,0,n-1,r()<.5));const a=ri(r,0,n-3);out.push(ex(3,a,a+2,r()<.5));
    return `<div>${vtOf(V)}</div><ol class="qs">${out.join('')}</ol>`},
  affvar(r){const OPT=[['c','Croissante'],['d','Décroissante'],['k','Constante']];
    return [...Array(6)].map((_,n)=>{const t=n===5&&r()<.6?3:ri(r,0,4);let e,m,p,st0;
      if(t===0){m=Fr(nz(r,-7,7));p=Fr(nz(r,-9,9));e=`${p.n}${m.n<0?m.n:'+'+m.n}x`.replace(/([+-])1x/,'$1x');st0=`On remet dans l'ordre : $f(x)=${affT(m,p)}$.`}
      else if(t===1){m=Fr(nz(r,-7,7));p=Fr(nz(r,-9,9));e=affT(m,p);st0=`$f(x)=${e}$ est déjà sous la forme $mx+p$.`}
      else if(t===2){const a=nz(r,-6,6),b=nz(r,-9,9),c=pick(r,[2,3,4,5]);m=Fr(a,c);p=Fr(b,c);e=`\\dfrac{${msum([[a,1],[b,0]])}}{${c}}`;st0=`On sépare : $f(x)=${affT(m,p)}$.`}
      else if(t===3){m=Fr(0);p=Fr(nz(r,-9,9));e=`${p.n}`;st0=`$f(x)=0x${sg9(p.n)}$.`}
      else{const k=nz(r,-5,5),b=nz(r,-6,6);m=Fr(k);p=Fr(k*b);e=`${coefS(k)}(x${sg9(b)})`;st0=`On développe : $f(x)=${affT(m,p)}$.`}
      const s=m.n>0?'c':m.n<0?'d':'k';
      return qItem(n,`$f(x)=${e}$. La fonction $f$ est :`,s,OPT,[st0,`Le coefficient de $x$ est $m=${ft(m)}$${s==='c'?', positif':s==='d'?', négatif':''}.`],s==='c'?'Croissante.':s==='d'?'Décroissante.':'Constante.')}).join('')},
  afflire(r){return [...Array(2)].map((_,n)=>{const d=pick(r,[1,1,2,3]),k=nz(r,-3,3),m=Fr(k,d);const kk=m.n,dd=m.d,p=ri(r,-3,3);
      const pl=plot({xmin:-5,xmax:5,ymin:-5,ymax:5,fns:[{f:x=>kk/dd*x+p,name:'(d)',lx:3.2}]});
      return li9(n,`${pl}Déterminer l'expression de la fonction affine représentée par $(d)$.`,
        [`La droite coupe l'axe des ordonnées en $${p}$ : $p=${p}$.`,`Depuis le point $(0\\,;${p})$, en avançant de $${dd}$ carreau${dd>1?'x':''} vers la droite, on ${kk>0?'monte':'descend'} de $${Math.abs(kk)}$ : $m=${ft(m)}$.`],`$f(x)=${affT(m,Fr(p))}$`)}).join('')},
  affcalc(r){return [...Array(4)].map((_,n)=>{let x1=ri(r,-5,4),x2;do{x2=ri(r,-4,6)}while(x2===x1);if(x1>x2)[x1,x2]=[x2,x1];
      const y1=ri(r,-8,9),y2=r()<.6?y1+nz(r,-3,3)*(x2-x1):ri(r,-8,9),m=Fr(y2-y1,x2-x1),mx=fM(m,Fr(x1)),p=fS(Fr(y1),mx);
      return li9(n,`$f$ est affine, $f(${x1})=${y1}$ et $f(${x2})=${y2}$. Déterminer $f(x)$.`,
        [`$m=\\dfrac{f(${x2})-f(${x1})}{${x2}-${pa(String(x1))}}=\\dfrac{${y2}-${pa(String(y1))}}{${x2-x1}}=${rawF(y2-y1,x2-x1)}${simpStep(y2-y1,x2-x1)}$.`,
         `Avec $f(${x1})=${y1}$ : $${ft(m)}\\times${pa(String(x1))}+p=${y1}$, soit $${ft(mx)}+p=${y1}$.`,`Donc $p=${y1}-${pa(ft(mx))}=${ft(p)}$.`],`$f(x)=${affT(m,p)}$`)}).join('')},
  refcmp(r){return [...Array(6)].map((_,n)=>{const t=['sq','iv','rc','cu','ab',pick(r,['sq','iv'])][n];let a,b,F,T,I,inc;
      const d1=()=>ri(r,1,60)/10;
      if(t==='sq'){const neg=r()<.6;a=d1();do{b=d1()}while(b===a);if(neg){a=-a;b=-b}F=x=>x*x;T=x=>`${pa(dn9(x))}^2`;I=neg?']-\\infty\\,;0]':'[0\\,;+\\infty[';inc=!neg;}
      else if(t==='iv'){const neg=r()<.4;a=d1();do{b=d1()}while(b===a);if(neg){a=-a;b=-b}F=x=>1/x;T=x=>`\\dfrac{1}{${dn9(x)}}`;I=neg?']-\\infty\\,;0[':']0\\,;+\\infty[';inc=false}
      else if(t==='rc'){a=ri(r,1,99)/pick(r,[10,100]);do{b=ri(r,1,99)/pick(r,[10,100])}while(b===a);F=Math.sqrt;T=x=>`\\sqrt{${dn9(x)}}`;I='[0\\,;+\\infty[';inc=true}
      else if(t==='cu'){a=nz(r,-40,40)/10;do{b=nz(r,-40,40)/10}while(b===a);F=x=>x**3;T=x=>`${pa(dn9(x))}^3`;I='\\mathbb{R}';inc=true}
      else{const neg=r()<.5;a=d1();do{b=d1()}while(b===a);if(neg){a=-a;b=-b}F=Math.abs;T=x=>`|${dn9(x)}|`;I=neg?']-\\infty\\,;0]':'[0\\,;+\\infty[';inc=!neg}
      const c=cmp9(F(a),F(b)),nm={sq:'carré',iv:'inverse',rc:'racine carrée',cu:'cube',ab:'valeur absolue'}[t],o=cmp9(a,b);
      return qItem(n,`Sans calculatrice, comparer $${T(a)}$ et $${T(b)}$.`,c,CMP9,[`$${dn9(a)}$ et $${dn9(b)}$ sont dans $${I}$, où la fonction ${nm} est ${inc?'croissante : elle garde':'décroissante : elle renverse'} l'ordre.`,`$${dn9(a)}${SYM9[o]}${dn9(b)}$.`],`$${T(a)}${SYM9[c]}${T(b)}$`)}).join('')},
  invineq(r){return [...Array(5)].map((_,n)=>{const a=pick(r,[1,2,3,4,5,6,8,10,12]),b=nz(r,-6,6),k=pick(r,[1,2,3,4,5,6]),c=k+b,op=pick(r,['<','<=','>','>=']),O=OP9[op],strict=op.length===1;
      const rev={'<':'>','<=':'>=','>':'<','>=':'<='}[op],R=OP9[rev],q=ft(Fr(a,k)),inv=ft(Fr(k,a));
      const S=op[0]==='<'?`${strict?']':'['}${q}\\,;+\\infty[`:`]0\\,;${q}${strict?'[':']'}`;
      const st=[`$\\dfrac{${a}}{x}${O}${c}${b<0?'+'+(-b):'-'+b}$, soit $\\dfrac{${a}}{x}${O}${k}$.`];
      if(a!==1)st.push(`On divise par $${a}\\gt0$ : $\\dfrac{1}{x}${O}${inv}$.`);
      st.push(`La fonction inverse est décroissante sur $]0\\,;+\\infty[$ : en passant aux inverses, on renverse l'ordre. $x${R}${q}$.`);
      return li9(n,`Résoudre $\\dfrac{${a}}{x}${sg9(b)}${O}${c}$, avec $x\\gt0$.`,st,`$S=${S}$`)}).join('')},
  vtref(r){return [...Array(4)].map((_,n)=>{const t=[0,1,2,ri(r,3,4)][n];let e,D,tab,st;
      if(t===0||t===1){const a=-ri(r,1,4),b=ri(r,1,4),c=nz(r,-6,6),s=t===0?1:-1,v=x=>s*x*x+c;
        e=t===0?`x^2${sg9(c)}`:`${c}-x^2`;D=iv9(a,b);tab=varTable([`${a}`,'0',`${b}`],[`${v(a)}`,`${c}`,`${v(b)}`],t===0?['d','u']:['u','d']);
        st=[t===0?'Ajouter une constante décale la courbe vers le haut ou le bas, sans changer les variations : comme $x^2$, elle descend jusqu’à $0$ puis remonte.':'Le signe moins renverse les variations de $x^2$ : la fonction monte jusqu’à $0$, puis redescend.',`On calcule les valeurs : $f(${a})=${v(a)}$, $f(0)=${c}$, $f(${b})=${v(b)}$.`]}
      else if(t===2){const k=nz(r,-12,12),m=ri(r,1,3),M=m+ri(r,1,4);e=`\\dfrac{${k}}{x}`;D=iv9(m,M);const dec=k>0;
        tab=varTable([`${m}`,`${M}`],[ft(Fr(k,m)),ft(Fr(k,M))],[dec?'d':'u']);
        st=[dec?`$${k}\\gt0$ : comme l'inverse, la fonction est décroissante sur $]0\\,;+\\infty[$.`:`$${k}\\lt0$ : le signe renverse les variations de l'inverse, la fonction est croissante sur $]0\\,;+\\infty[$.`,`$f(${m})=${ft(Fr(k,m))}$ et $f(${M})=${ft(Fr(k,M))}$.`]}
      else if(t===3){const q=ri(r,2,5),c=nz(r,-5,5);e=`\\sqrt{x}${sg9(c)}`;D=iv9(0,q*q);tab=varTable(['0',`${q*q}`],[`${c}`,`${q+c}`],['u']);
        st=['Comme la racine carrée, elle est croissante.',`$f(0)=${c}$ et $f(${q*q})=${q}${sg9(c)}=${q+c}$.`]}
      else{const a=-ri(r,1,5),b=ri(r,1,5),c=nz(r,-5,5);e=`|x|${sg9(c)}`;D=iv9(a,b);tab=varTable([`${a}`,'0',`${b}`],[`${-a+c}`,`${c}`,`${b+c}`],['d','u']);
        st=['Comme la valeur absolue, elle est décroissante sur $]-\\infty\\,;0]$ et croissante sur $[0\\,;+\\infty[$.',`$f(${a})=${-a+c}$, $f(0)=${c}$, $f(${b})=${b+c}$.`]}
      return li9(n,`Dresser le tableau de variations de $f(x)=${e}$ sur $${D}$.`,[...st,tab],'Le tableau est complet : bornes, changement de sens, valeurs.')}).join('')},
  qcm9(r){const Q={
      aff(){const m=Fr(nz(r,-6,6)),p=Fr(nz(r,-9,9)),T=['\\text{croissante}','\\text{décroissante}','\\text{constante}'],i=m.n>0?0:1;return{q:`La fonction $f(x)=${affT(m,p)}$ est :`,ch:[T[i],...T.filter((_,j)=>j!==i)],st:[`Le coefficient de $x$ est $${m.n}$.`]}},
      orig(){const m=nz(r,-5,5),p=nz(r,-6,6);return{q:`La droite d'équation $y=${affT(Fr(m),Fr(p))}$ coupe l'axe des ordonnées au point :`,ch:[`(0\\,;${p})`,`(${p}\\,;0)`,`(0\\,;${m})`],st:['Sur l’axe des ordonnées, $x=0$, donc $y=p$.']}},
      pente(){const m=nz(r,-4,4),p=nz(r,-5,5);return{q:`La droite passant par $(0\\,;${p})$ et $(1\\,;${p+m})$ a pour coefficient directeur :`,ch:[`${m}`,`${p}`,`${p+m}`],st:[`En avançant de $1$, on passe de $${p}$ à $${p+m}$ : $m=${m}$.`]}},
      inv(){return{q:'La fonction inverse est décroissante sur :',ch:[']0\\,;+\\infty[','\\mathbb{R}\\setminus\\{0\\}','\\mathbb{R}'],st:['Elle est décroissante sur chacun des deux intervalles, mais pas sur leur réunion.']}},
      sq(){const a=-ri(r,3,6),b=-ri(r,1,2);return{q:`Si $${a}\\leq x\\leq ${b}$, alors :`,ch:[`${b*b}\\leq x^2\\leq ${a*a}`,`${-a*a}\\leq x^2\\leq ${-b*b}`,`${a*a}\\leq x^2\\leq ${b*b}`],st:['Sur $]-\\infty\\,;0]$, la fonction carré renverse l’ordre.']}},
      incr(){const a=ri(r,0,4),b=ri(r,5,9);return{q:'Si $f$ est croissante sur $[0\\,;10]$, alors :',ch:[`f(${a})\\leq f(${b})`,`f(${a})\\geq f(${b})`,`f(${a})=f(${b})`],st:[`$${a}\\lt ${b}$ et $f$ garde l’ordre.`]}},
      max(){const M=nz(r,-5,9),x=nz(r,-4,6);return{q:`Le maximum de $f$ sur $[-5\\,;7]$ est $${M}$, atteint en $${x}$. Alors :`,ch:[`f(${x})=${M}`,`f(${M})=${x}`,`f(0)\\gt ${M}`],st:['Le maximum est une image : $f(\\text{abscisse})=\\text{maximum}$.']}},
      cube(){const a=nz(r,-6,5),b=a+ri(r,1,3);return{q:`Comparer $${pa(String(a))}^3$ et $${pa(String(b))}^3$ :`,ch:[`${pa(String(a))}^3\\lt ${pa(String(b))}^3`,`${pa(String(a))}^3\\gt ${pa(String(b))}^3`,`${pa(String(a))}^3=${pa(String(b))}^3`],st:['La fonction cube est croissante sur $\\mathbb{R}$.']}}};
    const keys=Object.keys(Q),list=[];let bag=[];while(list.length<8){if(!bag.length)bag=shuffle(r,[...keys]);const x=Q[bag.pop()]();x.ch=x.ch.map(s=>`$${s}$`);if(new Set(x.ch).size===x.ch.length)list.push(x)}
    return qcmRender(r,list)}
});
const coefS=k=>k===1?'':k===-1?'-':`${k}`;
INIT[9]=root=>{
  const put=(id,h)=>{const d=root.querySelector('#'+id);if(d)d.innerHTML=h};
  const R1=spline([-3,-1,2,4],[-1,3,-2,2]);
  put('vt9a',varTable(['-3','-1','2','4'],['-1','3','-2','2'],['u','d','u']));
  const E1=spline([-4,-1,2,5],[1,-3,4,0]);
  put('pl9b',plot({xmin:-5,xmax:6,ymin:-4,ymax:5,fns:[{f:E1,dom:[-4,5],name:'𝒞f',lx:3.2}]}));
  put('vt9b',varTable(['-4','-1','2','5'],['1','-3','4','0'],['d','u','d']));
  put('vt9c',varTable(['-5','-1','2','6'],['2','-4','5','1'],['d','u','d']));
  put('pl9c',plot({xmin:-4.5,xmax:4.5,ymin:-4,ymax:5,fns:[{f:x=>2*x-1,name:'y = 2x − 1',lx:2.1},{f:x=>-x/2+2,col:'var(--red)',name:'y = −x/2 + 2',lx:-3.6}],pts:[{x:0,y:-1},{x:0,y:2,col:'var(--red)'}]}));
  put('pl9d',plot({xmin:-4.5,xmax:5.5,ymin:-4,ymax:5,fns:[{f:x=>-2*x+3,name:'(d₁)',lx:-0.6},{f:x=>2*x/3-1,col:'var(--red)',name:'(d₂)',lx:4.2}]}));
  put('vt9sq',varTable(['-\\infty','0','+\\infty'],['','0',''],['d','u']));
  put('vt9ab',varTable(['-\\infty','0','+\\infty'],['','0',''],['d','u']));
  put('vt9iv',varTable(['-\\infty','0','+\\infty'],['','||',''],['d','d']));
  put('vt9rc',varTable(['0','+\\infty'],['0',''],['u']));
  put('vt9cu',varTable(['-\\infty','0','+\\infty'],['','0',''],['u','u']));
  const H=spline([0,3,5,9,12],[400,900,650,1200,500]);
  put('pl9e',plot({xmin:-.5,xmax:12.5,ymin:0,ymax:1300,stepy:200,fns:[{f:H,dom:[0,12]}]}));
  put('vt9e',varTable(['0','3','5','9','12'],['400','900','650','1\\,200','500'],['u','d','u','d'],'h(d)'));
  put('vt9g',varTable(['-6','-3','1','4'],['1','-2','5','2'],['d','u','d']));
  put('vt9h',varTable(['-4','0','3','6'],['3','-2','4','1'],['d','u','d']));
  put('pl9f',plot({xmin:-.5,xmax:10.5,ymin:-2,ymax:28,stepy:5,fns:[{f:x=>10*x-x*x,dom:[0,10],name:'𝒞A',lx:7.6}],pts:[{x:5,y:25,label:'(5 ; 25)'}]}));
  /* le randonneur */
  const Rd=root.querySelector('#rando');if(!Rd)return;const inp=Rd.querySelector('input'),pl=Rd.querySelector('.rplot'),out=Rd.querySelector('.rout');
  const go=()=>{const x=+inp.value,y=R1(x),up=x<-1||x>2,top=Math.abs(x+1)<.05,bot=Math.abs(x-2)<.05;
    pl.innerHTML=plot({xmin:-3.5,xmax:4.5,ymin:-3,ymax:4,fns:[{f:R1,dom:[-3,-1],col:'var(--ok)'},{f:R1,dom:[-1,2],col:'var(--red)'},{f:R1,dom:[2,4],col:'var(--ok)'}],pts:[{x,y,col:'var(--ink)'}]});
    out.textContent=`x = ${dc(x)}  ·  f(x) ≈ ${dc(y)}  ·  `+(top?'au sommet : c’est le maximum, 3':bot?'au fond du creux : c’est le minimum, −2':up?'ça monte, f est croissante ici':'ça descend, f est décroissante ici')};
  inp.addEventListener('input',go);go();
};
