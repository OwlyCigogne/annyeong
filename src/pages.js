/* ---------- les leçons ---------- */
const paquets=(l,n)=>{const k=Math.ceil(l.length/n),r=[];for(let i=0,p=0;i<k;i++){const t=Math.ceil((l.length-p)/(k-i));r.push(l.slice(p,p+t));p+=t}return r};
/* les étapes d'un point : expliquer, montrer les mots, puis vérifier tout de suite */
function etapes(L,i){
  const p=L.pt[i],q=[];
  if(p.b.length)q.push({k:"carte",p});
  if(p.let.length)q.push({k:"trace",l:p.let});
  for(const l of paquets(p.mots,4)){q.push({k:"mots",l});melange(l).slice(0,2).forEach((o,j)=>q.push({k:j?"son":"sens",o}))}
  p.q.forEach(x=>{q.push({...x});if(x.k==="ear")q.push({...x})});
  q.push({k:"cap",i:i+1});return q;
}
function exercices(L){
  const m=melange(L.mots),sorte=(o,k)=>({k:k==="mont"&&nbLettres(o)>11?"lire":k,o});
  if(L.pre==="h")return melange([...melange(L.let).slice(0,5).map((o,i)=>({k:i%2?"let1":"let2",o})),...m.slice(0,6).map((o,i)=>sorte(o,["lire","sens","mont","rev","lire","mont"][i]))]);
  return [...m.slice(0,6).map((o,i)=>sorte(o,["son","rev","sens","mont","rev","son"][i])),...melange(L.phr).slice(0,7).map((o,i)=>({k:["psens","trou","ordre","pson","ordre","trou","pdic"][i],o}))];
}
const nomL=L=>`${L.pre==="h"?"Hangeul":"Leçon"} ${L.num}`;
function ouvre(L,back){
  const fait=L.id in st.le,po=st.po[L.id]||0;tete(back);
  montre(`<div class="c"><p class="hz" lang="ko">${L.k}</p><p class="gris">${nomL(L)}${fait?` · réussie à ${st.le[L.id]} %`:""}</p><h2>${L.n}</h2><p>${riche(L.d)}</p></div>
  <div class="grp">${L.pt.map((p,i)=>`<div class="li s pt ${i<po||fait?"ok":""}"><b>${i<po||fait?"✓":i+1}</b><span>${riche(p.n)}</span></div>`).join("")}</div>
  <div class="pied"><button id="go" type="button">${po>=L.pt.length?"Faire les exercices":po?"Reprendre":fait?"Refaire la leçon":"Commencer"}</button>${fait?`<button class="alt" id="ex" type="button">Seulement les exercices</button><button class="alt" id="fi" type="button">Relire la fiche</button>`:L.pre==="h"?`<button class="txt" id="te" type="button">Je connais déjà : passer le test</button>`:""}<button class="txt" id="to" type="button">Toutes les leçons</button></div>`);
  sur("#go",()=>lecon(L,po,back));sur("#ex",()=>lecon(L,99,back));sur("#fi",()=>fiche(L,()=>ouvre(L,back)));sur("#to",()=>lecons(accueil));sur("#te",()=>testLecon(L,back));
}
function lecon(L,po,back){
  const q=L.pt.flatMap((p,i)=>i>=po?etapes(L,i):[]);q.push(...exercices(L));
  serie({q,L,back:()=>ouvre(L,back),fini:s=>{
    const deja=L.id in st.le;st.le[L.id]=Math.max(st.le[L.id]||0,Math.round(s.ok/Math.max(1,s.tot)*100));delete st.po[L.id];[...L.let,...L.mots,...L.phr].forEach(o=>retient(o.id));sauve();
    const x=prochaine(),m=L.mots.length;
    bilan(s,"Leçon terminée !",`<p class="c">${deja?"":`${m} mot${m>1?"s rejoignent":" rejoint"} ta révision. La cabine monte vers la tour !`}</p>`,x?{t:`Continuer : ${x.n}`,f:()=>ouvre(x,accueil)}:null,`<button class="alt" id="fi" type="button">Relire la fiche</button>`);
    sur("#fi",()=>fiche(L,accueil))}});
}
function bilan(s,titre,plus,autre,bt=""){
  tete(accueil);const rate=[...s.rate].map(k=>ID[k]);
  montre(`<div class="duo">${AMIS.svg("tigre","ok")}${AMIS.svg("kimbap","ok")}</div><h2 class="c">${titre}</h2><div class="chif"><div><b>${s.ok}/${s.tot}</b><span>juste${s.ok>1?"s":""} du premier coup</span></div></div>${plus}
  ${rate.length?`<div class="grp"><h3>À retravailler</h3>${rate.slice(0,8).map(ligneDif).join("")}</div>`:""}${ALS}${PASGARDE()}<div class="pied">${autre?`<button id="au" type="button">${autre.t}</button>`:""}${bt}<button class="${autre?"alt":""}" id="ac" type="button">Accueil</button></div>`);
  sur("#ac",accueil);if(autre)sur("#au",autre.f);
}
function fiche(L,back){
  tete(back);montre(`<h2>${L.n}</h2>${L.pt.map(p=>`<h3>${riche(p.n)}</h3>${p.b.length?corpsPoint(p):""}${p.mots.length?`<div class="ls">${p.mots.map(ligneMot).join("")}</div>`:""}`).join("")}${ALS}<button id="ok" type="button">J’ai relu</button>`);armeEx();sur("#ok",back);
}
function lecons(back=accueil){
  tete(back);const x=prochaine(),g=(t,f)=>`<div class="grp"><h3>${t}</h3>${LE.filter(L=>L.pre===f).map(L=>`<button type="button" class="li ${L.id in st.le?"ok":L===x?"ici":""}" data-l="${L.id}"><b lang="ko" class="${L.k.length>1?"pe":""}">${L.k}</b><span><strong>${L.n}</strong><small>${L.id in st.le?`Réussie à ${st.le[L.id]} %`:riche(L.d)}</small></span></button>`).join("")}</div>`;
  montre(`<h2>Les leçons</h2>${g("Lire le hangeul","h")}${g("Parler","p")}`);
  sur(".li",b=>ouvre(LE.find(L=>L.id===b.dataset.l),()=>lecons(back)));
}
/* ---------- les tests pour sauter ce qu'on connaît ---------- */
const testQ=(L,n)=>melange(L.mots).slice(0,n).map(o=>({k:"lire",o,test:true}));
function testLecon(L,back){
  serie({q:[...testQ(L,5),...melange(L.let).slice(0,3).map(o=>({k:"let2",o,test:true}))],back:()=>ouvre(L,back),fini:s=>{
    const ok=s.ok>=s.tot-1;if(ok){sait(L);sauve()}const x=prochaine();
    bilan(s,ok?"Tu connais déjà !":"Pas encore",`<p class="c">${ok?"Cette leçon est validée. On vérifiera plus tard, dans la révision.":"Pour la sauter, il faut une erreur au maximum. La leçon va t’aider."}</p>`,ok?x&&{t:`Continuer : ${x.n}`,f:()=>ouvre(x,accueil)}:{t:"Faire la leçon",f:()=>ouvre(L,accueil)})}});
}
function testDepart(){
  const H=LE.filter(L=>L.pre==="h");let i=0;
  const manche=()=>serie({q:testQ(H[i],3),back:accueil,fini:s=>{
    if(s.ok===s.tot){sait(H[i]);sauve();if(++i<H.length)return manche()}
    const x=prochaine();tete(accueil);
    montre(`<div class="duo">${AMIS.svg("tigre","ok")}</div><h2 class="c">${i===0?"On commence au début":i===H.length?"Tu lis le hangeul !":`Tu connais déjà ${i} leçon${i>1?"s":""}`}</h2><p class="c">Ta prochaine étape : <b>${x.n}</b>.</p><div class="pied"><button id="go" type="button">C’est parti</button></div>`);sur("#go",()=>ouvre(x,accueil))}});
  tete(accueil);montre(`<div class="duo">${AMIS.svg("kimbap")}</div><h2 class="c">Un petit test</h2><p class="c">Tu entends un mot, tu touches celui que tu reconnais. Le test s’arrête à la première leçon qui te résiste.</p><div class="pied"><button id="go" type="button">Commencer</button><button class="txt" id="no" type="button">Non merci, je commence au début</button></div>`);
  sur("#go",manche);sur("#no",accueil);
}

