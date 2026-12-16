/* ---------- les séries de questions ---------- */
function serie({q,back,fini,min,L}){
  const moi=S={q,back,fini,L,fait:0,ok:0,tot:0,rate:new Set(),min,fin:min?Date.now()+min*6e4:0,der:[]};
  haut.innerHTML=`<button class="alt" id="bk" type="button">Arrêter</button><div class="barre" role="progressbar" aria-label="Avancement"><i></i></div>${min?'<span id="tps"></span>':""}`;
  document.getElementById("bk").onclick=stop;pousse();
  if(min)S.h=setInterval(()=>S===moi?barre():clearInterval(moi.h),1000);
  suite();
}
function stop(){demande("Arrêter ici ?",S&&S.jeu?"Ta partie ne sera pas comptée.":"Tes réponses sont déjà gardées.","Arrêter","Continuer",()=>{const b=S&&S.back||accueil;S=null;tour++;lecteur.pause();b()})}
function barre(){
  const b=haut.querySelector(".barre i");if(!b||!S)return;let p;
  if(S.min){const r=Math.max(0,S.fin-Date.now());p=1-r/(S.min*6e4);const m=document.getElementById("tps");if(m)m.textContent=Math.floor(r/6e4)+":"+String(Math.floor(r/1e3)%60).padStart(2,"0")}
  else p=S.fait/Math.max(1,S.fait+S.q.length);
  b.style.width=Math.max(3,p*100)+"%";
}
function suite(){
  if(!S)return;
  if(S.min&&S.q.length<2&&Date.now()<S.fin){const a=paquet();S.q.push(...a.q);S.der=a.der} // une révision minutée se recharge jusqu'à la fin
  if(S.min&&Date.now()>=S.fin||!S.q.length){const s=S;S=null;clearInterval(s.h);return s.fini(s)}
  const it=S.q.shift();Q[it.k](it);barre();
}
/* note une réponse : révision espacée, difficultés, et retour de la question un peu plus loin.
   it.enc = question déjà ratée dans la série ; it.test = test de niveau, rien n'est gardé */
function note(it,ok){
  S.fait++;if(!it.enc){S.tot++;if(ok)S.ok++}
  const o=it.o;
  if(o&&o.id&&ID[o.id]&&!it.test&&!it.enc){
    const c=st.c[o.id];
    if(ok){
      if(!c)st.c[o.id]={p:1,d:jour(1)};else if(c.d<=jour()){c.p=Math.min(6,c.p+1);c.d=jour(PAUSE[c.p])}
      if(st.er[o.id]&&--st.er[o.id]<=0)delete st.er[o.id];
    }else{st.c[o.id]={p:1,d:jour(1)};st.er[o.id]=Math.min(5,(st.er[o.id]||0)+2);S.rate.add(o.id)}
    sauve();
  }
  if(!ok&&!it.test&&(it.n||0)<2)S.q.splice(Math.min(3,S.q.length),0,{...it,enc:true,n:(it.n||0)+1});
}
const BRAVO=["Juste !","Bravo !","C’est ça !","Très bien !"],QUI=["tigre","kimbap","onggi","pie"];
const verdict=(ok,t)=>`<p class="res ${ok?"ok":"no"}">${AMIS.svg(hasard(QUI),ok?"ok":"ko")}${t||(ok?hasard(BRAVO):"Regarde bien")}</p>`;
const pied=(t="Continuer",x="")=>`<div class="pied"><button id="nx" type="button">${t}</button>${x}</div>`;
/* l'écran de correction : toujours la réponse, le son, la prononciation et la traduction */
function corrige(it,ok,corps,{son,v,plus=""}={}){
  note(it,ok);
  montre(`${verdict(ok)}<div class="feuille">${corps}</div>${plus}${ALS}${pied()}`,{jeu:true});
  barre();annonce(ok?"Juste":"Faux");if(son)ecoute(son,v);apres();
}
function apres(f=suite){
  sur("#nx",f);touches=e=>{if(e.key==="Enter"&&e.target.tagName!=="BUTTON"){e.preventDefault();f()}};
  const b=$("#nx");if(b&&matchMedia("(hover:hover)").matches)b.focus({preventScroll:true});
}
/* liste de réponses : g = colonnes, ko = réponses en coréen, nsp = « Je ne sais pas » */
const choix=(l,{ko=false,g="",nsp=true}={})=>`<div class="opts ${g}">${l.map((t,i)=>`<button type="button" data-i="${i}" ${ko?'lang="ko"':""}>${t}</button>`).join("")}</div>${nsp?'<button class="txt" id="nsp" type="button">Je ne sais pas</button>':""}`;
function attend(n,f){
  let fait=false;const r=i=>{if(!fait){fait=true;f(i)}};
  sur(".opts button",e=>r(+e.dataset.i));sur("#nsp",()=>r(-1));
  touches=e=>{const k=+e.key;if(k>=1&&k<=n)r(k-1);if(e.key==="r"&&$("[data-son]"))$("[data-son]").click()};
}
const choisi=x=>`<p class="c gris">Ta réponse : <span lang="ko">${x.ko}</span>${st.lat?` (${latin(x.ko)})`:""}, « ${x.fr} ».</p>`;
const compare=l=>`<p class="c">Compare-les :</p><div class="tuiles">${l.map(x=>`<button type="button" lang="ko" data-son="${x}">${x}</button>`).join("")}</div>`;
const QZ={jeu:true,quiz:true};

