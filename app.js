'use strict';
const META={"s":[["Al Fâtiha","L'ouverture",7],["Al Baqarah","La vache",286],["Al 'Imran","La famille d'Imran",200],["An Nisâ'","Les femmes",176],["Al Mâ'idah","La table servie",120],["Al An'am","Les bestiaux",165],["Al A'raf","Al Araf",206],["Al Anfâl","Le butin",75],["At Tawbah","Le repentir",129],["Yûnus","Jonas",109],["Hûd","Houd",123],["Yûsuf","Joseph",111],["Ar Ra'd","Le tonnerre",43],["Ibrâhîm","Abraham",52],["Al Hijr","Al Hijr",99],["An Nahl","Les abeilles",128],["Al Isrâ'","Le voyage nocturne",111],["Al Kahf","La caverne",110],["Maryam","Marie",98],["Tâ Hâ","Ta Ha",135],["Al Anbiyâ'","Les prophètes",112],["Al Hajj","Le pèlerinage",78],["Al Mu'minûn","Les croyants",118],["An Nûr","La lumière",64],["Al Furqân","Le discernement",77],["Ash Shu'arâ'","Les poètes",227],["An Naml","Les fourmis",93],["Al Qasas","Le récit",88],["Al 'Ankabût","L'araignée",69],["Ar Rûm","Les romains",60],["Luqmân","Luqman",34],["As Sajdah","La prosternation",30],["Al Ahzâb","Les coalisés",73],["Saba'","Saba",54],["Fâtir","Le créateur",45],["Yâ Sîn","Ya Sin",83],["As Sâffât","Les rangées",182],["Sâd","Sad",88],["Az Zumar","Les groupes",75],["Ghâfir","Le pardonneur",85],["Fussilat","Les versets détaillés",54],["Ash Shûrâ","La consultation",53],["Az Zukhruf","L'ornement",89],["Ad Dukhân","La fumée",59],["Al Jâthiyah","L'agenouillée",37],["Al Ahqâf","Al Ahqaf",35],["Muhammad","Muhammad",38],["Al Fath","La victoire éclatante",29],["Al Hujurât","Les appartements",18],["Qâf","Qaf",45],["Adh Dhâriyât","Qui éparpillent",60],["At Tûr","At Tour",49],["An Najm","L'étoile",62],["Al Qamar","La lune",55],["Ar Rahmân","Le tout miséricordieux",78],["Al Wâqi'ah","L'événement",96],["Al Hadîd","Le fer",29],["Al Mujâdalah","La discussion",22],["Al Hashr","L'exode",24],["Al Mumtahanah","L'éprouvée",13],["As Saff","Le rang",14],["Al Jumu'ah","Le vendredi",11],["Al Munâfiqûn","Les hypocrites",11],["At Taghâbun","La grande perte",18],["At Talâq","Le divorce",12],["At Tahrîm","L'interdiction",12],["Al Mulk","La royauté",30],["Al Qalam","La plume",52],["Al Hâqqah","Celle qui montre la vérité",52],["Al Ma'ârij","Les voies d'ascension",44],["Nûh","Noé",28],["Al Jinn","Les djinns",28],["Al Muzzammil","L'enveloppé",20],["Al Muddaththir","Le revêtu d'un manteau",56],["Al Qiyâmah","La résurrection",40],["Al Insân","L'homme",31],["Al Mursalât","Les envoyés",50],["An Naba'","La nouvelle",40],["An Nâzi'ât","Les anges qui arrachent les âmes",46],["'Abasa","Il s'est renfrogné",42],["At Takwîr","L'obscurcissement",29],["Al Infitâr","La rupture",19],["Al Mutaffifîn","Les fraudeurs",36],["Al Inshiqâq","La déchirure",25],["Al Burûj","Les constellations",22],["At Târiq","L'astre nocturne",17],["Al A'lâ","Le très haut",19],["Al Ghâshiyah","L'enveloppante",26],["Al Fajr","L'aube",30],["Al Balad","La cité",20],["Ash Shams","Le soleil",15],["Al Layl","La nuit",21],["Ad Duhâ","Le jour montant",11],["Ash Sharh","L'ouverture",8],["At Tîn","Le figuier",8],["Al 'Alaq","L'adhérence",19],["Al Qadr","La destinée",5],["Al Bayyinah","La preuve",8],["Az Zalzalah","La secousse",8],["Al 'Âdiyât","Les coursiers",11],["Al Qâri'ah","Le fracas",11],["At Takâthur","La course aux richesses",8],["Al 'Asr","Le temps",3],["Al Humazah","Les calomniateurs",9],["Al Fîl","L'éléphant",5],["Quraysh","Quraych",4],["Al Mâ'ûn","L'ustensile",7],["Al Kawthar","L'abondance",3],["Al Kâfirûn","Les infidèles",6],["An Nasr","Les secours",3],["Al Masad","Les fibres",5],["Al Ikhlâs","Le monothéisme pur",4],["Al Falaq","L'aube naissante",5],["An Nâs","Les hommes",6]],"R":[1,33,51,67,82,99,113,131,149,165,184,196,210,226,240,250,260,270,279,290,308,326,345,368,386,406,426,446,464,479,494,505,517,529,551,567,581,593,607,628,641,656,670,681,696,710,720,736,751,766,778,802,825,848,863,884,900,916,930,940,955,985,1001,1019,1042,1071,1096,1110,1125,1143,1161,1182,1201,1221,1236,1254,1269,1281,1295,1310,1328,1346,1357,1375,1390,1417,1435,1454,1479,1497,1514,1534,1557,1581,1603,1626,1649,1673,1697,1712,1726,1742,1760,1778,1803,1852,1902,1931,1952,1976,1991,2012,2030,2052,2079,2099,2128,2157,2172,2191,2215,2239,2272,2309,2349,2403,2431,2459,2484,2512,2534,2566,2596,2614,2633,2655,2674,2709,2748,2792,2812,2826,2844,2856,2876,2908,2933,2984,3043,3113,3160,3186,3215,3241,3264,3281,3303,3328,3341,3366,3386,3410,3440,3463,3491,3514,3534,3551,3564,3584,3593,3616,3630,3652,3675,3701,3733,3765,3810,3871,3933,3991,4022,4066,4090,4111,4134,4154,4174,4199,4227,4243,4265,4285,4299,4323,4349,4382,4431,4485,4511,4531,4555,4578,4601,4613,4626,4657,4706,4759,4810,4855,4902,4980,5054,5091,5105,5118,5137,5157,5178,5192,5218,5230,5242,5272,5324,5394,5448,5495,5552,5610,5673,5759,5830,5885,5949,6024,6091,6155],"a":["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","ابراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبإ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الانسان","المرسلات","النبإ","النازعات","عبس","التكوير","الإنفطار","المطففين","الإنشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"]};
const S=META.s, AN=META.a, R=META.R, N=6236, IDS=['p1','p2','p3','p4'], P={p1:'Profil 1'}, C={p1:'b'}; // jusqu'à 4 profils : prénom et couleur (b bleu, r rose)
const OFF=[0];S.forEach((s,i)=>OFF.push(OFF[i]+s[2])); // OFF[n-1] : versets avant la sourate n
// Segments : une sourate découpée aux quarts de hizb, unité de révision
const SEG=S.map((s,i)=>{const a=OFF[i]+1,z=OFF[i+1],c=[a,...R.filter(r=>r>a&&r<=z)];return c.map((x,j)=>[x-a+1,(c[j+1]||z+1)-a])});
const HZ=Array.from({length:60},(_,h)=>{const a=R[h*4],z=(R[h*4+4]||N+1)-1,o=[];for(let n=1;n<=114;n++){const f=Math.max(a,OFF[n-1]+1),t=Math.min(z,OFF[n]);if(f<=t)o.push([n,f-OFF[n-1],t-OFF[n-1]])}return{len:z-a+1,o}});
const ORDER=[1,...Array.from({length:113},(_,i)=>114-i)];
const $=q=>document.querySelector(q), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const day=(d=new Date)=>Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const pl=(n,w)=>n.toLocaleString('fr-FR')+' '+w.split(' ').map(x=>n>1?x+'s':x).join(' ');
const ls={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const data={p1:{s:{},goal:3}};let named=false;
let who='p1',tab='aujourdhui',open=0,hz=0,q='',flt='',ord='fin',hide=false,showRev='',T=null,ready=false,undoFn=null,tt;

const clean=(n,d)=>{const v=Array.isArray(d?.v)?d.v:[],r={};for(const k in d?.r||{}){const x=d.r[k];if(SEG[n-1][k]&&x)r[k]={d:+x.d||0,i:Math.max(1,+x.i||1),h:Array.isArray(x.h)?x.h.map(Number):[]}}return{v:range(0,S[n-1][2]-1).map(i=>+v[i]||0),r}};
const doc=(n,p=who)=>data[p].s[n]||clean(n);
const cnt=(n,a=1,b=S[n-1][2],p=who)=>{const d=data[p].s[n];let c=0;if(d)for(let i=a-1;i<b;i++)if(d.v[i])c++;return c};
const total=p=>Object.keys(data[p].s).reduce((t,n)=>t+cnt(+n,1,S[n-1][2],p),0);
const hzc=(h,p=who)=>HZ[h-1].o.reduce((t,[n,a,b])=>t+cnt(n,a,b,p),0);
const full=n=>cnt(n)===S[n-1][2];
const pct=(c,t)=>c===t?100:c?Math.min(99,Math.max(1,Math.round(c/t*100))):0;

/* Enregistrement : uniquement dans ce navigateur, rien n'est envoyé */
const KEY='mon-coran';let failed=false;
const pack=()=>({format:'mon-coran',v:1,names:named?{...P}:null,colors:{...C},profiles:data});
function store(){try{localStorage.setItem(KEY,JSON.stringify(pack()));if(failed){failed=false;note()}}catch{failed=true;note()}}
const save=()=>store();
function wipe(){for(const p of IDS){delete P[p];delete C[p];delete data[p]}}
function reset(){wipe();P.p1='Profil 1';C.p1='b';data.p1={s:{},goal:3};named=false;who='p1'}
function unpack(j){ // valide tout : le contenu peut venir d'un fichier
  if(!j||j.format!=='mon-coran'||!j.profiles||!j.names)return false;
  const ids=Object.keys(j.names).filter(p=>IDS.includes(p)&&typeof j.names[p]==='string'&&j.names[p].trim());if(!ids.length)return false;
  wipe();
  for(const p of ids){const x=j.profiles[p]||{},g=Math.round(+x.goal),c=j.colors&&j.colors[p];
    P[p]=j.names[p].trim().slice(0,24);C[p]=c==='b'||c==='r'?c:p==='p2'?'r':'b'; // anciennes données : profil 2 en rose
    data[p]={s:{},goal:g>=1&&g<=20?g:3};
    for(let n=1;n<=114;n++)if(x.s&&x.s[n])data[p].s[n]=clean(n,x.s[n])}
  if(!P[who])who=ids[0];
  named=true;return true}
function load(){try{const t=localStorage.getItem(KEY);if(t)unpack(JSON.parse(t));return true}catch{return false}}
const standalone=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
let draft=null; // profils en cours de modification : [{id, n: prénom, c: couleur}], id vide pour un nouveau
const newDraft=()=>named?Object.keys(P).map(p=>({id:p,n:P[p],c:C[p]})):[{id:'',n:'',c:'b'}];
function nameForm(){draft=draft||newDraft();
  const gone=named?Object.keys(P).filter(p=>!draft.some(d=>d.id===p)&&total(p)):[];
  return`<h2>${named?'Profils':'Qui apprend ?'}</h2><p class="mut">Les prénoms et les progrès restent sur ce téléphone. Rien n’est envoyé sur Internet.</p>
${standalone()||named?'':'<p class="note" style="margin-top:16px"><span><b>D’abord, installe l’appli.</b> iPhone : dans Safari, bouton Partager, puis « Sur l’écran d’accueil ». Android : menu ⋮, puis « Installer » ou « Ajouter à l’écran d’accueil ». Ouvre-la ensuite depuis son icône : sur iPhone, ce qui est coché dans Safari ne passe pas dans l’appli installée.</span></p>'}
<form class="names" id="nf">${draft.map((d,i)=>`<fieldset><label for="n${i+1}">Prénom<input type="text" id="n${i+1}" data-i="${i}" maxlength="24" autocomplete="off" value="${esc(d.n)}" required></label><div class="row">${[['b','Bleu'],['r','Rose']].map(([c,t])=>`<button type="button" class="col ${c}" id="k${i+1}${c}" data-act="color" data-i="${i}" data-c="${c}" aria-pressed="${d.c===c}">${t}</button>`).join('')}${draft.length>1?`<button type="button" class="del" id="x${i+1}" data-act="delp" data-i="${i}" aria-label="Retirer ${esc(d.n)||'ce profil'}">Retirer</button>`:''}</div></fieldset>`).join('')}
${draft.length<IDS.length?'<button type="button" class="alt" id="addp" data-act="addp">Ajouter un profil</button>':'<p class="mut">4 profils au maximum.</p>'}
${gone.map(p=>`<p class="note bad" style="margin:0">En enregistrant, ${esc(P[p])} et ${pl(total(p),'verset')} seront supprimés de ce téléphone.</p>`).join('')}
<div class="row"><button class="go" id="okp">${named?'Enregistrer':'Commencer'}</button>${named?'<button type="button" class="alt" data-act="cancel">Annuler</button>':''}</div></form>
${named?'':'<p class="mut">Tu as déjà une sauvegarde ? <button class="alt" data-act="restore">Restaurer</button></p>'}`}
function saveProfiles(){
  if(draft.some(d=>!d.n.trim())){toast('Il manque un prénom',null);return}
  const was=named,old=JSON.parse(JSON.stringify(pack())),oldWho=who,kept=new Set(draft.map(d=>d.id));
  const keep={};Object.keys(P).forEach(p=>{if(was&&kept.has(p))keep[p]=data[p]});
  const free=IDS.filter(p=>!keep[p]);wipe();
  for(const d of draft){const p=d.id||free.shift();P[p]=d.n.trim().slice(0,24);C[p]=d.c;data[p]=keep[p]||{s:{},goal:3}}
  if(!P[who])who=Object.keys(P)[0];
  named=true;naming=false;draft=null;store();ls.set('hifz-p',who);navigator.storage?.persist?.().catch(()=>{});draw();scrollTo(0,0);
  if(was)toast('Profils enregistrés',()=>{unpack(old);if(P[oldWho])who=oldWho;store();draw()})}
let naming=false;
async function backup(){const t=new Date,f=new File([JSON.stringify(pack())],`mon-coran-${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}.json`,{type:'application/json'});
  if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}
  const u=URL.createObjectURL(f),l=document.createElement('a');l.href=u;l.download=f.name;l.click();setTimeout(()=>URL.revokeObjectURL(u),60000)}
