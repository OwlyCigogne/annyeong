/* ---------- le son ---------- */
/* nom du fichier : une empreinte du texte (et de la voix), pour éviter les noms coréens dans les adresses */
function empreinte(t){let a=0x811c9dc5,b=0x1234567;for(const c of t){const n=c.codePointAt(0);a=Math.imul(a^n,0x01000193)>>>0;b=Math.imul(b^n,0x85ebca6b)>>>0;b=(b^(b>>>13))>>>0}return a.toString(36)+b.toString(36)}
const fichier=(t,v="F1")=>empreinte((v==="F1"?"":v+":")+t);
const lecteur=new Audio();lecteur.preservesPitch=true;let tour=0,ouvert=false;
const MUET="data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==";
addEventListener("click",()=>{if(ouvert)return;ouvert=true;if(!lecteur.src){lecteur.src=MUET;const p=lecteur.play();p&&p.catch(()=>{ouvert=false})}},true); // les téléphones n'autorisent le son qu'après un premier toucher
const voixKo=()=>window.speechSynthesis?speechSynthesis.getVoices().find(v=>/^ko/i.test(v.lang)):null;
if(window.speechSynthesis)speechSynthesis.getVoices();
/* rend "ok", "touche" (il faut toucher le bouton) ou "ko" (son introuvable) ; la voix coréenne de l'appareil sert de secours */
async function joue(t,v,vit=1){
  const moi=++tour;lecteur.pause();if(window.speechSynthesis)speechSynthesis.cancel();
  try{
    lecteur.src="sons/"+fichier(t,v)+".mp3";lecteur.defaultPlaybackRate=lecteur.playbackRate=(st.lent?.75:1)*vit;await lecteur.play();return "ok";
  }catch(e){
    if(moi!==tour||e.name==="AbortError")return "ok";
    if(e.name==="NotAllowedError")return "touche";
    const k=voixKo();if(!k)return "ko";
    const u=new SpeechSynthesisUtterance(t);u.voice=k;u.lang=k.lang;u.rate=(st.lent?.6:.85)*vit;speechSynthesis.speak(u);return "ok";
  }
}

/* ---------- outils d'écran ---------- */
const app=document.getElementById("app"),haut=document.getElementById("haut"),$=s=>app.querySelector(s);
const ic=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const HP=ic('<path d="M4 9.500h3.500L12 5.500v13l-4.500-4H4z" fill="currentColor"/><path d="M15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>');
const melange=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},hasard=a=>a[Math.random()*a.length|0];
const ech=t=>t.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const sur=(s,f)=>app.querySelectorAll(s).forEach((e,i)=>e.addEventListener("click",()=>f(e,i)));
const annonce=t=>{document.getElementById("dire").textContent=t};
const bson=(t,c="p",v="")=>`<button type="button" class="son ${c}" data-son="${ech(t)}" ${v?`data-v="${v}"`:""} aria-label="Écouter">${HP}</button>`;
const lat=(t,c="")=>st.lat?`<p class="lat ${c}" lang="ko-Latn">${latin(t)}</p>`:"";
/* les lettres coréennes au milieu d'un texte français prennent la police coréenne */
const riche=t=>t.replace(/(<[^>]*>)|([ㄱ-ㆎ가-힣]+(?:[ ][ㄱ-ㆎ가-힣]+)*)/g,(m,a,b)=>a||`<span lang="ko">${b}</span>`);
let touches=null,S=null,retour=null,tVue=0;
app.addEventListener("click",e=>{if(S&&e.isTrusted&&performance.now()-tVue<260){e.stopImmediatePropagation();e.preventDefault()}},true); // un double toucher ne répond pas à la question suivante
app.addEventListener("click",e=>{const b=e.target.closest("[data-son]");if(b)ecoute(b.dataset.son,b.dataset.v)});
async function ecoute(t,v,vit){
  const vue=tVue,r=await joue(t,v,vit),b=$("#als");if(vue!==tVue||!b)return;b.hidden=r==="ok";
  b.textContent=r==="touche"?"Touche le haut-parleur pour entendre.":"Le son ne se charge pas. Vérifie ta connexion, puis touche le haut-parleur.";
}
const ALS='<p class="alerte" id="als" hidden></p>';
const enleve=s=>document.querySelectorAll(s).forEach(e=>e.remove());
function montre(html,{jeu=false,quiz=false}={}){
  document.body.className=(jeu?"jeu ":"")+(quiz?"quiz":"");document.getElementById("scene").innerHTML="";enleve(".perso,.bulle");
  app.innerHTML=html.replace(/>[^<]+/g,x=>x.replace(/« /g,"«\u00a0").replace(/ (?=[»?!:;])/g,"\u00a0"));touches=null;tVue=performance.now();scrollTo(0,0);
}
const pousse=()=>{try{if(!(history.state&&history.state.n))history.pushState({n:1},"")}catch(e){}};
function tete(r){
  retour=r||null;
  haut.innerHTML=r?`<button class="alt rt" id="bk" type="button">${ic('<path d="M15 4l-8 8 8 8"/>')}Retour</button><h1>${LOGO}</h1>`
   :`<h1>${LOGO}</h1>${st.niv===null?"":`<a class="cg" href="https://owlycigogne.github.io/" aria-label="Mes autres applications"><img src="cigogne.svg" alt="" width="44" height="44"></a><button class="alt ic" id="rgl" type="button" aria-label="Réglages">${ic('<path d="M3 7h9M18 7h3M3 17h3M12 17h9"/><circle cx="15" cy="7" r="2.800"/><circle cx="9" cy="17" r="2.800"/>')}</button>`}`;
  const b=document.getElementById("bk"),g=document.getElementById("rgl");if(b)b.onclick=()=>r();if(g)g.onclick=()=>reglages();
  if(r)pousse();
}
const dq=document.getElementById("dq");
function demande(t,p,oui,non,f){
  document.getElementById("dqt").textContent=t;document.getElementById("dqp").textContent=p;
  const a=document.getElementById("dqn"),b=document.getElementById("dqo");a.textContent=non;b.textContent=oui;a.onclick=()=>dq.close();b.onclick=()=>{dq.close();f()};dq.showModal();
}
/* le bouton retour du téléphone suit le bouton Retour de la page */
addEventListener("popstate",()=>{
  if(dq.open){dq.close();return pousse()}
  if(S){pousse();return stop()}
  if(retour)retour();
});
addEventListener("keydown",e=>{if(touches&&!dq.open&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.target.tagName!=="INPUT"&&!e.repeat)touches(e)});
const PASGARDE=()=>garde?"":`<p class="alerte">Ce navigateur refuse de garder ta progression. Elle sera perdue en fermant la page, souvent à cause de la navigation privée.</p>`;

