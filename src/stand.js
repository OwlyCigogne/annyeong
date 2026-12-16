/* ---------- le pojangmacha : écouter la commande, la poser sur le comptoir, servir ----------
   Une commande = {it : ce qu'il faut servir, t : les morceaux de phrase, fr : la traduction}.
   Chaque morceau est enregistré en entier ; on ne les assemble qu'aux endroits où on fait une pause en parlant.
   À servir : {k, n, t} ; ou {any : [plusieurs choix possibles], n, t} quand il faut deviner. */
const NK=["","한","두","세","네","다섯"],NS=["","일","이","삼","사","오"],NF=["","un","deux","trois","quatre","cinq"];
const CLIENTS=["tigre","pie","onggi","lapin","dokkaebi","ours"],VOIXC={tigre:"M1",dokkaebi:"M1",ours:"M1"};
const entre=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),tire=(l,n=2)=>melange(l).slice(0,n);
const TOUT=[..."grtmohebcn"],BOIRE=[..."ebcn"],TYPES={r:["매운","안 매운"],t:["매운","안 매운"],c:["따뜻한","아이스"],n:["따뜻한","아이스"]};
const rayon=x=>[...Object.entries(TYPES).flatMap(([k,t])=>t.map(y=>k+y)),...x],R2=rayon([..."gmoh"]),R5=rayon([..."ebhm"]);
const prise=x=>({k:x[0],t:x.slice(1)}),art=(k,n,t)=>({k,n,t}),libre=(k,n)=>art(k,n,TYPES[k]&&hasard(TYPES[k]));
const koArt=x=>(x.t?x.t+" ":"")+PLATS[x.k].ko+" "+(x.k==="t"?NS:NK)[x.n]+" "+PLATS[x.k].ct;
const ADJ={매운:"pimenté","안 매운":"non pimenté",따뜻한:"chaud",아이스:"glacé"};
const frArt=x=>{const p=PLATS[x.k],s=x.n>1;return (s?NF[x.n]+" "+p.pl:p.un)+(x.t?" "+ADJ[x.t]+(s&&!p.inv?"s":""):"")};
const nomPlat=(k,t)=>PLATS[k].fr.split(",")[0]+(t?" "+ADJ[t]:"");
const sansDe=k=>PLATS[k].b||({g:"de kimbap",r:"de ramyeon",t:"de tteokbokki",m:"de raviolis",o:"de brochettes de poisson",h:"de hotteok"})[k];
const maj=t=>t[0].toUpperCase()+t.slice(1);
const veut=x=>koArt(x)+" 주세요.",avec=x=>koArt(x)+"하고,",enListe=l=>l.map((x,i)=>i<l.length-1?avec(x):veut(x)),listeFr=l=>l.map(frArt).join(", ").replace(/, ([^,]*)$/," et $1");
const simple=l=>({it:l,t:enListe(l),fr:`${maj(listeFr(l))}, s’il vous plaît.`});
const puis=(a,b)=>({it:[a,b],t:[veut(a),"그리고",veut(b)],fr:`${maj(frArt(a))}, s’il vous plaît. Et puis ${frArt(b)}.`});
const nature=(a,b)=>{const k=hasard(Object.keys(TYPES));return entre(0,2)?TYPES[k].map(t=>art(k,entre(a,b),t)):tire(Object.keys(TYPES)).map(x=>libre(x,entre(a,b)))};
/* on change d'avis : sur la quantité, sur un plat, ou on en reprend un */
const hesite=(e,f)=>{const [a,b,c]=tire(e,3).map(k=>f?libre(k,entre(1,4)):art(k,entre(1,5)));
  return hasard([
   ()=>{const a2={...a,n:hasard([1,2,3,4].filter(x=>x!==a.n))},et=entre(0,1);return {it:et?[a2,b]:[a2],t:[veut(a),"아, 아니요.",veut(a2),...(et?["그리고",veut(b)]:[])],fr:`${maj(frArt(a))}, s’il vous plaît. Ah non, ${frArt(a2)}.${et?` Et puis ${frArt(b)}.`:""}`}},
   ()=>({it:[a,c],t:[avec(a),veut(b),"아, 죄송해요.",PLATS[b.k].ko+" 말고,",veut(c)],fr:`${maj(frArt(a))} et ${frArt(b)}, s’il vous plaît. Ah, pardon, pas ${sansDe(b.k)} : ${frArt(c)}.`}),
   ()=>{if(a.t)return simple([a,b,c]);const d=art(a.k,Math.min(a.n,4)),l=entre(0,1)?[d,b]:[d],x=art(a.k,1);return {it:[art(a.k,d.n+1),...l.slice(1)],t:[...enListe(l),"아,",koArt(x)+" 더 주세요."],fr:`${maj(listeFr(l))}, s’il vous plaît. Ah, encore ${frArt(x)}.`}}])()};
