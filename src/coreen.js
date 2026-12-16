/* ---------- le hangeul : blocs, prononciation, lettres latines ---------- */
const INI=[..."ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"],VOY=[..."ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ"],FIN=["",..."ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ"];
const DUO={"ㄳ":"ㄱㅅ","ㄵ":"ㄴㅈ","ㄶ":"ㄴㅎ","ㄺ":"ㄹㄱ","ㄻ":"ㄹㅁ","ㄼ":"ㄹㅂ","ㄽ":"ㄹㅅ","ㄾ":"ㄹㅌ","ㄿ":"ㄹㅍ","ㅀ":"ㄹㅎ","ㅄ":"ㅂㅅ"};
const estHan=c=>c>="가"&&c<="힣";
const coupe=c=>{const n=c.charCodeAt(0)-0xAC00;return [INI[n/588|0],VOY[(n%588)/28|0],FIN[n%28]]};
const colle=(i,v,f="")=>String.fromCharCode(0xAC00+INI.indexOf(i)*588+VOY.indexOf(v)*28+FIN.indexOf(f));
const lettres=s=>[...s].filter(estHan).flatMap(c=>{const [i,v,f]=coupe(c);return [i,v,...(f?[...(DUO[f]||f)]:[])]});
/* remonte des lettres tapées l'une après l'autre en blocs */
function assemble(l){
  const b=[];let c=null;
  for(const x of l){
    if(VOY.includes(x)){
      if(c&&c.f){let t=c.f;if(DUO[t]){c.f=DUO[t][0];t=DUO[t][1]}else c.f="";b.push(c={i:t,v:x,f:""})}
      else if(c&&c.i&&!c.v)c.v=x;else b.push(c={i:"",v:x,f:""});
    }else{
      const d=c&&c.f&&Object.keys(DUO).find(k=>DUO[k]===c.f+x);
      if(c&&c.i&&c.v&&!c.f&&FIN.includes(x))c.f=x;else if(d)c.f=d;else b.push(c={i:x,v:"",f:""});
    }}
  return b.map(c=>c.i&&c.v?colle(c.i,c.v,c.f):c.i+c.v).join("");
}
/* ce qu'on dit vraiment : liaisons, sons qui passent par le nez, souffle, sons serrés */
const SERRE={"ㄱ":"ㄲ","ㄷ":"ㄸ","ㅂ":"ㅃ","ㅅ":"ㅆ","ㅈ":"ㅉ"},SOUFFLE={"ㄱ":"ㅋ","ㄷ":"ㅌ","ㅂ":"ㅍ","ㅈ":"ㅊ"};
const BAS={"ㄲ":"ㄱ","ㅋ":"ㄱ","ㄳ":"ㄱ","ㄺ":"ㄱ","ㅅ":"ㄷ","ㅆ":"ㄷ","ㅈ":"ㄷ","ㅊ":"ㄷ","ㅌ":"ㄷ","ㅎ":"ㄷ","ㅍ":"ㅂ","ㅄ":"ㅂ","ㄿ":"ㅂ","ㄼ":"ㄹ","ㄽ":"ㄹ","ㄾ":"ㄹ","ㅀ":"ㄹ","ㄵ":"ㄴ","ㄶ":"ㄴ","ㄻ":"ㅁ"};
function dit(mot){
  const s=[...mot].map(c=>estHan(c)?coupe(c):c);
  for(let k=0;k<s.length;k++){
    const a=s[k],b=s[k+1];if(typeof a==="string")continue;
    if(a[1]==="ㅢ"&&a[0]!=="ㅇ")a[1]="ㅣ";
    let f=a[2];if(!f)continue;
    if(!b||typeof b==="string"){a[2]=BAS[f]||f;continue}
    const i=b[0];
    if("ㅎㄶㅀ".includes(f)){
      const r=f==="ㄶ"?"ㄴ":f==="ㅀ"?"ㄹ":"";
      if(SOUFFLE[i]){b[0]=SOUFFLE[i];a[2]=r;continue}
      if(i==="ㅅ"){b[0]="ㅆ";a[2]=r;continue}
      if(i==="ㅇ"){a[2]="";if(r)b[0]=r;continue}
      f=r||"ㄷ";
    }else if(i==="ㅎ"){
      const g=BAS[f]||f,q=f==="ㅈ"||f==="ㄵ"?"ㅈ":g;
      if(SOUFFLE[q]){b[0]=SOUFFLE[q];a[2]=f==="ㄵ"?"ㄴ":"";continue}
    }else if(i==="ㅇ"&&f!=="ㅇ"){
      let t=f;a[2]="";if(DUO[f]){a[2]=DUO[f][0];t=DUO[f][1];if(t==="ㅅ")t="ㅆ"}
      if(b[1]==="ㅣ"&&t==="ㄷ")t="ㅈ";if(b[1]==="ㅣ"&&t==="ㅌ")t="ㅊ";
      b[0]=t;continue;
    }
    f=BAS[f]||f;
    if("ㄱㄷㅂ".includes(f)){
      const nez={"ㄱ":"ㅇ","ㄷ":"ㄴ","ㅂ":"ㅁ"}[f];
      if(i==="ㄴ"||i==="ㅁ")f=nez;else if(i==="ㄹ"){f=nez;b[0]="ㄴ"}else if(SERRE[i])b[0]=SERRE[i];
    }else if((f==="ㅁ"||f==="ㅇ")&&i==="ㄹ")b[0]="ㄴ";
    else if(f==="ㄴ"&&i==="ㄹ"){f="ㄹ"}else if(f==="ㄹ"&&i==="ㄴ")b[0]="ㄹ";
    a[2]=f;
  }
  return s.map(x=>typeof x==="string"?x:colle(...x)).join("");
}
const DIRE={"서울역":"서울력","지하철역":"지하철력","비빔밥":"비빔빱","거예요":"꺼예요","잠깐만요":"잠깐만뇨"};
const prononce=t=>t.split(" ").map(m=>{const k=Object.keys(DIRE).find(k=>m.startsWith(k));return k?dit(DIRE[k]+m.slice(k.length)):dit(m)}).join(" ");
const LI=["g","kk","n","d","tt","r","m","b","pp","s","ss","","j","jj","ch","k","t","p","h"],LV=["a","ae","ya","yae","eo","e","yeo","ye","o","wa","wae","oe","yo","u","wo","we","wi","yu","eu","ui","i"],LF={"":"","ㄱ":"k","ㄴ":"n","ㄷ":"t","ㄹ":"l","ㅁ":"m","ㅂ":"p","ㅇ":"ng"};
/* en lettres latines (romanisation officielle : les sons serrés par le voisin ne sont pas notés) */
function latin(t){
  return t.split(" ").map(m=>{
    const a=[...m],b=[...prononce(m)];let r="",av="";
    b.forEach((c,k)=>{
      if(!estHan(c)){r+=c;av="";return}
      let [i,v,f]=coupe(c);const o=estHan(a[k]||"")?coupe(a[k])[0]:"";
      if(SERRE[o]===i)i=o;
      r+=(av==="ㄹ"&&i==="ㄹ"?"l":LI[INI.indexOf(i)])+LV[VOY.indexOf(v)]+(LF[f]??"");av=f;
    });return r}).join(" ").replace(/\b(myeo|mo)t (?=[mn])/g,"$1n "); // 몇 명, 못 만나요 : le t passe par le nez
}

