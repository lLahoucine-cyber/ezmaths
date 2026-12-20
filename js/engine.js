
const R=String.raw;
const SETS=['N','Z','D','Q','R'],RANK={N:0,Z:1,D:2,Q:3,R:4};
const SYM={N:'ℕ',Z:'ℤ',D:'𝔻',Q:'ℚ',R:'ℝ'};
const TX={N:R`\mathbb{N}`,Z:R`\mathbb{Z}`,D:R`\mathbb{D}`,Q:R`\mathbb{Q}`,R:R`\mathbb{R}`};
const NAME={N:'entiers naturels',Z:'entiers relatifs',D:'décimaux',Q:'rationnels',R:'réels'};
const NONSQ=[2,3,5,6,7,8,10,11,12,13,14,15,17,18,19,20,21,22,23,24,26,27,28,29,30];
const INF=Infinity;

function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const ri=(r,a,b)=>a+Math.floor(r()*(b-a+1));
const pick=(r,arr)=>arr[Math.floor(r()*arr.length)];
const shuffle=(r,arr)=>{for(let i=arr.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}return arr};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const comma=s=>s.replace('.','{,}');
const dec=x=>comma(x.toFixed(6).replace(/0+$/,'').replace(/\.$/,''));
const trunc=(x,n)=>comma((Math.trunc(x*10**n)/10**n).toFixed(n));
const tn=v=>v===-INF?R`-\infty`:v===INF?R`+\infty`:dec(v);
const sv=v=>String(+v.toFixed(4)).replace('-','−').replace('.',',');
const fx=(n,d)=>d===1?String(n):(n<0?R`-\dfrac{${-n}}{${d}}`:R`\dfrac{${n}}{${d}}`);
function factor(n){const f=[];let m=n;for(let p=2;p<=m;p++){let k=0;while(m%p===0){m/=p;k++}if(k)f.push(k>1?`${p}^${k}`:`${p}`)}return f.join(R`\times `)}
function rest25(d){while(d%2===0)d/=2;while(d%5===0)d/=5;return d}
function smallP(m){for(let p=2;p<=m;p++)if(m%p===0)return p;return m}
function classRat(n,d){const g=gcd(n,d);n/=g;d/=g;if(d===1)return n>=0?'N':'Z';return rest25(d)===1?'D':'Q'}

/* ---------- Partie 1 : générateurs de nombres ---------- */
function ratSteps(n,d){
  const s=[],g=gcd(n,d),a=n/g,b=d/g;
  if(d!==1&&g>1)s.push(R`On simplifie par $${g}$ : $${fx(n,d)}=${fx(a,b)}$.`);
  const c=classRat(a,b),fb=factor(b)===String(b)?`$${b}$`:`$${b}=${factor(b)}$`;
  if(c==='N')s.push(R`$${a}$ est un entier positif.`);
  else if(c==='Z')s.push(R`$${a}$ est un entier négatif : il est dans $\mathbb{Z}$ mais pas dans $\mathbb{N}$.`);
  else if(c==='D')s.push(R`Le dénominateur ${fb} n'a que 2 et 5 comme facteurs premiers, donc l'écriture décimale s'arrête : $${fx(a,b)}=${dec(a/b)}$.`);
  else s.push(R`Le dénominateur ${fb} contient le facteur premier $${smallP(rest25(b))}$, donc l'écriture décimale ne s'arrête jamais : $${fx(a,b)}\approx${trunc(a/b,5)}\ldots$`);
  return s;
}
const mk=(tex,n,d,pre=[])=>({tex,v:n/d,set:classRat(n,d),steps:[...pre,...ratSteps(n,d)]});
function coprime(r,d,max){let n;do{n=ri(r,1,max)}while(gcd(n,d)!==1||n%d===0);return n}
const G={
  nSqrt:r=>{const k=ri(r,2,15);return{tex:R`\sqrt{${k*k}}`,v:k,set:'N',steps:[R`$${k}^2=${k*k}$ et $${k}\geq0$, donc $\sqrt{${k*k}}=${k}$, un entier positif.`]}},
  nFrac:r=>{const b=ri(r,2,9),k=ri(r,2,12);return mk(fx(k*b,b),k*b,b)},
  zNeg:r=>{if(r()<.5){const b=ri(r,2,9),k=ri(r,1,12);return mk(fx(-k*b,b),-k*b,b)}
    const c=ri(r,3,12),a=ri(r,1,c-1);return mk(R`${a}-\sqrt{${c*c}}`,a-c,1,[R`$\sqrt{${c*c}}=${c}$ donc $${a}-\sqrt{${c*c}}=${a}-${c}=${a-c}$.`])},
  dFrac:r=>{const d=pick(r,[2,4,5,8,10,20,25,40]),n=coprime(r,d,3*d),m=pick(r,[1,1,3,6,7]),sg=r()<.35?-1:1;return mk(fx(sg*n*m,d*m),sg*n*m,d*m)},
  dWritten:r=>{const k=ri(r,1,3),ip=ri(r,0,20);let f=ri(r,1,10**k-1);while(f%10===0)f++;const sg=r()<.3?-1:1;
    const x=sg*(ip+f/10**k),s=comma(x.toFixed(k)),N=Math.round(Math.abs(x)*10**k)*sg;
    return{tex:s,v:x,set:'D',steps:[R`Il s'écrit avec ${k} chiffre${k>1?'s':''} après la virgule : $${s}=\dfrac{${N}}{10^{${k}}}$.`,R`Ce n'est pas un entier, donc il n'est pas dans $\mathbb{Z}$.`]}},
  dSqrt:r=>{const a=ri(r,1,9),sq=comma((a*a/100).toFixed(2)),rt=comma((a/10).toFixed(1));
    return{tex:R`\sqrt{${sq}}`,v:a/10,set:'D',steps:[R`$${rt}^2=${sq}$ et $${rt}\geq0$, donc $\sqrt{${sq}}=${rt}$.`,R`$${rt}$ a un seul chiffre après la virgule et n'est pas entier.`]}},
  qFrac:r=>{const d=pick(r,[3,6,7,9,11,12,15]),n=coprime(r,d,3*d),m=pick(r,[1,1,2,4]),sg=r()<.35?-1:1;return mk(fx(sg*n*m,d*m),sg*n*m,d*m)},
  qPiege:r=>{const a=ri(r,2,20),d=pick(r,[3,4,6,7,8,9,12]);return mk(R`\dfrac{(\sqrt{${a}})^2}{${d}}`,a,d,[R`$(\sqrt{${a}})^2=${a}$, donc le nombre vaut $${fx(a,d)}$.`])},
  rSqrt:r=>{const n=pick(r,NONSQ),f=Math.floor(Math.sqrt(n)),k=ri(r,2,7),t=ri(r,0,3);
    const tex=[R`\sqrt{${n}}`,R`${k}\sqrt{${n}}`,R`\dfrac{\sqrt{${n}}}{${k}}`,R`-\sqrt{${n}}`][t],v=[1,k,1/k,-1][t]*Math.sqrt(n);
    const s=[R`$${f}^2=${f*f}<${n}<${(f+1)**2}=${f+1}^2$ : $${n}$ n'est pas un carré parfait, donc $\sqrt{${n}}\approx${trunc(Math.sqrt(n),4)}\ldots$ est irrationnel.`];
    if(t)s.push(R`Multiplier ou diviser un irrationnel par un entier non nul donne encore un irrationnel.`);return{tex,v,set:'R',steps:s}},
  rPi:r=>{const k=ri(r,2,9),t=r()<.5;return{tex:t?R`${k}\pi`:R`\dfrac{\pi}{${k}}`,v:t?k*Math.PI:Math.PI/k,set:'R',
    steps:[R`$\pi\approx3{,}14159\ldots$ est irrationnel ; ${t?'le multiplier':'le diviser'} par $${k}$ donne encore un irrationnel.`]}}
};
const POOL=Object.keys(G);
const corr=(steps,ccl)=>`<div class="corr"><span class="tag">Correction</span>${steps.map(s=>s.startsWith('<')?s:`<p>${s}</p>`).join('')}<p class="ccl">${ccl}</p></div>`;
const draw=(r,n,pool=POOL)=>{const out=[];let bag=[];while(out.length<n){if(!bag.length)bag=shuffle(r,[...pool]);out.push(G[bag.pop()](r))}return out};
const choiceBtns=(opts,lbl)=>`<div class="pick">${opts.map((o,i)=>`<button type="button" data-v="${o[0]}" aria-label="${o[2]||o[1]}">${o[1]}</button>`).join('')}</div>`;