/* ---------- les questions ---------- */
const Q={
 /* une explication */
 carte(it){
   montre(`<h2>${riche(it.p.n)}</h2>${corpsPoint(it.p)}${ALS}${pied("J’ai compris")}`,{jeu:true});S.fait++;armeEx();
   const p=it.p.b.find(b=>b.k==="*");if(p)ecoute(p.p.ko);apres()},
 /* les mots nouveaux */
 mots(it){
   montre(`<h2>${it.l.length>1?"Les mots nouveaux":"Un mot nouveau"}</h2><p class="gris">Touche chaque haut-parleur et répète à voix haute.</p><div class="ls">${it.l.map(ligneMot).join("")}</div>${ALS}${pied()}`,{jeu:true});S.fait++;ecoute(it.l[0].ko);apres()},
 trace(it){tracer(it.l,()=>{if(S)S.fait++;suite()},true)},
 cap(it){st.po[S.L.id]=it.i;sauve();suite()},
 qcm(it){
   const l=melange(it.o),t=it.o[0];
   montre(`<p class="ask">${riche(it.q)}</p>${choix(l.map(riche),{nsp:false})}`,QZ);
   attend(l.length,i=>corrige(it,l[i]===t,`<p class="note">${riche(it.q)}</p><p class="fr">${riche(t)}</p>${it.e?`<p class="note">${riche(it.e)}</p>`:""}`,{plus:l[i]===t?"":`<p class="c gris">Ta réponse : ${riche(l[i])}</p>`}))},
 err(it){
   const l=melange([it.a,it.p]);
   montre(`<p class="ask">Quelle phrase est juste ?</p><p class="fr">${it.p.fr}</p>${choix(l.map(p=>p.ko),{ko:true,nsp:false})}`,QZ);
   attend(2,i=>corrige(it,l[i]===it.p,`${fichePhr(it.p)}<p class="note"><b>Pourquoi ?</b> ${riche(it.e)}</p>`,{son:it.p.ko}))},
 /* quelle syllabe entends-tu ? */
 ear(it){
   const ok=hasard(it.o),l=it.o;
   montre(`<p class="ask">Qu’entends-tu ?</p>${bson(ok,"")}${ALS}${choix(l,{ko:true,nsp:false,g:(l.length===3?"g3":"g2")+" sy"})}`,QZ);ecoute(ok);
   attend(l.length,i=>{
     const j=l[i]===ok,[a,v,f]=coupe(ok),x=f?null:a==="ㅇ"?LET[v]:LET[a];note(it,j);
     montre(`${verdict(j,j?"":"C’était…")}<div class="feuille"><p class="hz" lang="ko">${ok}</p>${lat(ok)}${x?`<p class="note">${x.d}</p>`:""}</div>${compare(l)}${ALS}${pied()}`,{jeu:true});barre();annonce(j?"Juste":"Faux");ecoute(ok);apres()})},
 /* assembler un mot lettre par lettre, en le voyant en français ou seulement à l'oreille */
 mont(it){poser(it,it.o||ID["w:"+it.w]||{ko:it.w,fr:""},false)},
 dictee(it){poser(it,it.o,true)},
 /* une lettre : la reconnaître, l'entendre */
 let1(it){
   const o=it.o,l=melange([o,...melange(Object.values(LET).filter(x=>x!==o&&!sonne(x,o)&&VOY.includes(x.ja)===VOY.includes(o.ja))).slice(0,3)]);
   montre(`<p class="ask">Quel est le son de cette lettre ?</p><div class="c">${lettreSVG(o.ja,'width="130"')}</div>${choix(l.map(x=>`<b>${x.la}</b> · ${x.d}`))}`,QZ);
   attend(l.length,i=>corrige(it,l[i]===o,ficheLet(o),{son:o.ko,plus:i>=0&&l[i]!==o?`<p class="c gris">« ${l[i].la} », c’est <span lang="ko">${l[i].ja}</span>.</p>`:""}))},
 let2(it){
   const o=it.o,bon=x=>x&&x!==o&&!sonne(x,o),pr=[...(PROCHE[o.ja]||"")].map(j=>LET[j]).filter(bon),l=melange([o,...[...pr,...melange(Object.values(LET).filter(x=>bon(x)&&!pr.includes(x)&&VOY.includes(x.ja)===VOY.includes(o.ja)))].slice(0,3)]);
   montre(`<p class="ask">Quelle syllabe entends-tu ?</p>${bson(o.ko,"")}${ALS}${choix(l.map(x=>x.ko),{ko:true,g:"g2 sy"})}`,QZ);ecoute(o.ko);
   attend(l.length,i=>corrige(it,l[i]===o,ficheLet(o),{son:o.ko,plus:i>=0&&l[i]!==o?compare([o.ko,l[i].ko]):""}))},
 /* un mot : le lire, l'entendre, le retrouver */
 sens(it){motSens(it,false)},son(it){motSens(it,true)},
 rev(it){
   const o=it.o,l=melange([o,...autres(o)]);
   montre(`<p class="ask">Comment dit-on ?</p><p class="fr">${o.fr}</p>${choix(l.map(x=>x.ko),{ko:true,g:l.every(x=>x.ko.length<6)?"g2":""})}`,QZ);
   attend(l.length,i=>corrige(it,l[i]===o,ficheMot(o),{son:o.ko,plus:i>=0&&l[i]!==o?choisi(l[i]):""}))},
 /* lire finement : le mot entendu parmi ses sosies */
 lire(it){
   const o=it.o,l=melange([o.ko,...sosies(o.ko)]);
   montre(`<p class="ask">Quel mot entends-tu ?</p>${bson(o.ko,"")}${ALS}${choix(l,{ko:true,g:o.ko.length<6?"g2":""})}`,QZ);ecoute(o.ko);
   attend(l.length,i=>corrige(it,l[i]===o.ko,ficheMot(o),{son:o.ko,plus:i>=0&&l[i]!==o.ko?`<p class="c gris">Tu as choisi <span lang="ko">${l[i]}</span>${st.lat?` (${latin(l[i])})`:""}. Compare lettre par lettre.</p>`:""}))},
 /* une phrase */
 psens(it){phraseSens(it,false)},pson(it){phraseSens(it,true)},
 ordre(it){ranger(it,false)},pdic(it){ranger(it,true)},
 trou(it){
   const p=it.o,c=p.t.map((t,i)=>i).filter(i=>i&&p.t[i].col&&CONTR[p.t[i].x]);if(!c.length)return Q.ordre(it);
   const k=hasard(c),x=p.t[k].x,bon=new Set([x]);
   /* 은/이 et 는/가 sont parfois justes tous les deux : on ne propose pas l'autre */
   if(/^[는은이가]$/.test(x))(finale(p.t[k-1].x)?["은","이"]:["는","가"]).forEach(y=>bon.add(y));
   const l=melange([x,...CONTR[x].filter(y=>!bon.has(y))]);
   montre(`<p class="ask">Que faut-il à la place du trou ?</p><p class="fr">${p.fr}</p><p class="hz xl" lang="ko">${p.t.map((t,i)=>(i&&!t.col?" ":"")+(i===k?'<span class="vd" role="img" aria-label="trou">&nbsp;</span>':t.x)).join("")+(p.ko.match(/[?!.]$/)||[""])[0]}</p>${choix(l,{ko:true,g:"g2"})}`,QZ);
   attend(l.length,i=>corrige(it,l[i]===x,fichePhr(p),{son:p.ko,plus:i>=0&&l[i]!==x?`<p class="c gris">${regle(x,l[i],p.t[k-1].x)}</p>`:""}))}
};
const finale=m=>{const c=[...m].pop();return estHan(c)?coupe(c)[2]:""};
/* pourquoi cette petite syllabe et pas l'autre */
function regle(x,y,av){
  if([["은","는"],["이","가"],["을","를"],["이에요","예요"],["이야","야"]].some(a=>a.includes(x)&&a.includes(y)))return riche(`${av} finit par une ${finale(av)?"consonne":"voyelle"} : on met ${x}, pas ${y}.`);
  const s=z=>PART[z]||GL[z]||"";return riche([x,y].filter(s).map(z=>`${z} : ${s(z)}.`).join(" "));
}
function motSens(it,oreille){
  const o=it.o,l=melange([o,...autres(o)]);
  montre(`<p class="ask">${oreille?"Écoute : que veut dire ce mot ?":"Que veut dire ce mot ?"}</p>${oreille?bson(o.ko,""):`<div class="c"><p class="hz ${taille(o.ko)}" lang="ko">${o.ko}</p>${lat(o.ko)}</div>${bson(o.ko)}`}${ALS}${choix(l.map(x=>x.fr))}`,QZ);ecoute(o.ko);
  attend(l.length,i=>corrige(it,l[i]===o,ficheMot(o),{plus:i>=0&&l[i]!==o?choisi(l[i]):"",son:l[i]===o?"":o.ko}));
}
function phraseSens(it,oreille){
  const p=it.o,com=x=>x.t.filter(t=>p.t.some(u=>u.x===t.x)).length,vues=PHR.filter(x=>x.fr!==p.fr&&(x.le.i<=p.le.i||st.c[x.id])),l=[p];
  const v=[...melange(vues).sort((a,b)=>com(b)-com(a)).slice(0,5),...melange(PHR)];for(const x of v)if(l.length<3&&!l.some(y=>y.fr===x.fr))l.push(x);
  const o=melange(l);
  montre(`<p class="ask">${oreille?"Écoute : que veut dire cette phrase ?":"Que veut dire cette phrase ?"}</p>${oreille?bson(p.ko,""):`<div class="c"><p class="hz xl" lang="ko">${p.ko}</p>${lat(p.ko)}</div>${bson(p.ko)}`}${ALS}${choix(o.map(x=>x.fr))}`,QZ);ecoute(p.ko);
  attend(o.length,i=>corrige(it,o[i]===p,fichePhr(p),{son:o[i]===p?"":p.ko,plus:i>=0&&o[i]!==p?`<p class="c gris">Ta réponse : « ${o[i].fr} »</p>`:""}));
}
/* poser des étiquettes : la phrase dans l'ordre, avec des intrus quand elle est mieux connue */
function ranger(it,oreille){
  const p=it.o,niv=st.c[p.id]?st.c[p.id].p:1,T=p.t.map(t=>t.x),intrus=oreille||niv>=3||it.dur?melange([...new Set(T.flatMap(x=>CONTR[x]||[]).filter(x=>!T.includes(x)))]).slice(0,niv>=4?3:2):[];
  let tu=melange([...T,...intrus]);if(tu.join()===T.join())tu.reverse();const pris=[];
  montre(`<p class="ask">${oreille?"Écris ce que tu entends":"Écris cette phrase en coréen"}</p>${oreille?bson(p.ko,""):`<p class="fr">${p.fr}</p>`}${ALS}<div class="pose" id="po" lang="ko" role="group" aria-label="Ta phrase"></div><div class="tuiles" lang="ko">${tu.map((x,i)=>`<button type="button" data-i="${i}">${x}</button>`).join("")}</div>
  <div class="pied"><button id="ver" type="button" disabled>Vérifier</button><button class="txt" id="nsp" type="button">Je ne sais pas</button></div>`,QZ);
  if(oreille)ecoute(p.ko);
  const dess=()=>{
    $("#po").innerHTML=pris.map((i,k)=>`<button type="button" data-k="${k}" aria-label="Enlever ${tu[i]}">${tu[i]}</button>`).join("");
    app.querySelectorAll(".tuiles button").forEach(b=>b.disabled=pris.includes(+b.dataset.i));$("#ver").disabled=!pris.length;
    sur("#po button",b=>{pris.splice(+b.dataset.k,1);dess()})};
  sur(".tuiles button",b=>{pris.push(+b.dataset.i);dess()});
  const fin=vu=>{
    const pareil=vu.join(" ")===T.join(" "),ok=pareil||!oreille&&memeSens(vu,p);
    corrige(it,ok,fichePhr(p),{son:p.ko,plus:pareil||!vu.length?"":`<p class="c gris">${ok?"Ton ordre est possible aussi. Voici le plus courant.":`Ta phrase : <span lang="ko">${vu.join(" ")}</span>`}</p>`})};
  sur("#ver",()=>fin(pris.map(i=>tu[i])));sur("#nsp",()=>fin([]));
}
/* en coréen, les groupes peuvent changer de place tant que le verbe reste à la fin */
const QUAND=new Set(["지금","오늘","어제","내일"]);
function groupes(l){const g=[[]];l.forEach((x,i)=>{const d=g[g.length-1];d.push(x);if(i&&d.length>1&&PART[x]&&x!=="하고"&&x!=="고"||QUAND.has(x)&&d.length===1&&!PART[l[i+1]])g.push([])});return g.filter(x=>x.length).map(x=>x.join(" "))}
function memeSens(vu,p){
  const T=p.t.map(t=>t.x);if(vu.length!==T.length||T.includes("아니에요"))return false;
  const a=groupes(vu),b=groupes(T);return a[a.length-1]===b[b.length-1]&&[...a].sort().join("|")===[...b].sort().join("|");
}
/* écrire un mot avec les lettres du hangeul */
const nbLettres=o=>lettres(o.ko).length;
function poser(it,o,oreille){
  const B=lettres(o.ko),niv=st.c[o.id]?st.c[o.id].p:1,faux=melange([...new Set(B.flatMap(x=>[...(PROCHE[x]||"")]))].filter(x=>!B.includes(x))).slice(0,oreille?Math.min(4,1+niv):2),tu=melange([...B,...faux]),pris=[],net=o.ko.replace(/[^가-힣]/g,"");
  montre(`<p class="ask">${oreille?"Écris le mot que tu entends":"Écris ce mot, lettre par lettre"}</p>${oreille?bson(o.ko,""):`<div class="c">${o.fr?`<p class="fr">${o.fr}</p>`:""}<p class="lat">${latin(o.ko)}</p></div>${bson(o.ko)}`}${ALS}<div class="pose" id="po"></div><div class="tuiles lt2" lang="ko">${tu.map((x,i)=>`<button type="button" data-i="${i}">${x}</button>`).join("")}</div>
  <div class="pied"><button id="ver" type="button" disabled>Vérifier</button><button class="txt" id="eff" type="button">Effacer la dernière lettre</button><button class="txt" id="nsp" type="button">Je ne sais pas</button></div>`,QZ);
  ecoute(o.ko);
  const vu=()=>assemble(pris.map(i=>tu[i])),dess=()=>{$("#po").innerHTML=`<span class="hz" lang="ko">${vu()}</span>`;app.querySelectorAll(".tuiles button").forEach(b=>b.disabled=pris.includes(+b.dataset.i));$("#ver").disabled=!pris.length;$("#eff").style.visibility=pris.length?"":"hidden"};dess();
  sur(".tuiles button",b=>{pris.push(+b.dataset.i);dess()});sur("#eff",()=>{pris.pop();dess()});
  const fin=x=>corrige({...it,o},x===net,o.fr?ficheMot(o):`<p class="hz" lang="ko">${o.ko}</p>${lat(o.ko)}${bson(o.ko)}`,{son:o.ko,plus:x!==net&&x?`<p class="c gris">Tu as écrit <span lang="ko">${x}</span>.</p>`:""});
  sur("#ver",()=>fin(vu()));sur("#nsp",()=>fin(""));
}