/* ---------- l'ordre des traits ---------- */
const rond=(x,y,r)=>Array.from({length:25},(_,i)=>{const a=-Math.PI/2-i*Math.PI/12;return [x+r*Math.cos(a),y+r*Math.sin(a)]}); // sens inverse des aiguilles d'une montre
const TR={
 "ㄱ":[[[20,22],[80,22],[80,84]]],"ㄴ":[[[22,18],[22,78],[84,78]]],"ㄷ":[[[20,22],[80,22]],[[20,22],[20,78],[84,78]]],
 "ㄹ":[[[20,18],[80,18],[80,49]],[[20,49],[80,49]],[[20,49],[20,82],[84,82]]],"ㅁ":[[[22,20],[22,82]],[[22,20],[78,20],[78,82]],[[22,82],[78,82]]],
 "ㅂ":[[[24,16],[24,84]],[[76,16],[76,84]],[[24,48],[76,48]],[[24,84],[76,84]]],"ㅅ":[[[51,16],[46,44],[16,84]],[[49,40],[84,84]]],"ㅇ":[rond(50,50,32)],
 "ㅈ":[[[20,22],[78,22],[56,50],[18,84]],[[54,52],[84,84]]],"ㅊ":[[[38,8],[62,8]],[[18,30],[80,30],[56,56],[18,88]],[[54,58],[84,88]]],
 "ㅋ":[[[20,20],[80,20],[80,86]],[[20,50],[80,50]]],"ㅌ":[[[20,18],[80,18]],[[20,49],[78,49]],[[20,18],[20,82],[84,82]]],
 "ㅍ":[[[16,22],[84,22]],[[35,22],[35,78]],[[65,22],[65,78]],[[14,78],[86,78]]],"ㅎ":[[[38,8],[62,8]],[[16,29],[84,29]],rond(50,66,22)],
 "ㅏ":[[[42,8],[42,92]],[[42,48],[76,48]]],"ㅑ":[[[42,8],[42,92]],[[42,36],[76,36]],[[42,62],[76,62]]],"ㅓ":[[[24,48],[58,48]],[[58,8],[58,92]]],"ㅕ":[[[24,36],[58,36]],[[24,62],[58,62]],[[58,8],[58,92]]],
 "ㅗ":[[[50,26],[50,68]],[[8,68],[92,68]]],"ㅛ":[[[34,28],[34,68]],[[66,28],[66,68]],[[8,68],[92,68]]],"ㅜ":[[[8,32],[92,32]],[[50,32],[50,80]]],"ㅠ":[[[8,32],[92,32]],[[34,32],[34,78]],[[66,32],[66,78]]],
 "ㅡ":[[[8,50],[92,50]]],"ㅣ":[[[50,8],[50,92]]],
 "ㅐ":[[[30,12],[30,88]],[[30,48],[64,48]],[[64,8],[64,92]]],"ㅒ":[[[30,12],[30,88]],[[30,36],[64,36]],[[30,60],[64,60]],[[64,8],[64,92]]],
 "ㅔ":[[[16,48],[44,48]],[[44,12],[44,88]],[[72,8],[72,92]]],"ㅖ":[[[16,36],[44,36]],[[16,60],[44,60]],[[44,12],[44,88]],[[72,8],[72,92]]]};
{const pose=(k,x,y,l,h)=>TR[k].map(t=>t.map(([a,b])=>[x+a*l/100,y+b*h/100]));
 for(const [k,b] of [["ㄲ","ㄱ"],["ㄸ","ㄷ"],["ㅃ","ㅂ"],["ㅆ","ㅅ"],["ㅉ","ㅈ"]])TR[k]=[...pose(b,-2,8,52,84),...pose(b,50,8,52,84)];
 const bas=k=>pose(k,2,30,62,66);
 Object.assign(TR,{"ㅘ":[...bas("ㅗ"),...pose("ㅏ",44,0,64,100)],"ㅙ":[...bas("ㅗ"),...pose("ㅐ",54,0,54,100)],"ㅚ":[...bas("ㅗ"),...pose("ㅣ",56,0,50,100)],
  "ㅝ":[...pose("ㅜ",2,38,66,60),[[46,78],[80,78]],[[80,6],[80,96]]],"ㅞ":[...pose("ㅜ",2,38,58,60),[[42,78],[68,78]],[[68,10],[68,94]],[[88,6],[88,98]]],"ㅟ":[...pose("ㅜ",2,30,66,66),...pose("ㅣ",58,0,50,100)],"ㅢ":[...pose("ㅡ",2,26,66,90),...pose("ㅣ",58,0,50,100)]})}
const chemin=t=>"M"+t.map(p=>p.map(v=>+v.toFixed(1)).join(" ")).join("L");
const lettreSVG=(k,x="")=>`<svg viewBox="0 0 100 100" ${x} aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="11" stroke-linecap="round" stroke-linejoin="round">${TR[k].map(t=>`<path d="${chemin(t)}"/>`).join("")}</g></svg>`;
