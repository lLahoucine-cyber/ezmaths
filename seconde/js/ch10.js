/* Chapitre 10 : Les vecteurs */
const OV=t=>`\\overrightarrow{${t}}`;
const vAdd=(a,b)=>[a[0]+b[0],a[1]+b[1]],vSub=(a,b)=>[a[0]-b[0],a[1]-b[1]],vEq=(a,b)=>a[0]===b[0]&&a[1]===b[1],vSc=(k,a)=>[k*a[0],k*a[1]],vDet=(a,b)=>a[0]*b[1]-a[1]*b[0];
const mvT=v=>{const p=[];if(v[0])p.push(`$${Math.abs(v[0])}$ ${v[0]>0?'à droite':'à gauche'}`);if(v[1])p.push(`$${Math.abs(v[1])}$ ${v[1]>0?'en haut':'en bas'}`);return p.length?p.join(' et '):'aucun déplacement'};
const randV=(r,m=3)=>{let v;do{v=[ri(r,-m,m),ri(r,-m,m)]}while(!v[0]&&!v[1]);return v};
const inG=(p,w,h)=>p[0]>=0&&p[0]<=w&&p[1]>=0&&p[1]<=h,rP=(r,w,h)=>[ri(r,0,w),ri(r,0,h)];
const VF10=[['vrai','Vrai'],['faux','Faux']];
const li10=(n,q,st,ccl)=>`<li class="q"><div class="ql"><span class="lab">${n+1}.</span><span class="nb">${q}</span></div>${corr(st,ccl)}</li>`;
const kV=(k,x,plus)=>(plus&&k>0?'+':'')+(k===1?'':k===-1?'-':`${k}`)+`\\vec ${x}`;
const kS=k=>k===1?'':k===-1?'−':`${k}`;
/* repère un chemin dans une grille à sa taille */
function fitPath(pts){const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),mx=Math.min(...xs),my=Math.min(...ys);return{O:[1-mx,1-my],w:Math.max(...xs)-mx+2,h:Math.max(...ys)-my+2}}
/* un point défini par un ou deux vecteurs, à choisir parmi des candidats */
function vcons(r,sum,n){const w=9,h=7,NM='ABC';
  for(let t=0;t<600;t++){const P=[rP(r,w,h),rP(r,w,h),rP(r,w,h)];if(new Set(P.map(p=>p.join())).size<3||vDet(vSub(P[1],P[0]),vSub(P[2],P[0]))===0)continue;
    const o=ri(r,0,2),pairs=[];for(const i of[0,1,2])for(const j of[0,1,2])if(i!==j)pairs.push([i,j]);
    const L=sum?shuffle(r,[...pairs]).slice(0,2):[shuffle(r,[...pairs.filter(([i,j])=>i!==o&&j!==o)])[0]];
    const ds=L.map(([i,j])=>vSub(P[j],P[i])),d=ds.reduce(vAdd,[0,0]);if(!d[0]&&!d[1])continue;
    const M=vAdd(P[o],d),T=[vAdd(P[o],vSc(-1,d)),sum?vAdd(P[o],vSub(ds[0],ds[1])):vAdd(P[L[0][0]],vSub(P[L[0][1]],P[o])),vAdd(P[o],[d[1],d[0]])];
    const C=[M,...T];if(!C.every(p=>inG(p,w,h))||new Set([...C,...P].map(p=>p.join())).size<6)continue;
    const labs=shuffle(r,['P','Q','R','S']),ans=labs[0];
    const fig=vfig({w,h,cell:30,pts:[...P.map((p,i)=>({x:p[0],y:p[1],l:NM[i]})),...C.map((p,i)=>({x:p[0],y:p[1],l:labs[i],col:'var(--mut)'}))]});
    const rhs=L.map(([i,j])=>OV(NM[i]+NM[j])).join('+'),lhs=OV(NM[o]+'M');
    let cur=P[o];const vecs=ds.map((dd,k)=>{const a=cur;cur=vAdd(cur,dd);return{a,b:cur,col:k?'var(--ok)':'var(--blue)'}});vecs.push({a:P[o],b:M,col:'var(--red)',l:'',vec:false});
    const fig2=vfig({w,h,cell:24,vecs,pts:[...P.map((p,i)=>({x:p[0],y:p[1],l:NM[i]})),{x:M[0],y:M[1],l:'M',col:'var(--red)'}]});
    return qItem(n,`${fig}Quel point est $M$, tel que $${lhs}=${rhs}$ ?`,ans,shuffle(r,labs.map(l=>[l,`$${l}$`])),
      [...L.map(([i,j],k)=>`$${OV(NM[i]+NM[j])}$ : ${mvT(ds[k])}.`),`On part de $${NM[o]}$ et on enchaîne ${sum?'ces deux trajets':'ce trajet'}${sum?` (au total : ${mvT(d)})`:''}.`,fig2],`$M$ est le point $${ans}$.`)}
  return ''}

