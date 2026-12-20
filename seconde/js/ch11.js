/* Chapitre 11 : Vecteurs et repérage */
const C11=(x,y)=>`\\begin{pmatrix}${x}\\\\${y}\\end{pmatrix}`;
const P11=(N,p)=>`${N}(${d11(p[0])}\\,;${d11(p[1])})`;
const d11=x=>String(+(+x).toFixed(4)).replace('.','{,}');
const pa11=x=>x<0?`(${d11(x)})`:d11(x);
const rad11=n=>{if(n===0)return'0';let a=1,b=n;for(let k=Math.floor(Math.sqrt(n));k>1;k--)if(n%(k*k)===0){a=k;b=n/(k*k);break}return b===1?`${a}`:a===1?`\\sqrt{${b}}`:`${a}\\sqrt{${b}}`};
const rP11=(r,m=6)=>[ri(r,-m,m),ri(r,-m,m)];
const li11=(n,q,st,ccl)=>`<li class="q"><div class="ql"><span class="lab">${n+1}.</span><span class="nb">${q}</span></div>${corr(st,ccl)}</li>`;
const dv11=(A,B)=>[B[0]-A[0],B[1]-A[1]],det11=(u,v)=>u[0]*v[1]-u[1]*v[0];
const subT=(A,B,i)=>`${d11(B[i])}-${pa11(A[i])}`;
const detT=(u,v)=>`${pa11(u[0])}\\times${pa11(v[1])}-${pa11(u[1])}\\times${pa11(v[0])}`;
const kU=(k,x)=>(k===1?'':k===-1?'-':`${k}`)+x;