/* ---------- réviser ---------- */
/* plus c'est retenu, plus la question est difficile ; plus = 1 pour s'entraîner un cran au-dessus */
function question(o,plus=0){
  const c=st.c[o.id],n=(c?c.p:1)+plus;
  if(o.k==="l")return {k:n<2?hasard(["let1","let2"]):"let2",o};
  if(o.k==="s")return {k:hasard(n<2?["psens","trou"]:n<3?["trou","ordre","pson"]:n<4?["ordre","pson"]:["pdic"]),o,dur:n>2};
  const ecr=nbLettres(o)<=11;
  return {k:hasard(n<2?["sens","son"]:n<3?["rev","son","lire"]:n<4?[ecr?"mont":"lire","lire","rev"]:[ecr?"dictee":"lire"]),o};
}
function paquet(){
  const vus=new Set(S?S.der:[]),cles=Object.keys(st.c),tt=melange(cles).sort((a,b)=>st.c[a].p-st.c[b].p),l=[...aRevoir().slice(0,8).map(k=>[k,0]),...melange(durs()).slice(0,3).map(k=>[k,0]),...melange(tt.slice(0,24)).map(k=>[k,1])],q=[],pris=new Set();
  for(const [k,p] of l){if(q.length>=10)break;if(pris.has(k)||vus.has(k)&&cles.length>20)continue;pris.add(k);q.push(question(ID[k],p))}
  return {q:melange(q),der:[...pris]};
}
function reviser(){
  if(Object.keys(st.c).length<4){tete(accueil);montre(`<div class="duo">${AMIS.svg("kimbap")}</div><h2 class="c">Rien à réviser pour l’instant</h2><p class="c">Finis une première leçon : ses lettres et ses mots arriveront ici.</p><div class="pied"><button id="go" type="button">Voir la leçon</button></div>`);return sur("#go",()=>ouvre(prochaine(),accueil))}
  serie({q:[],back:accueil,min:st.mn,fini:s=>{
    const d=Object.values(st.c).filter(c=>c.d<=jour(1)).length;
    bilan(s,"Révision terminée !",`<p class="c">${d?`Demain, ${d} chose${d>1?"s":""} à revoir.`:"Rien à revoir demain."}</p>`,{t:"Encore une fois",f:reviser})}});
}
function difficultes(){
  tete(reste);const l=durs().map(k=>ID[k]);
  montre(`<h2>Mes difficultés</h2>${l.length?`<p>Ce que tu rates arrive ici tout seul, et repart quand tu réussis.</p><button id="go" type="button">S’entraîner dessus</button><div class="grp">${l.map(ligneDif).join("")}</div>${ALS}`:`<div class="duo">${AMIS.svg("onggi","ok")}</div><p class="c">Rien pour l’instant. Ce que tu rates arrivera ici tout seul.</p>`}`);
  sur("#go",()=>{const t=melange(l.slice(0,10));serie({q:[...t.map(o=>question(o)),...melange(t).map(o=>question(o,1))],back:difficultes,fini:s=>{const n=durs().length;bilan(s,"Série terminée !",`<p class="c">${n?`Encore ${n} difficulté${n>1?"s":""}.`:"Plus aucune difficulté !"}</p>`,{t:"Mes difficultés",f:difficultes})}})});
}