async function restore(file){const old=JSON.parse(JSON.stringify(pack()));
  try{if(file.size>5e6||!unpack(JSON.parse(await file.text())))throw 0}catch{toast('Ce fichier n’est pas une sauvegarde de l’appli',null);return}
  naming=false;draft=null;store();draw();toast('Sauvegarde restaurée',()=>{if(!unpack(old))reset();store();draw()})}
let msg='';
function note(m){if(m!==undefined)msg=m;
  $('#msg').innerHTML=failed?'<p class="note bad">Dernière modification non enregistrée. <button id="retry" class="alt">Réessayer</button></p>':msg?`<p class="note">${esc(msg)}</p>`:''}

/* Actions */
function change(items,on,text){ // items : [[sourate, de, à]]
  if(!ready)return;
  const p=who,t=day(),prev=[];let k=0;
  for(const [n,a,b] of items){const old=doc(n,p),d=JSON.parse(JSON.stringify(old));let ch=false;
    SEG[n-1].forEach(([x,y],j)=>{const f=Math.max(a,x),z=Math.min(b,y);let c=false;
      for(let i=f;i<=z;i++)if(!!d.v[i-1]!==on){d.v[i-1]=on?t:0;c=true}
      if(!c)return;ch=true;
      if(on)d.r[j]={d:t+1+Math.floor(k++/3),i:1,h:d.r[j]?.h||[]};
      else if(!d.v.slice(x-1,y).some(Boolean))delete d.r[j]});
    if(ch){prev.push([n,old]);data[p].s[n]=d;save(n,p)}}
  if(!prev.length)return;
  toast(text,()=>{prev.forEach(([n,o])=>{data[p].s[n]=o;save(n,p)});draw(prev.map(x=>x[0]))});
  draw(prev.map(x=>x[0]))}
