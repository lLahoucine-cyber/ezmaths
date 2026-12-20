/* Chapitre 15 : Statistiques descriptives */
const r15=(x,k=2)=>{const p=10**k;return Math.round((x+Math.sign(x)*1e-9)*p)/p};
const d15=x=>{const s=String(r15(+x,6)),[i,f]=s.replace('-','').split('.'),g=i.length>3?i.replace(/\B(?=(\d{3})+(?!\d))/g,'\\,'):i;return(s[0]==='-'?'-':'')+g+(f?'{,}'+f:'')};
const eq15=(x,k=2)=>(Math.abs(x-r15(x,k))<1e-9?'=':'\\approx')+d15(r15(x,k));
const pc15=x=>`${d15(r15(x,1))}\\,\\%`;
const eqp15=x=>(Math.abs(x-r15(x,1))<1e-9?'=':'\\approx')+pc15(x);
const sum15=a=>a.reduce((s,v)=>s+v,0);
const med15=s=>{const n=s.length;return n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2};
const rk15=(N,f)=>Math.ceil(N*f-1e-9);
const L15=(a,bold=[])=>a.map((v,i)=>bold.includes(i+1)?`\\mathbf{${d15(v)}}`:d15(v)).join('\\ ;\\ ');
const tab15=rows=>`<div class="scroll"><table class="stab">${rows.map(r=>`<tr><th>${r[0]}</th>${r.slice(1).map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
const m$15=a=>a.map(v=>`$${typeof v==='number'?d15(v):v}$`);
const li15=(n,q,st,ccl)=>`<li class="q"><div class="ql"><span class="lab">${n+1}.</span><span class="nb">${q}</span></div>${corr(st,ccl)}</li>`;
const iv15=(a,b)=>`[${d15(a)}\\,;${d15(b)}[`;
const cum15=e=>{let c=0;return e.map(v=>c+=v)};
const rankTxt15=(N,f,nom)=>{const x=N*f,k=rk15(N,f);return `$${f===.25?'\\dfrac{'+N+'}{4}':'\\dfrac{3\\times'+N+'}{4}'}=${d15(x)}$${Number.isInteger(x)?'':`, arrondi à $${k}$`} : $${nom}$ est la valeur de rang $${k}$`};
const sv15=v=>String(+(+v).toFixed(2)).replace('-','−').replace('.',',');

/* ---- figures ---- */
function boxfig15(B,lo,hi,step,o={}){const W=440,L=24,R=18,X=v=>+(L+(v-lo)/(hi-lo)*(W-L-R)).toFixed(1),bh=30,lab=o.names?20:0,top=12+lab;
  const rowH=bh+(B.some(b=>b.lab)?34:18),H=top+B.length*rowH+24;
  let s=`<svg viewBox="0 0 ${W} ${H}" style="max-width:${W}px" role="img" aria-label="Boîte à moustaches">`;
  B.forEach((b,i)=>{const y=top+i*rowH+(b.lab?18:0),m=y+bh/2,c=b.col||'var(--blue)';
    if(b.lab)s+=`<text x="${L}" y="${y-6}" class="vfl" style="fill:var(--ink);font-size:14px">${b.lab}</text>`;
    s+=`<line x1="${X(b.min)}" y1="${m}" x2="${X(b.q1)}" y2="${m}" style="stroke:${c};stroke-width:2"/><line x1="${X(b.q3)}" y1="${m}" x2="${X(b.max)}" y2="${m}" style="stroke:${c};stroke-width:2"/>`;
    s+=`<line x1="${X(b.min)}" y1="${y+6}" x2="${X(b.min)}" y2="${y+bh-6}" style="stroke:${c};stroke-width:2"/><line x1="${X(b.max)}" y1="${y+6}" x2="${X(b.max)}" y2="${y+bh-6}" style="stroke:${c};stroke-width:2"/>`;
    s+=`<rect x="${X(b.q1)}" y="${y}" width="${X(b.q3)-X(b.q1)}" height="${bh}" rx="3" style="fill:color-mix(in srgb,${c} 14%,transparent);stroke:${c};stroke-width:2"/><line x1="${X(b.me)}" y1="${y}" x2="${X(b.me)}" y2="${y+bh}" style="stroke:var(--red);stroke-width:3"/>`;
    if(o.names)[['min',b.min],['Q₁',b.q1],['Me',b.me],['Q₃',b.q3],['max',b.max]].forEach(([t,v])=>s+=`<text x="${X(v)}" y="${y-8}" text-anchor="middle" class="vfl" style="fill:${t==='Me'?'var(--red)':'var(--ink)'};font-size:14px">${t}</text>`)});
  const ya=H-22;s+=`<line x1="${L-6}" y1="${ya}" x2="${W-R+6}" y2="${ya}" class="axl"/>`;
  for(let v=lo;v<=hi+1e-9;v+=step)s+=`<line x1="${X(v)}" y1="${ya-4}" x2="${X(v)}" y2="${ya+4}" class="axl"/><text x="${X(v)}" y="${ya+18}" text-anchor="middle" class="pxt">${sv15(v)}</text>`;
  return `<div class="vf">${s}</svg></div>`}
function histfig15(bd,ef,o={}){const W=440,L=38,R=14,T=22,B=40,mx=Math.max(...ef),st=mx<=8?1:mx<=16?2:mx<=40?5:10,top=Math.ceil(mx/st)*st,H=T+B+200,
    X=v=>+(L+(v-bd[0])/(bd[bd.length-1]-bd[0])*(W-L-R)).toFixed(1),Y=v=>+(T+200-v/top*200).toFixed(1);
  let s=`<svg viewBox="0 0 ${W} ${H}" style="max-width:${W}px" role="img" aria-label="Histogramme"><g class="grd">`;
  for(let v=0;v<=top;v+=st)s+=`<line x1="${L}" y1="${Y(v)}" x2="${W-R}" y2="${Y(v)}"/>`;s+='</g>';
  ef.forEach((e,i)=>s+=`<rect x="${X(bd[i])}" y="${Y(e)}" width="${X(bd[i+1])-X(bd[i])}" height="${Y(0)-Y(e)}" style="fill:color-mix(in srgb,var(--blue) 35%,transparent);stroke:var(--blue);stroke-width:1.5"/>`);
  s+=`<line x1="${L}" y1="${Y(0)}" x2="${W-R+4}" y2="${Y(0)}" class="axl"/><line x1="${L}" y1="${Y(0)}" x2="${L}" y2="${T-8}" class="axl"/>`;
  for(let v=0;v<=top;v+=st)s+=`<text x="${L-6}" y="${Y(v)+4}" text-anchor="end" class="pxt">${v}</text>`;
  bd.forEach(b=>s+=`<text x="${X(b)}" y="${Y(0)+16}" text-anchor="middle" class="pxt">${sv15(b)}</text>`);
  s+=`<text x="${L+4}" y="${T-8}" class="pxt">Effectif</text>`;if(o.u)s+=`<text x="${W-R}" y="${H-4}" text-anchor="end" class="pxt">${o.u}</text>`;
  return `<div class="vf">${s}</svg></div>`}
function polyfig15(bd,ef,me){const N=sum15(ef),C=[0,...cum15(ef)].map(c=>c/N*100),f=x=>{for(let i=0;i<bd.length-1;i++)if(x<=bd[i+1])return C[i]+(C[i+1]-C[i])*(x-bd[i])/(bd[i+1]-bd[i]);return 100};
  const h=bd[1]-bd[0];return plot({xmin:bd[0],xmax:bd[bd.length-1],ymin:0,ymax:100,step:h,stepy:10,fns:[{f,dom:[bd[0],bd[bd.length-1]],col:'var(--blue)'}],pts:bd.map((b,i)=>({x:b,y:C[i],col:'var(--blue)'})),ants:me!=null?[{y:50,xs:[me]}]:[]})}

/* ---- générateurs de données ---- */
const CL15=[['Tailles, en cm, des élèves de deux classes','tailles',150,5,'cm','élèves'],['Masses, en g, de pommes d’un verger','masses',100,20,'g','pommes'],['Durées, en min, des appels reçus par un service client','durées',0,4,'min','appels'],['Temps, en min, des participants à un cross','temps',12,2,'min','participants']];
function clData15(r,inside=true){for(;;){const c=pick(r,CL15),k=ri(r,4,6),bd=[...Array(k+1)].map((_,i)=>c[2]+i*c[3]),ef=[...Array(k)].map((_,i)=>ri(r,i===0||i===k-1?1:3,i===0||i===k-1?7:15)),N=sum15(ef),C=cum15(ef);
  const j=C.findIndex(v=>v>=N/2);if(inside&&(j===0||C[j-1]>=N/2||C[j]===N/2))continue;return{c,k,bd,ef,N,C,j}}}

Object.assign(BUILD,{
  moymed15(r){const C=shuffle(r,[['Notes sur 20 d’un élève ce trimestre',0,20,8,10],['Nombre de buts marqués par une équipe lors de ses derniers matchs',0,6,7,10],['Temps de trajet, en minutes, de quelques élèves',5,45,7,11],['Températures maximales, en °C, sur une semaine',6,24,7,7]]);
    return C.map(([t,lo,hi,a,b],n)=>{const N=ri(r,a,b),v=[...Array(N)].map(()=>ri(r,lo,hi)),s=[...v].sort((x,y)=>x-y),S=sum15(v),me=med15(s),odd=N%2;
      const st=[`Moyenne : $\\bar x=\\dfrac{${S}}{${N}}${eq15(S/N)}$.`,`Série rangée : $${L15(s,odd?[(N+1)/2]:[N/2,N/2+1])}$.`,
        odd?`$N=${N}$ est impair : la médiane est la valeur de rang $${(N+1)/2}$, soit $${d15(me)}$.`:`$N=${N}$ est pair : la médiane est la moyenne des valeurs de rangs $${N/2}$ et $${N/2+1}$ : $\\dfrac{${s[N/2-1]}+${s[N/2]}}{2}=${d15(me)}$.`,
        `Étendue : $${s[N-1]}-${s[0]}=${s[N-1]-s[0]}$.`];
      return li15(n,`${t} : $${L15(v)}$. Calculer la moyenne, la médiane et l'étendue.`,st,`$\\bar x${eq15(S/N)}$, $Me=${d15(me)}$, étendue $${s[N-1]-s[0]}$`)}).join('')},
  pond15(r){const C=shuffle(r,['notes','freres','pointure','livres']);return [0,1,2].map(n=>{let x,e,h1,h2,q;const t=C[n];
      if(t==='notes'){const k=ri(r,4,5);x=shuffle(r,[...Array(16)].map((_,i)=>i+4)).slice(0,k);e=x.map(()=>ri(r,1,4));h1='Note';h2='Coefficient';q='Calculer la moyenne pondérée de ces notes.'}
      else if(t==='freres'){x=[0,1,2,3,4];e=x.map(()=>ri(r,2,12));h1='Nombre de frères et sœurs';h2='Effectif';q='Calculer le nombre moyen de frères et sœurs.'}
      else if(t==='pointure'){const a=ri(r,36,38),k=ri(r,5,6);x=[...Array(k)].map((_,i)=>a+i);e=x.map(()=>ri(r,1,9));h1='Pointure';h2='Effectif';q='Calculer la pointure moyenne.'}
      else{x=[0,1,2,3,4,5];e=x.map(()=>ri(r,1,10));h1='Livres lus en un mois';h2='Effectif';q='Calculer le nombre moyen de livres lus.'}
      const N=sum15(e),S=sum15(x.map((v,i)=>v*e[i]));
      return li15(n,`${tab15([[h1,...m$15(x)],[h2,...m$15(e)]])}${q}`,[`$\\bar x=\\dfrac{${x.map((v,i)=>`${e[i]}\\times${v}`).join('+')}}{${e.join('+')}}=\\dfrac{${S}}{${N}}${eq15(S/N)}$.`],`$\\bar x${eq15(S/N)}$`)}).join('')},
  ajout15(r){const T=shuffle(r,['add','need','remove','lin']);return T.map((t,n)=>{
      if(t==='add'){const N=ri(r,4,9),m=ri(r,16,30)/2,v=ri(r,2,20),S=N*m,M=(S+v)/(N+1);
        return li15(n,`Un élève a ${N} notes, de moyenne $${d15(m)}$. Il obtient $${v}$ au contrôle suivant. Quelle est sa nouvelle moyenne ?`,[`Somme des ${N} notes : $${N}\\times${d15(m)}=${d15(S)}$.`,`Nouvelle somme : $${d15(S)}+${v}=${d15(S+v)}$, pour ${N+1} notes.`],`$\\dfrac{${d15(S+v)}}{${N+1}}${eq15(M)}$`)}
      if(t==='need'){let N,m,m2,v;do{N=ri(r,3,6);m=ri(r,8,14);m2=m+pick(r,[1,2,-1]);v=(N+1)*m2-N*m}while(v<0||v>20);
        return li15(n,`Après ${N} contrôles, Inès a $${m}$ de moyenne. Quelle note doit-elle obtenir au contrôle suivant pour avoir exactement $${m2}$ de moyenne ?`,[`Somme actuelle : $${N}\\times${m}=${N*m}$.`,`Somme nécessaire sur ${N+1} notes : $${N+1}\\times${m2}=${(N+1)*m2}$.`],`Il lui faut $${(N+1)*m2}-${N*m}=${v}$.`)}
      if(t==='remove'){const N=ri(r,10,25),m=ri(r,28,56)/2,v=ri(r,12,40),S=N*m,M=(S-v)/(N-1);
        return li15(n,`Les ${N} membres d'un club ont un âge moyen de $${d15(m)}$ ans. Un membre de $${v}$ ans quitte le club. Quel est le nouvel âge moyen ?`,[`Somme des âges : $${N}\\times${d15(m)}=${d15(S)}$.`,`Nouvelle somme : $${d15(S)}-${v}=${d15(S-v)}$, pour ${N-1} membres.`],`$\\dfrac{${d15(S-v)}}{${N-1}}${eq15(M)}$ ans`)}
      const k=ri(r,0,3),m=ri(r,8,25);
      const L=[[`La température moyenne d'une semaine est de $${m}$ °C. Quelle est-elle en degrés Fahrenheit, sachant que $F=1{,}8\\,C+32$ ?`,1.8,32,' °F'],[`Une série de notes a pour moyenne $${d15(m/2+2)}$. Le professeur ajoute 2 points à chaque note. Quelle est la nouvelle moyenne ?`,1,2,''],
        [`Les prix d'un rayon ont pour moyenne $${m}$ €. Tous les prix augmentent de $10\\,\\%$. Quel est le nouveau prix moyen ?`,1.1,0,' €'],[`Des notes sur 20 ont pour moyenne $${d15(m/2+2)}$. On les ramène sur 10. Quelle est la nouvelle moyenne ?`,.5,0,'']][k],m0=k===1||k===3?m/2+2:m,M=L[1]*m0+L[2];
      return li15(n,L[0],[`Toutes les valeurs subissent la même transformation $x\\mapsto ${L[1]===1?'':d15(L[1])+'\\,'}x${L[2]?'+'+d15(L[2]):''}$ : la moyenne subit la même, par linéarité. Inutile de connaître les valeurs.`],`$${L[1]===1?'':d15(L[1])+'\\times'}${d15(m0)}${L[2]?'+'+d15(L[2]):''}=${d15(M)}$${L[3]}`)}).join('')},
  quart15(r){return [0,1,2,3].map(n=>{let s,st,head;
      if(n<2){const N=ri(r,8,15),lo=ri(r,0,10),v=[...Array(N)].map(()=>lo+ri(r,0,30));s=[...v].sort((a,b)=>a-b);head=`Série : $${L15(v)}$.`;st=[`Série rangée ($N=${N}$) : $${L15(s,[rk15(N,.25),rk15(N,.75)])}$.`]}
      else{const a=ri(r,0,5),k=ri(r,5,6),x=[...Array(k)].map((_,i)=>a+i),e=x.map(()=>ri(r,1,12)),C=cum15(e);s=x.flatMap((v,i)=>Array(e[i]).fill(v));
        head=tab15([['Valeur',...m$15(x)],['Effectif',...m$15(e)]]);st=['Effectifs cumulés croissants :',tab15([['Valeur',...m$15(x)],['Effectifs cumulés',...m$15(C)]])]}
      const N=s.length,q1=s[rk15(N,.25)-1],q3=s[rk15(N,.75)-1],me=med15(s);
      st.push(`${rankTxt15(N,.25,'Q_1')}, soit $${d15(q1)}$.`,N%2?`Médiane : valeur de rang $${(N+1)/2}$, soit $${d15(me)}$.`:`Médiane : moyenne des valeurs de rangs $${N/2}$ et $${N/2+1}$, soit $${d15(me)}$.`,`${rankTxt15(N,.75,'Q_3')}, soit $${d15(q3)}$.`);
      return li15(n,`${head} Déterminer la médiane, les quartiles et l'écart interquartile.`,st,`$Q_1=${d15(q1)}$, $Me=${d15(me)}$, $Q_3=${d15(q3)}$, $Q_3-Q_1=${d15(q3-q1)}$`)}).join('')},
  box15(r){const K=shuffle(r,['q3','half','eiq','quart','etendue']).slice(0,4);return K.map((t,n)=>{const mn=ri(r,0,5),q1=mn+ri(r,1,4),me=q1+ri(r,1,4),q3=me+ri(r,1,4),mx=q3+ri(r,1,5),hi=Math.ceil((mx+1)/5)*5,ok=r()<.5;
      const fig=boxfig15([{min:mn,q1,me,q3,max:mx}],0,hi,hi>20?5:2);let s,why;
      if(t==='q3'){s=`Au moins $75\\,\\%$ des valeurs sont inférieures ou égales à $${ok?q3:me}$.`;why=ok?'C’est la définition de $Q_3$.':`C’est vrai pour $Q_3=${q3}$, pas pour la médiane : seule la moitié des valeurs est garantie sous $${me}$.`}
      else if(t==='half'){s=`Au moins la moitié des valeurs sont supérieures ou égales à $${ok?me:q3}$.`;why=ok?'C’est le rôle de la médiane.':`Au-dessus de $Q_3=${q3}$, il n’y a qu’environ un quart des valeurs.`}
      else if(t==='eiq'){s=`L'écart interquartile vaut $${ok?q3-q1:mx-mn}$.`;why=`$Q_3-Q_1=${q3}-${q1}=${q3-q1}$${ok?'':` ; $${mx-mn}$ est l’étendue`}.`}
      else if(t==='quart'){s=ok?`Au moins $25\\,\\%$ des valeurs sont inférieures ou égales à $${q1}$.`:`Au plus $25\\,\\%$ des valeurs sont inférieures ou égales à $${me}$.`;why=ok?'C’est la définition de $Q_1$.':`Au moins la moitié des valeurs sont inférieures ou égales à la médiane $${me}$.`}
      else{s=`L'étendue de la série vaut $${ok?mx-mn:q3-q1}$.`;why=`$\\max-\\min=${mx}-${mn}=${mx-mn}$${ok?'':` ; $${q3-q1}$ est l’écart interquartile`}.`}
      return qItem(n,`${fig}Vrai ou faux ? ${s}`,ok?'vrai':'faux',VF,[`On lit : min $=${mn}$, $Q_1=${q1}$, $Me=${me}$, $Q_3=${q3}$, max $=${mx}$.`,why],ok?'Vrai.':'Faux.')}).join('')},
  sigma15(r){return [0,1,2].map(n=>{let x,e,N,S;do{const a=ri(r,0,10),d=pick(r,[1,2,5]);x=[0,1,2,3].map(i=>a+i*d);e=x.map(()=>ri(r,1,6));N=sum15(e);S=sum15(x.map((v,i)=>v*e[i]))}while((2*S)%N!==0);
      const m=S/N,dv=x.map(v=>v-m),sq=dv.map(v=>v*v),ns=sq.map((v,i)=>v*e[i]),V=sum15(ns)/N;
      return li15(n,`${tab15([['$x_i$',...m$15(x)],['$n_i$',...m$15(e)]])}Calculer la moyenne, la variance et l'écart type de cette série (arrondis au centième).`,
        [`$\\bar x=\\dfrac{${S}}{${N}}=${d15(m)}$.`,tab15([['$x_i$',...m$15(x)],['$n_i$',...m$15(e)],['$x_i-\\bar x$',...m$15(dv)],['$(x_i-\\bar x)^2$',...m$15(sq)],['$n_i(x_i-\\bar x)^2$',...m$15(ns)]]),
         `$V=\\dfrac{${ns.map(d15).join('+')}}{${N}}=\\dfrac{${d15(sum15(ns))}}{${N}}${eq15(V)}$ et $\\sigma=\\sqrt V${eq15(Math.sqrt(V))}$.`],`$\\bar x=${d15(m)}$, $V${eq15(V)}$, $\\sigma${eq15(Math.sqrt(V))}$`)}).join('')},
  cmp15(r){const dev=(r,b)=>{for(;;){const d=[...Array(4)].map(()=>ri(r,-b,b));const l=-sum15(d);if(Math.abs(l)<=b)return shuffle(r,[...d,l])}};
    return [0,1,2].map(n=>{let m,A,B,sA,sB;do{m=ri(r,8,14);A=dev(r,2).map(v=>m+v);B=dev(r,6).map(v=>m+v);const s=a=>Math.sqrt(sum15(a.map(v=>(v-m)**2))/5);sA=s(A);sB=s(B)}while(sB<1.4*sA||sA===0);
      const swap=r()<.5,P=swap?[B,A]:[A,B],S=swap?[sB,sA]:[sA,sB],ans=S[0]>S[1]?'A':'B',ctx=pick(r,['Notes de deux élèves','Temps de deux nageurs, en secondes','Nombre de clients de deux boutiques sur 5 jours']);
      const line=(nm,a,s)=>`Série ${nm} : écarts à la moyenne $${L15(a.map(v=>v-m))}$, donc $\\sigma_${nm}=\\sqrt{\\dfrac{${sum15(a.map(v=>(v-m)**2))}}{5}}${eq15(s)}$.`;
      return qItem(n,`${ctx}. Série A : $${L15(P[0])}$. Série B : $${L15(P[1])}$. Quelle série est la plus dispersée ?`,ans,[['A','Série A'],['B','Série B']],
        [`Les deux séries ont la même moyenne, $${m}$.`,line('A',P[0],S[0]),line('B',P[1],S[1])],`La série ${ans} a le plus grand écart type : elle est la plus dispersée.`)}).join('')},
  classes15(r){return [0,1,2].map(n=>{const D=clData15(r),{c,bd,ef,N,C,j}=D,ct=bd.slice(0,-1).map((b,i)=>(b+bd[i+1])/2),S=sum15(ct.map((v,i)=>v*ef[i])),cls=bd.slice(0,-1).map((b,i)=>`$${iv15(b,bd[i+1])}$`);
      return li15(n,`${c[0]} :${tab15([['Classe',...cls],['Effectif',...m$15(ef)]])}${n===0?histfig15(bd,ef,{u:c[4]}):''}1. Estimer la moyenne en utilisant les centres des classes. 2. Déterminer la classe médiane.`,
        [`Centres : $${L15(ct)}$, pour $N=${N}$.`,`$\\bar x\\approx\\dfrac{${ct.map((v,i)=>`${ef[i]}\\times${d15(v)}`).join('+')}}{${N}}=\\dfrac{${d15(S)}}{${N}}${eq15(S/N)}$ ${c[4]}.`,
         `Effectifs cumulés : $${L15(C)}$. La valeur de rang $\\dfrac{${N}}{2}=${d15(N/2)}$ est dans la classe $${iv15(bd[j],bd[j+1])}$.`],`$\\bar x\\approx${d15(r15(S/N,2))}$ ${c[4]} ; classe médiane $${iv15(bd[j],bd[j+1])}$`)}).join('')},
  medest15(r){return [0,1,2].map(n=>{const{c,bd,ef,N,C,j}=clData15(r),h=bd[1]-bd[0],Cb=j?C[j-1]:0,me=bd[j]+(N/2-Cb)/ef[j]*h,cls=bd.slice(0,-1).map((b,i)=>`$${iv15(b,bd[i+1])}$`);
      return li15(n,`${c[0]} :${tab15([['Classe',...cls],['Effectif',...m$15(ef)]])}Estimer la médiane, en supposant les valeurs réparties uniformément dans la classe médiane. Arrondir au dixième.`,
        [`Effectifs cumulés : $${L15(C)}$ ; $\\dfrac N2=${d15(N/2)}$ tombe dans $${iv15(bd[j],bd[j+1])}$, qui contient $${ef[j]}$ valeurs.`,`Avant cette classe, il y a $${Cb}$ valeurs : il faut avancer de $${d15(N/2)}-${Cb}=${d15(N/2-Cb)}$ valeurs sur $${ef[j]}$.`,
         `$Me\\approx${d15(bd[j])}+\\dfrac{${d15(N/2-Cb)}}{${ef[j]}}\\times${h}${eq15(me,1)}$ ${c[4]}.`,polyfig15(bd,ef,me)],`$Me\\approx${d15(r15(me,1))}$ ${c[4]}`)}).join('')},
  histo15(r){const{c,bd,ef,N,C,j}=clData15(r),k=ef.length,cls=i=>`$${iv15(bd[i],bd[i+1])}$`;let a;do{a=ri(r,0,k-2)}while(false);
    const u=c[4],pop=c[5],fig=histfig15(bd,ef,{u});const L=[];
    {const cor=ef[a]+ef[a+1],O=[cor,ef[a],ef[a+1],cor+(a+2<k?ef[a+2]:ef[a]+1)].map(String);const ok=new Set(O).size===4?O:[cor,ef[a],cor+1,cor+2].map(String);
      L.push(qItem(0,`${fig}Combien de ${pop} ont une valeur dans $${iv15(bd[a],bd[a+2])}$ ?`,'a',shuffle(r,ok.map((s,i)=>['abcd'[i],`$${s}$`])),[`Cet intervalle regroupe les classes ${cls(a)} et ${cls(a+1)} : $${ef[a]}+${ef[a+1]}=${cor}$.`],`$${cor}$ ${pop}`))}
    {const b=ri(r,1,k-1),p=C[b-1]/N*100,O=[pc15(p),pc15(C[b-1]),pc15((b>1?C[b-2]:C[b])/N*100)];const okk=new Set(O).size===3?O:[pc15(p),pc15(p+10),pc15(p/2)];
      L.push(qItem(1,`Avec l'histogramme de la question 1 : quel pourcentage des ${pop} ont une valeur inférieure à $${d15(bd[b])}$ ${u} ? (arrondi au dixième)`,'a',shuffle(r,okk.map((s,i)=>['abc'[i],`$${s}$`])),[`Effectif sous $${d15(bd[b])}$ : $${ef.slice(0,b).join('+')}=${C[b-1]}$, sur $N=${N}$.`],`$\\dfrac{${C[b-1]}}{${N}}${eqp15(p)}$`))}
    {const O=[...Array(k)].map((_,i)=>[String(i),cls(i)]);L.push(qItem(2,'Quelle est la classe médiane ?',String(j),O,[`$N=${N}$ ; effectifs cumulés : $${L15(C)}$.`,`La valeur de rang $${d15(N/2)}$ est dans la classe ${cls(j)}.`],`La classe médiane est ${cls(j)}.`))}
    {const O=[N,k,Math.max(...ef),N+ef[0]].map(String);const ok=new Set(O).size===4?O:[N,k,N+1,N+2].map(String);L.push(qItem(3,'Quel est l’effectif total ?','a',shuffle(r,ok.map((s,i)=>['abcd'[i],`$${s}$`])),[`On additionne les hauteurs : $${ef.join('+')}=${N}$.`],`$N=${N}$`))}
    return L.join('')},
  croise15(r){const CT=[['élèves',['font du sport en club','n’en font pas'],['élèves de 2<sup>de</sup>','élèves de 1<sup>re</sup>','élèves de T<sup>le</sup>'],['Sport en club','Pas de club'],['2<sup>de</sup>','1<sup>re</sup>','T<sup>le</sup>']],
      ['personnes interrogées',['habitent en ville','habitent à la campagne'],['cyclistes','automobilistes','usagers des transports en commun'],['Ville','Campagne'],['Vélo','Voiture','Transports en commun']],
      ['clients',['sont satisfaits','ne sont pas satisfaits'],['clients de moins de 25 ans','clients de 25 à 50 ans','clients de plus de 50 ans'],['Satisfait','Pas satisfait'],['Moins de 25 ans','25 à 50 ans','Plus de 50 ans']]];
    return shuffle(r,[...CT]).map((ct,n)=>{const[pop,rv,cn,rh,ch]=ct,M=[[0,1,2].map(()=>ri(r,10,90)),[0,1,2].map(()=>ri(r,10,90))],R=M.map(sum15),Cc=[0,1,2].map(j=>M[0][j]+M[1][j]),N=sum15(R),i=ri(r,0,1),j=ri(r,0,2),j2=(j+ri(r,1,2))%3;
      const T=tab15([['',...ch.map(h=>`<b>${h}</b>`)],...M.map((row,a)=>[rh[a],...m$15(row)])]),TT=tab15([['',...ch.map(h=>`<b>${h}</b>`),'<b>Total</b>'],...M.map((row,a)=>[rh[a],...m$15([...row,R[a]])]),['Total',...m$15([...Cc,N])]]);
      return li15(n,`Résultats d'une enquête auprès de ${N} ${pop} :${T}a) Quelle proportion des ${pop} ${rv[i]} ? b) Parmi les ${cn[j]}, quelle proportion ${rv[i]} ? c) Parmi les ${pop} qui ${rv[i]}, quelle proportion sont des ${cn[j2]} ? Arrondir au dixième de pourcent.`,
        [`On complète les totaux :`,TT,`a) Fréquence marginale : $\\dfrac{${R[i]}}{${N}}${eqp15(R[i]/N*100)}$.`,`b) On se place parmi les ${cn[j]} ($${Cc[j]}$) : $\\dfrac{${M[i][j]}}{${Cc[j]}}${eqp15(M[i][j]/Cc[j]*100)}$.`,`c) On se place parmi les ${pop} qui ${rv[i]} ($${R[i]}$) : $\\dfrac{${M[i][j2]}}{${R[i]}}${eqp15(M[i][j2]/R[i]*100)}$.`],
        `a) $${pc15(R[i]/N*100)}$ ; b) $${pc15(M[i][j]/Cc[j]*100)}$ ; c) $${pc15(M[i][j2]/R[i]*100)}$`)}).join('')},
  complete15(r){const CT=[['filles','garçons','sont demi-pensionnaires','demi-pensionnaires','Demi-pensionnaires','Externes','Filles','Garçons','élèves d’un lycée'],
      ['élèves de 2<sup>de</sup>','élèves de 1<sup>re</sup>','participent à l’association sportive','membres de l’AS','Membres de l’AS','Non-membres','2<sup>de</sup>','1<sup>re</sup>','élèves de 2<sup>de</sup> et de 1<sup>re</sup>'],
      ['clients de moins de 30 ans','clients de 30 ans ou plus','ont la carte de fidélité','titulaires de la carte','Carte','Pas de carte','Moins de 30 ans','30 ans ou plus','clients d’un magasin']];
    return shuffle(r,[...CT]).map((ct,n)=>{let N,p,pa,pb,A,B,a,b;
      for(;;){N=pick(r,[200,300,400,500,600,800]);p=pick(r,[35,40,45,55,60]);pa=pick(r,[20,25,30,40,50,60,75]);pb=pick(r,[10,20,25,30,40,50,60]);A=N*p/100;B=N-A;a=A*pa/100;b=B*pb/100;if(Number.isInteger(A)&&Number.isInteger(a)&&Number.isInteger(b)&&pa!==pb)break}
      const[gA,gB,verb,noun,r1,r2,c1,c2,popN]=ct;
      return li15(n,`On étudie ${N} ${popN}, dont $${p}\\,\\%$ de ${gA}. Parmi les ${gA}, $${pa}\\,\\%$ ${verb} ; parmi les ${gB}, $${pb}\\,\\%$ ${verb}. Dresser le tableau croisé des effectifs, puis calculer la proportion de ${gA} parmi les ${noun} (au dixième de pourcent).`,
        [`${gA[0].toUpperCase()+gA.slice(1)} : $${d15(p/100)}\\times${N}=${A}$ ; ${gB} : $${N}-${A}=${B}$.`,`Parmi eux : $${d15(pa/100)}\\times${A}=${a}$ et $${d15(pb/100)}\\times${B}=${b}$ ; on complète le reste par différence.`,
         tab15([['',`<b>${c1}</b>`,`<b>${c2}</b>`,'<b>Total</b>'],[r1,...m$15([a,b,a+b])],[r2,...m$15([A-a,B-b,N-a-b])],['Total',...m$15([A,B,N])]]),`Parmi les ${noun} ($${a+b}$), la proportion de ${gA} est $\\dfrac{${a}}{${a+b}}${eqp15(a/(a+b)*100)}$.`],
        `$${pc15(a/(a+b)*100)}$, et non $${pa}\\,\\%$`)}).join('')},
  langue15(r){let M,R,Cc,N;do{M=[[ri(r,15,80),ri(r,15,80)],[ri(r,15,80),ri(r,15,80)]];R=M.map(sum15);Cc=[M[0][0]+M[1][0],M[0][1]+M[1][1]];N=sum15(R)}while(Math.abs(M[0][0]/Cc[0]-M[0][0]/R[0])<.06||Math.abs(M[0][1]/Cc[1]-M[0][1]/R[0])<.06);
    const T=tab15([['','<b>Élèves de 2<sup>de</sup></b>','<b>Élèves de T<sup>le</sup></b>'],['Job d’été',...m$15(M[0])],['Pas de job',...m$15(M[1])]]),nm=['élèves de 2<sup>de</sup>','élèves de T<sup>le</sup>'],sh=['2<sup>de</sup>','T<sup>le</sup>'];
    const S=shuffle(r,[0,1,2,3]).map(k=>{const j=k%2,ok=r()<.5,cond=M[0][j]/Cc[j]*100,rev=M[0][j]/R[0]*100,all=M[0][j]/N*100;
      if(k<2)return[`« $${pc15(ok?cond:rev)}$ des ${nm[j]} ont eu un job d'été. »`,ok,`On se place parmi les ${nm[j]} : $\\dfrac{${M[0][j]}}{${Cc[j]}}${eqp15(cond)}$.`];
      return[`« $${pc15(ok?rev:cond)}$ des élèves qui ont eu un job d'été sont en ${sh[j]}. »`,ok,`On se place parmi les élèves qui ont eu un job ($${R[0]}$) : $\\dfrac{${M[0][j]}}{${R[0]}}${eqp15(rev)}$.`]});
    return S.map(([s,ok,why],n)=>qItem(n,`${n===0?`Enquête auprès de ${N} élèves :${T}`:'Avec le tableau de la question 1 : '}la phrase ${s} est-elle exacte ? (pourcentages arrondis au dixième)`,ok?'vrai':'faux',VF,[why],ok?'Exacte.':'Inexacte : la population de référence n’est pas la bonne.')).join('')},
  qcm15(r){const Q={
      med(){let v;do{v=[...Array(5)].map(()=>ri(r,1,20))}while(new Set([med15([...v].sort((a,b)=>a-b)),v[2],sum15(v)/5].map(x=>d15(r15(x,1)))).size<3);const s=[...v].sort((a,b)=>a-b);
        return{q:`La médiane de la série $${L15(v)}$ est :`,ch:[d15(s[2]),d15(v[2]),d15(r15(sum15(v)/5,1))],st:[`On range d’abord : $${L15(s)}$.`]}},
      lin(){const m=ri(r,8,14),b=ri(r,2,5),a=pick(r,[2,3]);return{q:`Une série a pour moyenne $${m}$. On ajoute $${b}$ à chaque valeur, puis on multiplie le résultat par $${a}$. La nouvelle moyenne vaut :`,ch:[`${a*(m+b)}`,`${a*m+b}`,`${m+b}`],st:[`$(${m}+${b})\\times${a}$, par linéarité.`]}},
      q1(){const N=pick(r,[10,13,18,22,30]);return{q:`Dans une série rangée de $${N}$ valeurs, $Q_1$ est la valeur de rang :`,ch:[`${rk15(N,.25)}`,`${Math.floor(N/4)||1}`,`${Math.round(N/2)}`].map((x,i,a)=>i===1&&x===a[0]?`${+x+1}`:x),st:[`$\\dfrac{${N}}{4}=${d15(N/4)}$, arrondi à l’entier supérieur si besoin.`]}},
      zero(){return{q:'L’écart type d’une série dont toutes les valeurs sont égales vaut :',ch:['0','1','\\text{cette valeur}'],st:['Tous les écarts à la moyenne sont nuls.']}},
      robust(){return{q:'Si l’on remplace la plus grande valeur d’une série par une valeur encore plus grande, quel indicateur ne change pas ?',ch:['\\text{la médiane}','\\text{la moyenne}','\\text{l’étendue}'],st:['La médiane ne dépend que du rang des valeurs centrales.']}},
      unit(){return{q:'Si les valeurs d’une série sont en cm, l’écart type est en :',ch:['\\text{cm}','\\text{cm}^2','\\text{sans unité}'],st:['La variance est en cm², sa racine carrée revient aux cm.']}},
      cond(){return{q:'« $30\\,\\%$ des filles du lycée font du judo » se calcule avec :',ch:['\\dfrac{\\text{filles judokas}}{\\text{filles}}','\\dfrac{\\text{filles judokas}}{\\text{judokas}}','\\dfrac{\\text{filles judokas}}{\\text{élèves du lycée}}'],st:['La population de référence est celle des filles.']}},
      hist(){return{q:'Dans un histogramme à classes de même amplitude, la hauteur de chaque rectangle est proportionnelle :',ch:['\\text{à l’effectif de la classe}','\\text{au centre de la classe}','\\text{à l’amplitude de la classe}'],st:['Avec des amplitudes égales, la largeur est la même pour tous les rectangles.']}},
      pond(){const a=ri(r,10,30),b=ri(r,10,30),ma=ri(r,9,12),mb=ma+ri(r,2,4);return{q:`Un groupe de $${a}$ élèves a $${ma}$ de moyenne, un groupe de $${b}$ élèves a $${mb}$. La moyenne de l’ensemble est :`,ch:[d15(r15((a*ma+b*mb)/(a+b),2)),d15((ma+mb)/2),d15(r15((a*mb+b*ma)/(a+b),2))],st:[`$\\dfrac{${a}\\times${ma}+${b}\\times${mb}}{${a+b}}$ : on pondère par les effectifs.`]}}};
    const keys=Object.keys(Q),list=[];let bag=[];while(list.length<8){if(!bag.length)bag=shuffle(r,[...keys]);const x=Q[bag.pop()]();x.ch=x.ch.map(s=>`$${s}$`);if(new Set(x.ch).size===x.ch.length)list.push(x)}
    return qcmRender(r,list)}
});
INIT[15]=root=>{
  const put=(id,h)=>{const d=root.querySelector('#'+id);if(d)d.innerHTML=h};
  put('f15a',boxfig15([{min:3,q1:8,me:12,q3:15,max:22}],0,24,2,{names:true}));
  put('f15b',boxfig15([{min:3,q1:7,me:12,q3:21,max:40}],0,40,5));
  put('f15c',histfig15([0,10,20,30,40,50],[8,14,15,8,5],{u:'min'}));
  put('f15d',polyfig15([0,10,20,30,40,50],[8,14,15,8,5],22));
  put('f15e',histfig15([120,140,160,180,200,220],[6,11,14,7,2],{u:'g'}));
  put('f15f',boxfig15([{min:4,q1:9,me:11,q3:13,max:17,lab:'2<tspan baseline-shift="super" font-size="10">de</tspan> A'},{min:3,q1:8,me:12,q3:15,max:19,lab:'2<tspan baseline-shift="super" font-size="10">de</tspan> B',col:'var(--vio)'}],0,20,2));
  /* la valeur extrême */
  const A=root.querySelector('#aberr');if(!A)return;const inp=A.querySelector('input'),pl=A.querySelector('.tplot'),out=A.querySelector('.tout'),base=[12,15,15,18,20,22];
  const go=()=>{const v=+inp.value,s=[...base,v].sort((a,b)=>a-b),m=sum15(s)/7,me=s[3],W=440,L=20,R=20,X=x=>L+x/120*(W-L-R),ya=86;
    let g=`<svg viewBox="0 0 ${W} 150" style="max-width:${W}px" role="img" aria-label="Les sept temps sur un axe, avec la moyenne et la médiane"><line x1="${L-6}" y1="${ya}" x2="${W-R+6}" y2="${ya}" class="axl"/>`;
    for(let t=0;t<=120;t+=10)g+=`<line x1="${X(t)}" y1="${ya-4}" x2="${X(t)}" y2="${ya+4}" class="axl"/><text x="${X(t)}" y="${ya+19}" text-anchor="middle" class="pxt">${t}</text>`;
    const cnt={},dot=(t,c)=>{const k=cnt[t]=(cnt[t]||0)+1;return `<circle cx="${X(t)}" cy="${ya-10-(k-1)*13}" r="5.5" style="fill:${c}"/>`};base.forEach(t=>g+=dot(t,'var(--ink)'));g+=dot(v,'var(--ok)');
    g+=`<path d="M${X(me)} ${ya-48}l-7 -12h14z" style="fill:var(--red)"/><text x="${X(me)}" y="${ya-64}" text-anchor="middle" class="vfl" style="fill:var(--red);font-size:13px">médiane</text>`;
    g+=`<path d="M${X(m)} ${ya+28}l-7 12h14z" style="fill:var(--blue)"/><text x="${X(m)}" y="${ya+56}" text-anchor="middle" class="vfl" style="fill:var(--blue);font-size:13px">moyenne</text>`;
    pl.innerHTML=`<div class="vf">${g}</svg></div>`;
    out.textContent=`7e temps : ${v} min  ·  moyenne ≈ ${sv15(+m.toFixed(1))} min  ·  médiane = ${me} min`};
  inp.addEventListener('input',go);go();
};