/* ---------- les morceaux communs ---------- */
const taille=t=>t.length>6?"xl":t.length>2?"l":"";
const ditDiff=t=>{const p=prononce(t).replace(/[!?]/g,"");return p!==t.replace(/[!?]/g,"")?p:""};
const ficheMot=o=>`<p class="hz ${taille(o.ko)}" lang="ko">${o.ko}</p>${lat(o.ko)}${ditDiff(o.ko)?`<p class="dit">se dit [${ditDiff(o.ko)}]</p>`:""}<p class="fr">${o.fr}</p>${o.note?`<p class="note gris">${riche(o.note)}</p>`:""}${bson(o.ko)}`;
const fichePhr=p=>`<p class="hz xl" lang="ko">${p.ko}</p>${lat(p.ko)}<p class="fr">${p.fr}</p>${motAmot(p)}${bson(p.ko)}`;
const ficheLet=o=>`${lettreSVG(o.ja,'width="104"')}<p class="fr">${o.la}</p><p class="note">${o.d}</p>${bson(o.ko)}`;
const ligneMot=o=>{const d=ditDiff(o.ko);return `<div class="mot"><div><span lang="ko">${o.ko}</span> ${st.lat?`<span class="lat" lang="ko-Latn">${latin(o.ko)}</span>`:""}<p class="f">${o.fr}</p></div>${bson(o.ko)}${o.note||d?`<p class="n">${[d?`Se dit <span lang="ko">[${d}]</span>.`:"",riche(o.note)].filter(Boolean).join(" ")}</p>`:""}</div>`};
const ligneDif=o=>`<div class="li s" style="min-height:62px"><span><strong><span lang="ko" style="font-weight:700;font-size:22px">${o.k==="l"?o.ja:o.ko}</span>${st.lat?` <span class="lat" style="font-size:16px">${latin(o.ko)}</span>`:""}</strong><small>${o.k==="l"?o.d:o.fr}</small></span>${bson(o.ko)}</div>`;
function corpsPoint(p){
  let h="",l=[];const pose=()=>{if(l.length){h+=`<div class="ls">${l.join("")}</div>`;l=[]}};
  for(const b of p.b){
    if(b.k==="L"){l.push(`<div class="lt">${lettreSVG(b.o.ja)}<div><b>${b.o.la}</b><p>${b.o.d}</p></div>${bson(b.o.ko)}</div>`);continue}
    pose();
    if(b.k===">")h+=`<p>${riche(b.t)}</p>`;
    if(b.k==="+")h+=`<div class="for">${b.t.split(/ {3,}/).map(x=>`<span>${riche(x)}</span>`).join("")}</div>`;
    if(b.k==="?")h+=`<p class="ast">${riche(b.t)}</p>`;
    if(b.k==="*")h+=`<div class="ex"><div><span lang="ko">${b.p.ko}</span>${lat(b.p.ko)}<p class="f">${b.p.fr}</p></div>${bson(b.p.ko)}<button class="txt mmb" type="button" data-p="${ech(b.p.ko)}">Mot à mot</button></div>`;
  }
  pose();return `<div class="exp">${h}</div>`;
}
const armeEx=()=>sur(".mmb",b=>{b.outerHTML=motAmot(EXS[b.dataset.p])});