function review(n,j,g){
  if(!ready)return;
  const p=who,old=doc(n,p),d=JSON.parse(JSON.stringify(old)),r=d.r[j],t=day();if(!r)return;
  r.i=g===0?1:Math.min(30,Math.max(r.i+1,Math.round(r.i*(g===1?1.5:2.5))));
  r.d=t+r.i;r.h=[...r.h,t].slice(-60);data[p].s[n]=d;save(n,p);showRev='';
  toast(`À revoir ${r.i===1?'demain':'dans '+r.i+' jours'}`,()=>{data[p].s[n]=old;save(n,p);draw([n])});draw([n])}
function toast(t,u){undoFn=u;$('#toast span').textContent=t;$('#toast').hidden=false;$('#undo').hidden=!u;clearTimeout(tt);tt=setTimeout(()=>$('#toast').hidden=true,7000)}

/* Calculs */
function lesson(){const g=data[who].goal;for(const n of ORDER)if(!full(n)){const d=doc(n),a=d.v.findIndex(x=>!x)+1;let b=a;while(b-a+1<g&&b<S[n-1][2]&&!d.v[b])b++;return[n,a,b]}return null}
function dues(){const t=day(),o=[];for(const n in data[who].s){const r=data[who].s[n].r;for(const j in r)if(r[j].d<=t)o.push([+n,+j,r[j].d])}return o.sort((a,b)=>a[2]-b[2]||b[0]-a[0]||a[1]-b[1])}
function activity(){const m=new Map,L=new Map;for(const n in data[who].s){const d=data[who].s[n];d.v.forEach(x=>{if(x){m.set(x,(m.get(x)||0)+1);L.set(x,(L.get(x)||0)+1)}});for(const j in d.r)d.r[j].h.forEach(x=>m.set(x,(m.get(x)||0)+1))}return{m,L}}
function streak(m){let t=day(),c=0;if(!m.has(t))t--;while(m.has(t)){c++;t--}return c}