/* ---------- Partie 2 : intervalles ---------- */
const texI=I=>`${I.ca?'[':']'}${tn(I.a)}\\,;${tn(I.b)}${I.cb?']':'['}`;
const texU=L=>L.map(texI).join(R`\cup`);
const le=c=>c?R`\leq `:R`\lt `;
function ineq(I,x='x'){if(I.a===-INF)return `${x}${le(I.cb)}${tn(I.b)}`;if(I.b===INF)return `${x}${I.ca?R`\geq `:R`\gt `}${tn(I.a)}`;return `${tn(I.a)}${le(I.ca)}${x}${le(I.cb)}${tn(I.b)}`}
const inI=(I,x)=>(x>I.a||(x===I.a&&I.ca))&&(x<I.b||(x===I.b&&I.cb));
function randIv(r,inf=true){if(inf&&r()<.25){if(r()<.5)return{a:-INF,b:ri(r,-6,8),ca:false,cb:r()<.5};return{a:ri(r,-8,6),b:INF,ca:r()<.5,cb:false}}
  const a=ri(r,-8,5);return{a,b:a+ri(r,2,8),ca:r()<.5,cb:r()<.5}}
function inter(I,J){let a,ca,b,cb;
  if(I.a>J.a){a=I.a;ca=I.ca}else if(J.a>I.a){a=J.a;ca=J.ca}else{a=I.a;ca=I.ca&&J.ca}
  if(I.b<J.b){b=I.b;cb=I.cb}else if(J.b<I.b){b=J.b;cb=J.cb}else{b=I.b;cb=I.cb&&J.cb}
  if(a>b||(a===b&&!(ca&&cb)))return null;return{a,b,ca,cb}}
function union(I,J){const[P,Q]=I.a<=J.a?[I,J]:[J,I];
  if(!(Q.a<P.b||(Q.a===P.b&&(P.cb||Q.ca))))return[P,Q];
  const a=P.a,ca=P.a===Q.a?(P.ca||Q.ca):P.ca;let b,cb;if(P.b>Q.b){b=P.b;cb=P.cb}else if(Q.b>P.b){b=Q.b;cb=Q.cb}else{b=P.b;cb=P.cb||Q.cb}
  return[{a,b,ca,cb}]}
function boundTxt(I){const s=[];
  if(I.a!==-INF)s.push(R`$${tn(I.a)}$ est ${I.ca?'inclus : crochet tourné vers le nombre':'exclu : crochet tourné vers l\'extérieur'}.`);else s.push(R`Pas de borne à gauche : on écrit $-\infty$, avec un crochet ouvert.`);
  if(I.b!==INF)s.push(R`$${tn(I.b)}$ est ${I.cb?'inclus : crochet tourné vers le nombre':'exclu : crochet tourné vers l\'extérieur'}.`);else s.push(R`Pas de borne à droite : on écrit $+\infty$, avec un crochet ouvert.`);
  return s}

/* droite graduée */
function axis(o){
  const ivs=o.ivs||[],pts=o.pts||[],fin=[];
  ivs.forEach(I=>{if(isFinite(I.a))fin.push(I.a);if(isFinite(I.b))fin.push(I.b)});pts.forEach(p=>fin.push(p.v));if(o.arcs)fin.push(o.arcs.c-o.arcs.r,o.arcs.c+o.arcs.r);
  let lo=Math.floor(Math.min(...fin))-1,hi=Math.ceil(Math.max(...fin))+1;
  if(hi-lo<6){const m=6-(hi-lo);lo-=Math.ceil(m/2);hi+=Math.floor(m/2)}
  const span=hi-lo,step=span<=14?1:span<=26?2:5;
  const nl=o.onAxis?0:Math.max(0,...ivs.map(I=>(I.lv||0)+1));
  const W=440,L=16,Rt=W-24,ay=(o.arcs?50:14)+nl*20,H=ay+30;
  const X=v=>{const t=v===-INF?lo-.8:v===INF?hi+.8:v;return+(L+(t-(lo-.8))/(span+1.6)*(Rt-L)).toFixed(1)};
  const br=(x,y,side,cl,col)=>{const d=cl?(side==='L'?1:-1):(side==='L'?-1:1);return `<path d="M${x+6*d},${y-9}H${x}V${y+9}H${x+6*d}" fill="none" style="stroke:${col};stroke-width:2.5"/>`};
  let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Droite graduée">`;
  s+=`<line x1="${L-6}" y1="${ay}" x2="${W-6}" y2="${ay}" class="axl"/><path d="M${W-13},${ay-5}L${W-5},${ay}L${W-13},${ay+5}" class="axl" fill="none"/>`;
  for(let k=Math.ceil(lo/step)*step;k<=hi;k+=step)s+=`<line x1="${X(k)}" y1="${ay-4}" x2="${X(k)}" y2="${ay+4}" class="axl"/><text x="${X(k)}" y="${ay+21}" text-anchor="middle" class="axt">${sv(k)}</text>`;
  if(o.arcs){const{c,r}=o.arcs,col='var(--red)';[c-r,c+r].forEach(e=>{const m=(X(c)+X(e))/2;s+=`<path d="M${X(c)},${ay-3}Q${m},${ay-42} ${X(e)},${ay-3}" fill="none" style="stroke:${col};stroke-width:1.8"/><text x="${m}" y="${ay-27}" text-anchor="middle" class="axn" style="fill:${col}">${sv(r)}</text>`});
    s+=`<circle cx="${X(c)}" cy="${ay}" r="4.5" style="fill:${col}"/>`}
  const named={};
  ivs.forEach(I=>{const y=o.onAxis?ay:ay-20*(nl-(I.lv||0)),col=I.col||'var(--blue)',x1=X(I.a),x2=X(I.b);
    s+=`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" style="stroke:${col};stroke-width:4"/>`;
    [[I.a,x1,'L',I.ca],[I.b,x2,'R',I.cb]].forEach(([v,x,sd,cl])=>{if(isFinite(v)){s+=br(x,y,sd,cl,col);if(!o.onAxis)s+=`<line x1="${x}" y1="${y+9}" x2="${x}" y2="${ay}" stroke-dasharray="3 3" style="stroke:${col};opacity:.55"/>`}});
    if(I.name&&!named[I.name]){named[I.name]=1;const right=x2<W-70,left=x1>70;
      s+=`<text x="${right?x2+12:left?x1-12:(x1+x2)/2}" y="${right||left?y+5:y-7}" text-anchor="${right?'start':left?'end':'middle'}" class="axn" style="fill:${col}">${I.name}</text>`}});
  pts.forEach(p=>{const col=p.col||'var(--ok)';s+=`<circle cx="${X(p.v)}" cy="${ay}" r="5.5" style="fill:${col}"/>`;if(p.name)s+=`<text x="${X(p.v)}" y="${ay-11}" text-anchor="middle" class="axn" style="fill:${col}">${p.name}</text>`});
  return s+'</svg>'}
const AX=o=>`<div class="ax">${axis(o)}</div>`;
const C1='var(--blue)',C2='var(--red)',C3='var(--ok)',C4='var(--vio)';

/* ---------- Partie 3 : valeur absolue ---------- */
const absX=c=>c===0?'|x|':c>0?`|x-${c}|`:`|x+${-c}|`;
function absSolve(c,r,op){
  const st=[c<0?R`$${absX(c)}=|x-(${c})|$ : c'est la distance entre $x$ et $${c}$.`:R`$${absX(c)}$ est la distance entre $x$ et $${c}$.`];
  const a=c-r,b=c+r;let ccl,o={arcs:{c,r}};
  if(op==='='){st.push(R`Cette distance vaut exactement $${r}$ : on part de $${c}$ et on recule ou on avance de $${r}$, donc $x=${c}-${r}=${a}$ ou $x=${c}+${r}=${b}$.`);ccl=R`$S=\{${a}\,;${b}\}$`;o.pts=[{v:a},{v:b}]}
  else if(op===R`\leq`||op==='<'){const cl=op!=='<';st.push(R`Cette distance est ${cl?'au plus':'strictement inférieure à'} $${r}$ : $x$ est entre $${a}$ et $${b}$, bornes ${cl?'comprises':'exclues'}.`);const I={a,b,ca:cl,cb:cl,col:C3};ccl=`$S=${texI(I)}$`;o.ivs=[I];o.onAxis=true}
  else{const cl=op!=='>';st.push(R`Cette distance est ${cl?'au moins':'strictement supérieure à'} $${r}$ : $x$ est à gauche de $${a}$ ou à droite de $${b}$, bornes ${cl?'comprises':'exclues'}.`);const L=[{a:-INF,b:a,ca:false,cb:cl,col:C3},{a:b,b:INF,ca:cl,cb:false,col:C3}];ccl=`$S=${texU(L)}$`;o.ivs=L;o.onAxis=true}
  st.push(AX(o));return{st,ccl}}