/* ---------- l'accueil ---------- */
function decor(){
  const s=document.getElementById("scene");
  s.innerHTML=paysage(innerWidth,s.clientHeight);pagode();
  const h=document.querySelector(".sol");h.innerHTML=sol(h.clientWidth||innerWidth);
  app.insertAdjacentHTML("beforebegin",["tigre","kimbap"].map((n,i)=>`<button type="button" class="perso ${i?"d":"g"}" data-n="${n}" aria-label="${AMIS.L[n].fr}">${AMIS.svg(n)}</button>`).join(""));
  document.querySelectorAll(".perso").forEach(b=>b.onclick=()=>{
    const q=AMIS.L[b.dataset.n];b.classList.remove("hop");void b.offsetWidth;b.classList.add("hop");enleve(".bulle");
    b.insertAdjacentHTML("afterend",`<div class="bulle"><b lang="ko">${q.ko}</b>${latin(q.ko)} · ${q.fr}</div>`);const d=b.nextElementSibling;joue(q.ko);setTimeout(()=>d.remove(),2800)});
}
addEventListener("resize",()=>{if(document.body.classList.contains("acc")){enleve(".perso,.bulle");decor()}});
function accueil(){
  S=null;tour++;lecteur.pause();if(st.niv===null)return bienvenue();
  tete();const L=prochaine(),n=aRevoir().length,vu=Object.keys(st.c).length;
  montre(`${PASGARDE()}${jalon()}
  <button class="grand" id="ap" type="button">Apprendre<small>${L?`${L.pre==="h"?"Hangeul":"Leçon"} ${L.num} · ${L.n}`:"Toutes les leçons sont finies, bravo !"}</small></button>
  <button class="grand alt" id="rv" type="button">Réviser<small>${!vu?"Après ta première leçon":`${st.mn} min · ${n?`${n} à revoir`:"rien ne presse"}`}</small></button>
  <div class="deux"><button class="alt" id="jo" type="button">Jouer</button><button class="alt" id="re" type="button">Tout le reste</button></div>`);
  document.body.className="acc";decor();
  sur("#ap",()=>L?ouvre(L,accueil):lecons(accueil));sur("#rv",()=>reviser());sur("#jo",jouer);sur("#re",reste);
}
function bienvenue(){
  tete();
  montre(`<h2 class="c">Tu lis déjà le hangeul, l’alphabet coréen ?</h2>
  <button class="grand" data-n="0" type="button">Pas du tout<small>On part de zéro, ensemble</small></button>
  <button class="grand alt" data-n="1" type="button">Quelques lettres<small>Un petit test trouve ta leçon</small></button>
  <button class="grand alt" data-n="2" type="button">Oui, je le lis<small>On commence par les phrases</small></button>`);
  document.body.className="acc deb";decor();sur(".grand",b=>niveau(+b.dataset.n));
}
function niveau(n){
  st.niv=n;sauve();
  if(n===1)return testDepart();
  if(n===2){LE.filter(L=>L.pre==="h").forEach(sait);sauve()}
  accueil();
}
/* une leçon déjà connue : ses lettres et ses mots entrent dans la révision, pour vérifier plus tard */
function sait(L){if(!(L.id in st.le))st.le[L.id]=100;delete st.po[L.id];[...L.let,...L.mots].forEach(o=>{if(!st.c[o.id])st.c[o.id]={p:1,d:jour(PAUSE[2])}})}