/* Rendu */
const txt=(n,i)=>T?`<span class="ar" lang="ar">${esc(T[n-1].v[i-1])}</span>`:'<span class="ar"></span>';
const maskBtn=id=>`<button class="alt" id="${id}" data-act="hide" aria-pressed="${hide}">${hide?'Afficher le texte':'Masquer pour me tester'}</button>`;
const span=(n,a,b)=>a===1&&b===S[n-1][2]?'sourate entière':a===b?'verset '+a:`versets ${a} à ${b}`;
function rose(){let o="",c="";
  for(let h=1;h<=60;h++){const x=hzc(h),v=x/HZ[h-1].len,rot=`rotate(${h*6-3} 200 200)`,col=Math.ceil(h/2)%2?'var(--pet)':'var(--pet2)';
    // les pétales pointent vers l'extérieur
    const d='M200 12C209 44 206 74 200 100C194 74 191 44 200 12Z';
    o+=`<g transform="${rot}" data-act="hz" data-h="${h}"><title>Hizb ${h} : ${pct(x,HZ[h-1].len)} %</title><path d="${d}" fill="#ffffff2b"/>`;
    if(v>0){const top=v>=1?0:100-88*Math.max(.12,v);c+=`<clipPath id="c${h}"><rect x="180" y="${top}" width="40" height="${101-top}"/></clipPath>`;o+=`<path d="${d}" fill="${col}" clip-path="url(#c${h})"/>`}
    if(v>=1)o+='<circle cx="200" cy="7" r="4" fill="var(--dot,#ff7a63)"/>';o+='</g>'}
  const t=total(who),p=t/N*100;
  return`<svg viewBox="0 0 400 400" role="img" aria-label="Rosace des 60 hizb, ${pct(t,N)} % du Coran appris"><defs>${c}</defs>${o}<circle cx="200" cy="200" r="88" fill="none" stroke="#ffffff59" stroke-width="2"/><text x="200" y="208" text-anchor="middle" fill="#fff" font-family="Reem Kufi,Figtree,sans-serif" font-weight="600" font-size="48">${p.toLocaleString('fr-FR',{maximumFractionDigits:p<10?1:0})} %</text><text x="200" y="236" text-anchor="middle" fill="#fff" font-size="20">du Coran</text></svg>`}
