/* Chapitre 12 : Droites */
const C12=(x,y)=>`\\begin{pmatrix}${x}\\\\${y}\\end{pmatrix}`;
const pa12=x=>x<0?`(${x})`:`${x}`;
const P12=(N,p)=>`${N}(${p[0]}\\,;${p[1]})`;
const gcd12=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};
const li12=(n,q,st,ccl)=>`<li class="q"><div class="ql"><span class="lab">${n+1}.</span><span class="nb">${q}</span></div>${corr(st,ccl)}</li>`;
const det12=(u,v)=>u[0]*v[1]-u[1]*v[0];
const nm12=(r,k)=>shuffle(r,'ABCDEFGHKLNPRST'.split('')).slice(0,k);

/* fractions [n,d] */
const F12=(n,d=1)=>{if(d<0){n=-n;d=-d}const g=gcd12(n,d)||1;return[n/g,d/g]};
const fadd12=(a,b)=>F12(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),fsub12=(a,b)=>F12(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),fmul12=(a,b)=>F12(a[0]*b[0],a[1]*b[1]);
const fT12=f=>f[1]===1?`${f[0]}`:`${f[0]<0?'-':''}\\frac{${Math.abs(f[0])}}{${f[1]}}`;
const fP12=f=>f[0]<0?`\\left(${fT12(f)}\\right)`:fT12(f);
const fv12=f=>f[0]/f[1];
/* morceaux d'expressions : coefficient devant une lettre, constante signée */
const cf12=(f,v,first)=>{if(typeof f==='number')f=[f,1];if(!f[0])return'';const s=f[0]<0?'-':first?'':'+',a=[Math.abs(f[0]),f[1]];
  return s+(a[0]===1&&a[1]===1?'':fT12(a))+v};
const ct12=(f,first)=>{if(typeof f==='number')f=[f,1];if(!f[0])return first?'0':'';const s=f[0]<0?'-':first?'':'+';return s+fT12([Math.abs(f[0]),f[1]])};
const lin12=(m,p)=>{const a=cf12(m,'x',true);return a?a+ct12(p,false):ct12(p,true)};
const eqR12=(m,p)=>`y=${lin12(m,p)}`;
const eqC12=(a,b,c)=>{let s=cf12(a,'x',true);s+=cf12(b,'y',!s);s+=ct12(c,!s);return s+'=0'};
/* produit k(expr) avec signe, pour les développements */
const kp12=(k,e,first)=>(k<0?'-':first?'':'+')+(Math.abs(k)===1?'':Math.abs(k))+(e.length===1?e:`(${e})`);
/* m×x+p écrit sans 1× ni 0× */
const sub12=(m,x,p)=>m===0?`${p}`:(m===1?`${x}`:m===-1?`-${pa12(x)}`:`${m}\\times${pa12(x)}`)+ct12(p,false);
const xm12=(v,x)=>v===0?x:`${x}${v<0?'+':'-'}${Math.abs(v)}`;
/* abscisse d'étiquette : un point de la droite visible, loin de K, du côté demandé */
const lx12=(f,x0,side)=>{for(const d of[4,3,5,2,1]){const x=x0+side*d;if(x>=-5.5&&x<=4.6&&Math.abs(f(x))<=4.6)return x}return x0+side};

/* découpe d'une droite (point P, direction t) dans la boîte [0,w]×[0,h] */
function clip12(P,t,w,h){let lo=-1e9,hi=1e9;
  for(const[i,m]of[[0,w],[1,h]]){if(t[i]===0){if(P[i]<0||P[i]>m)return null;continue}const a=(0-P[i])/t[i],b=(m-P[i])/t[i];lo=Math.max(lo,Math.min(a,b));hi=Math.min(hi,Math.max(a,b))}
  return lo<hi?[[P[0]+lo*t[0],P[1]+lo*t[1]],[P[0]+hi*t[0],P[1]+hi*t[1]]]:null}
/* étiquette d'une droite, près de son extrémité intérieure */
function dlab12(s,l,col,w,h){const[a,b]=s,f=.86,x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f;return{x:Math.min(w-.35,Math.max(.35,x+.35)),y:Math.min(h-.35,Math.max(.35,y+.45)),t:l,col}}