/* ---------- tracer une lettre ---------- */
const ecart=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
/* des points régulièrement espacés le long d'un trait */
function jalons(t){
  let tot=0;for(let i=1;i<t.length;i++)tot+=ecart(t[i],t[i-1]);const m=Math.max(3,Math.round(tot/9)),r=[];
  for(let k=0;k<=m;k++){let d=tot*k/m,i=1;while(i<t.length-1&&d>ecart(t[i],t[i-1])){d-=ecart(t[i],t[i-1]);i++}const h=ecart(t[i],t[i-1])||1;r.push([t[i-1][0]+(t[i][0]-t[i-1][0])*d/h,t[i-1][1]+(t[i][1]-t[i-1][1])*d/h])}
  return r;
}
function tracer(liste,fin,enSerie){
  let n=0;
  const lettre=()=>{
    const o=liste[n],T=TR[o.ja];let k=0,P=null,j=0,d=[],anim=false;
    montre(`<p class="ask">Trace la lettre <span lang="ko">${o.ja}</span> <span class="gris">(${o.la})</span></p><div class="ardoise"><svg viewBox="-6 -6 112 112" role="img" aria-label="Lettre ${o.ja}, ${T.length} trait${T.length>1?"s":""}"></svg></div><p class="c" id="cs" aria-live="polite" style="min-height:54px"></p>${ALS}
    <div class="deux"><button class="alt" id="mo" type="button">Montre-moi</button><button class="alt" id="rc" type="button">Recommencer</button></div><div class="pied"><button id="nx" type="button" disabled>${n<liste.length-1?"Lettre suivante":"Continuer"}</button>${enSerie?'<button class="txt" id="ps" type="button">Passer le tracé</button>':""}</div>`,{jeu:true});
    ecoute(o.ko);const el=$(".ardoise"),sv=el.firstElementChild,dis=t=>{$("#cs").textContent=t};
    const fleche=t=>{const a=t[t.length-2],b=t[t.length-1];return `<path d="M-7-7L2 0-7 7" transform="translate(${b[0]} ${b[1]}) rotate(${Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI})" fill="none" stroke="#d93a3f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`};
    const dess=(x="")=>{const t=T[k];sv.innerHTML=T.map((t,i)=>`<path class="t ${i<k?"fait":i===k?"ici":""}" d="${chemin(t)}"/>`).join("")+(t?`<path d="${chemin(t)}" fill="none" stroke="#d93a3f" stroke-width="2.500" stroke-dasharray="1 6" stroke-linecap="round"/>${fleche(t)}<circle cx="${t[0][0]}" cy="${t[0][1]}" r="8" fill="#d93a3f"/><text x="${t[0][0]}" y="${t[0][1]+3.8}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff" font-family="Rubik,sans-serif">${k+1}</text>`:"")+x};
    const etat=()=>{dess();if(k<T.length)dis(`Trait ${k+1} sur ${T.length} : pars du rond rouge et suis la flèche.`);else{dis("C’est tracé !");$("#nx").disabled=false;ecoute(o.ko)}};etat();
    const xy=e=>{const r=sv.getBoundingClientRect();return [(e.clientX-r.left)/r.width*112-6,(e.clientY-r.top)/r.height*112-6]};
    el.onpointerdown=e=>{if(k>=T.length||anim)return;e.preventDefault();d=[xy(e)];j=0;const q=jalons(T[k]);if(ecart(d[0],q[0])>20){dis("Commence sur le rond rouge.");return}P=q;try{el.setPointerCapture(e.pointerId)}catch(x){}};
    el.onpointermove=e=>{
      if(!P)return;const p=xy(e),a=d[d.length-1],pas=Math.max(1,Math.ceil(ecart(p,a)/6));
      for(let s=1;s<=pas;s++){const m=[a[0]+(p[0]-a[0])*s/pas,a[1]+(p[1]-a[1])*s/pas];while(j<P.length&&ecart(m,P[j])<15)j++}
      d.push(p);dess(`<path class="doigt" d="${chemin(d)}"/>`);
      if(Math.min(...P.map(q=>ecart(p,q)))>26){P=null;dess();dis("Reste sur le trait. On recommence ce trait.")}};
    el.onpointerup=el.onpointercancel=()=>{if(!P)return;const ok=j>=P.length;P=null;if(ok){k++;etat()}else{dess();dis("Suis la flèche jusqu’au bout.")}};
    const ici=tVue,va=(f,t)=>setTimeout(()=>{if(ici===tVue)f()},t);
    sur("#mo",()=>{
      if(anim)return;anim=true;k=0;$("#nx").disabled=true;
      const trait=()=>{if(k>=T.length){anim=false;k=0;return etat()}dis(`Regarde le trait ${k+1}.`);const t=jalons(T[k]);let q=0;
        const av=()=>{q++;const c=t[Math.min(q,t.length-1)];dess(`<path class="doigt" d="${chemin(t.slice(0,Math.max(2,q+1)))}"/><circle cx="${c[0]}" cy="${c[1]}" r="7" fill="#d93a3f"/>`);if(q<t.length-1)va(av,55);else va(()=>{k++;trait()},320)};av()};trait()});
    sur("#rc",()=>{if(anim)return;k=0;$("#nx").disabled=true;etat()});
    sur("#nx",()=>{if(++n<liste.length)lettre();else fin()});sur("#ps",fin);
  };lettre();
}