// La barre du haut du téléphone suit la couleur du profil
const tint=()=>$('meta[name=theme-color]').setAttribute('content',getComputedStyle(document.body).getPropertyValue('--band').trim());
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',tint);
function head(){document.body.dataset.c=C[who];$('#who').dataset.n=Object.keys(P).length;tint();
  $('#who').innerHTML=Object.keys(P).map(p=>`<button id="p-${p}" data-act="who" data-p="${p}" aria-pressed="${p===who}"><b>${esc(P[p])}</b><span>${ready?pl(total(p),'verset'):'…'}</span></button>`).join('');
  $('#rose').innerHTML=rose();
  const s=S.filter((_,i)=>full(i+1)).length,h=range(1,60).filter(x=>hzc(x)===HZ[x-1].len).length;
  $('#nums').innerHTML=`<div><b>${s}</b><span>sur 114 sourates</span></div><div><b>${h}</b><span>sur 60 hizb</span></div><div><b>${streak(activity().m)}</b><span>${streak(activity().m)>1?'jours':'jour'} de suite</span></div>`}
const V={
aujourdhui(){const l=lesson(),D=dues(),g=data[who].goal;let a;
  if(l){const[n,x,y]=l;a=`<h2>Leçon : ${esc(S[n-1][0])}</h2><p class="mut">${esc(S[n-1][1])}, ${span(n,x,y)}${x===1&&y===S[n-1][2]?'':' sur '+S[n-1][2]}</p>
   <ol class="lesson ${hide?'hide':''}">${range(x,y).map(i=>`<li><span class="n">${i}</span>${txt(n,i).replace('<span class="ar"','<p class="ar"').replace(/<\/span>$/,'</p>')}</li>`).join('')}</ol>
   <div class="row"><button class="go" id="learn" data-act="learn" data-r="${n},${x},${y}">C’est appris</button>${maskBtn('hideL')}${y-x+1<S[n-1][2]?`<button class="alt" id="learnAll" data-act="learn" data-r="${n},1,${S[n-1][2]}">Toute la sourate</button>`:''}</div>
   <div class="step"><span>Versets par leçon</span><button id="gm" data-act="goal" data-g="-1" aria-label="Moins de versets">−</button><b>${g}</b><button id="gp" data-act="goal" data-g="1" aria-label="Plus de versets">+</button></div>`}
  else a='<h2>Tout le Coran est appris</h2><p class="mut">Il reste à l’entretenir avec les révisions.</p>';
  const next=Object.values(data[who].s).flatMap(d=>Object.values(d.r).map(r=>r.d)).filter(x=>x>day()).sort((a,b)=>a-b)[0];
  const b=D.length?`<h2>${pl(D.length,'révision')} à faire</h2><p class="mut">Récite de mémoire, puis dis comment c’était.</p><ul class="rev">${D.slice(0,12).map(([n,j])=>{const[x,y]=SEG[n-1][j],k=n+'-'+j,d=doc(n);return`<li><div class="row" style="margin:0;justify-content:space-between"><div><h3>${esc(S[n-1][0])}</h3><span class="mut">${span(n,x,y)}${cnt(n,x,y)<y-x+1?', '+cnt(n,x,y)+' appris':''}</span></div><button class="alt" style="flex:none" id="t${k}" data-act="rev" data-k="${k}" aria-expanded="${showRev===k}">${showRev===k?'Fermer':'Vérifier'}</button></div>${showRev===k?`<ol class="lesson">${range(x,y).filter(i=>d.v[i-1]).map(i=>`<li><span class="n">${i}</span>${txt(n,i).replace('<span','<p').replace(/span>$/,'p>')}</li>`).join('')}</ol>`:''}<div class="row">${['Difficile','Moyen','Facile'].map((w,i)=>`<button class="${i==2?'go':'alt'}" id="g${i}-${k}" data-act="grade" data-k="${k}" data-g="${i}">${w}</button>`).join('')}</div></li>`}).join('')}</ul>${D.length>12?`<p class="mut">Et ${D.length-12} de plus ensuite.</p>`:''}`
   :`<h2>Rien à réviser</h2><p class="mut">${next?`Prochaine révision ${next-day()===1?'demain':'dans '+(next-day())+' jours'}.`:'Dès qu’un passage est appris, il revient ici le lendemain, puis de plus en plus rarement s’il est facile.'}</p>`;
  return`<div class="two"><section>${a}</section><section>${b}</section></div>`},
sourates(){return`<div class="tools"><input type="search" id="q" placeholder="Nom ou numéro" aria-label="Chercher une sourate" value="${esc(q)}"><select id="flt" aria-label="Filtrer">${[['','Toutes'],['c','En cours'],['ok','Apprises'],['no','À apprendre']].map(([v,t])=>`<option value="${v}"${v===flt?' selected':''}>${t}</option>`).join('')}</select><select id="ord" aria-label="Ordre">${[['fin','Par la fin'],['deb','Par le début']].map(([v,t])=>`<option value="${v}"${v===ord?' selected':''}>${t}</option>`).join('')}</select></div><div id="list">${list()}</div>`},
hizb(){let d='';if(hz){const H=HZ[hz-1],c=hzc(hz),ok=c===H.len;d=`<section id="hzd"><h2>Hizb ${hz}</h2><p class="mut">Juz ${Math.ceil(hz/2)}, ${c} versets appris sur ${H.len}</p><div class="row" style="margin-block:12px"><button class="${ok?'alt':'go'}" id="hzall" data-act="hzall">${ok?'Retirer ce hizb':'Valider tout le hizb'}</button></div>${H.o.map(([n,a,b])=>{const c=cnt(n,a,b),t=b-a+1;return`<div class="s sh"><button class="ck" id="hp${n}" data-act="part" data-r="${n},${a},${b}" aria-pressed="${c===t}" aria-label="Valider ${esc(S[n-1][0])}, ${span(n,a,b)}"><i style="--v:${pct(c,t)}"></i></button><button class="op" id="hg${n}" data-act="goto" data-n="${n}"><span><b>${esc(S[n-1][0])}</b><span class="mut">${span(n,a,b)}, ${c} sur ${t}</span></span><span class="an" lang="ar">${AN[n-1]}</span></button></div>`}).join('')}</section>`}
  return`<h2>Les 60 hizb</h2><p class="mut">Appuie sur un hizb pour voir ses sourates et le valider.</p><div class="hz">${range(1,60).map(h=>{const v=pct(hzc(h),HZ[h-1].len);return`<button id="h${h}" class="${v===100?'ok':''}" data-act="hz" data-h="${h}" aria-pressed="${hz===h}" aria-label="Hizb ${h}, ${v} %" style="--v:${v}">${h}</button>`}).join('')}</div>${d}`},
progres(){const{m,L}=activity(),t=day(),c=total(who),dow=(t+3)%7,st=t-dow-7*15;let w=0,first=t;for(const[k,v]of L){if(k>t-28)w+=v;if(k<first)first=k}
  const span=Math.min(28,t-first+1),rate=w/span,left=N-c;let est='';
  if(span>=7&&rate>0&&left>0){const d=new Date;d.setDate(d.getDate()+Math.ceil(left/rate));est=`<p>Au rythme des ${span} derniers jours (${rate.toLocaleString('fr-FR',{maximumFractionDigits:1})} versets par jour), fin vers <b>${d.toLocaleDateString('fr-FR',{month:'long',year:'numeric'})}</b>.</p>`}
  else if(left>0)est='<p class="mut">Après une semaine d’apprentissage, une date de fin estimée s’affichera ici.</p>';
  const rec=[...L].sort((a,b)=>b[0]-a[0]).slice(0,7),mx=Math.max(1,...rec.map(x=>x[1]));
  return`<h2>Les progrès de ${esc(P[who])}</h2><div class="big"><div><b>${c.toLocaleString('fr-FR')}</b>versets sur 6 236</div><div><b>${L.get(t)||0}</b>appris aujourd’hui</div><div><b>${[...L].reduce((s,[k,v])=>s+(k>t-7?v:0),0)}</b>appris en 7 jours</div><div><b>${dues().length}</b>à réviser</div></div>
  <div class="two"><section><h3>16 dernières semaines</h3><div class="cal" role="img" aria-label="${range(st,t).filter(x=>m.has(x)).length} jours actifs sur 16 semaines">${range(st,st+111).map(x=>`<i class="${x>t?'f':!m.has(x)?'':m.get(x)<5?'a':'b'}${x===t?' t':''}" title="${new Date(x*864e5).toLocaleDateString('fr-FR',{timeZone:'UTC',day:'numeric',month:'long'})}"></i>`).join('')}</div><p class="mut">Une case par jour, du lundi au dimanche. Couleur pleine : au moins 5 versets ou révisions.</p></section>
  <section><h3>Derniers jours d’apprentissage</h3>${rec.length?`<ul style="margin-top:12px">${rec.map(([k,v])=>`<li style="display:grid;grid-template-columns:92px minmax(0,1fr) 44px;gap:10px;align-items:center;padding:5px 0"><span class="mut">${new Date(k*864e5).toLocaleDateString('fr-FR',{timeZone:'UTC',weekday:'short',day:'numeric',month:'short'})}</span><span style="height:14px;border-radius:4px;background:var(--main);width:${v/mx*100}%"></span><b>${v}</b></li>`).join('')}</ul>`:'<p class="mut" style="margin-top:12px">Aucun verset validé pour l’instant.</p>'}</section></div><div style="margin-top:28px">${est}</div>
  <section class="data"><h3>Mes données</h3><p class="mut">Tout est enregistré sur ce téléphone seulement. Fais une sauvegarde de temps en temps : si l’appli est supprimée, les progrès le sont aussi. Le fichier sert aussi à changer de téléphone.</p><div class="row"><button class="go" id="bk" data-act="backup">Sauvegarder</button><button class="alt" id="rs" data-act="restore">Restaurer</button><button class="alt" id="rn" data-act="rename">Gérer les profils</button></div></section>`}};
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
function list(){const k=norm(q),raw=q.trim();
  const L=(ord==='fin'?ORDER:range(1,114)).filter(n=>{const c=cnt(n);if(flt==='c'&&!(c&&!full(n))||flt==='ok'&&!full(n)||flt==='no'&&c)return n===open;return!raw||(/^\d+$/.test(raw)?n===+raw:k?norm(S[n-1][0]+S[n-1][1]).includes(k):AN[n-1].includes(raw))});
  return L.length?L.map(n=>`<div class="s" id="s${n}">${row(n)}</div>`).join(''):'<p class="note" style="margin-top:12px">Aucune sourate ne correspond.</p>'}