/* ---------- tout le reste ---------- */
function reste(){
  tete(accueil);const d=durs().length,l=[["책","Les leçons",`${LE.filter(L=>L.id in st.le).length} sur ${LE.length} terminées`,()=>lecons(reste)],["가","Tableau du hangeul","Écouter et tracer chaque lettre",tableau],["말","Dialogues","Lire et écouter de petites scènes",dialogues],["뜻","Les mots",`${MOTS.length} mots, avec le son`,mots],["또","Mes difficultés",d?`${d} à retravailler`:"Rien pour l’instant",difficultes],["?","Réglages et sources","Durée, voix, lettres latines",()=>reglages(reste)]];
  montre(`<h2>Tout le reste</h2><div class="grp">${l.map(([k,n,t])=>`<button type="button" class="li"><b lang="ko">${k}</b><span><strong>${n}</strong><small>${t}</small></span></button>`).join("")}</div>`);
  sur(".li",(e,i)=>l[i][3]());
}
function tableau(){
  tete(reste);const g=(t,l)=>`<h3>${t}</h3><div class="tab">${[...l].map(j=>`<button type="button" data-j="${j}" aria-label="${j}, ${LET[j].la}">${lettreSVG(j)}<small>${LET[j].la}</small></button>`).join("")}</div>`;
  montre(`<h2>Le hangeul</h2>${g("Voyelles","ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ")}${g("Consonnes","ㄱㄴㄷㄹㅁㅂㅅㅈㅎ")}<p class="gris">Le rond ${riche("ㅇ")} est muet en haut d’un bloc. En bas, il se dit « ng ».</p>${g("Consonnes soufflées","ㅋㅌㅍㅊ")}${g("Consonnes serrées","ㄲㄸㅃㅆㅉ")}${g("Voyelles composées","ㅐㅔㅒㅖㅘㅝㅟㅚㅙㅞㅢ")}`);
  sur(".tab button",b=>lettre(LET[b.dataset.j]));
}
function lettre(o){
  tete(tableau);const m=MOTS.filter(m=>lettres(m.ko).includes(o.ja)).slice(0,3);
  montre(`<div class="feuille">${ficheLet(o)}</div>${ALS}<h3>Dans un mot</h3><div class="ls">${m.map(ligneMot).join("")||'<p class="gris">Cette lettre est rare : aucun mot du cours ne l’utilise.</p>'}</div><div class="pied"><button id="tr" type="button">La tracer</button></div>`);ecoute(o.ko);
  sur("#tr",()=>{tete(()=>lettre(o));tracer([o],()=>lettre(o))});
}
function mots(){
  tete(reste);montre(`<h2>Les mots</h2><input id="ch" type="search" placeholder="Chercher un mot" aria-label="Chercher un mot en français ou en coréen" autocomplete="off">${ALS}<div class="ls" id="lm"></div>`);
  const nu=t=>t.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),f=()=>{
    const q=nu($("#ch").value.trim()),l=MOTS.filter(m=>!q||nu(m.fr).includes(q)||nu(m.ko).includes(q)||latin(m.ko).includes(q));
    $("#lm").innerHTML=!l.length?"<p>Aucun mot trouvé.</p>":q?l.map(ligneMot).join(""):LE.map(L=>{const x=l.filter(m=>m.le===L);return x.length?`<h3>${L.n}</h3>${x.map(ligneMot).join("")}`:""}).join("")};
  f();$("#ch").oninput=f;
}
function dialogues(){tete(reste);montre(`<h2>Dialogues</h2><div class="grp">${TX.map(t=>`<button type="button" class="li"><b lang="ko" class="${t.k.length>1?"pe":""}">${t.k}</b><span><strong>${t.n}</strong><small>Après la leçon ${t.ap}</small></span></button>`).join("")}</div>`);sur(".li",(b,i)=>dialogue(TX[i]))}
function dialogue(t){
  tete(dialogues);let trad=true;const v=l=>l.v==="A"?"F1":"M1";
  montre(`<h2>${t.n}</h2><div class="deux"><button class="alt" id="tt" type="button">Tout écouter</button><button class="alt" id="tr" type="button">Cacher le français</button></div>${ALS}${t.l.map(l=>`<div class="ligne ${l.v==="B"?"b":""}"><div><span lang="ko">${l.ko}</span>${lat(l.ko)}<p class="f">${l.fr}</p></div>${bson(l.ko,"p",v(l))}</div>`).join("")}${pied("Répondre aux questions")}`);
  sur("#tr",b=>{trad=!trad;app.querySelectorAll(".ligne .f").forEach(e=>e.hidden=!trad);b.textContent=trad?"Cacher le français":"Voir le français"});
  sur("#tt",async()=>{
    const ici=tVue,li=app.querySelectorAll(".ligne");
    for(const [i,l] of t.l.entries()){
      li.forEach((e,k)=>e.classList.toggle("lit",k===i));await ecoute(l.ko,v(l));const moi=tour;if(ici!==tVue||lecteur.error)break;
      await new Promise(f=>{const z=setInterval(()=>{if(lecteur.ended||lecteur.error||moi!==tour||ici!==tVue){clearInterval(z);f()}},100)});
      if(moi!==tour||ici!==tVue)break;await new Promise(f=>setTimeout(f,250));
    }
    li.forEach(e=>e.classList.remove("lit"))});
  sur("#nx",()=>serie({q:melange(t.q).map(q=>({...q})),back:()=>dialogue(t),fini:s=>bilan(s,"Dialogue compris !","",{t:"Les dialogues",f:dialogues})}));
}
function reglages(back=accueil){
  tete(back);const seg=(id,l,v)=>`<div class="seg" id="${id}">${l.map(([a,t])=>`<button type="button" data-v="${a}" aria-pressed="${a===v}">${t}</button>`).join("")}</div>`;
  montre(`<h2>Réglages</h2><div class="rg"><b>Durée d’une révision (minutes)</b>${seg("mn",MIN.map(m=>[m,m]),st.mn)}</div>
  <div class="rg"><b>Vitesse de la voix</b>${seg("vi",[[0,"Normale"],[1,"Lente"]],+st.lent)}</div>
  <div class="rg"><b>Lettres latines sous le coréen</b><p class="gris">Utiles au début. Cache-les dès que tu lis les blocs : tu progresseras plus vite.</p>${seg("la",[[1,"Visibles"],[0,"Cachées"]],+st.lat)}</div>
  <button class="alt" id="ni" type="button">Changer mon niveau de départ</button>
  <h3>Les sons</h3><p>La voix est presque toujours artificielle : elle a été fabriquée avec <a href="https://huggingface.co/Supertone/supertonic-2">Supertonic 2</a>, un modèle gratuit de Supertone. Quelques mots sont dits par de vraies personnes, enregistrées pour <a href="https://commons.wikimedia.org/wiki/Category:Lingua_Libre_pronunciation-kor">Lingua Libre</a> (domaine public, CC0). Écoute aussi de vraies personnes dès que tu peux.</p>
  <h3>Le contenu</h3><p>Les leçons suivent les thèmes habituels du niveau débutant (TOPIK I). Ce n’est pas une liste officielle. Les lettres latines suivent la romanisation officielle de Corée du Sud.</p>
  <button class="txt" id="ef" type="button">Effacer toute ma progression</button>`);
  const m=(id,f)=>sur(`#${id} button`,b=>{f(+b.dataset.v);sauve();const y=scrollY;reglages(back);scrollTo(0,y)});
  m("mn",v=>{st.mn=v});m("vi",v=>{st.lent=!!v;joue("안녕하세요")});m("la",v=>{st.lat=!!v});
  sur("#ni",()=>{st.niv=null;accueil()});sur("#ef",()=>demande("Tout effacer ?","Tes leçons, tes mots et tes scores seront perdus.","Tout effacer","Garder",()=>{st=vide();sauve();accueil()}));
}