/* ---------- Constructeurs d'exercices ---------- */
const BUILD={},INIT={};
const iv=(a,b,ca,cb,x)=>({a,b,ca,cb,...x});
/* ---------- Chapitre 2 : outils ---------- */
const SIEVE=(()=>{const N=5000,s=new Uint8Array(N+1).fill(1);s[0]=s[1]=0;for(let i=2;i*i<=N;i++)if(s[i])for(let j=i*i;j<=N;j+=i)s[j]=0;return s})();
const isP=n=>n>=2&&n<=5000&&!!SIEVE[n];
const PRIMES=[...Array(5001).keys()].filter(isP);
const big=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,R`\,`);
const pf=n=>{const f=[];let m=n;for(let p=2;p*p<=m;p++)while(m%p===0){f.push(p);m/=p}if(m>1)f.push(m);return f};
const powTex=f=>{const c={};f.forEach(p=>c[p]=(c[p]||0)+1);return Object.keys(c).map(Number).sort((a,b)=>a-b).map(p=>c[p]>1?`${p}^${c[p]}`:`${p}`).join(R`\times `)};
const ladder=n=>{let m=n,rows='';for(const p of pf(n)){rows+=`<tr><td>${m}</td><td>${p}</td></tr>`;m/=p}return `<table class="lad"><tbody>${rows}<tr><td>1</td><td></td></tr></tbody></table>`};
const divisors=n=>{const L=[],H=[];for(let d=1;d*d<=n;d++)if(n%d===0){L.push(d);if(d*d!==n)H.unshift(n/d)}return[...L,...H]};
const par=n=>n%2===0?'pair':'impair';
const VF=[['vrai','Vrai'],['faux','Faux']],PI=[['pair','Pair'],['impair','Impair']];
const qBtns=opts=>`<div class="pick qcm">${opts.map(o=>`<button type="button" data-v="${o[0]}">${o[1]}</button>`).join('')}</div>`;
const qItem=(i,stmt,ans,opts,steps,ccl)=>`<li class="q" data-max="1" data-a="${ans}"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">${stmt}</span>${qBtns(opts)}</div>${corr(steps,ccl)}</li>`;
const ol=(items,i0=0)=>items.map((h,i)=>h.replace('<span class="lab">0.',`<span class="lab">${i+1}.`)).join('');
function qcmRender(r,list){return list.map((x,i)=>{const n=x.ch.length,ord=shuffle(r,[...Array(n).keys()]);
  return `<li class="q" data-max="1" data-a="${ord.indexOf(0)}"><div class="ql"><span class="lab">${i+1}.</span><span class="nb">${x.q}</span><div class="pick qcm">${ord.map((k,j)=>`<button type="button" data-v="${j}">${x.ch[k]}</button>`).join('')}</div></div>${corr(x.st,`Bonne réponse : ${x.ch[0]}`)}</li>`}).join('')}
function primeSteps(n){const s=Math.sqrt(n),ps=PRIMES.filter(p=>p<=s),st=[R`$\sqrt{${n}}\approx${trunc(s,1)}$ : on teste les nombres premiers jusqu'à $${ps[ps.length-1]}$.`],ds=String(n).split('').map(Number),sum=ds.reduce((a,b)=>a+b,0);
  for(const p of ps){if(n%p===0){st.push(R`$${n}=${p}\times${n/p}$ : ${n} est divisible par ${p}.`);return{st,prime:false}}
    st.push(p===2?`Pas par $2$ : il se termine par $${n%10}$, chiffre impair.`:p===3?`Pas par $3$ : la somme des chiffres vaut $${sum}$, qui n'est pas un multiple de $3$.`:p===5?`Pas par $5$ : il ne se termine ni par $0$ ni par $5$.`:R`Pas par $${p}$ : $${n}=${p}\times${Math.floor(n/p)}+${n%p}$, le reste n'est pas nul.`)}
  return{st,prime:true}}
function kExpr(r){const t=ri(r,0,3),b=ri(r,0,9),bs=b?`+${b}`:'';
  if(t===0||t===1){const a=ri(r,2,9),v=t?'k^2':'k',e=`${a}${v}${bs}`;
    if(a%2===0){const h=a/2,q=(b-b%2)/2,inner=`${h===1?'':h}${v}${q?`+${q}`:''}`;return{e,ans:b%2?'impair':'pair',st:[b%2?R`$${e}=2(${inner})+1$, de la forme $2k'+1$ avec $k'$ entier.`:R`$${e}=2(${inner})$, de la forme $2k'$ avec $k'$ entier.`]}}
    return{e,ans:'dep',st:[R`Avec $k=0$ : $${e}=${b}$, ${par(b)}. Avec $k=1$ : $${e}=${a+b}$, ${par(a+b)}. La parité change selon $k$.`]}}
  if(t===2){const e=`k(k+1)${bs}`;return{e,ans:b%2?'impair':'pair',st:[`$k(k+1)$ est le produit de deux entiers consécutifs, donc pair.`,b?`On ajoute $${b}$, ${par(b)} : pair + ${par(b)} donne ${par(b)}.`:'Rien n’est ajouté.']}}
  const e=`(2k+1)^2${bs}`;return{e,ans:b%2?'pair':'impair',st:[`$2k+1$ est impair, donc son carré est impair.`,b?`On ajoute $${b}$, ${par(b)} : impair + ${par(b)} donne ${b%2?'pair':'impair'}.`:'Rien n’est ajouté.']}}
function bigPar(r){const N=ri(r,100000,9999999),M=ri(r,10000,999999),c=ri(r,1,9),t=ri(r,0,3),pN=N%2,pM=M%2;
  const ln=(x,p)=>`$${big(x)}$ se termine par $${x%10}$ : il est ${p?'impair':'pair'}.`;
  if(t===0){const sq=pN,res=(sq+c)%2;return{e:`${big(N)}^2+${c}`,ans:res?'impair':'pair',st:[ln(N,pN),`Son carré est ${sq?'impair (impair × impair)':'pair (pair × pair)'}.`,`On ajoute $${c}$, ${par(c)} : le total est ${res?'impair':'pair'}.`]}}
  if(t===1){const res=pN*pM;return{e:`${big(N)}\\times${big(M)}`,ans:res?'impair':'pair',st:[ln(N,pN),ln(M,pM),res?'impair × impair donne impair.':'Un des facteurs est pair, donc le produit est pair.']}}
  if(t===2){const res=(pN*pM+c)%2;return{e:`${big(N)}\\times${big(M)}+${c}`,ans:res?'impair':'pair',st:[ln(N,pN),ln(M,pM),`Le produit est ${pN*pM?'impair':'pair'} ; on ajoute $${c}$, ${par(c)} : le total est ${res?'impair':'pair'}.`]}}
  const res=(pN+pM)%2;return{e:`${big(N)}^2+${big(M)}`,ans:res?'impair':'pair',st:[ln(N,pN),`Son carré est ${pN?'impair':'pair'}.`,ln(M,pM),`${pN?'impair':'pair'} + ${pM?'impair':'pair'} donne ${res?'impair':'pair'}.`]}}
function trapComposite(r){const t=ri(r,0,2);if(t===0){let p,q;do{p=pick(r,[7,11,13,17,19]);q=pick(r,[7,11,13,17,19,23])}while(p*q>400);return p*q}
  if(t===1){let n;do{n=3*pick(r,PRIMES.filter(p=>p>10&&p<130))}while(n%2===0);return n}
  let n;do{n=ri(r,30,400)}while(isP(n)||n%2===0||n%5===0);return n}
function randDecomp(r,lo=30,hi=3000){let f,n;do{f=[];const c=ri(r,3,5);for(let i=0;i<c;i++)f.push(pick(r,[2,2,2,3,3,3,5,5,7,11,13]));n=f.reduce((a,b)=>a*b,1)}while(n<lo||n>hi);return n}
function fracPair(r){let a,b,g;do{const gf=[];for(let i=ri(r,1,3);i>0;i--)gf.push(pick(r,[2,2,3,3,5,7]));g=gf.reduce((x,y)=>x*y,1);a=ri(r,2,30);b=ri(r,2,30)}while(gcd(a,b)!==1||a===b||g*a>2000||g*b>2000||b===1);return{N:g*a,D:g*b,a,b}}
function cancelTex(N,D){const fn=pf(N),fd=pf(D),used=[...fd],com=[];fn.forEach(p=>{const i=used.indexOf(p);if(i>=0){used.splice(i,1);com.push(p)}});
  const mark=(f)=>{const c=[...com];return f.map(p=>{const i=c.indexOf(p);if(i>=0){c.splice(i,1);return `\\cancel{${p}}`}return `${p}`}).join(R`\times `)};
  return R`\dfrac{${N}}{${D}}=\dfrac{${mark(fn)}}{${mark(fd)}}`}


