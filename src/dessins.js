/* Les personnages et le décor, dessinés à la main en SVG. Trait commun : contour épais couleur prune. */
const ENC="#1c1436";
/* Chacun a sa silhouette et trois humeurs : normale, "ok" (content), "ko" (déçu). */
const AMIS=(()=>{
const K5=`stroke="${ENC}" stroke-width="4.500" stroke-linejoin="round" stroke-linecap="round"`;
const P=(d,f="none",x="")=>`<path d="${d}" fill="${f}" ${K5} ${x}/>`,F=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const joue=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="6" ry="4" fill="#ff8e8e"/>`;
const yeux=(a,b,y,h,r=5.5)=>h==="ok"?P(`M${a-7} ${y+2}q7-10 14 0M${b-7} ${y+2}q7-10 14 0`):[a,b].map(x=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.2}" fill="${ENC}"/><circle cx="${x+2}" cy="${y-2.500}" r="2" fill="#fff"/>`).join("")+(h==="ko"?P(`M${a-7} ${y-9}l10-4M${b+7} ${y-9}l-10-4`):"");
const bouche=(x,y,h)=>h==="ok"?P(`M${x-8} ${y}H${x+8}Q${x+7} ${y+11} ${x} ${y+11}T${x-8} ${y}z`,"#8d2338"):h==="ko"?P(`M${x-6} ${y+6}q6-7 12 0`):P(`M${x-6} ${y+1}q6 6 12 0`);
const N2={
/* le lapin de la lune, en veste de hanbok */
lapin:h=>P(h==="ko"?"M50 40Q20 26 22 52Q24 64 36 58zM90 40Q120 26 118 52Q116 64 104 58z":h==="ok"?"M50 36Q34-2 48-5Q62-4 64 32zM90 36Q106-2 92-5Q78-4 76 32z":"M50 36Q34-2 48-5Q62-4 64 32zM90 36Q104 8 118 14Q124 24 100 46z","#fffaf2")+(h==="ko"?"":P("M50 10Q52 18 55 26","none",'style="stroke:#ffb3bd;stroke-width:7"'))
 +P(h==="ok"?"M28 96L10 80M112 96L130 80":"M28 100L14 112M112 100L126 112","none",'style="stroke-width:13"')+`<path d="${h==="ok"?"M28 96L10 80M112 96L130 80":"M28 100L14 112M112 100L126 112"}" stroke="#ff8fa6" stroke-width="5" stroke-linecap="round"/>`
 +P("M30 96Q22 134 36 136H104Q118 134 110 96z","#ff8fa6")+P("M24 70Q24 28 70 28T116 70Q116 104 70 104T24 70z","#fffaf2")+F("M28 80Q36 101.500 70 101.500T112 80Q108 94 70 94T28 80z","#e8dfe6")
 +joue(40,82)+joue(100,82)+yeux(51,89,66,h)+P("M66 76h8l-4 4z","#ff8fa0",'style="stroke-width:3"')+bouche(70,82,h)+P("M62 108q-12-6-12 4t12 2M78 108q12-6 12 4t-12 2M66 106h8v10h-8z","#fff1b8",'style="stroke-width:3.500"'),
/* le dokkaebi, petit génie farceur à une corne, avec son gourdin */
dokkaebi:h=>P(h==="ok"?"M116 84L132 46":"M116 104L132 70","none",'style="stroke-width:20"')+`<path d="${h==="ok"?"M116 84L132 46":"M116 104L132 70"}" stroke="#d98a4a" stroke-width="11" stroke-linecap="round"/>`
 +P("M34 40Q18 34 16 18Q30 18 36 24Q44 8 56 14Q62 2 76 8Q90 0 96 14Q112 10 108 24Q124 24 118 42Z","#3b2a63")+P("M62 28L69 0 78 28z","#ffe39a")
 +`<rect x="18" y="26" width="104" height="110" rx="46" fill="#58b8c9" ${K5}/>`+F("M20.500 100Q30 124 70 124T119.500 100Q118 133.500 76 133.500H64Q22 133.500 20.500 100z","#3f95a8")+P("M40 122l10 8 10-8 10 8 10-8 10 8 10-8v12H40z","#f2a24a")
 +joue(34,82)+joue(106,82)+(h==="ok"?yeux(49,91,66,h):[49,91].map(x=>`<circle cx="${x}" cy="66" r="12" fill="#fffbe8" ${K5}/><circle cx="${x+2}" cy="68" r="5" fill="${ENC}"/>`).join("")+(h?P("M36 50l15 7M104 50l-15 7"):P("M38 50q8-5 16 0M86 50q8-5 16 0")))
 +(h==="ok"?P("M54 84H86Q84 104 70 104T54 84z","#8d2338"):h==="ko"?P("M58 96q12-9 24 0"):P("M54 88q16 10 32 0"))+(h==="ko"?"":P("M58 86l3 9 5-7zM82 86l-3 9-5-7z","#fff",'style="stroke-width:3"')),
/* l'ours noir d'Asie, avec sa lune blanche sur la poitrine */
ours:h=>`<circle cx="32" cy="34" r="16" fill="#4b3a5e" ${K5}/><circle cx="108" cy="34" r="16" fill="#4b3a5e" ${K5}/><circle cx="32" cy="35" r="7" fill="#8a6f9c"/><circle cx="108" cy="35" r="7" fill="#8a6f9c"/>`
 +P(h==="ok"?"M24 98L6 76M116 98L134 76":"M24 98L12 116M116 98L128 116","none",'style="stroke-width:15"')+`<path d="${h==="ok"?"M24 98L6 76M116 98L134 76":"M24 98L12 116M116 98L128 116"}" stroke="#4b3a5e" stroke-width="7" stroke-linecap="round"/>`
 +`<rect x="16" y="22" width="108" height="114" rx="48" fill="#4b3a5e" ${K5}/>`+F("M18.500 98Q28 124 70 124T121.500 98Q120 133.500 76 133.500H64Q20 133.500 18.500 98z","#3a2c4b")+P("M42 108Q70 138 98 108Q92 118 70 118T42 108z","#fff4e2",'style="stroke-width:3"')
 +`<ellipse cx="70" cy="82" rx="24" ry="17" fill="#e9cfae" ${K5}/>`+F("M62 72h16q0 8-8 8t-8-8z",ENC)+[48,92].map(x=>h==="ok"?`<path d="M${x-8} 60q8-11 16 0" fill="none" stroke="#fff4e2" stroke-width="4.500" stroke-linecap="round"/>`:`<circle cx="${x}" cy="58" r="8.500" fill="#fff"/><circle cx="${x+1}" cy="59" r="5" fill="${ENC}"/>`).join("")+(h==="ko"?`<path d="M38 46l14 5M102 46l-14 5" stroke="#fff4e2" stroke-width="4" stroke-linecap="round"/>`:"")+joue(34,78)+joue(106,78)+(h==="ok"?P("M60 84H80Q78 95 70 95T60 84z","#8d2338",'style="stroke-width:3.500"'):h==="ko"?P("M63 92q7-6 14 0"):P("M62 85q4 6 8 0 4 6 8 0")),
/* le tigre des peintures populaires : grosse tête, regard de travers, assis, queue en l'air */
tigre:h=>P("M108 122Q136 118 128 88Q124 72 134 62","none",'style="stroke-width:16"')+`<path d="M108 122Q136 118 128 88Q124 72 134 62" fill="none" stroke="#f6a23c" stroke-width="8" stroke-linecap="round"/><path d="M123 106l8 4M124 88l8-2" ${K5}/>`
 +P("M42 88Q28 110 32 134H108Q112 110 98 88z","#f6a23c")+F("M56 96Q70 104 84 96Q90 114 84 131H56Q50 114 56 96z","#fff4e2")+P("M34 106l9 3M33 119l9 1M106 106l-9 3M107 119l-9 1")
 +P("M44 134Q42 120 54 120T66 134zM74 134Q74 120 86 120T96 134z","#fff4e2")
 +P("M24 44Q14 22 30 18T50 30zM116 44Q126 22 110 18T90 30z","#f6a23c")+F("M29 36Q24 26 31 24T41 30zM111 36Q116 26 109 24T99 30z","#ffb9b0")
 +P("M70 24Q122 24 122 64Q122 102 70 102T18 64Q18 24 70 24z","#f6a23c")+F("M70 70Q104 66 102 84Q96 99.500 70 99.500T38 84Q36 66 70 70z","#fff4e2")
 +P("M20 58l12 3M20 72l11 0M120 58l-12 3M120 72l-11 0M60 42h20M64 50h12")
 +(h==="ok"?yeux(48,92,62,h):[48,92].map(x=>`<circle cx="${x}" cy="62" r="11" fill="#ffe27a" ${K5}/><circle cx="${x+(h?0:4)}" cy="${h?65:61}" r="5" fill="${ENC}"/>`).join("")+(h?P("M37 48l12-5M103 48l-12-5"):""))
 +F("M62 72h16q-1 8-8 8t-8-8z",ENC)+(h==="ok"?P("M58 84H82Q80 96 70 96T58 84z","#8d2338"):h==="ko"?P("M62 91q8-7 16 0"):P("M56 82q7 8 14 0 7 8 14 0"))
 +`<g transform="rotate(-9 70 22)"><ellipse cx="70" cy="25" rx="54" ry="7" fill="#43365a" ${K5}/><path d="M55 24L59-1Q70-5 81-1L85 24Q70 29 55 24z" fill="#352749" ${K5}/><path d="M57 17Q70 22 83 17L84 22Q70 27 56 22z" fill="#7d6a90"/></g>`,
/* une tranche de kimbap posée de biais : on voit l'épaisseur du rouleau */
kimbap:h=>P("M50 118v16M78 118v16")+P(h==="ok"?"M20 70L8 52M112 74L130 56":"M20 82L8 94M114 84L128 96")
 +P("M62 22H86Q122 26 122 72T86 122H62z","#24463f")+P("M96 34Q110 46 112 66","none",'style="stroke:#5d8a7d;stroke-width:4"')
 +`<ellipse cx="62" cy="72" rx="46" ry="50" fill="#24463f" ${K5}/><ellipse cx="62" cy="72" rx="37" ry="41" fill="#fffdf6"/><g fill="#e6dccb"><ellipse cx="34" cy="58" rx="4" ry="2.300" transform="rotate(-60 34 58)"/><ellipse cx="90" cy="60" rx="4" ry="2.300" transform="rotate(60 90 60)"/><ellipse cx="46" cy="105" rx="4" ry="2.300" transform="rotate(20 46 105)"/><ellipse cx="78" cy="105" rx="4" ry="2.300" transform="rotate(-20 78 105)"/></g>
 <g ${K5} style="stroke-width:3"><path d="M43 42h14v13H43z" fill="#ffd23f"/><circle cx="65" cy="45" r="7" fill="#5bab5f"/><path d="M73 45h11v11H73z" fill="#ff8b3d"/><path d="M54 55h17v8H54z" fill="#ff9aa8"/></g>`+joue(36,88)+joue(88,88)+yeux(46,78,77,h)+bouche(62,87,h),
/* la jarre : ventre large, col étroit, couvercle qui se soulève, une feuille de chou qui dépasse */
onggi:h=>{const l=h==="ok"?-20:h==="ko"?0:-13;return P("M54 128v8M86 128v8","none",'style="stroke-width:9"')+P("M40 46H100Q132 64 126 94Q121 122 98 130H42Q19 122 14 94Q8 64 40 46z","#b5673f")+F("M17 100Q70 124 123 100Q117 120 97 127.500H43Q23 120 17 100z","#94502f")+P("M26 76Q30 62 44 56","none",'style="stroke:#e6ab88;stroke-width:6"')
 +P("M34 100q7-7 14 0M92 100q7-7 14 0","none",'style="stroke:#7a3f26;stroke-width:4"')+(h==="ko"?"":P("M44 46Q32 36 44 30Q54 20 66 28Q80 18 88 29Q104 28 98 46z","#9bd08a")+P("M58 34v10M78 33v11"))
 +`<g transform="translate(0 ${l}) rotate(${l} 100 44)">`+P("M32 44Q32 30 70 30T108 44Q106 50 70 50T32 44z","#8c4a2e")+P("M60 30Q60 20 70 20T80 30","#8c4a2e")+"</g>"+joue(38,90)+joue(102,90)+yeux(52,88,78,h,6)+bouche(70,87,h)},
/* la pie de profil, longue queue bleue, perchée */
pie:h=>P("M92 96L138 118Q136 128 126 126L84 116z","#6fb0f0")+P("M98 106L128 121","none",'style="stroke-width:3"')+P("M56 124v12M72 124v12M50 136h10M66 136h10","none",'style="stroke:#e8923a;stroke-width:5"')
 +P("M54 22Q88 20 92 56Q112 84 98 106Q84 128 56 126Q26 124 24 92Q22 78 26 62Q22 24 54 22z","#4d64ab")+F("M30 84Q50 70 64 88Q74 112 60 123.500Q28 124 26.500 92z","#fff")
 +P(h==="ok"?"M70 78Q96 44 118 46Q112 62 116 70Q100 74 98 92Q84 100 70 78z":"M66 78Q98 72 102 100Q94 114 80 108Q66 98 66 78z","#6fb0f0")+P(h==="ok"?"M82 76Q94 64 106 58":"M78 88Q88 88 94 98","#fff",'style="stroke:#fff"')
 +(h==="ok"?P("M28 50L4 42 28 60zM28 58L8 66 30 66z","#ffb347"):P("M27 48L4 58 28 62z","#ffb347"))+`<circle cx="50" cy="50" r="12" fill="#fff"/>`+(h==="ok"?P("M43 52q7-10 14 0"):`<ellipse cx="48" cy="50" rx="5.500" ry="6.500" fill="${ENC}"/><circle cx="50" cy="47" r="2" fill="#fff"/>`+(h?P("M40 38l12-4"):""))+joue(62,66)+P("M58 22Q58 10 70 10")};
const L={tigre:{ko:"호랑이",fr:"tigre"},kimbap:{ko:"김밥",fr:"kimbap, rouleau de riz aux algues"},onggi:{ko:"항아리",fr:"jarre à kimchi"},pie:{ko:"까치",fr:"pie, l’oiseau des bonnes nouvelles"}};
return {L,svg:(n,h="",x="")=>`<svg class="ami" viewBox="-2 -8 146 150" ${x} aria-hidden="true">${N2[n](h)}</svg>`};
})();