/* ---------- les jeux ---------- */
const NIVS=["","Un seul plat","Le bon compteur","Deux plats","Trois plats","Les changements d’avis","Les pièges","L’addition","Les gros prix"];
function jouer(){
  tete(accueil);
  montre(`<h2>Jouer</h2><div class="feuille jx"><div class="duo">${AMIS.svg("onggi","ok")}${AMIS.svg("tigre")}</div><h3 class="c">Le pojangmacha</h3><p>Un petit stand de rue sous une tente orange. Écoute la commande et sers le client.</p><button id="g1" type="button">Niveau ${st.st} · ${NIVS[st.st]}</button>${st.st>1?`<button class="txt" id="gn" type="button">Choisir un autre niveau</button>`:""}</div>
  <div class="feuille jx"><div class="duo">${AMIS.svg("pie","ok")}</div><h3 class="c">Chrono hangeul</h3><p>Une minute pour reconnaître un maximum de sons. Ça se corse à chaque série réussie.</p><button id="g2" type="button">Jouer${st.ch?` · record ${st.ch}`:""}</button></div>`);
  sur("#g1",()=>stand(st.st));sur("#g2",chrono);
  sur("#gn",()=>{tete(jouer);montre(`<h2>Le pojangmacha</h2><div class="grp">${NIVS.slice(1,st.st+1).map((t,i)=>`<button type="button" class="li"><b>${i+1}</b><span><strong>${t}</strong></span></button>`).join("")}</div>`);sur(".li",(b,i)=>stand(i+1))});
}
const PLATS=(()=>{
  const S=`stroke="${ENC}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`,v=d=>`<svg viewBox="0 0 60 52" aria-hidden="true">${d}</svg>`;
  const rl=(x,y)=>`<circle cx="${x}" cy="${y}" r="13" fill="#2f4a43" ${S}/><circle cx="${x}" cy="${y}" r="8.500" fill="#fffdf6"/><path d="M${x-4} ${y-1}h4v4h-4z" fill="#ffd23f"/><path d="M${x} ${y-4}h4v4h-4z" fill="#ff8b3d"/><circle cx="${x+2}" cy="${y+3}" r="2.500" fill="#5bab5f"/>`;
  return {
   g:{ko:"김밥",fr:"kimbap",s:v(rl(17,34)+rl(43,34)+rl(30,17))},
   r:{ko:"라면",fr:"ramyeon",s:v(`<path d="M40 20L52 4M45 21L57 8" ${S}/><path d="M6 24H54Q52 46 38 47H22Q8 46 6 24z" fill="#ff7b6b" ${S}/><ellipse cx="30" cy="24" rx="24" ry="8" fill="#ffd166" ${S}/><path d="M14 24q4-5 8 0t8 0 8 0 8 0" fill="none" ${S} style="stroke-width:2.500"/>`)},
   m:{ko:"만두",fr:"ravioli coréen",s:v(`<path d="M6 40Q8 14 30 14T54 40Q30 48 6 40z" fill="#fff4e2" ${S}/><path d="M14 22l5 7M24 16l3 8M36 16l-3 8M46 22l-5 7" fill="none" ${S} style="stroke-width:2.500"/>`)},
   e:{ko:"물",fr:"eau",s:v(`<path d="M24 4h12v8q8 4 8 12v22H16V24q0-8 8-12z" fill="#e3f6fb" ${S}/><path d="M16 27h28v10H16z" fill="#8dc3f5" ${S}/><path d="M23 4h14v5H23z" fill="#2f5fa8" ${S}/>`)},
   b:{ko:"맥주",fr:"bière",s:v(`<path d="M26 4h9v12q7 4 7 12v18H19V28q0-8 7-12z" fill="#8c4a2e" ${S}/><path d="M19 28h23v11H19z" fill="#ffd166" ${S}/>`)}}})();