/* plusieurs personnes : il faut compter */
const PROCHES=[["엄마는,","maman"],["아빠는,","papa"],["친구는,","mon ami"]],eul=k=>coupe([...PLATS[k].ko].pop())[2]?"을":"를";
const entreAmis=e=>{const [a,b]=tire(e,2),q=hasard(PROCHES),[c,d]=tire(BOIRE.filter(k=>e.includes(k)),2);
  return hasard([
   ()=>{const p=entre(2,4),x=art(a,entre(1,2));return {it:[art(a,x.n*p)],t:[`우리는 ${NK[p]} 명이에요.`,koArt(x)+"씩 주세요."],fr:`Nous sommes ${NF[p]}. ${maj(frArt(x))} chacun, s’il vous plaît. (${x.n*p} en tout)`}},
   ()=>{const x=art(a,entre(1,4)),y=art(b,entre(1,3));return {it:[x,y],t:["저는,",veut(x),q[0],veut(y)],fr:`Pour moi, ${frArt(x)}. Pour ${q[1]}, ${frArt(y)}.`}},
   ()=>{const x=art(a,entre(1,3));return {it:[art(a,x.n*2)],t:["저는,",veut(x),"친구도 같은 걸로 주세요."],fr:`Pour moi, ${frArt(x)}. La même chose pour mon ami. (${x.n*2} en tout)`}},
   ()=>{const x=art(c,entre(1,3)),y=art(d,entre(1,2));return {it:[x,y],t:[veut(x),q[0],PLATS[c].ko+eul(c)+" 안 마셔요.",veut(y)],fr:`${maj(frArt(x))}, s’il vous plaît. ${maj(q[1])} ne boit pas ${sansDe(c)} : ${frArt(y)}.`}}])()};
/* le client ne dit pas tout : il faut deviner */
const devine=()=>{const n=entre(1,4),s=n>1?"s":"",une=n>1?NF[n]:"une",ch=entre(0,1),T=ch?"따뜻한":"아이스",tas=`${ch?"따뜻한":"시원한"} 거 ${NK[n]} 잔 주세요.`,bt=`시원한 거 ${NK[n]} 병 주세요.`,k=hasard("cn"),pas=k==="c"?"n":"c",rt=hasard("rt"),m=entre(0,1);
  const tasF=`${maj(une)} tasse${s} de quelque chose de ${ch?"chaud":"frais"}.`,btF=`${maj(une)} bouteille${s} de quelque chose de frais.`;
  return hasard([
   ()=>({it:[{any:["c","n"],n,t:T}],t:[ch?"너무 추워요.":"너무 더워요.",tas],fr:`J’ai trop ${ch?"froid":"chaud"}. ${tasF} (au choix)`}),
   ()=>({it:[art(k,n,T)],t:[`${PLATS[pas].ko}는 싫어요.`,tas],fr:`Je n’aime pas le ${pas==="c"?"café":"thé vert"}. ${tasF}`}),
   ()=>({it:[art("e",n)],t:["저는 술을 못 마셔요.",bt],fr:`Je ne bois pas d’alcool. ${btF}`}),
   ()=>({it:[{any:["e","b"],n}],t:["너무 더워요.",bt],fr:`J’ai trop chaud. ${btF} (au choix)`}),
   ()=>{const x=art(rt,n);return {it:[art(rt,n,m?"매운":"안 매운")],t:[m?"저는 매운 걸 좋아해요.":"저는 매운 걸 못 먹어요.",veut(x)],fr:`${m?"J’aime ce qui est pimenté":"Je ne peux pas manger pimenté"}. ${maj(frArt(x))}, s’il vous plaît.`}},
   ()=>({it:[art("h",n)],t:[`달콤한 거 ${NK[n]} 개 주세요.`],fr:`${maj(une)} chose${s} sucrée${s}, s’il vous plaît. (un hotteok, c’est sucré)`})])()};
/* « vous avez du ramyeon ? » : on regarde l'étagère, puis le client commande */
const demandeStock=(e,vide)=>{const la=e.filter(k=>!vide.includes(k)),oui=entre(0,1),k=hasard(oui?la:vide),[a,b]=tire(la.filter(x=>x!==k)),o=simple(oui?[art(k,entre(1,4)),art(a,entre(1,3))]:[art(a,entre(1,4)),art(b,entre(1,3))]);
  return {...o,t:oui?o.t:["그럼,",...o.t],fr:oui?o.fr:"Alors "+o.fr[0].toLowerCase()+o.fr.slice(1),ask:{oui:!!oui,k,t:[PLATS[k].ko+" 있어요?"],fr:`Vous avez ${({e:"de l’eau",b:"de la bière",m:"des raviolis",o:"des brochettes de poisson",h:"des hotteoks"})[k]||"du "+sansDe(k).slice(3)} ?`}}};