const info=n=>{const c=cnt(n),t=S[n-1][2];return`${n}. ${S[n-1][1]}, ${c?c+' sur '+t:t+' versets'}`};
function row(n){const t=S[n-1][2],o=open===n;
  return`<div class="sh"><button class="ck" id="c${n}s" data-act="sura" data-n="${n}" aria-pressed="${full(n)}" aria-label="Valider la sourate ${esc(S[n-1][0])}"><i style="--v:${pct(cnt(n),t)}"></i></button><button class="op" id="o${n}" data-act="open" data-n="${n}" aria-expanded="${o}"><span><b>${esc(S[n-1][0])}</b><span class="mut" id="i${n}">${esc(info(n))}</span></span><span class="an" lang="ar">${AN[n-1]}</span></button></div>${o?verses(n):''}`}
function verses(n){const t=S[n-1][2],d=doc(n);return`<div class="vs ${hide?'hide':''}"><div class="row">${maskBtn('hideS')}${t>10?`<span class="row"><label for="ra">Du</label><input type="number" id="ra" min="1" max="${t}" value="1" inputmode="numeric"><label for="rb">au</label><input type="number" id="rb" min="1" max="${t}" value="10" inputmode="numeric"><button class="alt" id="rok" data-act="rng" data-n="${n}">Valider</button></span>`:''}</div>
  ${n!==1&&n!==9&&T?`<p class="ar bis" lang="ar">${esc(T[0].v[0])}</p>`:''}${range(1,t).map(i=>`<div class="v"><button class="ck" id="v${i}" data-act="verse" data-n="${n}" data-i="${i}" aria-pressed="${!!d.v[i-1]}" aria-label="Verset ${i}"><i></i></button><span class="n">${i}</span>${txt(n,i)}</div>`).join('')}</div>`}