Object.assign(BUILD,{
  vecegal(r){const w=10,h=6;let P;
    for(let t=0;t<400;t++){const v=randV(r),u=randV(r);if(vEq(u,v)||vEq(u,vSc(-1,v)))continue;const A=rP(r,w,h),C=rP(r,w,h),E=rP(r,w,h);P=[A,vAdd(A,v),C,vAdd(C,v),E,vAdd(E,u)];
      if(P.every(p=>inG(p,w,h))&&new Set(P.map(p=>p.join())).size===6&&vDet(vSub(C,A),v)!==0)break;P=null}
    const N=shuffle(r,'ABCDEFGHKLMN'.split('')).slice(0,6);
    const fig=vfig({w,h,cell:30,pts:P.map((p,i)=>({x:p[0],y:p[1],l:N[i]}))});
    const S=shuffle(r,[[0,1,2,3,1],[0,2,1,3,1],[1,0,2,3,-1],[0,1,3,2,1],[0,1,4,5,1],[0,3,1,2,1],[0,1,2,3,-1]]).slice(0,5);
    return `${fig}<ol class="qs">${S.map(([p,q,a,b,sg],n)=>{const d1=vSub(P[q],P[p]),d2=vSub(P[b],P[a]),ok=vEq(d1,vSc(sg,d2)),V1=OV(N[p]+N[q]),V2=OV(N[a]+N[b]);
      return qItem(n,`$${V1}=${sg<0?'-':''}${V2}$`,ok?'vrai':'faux',VF10,[`$${V1}$ : ${mvT(d1)}.`,`$${V2}$ : ${mvT(d2)}${sg<0?`, donc $-${V2}$ : ${mvT(vSc(-1,d2))}`:''}.`],ok?'Vrai : mêmes déplacements.':'Faux : les déplacements sont différents.')}).join('')}</ol>`},
  vecconst(r){return [0,1,2].map(n=>vcons(r,false,n)).join('')},
  pointsum(r){return [0,1,2].map(n=>vcons(r,true,n)).join('')},
  milpar(r){const[A,B,C,D,I]=shuffle(r,'ABCDEFGHKLMN'.split('')).slice(0,5);const Q=[
      [`Si $${OV(A+B)}=${OV(D+C)}$, alors $${A}${B}${C}${D}$ est un parallélogramme.`,1,`C'est la propriété du parallélogramme, sommets lus dans l'ordre du tour.`],
      [`Si $${OV(A+B)}=${OV(C+D)}$, alors $${A}${B}${C}${D}$ est un parallélogramme.`,0,`L'égalité $${OV(A+B)}=${OV(C+D)}$ donne le parallélogramme $${A}${B}${D}${C}$, pas $${A}${B}${C}${D}$.`],
      [`$${I}$ est le milieu de $[${A}${B}]$ si et seulement si $${OV(A+I)}=${OV(I+B)}$.`,1,'C’est la propriété du milieu : le même trajet deux fois de suite.'],
      [`$${I}$ est le milieu de $[${A}${B}]$ si et seulement si $${OV(A+I)}=${OV(B+I)}$.`,0,`$${OV(A+I)}=${OV(B+I)}$ voudrait dire que $${A}$ et $${B}$ sont confondus.`],
      [`$${OV(A+B)}$ et $${OV(B+A)}$ sont égaux.`,0,'Ils ont des sens contraires : ils sont opposés.'],
      [`Si $${OV(A+B)}=${OV(C+D)}$, alors $${A}${B}=${C}${D}$.`,1,'Deux vecteurs égaux ont la même longueur.'],
      [`Si $${A}${B}=${C}${D}$, alors $${OV(A+B)}=${OV(C+D)}$.`,0,'Même longueur ne suffit pas : il faut aussi la même direction et le même sens.'],
      [`$${OV(A+A)}=${OV(B+B)}$.`,1,'Ce sont deux écritures du vecteur nul.'],
      [`$${OV(A+B)}+${OV(B+A)}=\\vec0$.`,1,'Aller puis revenir : on ne s’est pas déplacé.']];
    return shuffle(r,Q).slice(0,6).map(([q,t,e],n)=>qItem(n,q,t?'vrai':'faux',VF10,[e],t?'Vrai.':'Faux.')).join('')},
  chasles(r){return shuffle(r,[0,1,2,3,4,5,6]).slice(0,6).map((t,n)=>{const[X,Y,Z,W]=shuffle(r,'ABCDEFGHKMNP'.split('')).slice(0,4);let q,a,tr,st;
      if(t===0){q=`${OV(X+Y)}+${OV(Y+Z)}`;a=OV(X+Z);tr=[OV(Z+X),OV(Y+Z)];st=[`On arrive en $${Y}$ et on repart de $${Y}$ : relation de Chasles.`]}
      else if(t===1){q=`${OV(Y+Z)}+${OV(X+Y)}`;a=OV(X+Z);tr=[OV(Z+X),OV(Y+Y)];st=[`On échange l'ordre : $${OV(X+Y)}+${OV(Y+Z)}$.`]}
      else if(t===2){q=`${OV(X+Y)}-${OV(Z+Y)}`;a=OV(X+Z);tr=[OV(Z+X),`\\vec0`];st=[`$-${OV(Z+Y)}=${OV(Y+Z)}$, donc on calcule $${OV(X+Y)}+${OV(Y+Z)}$.`]}
      else if(t===3){q=`${OV(X+Y)}+${OV(Y+X)}`;a='\\vec0';tr=[`2${OV(X+Y)}`,OV(Y+X)];st=['Un aller suivi du retour : aucun déplacement.']}
      else if(t===4){q=`${OV(X+Y)}+${OV(Z+X)}`;a=OV(Z+Y);tr=[OV(Y+Z),OV(X+Z)];st=[`On échange l'ordre : $${OV(Z+X)}+${OV(X+Y)}$.`]}
      else if(t===5){q=`${OV(X+Y)}-${OV(X+Z)}`;a=OV(Z+Y);tr=[OV(Y+Z),OV(X+Z)];st=[`$-${OV(X+Z)}=${OV(Z+X)}$, et $${OV(Z+X)}+${OV(X+Y)}=${OV(Z+Y)}$.`]}
      else{q=`${OV(X+Y)}+${OV(Y+Z)}+${OV(Z+W)}`;a=OV(X+W);tr=[OV(W+X),OV(X+Z)];st=[`On passe par $${Y}$, puis par $${Z}$, et on arrive en $${W}$.`]}
      return qItem(n,`$${q}=\\ldots$`,'a',shuffle(r,[['a',`$${a}$`],['b',`$${tr[0]}$`],['c',`$${tr[1]}$`]]),st,`$${q}=${a}$`)}).join('')},
  vsum(r){return [0,1,2].map(n=>{let u,v,dif,res;do{u=randV(r);v=randV(r);dif=n===2||r()<.3;res=dif?vSub(u,v):vAdd(u,v)}while(!res[0]&&!res[1]);
      const tr1=dif?vAdd(u,v):vSub(u,v),tr2=dif?[u[0]-v[0],u[1]+v[1]]:[u[0]+v[0],u[1]-v[1]];let O=[['a',res],['b',tr1],['c',tr2]];
      const seen=new Set();O=O.filter(([,d])=>{const k=d.join();if(seen.has(k)||(!d[0]&&!d[1]))return false;seen.add(k);return true});
      const fig=vfig({w:12,h:8,cell:26,vecs:[{a:[3,4],b:vAdd([3,4],u),l:'u'},{a:[9,4],b:vAdd([9,4],v),l:'v',col:'var(--ok)'}]});
      const s2=dif?vSc(-1,v):v,F=fitPath([[0,0],u,vAdd(u,s2)]),p1=vAdd(F.O,u),p2=vAdd(p1,s2);
      const fig2=vfig({w:F.w,h:F.h,cell:Math.max(26,Math.min(40,Math.floor(300/F.w))),vecs:[{a:F.O,b:p1,l:'u'},{a:p1,b:p2,l:dif?'−v':'v',col:'var(--ok)'},{a:F.O,b:p2,l:dif?'u − v':'u + v',col:'var(--red)',side:-1}]});
      return qItem(n,`${fig}Quel est le code de déplacement de $\\vec u${dif?'-':'+'}\\vec v$ ?`,'a',shuffle(r,O.map(([k,d])=>[k,mvT(d)])),
        [dif?'On place $\\vec u$, puis $-\\vec v$ (le trajet de $\\vec v$ à l’envers), bout à bout.':'On place $\\vec u$ puis $\\vec v$ bout à bout.',fig2,`$\\vec u$ : ${mvT(u)} ; $${dif?'-':''}\\vec v$ : ${mvT(s2)}.`],`$\\vec u${dif?'-':'+'}\\vec v$ : ${mvT(res)}.`)}).join('')},
  kvec(r){return [...Array(5)].map((_,n)=>{const u=randV(r,3),k=pick(r,[2,3,-1,-2,-3]),ku=vSc(k,u);
      let O=[['a',ku],['b',vSc(-k,u)],['c',[ku[0],u[1]]],['d',vSc(k+(k>0?1:-1),u)]];const seen=new Set();O=O.filter(([,d])=>{const s=d.join();if(seen.has(s)||(!d[0]&&!d[1]))return false;seen.add(s);return true}).slice(0,3);
      return qItem(n,`$\\vec u$ : « ${mvT(u)} ». Quel est le code de $${kV(k,'u')}$ ?`,'a',shuffle(r,O.map(([key,d])=>[key,mvT(d)])),
        [`On multiplie chaque déplacement par $${k}$${k<0?' : le sens s’inverse (droite ↔ gauche, haut ↔ bas)':''}.`],`$${kV(k,'u')}$ : ${mvT(ku)}.`)}).join('')},
  colin(r){return [...Array(5)].map((_,n)=>{let u,v,k;const yes=r()<.55;
      do{u=randV(r,3);k=pick(r,[2,-2,3,-1,-3]);v=vSc(k,u);if(!yes)v[ri(r,0,1)]+=pick(r,[-1,1])}while((!v[0]&&!v[1])||(vDet(u,v)===0)!==yes);
      const i=u[0]!==0?0:1,j=1-i,kk=Fr(v[i],u[i]),H=['horizontal','vertical'];
      const st=['On compte positivement vers la droite et vers le haut, négativement sinon.',`Déplacement ${H[i]} : $${v[i]}=k\\times${pa(String(u[i]))}$ donne $k=${ft(kk)}$.`,
        yes?`Déplacement ${H[j]} : $${ft(kk)}\\times${pa(String(u[j]))}=${v[j]}$ ✓, le même $k$ convient.`:`Déplacement ${H[j]} : $${ft(kk)}\\times${pa(String(u[j]))}=${ft(fM(kk,Fr(u[j])))}$, mais on a $${v[j]}$.`];
      return qItem(n,`$\\vec u$ : « ${mvT(u)} » &nbsp;et&nbsp; $\\vec v$ : « ${mvT(v)} ». Ces vecteurs sont-ils colinéaires ?`,yes?'oui':'non',[['oui','Oui'],['non','Non']],st,yes?`Oui : $\\vec v=${kV(k,'u')}$.`:'Non : les déplacements ne sont pas proportionnels.')}).join('')},
  combi(r){return [0,1,2].map(n=>{let a,b,m,q,w;do{a=randV(r,2);b=randV(r,2);m=pick(r,[1,2,-1,3]);q=pick(r,[1,2,-1,-2]);w=vAdd(vSc(m,a),vSc(q,b))}while(vDet(a,b)===0||(!w[0]&&!w[1])||Math.abs(w[0])>6||Math.abs(w[1])>6);
      const F=fitPath([[0,0],a,b,w]),fig=vfig({w:F.w,h:F.h,cell:Math.max(26,Math.min(40,Math.floor(320/F.w))),vecs:[{a:F.O,b:vAdd(F.O,a),l:'a',col:'var(--red)'},{a:F.O,b:vAdd(F.O,b),l:'b',col:'var(--ok)',side:-1},{a:F.O,b:vAdd(F.O,w),l:'w',at:.75}]});
      const T=(x,y)=>`$\\vec w=${kV(x,'a')}${kV(y,'b',true)}$`;let O=[['a',T(m,q)],['b',T(q,m)],['c',T(m,-q)]];if(m===q)O[1]=['b',T(-m,q)];
      return qItem(n,`${fig}Écrire $\\vec w$ en fonction de $\\vec a$ et $\\vec b$.`,'a',shuffle(r,O),
        [`$${kV(m,'a')}$ : ${mvT(vSc(m,a))} ; $${kV(q,'b')}$ : ${mvT(vSc(q,b))}.`,`En les enchaînant : ${mvT(w)}, c'est exactement le trajet de $\\vec w$.`],T(m,q))}).join('')},
  qcm10(r){const[A,B,C,D]=shuffle(r,'ABCDEFGHKMN'.split('')).slice(0,4);const Q={
      opp(){return{q:`L'opposé de $${OV(A+B)}$ est :`,ch:[OV(B+A),`-${OV(B+A)}`,OV(A+A)],st:['On fait le trajet à l’envers.']}},
      par(){return{q:`$${A}${B}${C}${D}$ est un parallélogramme. Alors :`,ch:[`${OV(A+B)}=${OV(D+C)}`,`${OV(A+B)}=${OV(C+D)}`,`${OV(A+C)}=${OV(B+D)}`],st:['Les côtés opposés, parcourus dans le même sens.']}},
      mil(){return{q:`$${C}$ est le milieu de $[${A}${B}]$ si et seulement si :`,ch:[`${OV(A+C)}=${OV(C+B)}`,`${OV(A+C)}=${OV(B+C)}`,`${OV(C+A)}=${OV(C+B)}`],st:['Le même trajet deux fois de suite.']}},
      ch3(){return{q:`$${OV(A+B)}+${OV(B+C)}+${OV(C+A)}=$`,ch:['\\vec0',OV(A+C),`2${OV(A+C)}`],st:['Un tour complet ramène au point de départ.']}},
      sum(){return{q:`Dans le parallélogramme $${A}${B}${C}${D}$ : $${OV(A+B)}+${OV(A+D)}=$`,ch:[OV(A+C),OV(B+D),OV(D+B)],st:['Règle du parallélogramme : la diagonale issue du sommet commun.']}},
      norm(){const k=ri(r,2,5);return{q:`Si $\\vec v=-${k}\\vec u$, la longueur de $\\vec v$ est :`,ch:[`\\text{${k} fois celle de }\\vec u`,`\\text{−${k} fois celle de }\\vec u`,`\\text{celle de }\\vec u`],st:['Une longueur est positive : elle est multipliée par $|k|$.']}},
      col(){const a=ri(r,2,7),b=ri(r,2,7);return a===b?{q:'$\\vec u$ et $-2\\vec u$ ont :',ch:['\\text{même direction, sens contraires}','\\text{même direction, même sens}','\\text{des directions différentes}'],st:['$k=-2\\lt0$.']}:
        {q:`Si $${a}\\vec u-${b}\\vec v=\\vec0$, alors :`,ch:[`\\vec u=\\dfrac{${b}}{${a}}\\vec v`,`\\vec u=-\\dfrac{${b}}{${a}}\\vec v`,`\\vec u=\\dfrac{${a}}{${b}}\\vec v`],st:[`$${a}\\vec u=${b}\\vec v$, on divise par $${a}$.`]}},
      dir(){return{q:'$\\vec u$ et $-2\\vec u$ ont :',ch:['\\text{même direction, sens contraires}','\\text{même direction, même sens}','\\text{des directions différentes}'],st:['Multiplier par $-2$ garde la direction et inverse le sens.']}}};
    const keys=Object.keys(Q),list=[];let bag=[];while(list.length<8){if(!bag.length)bag=shuffle(r,[...keys]);const x=Q[bag.pop()]();x.ch=x.ch.map(s=>`$${s}$`);if(new Set(x.ch).size===x.ch.length&&!list.some(y=>y.q===x.q))list.push(x)}
    return qcmRender(r,list)}
});
INIT[10]=root=>{
  const put=(id,h)=>{const d=root.querySelector('#'+id);if(d)d.innerHTML=h};
  const pl=(L)=>L.map(([x,y,l,col])=>({x,y,l,col}));
  put('f10a',vfig({w:10,h:7,cell:30,polys:[{p:[[1,1],[3,1],[2,3]],col:'var(--blue)',fill:'color-mix(in srgb,var(--blue) 14%,transparent)'},{p:[[6,3],[8,3],[7,5]],col:'var(--red)',fill:'color-mix(in srgb,var(--red) 14%,transparent)'}],
    segs:[[1,1,6,3],[3,1,8,3],[2,3,7,5]].map(([a,b,c,d])=>({a:[a,b],b:[c,d],col:'var(--mut)',dash:1})),vecs:[{a:[1,5],b:[6,7],l:'AB',col:'var(--ink)'}],pts:pl([[1,5,'A'],[6,7,'B']])}));
  put('f10b',vfig({w:10,h:5,cell:30,polys:[{p:[[1,1],[5,2],[7,4],[3,3]],col:'var(--mut)',dash:1}],vecs:[{a:[1,1],b:[5,2],l:'AB',side:-1},{a:[3,3],b:[7,4],l:'CD'}],pts:pl([[1,1,'A'],[5,2,'B'],[3,3,'C'],[7,4,'D']])}));
  const P1=[[1,1,'A'],[5,1,'B'],[6,4,'C'],[2,4,'D']];
  put('f10c',vfig({w:11,h:5,cell:30,polys:[{p:[[1,1],[5,1],[6,4],[2,4]]}],pts:pl(P1)}));
  put('f10c2',vfig({w:11,h:5,cell:28,polys:[{p:[[1,1],[5,1],[6,4],[2,4]]}],vecs:[{a:[6,4],b:[10,4],l:'CE'},{a:[5,1],b:[6,4],l:'BF',col:'var(--ok)',side:-1}],pts:pl([...P1,[10,4,'E']])}));
  put('f10d',vfig({w:7,h:5,cell:32,vecs:[{a:[1,1],b:[3,4],l:'AB',col:'var(--ok)'},{a:[3,4],b:[6,3],l:'BC',col:'var(--red)'},{a:[1,1],b:[6,3],l:'AC',side:-1}],pts:pl([[1,1,'A'],[3,4,'B'],[6,3,'C']])}));
  put('f10e',vfig({w:7,h:5,cell:32,segs:[{a:[2,4],b:[6,4],dash:1,col:'var(--mut)'},{a:[5,1],b:[6,4],dash:1,col:'var(--mut)'}],vecs:[{a:[1,1],b:[2,4],l:'AB',col:'var(--ok)'},{a:[1,1],b:[5,1],l:'AD',col:'var(--ok)',side:-1},{a:[1,1],b:[6,4],l:'AC',col:'var(--red)'}],pts:pl([[1,1,'A'],[2,4,'B'],[6,4,'C'],[5,1,'D']])}));
  const P2=[[1,1,'A'],[5,2,'B'],[2,4,'C']];
  put('f10f',vfig({w:7,h:6,cell:32,polys:[{p:[[1,1],[5,2],[2,4]],col:'var(--mut)'}],pts:pl(P2)}));
  put('f10f2',vfig({w:7,h:6,cell:30,segs:[{a:[2,4],b:[6,5],dash:1,col:'var(--mut)'}],vecs:[{a:[1,1],b:[5,2],l:'AB',side:-1},{a:[5,2],b:[6,5],l:'AC',col:'var(--ok)',side:-1},{a:[1,1],b:[6,5],col:'var(--red)'}],pts:pl([...P2,[6,5,'M','var(--red)']])}));
  put('f10g',vfig({w:10,h:7,cell:28,vecs:[{a:[1,5],b:[3,6],l:'u'},{a:[1,1],b:[7,4],l:'3u',col:'var(--ok)'},{a:[9,6],b:[5,4],l:'−2u',col:'var(--red)'}]}));
  put('f10h',vfig({w:8,h:5,cell:30,vecs:[{a:[1,2],b:[3,3],l:'u'},{a:[5,4],b:[6,2],l:'v',col:'var(--ok)'}]}));
  put('f10h2',vfig({w:7,h:6,cell:30,vecs:[{a:[1,1],b:[3,2],l:'u',side:-1},{a:[3,2],b:[5,3],l:'u',side:-1},{a:[5,3],b:[4,5],l:'−v',col:'var(--ok)',side:-1},{a:[1,1],b:[4,5],l:'2u − v',col:'var(--red)'}]}));
  const P3=[[1,1,'A'],[3,3,'B'],[4,1,'C']];
  put('f10i',vfig({w:7,h:6,cell:30,pts:pl(P3)}));
  put('f10i2',vfig({w:7,h:6,cell:30,vecs:[{a:[1,1],b:[3,3]},{a:[3,3],b:[5,5],l:'2AB',at:0,side:-1},{a:[5,5],b:[2,5],l:'CA',col:'var(--ok)'},{a:[1,1],b:[2,5],col:'var(--red)'}],pts:pl([...P3,[2,5,'M','var(--red)']])}));
  const MSG=[[4,6,'M'],[7,3,'A'],[9,6,'T'],[5,2,'H'],[10,1,'S'],[1,5,'P'],[4,2,'E'],[6,5,'K'],[2,1,'R'],[7,0,'U'],[8,4,'B'],[3,3,'N'],[0,2,'O'],[10,5,'L'],[5,5,'I']];
  put('f10j',vfig({w:11,h:7,cell:30,vecs:[{a:[0,2],b:[3,3],col:'var(--mut)',dash:1}],pts:MSG.map(([x,y,l])=>({x,y,l,col:'var(--blue)'}))}));
};
