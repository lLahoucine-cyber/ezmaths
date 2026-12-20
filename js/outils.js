/* =====================================================================
   Outils du professeur : projeter (diaporama) et imprimer (fiche PDF)
   ===================================================================== */
let DL=null;try{if(window.claude&&claude.use)claude.use('downloads').then(x=>{DL=x})}catch(e){}
const INFRAME=(()=>{try{return window.self!==window.top}catch(e){return true}})();
const TOPT=(()=>{const d={scope:'part',lesson:true,ex:true,cards:true,pb:true,pcorr:'step',size:'grand',icorr:'after',student:true};try{return{...d,...JSON.parse(localStorage.getItem('carreau-outils')||'{}')}}catch(e){return d}})();
const saveT=()=>{try{const{cardSel,...o}=TOPT;localStorage.setItem('carreau-outils',JSON.stringify(o))}catch(e){}};
function toolBtns(on){document.querySelectorAll('[data-tool]').forEach(b=>b.hidden=!on)}
function curPart(){const el=document.getElementById(location.hash.slice(1));return el&&el.classList.contains('part')?el:null}
function scopeParts(){const P=curPart();if(!P)return[];return TOPT.scope==='chap'?[...P.closest('.chap').querySelectorAll('.part')]:[P]}
const chapTitle=()=>{const P=curPart();const n=P&&+P.closest('.chap').dataset.chap;const C=CHAPTERS.find(x=>x.n===n);return C?`Chapitre ${n} · ${C.t}`:''};
const isBilan=P=>P.id.startsWith('bilan');

/* nettoie un morceau de page pour l'affichage statique */
function clean(node){const c=node.cloneNode(true);c.removeAttribute&&c.removeAttribute('hidden');
  c.querySelectorAll('.bar,.jump,summary,.machine,#machine,input,select,.ser,.score').forEach(x=>x.remove());
  c.querySelectorAll('.pick').forEach(p=>{const d=document.createElement('div');d.className='chips';
    [...p.querySelectorAll('button')].forEach((b,i)=>{const s=document.createElement('span');s.className='chip';s.innerHTML=(p.children.length>2?`${'ABCDE'[i]}. `:'')+b.innerHTML;d.appendChild(s)});p.replaceWith(d)});
  c.querySelectorAll('.cell').forEach(b=>{const s=document.createElement('span');s.className='cellp';b.replaceWith(s)});
  c.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));c.querySelectorAll('.ok,.ko,.open').forEach(x=>x.classList.remove('ok','ko','open'));
  return c}
const corrNodes=corr=>[...corr.children].filter(x=>!x.classList.contains('tag')).map(x=>x.cloneNode(true));
const html=nodes=>nodes.map(n=>n.outerHTML).join('');

/* ce qu'il y a à montrer, dans l'ordre de la page */
function collect(){const out=[];scopeParts().forEach(P=>{const B=isBilan(P);out.push({t:'title',h:P.querySelector('.parthead h2').textContent});
  if(TOPT.lesson)P.querySelectorAll('.lesson>*').forEach(el=>out.push({t:'lesson',el}));
  P.querySelectorAll('.ex').forEach(el=>{if(B?TOPT.pb:TOPT.ex)out.push({t:B?'pb':'ex',el})});
  if(TOPT.cards)P.querySelectorAll('.card').forEach(c=>{if(TOPT.cardSel&&!TOPT.cardSel.has(c))return;out.push({t:'card',el:c})})});
  return out}
function exParts(el){const s=clean(el);s.querySelector('details')?.remove();const title=s.querySelector('h3');const h=title?title.innerHTML:'';title?.remove();
  const sol=el.querySelector('.sol');return{h,stmt:s.innerHTML,corr:sol?[...sol.children].map(x=>clean(x)):[]}}

/* ---------- PROJECTION ---------- */
function markFrags(c){const inner=c.matches('.def')?c.querySelector(':scope>div:last-child'):c;if(!inner)return;
  [...inner.children].forEach((ch,i)=>{if(i===0&&/^H\d$/.test(ch.tagName))return;if(ch.matches('ul,ol'))[...ch.children].forEach(li=>li.classList.add('frag'));else ch.classList.add('frag')})}