/* ---------- Chapitre 3 : polynômes ---------- */
const PL={mul:(p,q)=>{const r=Array(p.length+q.length-1).fill(0);p.forEach((x,i)=>q.forEach((y,j)=>r[i+j]+=x*y));return r},
  add:(p,q)=>{const n=Math.max(p.length,q.length),r=[];for(let i=0;i<n;i++)r.push((p[i]||0)+(q[i]||0));return r},
  sc:(p,k)=>p.map(c=>c*k),ev:(p,x)=>p.reduce((s,c,i)=>s+c*x**i,0)};
const mono=(c,i,v='x')=>{const m=i===0?'':i===1?v:`${v}^${i}`,a=Math.abs(c);return (c<0?'-':'')+(i>0&&a===1?m:`${a}${m}`)};
const msum=L=>{let s='';L.forEach(([c,i])=>{if(!c)return;const t=mono(c,i);s+=s?(c<0?t:'+'+t):t});return s||'0'};
const pt=p=>msum(p.map((c,i)=>[c,i]).reverse());
const pa=t=>t.startsWith('-')?`(${t})`:t;
/* facteur linéaire : {a,b,rev} → termes dans l'ordre d'affichage */
const lin=(a,b,rev=false)=>({a,b,rev,p:[b,a],T:rev?[[b,0],[a,1]]:[[a,1],[b,0]]});
const lt=F=>msum(F.T);
const nz=(r,lo,hi)=>{let v;do{v=ri(r,lo,hi)}while(!v);return v};
const randLin=(r,am=6,bm=9)=>lin(nz(r,-am,am),nz(r,-bm,bm),r()<.3);
function gridHTML(F,G){return `<div class="scroll"><table class="grid3"><tbody><tr><th>×</th>${G.T.map(([c,i])=>`<th>$${mono(c,i)}$</th>`).join('')}</tr>${F.T.map(([c,i])=>`<tr><th>$${mono(c,i)}$</th>${G.T.map(([d,j])=>`<td>$${mono(c*d,i+j)}$</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
function dev2Steps(F,G){const prods=[],terms=[];F.T.forEach(([c,i])=>G.T.forEach(([d,j])=>{prods.push(`${pa(mono(c,i))}\\times${pa(mono(d,j))}`);terms.push([c*d,i+j])}));
  return{prods,terms,res:PL.mul(F.p,G.p)}}
const sqTex=(c,i)=>i===0?(c<0?`(${c})^2`:`${c}^2`):(Math.abs(c)===1?(c<0?'(-x)^2':'x^2'):`(${mono(c,i)})^2`);


/* ---------- Fractions exactes ---------- */
const Fr=(n,d=1)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;return{n:n/g,d:d/g}};
const fA=(a,b)=>Fr(a.n*b.d+b.n*a.d,a.d*b.d),fS=(a,b)=>Fr(a.n*b.d-b.n*a.d,a.d*b.d),fM=(a,b)=>Fr(a.n*b.n,a.d*b.d),fD=(a,b)=>Fr(a.n*b.d,a.d*b.n);
const ft=f=>f.d===1?`${f.n}`:(f.n<0?R`-\dfrac{${-f.n}}{${f.d}}`:R`\dfrac{${f.n}}{${f.d}}`);
const rawF=(n,d)=>R`\dfrac{${n}}{${d}}`;
const lcm=(a,b)=>a/gcd(a,b)*b;
const fEq=(a,b)=>a.n===b.n&&a.d===b.d;
function simpStep(n,d){const f=Fr(n,d);return (f.n!==n||f.d!==d)?`=${ft(f)}`:''}
function addSub(a,b,op){/* a,b = {n,d} non réduits affichés tels quels */const L=lcm(a.d,b.d),ka=L/a.d,kb=L/b.d,N=a.n*ka+(op==='+'?1:-1)*b.n*kb;
  let s=`$${rawF(a.n,a.d)}${op}${rawF(b.n,b.d)}`;if(ka>1||kb>1)s+=`=${ka>1?rawF(`${a.n}\\times${ka}`,`${a.d}\\times${ka}`):rawF(a.n,a.d)}${op}${kb>1?rawF(`${b.n}\\times${kb}`,`${b.d}\\times${kb}`):rawF(b.n,b.d)}=${rawF(a.n*ka,L)}${op}${rawF(b.n*kb,L)}`;
  s+=`=${rawF(N,L)}${simpStep(N,L)}$`;return{s,res:Fr(N,L),L}}

/* ---------- Racines ---------- */
const SQF=[2,3,5,6,7,10,11,13,14,15];
const rt=(k,c)=>c===1?`${k}`:(k===1?R`\sqrt{${c}}`:k===-1?R`-\sqrt{${c}}`:R`${k}\sqrt{${c}}`);


/* =====================================================================
   Les programmes de chaque classe sont décrits dans <classe>/programme.js.
   Ajouter un chapitre : compléter « parts » dans programme.js,
   puis créer <classe>/chapitres/chN.html et <classe>/js/chN.js.
   ===================================================================== */
const PROGRAMMES={};
let PARTIES=[],CHAPTERS=[],AVAIL=[],PROG=null;


/* ---------- Classes (page d'accueil) ---------- */
const LEVELS=[
  {c:'col',k:'6',id:'6e',lab:'Sixième',th:['Nombres entiers et décimaux','Fractions','Droites, angles, symétrie axiale','Périmètres et aires','Proportionnalité']},
  {c:'col',k:'5',id:'5e',lab:'Cinquième',th:['Nombres relatifs','Addition de fractions','Premiers calculs littéraux','Symétrie centrale, parallélogrammes','Statistiques']},
  {c:'col',k:'4',id:'4e',lab:'Quatrième',th:['Puissances','Opérations sur les fractions','Calcul littéral et équations','Théorème de Pythagore','Probabilités']},
  {c:'col',k:'3',id:'3e',lab:'Troisième',th:['Arithmétique, nombres premiers','Identités remarquables, équations','Fonctions linéaires et affines','Thalès et trigonométrie','Préparation au brevet']},
  {c:'lyc',k:'2',id:'2de',sup:'de',lab:'Seconde',href:'#sommaire',th:['Nombres réels et entiers','Calcul littéral, équations','Fonctions de référence','Vecteurs et droites','Statistiques, probabilités, Python']},
  {c:'lyc',k:'1',id:'1re-es',sup:'re',lab:'Enseignement scientifique',th:[]},
  {c:'lyc',k:'1',id:'1re-spe',sup:'re',lab:'Spécialité maths',th:[]},
  {c:'lyc',k:'T',id:'tle-spe',sup:'le',lab:'Spécialité maths',th:[]},
  {c:'lyc',k:'T',id:'tle-comp',sup:'le',lab:'Maths complémentaires',th:[]},
  {c:'lyc',k:'T',id:'tle-exp',sup:'le',lab:'Maths expertes',th:[]}];
function buildLevels(){const card=L=>{const inner=`<span class="big">${L.k}<sup>${L.sup||'e'}</sup></span><span class="nm">${L.lab.replace(/ \(.*\)/,'')}</span>`;
    return `<a class="lv ${L.c}${L.href?'':' soon'}" href="${L.href||'#classe-'+L.id}">${inner}</a>`};
  document.getElementById('levels').innerHTML=[['col','Collège',''],['lyc','Lycée','']].map(([c,t,s])=>`<section class="cycle"><h2>${t} <small>${s}</small></h2><div class="lvgrid">${LEVELS.filter(L=>L.c===c).map(card).join('')}</div></section>`).join('')}

/* ---------- Rendu des exercices ---------- */
/* « ]-3 » : on traite le crochet ouvrant renversé comme une ouverture, sinon KaTeX espace le signe moins comme une soustraction */
const fixIv=m=>m.replace(/(?<!\\left|\\right)\](?=\s*-)/g,'\\mathopen{]}');
function math(el){try{renderMathInElement(el,{delimiters:[{left:'$',right:'$',display:false}],throwOnError:false,preProcess:fixIv})}catch(e){}}
const hash=s=>[...s].reduce((h,c)=>h*31+c.charCodeAt(0)|0,7);
function addBar(c){c.insertAdjacentHTML('beforeend',`<div class="bar"><button class="primary" data-act="new">Nouvel énoncé</button>${c.hasAttribute('data-check')?'<button data-act="check">Vérifier</button>':''}<button data-act="sol">Voir la correction</button><label class="ser">Série n° <input class="seed" type="number" inputmode="numeric" min="1" max="99999"></label><span class="score" aria-live="polite"></span></div><div class="body"></div>`);
  c.querySelector('.seed').addEventListener('change',()=>render(c))}
function render(c){const inp=c.querySelector('.seed');let s=parseInt(inp.value,10);if(!(s>0)){s=ri(Math.random,1000,9999);inp.value=s}
  const b=c.querySelector('.body');
  try{const html=BUILD[c.dataset.ex](rng(s*97+hash(c.dataset.ex))).replace(/\\(times|gt|lt|leq|geq)(?=[a-zA-Z])/g,'\\$1 ');b.innerHTML=html.startsWith('<li')?`<ol class="qs">${html}</ol>`:html}
  catch(e){b.innerHTML='<p>Cet exercice n’a pas pu être généré. Essaie « Nouvel énoncé ».</p>';console.error(e)}
  c.classList.remove('show');c.querySelector('[data-act=sol]').textContent='Voir la correction';c.querySelector('.score').textContent='';math(b)}
function score(c){const qs=c.querySelectorAll('.q[data-a]'),d=c.querySelectorAll('.q[data-done]').length,f=c.querySelectorAll('.q[data-first]').length;
  c.querySelector('.score').textContent=`${f} réussie${f>1?'s':''} du premier coup · ${d}/${qs.length} faites`}

document.addEventListener('click',e=>{
  const b=e.target.closest('.pick button');
  if(b){const q=b.closest('.q');if(q.dataset.done||b.classList.contains('ko'))return;const ok=b.dataset.v===q.dataset.a;b.classList.add(ok?'ok':'ko');
    const err=+(q.dataset.err||0)+(ok?0:1);q.dataset.err=err;
    if(ok||err>=+(q.dataset.max||2)){q.dataset.done=1;if(ok&&!err)q.dataset.first=1;q.classList.add('open');q.querySelector(`.pick [data-v="${q.dataset.a}"]`).classList.add('ok')}
    score(b.closest('.card'));return}
  const cell=e.target.closest('.cell');
  if(cell){const u=cell.querySelector('.u'),seq=['','∈','∉'];u.textContent=seq[(seq.indexOf(u.textContent)+1)%3];cell.classList.remove('ok','ko');return}
  const g=e.target.closest('[data-go]');if(g){document.getElementById(g.dataset.go).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});return}
  const a=e.target.closest('[data-act]');if(!a)return;const c=a.closest('.card');
  if(a.dataset.act==='new'){c.querySelector('.seed').value=ri(Math.random,1000,99999);render(c)}
  else if(a.dataset.act==='sol'){const on=c.classList.toggle('show');a.textContent=on?'Masquer la correction':'Voir la correction'}
  else if(a.dataset.act==='check'){const cs=[...c.querySelectorAll('.cell')];let n=0;
    cs.forEach(x=>{const ok=x.querySelector('.u').textContent===x.dataset.a;x.classList.toggle('ok',ok);x.classList.toggle('ko',!ok);n+=ok});
    c.querySelector('.score').textContent=`${n}/${cs.length} cases justes`}
});

/* ---------- Style (panneau « Style ») ---------- */
const SDEF={blanc:'non',beige:'non',cahier:'oui',surligneur:'non',tableau:'oui'};
const H=document.documentElement,sp=document.getElementById('stylep');
function syncS(){[['style','data-set-style'],['font','data-set-font'],['grid','data-set-grid'],['size','data-set-size']].forEach(([k,a])=>document.querySelectorAll(`[${a}]`).forEach(b=>b.setAttribute('aria-pressed',b.getAttribute(a)===H.dataset[k])))}
function saveS(){try{localStorage.setItem('carreau-style',JSON.stringify({style:H.dataset.style,font:H.dataset.font,grid:H.dataset.grid,size:H.dataset.size}))}catch(e){}syncS()}
document.addEventListener('click',e=>{const t=e.target;
  if(t.closest('[data-open-style]')){sp.hidden=false;syncS();sp.querySelector('[data-close]').focus();return}
  if(t===sp||t.closest('[data-close]')){sp.hidden=true;return}
  const st=t.closest('[data-set-style]');if(st){H.dataset.style=st.dataset.setStyle;H.dataset.grid=SDEF[st.dataset.setStyle];saveS();return}
  for(const k of ['font','grid','size']){const b=t.closest(`[data-set-${k}]`);if(b){H.dataset[k]=b.getAttribute(`data-set-${k}`);saveS();return}}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!sp.hidden)sp.hidden=true});

/* ---------- Sommaire ---------- */
function buildSommaire(){
  document.getElementById('somstat').innerHTML=`${AVAIL.length} chapitre${AVAIL.length>1?'s':''} disponible${AVAIL.length>1?'s':''} sur ${CHAPTERS.length}.${OFFICIELS[PROG.key]?` <button type="button" class="of-jump" data-go="officiel-${PROG.key}">Programme officiel ↓</button>`:''}`;
  document.getElementById('offi-som').innerHTML=ofHTML(PROG.key);
  document.getElementById('pgrid').innerHTML=PARTIES.map(([P,t,c])=>`<section class="pblock" style="--pc:var(--${c})"><h2 class="ph"><span class="pnum">${P}</span>${t}</h2><div class="chlist">${
    CHAPTERS.filter(x=>x.P===P).map(x=>x.parts?`<a class="chrow on" href="#${x.parts[0][0]}"><span class="cn">${x.n}</span><span class="ct"><b>${x.t}</b><small>${x.sub}</small></span><span class="go">Ouvrir →</span></a>`
      :`<div class="chrow"><span class="cn">${x.n}</span><span class="ct"><b>${x.t}</b></span><span class="soon">Bientôt</span></div>`).join('')}</div></section>`).join('')}

/* ---------- Chargement des chapitres à la demande ---------- */
const app=document.getElementById('chapitres'),som=document.getElementById('sommaire'),tabs=document.getElementById('tabs'),loaded={};
const scripts={};
function loadScript(src){return scripts[src]||(scripts[src]=new Promise((ok,ko)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{delete scripts[src];ko(new Error(src))};document.body.appendChild(s)}))}
function loadChap(c){if(loaded[c.n])return loaded[c.n];
  const box=document.createElement('div');box.className='chap';box.dataset.chap=c.n;box.innerHTML='<p class="band loading">Chargement du chapitre…</p>';app.appendChild(box);
  return loaded[c.n]=loadScript(`${PROG.dir}/js/ch${c.n}.js`).then(()=>fetch(`${PROG.dir}/chapitres/ch${c.n}.html`)).then(r=>{if(!r.ok)throw new Error(r.status);return r.text()}).then(t=>{box.innerHTML=t;hydrate(box,c.n);return box})
    .catch(e=>{box.innerHTML='<p class="band">Ce chapitre n’a pas pu être chargé. Vérifie la connexion puis recharge la page.</p>';delete loaded[c.n];box.remove();throw e})}
function hydrate(root,n){const C=CHAPTERS.find(x=>x.n===n);
  root.querySelectorAll('.part>.wrap').forEach(w=>w.insertAdjacentHTML('afterbegin',`<p class="pcrumb"><a href="#sommaire">← Sommaire de ${PROG.label.toLowerCase()}</a> · Chapitre ${n} · ${C.t}</p>`));
  root.querySelectorAll('.chsw').forEach(d=>d.innerHTML='<a href="#sommaire">← Sommaire</a>'+AVAIL.map(x=>`<a href="#${x.parts[0][0]}"${x.n===n?' aria-current="page"':''}>${x.n} · ${x.t}</a>`).join(''));
  root.querySelectorAll('.sym').forEach(e=>{const L=[...e.textContent.trim()].length;if(L>2)e.style.fontSize=L>4?'18px':'26px'});
  if(INIT[n])INIT[n](root);
  root.querySelectorAll('.card').forEach(addBar);math(root);root.querySelectorAll('.card').forEach(render)}
let curChap=0;
const acc=document.getElementById('accueil'),cls=document.getElementById('classe');
async function route(scroll){const id=location.hash.slice(1),c=AVAIL.find(x=>x.parts.some(p=>p[0]===id));
  if(!c){subnav.hidden=true;toolBtns(false);const onSom=id==='sommaire',L=LEVELS.find(x=>!x.href&&'classe-'+x.id===id);if(L)buildClasse(L);som.hidden=!onSom;cls.hidden=!L;acc.hidden=onSom||!!L;app.querySelectorAll('.chap').forEach(b=>b.hidden=true);tabs.innerHTML='';curChap=0;if(scroll)scrollTo(0,0);return}
  let box;try{box=await loadChap(c)}catch(e){som.hidden=false;acc.hidden=true;return}
  if(location.hash.slice(1)!==id)return;
  som.hidden=true;acc.hidden=true;app.querySelectorAll('.chap').forEach(b=>b.hidden=b!==box);
  box.querySelectorAll('.part').forEach(p=>p.hidden=p.id!==id);box.querySelectorAll('.hero').forEach(h=>h.hidden=true);
  tabs.innerHTML=c.parts.map(([pid,l])=>`<a href="#${pid}"${pid===id?' aria-current="page"':''}>${l}</a>`).join('');
  box.querySelectorAll('.tile').forEach(a=>a.getAttribute('href')==='#'+id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  const P=document.getElementById(id);subnav.innerHTML=[...P.querySelectorAll('.jump [data-go]')].map(b=>`<button type="button" data-go="${b.dataset.go}">${b.textContent}</button>`).join('');subnav.hidden=!subnav.innerHTML;toolBtns(true);spy();
  if(scroll){if(c.n!==curChap)scrollTo(0,0);else P.scrollIntoView()}curChap=c.n}
/* barre secondaire : section active selon le défilement, et en-tête allégé sur téléphone quand on descend */
const subnav=document.getElementById('subnav'),navEl=document.querySelector('nav');let lastY=0,ticking=false;
function spy(){if(subnav.hidden)return;const lim=navEl.offsetHeight+44;let cur=null;
  subnav.querySelectorAll('button').forEach(b=>{const t=document.getElementById(b.dataset.go);if(t&&t.getBoundingClientRect().top<=lim)cur=b});
  if(!cur)cur=subnav.querySelector('button');if(innerHeight+scrollY>=document.body.scrollHeight-4)cur=subnav.querySelector('button:last-child');
  subnav.querySelectorAll('button').forEach(b=>b.setAttribute('aria-current',b===cur))}
addEventListener('scroll',()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{const y=scrollY;
  if(y>lastY+6&&y>160)navEl.classList.add('slim');else if(y<lastY-6||y<80)navEl.classList.remove('slim');lastY=y;spy();ticking=false})},{passive:true});
new ResizeObserver(()=>{document.documentElement.style.scrollPaddingTop=(navEl.offsetHeight+12)+'px';const t=document.getElementById('tabs');navEl.style.setProperty('--hide',(t.offsetTop>20?t.offsetTop-4:0)+'px')}).observe(navEl);
function boot(){PROG=PROGRAMMES.seconde;PROG.key='2de';PARTIES=PROG.parties;CHAPTERS=PROG.chapters;AVAIL=CHAPTERS.filter(c=>c.parts);buildSommaire();buildLevels();syncS();math(som);addEventListener('hashchange',()=>route(true));route(false)}

/* =====================================================================
   Tableaux de signes (inéquations, puis fonctions)
   facteurs : [{p:[b,a], den:bool}] (affines), k : constante multiplicative
   ===================================================================== */
const fNum=f=>typeof f==='number'?f:f.n/f.d;
const bTex=v=>v===-INF?R`-\infty`:v===INF?R`+\infty`:ft(v);
function signData(fs,k=1){
  const roots=[];fs.forEach(f=>{const r=Fr(-f.p[0],f.p[1]);if(!roots.some(x=>fEq(x,r)))roots.push(r)});roots.sort((a,b)=>fNum(a)-fNum(b));
  const R_=roots.map(fNum),tests=[R_.length?R_[0]-1:0,...R_.slice(1).map((v,i)=>(v+R_[i])/2),R_.length?R_[R_.length-1]+1:0];
  const sg=v=>v>0?'+':'-';
  const rows=fs.map(f=>({f,reg:tests.map(t=>sg(f.p[1]*t+f.p[0])),bd:roots.map(r=>fEq(r,Fr(-f.p[0],f.p[1]))?'0':'')}));
  const fin={reg:tests.map(t=>sg(k*fs.reduce((s,f)=>s*(f.p[1]*t+f.p[0]),1))),bd:roots.map(r=>fs.some(f=>f.den&&fEq(r,Fr(-f.p[0],f.p[1])))?'‖':fs.some(f=>fEq(r,Fr(-f.p[0],f.p[1])))?'0':'')};
  return{roots,rows,fin}}
function signTable(fs,k,label){const{roots,rows,fin}=signData(fs,k);
  const line=(lab,reg,bd,cls='')=>`<tr class="${cls}"><th>${lab}</th>${reg.map((s,i)=>`<td class="rg ${s==='+'?'pos':'neg'}">${s}</td>${i<bd.length?`<td class="bd${bd[i]==='‖'?' dbl':''}">${bd[i]==='‖'?'':bd[i]}</td>`:''}`).join('')}</tr>`;
  let h=`<div class="scroll"><table class="stab"><thead><tr><th>$x$</th>${roots.map((r,i)=>`<td class="rg">${i===0?R`$-\infty$`:''}</td><td class="bd hd">$${ft(r)}$</td>`).join('')}<td class="rg end">${roots.length?'':R`$-\infty$`} ${R`$+\infty$`}</td></tr></thead><tbody>`;
  if(k!==1)h+=line(`$${k}$`,fin.reg.map(()=>k>0?'+':'-'),roots.map(()=>''));
  rows.forEach(({f,reg,bd})=>h+=line(`$${pt(f.p)}$`,reg,bd));
  return h+line(label,fin.reg,fin.bd,'fin')+'</tbody></table></div>'}
/* ensemble des solutions d'après la dernière ligne ; op parmi < <= > >= */
function signSolve(fs,k,op){const{roots,fin}=signData(fs,k),want=op[0]==='<'?'-':'+',eq=op.length>1;
  const el=[];fin.reg.forEach((s,i)=>{el.push({t:'r',ok:s===want,a:i?roots[i-1]:-INF,b:i<roots.length?roots[i]:INF});if(i<roots.length)el.push({t:'b',ok:eq&&fin.bd[i]==='0',v:roots[i]})});
  const out=[];let cur=null;
  el.forEach(x=>{if(x.ok){if(!cur)cur=x.t==='r'?{a:x.a,ca:false}:{a:x.v,ca:true};cur.b=x.t==='r'?x.b:x.v;cur.cb=x.t==='b'}else if(cur){out.push(cur);cur=null}});if(cur)out.push(cur);
  return out}
function setTex(L){if(!L.length)return R`\varnothing`;if(L.length===1&&L[0].a===-INF&&L[0].b===INF)return R`\mathbb{R}`;
  return L.map(I=>I.a!==-INF&&I.b!==INF&&fEq(I.a,I.b)?R`\{${ft(I.a)}\}`:`${I.ca?'[':']'}${bTex(I.a)}\\,;${bTex(I.b)}${I.cb?']':'['}`).join(R`\cup`)}
function setAxis(L,roots){const ivs=L.filter(I=>!(I.a!==-INF&&I.b!==INF&&fEq(I.a,I.b))).map(I=>({a:I.a===-INF?-INF:fNum(I.a),b:I.b===INF?INF:fNum(I.b),ca:I.ca,cb:I.cb,col:C3}));
  const pts=L.filter(I=>I.a!==-INF&&I.b!==INF&&fEq(I.a,I.b)).map(I=>({v:fNum(I.a),col:C3}));
  roots.forEach(r=>{if(r.d!==1)pts.push({v:fNum(r),name:`${r.n<0?'−':''}${Math.abs(r.n)}/${r.d}`,col:'var(--mut)'})});
  if(!ivs.length&&!pts.length)return '';return AX({ivs,pts,onAxis:true})}

/* =====================================================================
   Courbes : traceur de repère réutilisable (chapitres 7, 8, 9…)
   ===================================================================== */
/* interpolation monotone (Fritsch-Carlson) : les extremums sont aux nœuds */
function spline(xs,ys){const n=xs.length,h=[],d=[],m=new Array(n).fill(0);
  for(let i=0;i<n-1;i++){h[i]=xs[i+1]-xs[i];d[i]=(ys[i+1]-ys[i])/h[i]}
  m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:(d[i-1]+d[i])/2;
  for(let i=0;i<n-1;i++){if(d[i]===0){m[i]=m[i+1]=0;continue}const a=m[i]/d[i],b=m[i+1]/d[i],s=a*a+b*b;if(s>9){const t=3/Math.sqrt(s);m[i]=t*a*d[i];m[i+1]=t*b*d[i]}}
  const f=x=>{let i=Math.min(n-2,Math.max(0,xs.findIndex((v,k)=>k<n-1&&x>=v&&x<=xs[k+1])));if(i<0)i=0;const t=(x-xs[i])/h[i],t2=t*t,t3=t2*t;
    return(2*t3-3*t2+1)*ys[i]+(t3-2*t2+t)*h[i]*m[i]+(-2*t3+3*t2)*ys[i+1]+(t3-t2)*h[i]*m[i+1]};f.knots=[xs,ys];return f}
/* racines de f(x)=k sur [a,b] */
function solveK(f,k,a,b,N=400){const out=[];let px=a,pv=f(a)-k;if(Math.abs(pv)<1e-9)out.push(a);
  for(let i=1;i<=N;i++){const x=a+(b-a)*i/N,v=f(x)-k;if(Math.abs(v)<1e-9){out.push(x)}else if(pv*v<0&&Math.abs(pv)>1e-9){let lo=px,hi=x;for(let j=0;j<50;j++){const mid=(lo+hi)/2;((f(mid)-k)*(f(lo)-k)<=0)?hi=mid:lo=mid}out.push((lo+hi)/2)}px=x;pv=v}
  return out.filter((x,i,A)=>i===0||Math.abs(x-A[i-1])>1e-4)}
const r1=x=>Math.round(x*10)/10,dc=x=>{const v=r1(x);return (Object.is(v,-0)?0:v).toString().replace('.','{,}')};
/* ensemble où f(x) op k sur [a,b] (bornes approchées) */
function solveIneqK(f,k,op,a,b){const roots=solveK(f,k,a,b).filter(x=>x>a+1e-6&&x<b-1e-6),R=[a,...roots,b],eq=op.length>1,out=[];
  const ok=x=>op[0]==='>'?(eq?f(x)>=k-1e-9:f(x)>k+1e-9):(eq?f(x)<=k+1e-9:f(x)<k-1e-9);
  for(let i=0;i<R.length-1;i++){if(!ok((R[i]+R[i+1])/2))continue;const seg={a:R[i],b:R[i+1],ca:i===0?ok(a):eq,cb:i===R.length-2?ok(b):eq},l=out[out.length-1];
    if(l&&Math.abs(l.b-seg.a)<1e-9&&eq){l.b=seg.b;l.cb=seg.cb}else out.push(seg)}
  if(eq)roots.forEach(x=>{if(!out.some(I=>x>=I.a-1e-9&&x<=I.b+1e-9))out.push({a:x,b:x,ca:true,cb:true})});
  return out.sort((u,v)=>u.a-v.a)}
const ivTexD=L=>L.length?L.map(I=>Math.abs(I.a-I.b)<1e-9?`\\{${dc(I.a)}\\}`:`${I.ca?'[':']'}${dc(I.a)}\\,;${dc(I.b)}${I.cb?']':'['}`).join(R`\cup`):R`\varnothing`;
function plot(o){const xmin=o.xmin,xmax=o.xmax,ymin=o.ymin,ymax=o.ymax,W=440,L=30,Rm=14,T=14,B=26;
  const ux=(W-L-Rm)/(xmax-xmin);let uy=ux;if((ymax-ymin)*uy>460)uy=460/(ymax-ymin);if((ymax-ymin)*uy<180)uy=180/(ymax-ymin);
  const H=T+B+(ymax-ymin)*uy,X=x=>+(L+(x-xmin)*ux).toFixed(1),Y=y=>+(T+(ymax-y)*uy).toFixed(1);
  const st=(o.step)||((xmax-xmin)>14?2:1),sty=o.stepy||((ymax-ymin)>14?2:1);
  let s=`<svg viewBox="0 0 ${W} ${H.toFixed(0)}" role="img" aria-label="Courbe dans un repère"><g class="grd">`;
  for(let x=Math.ceil(xmin/st)*st;x<=xmax;x+=st)s+=`<line x1="${X(x)}" y1="${T}" x2="${X(x)}" y2="${Y(ymin)}"/>`;
  for(let y=Math.ceil(ymin/sty)*sty;y<=ymax;y+=sty)s+=`<line x1="${L}" y1="${Y(y)}" x2="${W-Rm}" y2="${Y(y)}"/>`;s+='</g>';
  const x0=Math.min(Math.max(0,xmin),xmax),y0=Math.min(Math.max(0,ymin),ymax);
  s+=`<line x1="${L}" y1="${Y(y0)}" x2="${W-Rm+6}" y2="${Y(y0)}" class="axl"/><line x1="${X(x0)}" y1="${Y(ymin)}" x2="${X(x0)}" y2="${T-6}" class="axl"/>`;
  for(let x=Math.ceil(xmin/st)*st;x<=xmax;x+=st)if(x)s+=`<text x="${X(x)}" y="${Y(y0)+16}" text-anchor="middle" class="pxt">${sv(x)}</text>`;
  for(let y=Math.ceil(ymin/sty)*sty;y<=ymax;y+=sty)if(y)s+=`<text x="${X(x0)-5}" y="${Y(y)+4}" text-anchor="end" class="pxt">${sv(y)}</text>`;
  s+=`<text x="${X(x0)-5}" y="${Y(y0)+16}" text-anchor="end" class="pxt">0</text>`;
  (o.fills||[]).forEach(F=>{const N=80;let p=`M${X(F.a)},${Y(F.f(F.a))}`;for(let i=1;i<=N;i++){const x=F.a+(F.b-F.a)*i/N;p+=`L${X(x)},${Y(Math.max(ymin,Math.min(ymax,F.f(x))))}`}
    for(let i=N;i>=0;i--){const x=F.a+(F.b-F.a)*i/N;const v=F.g?F.g(x):F.k;p+=`L${X(x)},${Y(Math.max(ymin,Math.min(ymax,v)))}`}s+=`<path d="${p}Z" style="fill:${F.col||'var(--e5)'};opacity:.55"/>`});
  (o.fns||[]).forEach(F=>{const a=F.dom?F.dom[0]:xmin,b=F.dom?F.dom[1]:xmax,N=240;let p='',pen=false;
    for(let i=0;i<=N;i++){const x=a+(b-a)*i/N,y=F.f(x);if(!isFinite(y)||y>ymax+.3||y<ymin-.3){pen=false;continue}p+=(pen?'L':'M')+X(x)+','+Y(Math.max(ymin-.3,Math.min(ymax+.3,y)));pen=true}
    s+=`<path d="${p}" fill="none" style="stroke:${F.col||'var(--blue)'};stroke-width:2.8"/>`;
    if(F.name){const lx=F.lx??(a+(b-a)*.85),ly=F.f(lx);if(ly<=ymax&&ly>=ymin)s+=`<text x="${X(lx)+6}" y="${Y(ly)-8}" class="pxn" style="fill:${F.col||'var(--blue)'}">${F.name}</text>`}});
  const arr=(x1,y1,x2,y2,c)=>{const a=Math.atan2(y2-y1,x2-x1),l=7;return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:${c};stroke-width:2"/><path d="M${x2},${y2}L${(x2-l*Math.cos(a-.45)).toFixed(1)},${(y2-l*Math.sin(a-.45)).toFixed(1)}L${(x2-l*Math.cos(a+.45)).toFixed(1)},${(y2-l*Math.sin(a+.45)).toFixed(1)}Z" style="fill:${c}"/>`};
  (o.imgs||[]).forEach(m=>{s+=arr(X(m.x),Y(y0),X(m.x),Y(m.y),'var(--red)')+arr(X(m.x),Y(m.y),X(x0),Y(m.y),'var(--ok)')});
  (o.ants||[]).forEach(m=>{const far=m.xs.reduce((a,b)=>Math.abs(b-x0)>Math.abs(a-x0)?b:a,x0);s+=arr(X(x0),Y(m.y),X(far),Y(m.y),'var(--ok)');m.xs.forEach(x=>s+=arr(X(x),Y(m.y),X(x),Y(y0),'var(--red)'))});
  (o.hl||[]).forEach(k=>s+=`<line x1="${L}" y1="${Y(k)}" x2="${W-Rm}" y2="${Y(k)}" stroke-dasharray="5 4" style="stroke:var(--ok);stroke-width:1.6"/>`);
  (o.bands||[]).forEach(I=>{const y=Y(y0),c=I.col||'var(--red)';s+=`<line x1="${X(I.a)}" y1="${y}" x2="${X(I.b)}" y2="${y}" style="stroke:${c};stroke-width:5"/>`;
    [[I.a,I.ca,1],[I.b,I.cb,-1]].forEach(([v,cl,sd])=>{const d=cl?sd:-sd,x=X(v);s+=`<path d="M${x+6*d},${y-9}H${x}V${y+9}H${x+6*d}" fill="none" style="stroke:${c};stroke-width:2.5"/>`})});
  (o.pts||[]).forEach(P=>{s+=`<circle cx="${X(P.x)}" cy="${Y(P.y)}" r="4.5" style="fill:${P.col||'var(--red)'}"/>`;if(P.label)s+=`<text x="${X(P.x)+8}" y="${Y(P.y)-8}" class="pxn" style="fill:${P.col||'var(--red)'}">${P.label}</text>`});
  return `<div class="plot">${s}</svg></div>`}
/* courbe aléatoire lisible : nœuds entiers, valeurs entières */
function randCurve(r,a=-4,b=6,lo=-3,hi=5){const xs=[],ys=[];let y=ri(r,lo,hi),dir=r()<.5?1:-1;
  for(let x=a;x<=b;x++){xs.push(x);ys.push(y);if(r()<.3)dir=-dir;let ny=y+dir*ri(r,1,2);if(ny>hi||ny<lo){dir=-dir;ny=y+dir*ri(r,1,2)}y=Math.max(lo,Math.min(hi,ny))}
  return spline(xs,ys)}

/* ---------- Tableau de variations ----------
   xs, vs : textes TeX ; dirs : 'u' (monte) ou 'd' (descend) entre deux colonnes ;
   une valeur '||' marque une valeur interdite (double barre). */
const ARU='<svg viewBox="0 0 64 44" aria-hidden="true"><path d="M6 38L52 10.4" stroke="currentColor" stroke-width="2" fill="none"/><path d="M56 8L49.5 16.6L45.4 9.7Z" fill="currentColor"/></svg>';
const ARD='<svg viewBox="0 0 64 44" aria-hidden="true"><path d="M6 8L52 35.6" stroke="currentColor" stroke-width="2" fill="none"/><path d="M56 38L45.4 36.3L49.5 29.5Z" fill="currentColor"/></svg>';
function varTable(xs,vs,dirs,lab='f(x)'){const n=xs.length;
  const lvl=i=>{if(vs[i]==='||')return'fb';const a=i>0?dirs[i-1]:null,b=i<n-1?dirs[i]:null;if((a==='u'||!a)&&(b==='d'||!b))return'hi';if((a==='d'||!a)&&(b==='u'||!b))return'lo';return'mid'};
  let r1='<tr><th>$x$</th>',r2=`<tr class="vrow"><th>$${lab}$</th>`;
  for(let i=0;i<n;i++){const L=lvl(i);r1+=`<td>$${xs[i]}$</td>`;r2+=`<td class="${L}">${L==='fb'||vs[i]===''?'':`$${vs[i]}$`}</td>`;if(i<n-1){r1+='<td></td>';r2+=`<td class="ar">${dirs[i]==='u'?ARU:ARD}</td>`}}
  return `<div class="scroll"><table class="vtab">${r1}</tr>${r2}</tr></table></div>`}

/* ---------- Figures sur quadrillage (vecteurs) ----------
   Coordonnées en carreaux, origine en bas à gauche.
   o = {w,h,cell, pts:[{x,y,l,col,dx,dy}], vecs:[{a:[x,y],b:[x,y],l,col,side,dash}], polys:[{p:[[x,y]..],col,fill,dash}], segs:[{a,b,col,dash}]} */
function vlab(x,y,t,col,vec){const w=Math.max(9,t.length*8.6),it=/^[−-]?\d*[a-z]$/.test(t)?' font-style="italic"':'';
  return `<text x="${x}" y="${y+5}" text-anchor="middle" class="vfl"${it} style="fill:${col}">${t}</text>`+(vec?`<path d="M${(x-w/2).toFixed(1)} ${y-11}H${(x+w/2).toFixed(1)}m-4 -3l4 3l-4 3" fill="none" style="stroke:${col};stroke-width:1.3"/>`:'')}
function vfig(o){const c=o.cell||30,P=22,W=o.w*c+2*P,H=o.h*c+2*P,X=x=>+(P+x*c).toFixed(1),Y=y=>+(P+(o.h-y)*c).toFixed(1);
  let s=`<svg viewBox="0 0 ${W} ${H}" style="max-width:${W}px" role="img" aria-label="${o.alt||'Figure sur quadrillage'}"><g class="grd">`;
  for(let i=0;i<=o.w;i++)s+=`<line x1="${X(i)}" y1="${Y(0)}" x2="${X(i)}" y2="${Y(o.h)}"/>`;
  for(let j=0;j<=o.h;j++)s+=`<line x1="${X(0)}" y1="${Y(j)}" x2="${X(o.w)}" y2="${Y(j)}"/>`;s+='</g>';
  if(o.ax){const[ox,oy]=o.ax;s+=`<line x1="${X(0)}" y1="${Y(oy)}" x2="${X(o.w)}" y2="${Y(oy)}" class="axl"/><line x1="${X(ox)}" y1="${Y(0)}" x2="${X(ox)}" y2="${Y(o.h)}" class="axl"/>`;
    for(let i=0;i<=o.w;i++)if(i!==ox)s+=`<text x="${X(i)}" y="${Y(oy)+15}" text-anchor="middle" class="pxt">${sv(i-ox)}</text>`;
    for(let j=0;j<=o.h;j++)if(j!==oy)s+=`<text x="${X(ox)-5}" y="${Y(j)+4}" text-anchor="end" class="pxt">${sv(j-oy)}</text>`;
    s+=`<text x="${X(ox)-5}" y="${Y(oy)+15}" text-anchor="end" class="pxt">O</text>`}
  const st=(col,d,wd=2)=>`style="fill:none;stroke:${col};stroke-width:${wd}${d?';stroke-dasharray:6 5':''}"`;
  (o.polys||[]).forEach(p=>s+=`<path d="M${p.p.map(q=>X(q[0])+','+Y(q[1])).join('L')}Z" ${p.fill?`style="fill:${p.fill};stroke:${p.col||'var(--ink)'};stroke-width:1.8${p.dash?';stroke-dasharray:6 5':''}"`:st(p.col||'var(--ink)',p.dash,1.8)}/>`);
  (o.segs||[]).forEach(g=>s+=`<line x1="${X(g.a[0])}" y1="${Y(g.a[1])}" x2="${X(g.b[0])}" y2="${Y(g.b[1])}" ${st(g.col||'var(--ink)',g.dash,1.8)}/>`);
  (o.vecs||[]).forEach(v=>{const x1=X(v.a[0]),y1=Y(v.a[1]),x2=X(v.b[0]),y2=Y(v.b[1]),col=v.col||'var(--blue)',a=Math.atan2(y2-y1,x2-x1),L=Math.hypot(x2-x1,y2-y1);if(L<1)return;
    const ex=x2-8*Math.cos(a),ey=y2-8*Math.sin(a),h=(t)=>`${(x2-12*Math.cos(a+t)).toFixed(1)},${(y2-12*Math.sin(a+t)).toFixed(1)}`;
    s+=`<line x1="${x1}" y1="${y1}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" ${st(col,v.dash,2.4)}/><path d="M${x2},${y2}L${h(.42)}L${h(-.42)}Z" style="fill:${col}"/>`;
    if(v.l){const sd=v.side||1,nx=Math.sin(a)*sd,ny=-Math.cos(a)*sd,m=v.at??.5;s+=vlab(+(x1+(x2-x1)*m+nx*15).toFixed(1),+(y1+(y2-y1)*m+ny*15).toFixed(1),v.l,col,v.vec!==false)}});
  (o.pts||[]).forEach(p=>{const x=X(p.x),y=Y(p.y),col=p.col||'var(--red)';s+=`<path d="M${x-4} ${y-4}L${x+4} ${y+4}M${x-4} ${y+4}L${x+4} ${y-4}" style="stroke:${col};stroke-width:2"/>`;
    if(p.l)s+=`<text x="${x+(p.dx??7)}" y="${y+(p.dy??-7)}" class="vpl">${p.l}</text>`});
  (o.txt||[]).forEach(t=>s+=`<text x="${X(t.x)}" y="${Y(t.y)+5}" text-anchor="middle" class="vfl" style="fill:${t.col||'var(--ink)'}">${t.t}</text>`);
  return `<div class="vf">${s}</svg></div>`}