const won=n=>String(n).replace(/\B(?=(\d{3})+$)/g," ");
const barreJeu=(p,t)=>{haut.innerHTML=`<button class="alt" id="bk" type="button">Arrêter</button><div class="barre"><i style="width:${p}%"></i></div><span id="tps">${t}</span>`;document.getElementById("bk").onclick=stop;pousse()};
function stand(niv){
  const L=melange(CM.filter(c=>c.n===niv)).slice(0,6),max=niv<4?99:niv<6?2:1,vit=niv>2?[1,1.1,1.2,1.3][st.rp]:1,plats=niv<7;let i=0,ok=0;
  tete(jouer);
  montre(`<h2>Niveau ${niv} · ${NIVS[niv]}</h2>${plats?`<p>${niv<4?"Sers ce que tu entends. Tu peux réécouter autant que tu veux.":`Sers ce que tu entends. Attention, tu peux réécouter ${max} fois seulement.`}</p><div class="plats">${Object.values(PLATS).map(p=>`<div class="plat">${p.s}<div><span lang="ko"><b>${p.ko}</b></span> · ${p.fr}</div>${bson(p.ko)}</div>`).join("")}</div>`:`<p>Écoute le prix et tape-le en chiffres. Tu peux réécouter une seule fois.</p><div class="for">${["백 = 100","천 = 1 000","만 = 10 000"].map(x=>`<span>${riche(x)}</span>`).join("")}</div>`}<p class="gris">Il faut 5 réponses justes sur 6 pour ouvrir le niveau suivant.</p>${ALS}<div class="pied"><button id="go" type="button">Ouvrir le stand</button></div>`);
  const une=()=>{
    if(i>=L.length)return finir();
    const c=L[i],q=hasard(QUI),n={g:0,r:0,m:0,e:0,b:0};let re=0,pr="";S={back:jouer,jeu:1};barreJeu(Math.max(3,i/L.length*100),`${i+1}/${L.length}`);
    montre(`<div class="stand">${AMIS.svg(q)}<div class="par"><button type="button" class="son p" id="ec" aria-label="Réécouter">${HP}</button><span id="rs"></span></div></div>${ALS}
    ${plats?`<div class="plats">${Object.entries(PLATS).map(([k,p])=>`<div class="plat">${p.s}<div>${niv<3?`<span lang="ko"><b>${p.ko}</b></span>`:""}</div><div class="qte"><button type="button" class="alt" data-k="${k}" data-d="-1" aria-label="Un de moins : ${p.fr}">−</button><b id="q${k}">0</b><button type="button" class="alt" data-k="${k}" data-d="1" aria-label="Un de plus : ${p.fr}">+</button></div></div>`).join("")}</div>`
     :`<p class="prix" id="pr">₩</p><div class="pave">${[1,2,3,4,5,6,7,8,9,"00",0,"←"].map(x=>`<button type="button" data-c="${x}" ${x==="←"?'aria-label="Effacer"':""}>${x}</button>`).join("")}</div>`}
    <div class="pied"><button id="ver" type="button">${plats?"Servir":"Payer"}</button></div>`,{jeu:true});
    const rs=()=>{const r=max-re;$("#rs").textContent=max>9?"Réécouter":r>0?`Encore ${r} écoute${r>1?"s":""}`:"Plus d’écoute";$("#ec").disabled=r<=0};rs();
    ecoute(c.ko,c.v,vit);sur("#ec",()=>{re++;rs();ecoute(c.ko,c.v,vit)});
    sur(".qte button",b=>{const k=b.dataset.k;n[k]=Math.min(20,Math.max(0,n[k]+ +b.dataset.d));$("#q"+k).textContent=n[k]});
    sur(".pave button",b=>{const x=b.dataset.c;pr=x==="←"?pr.slice(0,-1):(pr+x).replace(/^0+/,"").slice(0,7);$("#pr").textContent="₩ "+won(pr)});
    sur("#ver",()=>{
      const v=plats?Object.keys(n).filter(k=>n[k]).map(k=>k+n[k]).sort().join(" "):pr,j=v===c.r.split(" ").sort().join(" ");if(j)ok++;i++;
      const dit=s=>s.split(" ").filter(Boolean).map(x=>`${x.slice(1)} ${PLATS[x[0]].fr}`).join(", ")||"rien";
      montre(`${verdict(j,j?"":"Pas tout à fait")}<div class="feuille"><p class="hz xl" lang="ko">${c.ko}</p>${lat(c.ko)}<p class="fr pf">${c.fr}</p>${bson(c.ko,"p",c.v)}</div>${j?"":`<p class="c gris">${plats?`Tu as servi : ${dit(v)}. Il fallait : ${dit(c.r)}.`:`Tu as tapé : ${v?won(v):"rien"}. Il fallait : ${won(c.r)}.`}</p>`}${ALS}${pied(i<L.length?"Client suivant":"Fermer le stand")}`,{jeu:true});if(!j)ecoute(c.ko,c.v);apres(une)});
  };
  const finir=()=>{
    S=null;const g=ok>=5,nv=g&&niv===st.st&&niv<8;if(nv)st.st++;if(ok===6&&niv>2)st.rp=Math.min(3,st.rp+1);else if(ok<4)st.rp=Math.max(0,st.rp-1);sauve();tete(jouer);
    montre(`<div class="duo">${AMIS.svg("onggi",g?"ok":"ko")}</div><h2 class="c">${g?"Les clients sont ravis !":"On retente ?"}</h2><div class="chif"><div><b>${ok}/${L.length}</b><span>réponse${ok>1?"s":""} juste${ok>1?"s":""}</span></div></div><p class="c">${nv?`Le niveau ${st.st} est ouvert.`:!g?"Il en faut 5 pour passer au niveau suivant.":niv===8?"C’était le niveau le plus difficile !":"Niveau réussi une fois de plus."}${ok===6&&niv>2&&vit<1.3?" La prochaine fois, les clients parleront un peu plus vite.":""}</p><div class="pied"><button id="au" type="button">${g&&niv<8?`Niveau ${niv+1}`:"Rejouer"}</button><button class="alt" id="ac" type="button">Les jeux</button></div>`);
    sur("#au",()=>stand(g&&niv<8?niv+1:niv));sur("#ac",jouer)};
  sur("#go",une);
}
const OREILLE=LE.flatMap(L=>L.pt.flatMap(p=>p.q.filter(q=>q.k==="ear").map(q=>q.o)));
const FACILES=["아 이 우","나 다 하","마 사 카","오 이 아","바 나 자","가 마 라"].map(x=>x.split(" "));
function chrono(){
  const bas=o=>o.some(x=>coupe(x)[2]),moy=OREILLE.filter(o=>o.length===2&&!bas(o)),dur=OREILLE.filter(o=>o.length===3||bas(o)),crt=MOTS.filter(m=>/^[가-힣]{1,4}$/.test(m.ko)&&(st.c[m.id]||m.le.pre==="h"));
  const N=["Échauffement","Les sons proches","Les cousines","Les mots sosies","Les longs sosies"];let fin,h,moi,niv=0,pts=0,enSuite=0,max=0,der="";
  tete(jouer);montre(`<div class="duo">${AMIS.svg("pie")}</div><h2 class="c">Chrono hangeul</h2><p class="c">Écoute et touche ce que tu entends. Quatre bonnes réponses de suite, et c’est plus difficile. Une erreur coûte trois secondes.</p><div class="pied"><button id="go" type="button">Partir pour une minute</button></div>`);
  sur("#go",()=>{
    fin=Date.now()+6e4;moi=S={back:jouer,jeu:2};barreJeu(100,"60 s");
    h=setInterval(()=>{if(S!==moi)return clearInterval(h);const r=Math.max(0,fin-Date.now());haut.querySelector(".barre i").style.width=r/600+"%";document.getElementById("tps").textContent=Math.ceil(r/1e3)+" s";if(!r&&!dq.open){clearInterval(h);finir()}},200);tirer()});
  const tirer=()=>{
    if(S!==moi)return;let l,ok,sens="";
    do{if(niv<3){l=melange(hasard([FACILES,moy,dur][niv]));ok=hasard(l)}else{const m=hasard(crt.filter(x=>niv===3?x.ko.length<3:x.ko.length>1));l=melange([m.ko,...sosies(m.ko,niv===3?3:5)]);ok=m.ko;sens=m.fr}}while(ok===der);der=ok;
    montre(`<p class="c"><b>${pts}</b> point${pts>1?"s":""} · ${N[niv]}</p>${bson(ok,"")}${ALS}<p class="fr" id="ve" style="min-height:32px"></p>${choix(l,{ko:true,g:(l.length===3?"g3":"g2")+(niv<3?" sy":""),nsp:false})}`,QZ);ecoute(ok);
    attend(l.length,i=>{
      const j=l[i]===ok;app.querySelectorAll(".opts button").forEach((x,k)=>{x.disabled=true;if(l[k]===ok)x.classList.add("juste");else if(k===i)x.classList.add("faux")});$("#ve").textContent=sens;
      if(j){pts+=niv+1;if(++enSuite%4===0&&niv<4)niv++;max=Math.max(max,niv)}else{enSuite=0;niv=Math.max(0,niv-1);fin-=3000;ecoute(ok)}
      setTimeout(()=>{if(S===moi&&Date.now()<fin)tirer()},j?(sens?700:380):1300)});
  };
  const finir=()=>{
    S=null;tour++;lecteur.pause();const r=pts>st.ch;if(r){st.ch=pts;sauve()}tete(jouer);
    montre(`<div class="duo">${AMIS.svg("pie","ok")}</div><h2 class="c">${r?"Nouveau record !":"Terminé !"}</h2><div class="chif"><div><b>${pts}</b><span>point${pts>1?"s":""}</span></div><div><b>${st.ch}</b><span>record</span></div></div><p class="c">Niveau atteint : ${N[max]}.</p><div class="pied"><button id="au" type="button">Rejouer</button><button class="alt" id="ac" type="button">Les jeux</button></div>`);sur("#au",chrono);sur("#ac",jouer)};
}
/* la liste de tous les sons nécessaires, pour les fabriquer et les vérifier (voir outils/) */
function tousLesSons(){
  const m=new Map(),a=(t,v="F1")=>m.set(fichier(t,v),{t,v});
  [...MOTS,...Object.values(LET),...PHR,...Object.values(EXS),...Object.values(AMIS.L),...Object.values(PLATS)].forEach(o=>a(o.ko));[...OREILLE,...FACILES].flat().forEach(x=>a(x));
  LE.forEach(L=>L.pt.forEach(p=>p.q.forEach(q=>{if(q.p)a(q.p.ko);if(q.k==="mont")a(q.w)})));
  TX.forEach(t=>t.l.forEach(l=>a(l.ko,l.v==="A"?"F1":"M1")));CM.forEach(c=>a(c.ko,c.v));
  return [...m].map(([n,x])=>({n,...x}));
}
accueil();