function buildSlides(){const S=[],step=TOPT.pcorr==='step',corrOn=TOPT.pcorr!=='hide',ct=chapTitle();
  const corrBlock=nodes=>corrOn&&nodes.length?`<div class="s-corr"><p class="s-ct${step?' frag':''}">Correction</p>${nodes.map(n=>{if(step)n.classList.add('frag');return n.outerHTML}).join('')}</div>`:'';
  collect().forEach(it=>{
    if(it.t==='title')S.push(`<div class="s-title"><p class="s-kick">${ct}</p><h1>${it.h}</h1></div>`);
    else if(it.t==='lesson'){const c=clean(it.el);if(!c.textContent.trim()&&!c.querySelector('svg'))return;markFrags(c);S.push(c.outerHTML)}
    else if(it.t==='ex'||it.t==='pb'){const{h,stmt,corr}=exParts(it.el);S.push(`<p class="s-kick">${it.t==='ex'?'Exercice-type':'Problème'}</p><h2 class="s-h">${h}</h2><div class="s-stmt">${stmt}</div>${corrBlock(corr)}`)}
    else{const title=it.el.querySelector('h3').innerHTML,body=it.el.querySelector('.body');let pre='';
      [...body.children].forEach(ch=>{if(!ch.matches('ol,ul'))pre+=clean(ch).outerHTML});
      [...body.querySelectorAll('.q')].forEach(li=>{const c=clean(li),cr=li.querySelector('.corr');c.querySelector('.corr')?.remove();
        S.push(`<p class="s-kick">${title}</p>${pre}<div class="s-stmt s-q">${c.innerHTML}</div>${cr?corrBlock(corrNodes(cr).map(n=>clean(n))):''}`);pre=''})}});
  return S}
let PR=null;
function openPres(){const S=buildSlides();if(!S.length)return;closeTool();
  const el=document.createElement('div');el.className='pres';el.dataset.size=TOPT.size;el.setAttribute('role','dialog');el.setAttribute('aria-label','Projection du cours');
  el.innerHTML=`<div class="pres-stage"><div class="pres-slide"></div></div><div class="pres-bar"><button type="button" data-p="prev" aria-label="Précédent">◀</button><span class="pres-n"></span><div class="pres-prog"><i></i></div><button type="button" data-p="next" aria-label="Suivant">▶</button><button type="button" data-p="fs" aria-label="Plein écran">⛶</button><button type="button" data-p="close" aria-label="Quitter">✕</button></div>`;
  document.body.appendChild(el);PR={el,S,i:0,k:0,f:[]};show(0);document.body.style.overflow='hidden';
  try{(el.requestFullscreen||el.webkitRequestFullscreen).call(el).catch(()=>{})}catch(e){}}
function show(i,all=false){const P=PR;P.i=i;const sl=P.el.querySelector('.pres-slide');sl.innerHTML=P.S[i];P.f=[...sl.querySelectorAll('.frag')];P.k=all?P.f.length:0;P.f.forEach((f,j)=>f.classList.toggle('shown',j<P.k));
  P.el.querySelector('.pres-stage').scrollTop=0;P.el.querySelector('.pres-n').textContent=`${i+1} / ${P.S.length}`;P.el.querySelector('.pres-prog i').style.width=`${(i+1)/P.S.length*100}%`}
function pNext(){const P=PR;if(P.k<P.f.length){const f=P.f[P.k++];f.classList.add('shown');f.scrollIntoView({block:'nearest'})}else if(P.i<P.S.length-1)show(P.i+1)}
function pPrev(){const P=PR;if(P.k>0)P.f[--P.k].classList.remove('shown');else if(P.i>0)show(P.i-1,true)}
function closePres(){if(!PR)return;try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}PR.el.remove();PR=null;document.body.style.overflow=''}
addEventListener('keydown',e=>{if(!PR)return;const k=e.key;
  if(['ArrowRight',' ','PageDown','Enter','ArrowDown'].includes(k)){e.preventDefault();pNext()}else if(['ArrowLeft','PageUp','Backspace','ArrowUp'].includes(k)){e.preventDefault();pPrev()}
  else if(k==='Escape')closePres();else if(k==='Home')show(0);else if(k==='End')show(PR.S.length-1,true);else if(k==='f'||k==='F'){try{document.fullscreenElement?document.exitFullscreen():PR.el.requestFullscreen()}catch(e){}}});
document.addEventListener('click',e=>{if(!PR||!PR.el.contains(e.target))return;const b=e.target.closest('[data-p]');
  if(b){const a=b.dataset.p;if(a==='next')pNext();else if(a==='prev')pPrev();else if(a==='close')closePres();else try{document.fullscreenElement?document.exitFullscreen():PR.el.requestFullscreen().catch(()=>{})}catch(x){}return}
  if(e.target.closest('.pres-stage')&&!e.target.closest('a,button')){e.clientX<innerWidth/3?pPrev():pNext()}});