Object.assign(BUILD,{
  coordlire(r){return [0,1,2].map(n=>{let u,S;do{u=[ri(r,-4,4),ri(r,-3,3)];S=[ri(r,0,10),ri(r,0,8)]}while(!u[0]||!u[1]||Math.abs(u[0])===Math.abs(u[1])||S[0]+u[0]<0||S[0]+u[0]>10||S[1]+u[1]<0||S[1]+u[1]>8);
      const fig=vfig({w:10,h:8,cell:28,ax:[4,4],vecs:[{a:S,b:[S[0]+u[0],S[1]+u[1]],l:'u'}]});
      const O=[['a',C11(u[0],u[1])],['b',C11(u[1],u[0])],['c',C11(-u[0],u[1])],['d',C11(u[0],-u[1])]];
      return qItem(n,`${fig}Quelles sont les coordonnées de $\\vec u$ ?`,'a',shuffle(r,O).map(([k,t])=>[k,`$${t}$`]),
        [`Du départ à l'arrivée : ${Math.abs(u[0])} ${u[0]>0?'vers la droite':'vers la gauche'} et ${Math.abs(u[1])} ${u[1]>0?'vers le haut':'vers le bas'}.`,'L’abscisse (horizontale) se place en haut de la colonne, l’ordonnée (verticale) en bas ; un déplacement vers la gauche ou le bas est négatif.'],`$\\vec u${C11(u[0],u[1])}$`)}).join('')},
  coordAB(r){return [...Array(5)].map((_,n)=>{let A,B;do{A=rP11(r);B=rP11(r)}while(A[0]===B[0]&&A[1]===B[1]);const[X,Y]=shuffle(r,'ABCDEFGHKMN'.split('')).slice(0,2),d=dv11(A,B);
      return li11(n,`$${P11(X,A)}$ et $${P11(Y,B)}$. Calculer les coordonnées de $\\overrightarrow{${X}${Y}}$.`,[`L'arrivée moins le départ : $\\overrightarrow{${X}${Y}}${C11(subT(A,B,0),subT(A,B,1))}$.`],`$\\overrightarrow{${X}${Y}}${C11(d[0],d[1])}$`)}).join('')},
  coordops(r){return [...Array(5)].map((_,n)=>{const u=rP11(r,5),v=rP11(r,5),k=pick(r,[2,3,-1,-2,4]),m=pick(r,[1,2,-1,-3,3]);
      const res=[k*u[0]+m*v[0],k*u[1]+m*v[1]],e=`${kU(k,'\\vec u')}${m>0?'+':''}${kU(m,'\\vec v')}`;
      return li11(n,`$\\vec u${C11(u[0],u[1])}$ et $\\vec v${C11(v[0],v[1])}$. Calculer les coordonnées de $${e}$.`,
        [`$${kU(k,'\\vec u')}${C11(k*u[0],k*u[1])}$ et $${kU(m,'\\vec v')}${C11(m*v[0],m*v[1])}$.`,`On additionne ligne par ligne : $${C11(`${k*u[0]}+${pa11(m*v[0])}`,`${k*u[1]}+${pa11(m*v[1])}`)}$.`],`$${e}${C11(res[0],res[1])}$`)}).join('')},
  paraD(r){return [...Array(4)].map((_,n)=>{let A,B,C;do{A=rP11(r,5);B=rP11(r,5);C=rP11(r,5)}while(det11(dv11(A,B),dv11(A,C))===0);
      const t=ri(r,0,2),name=['ABCD','ABDC','ACBD'][t];let D,eq,lhs,rhs;
      if(t===0){D=[A[0]+C[0]-B[0],A[1]+C[1]-B[1]];lhs='\\overrightarrow{AB}';rhs='\\overrightarrow{DC}'}
      else if(t===1){D=[C[0]+B[0]-A[0],C[1]+B[1]-A[1]];lhs='\\overrightarrow{AB}';rhs='\\overrightarrow{CD}'}
      else{D=[A[0]+B[0]-C[0],A[1]+B[1]-C[1]];lhs='\\overrightarrow{AC}';rhs='\\overrightarrow{DB}'}
      const v=t===2?dv11(A,C):dv11(A,B),R=t===0?C:t===1?C:B,
        rT=t===0?C11(`${d11(C[0])}-x`,`${d11(C[1])}-y`):t===1?C11(`x-${pa11(C[0])}`,`y-${pa11(C[1])}`):C11(`${d11(B[0])}-x`,`${d11(B[1])}-y`);
      return li11(n,`$${P11('A',A)}$, $${P11('B',B)}$, $${P11('C',C)}$. Déterminer $D$ pour que $${name}$ soit un parallélogramme.`,
        [`$${name}$ est un parallélogramme si et seulement si $${lhs}=${rhs}$ (les sommets se lisent dans l'ordre du tour). On note $D(x\\,;y)$.`,`$${lhs}${C11(v[0],v[1])}$ et $${rhs}${rT}$.`,`On égalise ligne par ligne et on résout : $x=${D[0]}$ et $y=${D[1]}$.`],`$${P11('D',D)}$`)}).join('')},
  detcol(r){return [...Array(5)].map((_,n)=>{const yes=r()<.5;let u,v;do{u=rP11(r,6);if(yes){const k=pick(r,[2,-2,3,-1,.5,-1.5]);v=[k*u[0],k*u[1]]}else{v=rP11(r,8)}}while(!u[0]&&!u[1]||(!v[0]&&!v[1])||!Number.isInteger(v[0])||!Number.isInteger(v[1])||(det11(u,v)===0)!==yes);
      const D=det11(u,v);
      return qItem(n,`$\\vec u${C11(u[0],u[1])}$ et $\\vec v${C11(v[0],v[1])}$ sont-ils colinéaires ?`,yes?'oui':'non',[['oui','Oui'],['non','Non']],
        [`$\\det(\\vec u,\\vec v)=${detT(u,v)}=${u[0]*v[1]}-${pa11(u[1]*v[0])}=${D}$.`],D===0?'Le déterminant est nul : colinéaires.':`Le déterminant vaut $${D}\\neq0$ : pas colinéaires.`)}).join('')},
  paral(r){return [...Array(4)].map((_,n)=>{const al=n%2===1,yes=r()<.5;let A,B,C,D;
      for(;;){A=rP11(r,5);B=rP11(r,5);const ab=dv11(A,B);if(!ab[0]&&!ab[1])continue;const k=pick(r,[2,-1,3,-2]);
        if(al){C=[A[0]+k*ab[0],A[1]+k*ab[1]];if(!yes)C[ri(r,0,1)]+=pick(r,[-1,1]);if(Math.abs(C[0])>12||Math.abs(C[1])>12)continue;if((det11(ab,dv11(A,C))===0)===yes&&(C[0]!==A[0]||C[1]!==A[1]))break}
        else{C=rP11(r,5);D=[C[0]+k*ab[0],C[1]+k*ab[1]];if(!yes)D[ri(r,0,1)]+=pick(r,[-1,1]);if(Math.abs(D[0])>12||Math.abs(D[1])>12)continue;const cd=dv11(C,D);if((cd[0]||cd[1])&&(det11(ab,cd)===0)===yes&&det11(ab,dv11(A,C))!==0)break}}
      const ab=dv11(A,B);
      if(al){const ac=dv11(A,C),Dt=det11(ab,ac);return qItem(n,`$${P11('A',A)}$, $${P11('B',B)}$, $${P11('C',C)}$. Les points $A$, $B$, $C$ sont-ils alignés ?`,yes?'oui':'non',[['oui','Oui'],['non','Non']],
        [`$\\overrightarrow{AB}${C11(ab[0],ab[1])}$ et $\\overrightarrow{AC}${C11(ac[0],ac[1])}$.`,`$\\det(\\overrightarrow{AB},\\overrightarrow{AC})=${detT(ab,ac)}=${Dt}$.`],Dt===0?'Déterminant nul : les points sont alignés.':'Déterminant non nul : les points ne sont pas alignés.')}
      const cd=dv11(C,D),Dt=det11(ab,cd);return qItem(n,`$${P11('A',A)}$, $${P11('B',B)}$, $${P11('C',C)}$, $${P11('D',D)}$. Les droites $(AB)$ et $(CD)$ sont-elles parallèles ?`,yes?'oui':'non',[['oui','Oui'],['non','Non']],
        [`$\\overrightarrow{AB}${C11(ab[0],ab[1])}$ et $\\overrightarrow{CD}${C11(cd[0],cd[1])}$.`,`$\\det(\\overrightarrow{AB},\\overrightarrow{CD})=${detT(ab,cd)}=${Dt}$.`],Dt===0?'Déterminant nul : les droites sont parallèles.':'Déterminant non nul : les droites sont sécantes.')}).join('')},
  findk(r){return [...Array(4)].map((_,n)=>{const a=nz(r,-6,6),b=nz(r,-6,6),c=nz(r,-8,8),top=r()<.5;
      /* u(m;a), v(b;c) ou u(a;m), v(b;c) */
      const m=top?Fr(a*b,c):Fr(a*c,b);
      const U=top?C11('m',a):C11(a,'m'),st=top?[`$\\det(\\vec u,\\vec v)=m\\times${pa11(c)}-${pa11(a)}\\times${pa11(b)}=${kU(c,'m')}${(-a*b)<0?'':'+'}${-a*b}$.`,`Il est nul si et seulement si $${kU(c,'m')}=${a*b}$.`]
        :[`$\\det(\\vec u,\\vec v)=${pa11(a)}\\times${pa11(c)}-m\\times${pa11(b)}=${a*c}${-b<0?'':'+'}${kU(-b,'m').replace(/^-$/,'-m')}$.`,`Il est nul si et seulement si $${kU(b,'m')}=${a*c}$.`];
      return li11(n,`Trouver $m$ pour que $\\vec u${U}$ et $\\vec v${C11(b,c)}$ soient colinéaires.`,st,`$m=${ft(m)}$`)}).join('')},
  milieu(r){return [...Array(5)].map((_,n)=>{const A=rP11(r,7),B=rP11(r,7),[X,Y]=shuffle(r,'ABCDEFGHKMN'.split('')).slice(0,2),M=[(A[0]+B[0])/2,(A[1]+B[1])/2];
      return li11(n,`$${P11(X,A)}$ et $${P11(Y,B)}$. Coordonnées du milieu $I$ de $[${X}${Y}]$ ?`,[`$x_I=\\dfrac{${d11(A[0])}+${pa11(B[0])}}{2}=${d11(M[0])}$ et $y_I=\\dfrac{${d11(A[1])}+${pa11(B[1])}}{2}=${d11(M[1])}$.`],`$${P11('I',M)}$`)}).join('')},
  dist(r){return [...Array(5)].map((_,n)=>{let A,B;do{A=rP11(r,6);B=rP11(r,6)}while(A[0]===B[0]&&A[1]===B[1]);const[X,Y]=shuffle(r,'ABCDEFGHKMN'.split('')).slice(0,2),d=dv11(A,B),s=d[0]**2+d[1]**2;
      return li11(n,`Repère orthonormé : $${P11(X,A)}$ et $${P11(Y,B)}$. Calculer $${X}${Y}$.`,
        [`$${X}${Y}=\\sqrt{(${subT(A,B,0)})^2+(${subT(A,B,1)})^2}=\\sqrt{${pa11(d[0])}^2+${pa11(d[1])}^2}=\\sqrt{${s}}$.`,...(rad11(s)!==`\\sqrt{${s}}`?[`On simplifie : $\\sqrt{${s}}=${rad11(s)}$.`]:[])],`$${X}${Y}=${rad11(s)}$`)}).join('')},
  nature(r){const OPT=[['r','Rectangle'],['i','Isocèle'],['ri','Rectangle et isocèle'],['q','Ni l’un ni l’autre']];
    return shuffle(r,['r','i','ri','q',pick(r,['r','i','ri','q'])]).map((t,n)=>{let V;
      for(;;){const A=rP11(r,3);let u;do{u=[ri(r,-3,3),ri(r,-3,3)]}while(!u[0]||!u[1]);
        if(t==='r'){const k=pick(r,[2,-2]);V=[A,[A[0]+u[0],A[1]+u[1]],[A[0]-k*u[1],A[1]+k*u[0]]]}
        else if(t==='ri')V=[A,[A[0]+u[0],A[1]+u[1]],[A[0]-u[1],A[1]+u[0]]];
        else if(t==='i'){if(Math.abs(u[0])===Math.abs(u[1]))continue;V=[A,[A[0]+u[0],A[1]+u[1]],[A[0]+u[1],A[1]+u[0]]]}
        else V=[A,rP11(r,5),rP11(r,5)];
        const L=[[0,1],[1,2],[0,2]].map(([i,j])=>dv11(V[i],V[j])).map(d=>d[0]**2+d[1]**2);if(L.some(x=>!x)||det11(dv11(V[0],V[1]),dv11(V[0],V[2]))===0)continue;
        const s=[...L].sort((a,b)=>a-b),rect=s[0]+s[1]===s[2],iso=L[0]===L[1]||L[1]===L[2]||L[0]===L[2],got=rect&&iso?'ri':rect?'r':iso?'i':'q';if(got===t)break}
      const N=shuffle(r,['A','B','C']),pts=V.map((p,i)=>P11(N[i],p)),sq=[[0,1],[1,2],[0,2]].map(([i,j])=>{const d=dv11(V[i],V[j]);return[`${N[i]}${N[j]}`,d,d[0]**2+d[1]**2]});
      const L=sq.map(x=>x[2]),s=[...sq].sort((a,b)=>a[2]-b[2]),rect=s[0][2]+s[1][2]===s[2][2],iso=L[0]===L[1]||L[1]===L[2]||L[0]===L[2];
      const st=[`$${sq.map(([nm,d,v])=>`${nm}^2=${pa11(d[0])}^2+${pa11(d[1])}^2=${v}`).join('$, $')}$.`,
        rect?`$${s[0][0]}^2+${s[1][0]}^2=${s[0][2]}+${s[1][2]}=${s[2][2]}=${s[2][0]}^2$ : par la réciproque de Pythagore, le triangle est rectangle.`:`$${s[0][2]}+${s[1][2]}=${s[0][2]+s[1][2]}\\neq${s[2][2]}$ : il n'est pas rectangle.`,
        iso?'Deux côtés ont la même longueur : il est isocèle.':'Les trois longueurs sont différentes : il n’est pas isocèle.'];
      return qItem(n,`Repère orthonormé : $${pts.join('$, $')}$. Le triangle est :`,t,OPT,st,{r:'Rectangle.',i:'Isocèle.',ri:'Rectangle et isocèle.',q:'Ni rectangle ni isocèle.'}[t])}).join('')},
  qcm11(r){const Q={
      ab(){const A=rP11(r,5),B=rP11(r,5),d=dv11(A,B);return{q:`$${P11('A',A)}$ et $${P11('B',B)}$. Alors $\\overrightarrow{AB}$ a pour coordonnées :`,ch:[C11(d[0],d[1]),C11(-d[0],-d[1]),C11(d[1],d[0])],st:['L’arrivée moins le départ.']}},
      mil(){const A=rP11(r,5),B=rP11(r,5);return{q:`Le milieu de $[AB]$, avec $${P11('A',A)}$ et $${P11('B',B)}$, est :`,ch:[`(${d11((A[0]+B[0])/2)}\\,;${d11((A[1]+B[1])/2)})`,`(${d11((B[0]-A[0])/2)}\\,;${d11((B[1]-A[1])/2)})`,`(${A[0]+B[0]}\\,;${A[1]+B[1]})`],st:['La moyenne des coordonnées.']}},
      norm(){const T=pick(r,[[3,4,5],[6,8,10],[5,12,13],[8,6,10]]);return{q:`Dans un repère orthonormé, la norme de $\\vec u${C11(T[0],-T[1])}$ vaut :`,ch:[`${T[2]}`,`${T[0]+T[1]}`,`${T[2]*T[2]}`],st:[`$\\sqrt{${T[0]}^2+${T[1]}^2}=${T[2]}$.`]}},
      det(){const u=rP11(r,5),v=rP11(r,5);return{q:`$\\det\\left(${C11(u[0],u[1])},${C11(v[0],v[1])}\\right)=$`,ch:[`${det11(u,v)}`,`${u[0]*v[0]-u[1]*v[1]}`,`${u[1]*v[0]-u[0]*v[1]}`],st:['$xy\'-yx\'$ : diagonale descendante moins diagonale montante.']}},
      col(){const u=[nz(r,-4,4),nz(r,-4,4)];return{q:`Lequel de ces vecteurs est colinéaire à $\\vec u${C11(u[0],u[1])}$ ?`,ch:[C11(-2*u[0],-2*u[1]),C11(2*u[0],-2*u[1]),C11(u[1],u[0])],st:['Ses coordonnées doivent être proportionnelles à celles de $\\vec u$.']}},
      ku(){const u=[nz(r,-5,5),nz(r,-5,5)],k=pick(r,[-2,3,-3]);return{q:`Si $\\vec u${C11(u[0],u[1])}$, alors $${k}\\vec u$ a pour coordonnées :`,ch:[C11(k*u[0],k*u[1]),C11(k*u[0],u[1]),C11(u[0]+k,u[1]+k)],st:['On multiplie chaque coordonnée par $k$.']}},
      al(){return{q:'$A$, $B$, $C$ sont alignés si et seulement si :',ch:['\\det(\\overrightarrow{AB},\\overrightarrow{AC})=0','\\det(\\overrightarrow{AB},\\overrightarrow{AC})=1','AB=AC'],st:['Alignés signifie $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ colinéaires.']}},
      ortho(){return{q:'La formule $AB=\\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$ suppose que le repère est :',ch:['\\text{orthonormé}','\\text{quelconque}','\\text{centré en }A'],st:['Elle vient de Pythagore : il faut des axes perpendiculaires et la même unité.']}}};
    const keys=Object.keys(Q),list=[];let bag=[];while(list.length<8){if(!bag.length)bag=shuffle(r,[...keys]);const x=Q[bag.pop()]();x.ch=x.ch.map(s=>`$${s}$`);if(new Set(x.ch).size===x.ch.length)list.push(x)}
    return qcmRender(r,list)}
});
INIT[11]=root=>{
  const put=(id,h)=>{const d=root.querySelector('#'+id);if(d)d.innerHTML=h};
  /* origine du repère en (1,1) de la grille : point (x;y) → [x+1,y+1] */
  const g=(x,y)=>[x+1,y+1];
  put('f11a',vfig({w:7,h:5,cell:40,ax:[1,1],vecs:[{a:g(0,0),b:g(1,0),l:'i',col:'var(--ok)',side:-1},{a:g(0,0),b:g(0,1),l:'j',col:'var(--ok)',side:-1},
    {a:g(1,3),b:g(5,3),l:'4i',col:'var(--mut)',dash:1},{a:g(5,3),b:g(5,1),l:'−2j',col:'var(--mut)',dash:1,side:-1},{a:g(1,3),b:g(5,1),l:'AB',col:'var(--red)',side:-1}],
    pts:[{x:2,y:4,l:'A'},{x:6,y:2,l:'B',dy:16}]}));
  const h=(x,y)=>[x+2,y+2];
  put('f11b',vfig({w:8,h:7,cell:30,ax:[2,2],polys:[{p:[h(1,-1),h(5,1),h(4,4),h(0,2)],col:'var(--mut)',dash:1}],vecs:[{a:h(1,-1),b:h(5,1),l:'AB'},{a:h(0,2),b:h(4,4),l:'DC',col:'var(--red)'}],
    pts:[[1,-1,'A'],[5,1,'B'],[4,4,'C'],[0,2,'D']].map(([x,y,l])=>({x:x+2,y:y+2,l}))}));
  put('f11d',vfig({w:7,h:6,cell:36,ax:[1,1],segs:[{a:g(1,1),b:g(5,1),col:'var(--ok)',dash:1},{a:g(5,1),b:g(5,4),col:'var(--ok)',dash:1},{a:g(1,1),b:g(5,4),col:'var(--red)'}],
    txt:[{x:4,y:1.6,t:'4',col:'var(--ok)'},{x:6.4,y:3.5,t:'3',col:'var(--ok)'},{x:3.4,y:4.1,t:'5',col:'var(--red)'}],pts:[{x:2,y:2,l:'A',dx:-14},{x:6,y:5,l:'B'}]}));
  put('f11e',vfig({w:8,h:8,cell:30,ax:[2,1],polys:[{p:[[3,1],[7,3],[5,7],[1,5]],col:'var(--blue)',fill:'color-mix(in srgb,var(--blue) 10%,transparent)'}],segs:[{a:[3,1],b:[5,7],dash:1,col:'var(--mut)'},{a:[7,3],b:[1,5],dash:1,col:'var(--mut)'}],
    pts:[[1,0,'A'],[5,2,'B'],[3,6,'C'],[-1,4,'D'],[2,3,'I']].map(([x,y,l])=>({x:x+2,y:y+1,l,col:l==='I'?'var(--ok)':undefined}))}));
};