Object.assign(BUILD,{
  vdirlire(r){return [0,1,2].map(n=>{let u,A,s,B,seg;const W=10,H=8,ox=4,oy=4;
      for(;;){u=[ri(r,1,4),nz(r,-3,3)];if(gcd12(u[0],u[1])!==1||Math.abs(u[0])===Math.abs(u[1]))continue;s=pick(r,[1,2]);A=[ri(r,-4,2),ri(r,-3,3)];B=[A[0]+s*u[0],A[1]+s*u[1]];
        if(B[0]+ox<=W-.5&&B[1]+oy>=.5&&B[1]+oy<=H-.5&&A[0]+ox>=.5){seg=clip12([A[0]+ox,A[1]+oy],u,W,H);if(seg)break}}
      const k=pick(r,[1,-1,2,-2]),O=[['a',u],['b',[u[1],u[0]]],['c',[-u[1],u[0]]],['d',[-u[0],u[1]]]].map(([c,v])=>[c,`$${C12(k*v[0],k*v[1])}$`]);
      const fig=vfig({w:W,h:H,cell:26,ax:[ox,oy],segs:[{a:seg[0],b:seg[1],col:'var(--blue)'}],txt:[dlab12(seg,'d','var(--blue)',W,H)],pts:[{x:A[0]+ox,y:A[1]+oy,l:'A'},{x:B[0]+ox,y:B[1]+oy,l:'B'}]});
      return qItem(n,`${fig}Lequel de ces vecteurs est un vecteur directeur de la droite $d$ ?`,'a',shuffle(r,O),
        [`On lit le déplacement de $A$ à $B$ : $\\overrightarrow{AB}${C12(s*u[0],s*u[1])}$ est un vecteur directeur de $d$.`,
         k===s?'C’est exactement le vecteur $\\overrightarrow{AB}$.':`Tout vecteur colinéaire à $\\overrightarrow{AB}$ convient aussi : ici on multiplie ses coordonnées par $${fT12(F12(k,s))}$.`],`$${C12(k*u[0],k*u[1])}$ dirige $d$.`)}).join('')},
  vdireq(r){return [...Array(5)].map((_,n)=>{let a,b;do{a=nz(r,-6,6);b=nz(r,-6,6)}while(Math.abs(a)===Math.abs(b));const c=ri(r,-9,9),E=eqC12(a,b,c),u=[-b,a];
      if(n%2===0){const k=pick(r,[1,-1,2]),O=[['a',[k*u[0],k*u[1]]],['b',[a,b]],['c',[b,a]],['d',[a,-b]]].map(([q,v])=>[q,`$${C12(v[0],v[1])}$`]);
        return qItem(n,`Lequel de ces vecteurs est un vecteur directeur de $d$ : $${E}$ ?`,'a',shuffle(r,O),
          [`Pour $ax+by+c=0$, le vecteur $${C12('-b','a')}$ est directeur : ici $a=${a}$ et $b=${b}$, donc $\\vec u${C12(u[0],u[1])}$.`,k===1?'C’est exactement l’un des vecteurs proposés.':`Le vecteur proposé vaut $${k}\\vec u$ : il est colinéaire à $\\vec u$, donc il dirige aussi $d$.`,`Piège : $${C12(a,b)}$, formé avec $a$ et $b$ dans l’ordre, n’est pas directeur.`],`$${C12(k*u[0],k*u[1])}$`)}
      const yes=r()<.5;let w;if(yes){const k=pick(r,[2,-1,-2,3]);w=[k*u[0],k*u[1]]}else{do{w=[ri(r,-8,8),ri(r,-8,8)]}while(det12(u,w)===0||(!w[0]&&!w[1]))}
      const D=det12(u,w);
      return qItem(n,`$\\vec w${C12(w[0],w[1])}$ est-il un vecteur directeur de $d$ : $${E}$ ?`,yes?'oui':'non',[['oui','Oui'],['non','Non']],
        [`$\\vec u${C12(u[0],u[1])}$ dirige $d$.`,`$\\det(\\vec u,\\vec w)=${pa12(u[0])}\\times${pa12(w[1])}-${pa12(u[1])}\\times${pa12(w[0])}=${D}$.`],D===0?'Déterminant nul : $\\vec w$ est colinéaire à $\\vec u$, c’est un vecteur directeur de $d$.':'Déterminant non nul : $\\vec w$ ne dirige pas $d$.')}).join('')},
  eqcart(r){return [...Array(4)].map((_,n)=>{let A,u,q,first,Pn;
      if(n%2===0){A=[ri(r,-6,6),ri(r,-6,6)];do{u=[nz(r,-5,5),nz(r,-5,5)]}while(gcd12(u[0],u[1])>2);Pn='A';q=`la droite $d$ passant par $${P12('A',A)}$ et de vecteur directeur $\\vec u${C12(u[0],u[1])}$`;first=[]}
      else{let B;do{A=[ri(r,-6,6),ri(r,-6,6)];B=[ri(r,-6,6),ri(r,-6,6)];u=[B[0]-A[0],B[1]-A[1]]}while(!u[0]||!u[1]);const[N1,N2]=nm12(r,2);Pn=N1;
        q=`la droite $(${N1}${N2})$, avec $${P12(N1,A)}$ et $${P12(N2,B)}$`;first=[`$\\vec u=\\overrightarrow{${N1}${N2}}${C12(u[0],u[1])}$ est un vecteur directeur ; on travaille avec le point $${N1}$.`]}
      const a=u[1],b=-u[0],c=u[0]*A[1]-u[1]*A[0],ax=xm12(A[0],'x'),ay=xm12(A[1],'y');
      let g=gcd12(gcd12(a,b),c)||1;if(a<0||(!a&&b<0))g=-g;const[a2,b2,c2]=[a/g,b/g,c/g];
      const st=[...first,`$M(x\\,;y)$ est sur la droite si et seulement si $\\det(\\overrightarrow{${Pn}M},\\vec u)=0$, avec $\\overrightarrow{${Pn}M}${C12(ax,ay)}$.`,
        `$\\begin{vmatrix}${ax}&${u[0]}\\\\${ay}&${u[1]}\\end{vmatrix}=${kp12(u[1],ax,true)}${kp12(-u[0],ay,false)}$. En développant : $${eqC12(a,b,c)}$.`];
      if(Math.abs(g)!==1)st.push(`On divise tout par $${g}$ : $${eqC12(a2,b2,c2)}$.`);
      st.push(`Vérification avec $${Pn}$ : $${a2}\\times${pa12(A[0])}+${pa12(b2)}\\times${pa12(A[1])}+${pa12(c2)}=0$ ✓.`);
      return li12(n,`Déterminer une équation cartésienne de ${q}.`,st,`$${eqC12(a2,b2,c2)}$, ou toute équation proportionnelle`)}).join('')},
  posrel(r){return [...Array(5)].map((_,n)=>{const par=r()<.5;let a,b,c,a2,b2,c2,conf=false;
      do{a=ri(r,-5,5);b=ri(r,-5,5)}while(!a&&!b||gcd12(a,b)!==1);c=ri(r,-8,8);
      if(par){const k=pick(r,[2,-1,3,-2]);a2=k*a;b2=k*b;conf=r()<.2;c2=conf?k*c:ri(r,-9,9);if(c2===k*c)conf=true}
      else{do{a2=ri(r,-6,6);b2=ri(r,-6,6)}while(!a2&&!b2||a*b2-a2*b===0);c2=ri(r,-9,9)}
      const u=[-b,a],v=[-b2,a2],D=det12(u,v);
      return qItem(n,`$d$ : $${eqC12(a,b,c)}$ et $d'$ : $${eqC12(a2,b2,c2)}$. Ces droites sont :`,par?'par':'sec',[['par','Parallèles'],['sec','Sécantes']],
        [`$\\vec u${C12(u[0],u[1])}$ dirige $d$ et $\\vec v${C12(v[0],v[1])}$ dirige $d'$.`,`$\\det(\\vec u,\\vec v)=${pa12(u[0])}\\times${pa12(v[1])}-${pa12(u[1])}\\times${pa12(v[0])}=${D}$.`],
        D===0?(conf?'Déterminant nul : parallèles. Ici les équations sont même proportionnelles : les droites sont confondues.':'Déterminant nul : les droites sont parallèles.'):'Déterminant non nul : les droites sont sécantes.')}).join('')},
  eqred(r){const vi=ri(r,0,4);return [...Array(5)].map((_,n)=>{let a,b,c;
      if(n===vi){a=nz(r,-6,6);b=0;c=ri(r,-9,9)}else{do{a=ri(r,-6,6);b=nz(r,-6,6)}while(n===(vi+2)%5?a!==0:!a);c=nz(r,-9,9)}
      const E=eqC12(a,b,c);
      if(!b){const x=F12(-c,a);return li12(n,`Donner l'équation réduite de la droite $d$ : $${E}$.`,[`Il n'y a pas de $y$ : on isole $x$. $\\;${a===1?'':a===-1?'-':a}x=${-c}$.`,`$d$ est parallèle à l'axe des ordonnées : elle n'a pas de pente.`],`$x=${fT12(x)}$`)}
      const m=F12(-a,b),p=F12(-c,b),st=[`On isole $y$ : $\\;${b===1?'':b===-1?'-':b}y=${lin12(-a,-c)}$.`];
      if(b!==1)st.push(`On divise par $${b}$ : $\\;y=${lin12(m,p)}$.`);
      if(!a)st.push('La pente est nulle : la droite est parallèle à l’axe des abscisses.');
      return li12(n,`Donner l'équation réduite de la droite $d$ : $${E}$.`,st,`$${eqR12(m,p)}$`)}).join('')},
  pente2p(r){const vi=ri(r,0,4);return [...Array(5)].map((_,n)=>{const[N1,N2]=nm12(r,2);let A,B;
      if(n===vi){const x=ri(r,-6,6);A=[x,ri(r,-6,6)];do{B=[x,ri(r,-6,6)]}while(B[1]===A[1]);
        return li12(n,`$${P12(N1,A)}$ et $${P12(N2,B)}$. Déterminer une équation de $(${N1}${N2})$.`,[`Les deux points ont la même abscisse $${x}$ : la droite est parallèle à l'axe des ordonnées, la formule de la pente ne s'applique pas (division par $0$).`],`$x=${x}$`)}
      const q=r()<.6?1:pick(r,[2,3]);let m;
      do{A=[ri(r,-6,6),ri(r,-6,6)];const dx=q*nz(r,-3,3),dy=q===1?ri(r,-4,4)*dx:nz(r,-5,5)*(dx/q);m=F12(dy,dx);B=[A[0]+dx,A[1]+dy]}while(Math.abs(B[1])>12||Math.abs(B[0])>12||(q>1&&m[1]===1));
      const dx=B[0]-A[0],dy=B[1]-A[1],mx=fmul12(m,[A[0],1]),p=fsub12([A[1],1],mx);
      return li12(n,`$${P12(N1,A)}$ et $${P12(N2,B)}$. Déterminer l'équation réduite de $(${N1}${N2})$.`,
        [`$m=\\dfrac{y_${N2}-y_${N1}}{x_${N2}-x_${N1}}=\\dfrac{${B[1]}-${pa12(A[1])}}{${B[0]}-${pa12(A[0])}}=\\dfrac{${dy}}{${dx}}=${fT12(m)}$.`,
         (m[0]?`Donc $y=${cf12(m,'x',true)}+p$. $`:`La pente est nulle : $y=p$. $`)+`${N1}$ est sur la droite : $${A[1]}=${fT12(m)}\\times${pa12(A[0])}+p$, d'où $p=${A[1]}-${fP12(mx)}=${fT12(p)}$.`],`$(${N1}${N2})$ : $${eqR12(m,p)}$`)}).join('')},
  apparty(r){return [...Array(5)].map((_,n)=>{const m=nz(r,-9,9),p=ri(r,-40,40),x=pick(r,[1,-1])*ri(r,12,160),yes=r()<.5,val=m*x+p,y=yes?val:val+pick(r,[-1,1,-2,2,10,-10]),N=nm12(r,1)[0];
      return qItem(n,`$d$ : $${eqR12(m,p)}$. Le point $${P12(N,[x,y])}$ est-il sur $d$ ?`,yes?'oui':'non',[['oui','Oui'],['non','Non']],
        [`On remplace $x$ par $${x}$ : $${sub12(m,x,p)}=${val}$.`],yes?`On trouve bien l'ordonnée de $${N}$ : $${N}\\in d$.`:`$${val}\\neq${y}$ : $${N}\\notin d$, même s'il en est très proche.`)}).join('')},
  posred(r){return [...Array(5)].map((_,n)=>{const par=r()<.5,m=nz(r,-5,5),p=ri(r,-6,6);let m2=m,p2;
      if(!par)do{m2=ri(r,-5,5)}while(m2===m);p2=ri(r,-7,7);if(par&&p2===p)p2+=pick(r,[-2,3]);
      const form=pick(r,['std','rev','frac']);let w,st2;
      if(form==='rev'&&p2&&m2){w=`y=${p2}${cf12(m2,'x',false)}`;st2=`On remet $d'$ dans l'ordre : $y=${lin12(m2,p2)}$, de pente $${m2}$.`}
      else if(form==='frac'&&p2&&m2){const k=pick(r,[2,3,4]);w=`y=\\dfrac{${lin12(k*m2,k*p2)}}{${k}}`;st2=`On simplifie $d'$ : $y=\\dfrac{${k*m2}x}{${k}}${k*p2<0?'-':'+'}\\dfrac{${Math.abs(k*p2)}}{${k}}=${lin12(m2,p2)}$, de pente $${m2}$.`}
      else{w=eqR12(m2,p2);st2=`La pente de $d'$ est $${m2}$.`}
      return qItem(n,`$d$ : $${eqR12(m,p)}$ et $d'$ : $${w}$. Ces droites sont :`,par?'par':'sec',[['par','Parallèles'],['sec','Sécantes']],
        [`La pente de $d$ est $${m}$.`,st2],par?'Même pente : les droites sont parallèles.':'Pentes différentes : les droites sont sécantes.')}).join('')},
  inter12(r){return [...Array(4)].map((_,n)=>{let K,m1,m2;do{K=[ri(r,-4,4),ri(r,-4,4)];m1=ri(r,-3,3);m2=ri(r,-3,3)}while(m1===m2||Math.abs(K[1]-m1*K[0])>9||Math.abs(K[1]-m2*K[0])>9);
      const p1=K[1]-m1*K[0],p2=K[1]-m2*K[0],dm=m1-m2,dp=p2-p1;
      const fig=plot({xmin:-6,xmax:6,ymin:-6,ymax:6,fns:[{f:x=>m1*x+p1,col:'var(--blue)',name:'d',lx:lx12(x=>m1*x+p1,K[0],-1)},{f:x=>m2*x+p2,col:'var(--red)',name:"d'",lx:lx12(x=>m2*x+p2,K[0],1)}],pts:[{x:K[0],y:K[1],label:`(${sv(K[0])} ; ${sv(K[1])})`,col:'var(--ink)'}]});
      return li12(n,`$d$ : $${eqR12(m1,p1)}$ et $d'$ : $${eqR12(m2,p2)}$. Déterminer les coordonnées du point d'intersection de $d$ et $d'$.`,
        [`Les pentes $${m1}$ et $${m2}$ sont différentes : les droites sont sécantes.`,
         `Au point commun, les deux ordonnées sont égales : $${lin12(m1,p1)}=${lin12(m2,p2)}$, donc $${cf12(dm,'x',true)}=${dp}$${dm===1?'':`, soit $x=${K[0]}$`}.`,
         (m1?`On remplace dans $d$ : $y=${sub12(m1,K[0],p1)===`${K[1]}`?'':sub12(m1,K[0],p1)+'='}${K[1]}$.`:`Sur $d$, $y$ vaut toujours $${p1}$.`)+` Vérification dans $d'$ : $${sub12(m2,K[0],p2)}=${K[1]}$ ✓.`,fig],`Le point d'intersection est $(${K[0]}\\,;${K[1]})$.`)}).join('')},
  projq(r){const T=[[1,0],[0,1],[1,1],[1,-1]];return [...Array(4)].map((_,n)=>{const W=9,H=7;let t,X,Y,Hp,M,Kp,k,ok;
      for(;;){t=T[(n+ri(r,0,3))%4];const nv=[-t[1],t[0]];Hp=[ri(r,1,W-1),ri(r,1,H-1)];k=pick(r,[2,3,-2,-3]);M=[Hp[0]+k*nv[0],Hp[1]+k*nv[1]];
        const s1=nz(r,-3,3);let s2;do{s2=nz(r,-3,3)}while(s2===s1);X=[Hp[0]+s1*t[0],Hp[1]+s1*t[1]];Y=[Hp[0]+s2*t[0],Hp[1]+s2*t[1]];
        Kp=t[0]&&t[1]?[M[0],Hp[1]+(M[0]-Hp[0])*t[1]/t[0]]:[Hp[0]+pick(r,[-1,1])*t[0]*ri(r,1,2),Hp[1]+pick(r,[-1,1])*t[1]*ri(r,1,2)];
        const all=[M,X,Y,Kp,Hp],inb=p=>p[0]>=.5&&p[0]<=W-.5&&p[1]>=.5&&p[1]<=H-.5,key=p=>p.join();
        ok=all.every(inb)&&new Set(all.map(key)).size===5;if(ok)break}
      const L=nm12(r,5),[nM,nX,nY,nH,nK]=L,seg=clip12(Hp,t,W,H),dirTxt=t[1]===0?'horizontale : la perpendiculaire est verticale':t[0]===0?'verticale : la perpendiculaire est horizontale':'inclinée comme une diagonale du quadrillage : la perpendiculaire suit l’autre diagonale';
      const base={w:W,h:H,cell:28,segs:[{a:seg[0],b:seg[1],col:'var(--blue)'}],pts:[[M,nM],[X,nX],[Y,nY],[Hp,nH],[Kp,nK]].map(([p,l])=>({x:p[0],y:p[1],l}))};
      const fig=vfig(base),fig2=vfig({...base,segs:[...base.segs,{a:M,b:Hp,col:'var(--red)',dash:1}]});
      const O=shuffle(r,[nX,nY,nH,nK]).map(l=>[l,`$${l}$`]);
      return qItem(n,`${fig}Quel est le projeté orthogonal de $${nM}$ sur la droite $(${nX}${nY})$ ?`,nH,O,
        [`$(${nX}${nY})$ est ${dirTxt}.`,`Depuis $${nM}$, on suit cette perpendiculaire jusqu'à la droite : on arrive en $${nH}$.`,fig2],`Le projeté de $${nM}$ sur $(${nX}${nY})$ est $${nH}$.`)}).join('')},
  qcm12(r){const Q={
      vd(){let a,b;do{a=nz(r,-5,5);b=nz(r,-5,5)}while(Math.abs(a)===Math.abs(b));const c=ri(r,-6,6);return{q:`Un vecteur directeur de la droite $${eqC12(a,b,c)}$ est :`,ch:[C12(-b,a),C12(a,b),C12(b,a)],st:['Pour $ax+by+c=0$, on prend $\\begin{pmatrix}-b\\\\a\\end{pmatrix}$.']}},
      pente(){let A,B,dx,dy;do{A=[ri(r,-5,5),ri(r,-5,5)];dx=nz(r,-4,4);dy=nz(r,-6,6);B=[A[0]+dx,A[1]+dy]}while(Math.abs(dx)===Math.abs(dy));const m=F12(dy,dx);
        return{q:`La pente de la droite passant par $${P12('A',A)}$ et $${P12('B',B)}$ est :`,ch:[fT12(m),fT12(F12(dx,dy)),fT12(F12(-dy,dx))],st:[`$\\dfrac{y_B-y_A}{x_B-x_A}=\\dfrac{${dy}}{${dx}}$ : le vertical sur l'horizontal.`]}},
      ord(){let m,p;do{m=nz(r,-6,6);p=nz(r,-8,8)}while(Math.abs(m)===Math.abs(p));return{q:`L'ordonnée à l'origine de la droite $${eqR12(m,p)}$ est :`,ch:[`${p}`,`${m}`,`${-p}`],st:['C’est la constante $p$ de $y=mx+p$ : l’ordonnée du point d’abscisse $0$.']}},
      par(){let m,p,q;do{m=nz(r,-5,5);p=ri(r,-6,6);q=ri(r,-6,6)}while(q===p||Math.abs(m)===1||m===p);return{q:`Quelle droite est parallèle à $${eqR12(m,p)}$ ?`,ch:[eqR12(m,q),eqR12(-m,p),eqR12(p||1,m)],st:['Parallèles signifie même pente.']}},
      vert(){const k=nz(r,-5,5);return{q:`La droite d'équation $x=${k}$ est :`,ch:['\\text{parallèle à l\'axe des ordonnées}','\\text{parallèle à l\'axe des abscisses}',`\\text{la droite de pente }${k}`],st:[`Tous ses points ont pour abscisse $${k}$ : elle est verticale.`]}},
      dirm(){let m,p;do{m=nz(r,-5,5);p=nz(r,-5,5)}while(Math.abs(m)===1||p===m||p===1);return{q:`Un vecteur directeur de la droite $${eqR12(m,p)}$ est :`,ch:[C12(1,m),C12(m,1),C12(1,p)],st:['Quand $x$ augmente de $1$, $y$ augmente de $m$.']}},
      app(){let K,m1,m2,m3;do{K=[ri(r,-4,4),ri(r,-5,5)];m1=nz(r,-4,4);m2=nz(r,-4,4);m3=nz(r,-4,4)}while(new Set([m1,m2,m3]).size<3||m3===-1||K[0]===K[1]);
        return{q:`Le point $${P12('K',K)}$ appartient à la droite :`,ch:[eqR12(m1,K[1]-m1*K[0]),eqR12(m2,K[1]-m2*K[0]+pick(r,[1,-1,2])),eqR12(m3,K[0]-m3*K[1])],st:['On remplace $x$ par l’abscisse de $K$ et on compare avec son ordonnée.']}},
      inter(){let K,m1,m2;do{K=[nz(r,-3,3),nz(r,-3,3)];m1=nz(r,-3,3);m2=nz(r,-3,3)}while(m1===m2||K[0]===K[1]);
        return{q:`Les droites $${eqR12(m1,K[1]-m1*K[0])}$ et $${eqR12(m2,K[1]-m2*K[0])}$ se coupent au point :`,ch:[`(${K[0]}\\,;${K[1]})`,`(${K[1]}\\,;${K[0]})`,`(${-K[0]}\\,;${K[1]})`],st:['On égalise les deux expressions de $y$ pour trouver $x$, puis on calcule $y$.']}},
      red(){let a,c;do{a=nz(r,-5,5);c=nz(r,-6,6)}while(Math.abs(a)===1&&Math.abs(c)===1);return{q:`L'équation réduite de la droite $${eqC12(a,1,c)}$ est :`,ch:[eqR12(-a,-c),eqR12(a,c),eqR12(-a,c)],st:['On isole $y$ : tout le reste change de côté, donc change de signe.']}}};
    const keys=Object.keys(Q),list=[];let bag=[];while(list.length<8){if(!bag.length)bag=shuffle(r,[...keys]);const x=Q[bag.pop()]();x.ch=x.ch.map(s=>`$${s}$`);if(new Set(x.ch).size===x.ch.length)list.push(x)}
    return qcmRender(r,list)}
});
INIT[12]=root=>{
  const put=(id,h)=>{const d=root.querySelector('#'+id);if(d)d.innerHTML=h};
  /* f12a : droite d, vecteur AB sur la droite, vecteur u libre ; origine en (1,1) */
  {const W=9,H=6,o=[1,1],s=clip12([2,2],[2,1],W,H);
   put('f12a',vfig({w:W,h:H,cell:34,ax:o,segs:[{a:s[0],b:s[1],col:'var(--ink)'}],txt:[{x:7.9,y:5.45,t:'d',col:'var(--ink)'}],vecs:[{a:[2,2],b:[6,4],l:'AB',col:'var(--red)',side:1},{a:[5,1.6],b:[7,2.6],l:'u',side:-1}],pts:[{x:2,y:2,l:'A',dx:-4,dy:20},{x:6,y:4,l:'B',dx:4,dy:20}]}))}
  /* f12c : 2x − 3y + 6 = 0 ; origine en (4,1) */
  {const W=10,H=7,o=[4,1],g=(x,y)=>[x+o[0],y+o[1]],s=clip12(g(0,2),[3,2],W,H);
   put('f12c',vfig({w:W,h:H,cell:30,ax:o,segs:[{a:s[0],b:s[1],col:'var(--blue)'}],txt:[dlab12(s,'d','var(--blue)',W,H)],vecs:[{a:g(0,2),b:g(3,4),l:'u',col:'var(--red)',side:-1}],pts:[{x:4,y:3,l:'A',dx:6,dy:20}]}))}
  /* f12d : projeté orthogonal */
  {const W=10,H=7,t=[2,1],nv=[-1,2],P0=[1,1],Hp=[5,3],M=[Hp[0]+1.5*nv[0],Hp[1]+1.5*nv[1]],N=[9,5],s=clip12(P0,t,W,H),q=.4/Math.sqrt(5),
     a=[Hp[0]+q*t[0],Hp[1]+q*t[1]],c=[Hp[0]+q*nv[0],Hp[1]+q*nv[1]],b=[a[0]+q*nv[0],a[1]+q*nv[1]];
   put('f12d',vfig({w:W,h:H,cell:30,segs:[{a:s[0],b:s[1],col:'var(--blue)'},{a:M,b:Hp,col:'var(--red)'},{a:M,b:N,col:'var(--mut)',dash:1},{a,b,col:'var(--red)'},{a:b,b:c,col:'var(--red)'}],
     txt:[{x:.55,y:1.6,t:'d',col:'var(--blue)'}],pts:[{x:M[0],y:M[1],l:'M'},{x:Hp[0],y:Hp[1],l:'H',dx:4,dy:20},{x:N[0],y:N[1],l:'N',dx:-6,dy:20}]}))}
  /* f12e : figure de lecture des projetés ; origine en (1,1) */
  {const W=8,H=6,g=(x,y)=>[x+1,y+1],P={A:[0,0],E:[4,0],L:[5,0],B:[6,0],D:[0,4],F:[4,4],G:[2,2],I:[0,2],N:[5,3]},off={A:[-14,18],E:[5,18],L:[5,18],B:[5,18],D:[-16,-6],F:[-16,-6],G:[8,4],I:[-14,-6],N:[7,-7]};
   const dAF=clip12(g(0,0),[1,1],W,H);
   put('f12e',vfig({w:W,h:H,cell:34,polys:[{p:[g(0,0),g(4,0),g(4,4),g(0,4)],col:'var(--ink)'}],segs:[{a:[0,1],b:[W,1],col:'var(--blue)'},{a:[1,0],b:[1,H],col:'var(--blue)'},{a:[5,0],b:[5,H],col:'var(--blue)'},{a:dAF[0],b:dAF[1],col:'var(--blue)'},{a:g(0,4),b:g(4,0),col:'var(--mut)',dash:1}],
     pts:Object.entries(P).map(([l,p])=>({x:p[0]+1,y:p[1]+1,l,dx:off[l][0],dy:off[l][1]}))}))}
  /* f12f : intersection */
  put('f12f',plot({xmin:-1,xmax:8,ymin:-4,ymax:8,fns:[{f:x=>2*x-3,col:'var(--blue)',name:'d₁',lx:5},{f:x=>-x+6,col:'var(--red)',name:'d₂',lx:.2}],pts:[{x:3,y:3,label:'K(3 ; 3)',col:'var(--ink)'}]}));
  /* f12g : demi-plan y > 2x − 1 */
  put('f12g',plot({xmin:-3,xmax:5,ymin:-4,ymax:6,fills:[{a:-3,b:-1.5,f:()=>-4,k:6,col:'color-mix(in srgb,var(--ok) 45%,transparent)'},{a:-1.5,b:5,f:x=>2*x-1,k:6,col:'color-mix(in srgb,var(--ok) 45%,transparent)'}],fns:[{f:x=>2*x-1,col:'var(--blue)',name:'d',lx:3.1}],pts:[{x:1,y:3,label:'P',col:'var(--ok)'},{x:3,y:2,label:'Q',col:'var(--red)'}]}));
  /* le traceur */
  const T=root.querySelector('#traceur');if(!T)return;const ins=T.querySelectorAll('input'),pl=T.querySelector('.tplot'),out=T.querySelector('.tout');
  const go=()=>{const v={};ins.forEach(i=>v[i.dataset.k]=+i.value);const{m,p}=v;
    const eq='y = '+(m===0?sv(p):(m===1?'':m===-1?'−':sv(m))+'x'+(p?(p>0?' + ':' − ')+sv(Math.abs(p)):''));
    pl.innerHTML=plot({xmin:-5,xmax:5,ymin:-5,ymax:5,fns:[{f:x=>m*x+p,col:'var(--blue)'}],pts:[{x:0,y:p,label:`(0 ; ${sv(p)})`,col:'var(--red)'},{x:1,y:m+p,col:'var(--ok)'}]});
    out.textContent=`${eq}  ·  `+(m>0?`la droite monte : quand x augmente de 1, y augmente de ${sv(m)}`:m<0?`la droite descend : quand x augmente de 1, y diminue de ${sv(-m)}`:'pente nulle : la droite est horizontale');};
  ins.forEach(i=>i.addEventListener('input',go));go();
};