/* ---------- IMPRESSION ---------- */
function buildDoc(){let n=0,end='';const ct=chapTitle(),mode=TOPT.icorr;
  const corrBox=(lab,inner)=>`<div class="pd-corr"><p class="pd-ct">${lab}</p>${inner}</div>`;
  const place=(lab,inner)=>{if(mode==='none'||!inner)return'';if(mode==='end'){end+=`<div class="pd-block">${corrBox(lab,inner)}</div>`;return''}return corrBox('Correction',inner)};
  let h=`<header class="pd-head"><h1>${TOPT.title||ct}</h1><p>${TOPT.title?ct:''}</p>${TOPT.student?'<div class="pd-eleve"><span>Nom :</span><span>Prénom :</span><span>Classe :</span><span>Date :</span></div>':''}</header>`;
  collect().forEach(it=>{
    if(it.t==='title')h+=`<h2 class="pd-part">${it.h}</h2>`;
    else if(it.t==='lesson')h+=`<div class="pd-block">${clean(it.el).outerHTML}</div>`;
    else if(it.t==='ex'||it.t==='pb'){n++;const{h:t,stmt,corr}=exParts(it.el);h+=`<div class="pd-block pd-ex"><h3>Exercice ${n} · ${t}</h3>${stmt}${place(`Corrigé de l'exercice ${n}`,html(corr))}</div>`}
    else{n++;const c=it.el,body=clean(c.querySelector('.body'));body.querySelectorAll('.corr').forEach(x=>x.remove());
      const cs=[...c.querySelectorAll('.body .q')].filter(li=>li.querySelector('.corr')).map(li=>`<div class="pd-ci"><b>${li.querySelector('.lab')?.textContent||''}</b> ${html(corrNodes(li.querySelector('.corr')).map(clean))}</div>`).join('');
      h+=`<div class="pd-block pd-ex"><h3>Exercice ${n} · ${c.querySelector('h3').innerHTML}</h3><p class="pd-desc">${c.querySelector(':scope>p')?.innerHTML||''}</p>${body.innerHTML}${place(`Corrigé de l'exercice ${n}`,cs)}</div>`}});
  if(end)h+=`<section class="pd-end"><h2 class="pd-part">Corrigés</h2>${end}</section>`;
  return h}
let CSS=null;
async function downloadDoc(){const doc=buildDoc(),title=(TOPT.title||chapTitle()).replace(/[^\p{L}\p{N} ._-]/gu,'').trim()||'Fiche';
  if(!CSS){try{CSS=await (await fetch('css/site.css')).text()}catch(e){CSS=''}}
  const page=`<!DOCTYPE html><html lang="fr" data-style="blanc" data-font="${H.dataset.font||'lexend'}" style="color-scheme:light"><head><meta charset="utf-8"><title>${title}</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;700&family=Caveat:wght@600&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&family=Atkinson+Hyperlegible:wght@400;700&display=swap"><link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.css"><style>${CSS}</style></head><body class="pd-standalone"><p class="pd-hint">Pour enregistrer en PDF : dans la fenêtre d'impression, choisis « Enregistrer au format PDF ».</p><div class="printdoc">${doc}</div><script>addEventListener('load',function(){setTimeout(function(){window.print()},900)})<\/script></body></html>`;
  const msg=document.getElementById('tmsg');
  if(DL){try{await DL.save({filename:`${title}.html`,data:new Blob([page],{type:'text/html'})});msg.textContent='Fiche téléchargée : ouvre-la, la fenêtre d’impression s’affiche toute seule.'}catch(e){msg.textContent='Le téléchargement a été annulé ou refusé.'}}
  else msg.textContent='Le téléchargement n’est pas disponible ici. Utilise le bouton Imprimer.'}
function printNow(){const r=document.getElementById('printroot');r.innerHTML=`<div class="printdoc" data-style="blanc">${buildDoc()}</div>`;window.print()}

/* ---------- PANNEAU D'OPTIONS ---------- */
const tp=document.getElementById('toolp');let MODE='pres';
function seg(key,opts){return `<div class="seg">${opts.map(([v,l])=>`<button type="button" data-o="${key}" data-v="${v}" aria-pressed="${TOPT[key]===v}">${l}</button>`).join('')}</div>`}
function chk(key,l){return `<label class="tchk"><input type="checkbox" data-c="${key}"${TOPT[key]?' checked':''}> ${l}</label>`}
function renderTool(){const parts=scopeParts(),cards=parts.flatMap(P=>[...P.querySelectorAll('.card')]),hasB=parts.some(isBilan),hasNB=parts.some(P=>!isBilan(P));
  if(!TOPT.cardSel||[...TOPT.cardSel].some(c=>!cards.includes(c)))TOPT.cardSel=new Set(cards);
  tp.querySelector('.tbody').innerHTML=`
  <div class="opt"><span>Portée</span>${seg('scope',[['part','Cette partie'],['chap','Tout le chapitre']])}</div>
  <div class="opt"><span>Contenu</span><div class="tchks">${hasNB?chk('lesson','Leçon')+chk('ex','Exercices-types'):''}${chk('cards','Exercices générés')}${hasB?chk('pb','Problèmes du bilan'):''}</div></div>
  ${TOPT.cards&&cards.length?`<div class="opt"><span>Lesquels</span><div class="tchks">${cards.map((c,i)=>`<label class="tchk"><input type="checkbox" data-card="${i}"${TOPT.cardSel.has(c)?' checked':''}> ${c.querySelector('h3').textContent} <small>· série ${c.querySelector('.seed').value}</small></label>`).join('')}<button type="button" class="tlink" data-act2="reseed">Tirer de nouvelles séries</button></div></div>`:''}
  ${MODE==='pres'?`<div class="opt"><span>Corrections</span>${seg('pcorr',[['step','Pas à pas'],['all',"D'un coup"],['hide','Masquées']])}</div>
  <div class="opt"><span>Taille du texte</span>${seg('size',[['normal','Normale'],['grand','Grande'],['tgrand','Très grande']])}</div>
  <p class="thelp">Pendant la projection : flèches du clavier, barre d'espace ou un clic à droite pour avancer, à gauche pour revenir. Échap pour quitter, F pour le plein écran.</p>
  <div class="tact"><button type="button" class="primary" data-act2="go">▶ Lancer la projection</button></div>`
  :`<div class="opt"><span>Corrections</span>${seg('icorr',[['after','Après chaque exercice'],['end','En fin de document'],['none','Sans corrigé']])}</div>
  <div class="opt"><span>Titre</span><input type="text" class="ttitle" value="${(TOPT.title||'').replace(/"/g,'&quot;')}" placeholder="${chapTitle().replace(/"/g,'&quot;')}"></div>
  <div class="opt"><span>En-tête</span>${chk('student','Cartouche élève (nom, prénom, classe, date)')}</div>
  <div class="tact">${INFRAME?'':'<button type="button" data-act2="print">Imprimer</button>'}<button type="button" class="primary" data-act2="dl">Télécharger la fiche</button></div>
  <p class="thelp" id="tmsg">La fiche téléchargée s'ouvre dans ton navigateur et lance l'impression : choisis « Enregistrer au format PDF » pour obtenir un PDF.</p>
  <h4 class="sp-sub">Aperçu</h4><div class="pd-preview" data-style="blanc"><div class="printdoc">${buildDoc()}</div></div>`}`;
}
function openTool(m){MODE=m;tp.querySelector('#tp-t').textContent=m==='pres'?'Projeter le cours':'Imprimer ou exporter en PDF';renderTool();tp.hidden=false;tp.querySelector('[data-tclose]').focus()}
function closeTool(){tp.hidden=true}
document.addEventListener('click',e=>{const t=e.target;const tb=t.closest('[data-tool]');if(tb){openTool(tb.dataset.tool);return}
  if(tp.hidden||!tp.contains(t))return;if(t===tp||t.closest('[data-tclose]')){closeTool();return}
  const o=t.closest('[data-o]');if(o){TOPT[o.dataset.o]=o.dataset.v;saveT();renderTool();return}
  const a=t.closest('[data-act2]');if(!a)return;const act=a.dataset.act2;
  if(act==='go')openPres();else if(act==='dl')downloadDoc();else if(act==='print')printNow();
  else if(act==='reseed'){[...TOPT.cardSel].forEach(c=>{c.querySelector('.seed').value=ri(Math.random,1000,99999);render(c)});renderTool()}});
document.addEventListener('change',e=>{if(tp.hidden||!tp.contains(e.target))return;const c=e.target;
  if(c.dataset.c){TOPT[c.dataset.c]=c.checked;saveT();renderTool()}
  else if(c.dataset.card!==undefined){const cards=scopeParts().flatMap(P=>[...P.querySelectorAll('.card')]),k=cards[+c.dataset.card];c.checked?TOPT.cardSel.add(k):TOPT.cardSel.delete(k);renderTool()}
  else if(c.classList.contains('ttitle')){TOPT.title=c.value.trim();renderTool()}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!tp.hidden)closeTool()});
addEventListener('hashchange',()=>{TOPT.cardSel=null;TOPT.title=''});