function patch(n){const c=$('#c'+n+'s');if(!c)return;c.setAttribute('aria-pressed',full(n));c.firstChild.style.setProperty('--v',pct(cnt(n),S[n-1][2]));$('#i'+n).textContent=info(n);
  if(open===n){const d=doc(n);d.v.forEach((x,i)=>$('#v'+(i+1))?.setAttribute('aria-pressed',!!x))}}
function draw(ns){head();if(ns&&!naming&&named&&tab==='sourates')ns.forEach(patch);else view()}
function view(){const f=document.activeElement?.id;const ask=!named||naming;$('#view').innerHTML=ask?nameForm():V[tab]();$('nav').hidden=ask;$('#who').hidden=!named;$('#prof').hidden=ask;if(f&&document.activeElement?.id!==f)document.getElementById(f)?.focus({preventScroll:true});
  document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+tab?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))}
function reRow(n){const e=$('#s'+n);if(e)e.innerHTML=row(n)}
function openS(n){const o=open;open=open===n?0:n;if(o)reRow(o);if(n!==o)reRow(n);document.getElementById('o'+n)?.focus({preventScroll:true});
  const r=$('#s'+n).getBoundingClientRect();if(r.top<60)$('#s'+n).scrollIntoView()}
const go=t=>{if(location.hash==='#'+t)route();else location.hash=t};
function route(){const h=location.hash.slice(1);tab=V[h]?h:'aujourdhui';view()}

