/* ---------- les données ---------- */
const bloc=id=>document.getElementById(id).textContent.trim().split("\n").map(l=>l.trim()).filter(Boolean);
const PONC=/^[.,!?]+$/;
const ID={},LE=[],MOTS=[],PHR=[],LET={},EXS={};
/* une phrase : espaces entre les mots, « · » entre un mot et la petite syllabe qui s'y colle */
function phrase(src,fr,le){
  const t=[];let ko="";
  src.split(" ").forEach(m=>{if(PONC.test(m)){ko+=m;return}m.split("·").forEach((x,i)=>{t.push({x,col:i>0});ko+=(i||!ko?"":" ")+x})});
  return {id:"s:"+ko,ko,fr,t,le,k:"s"};
}
for(const [src,pre] of [["hangeul","h"],["parler","p"]]){
  let L=null,P=null,n=0;
  const garde=p=>{if(!ID[p.id]){L.phr.push(p);PHR.push(p);ID[p.id]=p}};
  for(const l of bloc(src)){
    const c=l[0],r=l.slice(2),q=r.split("|");
    if(c==="#"){L={id:pre+ ++n,n:q[0],k:q[1],d:q[2],pre,num:n,pt:[],mots:[],phr:[],let:[],i:LE.length};LE.push(L)}
    else if(c==="="){P={n:r,b:[],q:[],mots:[],let:[]};L.pt.push(P)}
    else if(c==="L"){const o={id:"l:"+q[0],ja:q[0],ko:q[1],la:q[2],d:q[3],le:L,k:"l"};LET[q[0]]=ID[o.id]=o;P.let.push(o);L.let.push(o);P.b.push({k:"L",o})}
    else if(c==="w"){
      let w=ID["w:"+q[0]];
      if(!w){w={id:"w:"+q[0],ko:q[0],fr:q[1],note:q[2]||"",le:L,k:"w"};MOTS.push(w);ID[w.id]=w}
      P.mots.push(w);L.mots.push(w)}
    else if(c===">"||c==="+"||c==="?")P.b.push({k:c,t:r});
    else if(c==="*"){const p=phrase(q[0],q[1],L);EXS[p.ko]=p;P.b.push({k:"*",p});if(p.t.length>2&&!/ \. /.test(q[0]))garde(p)}
    else if(c==="p")garde(phrase(q[0],q[1],L));
    else if(c==="q")P.q.push({k:"qcm",q:q[0],o:q[1].split(";"),e:q[2]});
    else if(c==="x")P.q.push({k:"err",a:phrase(q[0]),p:phrase(q[1],q[3]),e:q[2]});
    else if(c==="o")P.q.push({k:"ear",o:r.split(" ")});
    else if(c==="b")P.q.push({k:"mont",w:r});
    else throw Error("ligne inconnue : "+l);
  }}
const TX=[];for(const l of bloc("textes")){const q=l.slice(2).split("|");
  if(l[0]==="#")TX.push({n:q[0],ap:+q[1],k:q[2],l:[],q:[]});
  else if(l[0]==="q")TX[TX.length-1].q.push({k:"qcm",q:q[0],o:q[1].split(";"),e:""});
  else TX[TX.length-1].l.push({v:l[0],ko:q[0],fr:q[1]})}
const GL=Object.fromEntries(bloc("gloses").map(l=>l.split("|")));
const PART={"는":"ce dont on parle","은":"ce dont on parle","이":"ce qui est ou agit","가":"ce qui est ou agit","을":"objet","를":"objet","에":"à, dans, le","에서":"à (action)","으로":"vers","하고":"et","고":"lien"};
const court=f=>f.replace(/\s*\(.*?\)/g,"").split(/ ;|,/)[0];
const glose=t=>t.col&&PART[t.x]||GL[t.x]||(ID["w:"+t.x]?court(ID["w:"+t.x].fr):"");
const motAmot=p=>`<div class="mm">${p.t.map(t=>`<span class="${t.col&&PART[t.x]?"pt":""}"><b lang="ko">${t.x}</b>${glose(t)}</span>`).join("")}</div>`;

