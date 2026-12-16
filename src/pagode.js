/* ---------- la pagode : un étage par mot, lettre ou phrase dont on s'est souvenu un autre jour (palier 2) ---------- */
const FH=46,TOIT=["#ff8a73","#ffd166","#5cc9a7","#7fb8f2","#c99be8"],TUILE=["#d9594a","#d99a2b","#2f8f78","#4a7fc4","#9163bd"];
const etage=k=>{const y=-FH*(k+1),S='stroke="#120c2b" stroke-width="4" stroke-linejoin="round"',c=TOIT[k%5],t=TUILE[k%5];
  const fen=x=>`<path d="M${x} 27h20v13h-20z" fill="#ffd98a" stroke="#120c2b" stroke-width="3"/><path d="M${x+7} 27v13M${x+13} 27v13M${x} 33.500h20" stroke="#8a4b2a" stroke-width="2"/>`;
  return `<g transform="translate(0 ${y})"><g class="f" data-k="${k}"><path d="M-54 18H54V46H-54z" fill="#fff1d9" ${S}/>${fen(-43)}${fen(23)}<path d="M-12 46V26H12V46z" fill="#3a2a5c" stroke="#120c2b" stroke-width="3"/><path d="M0 26V46" stroke="#120c2b" stroke-width="2"/>
  <path d="M-54 18h8v28h-8zM46 18h8v28h-8zM-19 18h7v28h-7zM12 18h7v28h-7z" fill="#d8503f" stroke="#120c2b" stroke-width="2.500"/><path d="M-60 14H60V23H-60z" fill="#2f9c82" stroke="#120c2b" stroke-width="3"/><path d="M-50 18.500H52" stroke="#ffd166" stroke-width="4" stroke-dasharray="4 10"/>
  <path d="M-98 2Q-72 11-52-7H52Q72 11 98 2 93 18 76 19 0 12-76 19-93 18-98 2z" fill="${c}" ${S}/><path d="M-30-5Q-34 6-42 14M-10-5V13M10-5V13M30-5Q34 6 42 14M-50-4Q-57 8-66 15M50-4Q57 8 66 15" fill="none" stroke="${t}" stroke-width="3.500" stroke-linecap="round"/>
  <path d="M-54-11H54V-5H-54z" fill="#fff5ea" stroke="#120c2b" stroke-width="3" stroke-linejoin="round"/></g></g>`};
const retenus=()=>Object.values(st.c).filter(c=>c.p>=2).length,enCours=()=>Object.values(st.c).some(c=>c.p<2);
/* 1 étage = 3 mètres */
const REPERES=[[4,"la pagode Dabotap (10 m)"],[6,"la statue de l’amiral Yi Sun-sin à Séoul (17 m)"],[27,"la pagode disparue de Hwangnyongsa (80 m)"],[79,"la tour N de Séoul (236 m)"],[111,"la tour Eiffel (330 m)"],[186,"la Lotte World Tower (555 m)"],[277,"la tour la plus haute du monde, à Dubaï (828 m)"]];
let pagVue=null;
const pluriel=(n,m)=>`${n} ${m}${n>1?"s":""}`;
function jalon(){
  const n=retenus();if(!n)return '<p class="c">Chaque mot que tu retiens ajoute un étage à ta pagode.</p>';
  const i=REPERES.findIndex(r=>r[0]>n),a=i>0?REPERES[i-1][0]:0,r=REPERES[i];
  return `<p class="tot"><b>${n}</b>étage${n>1?"s":""}</p>`+(r?`<div class="jal"><div class="barre"><i style="width:${Math.max(4,(n-a)/(r[0]-a)*100)}%"></i></div><p>Encore ${pluriel(r[0]-n,"étage")} pour dépasser ${r[1]}</p></div>`:'<p class="c">Ta pagode dépasse toutes les tours du monde !</p>');
}
function pagode(){
  const s=document.getElementById("scene"),n=retenus(),g=enCours()||!n?1:0,H=s.clientHeight,L=s.clientWidth,e=H>430?1.2:L<350?.8:.92,vue=H/e,bas=20/e,max=vue-(66+58)/e-bas;
  const neuf=pagVue!==null&&n>pagVue,drop=Math.max(0,FH*(n+g)+12-max);pagVue=n;let h="";
  for(let k=Math.max(0,n-16);k<n;k++)h+=etage(k);if(g)h+=`<g opacity=".45">${etage(n)}</g>`;
  s.insertAdjacentHTML("beforeend",`<svg class="pag" viewBox="${-L/e/2} ${-vue+bas} ${L/e} ${vue}" role="img" aria-label="Ta pagode : ${pluriel(n,"étage")}"><g class="mv" style="transform:translateY(${drop}px)"><path d="M-84 40V0H84V40z" fill="#8d86b8" stroke="#120c2b" stroke-width="4"/><path d="M-70 0V-12H70V0z" fill="#b9b2dc" stroke="#120c2b" stroke-width="4" stroke-linejoin="round"/><g transform="translate(0 -12)">${h}<g transform="translate(0 ${-FH*(n+g)-9})"><path d="M0 0V-42" stroke="#120c2b" stroke-width="10" stroke-linecap="round"/><path d="M0 0V-42" stroke="#ffd166" stroke-width="4" stroke-linecap="round"/><g fill="#ffd166" stroke="#120c2b" stroke-width="3.500"><rect x="-15" y="-11" width="30" height="7" rx="3.500"/><rect x="-12" y="-21" width="24" height="7" rx="3.500"/><rect x="-9" y="-31" width="18" height="7" rx="3.500"/><circle cy="-43" r="6.500" fill="#ff8a73"/></g></g></g></g></svg>`);
  if(neuf){const f=s.querySelector(`.f[data-k="${n-1}"]`);if(f)f.classList.add("neuf")}
}