/* Le décor : Séoul la nuit. Le mont Namsan, la N Seoul Tower allumée et son téléphérique .
   t va de 0 à 1 : la cabine monte à mesure que les leçons avancent. */
const hanok=(x,b,e)=>`<g transform="translate(${x} ${b}) scale(${e})" stroke="${ENC}" stroke-width="3" stroke-linejoin="round"><path d="M-30 0V-26H30V0z" fill="#e9d3c0"/><path d="M-21-18h13v11h-13zM8-18h13v11H8z" fill="#ffd166"/><path d="M-46-28Q-32-28-24-44H24Q32-28 46-28 40-20 30-21H-30Q-40-20-46-28z" fill="#4b4a86"/></g>`;
const lotus=(x,y,e,d,c)=>`<g class="lan" style="animation-delay:${d}s"><g transform="translate(${x} ${y}) scale(${e})"><circle r="26" fill="${c}" opacity=".2"/><g stroke="${ENC}" stroke-width="3" stroke-linejoin="round"><path d="M-15 0Q-17-13 0-16 17-13 15 0 12 13 0 13-12 13-15 0z" fill="${c}"/><path d="M0-16Q-9-2 0 13 9-2 0-16z" fill="#fff1c9"/><path d="M0 13V21"/></g></g></g>`;
const paysage=(w,h)=>{
  const large=h/w<.6,H=large?268:Math.max(230,400*h/w),W=large?268*w/h:400,b=H,sx=318,sy=b-118; // pied de la tour
  const T=ENC,S=`stroke="${T}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`,ly=Math.max(b-268,104);
  const etoiles=Array.from({length:Math.round(W/44)},(_,i)=>`<circle cx="${((i*.618+.07)%1*W).toFixed(1)}" cy="${(66+(i*.414+.2)%1*(b-250>60?b-250:60)).toFixed(1)}" r="${i%3?1.6:2.6}" fill="#fff1c9"/>`).join("");
  const ville=[[-330,50,34],[-292,74,28],[-200,60,36],[-160,40,30],[-60,66,30],[-26,46,24],[0,70,30],[32,96,24],[58,62,34],[94,84,24],[120,54,36],[160,70,26],[404,60,30],[436,84,28],[540,52,36],[580,72,28],[690,48,34]]
    .map(([x,a,l],i)=>`<path d="M${x} ${b-a}h${l}v${a}h-${l}z" fill="#35276b" ${S}/>`+[0,1,2,3,4].map(k=>14*k+18<a?`<path d="M${x+7+(k*i%2)*10} ${b-a+9+14*k}h6v6h-6z" fill="${(k+i)%3?"#ffd166":"#ff9186"}"/>`:"").join("")).join("");
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="nuit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1a4b"/><stop offset=".42" stop-color="#55307e"/><stop offset=".74" stop-color="#c94f84"/><stop offset="1" stop-color="#ffa374"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#nuit)"/>${etoiles}<g transform="translate(${(W-400)/2} 0)">
  <g transform="translate(112 ${ly})"><circle r="40" fill="#ffe9ad" ${S}/><g fill="#f3d18c"><circle cx="-14" cy="-12" r="9"/><circle cx="14" cy="9" r="6.500"/><circle cx="-8" cy="19" r="4.500"/></g></g>
  <path d="M-1500 ${b}V${b-40}Q-900 ${b-60} -560 ${b-52}Q-380 ${b-118} -190 ${b-74}Q-90 ${b-40} 0 ${b-62}Q70 ${b-104} 138 ${b-70}T400 ${b-84}Q520 ${b-128} 660 ${b-76}Q900 ${b-40} 1900 ${b-58}V${b}z" fill="#6a3f8f" ${S}/>${ville}
  <path d="M120 ${b}Q220 ${b-22} 262 ${b-84}Q290 ${b-126} 332 ${b-122}Q376 ${b-112} 420 ${b-56}Q466 ${b-12} 560 ${b}z" fill="#2f8078" ${S}/>${hanok(-70,b,1)}${hanok(76,b,.9)}${hanok(430,b,1)}${hanok(600,b,.9)}${lotus(58,b-178,1,0,"#ff9fb0")}${lotus(352,b-196,.8,-5,"#ffd166")}${lotus(-60,b-205,.8,-3,"#8fe3d2")}${lotus(470,b-180,1,-8,"#ff9fb0")}
  <g transform="translate(${sx} ${sy})"><path d="M-8 4L-5-50H5L8 4z" fill="#8fe3d2" ${S}/><path d="M-19-50H19L14-66H-14z" fill="#fff1c9" ${S}/><path d="M-17-57H17" ${S}/><path d="M-11-66H11V-74H-11z" fill="#ff7b6b" ${S}/><path d="M-3-74L-1.500-100H1.500L3-74z" fill="#8fe3d2" ${S}/><path d="M0-100V-114" ${S}/><circle cy="-116" r="4" fill="#ff5d5d"/></g></g></svg>`};

/* Le sol de l'accueil : une colline toute simple, de la couleur de la page. */
const sol=(w,h=44)=>{const d=`M-4 19Q${w/2} 5 ${w+4} 19`;return `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="${d}V${h}H-4z" fill="var(--fond)"/><path d="${d}" fill="none" stroke="var(--trait)" stroke-width="4"/></svg>`};
const LOGO=`<span class="lg" role="img" aria-label="Annyeong">${[..."Annyeong"].map(x=>`<i>${x}</i>`).join("")}</span>`;