/* les prix : 12500 → 만 이천오백 */
const enKo=n=>{const g=(v,u)=>v?(v>1?" 일이삼사오육칠팔구"[v]:"")+u:"";return [g(Math.floor(n/1e4),"만"),g(Math.floor(n/1e3)%10,"천")+g(Math.floor(n/100)%10,"백")].filter(Boolean).join(" ")};
const BILLETS=[5000,10000,20000,30000,40000,50000],MAXP=30000,total=l=>l.reduce((s,x)=>s+x.n*PLATS[x.k].px,0);
const won=n=>String(n).replace(/\B(?=(\d{3})+$)/g," ");
const NV=[
 {n:"Le coup de feu",s:"Deux clients, deux choses, des quantités",e:TOUT,nb:10,cl:2,p:36,m:["plats","한","두","세","네","다섯","하고","그리고","주세요"],g:e=>{const l=tire(e).map(k=>art(k,entre(1,5)));return hasard([()=>simple(l.slice(0,1)),()=>simple(l),()=>puis(...l)])()}},
 {n:"Piquant, chaud, glacé",s:"Trois commandes dans une phrase",e:R2,nb:10,cl:2,p:40,m:["매운","안 매운","따뜻한","아이스"],g:()=>{const l=nature(1,4);return hasard([()=>simple(l),()=>simple([...l,art(hasard("gmoh"),entre(1,5))]),()=>puis(...l)])()}},
 {n:"Les hésitants",s:"Ils changent d’avis en pleine phrase",e:TOUT,nb:10,cl:2,p:44,m:["아니요","죄송해요","말고","더"],g:e=>hesite(e)},
 {n:"Entre amis",s:"Qui veut quoi ? Il faut compter",e:TOUT,nb:10,cl:2,p:44,m:["우리는","명","씩","저는","엄마는","아빠는","친구는","친구도","같은 걸로","안 마셔요"],g:entreAmis},
 {n:"Devine !",s:"Le client ne dit pas tout",e:R5,nb:10,cl:2,p:44,m:["너무 추워요","너무 더워요","시원한 거","달콤한 거","싫어요","술","못 마셔요","못 먹어요","좋아해요"],g:devine},
 {n:"La monnaie",s:"Calculer le prix, puis rendre la monnaie",e:TOUT,nb:8,cl:2,p:64,prix:1,m:["모두 얼마예요?","백","천","만","원"],g:e=>{let l;do{l=tire(e,hasard([1,2,2])).map(k=>art(k,entre(1,3)))}while(total(l)>MAXP);return simple(l)}},
 {n:"Il n’y en a plus",s:"Répondre avant de servir",e:TOUT,nb:10,cl:2,p:48,stock:3,m:["있어요","없어요","그럼"],g:demandeStock},
 {n:"Le grand service",s:"Tout à la fois, sans fin",e:R5,nb:999,cl:3,p:54,m:[],g:()=>hasard([()=>{const l=nature(1,4);return simple([...l,art(hasard("ebhm"),entre(1,5))])},()=>hesite([..."rtcnebhm"],1),()=>entreAmis([..."ebhm"]),devine])()}];
const SENS={한:"un",두:"deux",세:"trois",네:"quatre",다섯:"cinq",하고:"et, collé au mot d’avant",그리고:"et puis",주세요:"donnez-moi, s’il vous plaît",매운:"pimenté","안 매운":"non pimenté",따뜻한:"chaud",아이스:"glacé",아니요:"non",죄송해요:"pardon",말고:"pas ça, mais…",더:"encore, en plus",우리는:"nous",명:"pour compter les gens",씩:"chacun",저는:"moi",엄마는:"maman",아빠는:"papa",친구는:"mon ami",친구도:"mon ami aussi","같은 걸로":"la même chose","안 마셔요":"ne boit pas","너무 추워요":"j’ai trop froid","너무 더워요":"j’ai trop chaud","시원한 거":"quelque chose de frais","달콤한 거":"quelque chose de sucré",싫어요:"je n’aime pas",술:"alcool","못 마셔요":"ne pas pouvoir boire","못 먹어요":"ne pas pouvoir manger",좋아해요:"j’aime","모두 얼마예요?":"combien en tout ?",백:"cent",천:"mille",만:"dix mille",원:"won, la monnaie",있어요:"il y en a",없어요:"il n’y en a pas",그럼:"alors"};