/* ---------- les réponses trompeuses ---------- */
const PROCHE={"ㄱ":"ㅋㄲ","ㅋ":"ㄱㄲ","ㄲ":"ㄱㅋ","ㄷ":"ㅌㄸ","ㅌ":"ㄷㄸ","ㄸ":"ㄷㅌ","ㅂ":"ㅍㅃ","ㅍ":"ㅂㅃ","ㅃ":"ㅂㅍ","ㅈ":"ㅊㅉ","ㅊ":"ㅈㅉ","ㅉ":"ㅈㅊ","ㅅ":"ㅆㅈ","ㅆ":"ㅅㅉ","ㄴ":"ㄹㅁ","ㅁ":"ㄴㅂ","ㄹ":"ㄴㄷ","ㅇ":"ㅎㄴ","ㅎ":"ㅇㅂ","ㅏ":"ㅓㅑ","ㅓ":"ㅗㅏㅕ","ㅗ":"ㅓㅜㅛ","ㅜ":"ㅡㅗㅠ","ㅡ":"ㅜㅣ","ㅣ":"ㅡㅟ","ㅑ":"ㅕㅏ","ㅕ":"ㅛㅑㅓ","ㅛ":"ㅕㅠㅗ","ㅠ":"ㅛㅜ","ㅐ":"ㅏㅣ","ㅔ":"ㅣㅓ","ㅖ":"ㅕㅣ","ㅒ":"ㅑㅣ","ㅘ":"ㅝㅗ","ㅝ":"ㅘㅜ","ㅟ":"ㅢㅜ","ㅢ":"ㅟㅡ","ㅚ":"ㅟㅗ","ㅙ":"ㅘㅟ","ㅞ":"ㅟㅝ"};
const BASP={"ㄴ":"ㅁㅇ","ㅁ":"ㄴㅇ","ㅇ":"ㄴㅁ","ㄹ":"ㄴㅁ","ㄱ":"ㅂㅇ","ㅂ":"ㄱㅁ","ㄷ":"ㄱㄴ","ㅅ":"ㄱㄴ"};
/* des écritures voisines, qui ne se prononcent pas pareil */
function sosies(ko,n=3){
  const out=new Set(),c=[...ko],dits=new Set([prononce(ko)]);
  for(let g=0;g<120&&out.size<n;g++){
    const i=Math.random()*c.length|0;if(!estHan(c[i]))continue;
    let [a,v,f]=coupe(c[i]);const r=Math.random();
    if(r<.42&&PROCHE[a])a=hasard([...PROCHE[a]]);else if(r<.85&&PROCHE[v])v=hasard([...PROCHE[v]]);else if(BASP[f])f=hasard([...BASP[f]]);else continue;
    const m=c.map((x,k)=>k===i?colle(a,v,f):x).join(""),d=prononce(m);if(!dits.has(d)){dits.add(d);out.add(m)}
  }
  return [...out];
}
/* les mots trop proches par le sens ne sont pas proposés ensemble */
const racine=f=>f.replace(/\(.*?\)/g,"").toLowerCase().split(/[^a-zàâçéèêëîïôûùüÿœæ]+/).filter(x=>x.length>3);
const MEME=["이거 그거 저거 여기 저기 거기","안녕하세요 안녕 만나서 반가워요","감사합니다 고마워요 고마워","죄송합니다 미안해요 괜찮아요","저 나 제 우리 너","개 명 잔 병 마리 살","오빠 형 동생 언니 누나","눈 이","몇 얼마 뭐","시 시간 지금 날씨 분","정말 진짜 진짜요? 아주 너무","네 넷 사","하나 일","둘 이","셋 삼","다섯 오","여섯 육","일곱 칠","여덟 팔","아홉 구","열 십","사요 싸요 비싸요 깎아 주세요","밥 먹어요 아침 저녁","학교 공부해요","요리 부엌","집 방","역 지하철역 지하철 기차","있어요 하나","아빠 엄마 가족","봐요 봤어요 볼 거예요","가요 갔어요 갈 거예요","해요 했어요 할 거예요","와요 왔어요","먹어요 먹었어요","만나요 만났어요","아니요 아니에요 없어요","여기요! 여기 주세요 계산해 주세요","좋아요 좋아해요 사랑해요 네 괜찮아요","커피 잔","옷 치마","커요 작아요","단어 한국말 한국어 한글","사람 명","친구 동생","김밥 밥 비빔밥 떡볶이 라면"].map(g=>g.split(/ (?!거예요|주세요|반가워요)/));
const semblable=(a,b)=>a.fr===b.fr||MEME.some(g=>g.includes(a.ko)&&g.includes(b.ko))||a.ko.startsWith("안녕")&&b.ko.startsWith("안녕")||racine(a.fr).some(x=>racine(b.fr).includes(x));
function autres(o,n=3){
  const ok=MOTS.filter(x=>x!==o&&!semblable(o,x)),pres=melange(ok.filter(x=>st.c[x.id]||x.le===o.le)),out=[];
  for(const x of [...pres,...melange(ok)]){if(out.length===n)break;if(!out.includes(x)&&!out.some(y=>semblable(x,y)))out.push(x)}
  return out;
}
/* mauvaises petites syllabes : choisies pour ne jamais donner une phrase juste */
const CONTR={"는":["은","를","에"],"은":["는","을","에"],"이":["가","을","에서"],"가":["이","를","에서"],"을":["를","이","에서"],"를":["을","가","에서"],"에":["에서","하고","이에요"],"에서":["에","를","하고"],"이에요":["예요","먹어요","주세요"],"예요":["이에요","먹어요","주세요"],"으로":["에서","을","하고"],"하고":["를","에서","은"],"고":["를","에","은"],"야":["이야","는","를"],"이야":["야","은","을"],"입니다":["을","은","하고"]};
/* deux lettres qui se prononcent pareil aujourd'hui ne sont jamais opposées */
const PAREIL=["ㅐㅔ","ㅒㅖ","ㅚㅙㅞ"],sonne=(a,b)=>PAREIL.some(g=>g.includes(a.ja)&&g.includes(b.ja));