addEventListener('hashchange',()=>{route();const y=$('nav').offsetTop;if(scrollY>y)scrollTo(0,y)});
document.addEventListener('click',e=>{
  const ar=e.target.closest('.hide .ar');if(ar){ar.classList.toggle('see');return}
  if(e.target.id==='undo'){$('#toast').hidden=true;undoFn?.();undoFn=null;return}
  if(e.target.id==='retry'){store();return}
  const b=e.target.closest('[data-act]');if(!b)return;const D=b.dataset,n=+D.n,r=D.r?.split(',').map(Number);
  ({backup,restore(){$('#file').click()},rename(){if(!ready)return;naming=true;draft=null;view();$('#view').scrollIntoView({block:'nearest'})},cancel(){naming=false;draft=null;view()},
  addp(){if(draft.length<IDS.length){draft.push({id:'',n:'',c:draft[draft.length-1].c==='b'?'r':'b'});view();$('#n'+draft.length).focus()}},
  delp(){if(draft.length>1){draft.splice(+D.i,1);view()}},color(){draft[+D.i].c=D.c;view()},
  who(){naming=false;draft=null;who=D.p;ls.set('hifz-p',who);showRev='';$('#toast').hidden=true;draw()},
  hide(){hide=!hide;document.querySelectorAll('.lesson,.vs').forEach(x=>{if(!x.closest('.rev'))x.classList.toggle('hide',hide)});document.querySelectorAll('.see').forEach(x=>x.classList.remove('see'));document.querySelectorAll('[data-act=hide]').forEach(x=>{x.textContent=hide?'Afficher le texte':'Masquer pour me tester';x.setAttribute('aria-pressed',hide)})},
  learn(){change([r],true,`${S[r[0]-1][0]} : ${span(...r)}, appris`)},
  goal(){if(!ready)return;const g=Math.min(20,Math.max(1,data[who].goal+ +D.g));if(g===data[who].goal)return;data[who].goal=g;store();view()},
  rev(){showRev=showRev===D.k?'':D.k;view()},
  grade(){const[a,j]=D.k.split('-').map(Number);review(a,j,+D.g)},
  sura(){const f=full(n);change([[n,1,S[n-1][2]]],!f,`${S[n-1][0]} ${f?'retirée':'validée'}`)},
  open(){openS(n)},
  verse(){const i=+D.i,on=!doc(n).v[i-1];change([[n,i,i]],on,`Verset ${i} ${on?'validé':'retiré'}`)},
  rng(){const m=S[n-1][2],f=x=>Math.min(m,Math.max(1,parseInt($(x).value)||1));let a=f('#ra'),z=f('#rb');if(a>z)[a,z]=[z,a];change([[n,a,z]],true,`${S[n-1][0]} : ${span(n,a,z)}, validé`)},
  hz(){hz=+D.h;if(tab!=='hizb')go('hizb');else view();$('#hzd')?.scrollIntoView({block:'nearest'})},
  hzall(){const ok=hzc(hz)===HZ[hz-1].len;change(HZ[hz-1].o,!ok,`Hizb ${hz} ${ok?'retiré':'validé'}`)},
  part(){const on=b.getAttribute('aria-pressed')!=='true';change([r],on,`${S[r[0]-1][0]} : ${span(...r)}, ${on?'validé':'retiré'}`)},
  goto(){open=n;q='';flt='';tab='sourates';go('sourates');requestAnimationFrame(()=>requestAnimationFrame(()=>$('#s'+n)?.scrollIntoView()))}
  })[D.act]?.()});
document.addEventListener('input',e=>{const i=e.target.id;if(e.target.dataset.i&&draft)draft[+e.target.dataset.i].n=e.target.value;if(i==='q')q=e.target.value;else if(i==='flt')flt=e.target.value;else if(i==='ord')ord=e.target.value;else return;$('#list').innerHTML=list()});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='nf')saveProfiles()});
$('#file').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(f)restore(f)});
addEventListener('storage',e=>{if(e.key===KEY){load();draw()}});
let today=day();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&day()!==today){today=day();draw()}});

ready=load();{const w=ls.get('hifz-p');if(P[w])who=w}
if(!ready)note('Ce navigateur bloque l’enregistrement (navigation privée ?). Ouvre la page dans une fenêtre normale.');
else document.body.classList.remove('wait');
head();route();
fetch('quran.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{T=j;if(named&&!naming)view()}).catch(()=>toast('Texte arabe non chargé : vérifie la connexion',null));
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