/* ---------- le son : les morceaux mis bout à bout ---------- */
const morceaux=new Map(),collees=new Map();
const charge=f=>{if(!morceaux.has(f))morceaux.set(f,fetch("sons/"+f+".mp3").then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}).catch(e=>{morceaux.delete(f);throw e}));return morceaux.get(f)};
function enWav(o,F){const v=new DataView(new ArrayBuffer(44+o.length*2)),w=(p,t)=>[...t].forEach((c,i)=>v.setUint8(p+i,c.charCodeAt(0)));w(0,"RIFF");v.setUint32(4,36+o.length*2,true);w(8,"WAVEfmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,F,true);v.setUint32(28,F*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,"data");v.setUint32(40,o.length*2,true);o.forEach((x,i)=>v.setInt16(44+i*2,Math.max(-1,Math.min(1,x))*32767,true));return URL.createObjectURL(new Blob([v.buffer],{type:"audio/wav"}))}
function assembleSon(t,v){
  const k=v+t.join("|");
  if(!collees.has(k))collees.set(k,(async()=>{
    const F=44100,cx=new OfflineAudioContext(1,1,F),l=await Promise.all(t.map(async x=>{
      const a=(await cx.decodeAudioData((await charge(fichier(x,v))).slice(0))).getChannelData(0);let max=0;for(const y of a)max=Math.max(max,Math.abs(y));
      const s=max*.03;let i=0,j=a.length-1;while(i<j&&Math.abs(a[i])<s)i++;while(j>i&&Math.abs(a[j])<s)j--;return a.slice(Math.max(0,i-F*.02|0),Math.min(a.length,j+F*.05|0))}));
    let n=0;const pos=l.map((a,i)=>{if(i)n+=F*(/[.?]$/.test(t[i-1])?.24:.06)|0;const p=n;n+=a.length;return p}),o=new Float32Array(n+F*.08|0),fo=F*.02;
    l.forEach((a,i)=>a.forEach((x,q)=>{o[pos[i]+q]=x*Math.min(1,q/(F*.006),(a.length-q)/fo)}));return enWav(o,F)})().catch(e=>{collees.delete(k);throw e}));
  return collees.get(k);
}
/* rend "ok", ou autre chose si rien ne peut être joué : on montre alors la phrase */
async function parle(t,v="F1",vit=1){
  if(t.length===1)return joue(t[0],v,vit);
  const moi=++tour;lecteur.pause();if(window.speechSynthesis)speechSynthesis.cancel();
  try{const u=await assembleSon(t,v);if(moi!==tour)return "ok";lecteur.src=u;lecteur.defaultPlaybackRate=lecteur.playbackRate=(st.lent?.75:1)*vit;await lecteur.play();return "ok"}
  catch(e){if(moi!==tour||e.name==="AbortError")return "ok";const k=voixKo();if(!k)return "ko";const u=new SpeechSynthesisUtterance(t.join(" "));u.voice=k;u.lang=k.lang;u.rate=(st.lent?.6:.85)*vit;speechSynthesis.speak(u);return "ok"}
}

/* ---------- les pages ---------- */
let G=null;
const gagnes=()=>Object.keys(st.pj.et).length,etoiles=n=>"★".repeat(n)+(n<3?`<u>${"★".repeat(3-n)}</u>`:"");
/* à l'écran, pas de virgule après 저는 ou 하고 : elle ne sert qu'à la voix */
const ecrit=t=>t.map(x=>x.replace(/(는|하고|말고),$/,"$1")).join(" ");
const textePh=t=>`<p class="z${t.join("").length>22?" lo":""}" lang="ko">${ecrit(t)}</p>${st.lat?`<p class="p" lang="ko-Latn">${latin(ecrit(t))}</p>`:""}`,texteO=o=>`${textePh(o.t)}<p class="f">${o.fr}</p>`;
const carteO=(o,i)=>`<div class="ex pjc"><div>${texteO(o)}</div><button type="button" class="son p" data-o="${i}" aria-label="Écouter">${HP}</button></div>`;
function pojang(){
  G=null;S=null;tour++;lecteur.pause();tete(jouer);const s=NV.findIndex((_,i)=>!st.pj.et[i]),n=gagnes();
  montre(`<div class="sh fixe">${tente(n)}<div class="cls">${["lapin","tigre","dokkaebi"].map(c=>`<div class="cl">${AMIS.svg(c)}</div>`).join("")}</div><div class="ct"></div></div>
  <p>Les clients commandent en coréen. <b>Écoute, pose la commande sur le comptoir et sers.</b>${n?"":" Chaque niveau réussi ajoute un objet à ton stand."}</p>
  <div class="grp">${NV.map((v,i)=>`<button type="button" class="li nvx ${st.pj.et[i]?"ok":i===s?"ici":""}"><b>${i+1}</b><span><strong>${v.n}</strong><small>${i===7&&st.pj.rec?`Ton record : ${st.pj.rec} client${st.pj.rec>1?"s":""}`:v.s}</small></span><em class="st" aria-label="${st.pj.et[i]||0} étoile${st.pj.et[i]>1?"s":""} sur 3">${etoiles(st.pj.et[i]||0)}</em></button>`).join("")}</div>
  <label class="sw"><input type="checkbox" id="ca" ${st.pj.calme?"checked":""}><span>Clients patients : pas de chronomètre</span></label>`);
  sur(".nvx",(b,i)=>introStand(i));$("#ca").onchange=e=>{st.pj.calme=e.target.checked;sauve()};
}
function introStand(i){
  G=null;S=null;tour++;lecteur.pause();tete(pojang);const v=NV[i],ex=i===7?null:v.g(v.e,["e","b","m"]);
  const ligne=m=>PLATS[m]?`<div class="lm">${platSVG(m)}<div><b lang="ko">${PLATS[m].ko}</b>${lat(PLATS[m].ko)}<p>${PLATS[m].fr}</p><p class="gris">se compte en <span lang="ko">${PLATS[m].ct}</span>${st.lat?` (${latin(PLATS[m].ct)})`:""}</p></div>${bson(PLATS[m].ko)}</div>`:`<div class="lm sp"><div><b lang="ko">${m}</b>${lat(m)}<p>${SENS[m]}</p></div>${bson(m)}</div>`;
  montre(`<h2>${i+1}. ${v.n}</h2>${v.m.length?`<div class="ls">${v.m.flatMap(m=>m==="plats"?TOUT:m).map(ligne).join("")}</div>`:"<p>Il n’y a plus de mots nouveaux. Jusqu’à trois clients attendent en même temps, et ils sont de plus en plus pressés. Au troisième client déçu, le stand ferme.</p>"}
  ${i===0?`<p class="ast">${riche("Le tteokbokki se compte avec l’autre série de nombres : 일, 이, 삼, 사, 오 (il, i, sam, sa, o).")}</p><p>La phrase n’est pas écrite : tout se joue à l’oreille. Plus tu réussis à la suite, plus les clients parlent vite, et plus tu gagnes de pièces.</p>`:""}
  ${i===3?`<p class="ast">${riche("씩 change tout : « deux chacun » pour trois personnes, ça fait six.")}</p>`:""}${i===4?`<p class="ast">${riche("Le mot pour compter est un indice : 잔 pour une tasse, 병 pour une bouteille.")}</p>`:""}
  ${v.prix?`<p>Une fois servi, le client demande le prix. Tu le calcules avec les étiquettes, puis tu écoutes combien il te donne et tu rends la monnaie.</p><p class="ast">${riche("En coréen, on compte par dix mille : 만 이천, c’est 12 000.")}</p>`:""}${v.stock?"<p>Le client demande d’abord si tu as un plat. Regarde l’étagère : ce qui est barré est épuisé.</p>":""}
  ${ex?`<p>Un client dira par exemple :</p>${carteO(ex,0)}`:""}<div class="pied"><button id="go" type="button">Ouvrir le stand</button></div>`,{jeu:true});
  sur("[data-o]",()=>parle(ex.t));sur("#go",()=>ouvrirStand(i));
}

/* ---------- le jeu ---------- */
function ouvrirStand(i){
  const v=NV[i];tete(pojang);
  G={i,v,reste:v.nb,cl:[],sel:null,pl:{},or:0,notes:[],rates:[],att:0,ry:1,se:0,pts:0,vide:v.stock?tire(v.e,v.stock):[],arret:false,total:0,tristes:0,der:""};S=G.s={back:pojang,jeu:1};
  haut.innerHTML=`<button class="alt ic" id="bk" type="button" aria-label="Fermer le stand">${ic('<path d="M6 6l12 12M18 6L6 18"/>')}</button><div class="su" id="su"></div><div class="or">${PIECE}<span id="or">0</span></div>`;document.getElementById("bk").onclick=stop;
  montre(`<div class="bu" id="bu"></div><div class="sh">${tente(gagnes())}<div class="cls" id="cls"></div><div class="ct" id="ct"></div></div><div id="rq" class="deux" hidden></div><div id="zo"></div>`,{jeu:true});document.body.classList.add("pj");
  etagere();venir();suivi();
}
const vif=g=>G===g&&S===g.s;
const suivi=()=>{document.getElementById("or").textContent=G.or;document.getElementById("su").innerHTML=G.i===7?[0,1,2].map(k=>`<i class="${k<G.tristes?"r":""}"></i>`).join("")+`<b class="fun">${G.notes.filter(x=>x!=="r").length}</b>`:Array.from({length:G.v.nb},(_,k)=>`<i class="${G.notes[k]||""}"></i>`).join("")};
function etagere(){
  const e=G.v.e;$("#zo").innerHTML=`<div class="et ${e.length>10?"l":""}">${e.map(x=>{const {k,t}=prise(x),ep=G.vide.includes(k);return `<button type="button" data-k="${x}" aria-label="${nomPlat(k,t)}${ep?", épuisé":""}" class="${ep?"ep":""}">${platSVG(k,t)}${G.v.prix?`<small>${won(PLATS[k].px)}</small>`:""}</button>`}).join("")}</div><div class="pied"><button id="se" type="button">Servir</button></div>`;
  sur("#zo [data-k]",b=>{if(G.arret)return;const x=b.dataset.k;if(G.vide.includes(x[0]))return;if((G.pl[x]||0)<12)G.pl[x]=(G.pl[x]||0)+1;plateau()});sur("#se",servir);plateau();
}
function plateau(){
  const l=Object.keys(G.pl);$("#ct").innerHTML=l.length?l.map(x=>{const {k,t}=prise(x);return `<button type="button" data-x="${x}" aria-label="Enlever : ${nomPlat(k,t)}, ${G.pl[x]} sur le comptoir">${platSVG(k,t)}${G.pl[x]>1?`<b>${G.pl[x]}</b>`:""}</button>`}).join(""):"<p>Pose la commande ici</p>";
  sur("[data-x]",b=>{if(G.arret)return;if(!--G.pl[b.dataset.x])delete G.pl[b.dataset.x];plateau()});
}
function venir(){ // un nouveau client
  if(!G.reste||G.cl.length>=G.v.cl)return;
  let o,n=0;do{o=G.v.g(G.v.e,G.vide)}while(o.t.join()===G.der&&n++<9);G.der=o.t.join();G.reste--;G.total++;
  const p=G.i===7?Math.max(26,G.v.p*.98**G.total):G.v.p,c={o,g:hasard(CLIENTS.filter(k=>k!==G.dg&&!G.cl.some(x=>x.g===k))),p,p0:p,err:0,aide:0,ask:o.ask,cout:0,hu:""};G.dg=c.g;c.v=VOIXC[c.g]||"F1";
  G.cl.push(c);G.att=G.i===7?6:4;clients();if(!G.sel)choisir(c);
}
function clients(){
  $("#cls").innerHTML="";G.cl.forEach(c=>{const b=document.createElement("button");b.type="button";b.className="cl"+(c===G.sel?" sel":"")+(c.part?" part":"");b.setAttribute("aria-label",c===G.sel?"Client qui commande":"Client qui attend");b.innerHTML=(st.pj.calme?"":'<div class="pa"><i></i></div>')+AMIS.svg(c.g,c.hu);if(c.la&&!c.part)b.style.animation="none";c.la=true;b.onclick=()=>{if(!G.arret)choisir(c)};c.el=b;$("#cls").append(b)});jauges();pointe();
}
const jauges=()=>{if(!st.pj.calme)G.cl.forEach(c=>{const r=Math.max(0,c.p/c.p0),p=c.el.firstChild;p.className="pa"+(r<.25?" ba":r<.55?" mi":"");p.firstChild.style.width=r*100+"%"})};
/* la pointe de la bulle suit le client qui parle */
const pointe=()=>{const b=$("#bu"),c=G&&G.sel;if(!b)return;b.classList.toggle("q",!!c);if(c&&c.el)b.style.setProperty("--x",c.el.offsetLeft+c.el.offsetWidth/2+"px")};
addEventListener("resize",()=>{if(G)pointe()});
function choisir(c){if(!c)return;G.sel=c;G.cl.forEach(x=>x.el.classList.toggle("sel",x===c));bulle();pointe();faitParler(c)}
const phraseDe=c=>c.ask||c.o;
async function faitParler(c,re){const g=G;if(re&&c.ouie)c.p-=3;c.ouie=true;const r=await parle(phraseDe(c).t,c.v,re?1:G.ry);if(r!=="ok"&&vif(g)&&c.aide<1){c.aide=1;if(G.sel===c&&!G.arret)bulle()}} // pas de son : on montre la phrase, sans pénalité
function bulle(){
  const c=G.sel,b=$("#bu");b.onclick=null;if(!c){b.className="bu";b.innerHTML='<div class="c">Un client arrive…</div>';return ouiNon()}
  const o=phraseDe(c);b.className="bu q"+(c.err?" ko":"")+(c.aide&&o.t.join("").length>22?" long":"");
  b.innerHTML=`<div class="co"><button type="button" id="re" class="son p" aria-label="Réécouter">${HP}</button>${c.aide<2?`<button type="button" class="alt ai" id="ai">${c.aide?"Français":"Lire"}</button>`:""}</div><div>${c.err?'<p class="f"><b>Pas ça ! Réécoute :</b></p>':c.faux?'<p class="f">Regarde bien l’étagère !</p>':""}${c.aide?textePh(o.t)+(c.aide>1?`<p class="f">${o.fr}</p>`:""):'<p class="d" aria-label="Phrase cachée">•••</p>'}</div>`;
  $("#re").onclick=()=>faitParler(c,true);ouiNon(c);if(c.aide<2)$("#ai").onclick=()=>{c.aide++;c.cout=c.aide;bulle()};
}
/* le client demande si on a un plat : 있어요 ou 없어요 */
function ouiNon(c){
  const z=$("#rq");z.hidden=!(c&&c.ask);if(z.hidden){z.innerHTML="";return}
  z.innerHTML=["있어요","없어요"].map((x,i)=>`<button type="button" class="alt" data-r="${1-i}"><span lang="ko">${x}</span><small>${st.lat?latin(x):SENS[x]}</small></button>`).join("");
  sur("#rq button",b=>{if(G.arret||G.sel!==c)return;const ok=(b.dataset.r==="1")===c.ask.oui;if(!ok){c.cout=Math.max(c.cout,1);G.se=0;G.rates.push({...c.ask,v:c.v});annonce("Non : regarde l’étagère.")}else annonce("Juste");c.faux=!ok;c.ask=null;c.aide=0;c.ouie=false;bulle();faitParler(c)});
}
/* l'étagère change un peu après chaque client, sans toucher à ce qui est déjà commandé */
function reserve(){
  if(!G.v.stock)return;const pris=new Set(G.cl.flatMap(c=>[...c.o.it.map(x=>x.k),...(c.ask?[c.ask.k]:[])])),a=G.vide.filter(k=>!pris.has(k)),b=G.v.e.filter(k=>!pris.has(k)&&!G.vide.includes(k));
  if(a.length&&b.length){G.vide=[...G.vide.filter(k=>k!==a[0]),hasard(b)];etagere()}
}
function bonne(it,pl){
  const p=Object.entries(pl).map(([x,n])=>({...prise(x),n})),va=(w,x)=>(w.any?w.any.includes(x.k):w.k===x.k)&&(!w.t||!x.t||w.t===x.t);
  return p.every(x=>it.some(w=>va(w,x)))&&it.every(w=>p.filter(x=>va(w,x)).reduce((s,x)=>s+x.n,0)===w.n);
}
function servir(){
  const c=G.sel;if(G.arret||!c)return;if(c.ask){$("#ct").innerHTML="<p><b>Réponds d’abord au client.</b></p>";return}
  if(!Object.keys(G.pl).length){$("#ct").innerHTML="<p><b>Touche d’abord les plats pour les poser ici.</b></p>";return}
  if(bonne(c.o.it,G.pl)){if(G.v.prix)addition(c);else merci(c);return}
  c.err++;c.hu="ko";G.pl={};G.se=0;G.ry=Math.max(.95,G.ry-.1);plateau();clients();
  if(c.err>1)return decu(c,"Ce n’était pas ça…");
  bulle();pointe();faitParler(c,true);annonce("Ce n’est pas la bonne commande.");
}
function addition(c){
  G.arret=true;c.hu="ok";clients();const g=G,l=Object.entries(G.pl).map(([x,n])=>art(x[0],n)),T=total(l),don=hasard(BILLETS.filter(b=>b>T).slice(0,2)),rendu=don-T,d1="모두 얼마예요?",d2=`여기 ${enKo(don)} 원이요.`,dt=enKo(T)+" 원이에요.";
  const props=(bon,x)=>{const f=new Set([bon]);melange(x).forEach(y=>{if(f.size<4&&y>0&&y<100000)f.add(y)});return melange([...f])};
  const ecran=(dit,html,titre,o,txt,bon,fini)=>{
    const b=$("#bu");b.className="bu q ok";b.innerHTML=`<button type="button" id="re" class="son p" aria-label="Réécouter">${HP}</button><div>${html}</div>`;$("#re").onclick=()=>parle([dit],c.v);parle([dit],c.v,g.ry);
    $("#zo").innerHTML=`<p class="ask">${titre}</p><div class="opts g2">${o.map(n=>`<button type="button" data-n="${n}">${txt(n)}</button>`).join("")}</div>`;
    let f=false;sur("#zo [data-n]",b=>{if(f||!vif(g))return;f=true;const ok=+b.dataset.n===bon;app.querySelectorAll("#zo [data-n]").forEach(x=>{if(+x.dataset.n===bon)x.classList.add("juste");else if(x===b)x.classList.add("faux")});annonce(ok?"Juste":"La bonne réponse était "+won(bon));if(!ok)c.cout=Math.max(1,c.cout);fini(ok)})};
  const plusTard=(f,ms)=>setTimeout(()=>{if(vif(g))f()},ms),pk=n=>`<span lang="ko">${enKo(n)} 원</span>${st.lat?`<small>${latin(enKo(n))} won</small>`:""}`,m=Math.floor(T/1e4),q=Math.floor(T/1e3)%10;
  const voisins=[T+1000,T-1000,T+500,T+10000,T-10000,T+5000,T-5000,m&&q?q*1e4+m*1e3+T%1e3:0];
  ecran(d1,`<p class="z" lang="ko">${d1}</p><p class="f">${l.map(x=>`${x.n} × ${won(PLATS[x.k].px)}`).join(" + ")}</p>`,"Combien ça fait ?",props(T,voisins),pk,T,ok=>{
    parle([dt]);if(!ok)g.rates.push({t:[dt],fr:`Ça fait ${won(T)} wons.`});
    plusTard(()=>ecran(d2,`<p class="f"><b>Ça fait ${won(T)} ₩.</b> Écoute combien le client te donne.</p>`,"Combien lui rends-tu ?",props(rendu,[rendu+1000,rendu-1000,rendu+10000,rendu-10000,rendu+5000,rendu+500]),n=>won(n)+" ₩",rendu,ok2=>{
      $("#bu").lastElementChild.innerHTML=`${textePh([d2])}<p class="f">${won(don)} − ${won(T)} = <b>${won(rendu)} ₩</b></p>`;if(!ok2)g.rates.push({t:[d2],v:c.v,fr:`Voilà ${won(don)} wons.`});
      plusTard(()=>{g.arret=false;etagere();merci(c,ok&&ok2)},ok2?1500:3400)}),ok?1900:3000)});
}
function merci(c,prixOk){
  const p=c.err||c.cout>1?1:c.cout===1?2:3;G.se=p===3?G.se+1:0;const bo=G.se>5?2:G.se>2?1:0;G.pts+=p;G.or+=p+bo;if(p===3)G.ry=Math.min(1.4,G.ry+.05);G.notes.push(p===3?"b":"m");c.hu="ok";G.arret=true;G.pl={};plateau();clients();suivi();
  if(p<3&&prixOk!==false)G.rates.push({...c.o,v:c.v});
  const b=$("#bu"),g=G;b.className="bu q ok";b.innerHTML=`<div><p class="f"><b><span lang="ko">감사합니다!</span> Merci ! +${p+bo}</b>${bo?` · Série de ${G.se}`:""}</p>${texteO(c.o)}</div>`;parle(["감사합니다"],c.v);annonce("Commande réussie");
  let f=false;const fin=()=>{if(f||!vif(g))return;f=true;partir(c)};b.onclick=fin;setTimeout(fin,2800);
}
function decu(c,m){
  c.ask=null;ouiNon();G.arret=true;c.hu="ko";G.notes.push("r");G.se=0;G.ry=Math.max(.95,G.ry-.1);G.tristes++;G.rates.push({...c.o,v:c.v});G.sel=c;G.pl={};plateau();clients();suivi();
  const b=$("#bu");b.className="bu q ko";b.innerHTML=`<button type="button" id="re" class="son p" aria-label="Réécouter">${HP}</button><div><p class="f"><b>${m}</b></p>${texteO(c.o)}</div>`;$("#re").onclick=()=>parle(c.o.t,c.v);parle(c.o.t,c.v);annonce(m);
  $("#zo").innerHTML='<div class="pied"><button id="co" type="button">Continuer</button></div>';sur("#co",()=>{etagere();partir(c)});
}
function partir(c){
  const g=G;$("#bu").onclick=null;c.part=true;clients();
  setTimeout(()=>{if(!vif(g))return;G.cl=G.cl.filter(x=>x!==c);G.sel=null;G.arret=false;reserve();clients();bulle();
    if(G.i===7&&G.tristes>2||!G.cl.length&&!G.reste)return fermer();
    if(G.cl.length)choisir(G.cl[0]);else venir()},450);
}
function fermer(){
  const {i,v,pts,notes,rates}=G,ok=notes.filter(x=>x!=="r").length;G=null;S=null;tour++;lecteur.pause();tete(pojang);
  const r=pts/(v.nb*3),e=i===7?ok>=25?3:ok>=12?2:ok>=5?1:0:r>=.9?3:r>=.65?2:r>=.35?1:0,av=gagnes(),neuf=i===7&&ok>st.pj.rec;
  if(neuf)st.pj.rec=ok;if(e>(st.pj.et[i]||0))st.pj.et[i]=e;sauve();const d=gagnes()>av?DECO[av]:"",vus=new Set(),l=rates.filter(o=>!vus.has(o.t.join())&&vus.add(o.t.join())).slice(0,6);
  montre(`<h2 class="c">${e===3?"Quel service !":e?"Stand fermé, bravo !":"La prochaine fois sera la bonne"}</h2><p class="gr" role="img" aria-label="${e} étoile${e>1?"s":""} sur 3">${etoiles(e)}</p><p class="c">${ok} client${ok>1?"s":""} content${ok>1?"s":""}${i<7?` sur ${v.nb}`:""}${neuf?". <b>Nouveau record !</b>":""}</p>${d?`<div class="sh fixe">${tente(gagnes())}</div><p class="c"><b>Ton stand gagne ${d} !</b></p>`:""}
  ${l.length?`<h3>À réécouter</h3><div class="ls">${l.map(carteO).join("")}</div>`:ok?'<p class="c">Tu as tout compris du premier coup.</p>':""}<div class="pied"><div class="deux"><button class="alt" id="rj" type="button">Rejouer</button><button id="sv" type="button">${i<7?"Niveau suivant":"Les niveaux"}</button></div></div>`,{jeu:true});
  sur("[data-o]",b=>{const o=l[b.dataset.o];parle(o.t,o.v)});sur("#rj",()=>ouvrirStand(i));sur("#sv",()=>i<7?introStand(i+1):pojang());
}
/* le temps passe, sauf pendant les explications et quand la page est cachée */
let pjt=performance.now();
function tic(){
  const t=performance.now(),d=Math.min(.5,(t-pjt)/1000);pjt=t;if(G&&S!==G.s)G=null;
  if(!G||G.arret||document.hidden||dq.open)return;
  if(G.cl.length<G.v.cl&&G.reste&&(G.att-=d)<=0)venir();
  if(st.pj.calme)return;
  for(const c of G.cl){c.p-=d*G.ry*(c===G.sel?1:.6);if(c.p<=0){decu(c,"Le client a trop attendu…");break}}
  if(G&&!G.arret)jauges();
}
setInterval(tic,100);
/* tous les morceaux à enregistrer */
function sonsStand(a){
  const deux=x=>{a(x,"F1");a(x,"M1")},X=[];
  TOUT.forEach(k=>{for(let n=1;n<6;n++)X.push(art(k,n));(TYPES[k]||[]).forEach(t=>{for(let n=1;n<5;n++)X.push(art(k,n,t))});[1,2].forEach(n=>deux(koArt(art(k,n))+"씩 주세요."));deux(koArt(art(k,1))+" 더 주세요.");deux(PLATS[k].ko+" 말고,");deux(PLATS[k].ko+" 있어요?");a(PLATS[k].ko)});
  X.forEach(x=>{deux(veut(x));deux(avec(x))});BOIRE.forEach(k=>deux(PLATS[k].ko+eul(k)+" 안 마셔요."));
  [1,2,3,4].forEach(n=>{["따뜻한 거 _ 잔","시원한 거 _ 잔","시원한 거 _ 병","달콤한 거 _ 개"].forEach(m=>deux(m.replace("_",NK[n])+" 주세요."));if(n>1)deux(`우리는 ${NK[n]} 명이에요.`)});
  ["그리고","아, 아니요.","아, 죄송해요.","아,","그럼,","저는,","친구도 같은 걸로 주세요.","너무 추워요.","너무 더워요.","커피는 싫어요.","녹차는 싫어요.","저는 술을 못 마셔요.","저는 매운 걸 못 먹어요.","저는 매운 걸 좋아해요.","모두 얼마예요?","감사합니다",...PROCHES.map(q=>q[0]),...BILLETS.map(b=>`여기 ${enKo(b)} 원이요.`)].forEach(deux);
  for(let p=500;p<=MAXP;p+=500)a(enKo(p)+" 원이에요.");Object.keys(SENS).forEach(m=>a(m));
}