/* ---------- la mémoire ---------- */
const CLE="annyeong-v1",PAUSE=[0,1,3,7,14,30,90],MIN=[5,10,15,20,30];
/* niv niveau de départ, le leçons finies (%), po point atteint, c cartes {palier, date}, er difficultés, mn durée, lat lettres latines, lent voix lente, pj le stand : étoiles, record, clients patients, ch record du chrono */
const vide=()=>({v:1,niv:null,le:{},po:{},c:{},er:{},mn:10,lat:true,lent:false,pj:{et:{},rec:0,calme:false},ch:0});
let st=vide(),garde=true;
const ent=(x,a,b)=>{x=Math.floor(Number(x));return x>=a?Math.min(x,b):a};
const jour=(n=0)=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+n);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
function propre(o){ // ne garde que ce qui a la bonne forme
  const s=vide();if(!o||o.v!==1)return s;
  if([0,1,2].includes(o.niv))s.niv=o.niv;
  for(const L of LE){if(o.le&&L.id in o.le)s.le[L.id]=ent(o.le[L.id],0,100);if(o.po&&L.id in o.po)s.po[L.id]=ent(o.po[L.id],0,L.pt.length)}
  for(const k in o.c||{})if(ID[k]&&o.c[k]&&/^\d{4}-\d\d-\d\d$/.test(o.c[k].d))s.c[k]={p:ent(o.c[k].p,1,6),d:o.c[k].d};
  for(const k in o.er||{})if(ID[k])s.er[k]=ent(o.er[k],1,5);
  s.mn=MIN.includes(o.mn)?o.mn:10;s.lat=o.lat!==false;s.lent=!!o.lent;if(o.pj){for(let i=0;i<8;i++)if((o.pj.et||{})[i]>=1)s.pj.et[i]=ent(o.pj.et[i],1,3);s.pj.rec=ent(o.pj.rec,0,9999);s.pj.calme=!!o.pj.calme}s.ch=ent(o.ch,0,99999);
  return s;
}
function sauve(){try{localStorage.setItem(CLE,JSON.stringify(st));garde=true}catch(e){garde=false}}
try{st=propre(JSON.parse(localStorage.getItem(CLE)))}catch(e){if(e.name!=="SyntaxError")garde=false}
const retient=(k,p=1)=>{if(!st.c[k])st.c[k]={p,d:jour(PAUSE[p])}};
const aRevoir=()=>Object.keys(st.c).filter(k=>st.c[k].d<=jour()).sort((a,b)=>st.c[a].d<st.c[b].d?-1:st.c[a].d>st.c[b].d?1:st.c[a].p-st.c[b].p);
const durs=()=>Object.keys(st.er).sort((a,b)=>st.er[b]-st.er[a]);
const prochaine=()=>LE.find(L=>!(L.id in st.le));
