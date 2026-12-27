const $=(s,e=document)=>e.querySelector(s);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function h(tag,attrs,...kids){
  const e=document.createElement(tag);
  for(const[k,v]of Object.entries(attrs||{})){
    if(v==null||v===false)continue;
    if(k.startsWith("on"))e.addEventListener(k.slice(2),v);
    else if(k==="style"&&typeof v==="object")for(const[a,b]of Object.entries(v)){if(b!=null)a.startsWith("--")?e.style.setProperty(a,b):e.style[a]=b;}
    else if(k==="html")e.innerHTML=v;
    else if(k==="value")e.value=v;
    else if(k==="checked")e.checked=!!v;
    else e.setAttribute(k,v===true?"":v);
  }
  e.append(...kids.flat(9).filter(x=>x!=null&&x!==false));
  return e;
}
const kopya=o=>JSON.parse(JSON.stringify(o));
const kimlik=(on="w")=>on+Math.random().toString(36).slice(2,8);
const duzYazi=s=>String(s??"").toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i");
const tr=(n,b)=>Number(n).toLocaleString("tr-TR",b==null?{maximumFractionDigits:2}:{minimumFractionDigits:b,maximumFractionDigits:b});

const IKON={
harita:"M9 4 3 6.5v13L9 17l6 2.5 6-2.5V4l-6 2.5zM9 4v13M15 6.5v13",katman:"m12 3 9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5",lejant:"M4 5h4v4H4zM4 15h4v4H4zM12 7h8M12 17h8",arama:"M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5",suzgec:"M3 5h18l-7 8v6l-4 2v-8z",gosterge:"M4 19V9M10 19V5M4 5h2M15 19h5M17.5 9v10M15 11l2.5-2",grafik:"M4 4v16h16M8 16v-5M12.5 16V8M17 16v-3",tablo:"M3 5h18v14H3zM3 10h18M3 14.5h18M9 5v14",liste:"M4 5h4v4H4zM4 15h4v4H4zM11 6h9M11 9h5M11 16h9M11 19h5",bilgi:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v5M12 7.6v.2",metin:"M5 6V4h14v2M12 4v16M9 20h6",gorsel:"M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 5M15.5 9.2v.1",dugme:"M4 8h16v8H4zM9 12h6",menu:"M4 7h16M4 12h16M4 17h16",ozel:"m8 7-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14",cubuk:"M3 9h18v6H3zM7.5 12v.1M12 12v.1M16.5 12v.1",
g_cubuk:"M4 4v16M4 6h13M4 11h9M4 16h15",g_sutun:"M3 20h18M6.500 20v-8M12 20V6M17.500 20v-11",g_cizgi:"m3 17 5-6 4 3 8-9M3 21h18",g_alan:"M3 20v-6l5-5 4 4 8-8v15z",g_pasta:"M12 3a9 9 0 1 0 9 9h-9zM15 3.500A9 9 0 0 1 20.500 9H15z",g_halka:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 3v5M20 16l-4.500-2",g_sacilim:"M4 4v16h16M8.500 15v.1M11 11v.1M14 13v.1M15 8v.1M18.500 6v.1",g_histogram:"M3 20h18M5 20v-5h3.500v5M8.500 20V9H12v11M12 20V6h3.500v14M15.500 20v-8H19v8",
toplam:"M17 5H7l6 7-6 7h10",ortalama:"M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM6 19 18 5",ortanca:"M12 4v16M6 9v6M18 9v6",enb:"M12 19V6M6 11l6-6 6 6",enk:"M12 5v13M6 13l6 6 6-6",adet:"M9.500 4 7.500 20M16.500 4l-2 16M4 9h16M3.500 15h16",
ekle:"M12 5v14M5 12h14",sayfa:"M6 3h8l4 4v14H6zM14 3v4h4",veri:"M5 6c0-4 14-4 14 0v12c0 4-14 4-14 0zM5 6c0 4 14 4 14 0M5 12c0 4 14 4 14 0",tema:"M12 3a9 9 0 1 0 0 18c2 0 2-1.500 1.300-2.500C12.300 17 13 15.500 15 15.500h2.500A3.500 3.500 0 0 0 21 12c0-5-4-9-9-9zM7.500 12v.1M9.500 8v.1M14.500 8v.1",genel:"M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4",
el:"M8 13V6.500a1.500 1.500 0 0 1 3 0V11M11 11V4.500a1.500 1.500 0 0 1 3 0V11M14 11V6a1.500 1.500 0 0 1 3 0v8.500a6 6 0 0 1-6 6c-2.500 0-3.800-1-5-3l-2.300-3.900a1.500 1.500 0 0 1 2.500-1.600L8 14",kilit:"M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3",acik:"M6 11h12v9H6zM8.500 11V7.500a3.500 3.500 0 0 1 6.700-1.500",igne:"M9 4h6l-1 6 3 3H7l3-3zM12 13v7",cogalt:"M8 8h12v12H8zM4 16V4h12",sil:"M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13",bekleyen:"M4 13l2-8h12l2 8v6H4zM4 13h5l1 2.500h4L15 13h5",yenile:"M20 11A8 8 0 0 0 5.500 7L4 9M4 4v5h5M4 13a8 8 0 0 0 14.500 4L20 15M20 20v-5h-5",pc:"M3 5h18v11H3zM9 20h6M12 16v4",tablet:"M6 3h12v18H6zM11 18h2",telefon:"M8 3h8v18H8zM11 18h2",geri:"M9 7 4 12l5 5M4 12h11a5 5 0 0 1 0 10",ileri:"m15 7 5 5-5 5M20 12H9a5 5 0 0 0 0 10",ok:"m15 6-6 6 6 6",sagok:"m9 6 6 6-6 6",eksi:"M5 12h14",sigdir:"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",kapat:"M6 6l12 12M18 6 6 18",goz:"M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM12 9.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z",kaydet:"M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6",dosya:"M3 6h7l2 2h9v11H3z",yayin:"M12 15V4M8 8l4-4 4 4M5 15v5h14v-5",ev:"m4 11 8-7 8 7v9h-5v-6H9v6H4z",yukari:"m6 15 6-6 6 6",asagi:"m6 9 6 6 6-6",uyari:"M12 4 2.500 20h19zM12 10v5M12 17.400v.2",panel:"M3 5h18v14H3zM8 5v14M16 5v14",nokta:"M11 5a1 1 0 1 0 2 0a1 1 0 1 0-2 0M11 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0M11 19a1 1 0 1 0 2 0a1 1 0 1 0-2 0",tut:"M9 6v.1M15 6v.1M9 12v.1M15 12v.1M9 18v.1M15 18v.1",
secim:"M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M10 4h4M10 20h4M4 10v4M20 10v4",sutun:"M4 5h16v14H4zM9.500 5v14M14.500 5v14",indir:"M12 4v11M8 11l4 4 4-4M5 19h14",konum:"M12 21s-7-6.500-7-11a7 7 0 0 1 14 0c0 4.500-7 11-7 11zM12 7.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z",sirala:"M7 4v16M4 17l3 3 3-3M17 20V4M14 7l3-3 3 3",tam:"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5",cetvel:"M3 15 15 3l6 6L9 21zM7 11l2 2M10 8l3 3M13 5l2 2",disari:"M14 5h5v5M19 5l-8 8M11 6H5v13h13v-6",baglanti:"M10 14a4 4 0 0 0 5.700 0l3-3A4 4 0 0 0 13 5.300l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1",kalin:"M7 5h6a3.500 3.500 0 0 1 0 7H7zM7 12h7a3.500 3.500 0 0 1 0 7H7z",italik:"M10 5h7M7 19h7M14 5l-4 14",baslik:"M6 5v14M18 5v14M6 12h12",farkli:"M8 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM15 12h6v6h-6z",sapma:"M3 19c5 0 5-13 9-13s4 13 9 13",
yildiz:"m12 4 2.500 5.200 5.500.800-4 4 1 5.700-5-2.700-5 2.700 1-5.700-4-4 5.500-.800z",kisi:"M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 20c0-4 4-6 8-6s8 2 8 6",kisiler:"M9 5a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM2.500 20c0-4 3-6 6.500-6s6.500 2 6.500 6M16 5.500a3.500 3.500 0 0 1 0 6.500M18 14.500c2.200.700 3.500 2.500 3.500 5.500",bina:"M5 20V4h9v16M14 9h5v11M3 20h18M8 8h3M8 12h3M8 16h3",agac:"M12 21v-8M12 3 6 11h3l-4 5h14l-4-5h3z",damla:"M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11z",araba:"M4 16v-4l2-5h12l2 5v4zM4 12h16M7 16v2.500M17 16v2.500",takvim:"M4 6h16v14H4zM4 10h16M8 3v5M16 3v5",para:"M3 6h18v12H3zM12 9.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM6 9v.1M18 15v.1",posta:"M3 6h18v13H3zM3 7l9 7 9-7",ates:"M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2 1-3.500 2-4.500 0 2 1 3 2 3 1.500-2 1-6 2-9.500z",dag:"M2.500 19 9 7l4 7 2.500-4 6 9z",okul:"M3 9l9-4 9 4-9 4zM7 11v5c3 2.500 7 2.500 10 0v-5M21 9v6",kalp:"M12 20S4 15 4 9.500A4 4 0 0 1 12 8a4 4 0 0 1 8 1.500C20 15 12 20 12 20z",
mesaj:"M4 20l1.300-4A8 8 0 1 1 8 18.700zM9 9.500c0 3 2.500 5.500 5.500 5.500",yanpanel:"M3 5h18v14H3zM10 5v14M5.500 9h2M5.500 12h2",sekme:"M3 9h18v11H3zM3 9V5h6v4M9 5h6v4M15 5h5v4",bolum:"M4 4h16v5H4zM4 12h16M4 16h16M4 20h16",gomme:"M3 5h18v14H3zM3 9h18M10 12l4 2.500-4 2.500z",kart:"M4 4h16v16H4zM4 12h16M7 15h7M7 17.500h4M12 7v2",slayt:"M6 5h12v14H6zM3 8v8M21 8v8M6 16l4-4 3 3 2-2 3 3",ayrac:"M3 12h18M8 6h8M8 18h8",sayac:"M12 6a7.500 7.500 0 1 0 0 15 7.500 7.500 0 0 0 0-15zM12 9.500v4l2.500 2M9.500 3h5",saat:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4.500l3 2",paylas:"M17 3.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM7 9.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM17 15.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM9.300 10.900l5.400-3.500M9.300 13.100l5.400 3.500",yazdir:"M7 8V4h10v4M7 16H4V8h16v8h-3M7 13h10v7H7z",yazici:"M7 8V4h10v4M7 16H4V8h16v8h-3M7 13h10v7H7z",zaman:"M3 12h18M7 9v6M12 10v4M17 10v4M7 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM4 19h16",yerimi:"M6 3h12v18l-6-4.500L6 21z",karsilastir:"M12 3v18M8 8l-4 4 4 4M16 8l4 4-4 4",koordinat:"M12 3v5M12 16v5M3 12h5M16 12h5M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",rota:"M6 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM18 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM9 18h6a4 4 0 0 0 0-8H9a3 3 0 0 1 0-6h6",yakinimda:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 12v.1",puanla:"M8 6h12M8 12h8M8 18h5M4 5v3M3.500 11h1.500v3M3.500 17h1.500v3",oynat:"M8 5v14l11-7z",durdur:"M8 5v14M16 5v14",bayrak:"M6 21V4h11l-2 4 2 4H6",yaya:"M13 3.500a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3zM12 9l-3 2v3M12 9l1 5 3 6M13 14l-3 6M12 9l2 3h3",bisiklet:"M6 13a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM18 13a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM6 16.500l4-7h5l3 7M10 9.500l3.500 7M15 6h2.500",dduz:"M12 20V5M7 10l5-5 5 5",dsag:"M6 20v-7a4 4 0 0 1 4-4h9M15 5l4 4-4 4",dsol:"M18 20v-7a4 4 0 0 0-4-4H5M9 5 5 9l4 4",x:"M5 4l14 16M19 4 5 20",linkedin:"M4 4h16v16H4zM8 11v6M8 7.800v.1M12 17v-6M12 13.500c0-3 4-3 4 0V17",
ust:"M3 5h18v14H3zM3 9.500h18M6 7.250h4",alt:"M3 5h18v14H3zM3 14.500h18M9 16.750h6"
};
const ikon=(ad,b=18)=>{const s=document.createElement("span");s.className="ik";s.innerHTML=`<svg viewBox="0 0 24 24" width="${b}" height="${b}" aria-hidden="true"><path d="${IKON[ad]||IKON.ozel}"/></svg>`;return s;};

const EKRAN={pc:{ad:"Bilgisayar",w:1280,h:720,boy:[[1280,720],[1440,900],[1920,1080]]},tablet:{ad:"Tablet",w:820,h:1100,boy:[[820,1100],[1024,768]]},telefon:{ad:"Telefon",w:390,h:760,boy:[[390,760],[360,640],[430,860]]}};
const TEMA={
acik:{ad:"Açık",ana:"#004aad",zemin:"#eef1f5",yuzey:"#ffffff",metin:"#17202c",cizgi:"#d5dbe3",su:"#e8eef4"},
gece:{ad:"Gece",ana:"#6aa9f0",zemin:"#10151d",yuzey:"#1a212c",metin:"#e8edf4",cizgi:"#303a48",su:"#141b25"},
toprak:{ad:"Toprak",ana:"#94492a",zemin:"#f1ece4",yuzey:"#fffdf9",metin:"#2b231d",cizgi:"#ddd2c3",su:"#e6e7e2"},
orman:{ad:"Orman",ana:"#1f6b4d",zemin:"#eaf0ec",yuzey:"#ffffff",metin:"#17251f",cizgi:"#cddad2",su:"#e2ebea"},
sade:{ad:"Siyah beyaz",ana:"#1a1a1a",zemin:"#f4f4f4",yuzey:"#ffffff",metin:"#161616",cizgi:"#d6d6d6",su:"#ededed"}
};

function yeniApp(ad){const a={bicim:1,id:kimlik("a"),ad,aciklama:"",tema:{...TEMA.acik,kose:10,yazi:"Segoe UI"},sinir:{telefon:600,tablet:1024},veri:{},popup:{},sayfalar:[]};veriHazirla(a);return a;}
function yeniSayfa(ad,boy){return{id:kimlik("s"),ad,oge:{},duzen:{pc:{h:boy||720,yer:{}}}};}
const SIMGELER=["harita","konum","katman","veri","grafik","tablo","liste","bilgi","gosterge","kisi","kisiler","bina","agac","damla","araba","takvim","para","posta","telefon","ates","dag","okul","kalp","yildiz","ev","sayfa","arama","goz","indir","disari","baglanti","uyari","rota","yakinimda","bayrak","yaya","bisiklet","saat","oynat","paylas","yerimi","yazdir","gomme","slayt"];
function koy(s,tur,ayar,yer,ek){
  const w={id:kimlik(),tur,ad:W[tur].ad,ayar:varsayilan(tur,{...kopya(W[tur].ayar||{}),...ayar},ayar.kaynak),gor:{},eylem:[],...ek};
  if(W[tur].kod)w.kod=kopya(ek?.kod||W[tur].kod(w.ayar.kaynak));
  s.oge[w.id]=w;s.duzen.pc.yer[w.id]={x:yer[0],y:yer[1],w:yer[2],h:yer[3],ax:yer[4]||"sol",ay:yer[5]||"ust"};
  return w;
}
function duzenUret(s,hedef,kaynak,a=app){
  const k=s.duzen[kaynak],E={...EKRAN[kaynak],h:govdeH(a,s,kaynak)},H={...EKRAN[hedef],h:govdeH(a,s,hedef)},yer={};
  const dizi=Object.entries(k.yer).sort((a,b)=>(a[1].y-b[1].y)||(a[1].x-b[1].x));
  if(hedef!=="telefon"){
    const o=H.w/E.w,d=k.h>E.h?1:H.h/k.h;
    for(const[id,r]of dizi)yer[id]={...r,x:Math.round(r.x*o),w:Math.round(r.w*o),y:Math.round(r.y*d),h:Math.round(r.h*d)};
    return{h:Math.round(k.h*d),yer};
  }
  let y=0;const b=12;
  for(const[id,r]of dizi){
    const t=s.oge[id].tur;
    if(t==="harita"){yer[id]={x:0,y,w:H.w,h:400,ax:"doldur",ay:"ust"};y+=400+b;continue;}
    const hh=t==="menu"?48:["tablo","liste"].includes(t)?320:["grafik"].includes(t)?300:Math.max(48,Math.min(r.h,320));
    const tam=t==="menu";
    if(!tam&&y===0)y=b;
    yer[id]={x:tam?0:b,y,w:tam?H.w:H.w-2*b,h:hh,ax:"doldur",ay:"ust",sabit:r.sabit};y+=hh+b;
  }
  return{h:Math.max(H.h,y),yer};
}
const duzen=(s,e,a=app)=>s.duzen[e]||(s.duzen[e]=s.bolge?bolgeUret(s,e):duzenUret(s,e,"pc",a));

const KATMAN={},HARITA={};
let PROJE={ad:"",klasor:"",surum:0},VS=0;
const SITE=window.GEOSITE||"",DIS={kat:{},har:{},res:{}};
const ANAHTAR=SITE?"":(()=>{const p=new URLSearchParams(location.search),k=p.get("k");if(k){try{sessionStorage.setItem("anahtar",k);}catch{}history.replaceState(null,"","/");return k;}try{return sessionStorage.getItem("anahtar")||"";}catch{return"";}})();
async function api(yol,s={}){
  if(SITE){const r=await fetch(`veri/${yol.split("?")[0]}.json?v=${SITE}`);if(!r.ok)throw Error("Veri okunamadı");return r;}
  let c;try{c=await fetch("/api/"+yol,{...s,headers:{"X-Anahtar":ANAHTAR}});}catch{baglantiDurum(false);throw Object.assign(Error("QGIS'e ulaşılamıyor. QGIS açık mı?"),{kod:0});}
  baglantiDurum(true);
  if(!c.ok)throw Object.assign(Error(await c.text()||"Hata "+c.status),{kod:c.status});
  return c;
}
const apiJson=async(y,s)=>(await api(y,s)).json();
const resimYolu=y=>SITE?`veri/${y}.png?v=${SITE}`:DIS.res[y]||`/api/${y}?k=${ANAHTAR}&s=${PROJE.surum}`;
const kok1=s=>s?String(s).split("/")[0]:"";
const katmanAl=s=>KATMAN[kok1(s)];
const alanlar=s=>katmanAl(s)?.alan||{ad:{ad:"Ad",tip:"metin"}};
const tip=(s,a)=>alanlar(s)[a]?.tip||"metin";
const sayilar=s=>{const e=Object.entries(alanlar(s)).filter(([k,x])=>x.tip==="sayi").map(x=>x[0]),kimlikMi=k=>/^(id_?\d*|fid|gid|objectid|ogc_fid|kod|plaka)$|_(id|kod)$/.test(k);return[...e.filter(k=>!kimlikMi(k)),...e.filter(kimlikMi)];};
const metinler=s=>Object.entries(alanlar(s)).filter(([k,x])=>k!=="ad"&&x.tip!=="sayi").map(x=>x[0]);
const ilkSayi=s=>sayilar(s)[0]||null;
const haritaKatman=id=>(HARITA[id]?.katmanlar||[]).map(k=>[k.id,k.ad]);
const vektorler=id=>(HARITA[id]?.katmanlar||[]).filter(k=>k.tur==="vektor"&&KATMAN[k.id]).map(k=>k.id);
const anaKatman=id=>vektorler(id)[0]||null;
let tzl;const tazele=()=>{VS++;clearTimeout(tzl);tzl=setTimeout(()=>window.yenidenCiz?.(),30);};
const sadeSec=s=>app?.veri?.[s]?.sade||"";
function yukle(k){
  const s=sadeSec(k.id);if(k.is)return k.is;if(k.dis){Object.assign(k,k.dis);return Promise.resolve();}
  return k.is=apiJson(`katman/${k.id}?sade=${s}`).then(v=>{k._k=v.kayit;k._g=v.g;k.nokta=v.nokta;k.toplam=v.toplam;k.kayip=v.kayip;k.sade=v.sade;k.hata=null;},e=>{k.hata=e.message;}).finally(()=>{k.v=(k.v||0)+1;k.is=null;tazele();});
}
const GEOAD={Nokta:"Nokta",Çizgi:"Çizgi",Poligon:"Poligon",Point:"Nokta",Line:"Çizgi",Polygon:"Poligon"};
function katmanKur(id,x){const k={...x,geo:GEOAD[x.geo]||x.geo,id,v:0,_k:null,_g:null,get kayit(){if(!k._k&&!k.hata&&!k.is)yukle(k);return k._k||[];}};return k;}
function haritaKur(id,x){const h={...x,id,v:0,_c:null,get cizim(){if(!h._c&&!h.hata&&!h.is)h.is=apiJson("harita/"+id).then(v=>{h._c=v.katmanlar;h.hata=null;},e=>{h.hata=e.message;}).finally(()=>{h.v++;h.is=null;tazele();});return h._c;}};return h;}
async function projeOku(){
  const p=await apiJson("proje");PROJE=p;
  for(const k in KATMAN)delete KATMAN[k];for(const k in HARITA)delete HARITA[k];
  for(const k in p.katmanlar)KATMAN[k]=katmanKur(k,p.katmanlar[k]);
  for(const k in p.haritalar)HARITA[k]=haritaKur(k,p.haritalar[k]);
  disBagla();VS++;
}
function disBagla(){for(const k in DIS.kat)KATMAN[k]??=DIS.kat[k];for(const k in DIS.har)HARITA[k]??=DIS.har[k];}
const okunuyor=s=>{const k=katmanAl(s);if(k&&!k._k&&!k.hata&&!k.is)void k.kayit;return!!k&&!k._k&&!k.hata;};
const veriDurum=(s,yok)=>!s?"Veri bağlı değil":!katmanAl(s)?"Bu katman QGIS projesinde yok":katmanAl(s).hata?katmanAl(s).hata:okunuyor(s)?window.SITE?"Yükleniyor":"QGIS'ten okunuyor":yok||"Kayıt yok";
const veriAl=(app,s)=>app.veri[kok1(s)]||{gizli:[],adlar:{},gorunum:[]};
function veriHazirla(a){
  a.veri??={};a.popup??={};for(const s in KATMAN)a.veri[s]??={gizli:[],adlar:{},gorunum:[]};
  for(const s of bolgeler(a))for(const w of Object.values(s.oge||{})){
    const y=w.ayar;if(!y)continue;
    if(w.tur==="suzgec"){if(!Array.isArray(y.kosul)){y.kosul=y.alan?[{alan:y.alan}]:[];delete y.alan;}if(w.ad==="Süzgeç")w.ad="Filtre";if(y.etiket==="Süzgeç")delete y.etiket;}
    if(w.tur==="cubuk"&&!Array.isArray(y.ogeler)){y.ogeler=(y.icerik||[]).filter(t=>W[t]).map(t=>cubukYeni(t,y.kaynak,y.hedef));delete y.icerik;delete y.kaynak;}
    if(w.tur==="harita"&&y.arac==="yok"){y.araclar=[];delete y.arac;}
    if(w.tur==="grafik"&&y.ters!=null){if(y.ters)y.duzen="kucuk";delete y.ters;}
  }
}
function cubukYeni(tur,kaynak,hedef){
  const ayar=varsayilan(tur,{...kopya(W[tur].ayar||{}),...("kaynak"in(W[tur].ayar||{})?{kaynak:kaynak||null}:{}),...(hedef?{hedef}:{})});
  return{id:kimlik("c"),tur,ad:W[tur].ad,ayar,...(W[tur].kod?{kod:W[tur].kod(ayar.kaynak)}:{}),eylem:hedef&&["grafik","tablo","liste"].includes(tur)?[{olay:"secim",yap:"yakinlas",hedef}]:[]};
}
function varsayilan(tur,a,src){
  if(tur==="cubuk"&&Array.isArray(a.icerik)){a.ogeler=a.icerik.filter(t=>W[t]).map(t=>cubukYeni(t,a.kaynak||src,a.hedef));delete a.icerik;delete a.kaynak;}
  if(tur==="karsilastir"){const l=Object.keys(HARITA);a.harita??=l[0];a.harita2??=l[1]||l[0];return a;}
  if(!("kaynak"in a))return a;
  const zor=!["metin","gorsel","dugme","kart","gomme","slayt"].includes(tur);
  if(zor)a.kaynak=a.kaynak||src||Object.keys(KATMAN)[0]||null;const s=a.kaynak,A=alanlar(s),n=sayilar(s),m=metinler(s);if(!katmanAl(s))return a;
  for(const k of["alan2","grup","bol","x","y","deger2","resimAlan","sagAlan"])if(a[k]&&!A[a[k]])delete a[k];
  for(const k of["ekler","araAlan"])if(Array.isArray(a[k]))a[k]=a[k].filter(x=>A[x]);
  if(tur==="suzgec"){a.kosul=(Array.isArray(a.kosul)?a.kosul:[]).filter(k=>A[k?.alan]);if(!a.kosul.length)a.kosul=[{alan:n[0]||m[0]||"ad"}];}
  if(["gosterge","grafik"].includes(tur)){if(!A[a.alan])a.alan=n[0]||"ad";if(!n.length&&a.islem!=="farkli")a.islem="adet";}
  if(tur==="grafik"){a.x??=n[0];a.y??=n[1]||n[0];a.grup??=m[0]||"ad";if(!n.length)a.kategori="grup";}
  if(Array.isArray(a.alanlar)){a.alanlar=a.alanlar.filter(x=>A[x]);if(!a.alanlar.length)a.alanlar=[...(tur==="tablo"?["ad"]:[]),...n.slice(0,4),...m.slice(0,n.length?1:4)];}
  if(tur==="liste"){if(a.alt==null||[...String(a.alt).matchAll(/\{(\w+)/g)].some(x=>!A[x[1]]))a.alt=n[0]?`{${n[0]}|sayi}`:m[0]?`{${m[0]}}`:"";if([...String(a.ust||"").matchAll(/\{(\w+)/g)].some(x=>!A[x[1]]))delete a.ust;if(!A[a.sirala])a.sirala="ad";}
  if(tur==="zaman"&&!A[a.alan]){const t=Object.keys(A).find(k=>A[k].tip==="tarih")||n.find(k=>/yil|year|tarih/i.test(k));if(t)a.alan=t;else delete a.alan;}
  for(const k of["sartAlan","tercihAlan"])if(a[k]&&!A[a[k]])delete a[k];
  if(tur==="puanla"){a.olcut=(a.olcut||[]).filter(o=>A[o.alan]);if(!a.olcut.length)a.olcut=n.slice(0,3).map(x=>({alan:x,yon:"yuksek",agirlik:50}));}
  return a;
}

const T_KAYNAK={k:"kaynak",t:"kaynak",ad:"Veri"},T_HEDEF={k:"hedef",t:"hedef",ad:"Bağlı harita"},T_GORUNUR={k:"gorunur",t:"ac",ad:"Yalnızca haritada görünen kayıtlar"},T_HEDEF_G={...T_HEDEF,iste:a=>a.gorunur};
const OP={"=":(a,b)=>a==b,">":(a,b)=>a>b,"<":(a,b)=>a<b,"≥":(a,b)=>a>=b,"≤":(a,b)=>a<=b,"içerir":(a,b)=>String(a).toLocaleLowerCase("tr").includes(String(b).toLocaleLowerCase("tr"))};
const topla=v=>v.reduce((a,b)=>a+b,0),ortala=v=>v.length?topla(v)/v.length:null;
const ISLEM={
toplam:["Toplam",v=>v.length?topla(v):null],
ortalama:["Ortalama",ortala],
ortanca:["Ortanca",v=>{if(!v.length)return null;const s=[...v].sort((a,b)=>a-b),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2;}],
enb:["En büyük",v=>v.length?v.reduce((a,b)=>a>b?a:b):null],
enk:["En küçük",v=>v.length?v.reduce((a,b)=>a<b?a:b):null],
adet:["Kayıt sayısı",(v,k)=>k.length],
farkli:["Farklı değer sayısı",(v,k,a)=>new Set(k.map(r=>r[a]).filter(x=>x!=null&&x!=="")).size],
sapma:["Standart sapma",v=>{if(v.length<2)return null;const o=ortala(v);return Math.sqrt(topla(v.map(x=>(x-o)**2))/(v.length-1));}]
};
const ISLEMLER=Object.entries(ISLEM).map(([k,v])=>[k,v[0]]);
const hesapla=(k,alan,islem)=>(ISLEM[islem]||ISLEM.toplam)[1](k.map(r=>r[alan]).filter(x=>typeof x==="number"&&Number.isFinite(x)),k,alan);
const sirala=(k,a,ters)=>{const s=ters?-1:1;return[...k].sort((x,y)=>{const p=x[a],q=y[a];return p==null?(q==null?0:1):q==null?-1:s*(typeof p==="number"&&typeof q==="number"?q-p:String(p).localeCompare(String(q),"tr",{numeric:true}));});};
const yeniRt=()=>({suz:{},sec:{},hedef:{},kapali:{},bak:{},acikPanel:{},harita:{},sinir:{},saydam:{},etkapali:{},popkapali:{},altlik:{},cubuk:{},yan:{},sekme:{},bolum:{},slayt:{},wd:{},cizim:{},konum:null,rota:null,aranan:[],sayfa:null,dinle:new Set(),oynat:new Set()});
const bolgeler=(a,yalnizAcik)=>[...a.sayfalar,...["ust","alt"].map(k=>a[k]).filter(b=>b&&(!yalnizAcik||b.acik))];
const cubukOge=w=>(w.ayar.ogeler||[]).filter(o=>W[o.tur]).map(o=>({id:w.id+"_"+o.id,tur:o.tur,ad:o.ad||W[o.tur].ad,ayar:o.ayar,eylem:o.eylem??=[],gor:{},...(o.kod?{kod:o.kod}:{}),...(o.ag===false?{ag:false}:{}),_o:o}));
const tumOge=(a,yalnizAcik)=>bolgeler(a,yalnizAcik).flatMap(p=>Object.values(p.oge).flatMap(w=>[[w,p],...(W[w.tur]?.kap?cubukOge(w).map(x=>[x,p,w]):[])]));
const kaynaklari=w=>[w.ayar.kaynak,...(w.ayar.sekmeler||[]).map(s=>s.kaynak),...(w.ayar.kaynaklar||[]).map(s=>s.kaynak),w.ayar.yolKaynak,...(w.ayar.engel||[]).map(s=>s.kaynak)].filter(Boolean);
function kayitlar(ctx,kaynak,wid){
  if(!kaynak)return[];
  const[src,g]=kaynak.split("/");let k=KATMAN[src]?.kayit||[];
  for(const[id,f]of Object.entries(ctx.rt.suz))if(f.src===src&&id!==wid&&(!f.sayfa||f.sayfa===ctx.sayfa?.id))k=k.filter(f.fn);
  if(g==="secili"){const s=new Set(ctx.rt.sec[src]||[]);k=k.filter(r=>s.has(r.id));}
  else if(g){const v=veriAl(ctx.app,src).gorunum.find(x=>x.id===g);if(v){if(v.alan&&v.deger!=="")k=k.filter(r=>r[v.alan]!=null&&OP[v.op](r[v.alan],typeof r[v.alan]==="number"?Number(v.deger):v.deger));if(v.sirala)k=sirala(k,v.sirala);if(v.adet>0)k=k.slice(0,v.adet);}}
  const h=wid&&ctx.rt.hedef[wid];if(h&&h.src===src){const s=new Set(h.id);k=k.filter(r=>s.has(r.id));}
  return k;
}
const kesisir=(b,s)=>b&&b[0]<=s[2]&&b[2]>=s[0]&&b[1]<=s[3]&&b[3]>=s[1];
function kayitW(ctx,w,kaynak=w.ayar.kaynak,gorunur=w.ayar.gorunur){
  const k=kayitlar(ctx,kaynak,w.id);if(!gorunur)return k;
  const m=hedefHarita(ctx,w.ayar),s=m&&ctx.rt.sinir[m.id];return s?k.filter(r=>kesisir(r.b,s)):k;
}
const ayniMi=(a,b)=>a.length===b.length&&a.every(x=>b.includes(x));
function sec(ctx,w,src,id,ekle){
  const rt=ctx.rt,eski=rt.sec[src]||[],l=id==null?[]:[].concat(id);
  const yeni=ekle?(l.every(x=>eski.includes(x))?eski.filter(x=>!l.includes(x)):[...new Set([...eski,...l])]):ayniMi(eski,l)?[]:l;
  rt.sec[src]=yeni;rt.sonSec=src;eylemYap(ctx,w,"secim",{src,id:yeni});bildir(ctx);
}
const cokluMu=e=>!!(e&&(e.ctrlKey||e.metaKey||e.shiftKey));
const seciliKayit=(ctx,kaynak)=>{const src=kok1(kaynak),s=ctx.rt.sec[src];if(s?.length)return(KATMAN[src]?.kayit||[]).find(r=>r.id===s[0])||null;const k=kaynak&&kaynak.includes("/")&&!kaynak.endsWith("/secili")?kayitlar(ctx,kaynak):[];return k.length===1?k[0]:null;};
function baglantiAc(adres,r,ayni){
  let y=String(adres||"").trim();if(r)y=doldur(y,r,/^\{/.test(y)?x=>x:x=>encodeURIComponent(x));
  if(!/^(https?:\/\/|mailto:|tel:)/i.test(y))return false;
  if(ayni||/^(mailto|tel):/i.test(y))location.href=y;else window.open(y,"_blank","noopener");return true;
}
function eylemYap(ctx,w,olay,v){
  const rt=ctx.rt;
  for(const e of w?.eylem||[]){
    if(e.olay!==olay)continue;
    if(e.yap==="yakinlas")rt.harita[e.hedef]?.git(v?.src,v?.id||[]);
    if(e.yap==="suz")for(const id of[].concat(e.hedef||[]))v?.id?.length?rt.hedef[id]=v:delete rt.hedef[id];
    if(e.yap==="sayfa"&&e.hedef&&(olay!=="secim"||v?.id?.length))ctx.sayfaAc?.(e.hedef);
    if(e.yap==="baglanti"&&(olay!=="secim"||v?.id?.length)){const r=v?.id?.length?katmanAl(v.src)?.kayit.find(x=>x.id===v.id[0]):seciliKayit(ctx,w.ayar.kaynak);baglantiAc(e.adres,r,e.ayni);}
    if(e.yap==="katman"&&e.hedef&&e.katman){const m=haritaBul(ctx,e.hedef);if(m){const k=kapaliAl(ctx,m),var_=k.includes(e.katman),kp=e.nasil==="ac"?false:e.nasil==="kapat"?true:!var_;rt.kapali[m.id]=kp?[...new Set([...k,e.katman])]:k.filter(x=>x!==e.katman);}}
    if(e.yap==="temizle"){rt.suz={};rt.hedef={};rt.sec={};rt.sifir=(rt.sifir||0)+1;}
    if(e.yap==="filtre"&&e.alan&&e.deger!=null){const x=tumOge(ctx.app).find(([o])=>o.id===e.hedef&&o.tur==="suzgec");if(x){const[o,p]=x;suzKoy(ctx,o.id,kok1(o.ayar.kaynak),{[e.alan]:{sec:[e.deger]}},o.ayar.birles);const f=rt.suz[o.id];f.dis=eylemYap.n=(eylemYap.n||0)+1;if(o.ayar.buSayfa)f.sayfa=p.id;}}
    if(e.yap==="ilk")rt.harita[e.hedef]?.ilk();
    if(e.yap==="git"&&(olay!=="secim"||v?.id?.length)){const x=document.querySelector(`.sahne [data-w="${e.hedef}"]`),r=x?.getBoundingClientRect();if(r&&Math.min(r.bottom,innerHeight)-Math.max(r.top,0)<r.height*.7)x.scrollIntoView({behavior:"smooth",block:r.height<innerHeight*.8?"center":"start"});}
    if(e.yap==="panel")rt.cubuk[e.hedef]?.(e.oge);
    if(e.yap==="esle"&&v?.bak)rt.harita[e.hedef]?.esle(v.bak);
  }
}
const bildir=ctx=>[...ctx.rt.dinle].forEach(f=>f());
const bosluk=(ik,yazi,dugme,tik)=>h("div",{class:"bos"},ikon(ik,24),h("p",{},yazi),dugme&&h("button",{class:"bosd","data-tik":tik},dugme));
const haritaBul=(ctx,id)=>tumOge(ctx.app).map(x=>x[0]).find(o=>o.id===id&&o.tur==="harita");
const hedefHarita=(ctx,a)=>{const s=ctx.sayfa.oge[a.hedef]||Object.values(ctx.sayfa.oge).find(o=>o.tur==="harita"&&o.ayar.harita);return s?.tur==="harita"&&s.ayar.harita?s:null;};
const kapaliAl=(ctx,m)=>ctx.rt.kapali[m.id]??m.ayar.kapali??[];
const govde=(el,...c)=>el.replaceChildren(h("div",{class:"wg"},...c));
const canli=(el,f)=>{el._guncel=f;f();};
const yuksuz=(el,ik,s,yok)=>el.replaceChildren(bosluk(ik,veriDurum(s,yok)));
const hazirMi=s=>!!katmanAl(s)&&!okunuyor(s)&&!katmanAl(s).hata;
const SAYFA=300;
const dahaFazla=(el,n,top)=>n<top&&h("button",{type:"button",class:"dhf",onclick:()=>{el._n=n+SAYFA;el._guncel();}},`Daha fazla göster (${tr(top-n)} kayıt)`);
function sayiYaz(v,a={}){
  if(v==null||!Number.isFinite(v))return"yok";
  let x=v,e="";const m=Math.abs(v);if(a.kisalt&&m>=1e4){const[b,s]=m>=1e9?[1e9," mr"]:m>=1e6?[1e6," mn"]:[1e3," bin"];x=v/b;e=s;}
  const o=a.ondalik===""||a.ondalik==null?null:Math.max(0,Math.min(6,+a.ondalik));
  return(a.isaret&&v>0?"+":"")+(o!=null?tr(x,o):e?Number(x).toLocaleString("tr-TR",{maximumFractionDigits:Math.abs(x)>=100?0:1}):Math.abs(x)>=1000?tr(Math.round(x)):tr(x))+e;
}
const degerYaz=v=>v==null?"":typeof v==="number"?tr(v):String(v);
function metinDoldur(ctx,w,s,kac=x=>x){
  s=String(s??"").replace(/\{uygulama\}/g,()=>kac(ctx.app.ad)).replace(/\{sayfa\}/g,()=>kac(ctx.sayfa.ad)).replace(/\{yil\}/g,String(new Date().getFullYear()));
  const a=w.ayar,k=a.kaynak?kayitW(ctx,w):[],A=a.kaynak?alanlar(a.kaynak):{},r=a.kaynak?seciliKayit(ctx,a.kaynak):null;let eksik=false;
  const m=String(s??"").replace(/\{(\w+):(\w+)(?:\|(\w+))?\}/g,(t,i,f,b)=>ISLEM[i]&&a.kaynak&&A[f]?kac(sayiYaz(hesapla(k,f,i),{kisalt:b==="kisa",ondalik:b==="tam"?0:null})):t)
    .replace(/\{(\w+)(?:\|(\w+))?\}/g,(t,f,b)=>{if(!a.kaynak||!A[f])return t;if(!r){eksik=true;return"–";}return kac(bicim(r[f],b??(typeof r[f]==="number"?"sayi":"")));});
  return{m,eksik};
}
const guvenliResim=u=>/^(https?:\/\/|data:image\/(png|jpe?g|gif|webp);)/i.test(String(u||"").trim())?String(u).trim():"";
function vurgula(yazi,q){
  if(!q)return[yazi];const d=duzYazi(yazi),i=d.indexOf(q);if(i<0||d.length!==yazi.length)return[yazi];
  return[yazi.slice(0,i),h("mark",{},yazi.slice(i,i+q.length)),yazi.slice(i+q.length)];
}
const PALET={acik:["#257de0","#f47230","#00b894","#f2a600","#ee7fac","#008a17","#6a4ce2","#ec4647"],koyu:["#338ced","#e76624","#00a888","#d28e05","#e24d8b","#0aac23","#9887ef","#eb6263"]};
function csvYaz(ad,bas,satir){
  const k=v=>{let s=v==null?"":typeof v==="number"?String(v).replace(".",","):String(v);if(typeof v!=="number"&&/^[=+\-@\t]/.test(s))s="'"+s;return/[;"\n\r]/.test(s)?`"${s.replace(/"/g,'""')}"`:s;};
  indir(new Blob(["\ufeff"+[bas,...satir].map(r=>r.map(k).join(";")).join("\r\n")],{type:"text/csv;charset=utf-8"}),ad.replace(/[\\/:*?"<>|]+/g," ").trim()+".csv");
}
function katmanRenk(src){
  for(const t of Object.values(HARITA)){const L=t._c?.find(x=>x.id===src&&x.sinif);if(!L||!KATMAN[src]?._k)continue;
    const m=new Map();KATMAN[src]._k.forEach((r,i)=>{const s=Array.isArray(L.sinif[i])?L.sinif[i][0]:L.sinif[i],pl=L.siniflar[s]?.parca||[],p=(KATMAN[src].geo==="Çizgi"?[...pl].reverse():pl).find(q=>q.renk);const c=L.renk?.[i]||p?.renk;if(c)m.set(r.id,c);});return m;}
  return null;
}
const wBas=(a,ek)=>(a||ek)&&h("header",{class:"wb"},a?h("h4",{},a):h("span",{class:"yay"}),ek);
const bolgeAl=(a,k,s)=>{const b=a?.[k];return b?.acik&&!(s?.[k+"Yok"])?b:null;};
const bolgeH=(a,k,s,e)=>{const b=bolgeAl(a,k,s);return b?duzen(b,e,a).h:0;};
const govdeH=(a,s,e)=>EKRAN[e].h-(a?bolgeH(a,"ust",s,e)+bolgeH(a,"alt",s,e):0);
function bolgeDegis(a,f){
  const eski=a.sayfalar.map(s=>Object.keys(s.duzen).map(e=>[s,e,govdeH(a,s,e)])).flat();f();
  for(const[s,e,g]of eski){const d=s.duzen[e],y=govdeH(a,s,e);if(y===g||d.h>g+1)continue;const o=y/d.h;for(const r of Object.values(d.yer)){const u=Math.round(r.y*o),al=Math.round((r.y+r.h)*o);r.y=u;r.h=Math.max(20,al-u);}d.h=y;}
}
function yeniBolge(k){return{id:k,bolge:true,ad:k==="ust"?"Üst bölüm":"Alt bölüm",acik:true,sabit:true,gor:{},oge:{},duzen:{pc:{h:k==="ust"?64:48,yer:{}}}};}
function bolgeUret(b,e){
  const k=b.duzen.pc,E=EKRAN[e],o=E.w/EKRAN.pc.w,yer={};
  if(e==="tablet"){for(const[id,r]of Object.entries(k.yer)){const w=Math.min(r.w,E.w);yer[id]={...r,x:Math.round(Math.min(r.x*o,E.w-w)),w:Math.round(w>300?w*Math.max(o,.6):w)};}return{h:k.h,yer};}
  let x=12;for(const[id,r]of Object.entries(k.yer).sort((a,c)=>a[1].x-c[1].x)){const t=b.oge[id]?.tur,kal=E.w-12-x,w=t==="menu"?48:Math.min(r.w,kal,200);if(kal<40)break;yer[id]={...r,x:t==="menu"?E.w-60:x,w,ax:t==="menu"?"sag":"sol"};if(t!=="menu")x+=w+8;}
  return{h:Math.min(k.h,64),yer};
}
function bolgeEkle(a,k){
  bolgeDegis(a,()=>{if(a[k]){a[k].acik=true;return;}
    const b=a[k]=yeniBolge(k),n=EKRAN.pc.w,y=b.duzen.pc.h;
    if(k==="ust"){koy(b,"metin",{metin:"{uygulama}",boyut:19,kalin:true,dikey:"orta"},[12,8,460,y-16],{ad:"Uygulama adı"});koy(b,"menu",{hiza:"sag"},[n-692,0,680,y,"sag"]);}
    else koy(b,"metin",{metin:"{uygulama}, {yil}",boyut:13,hiza:"center",dikey:"orta"},[12,8,n-24,y-16,"doldur"],{ad:"Alt yazı"});});
  return a[k];
}
function indir(b,ad){const u=URL.createObjectURL(b),a=h("a",{href:u,download:ad});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);}

const bicim=(v,f)=>v==null?"":typeof v==="number"?f==="yuzde"?"%"+tr(v,2):f==="tam"?tr(Math.round(v)):f==="kisa"?sayiYaz(v,{kisalt:true}):f===""||f==null?String(v):tr(v):String(v);
const icAlan=a=>["id","b","c"].includes(a);
const doldur=(s,k,kac=esc)=>String(s).replace(/\{konum\}/g,()=>k.c?k.c[1].toFixed(6)+","+k.c[0].toFixed(6):"").replace(/\{(\w+)(?:\|(\w+))?\}/g,(m,a,f)=>Object.hasOwn(k,a)&&!icAlan(a)?kac(bicim(k[a],f)):m);
const duz=s=>s.replace(/>\s+</g,"><").replace(/\s+/g," ").trim();
const alanYaz=(a,f)=>`{${a}${f?"|"+f:""}}`;
const alanOku=s=>{const m=/^\{(\w+)(?:\|(\w+))?\}$/.exec(s||"");return[m?.[1]||"ad",m?.[2]||""];};
const esc2=s=>String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const USTSTIL={sade:"Sade",buyuk:"Büyük başlık",simge:"Baş harfli",orta:"Ortalı",bant:"Renkli bant",cizgi:"Alt çizgi"};
const pmetin=s=>{const k=KATMAN[s]?.kayit||[];return metinler(s).filter(a=>k.slice(0,60).some(r=>r[a]!=null&&String(r[a])!==String(r.ad)));};
const DLISTE=(ad,sinif,n)=>({ad,yeni:s=>({satir:Object.keys(alanlar(s)).filter(a=>a!=="ad").slice(0,n).map(a=>[alanlar(s)[a].ad,a,tip(s,a)==="sayi"?"sayi":""])}),yaz:b=>`<dl class="p-${sinif}">\n${b.satir.map(s=>`  <dt>${esc2(s[0])}</dt><dd>${alanYaz(s[1],s[2])}</dd>`).join("\n")}\n</dl>`,oku:e=>({satir:[...e.querySelectorAll("dt")].map(d=>[d.textContent,...alanOku(d.nextElementSibling?.textContent)])})});
const DKUTU=(ad,sinif,n)=>({ad,yeni:s=>({satir:sayilar(s).slice(0,n).map(a=>[alanlar(s)[a].ad,a,n>2?"kisa":"sayi"])}),yaz:b=>`<div class="p-${sinif}">\n${b.satir.map(s=>`  <div><span>${esc2(s[0])}</span><b>${alanYaz(s[1],s[2])}</b></div>`).join("\n")}\n</div>`,oku:e=>({satir:[...e.children].map(d=>[d.querySelector("span")?.textContent||"",...alanOku(d.querySelector("b")?.textContent)])})});
const DSAYI=(ad,sinif,n)=>({ad,yeni:s=>({alanlar:sayilar(s).slice(0,n).join(",")}),yaz:b=>`<div class="p-${sinif}" data-alanlar="${esc(b.alanlar)}"></div>`,oku:e=>({alanlar:e.dataset.alanlar||""})});
const gorselAlan=s=>metinler(s).find(a=>/foto|gorsel|resim|image|img|kapak/.test(a)),webAlan=s=>metinler(s).find(a=>/web|site|link|url|adres_/.test(a)),telAlan=s=>metinler(s).find(a=>/tel|phone|gsm/.test(a));
const YOLADRES="https://www.google.com/maps/dir/?api=1&destination={konum}",EYLEMTUR={yol:"Yol tarifi",web:"Web sitesi",tel:"Telefon"};
const BLOK={
ust:{ad:"Üst bölüm",yeni:()=>({stil:"bant",baslik:"{ad}",alt:""}),yaz:b=>`<header class="p-ust" data-stil="${esc(b.stil)}">\n  <h3>${esc2(b.baslik)}</h3>${b.alt?`\n  <p>${esc2(b.alt)}</p>`:""}\n</header>`,oku:e=>({stil:e.dataset.stil in USTSTIL?e.dataset.stil:"sade",baslik:e.querySelector("h3")?.textContent||"",alt:e.querySelector("p")?.textContent||""})},
sayi:{ad:"Büyük sayı",yeni:s=>({alan:ilkSayi(s)||"ad",bicim:"sayi",alt:ilkSayi(s)?alanlar(s)[ilkSayi(s)].ad:""}),yaz:b=>`<p class="p-sayi"><b>${alanYaz(b.alan,b.bicim)}</b><span>${esc2(b.alt)}</span></p>`,oku:e=>{const[a,f]=alanOku(e.querySelector("b")?.textContent);return{alan:a,bicim:f,alt:e.querySelector("span")?.textContent||""};}},
kutular:DKUTU("Küçük kutular","kutular",2),
serit:DKUTU("Yan yana sayılar","serit",3),
tablo:DLISTE("Tablo","tablo",5),
alanlar:DLISTE("Alan listesi","alanlar",3),
rozet:{ad:"Etiketler",yeni:s=>({satir:(pmetin(s).length?pmetin(s):sayilar(s)).slice(0,2).map(a=>["",a,tip(s,a)==="sayi"?"kisa":""])}),yaz:b=>`<div class="p-rozet">\n${b.satir.map(s=>`  <span>${s[0]?`<i>${esc2(s[0])}</i> `:""}${alanYaz(s[1],s[2])}</span>`).join("\n")}\n</div>`,oku:e=>({satir:[...e.children].map(d=>[d.querySelector("i")?.textContent||"",...alanOku([...d.childNodes].filter(n=>n.nodeType===3).map(n=>n.data).join("").trim())])})},
cubuk:DSAYI("Çubuk grafik","cubuk",3),
halka:{ad:"Halka",yeni:s=>({alan:ilkSayi(s)||"ad",alt:ilkSayi(s)?alanlar(s)[ilkSayi(s)].ad:""}),yaz:b=>`<div class="p-halka" data-alan="${esc(b.alan)}"><b>${alanYaz(b.alan,"kisa")}</b><span>${esc2(b.alt)}</span></div>`,oku:e=>({alan:e.dataset.alan||"ad",alt:e.querySelector("span")?.textContent||""})},
sira:DSAYI("Sıralamadaki yeri","sira",2),
kiyas:DSAYI("Ortalamayla karşılaştır","kiyas",3),
kapak:{ad:"Kapak",yeni:s=>({adres:gorselAlan(s)?`{${gorselAlan(s)}}`:"",baslik:"{ad}",alt:KATMAN[s]?.ad||""}),yaz:b=>`<figure class="p-kapak">\n  <img src="${esc(b.adres)}" alt="">\n  <figcaption><h3>${esc2(b.baslik)}</h3>${b.alt?`<p>${esc2(b.alt)}</p>`:""}</figcaption>\n</figure>`,oku:e=>({adres:e.querySelector("img")?.getAttribute("src")||"",baslik:e.querySelector("h3")?.textContent||"",alt:e.querySelector("p")?.textContent||""})},
eylem:{ad:"İşlem düğmeleri",yeni:s=>({satir:[["Yol tarifi","yol",YOLADRES],...(webAlan(s)?[["Web sitesi","web",`{${webAlan(s)}}`]]:[]),...(telAlan(s)?[["Ara","tel",`tel:{${telAlan(s)}}`]]:[])]}),yaz:b=>`<nav class="p-eylem">\n${b.satir.map(s=>`  <a data-is="${esc(s[1])}" href="${esc(s[2])}">${esc2(s[0])}</a>`).join("\n")}\n</nav>`,oku:e=>({satir:[...e.children].map(a=>[a.textContent,a.dataset.is||"web",a.getAttribute("href")||""])})},
gorsel:{ad:"Görsel",yeni:s=>({adres:`{${metinler(s).find(a=>/foto|gorsel|resim|image|img|url/.test(a))||"ad"}}`}),yaz:b=>`<img class="p-gorsel" src="${esc(b.adres)}" alt="">`,oku:e=>({adres:e.getAttribute("src")||""})},
dugme:{ad:"Bağlantı",yeni:s=>({yazi:"Ayrıntılar",adres:`{${metinler(s).find(a=>/web|site|link|url|adres/.test(a))||"ad"}}`}),yaz:b=>`<a class="p-dugme" href="${esc(b.adres)}">${esc2(b.yazi)}</a>`,oku:e=>({yazi:e.textContent,adres:e.getAttribute("href")||""})},
metin:{ad:"Metin",yeni:()=>({metin:"Metin yaz, alan için {ad}"}),yaz:b=>`<p class="p-metin">${esc2(b.metin)}</p>`,oku:e=>({metin:e.textContent})}
};
const kodYaz=b=>b.map(x=>x.tur==="kod"?x.ham:BLOK[x.tur].yaz(x)).join("\n");
function kodOku(kod){
  const kok=new DOMParser().parseFromString("<body>"+kod,"text/html").body,out=[];
  for(const n of kok.childNodes){
    if(n.nodeType===3&&!n.textContent.trim())continue;
    const ham=n.nodeType===1?n.outerHTML:n.nodeType===8?`<!--${n.data}-->`:esc2(n.textContent);
    const t=n.nodeType===1&&Object.keys(BLOK).find(k=>n.className==="p-"+k);
    if(t){const b={tur:t,...BLOK[t].oku(n)};if(duz(BLOK[t].yaz(b))===duz(ham)){out.push(b);continue;}}
    out.push({tur:"kod",ham:ham.trim()});
  }
  return out;
}
const kisaAlan=(s,l,b)=>l.map(k=>[alanlar(s)[k].ad,k,b??(tip(s,k)==="sayi"?"sayi":"")]);
const birkac=s=>[...pmetin(s).slice(0,3),...sayilar(s)].slice(0,6);
const TASARIM={
rozetli:{ad:"Etiketli tablo",stil:{kose:14},kur(s){const n=sayilar(s),m=pmetin(s),r=n[0]?[["",n[0],"kisa"]]:[];return[{tur:"ust",stil:"buyuk",baslik:"{ad}",alt:""},{tur:"rozet",satir:[...m.slice(0,1).map(a=>["",a,""]),...r]},{tur:"tablo",satir:kisaAlan(s,birkac(s))}];}},
gezi:{ad:"Gezi kartı",stil:{kose:20,en:330},kur(s){const g=gorselAlan(s);return[...(g?[{tur:"gorsel",adres:`{${g}}`}]:[]),{tur:"ust",stil:"simge",baslik:"{ad}",alt:pmetin(s)[0]?`{${pmetin(s)[0]}}`:KATMAN[s]?.ad||""},{tur:"eylem",...BLOK.eylem.yeni(s)},{tur:"alanlar",satir:kisaAlan(s,birkac(s).slice(pmetin(s)[0]?1:0,5))}];}},
kapak:{ad:"Kapak",stil:{kose:20,en:320,golge:"cok"},kur(s){const n=sayilar(s);return[{tur:"kapak",...BLOK.kapak.yeni(s)},{tur:"serit",satir:kisaAlan(s,n.slice(0,3),"kisa")},{tur:"alanlar",satir:kisaAlan(s,[...pmetin(s),...n.slice(3)].slice(0,3))}];}},
gece:{ad:"Gece",stil:{ana:"#6fd3c4",yuzey:"#0e1624",metin:"#edf3fb",kose:16,en:300,golge:"cok"},kur(s){const n=sayilar(s),a=alanlar(s);return[{tur:"ust",stil:"sade",baslik:"{ad}",alt:KATMAN[s]?.ad||""},...(n[0]?[{tur:"sayi",alan:n[0],bicim:"sayi",alt:a[n[0]].ad}]:[]),{tur:"sira",alanlar:n.slice(0,1).join(",")},{tur:"kutular",satir:kisaAlan(s,n.length>2?n.slice(1,n.length>4?5:3):pmetin(s).slice(0,2))}];}},
skor:{ad:"Halkalı",stil:{kose:18,en:280},kur(s){const n=sayilar(s),a=alanlar(s);return[{tur:"ust",stil:"orta",baslik:"{ad}",alt:""},...(n[0]?[{tur:"halka",alan:n[0],alt:a[n[0]].ad}]:[]),{tur:"serit",satir:kisaAlan(s,n.slice(1,3),"kisa")},{tur:"alanlar",satir:kisaAlan(s,pmetin(s).slice(0,2))}];}},
kiyas:{ad:"Karşılaştırmalı",stil:{kose:12,en:310},kur(s){const n=sayilar(s);return[{tur:"ust",stil:"cizgi",baslik:"{ad}",alt:""},{tur:"kiyas",alanlar:n.slice(0,3).join(",")},{tur:"sira",alanlar:n.slice(0,2).join(",")}];}},
defter:{ad:"Defter",stil:{ana:"#8f3324",yuzey:"#fbf4e4",metin:"#2b241d",kose:3,en:300,yazi:"Georgia",kenar:"cift"},kur(s){const n=sayilar(s),m=pmetin(s),a=alanlar(s);return[{tur:"ust",stil:"orta",baslik:"{ad}",alt:KATMAN[s]?.ad||""},{tur:"alanlar",satir:kisaAlan(s,[...m.slice(0,3),...n].slice(0,6))}];}},
cam:{ad:"Buzlu cam",stil:{kose:22,en:290,cam:true,golge:"cok"},kur(s){const n=sayilar(s),a=alanlar(s);return[{tur:"ust",stil:"sade",baslik:"{ad}",alt:""},...(n[0]?[{tur:"sayi",alan:n[0],bicim:"kisa",alt:a[n[0]].ad}]:[]),{tur:"cubuk",alanlar:n.slice(1,3).join(",")},{tur:"rozet",satir:pmetin(s).slice(0,3).map(k=>["",k,""])}];}},
canli:{ad:"Dolu renk",stil:{ana:"#ffd166",yuzey:"#0a4d68",metin:"#ffffff",kose:18,en:280},kur(s){const n=sayilar(s),a=alanlar(s);return[{tur:"rozet",satir:pmetin(s).slice(0,1).map(k=>["",k,""])},{tur:"ust",stil:"buyuk",baslik:"{ad}",alt:""},{tur:"serit",satir:kisaAlan(s,n.slice(0,3),"kisa")},{tur:"eylem",satir:[["Yol tarifi","yol",YOLADRES]]}];}},
cizgi:{ad:"Yan çizgili",stil:{kose:6,en:270,kenar:"sol"},kur(s){const n=sayilar(s);return[{tur:"ust",stil:"sade",baslik:"{ad}",alt:pmetin(s)[0]?`{${pmetin(s)[0]}}`:""},{tur:"alanlar",satir:kisaAlan(s,n.length?n.slice(0,3):pmetin(s).slice(1,4))}];}},
etiket:{ad:"Küçük etiket",stil:{kose:16,en:230},kur(s){const n=ilkSayi(s);return[{tur:"ust",stil:"simge",baslik:"{ad}",alt:n?`{${n}|sayi}`:pmetin(s)[0]?`{${pmetin(s)[0]}}`:""}];}},
bant:{ad:"Renkli bant",stil:{kose:12},kur(s){const n=sayilar(s),a=alanlar(s);return[{tur:"ust",stil:"bant",baslik:"{ad}",alt:KATMAN[s]?.ad||""},{tur:"kutular",satir:kisaAlan(s,n.length?n.slice(0,n.length>3?4:2):pmetin(s).slice(0,4))},{tur:"alanlar",satir:kisaAlan(s,pmetin(s).slice(0,3))}];}}
};
const bosBlok=b=>b.satir&&!b.satir.length||b.alanlar==="";
const tasarim=(ad,s)=>kodYaz(TASARIM[ad].kur(s).filter(b=>!bosBlok(b)));
const popupKod=(app,s)=>app.popup[s]??tasarim("rozetli",s);
const popupStil=(app,s)=>app.popstil?.[kok1(s)]||(app.popup[kok1(s)]==null?TASARIM.rozetli.stil:{});
function temiz(html){
  const d=new DOMParser().parseFromString("<body>"+html,"text/html");
  d.querySelectorAll("script,iframe,object,embed,link,meta,base,form,svg,math,template,noscript").forEach(e=>e.remove());
  d.body.querySelectorAll("*").forEach(e=>{for(const a of[...e.attributes])if(/^on/i.test(a.name)||a.name==="srcdoc"||a.name==="srcset"||/^(href|src|action|formaction|xlink:href)$/i.test(a.name)&&!/^(https?:|mailto:|tel:|#|data:image\/(png|jpe?g|gif|webp))/i.test(a.value.trim()))e.removeAttribute(a.name);if(e.tagName==="A"){e.target="_blank";e.rel="noopener noreferrer";}});
  return d.body.innerHTML;
}
const DAG="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 170' preserveAspectRatio='xMidYMid slice' fill='none' stroke='%23fff' stroke-opacity='.3' stroke-width='1.1'%3E%3Cpath vector-effect='non-scaling-stroke' d='M228 58c18-9 40-2 42 15s-13 28-32 27-31-10-30-22 9-15 20-20zM222 44c30-12 66 0 67 28s-24 44-55 42-50-18-48-39 16-23 36-31zM214 28c44-15 94 3 94 43s-36 63-80 59-71-27-68-57 26-34 54-45zM202 10c60-18 126 6 124 62s-50 82-107 77-96-38-91-77 40-49 74-62zM186-8c76-20 162 10 158 80S282 174 210 168 89 122 95 70s54-64 91-78zM168-26c92-22 200 14 194 98S286 194 198 187 49 134 57 68s66-78 111-94zM60 150c14-6 30-2 31 10s-11 20-24 18-22-10-20-17 7-9 13-11zM54 134c24-9 52-2 53 20s-20 34-42 31-38-17-36-31 13-15 25-20z'/%3E%3C/svg%3E\")";
const POPUP_CSS=`:host{display:block;overflow:auto;min-height:0;scrollbar-width:thin;font:13px/1.45 var(--pyazi,inherit);background:var(--pzemin,var(--yuzey));color:var(--metin);--ton:color-mix(in srgb,var(--ana) 11%,var(--yuzey));--anay:color-mix(in srgb,var(--ana) 82%,var(--metin));--soluk:color-mix(in srgb,var(--metin) 66%,var(--yuzey));--ince:color-mix(in srgb,var(--metin) 13%,var(--yuzey))}*{box-sizing:border-box}p,h3,figure,dl,dd,dt{margin:0}.kok{padding:16px;display:grid;gap:13px}
.p-ust{margin-right:26px}.p-ust h3{font-size:16.5px;line-height:1.25;overflow-wrap:anywhere;letter-spacing:-.01em}.p-ust p{color:var(--soluk);margin-top:2px}
.p-ust[data-stil=buyuk] h3{font-size:21px;line-height:1.18;letter-spacing:-.02em}
.p-ust[data-stil=simge]{display:grid;grid-template-columns:44px 1fr;column-gap:12px;align-items:center}.p-ust[data-stil=simge] .hrf{grid-row:1/3;width:44px;height:44px;border-radius:14px;background:var(--ana);color:var(--ustana);display:grid;place-items:center;font-size:18px;font-weight:700}.p-ust[data-stil=simge] h3{align-self:end}.p-ust[data-stil=simge] p{align-self:start;margin:0}.p-ust[data-stil=simge] h3:last-child{grid-row:1/3;align-self:center}
.p-ust[data-stil=orta]{margin:0 22px;text-align:center}.p-ust[data-stil=orta] h3{font-size:19px}.p-ust[data-stil=orta]:after{content:"";display:block;width:34px;height:2px;background:var(--ana);margin:9px auto 0}
.p-ust[data-stil=bant]{margin:-16px -16px 2px;padding:16px 46px 15px 16px;background:var(--ana);color:var(--ustana)}.p-ust[data-stil=bant] p{color:inherit;opacity:.85}
.p-ust[data-stil=cizgi]{margin-right:0;padding:0 26px 10px 0;border-bottom:2px solid var(--ana)}
.p-sayi b{display:block;font-size:34px;line-height:1.05;letter-spacing:-.03em;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;color:var(--anay)}.p-sayi span{color:var(--soluk)}
.p-kutular{display:grid;grid-template-columns:1fr 1fr;gap:8px}.p-kutular div{background:var(--ton);border-radius:11px;padding:10px 12px;min-width:0}.p-kutular span,.p-kutular b{display:block;overflow-wrap:anywhere}.p-kutular span{font-size:12px;color:var(--soluk);line-height:1.3}.p-kutular b{font-size:16px;font-variant-numeric:tabular-nums;margin-top:1px}
.p-serit{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;border:1px solid var(--ince);border-radius:14px;padding:10px 0}.p-serit div{display:flex;flex-direction:column-reverse;justify-content:flex-end;text-align:center;padding:0 8px;min-width:0}.p-serit div+div{border-left:1px solid var(--ince)}.p-serit b{font-size:17px;line-height:1.3;font-variant-numeric:tabular-nums;white-space:nowrap}.p-serit span{font-size:11.5px;line-height:1.25;color:var(--soluk);overflow-wrap:anywhere}
.p-alanlar{display:grid;grid-template-columns:minmax(0,1fr) fit-content(64%)}.p-alanlar dt,.p-alanlar dd{padding:8px 0;border-top:1px solid var(--ince)}.p-alanlar dt{padding-right:18px;color:var(--soluk)}dd{text-align:right;font-weight:600;font-variant-numeric:tabular-nums;overflow-wrap:break-word;min-width:0}.p-alanlar dd:last-child{padding-bottom:0}.p-alanlar dt:nth-last-child(2){padding-bottom:0}.p-alanlar:first-child dt:first-of-type,.p-alanlar:first-child dd:first-of-type{border:0;padding-top:0}
.p-tablo{display:grid;grid-template-columns:minmax(34%,auto) 1fr;border:1px solid var(--ince);border-radius:11px;overflow:hidden}.p-tablo dt,.p-tablo dd{padding:8px 12px;border-top:1px solid var(--ince)}.p-tablo dt{background:var(--ton);color:var(--anay);font-weight:600;max-width:150px}.p-tablo dd{text-align:left;font-weight:400}.p-tablo dt:first-of-type,.p-tablo dd:first-of-type{border-top:0}
.p-rozet{display:flex;flex-wrap:wrap;gap:6px}.p-rozet span{padding:4px 11px;border-radius:99px;background:var(--ton);color:var(--anay);font-size:12px;font-weight:600;line-height:1.35}.p-rozet span:first-child{background:var(--ana);color:var(--ustana)}.p-rozet i{font-style:normal;font-weight:400}.p-rozet span:empty{display:none}
.cb{display:grid;grid-template-columns:1fr auto;gap:3px 10px}.cb span{color:var(--soluk);font-size:12.5px}.cb b{font-variant-numeric:tabular-nums}.cb i{grid-column:1/-1;height:7px;border-radius:9px;background:var(--ton);overflow:hidden;margin-bottom:7px}.cb i:last-child{margin:0}.cb u{display:block;height:100%;border-radius:9px;background:var(--ana)}
.hlk{display:grid;justify-items:center;position:relative}.hlk svg{width:138px;height:138px;display:block;transform:rotate(-90deg)}.hlk circle{fill:none;stroke-width:9;stroke:var(--ton)}.hlk circle+circle{stroke:var(--ana);stroke-linecap:round}.hlk div{position:absolute;inset:0 0 auto;height:138px;display:grid;align-content:center;justify-items:center}.hlk b{font-size:25px;line-height:1.1;letter-spacing:-.02em}.hlk small{color:var(--soluk);font-size:11.5px}.hlk span{color:var(--soluk);margin-top:7px;text-align:center}
.srl{display:grid;gap:11px}.srl div{display:grid;grid-template-columns:1fr auto;gap:0 10px;align-items:baseline}.srl span{color:var(--soluk);font-size:12.5px}.srl b{font-size:14px}.srl b small{font-weight:400;color:var(--soluk)}.srl i{grid-column:1/-1;position:relative;height:5px;border-radius:9px;margin-top:6px;background:linear-gradient(90deg,var(--ton),color-mix(in srgb,var(--ana) 55%,var(--yuzey)))}.srl u{position:absolute;top:-4px;width:13px;height:13px;margin-left:-6.5px;border-radius:50%;background:var(--ana);border:2.5px solid var(--yuzey);box-shadow:0 0 0 1px var(--ana)}
.kys{display:grid;gap:13px}.kys div{display:grid;grid-template-columns:1fr auto;gap:0 10px}.kys span{color:var(--soluk);font-size:12.5px}.kys b{font-size:14px;font-variant-numeric:tabular-nums}.kys i{grid-column:1/-1;position:relative;height:10px;border-radius:4px;background:var(--ton);margin:5px 0 4px}.kys u{display:block;height:100%;border-radius:4px;background:var(--ana)}.kys s{position:absolute;top:-3px;bottom:-3px;width:2px;background:var(--metin)}.kys small{grid-column:1/-1;font-size:11.5px;color:var(--soluk)}
.p-gorsel{display:block;width:calc(100% + 16px);max-width:none;margin:-8px -8px 0;height:var(--pgh,158px);object-fit:cover;border-radius:max(4px,calc(var(--pk) - 8px));background:var(--ton)}.p-gorsel:not([src]),.p-kapak img:not([src]){display:none}
.p-kapak{position:relative;margin:-16px -16px 0;height:var(--pgh,158px);overflow:hidden;color:#fff;background:${DAG} center/cover,linear-gradient(135deg,color-mix(in srgb,var(--ana) 86%,#fff),color-mix(in srgb,var(--ana) 72%,#000))}.p-kapak img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.p-kapak:after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 30%,rgb(6 12 24/.74))}.p-kapak figcaption{position:absolute;z-index:1;left:16px;right:16px;bottom:13px}.p-kapak h3{font-size:22px;line-height:1.15;letter-spacing:-.02em;text-shadow:0 1px 8px rgb(0 0 0/.35)}.p-kapak p{opacity:.92}
.p-eylem{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px}.p-eylem a{display:flex;align-items:center;justify-content:center;gap:7px;min-height:40px;border-radius:13px;background:var(--ton);color:var(--anay);font-weight:600;text-decoration:none;font-size:12.5px;padding:6px}.p-eylem a:first-child{background:var(--ana);color:var(--ustana)}.p-eylem a:hover,.p-dugme:hover{filter:brightness(.95)}.p-eylem svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;flex:none}
.p-dugme{display:block;text-align:center;background:var(--ana);color:var(--ustana);text-decoration:none;border-radius:11px;padding:10px 12px;font-weight:600}.p-metin{line-height:1.55}
a{color:var(--anay)}img{max-width:100%}`;
const popIst=(src,a)=>{const K=katmanAl(src),t=K._ist?.v===K.v&&K._ist.k===K._k?K._ist:K._ist={v:K.v,k:K._k,a:{}};return t.a[a]??=(()=>{const d=(K._k||[]).map(r=>r[a]).filter(Number.isFinite).sort((x,y)=>y-x);return{d,en:d[0]??0,az:d.at(-1)??0,ort:d.length?d.reduce((x,y)=>x+y,0)/d.length:0};})();};
const POPSVG={yol:"M12 3l9 9-9 9-9-9zM9 14v-3h5M12.500 9l2 2-2 2",web:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",tel:"M6 3h3l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z"};
function popGiydir(e,app,src,ek){
  const t={...popupStil(app,src),...ek},y=e.style,koy1=(k,v)=>v==null||v===""?y.removeProperty(k):y.setProperty(k,v);
  for(const k of["ana","yuzey","metin"])koy1("--"+k,t[k]);koy1("--ustana",t.ana&&(acikmi(t.ana)?"#10151d":"#fff"));koy1("--cizgi",(t.yuzey||t.metin)&&"color-mix(in srgb,var(--metin) 16%,var(--yuzey))");
  koy1("--pk",(t.kose??12)+"px");koy1("--pen",(t.en||290)+"px");koy1("--pyazi",t.yazi&&`"${t.yazi}",serif`);koy1("--pzemin",t.cam?"color-mix(in srgb,var(--yuzey) 72%,transparent)":null);
  e.dataset.golge=t.golge??"orta";e.dataset.kenar=t.kenar||"";e.dataset.cam=t.cam?"1":"";
}
function popupCiz(kod,k,app,src,ek){
  const e=h("div",{class:"popic"}),s=e.attachShadow({mode:"open"});popGiydir(e,app,src,ek);
  s.innerHTML=`<style>${POPUP_CSS}</style><div class="kok">${temiz(doldur(kod,k))}</div>`;
  const her=(sec,f)=>s.querySelectorAll(sec).forEach(f),al=c=>(c.dataset.alanlar||c.dataset.alan||"").split(",").map(x=>x.trim()).filter(x=>typeof k[x]==="number"),bir=(a,b,v)=>Math.max(0,Math.min(100,b>a?(v-a)/(b-a)*100:100)),ada=x=>esc(alanAdi(app,src,x));
  her(".p-cubuk",c=>{c.className="cb";c.innerHTML=al(c).map(x=>`<span>${ada(x)}</span><b>${esc(tr(k[x]))}</b><i><u style="width:${Math.max(2,bir(0,Math.max(Math.abs(popIst(src,x).en),Math.abs(popIst(src,x).az)),Math.abs(k[x])))}%"></u></i>`).join("");});
  her(".p-halka",c=>{const x=al(c)[0],b=c.querySelector("b")?.innerHTML||"",y=c.querySelector("span")?.innerHTML||"",i=x&&popIst(src,x),o=x?bir(Math.min(0,i.az),i.en,k[x]):0,L=2*Math.PI*44;c.className="hlk";c.innerHTML=`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/><circle cx="50" cy="50" r="44" stroke-dasharray="${Math.max(.1,o/100*L)} ${L}"/></svg><div><b>${b}</b>${x?`<small>${i.d.indexOf(k[x])+1}. / ${i.d.length}</small>`:""}</div>${y?`<span>${y}</span>`:""}`;});
  her(".p-sira",c=>{c.className="srl";c.innerHTML=al(c).map(x=>{const i=popIst(src,x),n=i.d.indexOf(k[x])+1,o=i.d.length>1?(i.d.length-n)/(i.d.length-1)*100:100;return`<div><span>${ada(x)} sıralaması</span><b>${n}. <small>/ ${i.d.length}</small></b><i><u style="left:calc(6px + ${o/100} * (100% - 12px))"></u></i></div>`;}).join("");});
  her(".p-kiyas",c=>{c.className="kys";c.innerHTML=al(c).map(x=>{const i=popIst(src,x),t=Math.min(0,i.az),u=Math.max(i.ort*2.500,k[x],1e-9),f=i.ort>0&&t===0?k[x]/i.ort:null;return`<div><span>${ada(x)}</span><b>${esc(tr(k[x]))}</b><i><u style="width:${bir(t,u,k[x])}%"></u><s style="left:${bir(t,u,i.ort)}%"></s></i><small>${f==null?`Ortalama ${esc(tr(i.ort))}`:f>=2?`Ortalamanın ${esc(tr(f,1))} katı`:Math.abs(f-1)<.01?"Ortalamaya eşit":`Ortalamanın %${esc(tr(Math.abs(f-1)*100,0))} ${f>1?"üstünde":"altında"}`}</small></div>`;}).join("");});
  her(".p-ust[data-stil=simge]",c=>c.prepend(h("span",{class:"hrf","aria-hidden":"true"},(c.querySelector("h3")?.textContent.trim()[0]||"").toLocaleUpperCase("tr"))));
  her(".p-eylem a",a=>{const d=a.getAttribute("href")||"";if(!d||/^tel:$/.test(d)||/destination=$/.test(d))return a.remove();a.insertAdjacentHTML("afterbegin",`<svg viewBox="0 0 24 24"><path d="${POPSVG[a.dataset.is]||POPSVG.web}"/></svg>`);});her(".p-eylem:empty",x=>x.remove());
  her("dl dt",x=>{const y=x.nextElementSibling;if(y?.tagName==="DD"&&!y.textContent.trim()&&!y.firstElementChild){y.remove();x.remove();}});her(".p-rozet span",x=>{if(!x.textContent.trim())x.remove();});her("img",x=>x.addEventListener("error",()=>x.removeAttribute("src")));
  const ilk=s.querySelector(".kok").firstElementChild;e.dataset.ust=ilk?.dataset?.stil==="bant"?"bant":ilk?.className==="p-kapak"||ilk?.className==="p-gorsel"&&ilk.hasAttribute("src")?"gorsel":"";
  return e;
}
const alanAdi=(app,src,a)=>veriAl(app,src).adlar?.[a]||alanlar(src)[a]?.ad||a;

const ALTLIK={yok:"Yok",positron:"Açık gri",bright:"Renkli",liberty:"Ayrıntılı",dark:"Koyu"};
const altlikSakla={};
const altlikAl=ad=>altlikSakla[ad]??=fetch("https://tiles.openfreemap.org/styles/"+ad).then(r=>{if(!r.ok)throw Error(r.status);return r.json();}).catch(e=>{delete altlikSakla[ad];throw e;});
const kucukHarita=id=>`<img class="kh" alt="" src="${resimYolu("kucuk/"+id)}">`;
const metreZum=o=>Math.log2(279541132.014/o);
const zumAralik=o=>{if(!o)return{};const r={};if(o[0]>0)r.minzoom=Math.max(0,Math.min(24,metreZum(o[0])));if(o[1]>0)r.maxzoom=Math.max(0,Math.min(24,metreZum(o[1])));return r;};
const metre=v=>typeof v==="object";
function secmeli(cift){const ilk=JSON.stringify(cift[0][1]);if(cift.every(c=>JSON.stringify(c[1])===ilk))return cift[0][1];return["match",["get","_s"],...cift.slice(0,-1).flat(),cift.at(-1)[1]];}
function boyutlu(cift,ek){
  if(!cift.some(c=>metre(c[1]))){const v=secmeli(cift);return ek?ek(v):v;}
  const z=n=>secmeli(cift.map(([i,v])=>[i,metre(v)?v.m*2**n/78271.517:v]));return["interpolate",["exponential",2],["zoom"],0,z(0),24,z(24)];
}
const soluk=o=>["case",["boolean",["feature-state","dis"],false],.12*o,o];
function katmanStil(L,K,geo){
  const src="k_"+L.id,out={src,geo:null,nok:null,kat:[],etk:[],res:{}},P=K.kayit,oz=[],nk=[];
  P.forEach((r,i)=>{const s=L.sinif[i],g=K._g?.[i],yazi=L.etiket?.[i];if(!g||s==null&&yazi==null)return;
    const p={_s:L.coklu?`,${(s||[]).join()},`:s??-1};if(L.boy?.[i]!=null)p._b=L.boy[i];if(L.renk?.[i])p._r=L.renk[i];
    if(yazi!=null){p._e=yazi;p._k=L.etiketNo[i];}
    oz.push({type:"Feature",id:r.id,geometry:g,properties:p});if(yazi!=null&&r.c)nk.push({type:"Feature",id:r.id,geometry:{type:"Point",coordinates:r.c},properties:{_e:yazi,_k:p._k}});});
  out.geo={type:"FeatureCollection",features:oz};out.nok={type:"FeatureCollection",features:nk};
  const n=Math.max(0,...L.siniflar.map(s=>s.parca.length)),ar=zumAralik(L.olcek);
  for(let j=0;j<n;j++){
    const gr=new Map();
    L.siniflar.forEach((s,i)=>{const p=s.parca[j];if(!p)return;const k=[p.t,(p.kesik||[]).join(),(s.olcek||[]).join(),L.coklu?i:""].join("|");if(!gr.has(k))gr.set(k,[]);gr.get(k).push([i,p,s]);});
    for(const u of gr.values()){
      const t=u[0][1].t,al=f=>u.map(([i,p])=>[i,f(p)]),id=`${src}-${j}-${out.kat.length}`,sz=u[0][2].olcek?zumAralik(u[0][2].olcek):{};
      const y={id,source:src,...ar,...sz,filter:L.coklu?["in",`,${u[0][0]},`,["get","_s"]]:["in",["get","_s"],["literal",u.map(x=>x[0])]]},op=soluk(L.opaklik??1);
      const rk=secmeli(al(p=>p.renk)),renk=L.renk&&j===0?["case",["has","_r"],["to-color",["get","_r"]],["to-color",rk]]:rk,bk=v=>L.boy&&j===0?["coalesce",["get","_b"],v]:v;
      if(t==="fill")Object.assign(y,{type:"fill",paint:{"fill-color":renk,"fill-opacity":op}});
      if(t==="line"){Object.assign(y,{type:"line",layout:{"line-join":"round","line-cap":u[0][1].kesik?"butt":"round"},paint:{"line-color":renk,"line-width":boyutlu(al(p=>p.gen),geo==="Çizgi"?bk:null),"line-opacity":op}});if(u[0][1].kesik?.length)y.paint["line-dasharray"]=u[0][1].kesik;}
      if(t==="circle"){const ic=boyutlu(al(p=>p.boy),bk),kl=boyutlu(al(p=>p.gen));Object.assign(y,{type:"circle",layout:{"circle-sort-key":["-",0,["coalesce",["get","_b"],0]]},paint:{"circle-color":renk,"circle-radius":["max",.5,["-",["/",ic,2],["/",kl,2]]],"circle-stroke-width":kl,"circle-stroke-color":secmeli(al(p=>p.cizgi)),"circle-opacity":op,"circle-stroke-opacity":op}});}
      if(t==="ikon"){u.forEach(([i,p])=>out.res[`${src}-${i}`]=p.resim);Object.assign(y,{type:"symbol",layout:{"icon-image":secmeli(u.map(([i])=>[i,`${src}-${i}`])),"icon-size":L.boy?["/",["coalesce",["get","_b"],u[0][1].boy],u[0][1].boy]:1,"icon-allow-overlap":true,"icon-ignore-placement":true},paint:{"icon-opacity":op}});}
      out.kat.push(y);
    }
  }
  return out;
}
function etiketStil(L,geo,altlik){
  const cz=geo==="Çizgi",nk=geo==="Nokta";
  return(L.etiketler||[]).map((e,i)=>({id:`k_${L.id}-e${i}`,type:"symbol",source:cz?"k_"+L.id:"k_"+L.id+"_n",filter:["all",["has","_e"],["==",["get","_k"],i]],...zumAralik(e.olcek||L.olcek),
    layout:{"text-field":["get","_e"],"text-size":e.boy,"text-font":[altlik?(e.kalin?"Noto Sans Bold":"Noto Sans Regular"):e.aile+(e.kalin?" Bold":"")],"symbol-placement":cz?"line":"point","text-max-width":9,"text-padding":2,...(nk?{"text-variable-anchor":["top","bottom","left","right"],"text-radial-offset":.7}:{})},
    paint:{"text-color":e.renk,"text-opacity":soluk(1),...(e.hale?{"text-halo-color":e.hale.renk,"text-halo-width":Math.min(e.hale.gen,e.boy/4)}:{})}}));
}
const resimYukle=u=>new Promise(r=>{const i=new Image();i.onload=()=>{const c=document.createElement("canvas");c.width=i.width;c.height=i.height;const x=c.getContext("2d");x.drawImage(i,0,0);r(x.getImageData(0,0,c.width,c.height));};i.onerror=()=>r(null);i.src=u;});
function haritaDurum(id){const t=HARITA[id];if(!t)return"yok";const c=t.cizim;if(!c)return t.hata||"okunuyor";for(const s of vektorler(id)){const k=KATMAN[s];k.kayit;if(!k._k)return k.hata||"okunuyor";}return"";}
const aracAl=a=>a.araclar??["yakin","ilk"];
const haritaImza=(w,ctx)=>{const a=w.ayar,t=HARITA[a.harita];return JSON.stringify([a.harita,a.arac,a.araclar,a.etiket,a.tekerlek,ctx.rt.altlik[w.id]??a.altlik,a.gorunum,a.zumEnk,a.zumEnb,ctx.kucuk,ctx.canli,ctx.app.tema,PROJE.surum,t?.v,haritaDurum(a.harita),...vektorler(a.harita).map(s=>KATMAN[s].v)]);};
const YER_R=6371008.8,rad=x=>x*Math.PI/180;
const yolBoy=n=>{let t=0;for(let i=1;i<n.length;i++){const[a,b]=n[i-1],[c,d]=n[i],p=Math.sin(rad(d-b)/2)**2+Math.cos(rad(b))*Math.cos(rad(d))*Math.sin(rad(c-a)/2)**2;t+=2*YER_R*Math.asin(Math.min(1,Math.sqrt(p)));}return t;};
const kureAlan=n=>{let t=0;for(let i=0;i<n.length;i++){const[a,b]=n[i],[c,d]=n[(i+1)%n.length];t+=rad(c-a)*(2+Math.sin(rad(b))+Math.sin(rad(d)));}return Math.abs(t*YER_R*YER_R/2);};
const boyYaz=m=>m>=1e3?tr(m/1e3,m>=1e5||m%1e3===0?0:2)+" km":tr(m,m<100?1:0)+" m",alanYazi=m=>m>=1e6?tr(m/1e6,m>=1e8?0:2)+" km²":m>=1e4?tr(m/1e4,2)+" ha":tr(m,0)+" m²";
function haritaCiz(el,w,ctx){
  const a=w.ayar,t=HARITA[a.harita];
  if(!t){el.append(bosluk("harita",a.harita?"Bağlı harita projede yok":"Harita bağlı değil","Harita seç","haritaSec"));return;}
  if(ctx.kucuk){el.append(h("div",{class:"hrt kck",html:kucukHarita(a.harita)}));return;}
  const dr=haritaDurum(a.harita);if(dr){el.append(bosluk("harita",dr==="okunuyor"?window.SITE?"Harita yükleniyor":"Harita QGIS'ten okunuyor":dr));return;}
  const rt=ctx.rt,arc=aracAl(a),kut=h("div",{class:"hrt"}),tuv=h("div",{class:"htv"}),pop=h("div",{class:"pop",hidden:true,role:"dialog","aria-label":"Kayıt bilgisi"}),ipu=h("div",{class:"hip",hidden:true});
  kut.append(tuv,ipu,pop);el.append(kut);
  let map=null,bitti=false,acik=null,dis={},secili={},hazir=false,kip=null,tikF=null,esli=false,saydamYaz="",altYeni=null;
  const son=[],kaynakYazi=[...new Set([...t.cizim.map(L=>L.kaynak),...t.cizim.map(L=>L.tur==="karo"&&!L.kaynak&&/openstreetmap\.org/.test(L.url)?"© OpenStreetMap":"")].filter(Boolean))];
  const olcu=()=>{const b=kut.getBoundingClientRect();return[b,b.width/kut.clientWidth||1];};
  const sinir=k=>{const b=k.filter(r=>r.b).map(r=>r.b);return b.length?b.reduce((p,q)=>[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[2],q[2]),Math.max(p[3],q[3])]):null;};
  const sigdir=(b,ani,pay=.05,enz=15)=>{const g=kut.clientWidth,y=kut.clientHeight;map.fitBounds([[b[0],b[1]],[b[2],b[3]]],{padding:Math.round(Math.min(g,y)*pay),maxZoom:Math.min(enz,a.zumEnb||15),duration:ani?500:0});};
  const ilk=ani=>{if(!map)return;if(a.gorunum?.m){const g=a.gorunum;map.easeTo({center:g.m,zoom:g.z+Math.log2(Math.min(kut.clientWidth/g.w,kut.clientHeight/g.h)),duration:ani?500:0});}else sigdir(t.sinir,ani);};
  const git=(s,id)=>{if(!map||!vektorler(a.harita).includes(kok1(s)))return;const ids=new Set(id),k=katmanAl(s).kayit.filter(r=>ids.has(r.id)),b=sinir(k);if(!b)return ilk(true);const nk=b[2]-b[0]<1e-6&&b[3]-b[1]<1e-6;sigdir(b,true,.22,nk?Math.min(15,Math.max(map.getZoom(),(map.cameraForBounds([[t.sinir[0],t.sinir[1]],[t.sinir[2],t.sinir[3]]])?.zoom??8)+3)):15);};
  function yerPop(){
    if(!acik||pop.hidden)return;const W0=kut.clientWidth,H0=kut.clientHeight,sbt=a.popupYer&&a.popupYer!=="kayit"||W0<480;
    pop.className="pop"+(pop.dataset.ust?" u-"+pop.dataset.ust:"")+(sbt?" "+(W0<480?"alt":a.popupYer):"");
    if(sbt){pop.style.left=pop.style.top="";return;}
    const p=map.project(acik.r.c),pw=pop.offsetWidth,ph=pop.offsetHeight,[kb,o]=olcu(),sx=v=>Math.max(6,Math.min(W0-pw-6,v)),sy=v=>Math.max(6,Math.min(H0-ph-6,v));
    const en=el.closest(".wk"),kok=el.closest(".sahne"),dolu=[...(kok?.querySelectorAll(".wk,.cbp")||[])].filter(x=>x!==en&&!x.hidden).map(x=>x.getBoundingClientRect()).map(r=>[(r.left-kb.left)/o,(r.top-kb.top)/o,(r.right-kb.left)/o,(r.bottom-kb.top)/o]);
    const ort=(x,y,r)=>Math.max(0,Math.min(x+pw,r[2])-Math.max(x,r[0]))*Math.max(0,Math.min(y+ph,r[3])-Math.max(y,r[1]));
    const yer=[[p.x-pw/2,p.y-ph-14],[p.x-pw/2,p.y+14],[p.x+16,p.y-ph/2],[p.x-pw-16,p.y-ph/2],[p.x+16,p.y-20],[p.x+16,p.y-ph+70]].map(([x,y],i)=>{const a=sx(x),b=sy(y);return[a,b,dolu.reduce((t,r)=>t+ort(a,b,r),0)+(Math.abs(a-x)*ph+Math.abs(b-y)*pw)*.5+i];}).sort((a,b)=>a[2]-b[2])[0];
    pop.style.left=yer[0]+"px";pop.style.top=yer[1]+"px";
  }
  function popAc(s,r){
    const ac=r&&a.popup!==false&&!(rt.popkapali[w.id]||[]).includes(s),kod=ac?popupKod(ctx.app,s):"",im=ac?s+"/"+r.id+"/"+kod+JSON.stringify([veriAl(ctx.app,s).adlar,ctx.app.popstil?.[s]]):"";if(im===pop._im)return;pop._im=im;
    acik=ac&&r.c&&kod.trim()?{s,r}:null;pop.hidden=!acik;if(!acik)return;
    const ic=popupCiz(kod,r,ctx.app,s);popGiydir(pop,ctx.app,s);pop.dataset.ust=ic.dataset.ust;
    pop.replaceChildren(h("button",{type:"button",class:"pk",title:"Kapat","aria-label":"Kapat",onclick:()=>sec(ctx,w,s,null)},ikon("kapat",14)),ic);yerPop();
  }
  const kn={},ops={};
  function guncel(){
    if(!hazir)return;const kp=kapaliAl(ctx,w),ek=rt.etkapali[w.id]||[],sy=rt.saydam[w.id]||{};
    for(const L of t.cizim)for(const id of kn[L.id]||[]){const e=/-e\d+$/.test(id),g=!kp.includes(L.id)&&(!e||a.etiket!==false&&!ek.includes(L.id))?"visible":"none";if(map.getLayoutProperty(id,"visibility")!==g)map.setLayoutProperty(id,"visibility",g);}
    const si=JSON.stringify(sy);if(si!==saydamYaz){saydamYaz=si;for(const L of t.cizim)for(const id of kn[L.id]||[])for(const[p,v]of ops[id]||[]){const f=sy[L.id]??1;map.setPaintProperty(id,p,f===1?v:typeof v==="number"?v*f:["*",f,v]);}}
    let ac=null;
    for(const L of t.cizim)if(L.tur==="vektor"&&KATMAN[L.id]){
      const K=KATMAN[L.id],gk=kayitlar(ctx,L.id,w.id),v=gk.length===K._k.length?null:new Set(gk.map(r=>r.id)),yeni=new Set(v?K._k.filter(r=>!v.has(r.id)).map(r=>r.id):[]),eski=dis[L.id]||new Set(),sk=["k_"+L.id,"k_"+L.id+"_n"];
      for(const s of sk){for(const i of eski)if(!yeni.has(i))map.setFeatureState({source:s,id:i},{dis:false});for(const i of yeni)if(!eski.has(i))map.setFeatureState({source:s,id:i},{dis:true});}dis[L.id]=yeni;
      const sc=new Set((rt.sec[L.id]||[]).filter(i=>!yeni.has(i)&&!kp.includes(L.id))),es=secili[L.id]||new Set();for(const i of es)if(!sc.has(i))map.setFeatureState({source:sk[0],id:i},{sec:false});for(const i of sc)if(!es.has(i))map.setFeatureState({source:sk[0],id:i},{sec:true});secili[L.id]=sc;
      if(sc.size===1&&(!ac||L.id===rt.sonSec)){const i=[...sc][0],n=K._k.findIndex(r=>r.id===i);if(L.sinif[n]!=null)ac=[L.id,K._k[n]];}
    }
    popAc(ac?.[0],ac?.[1]);
  }
  const oynadi=()=>{if(!map)return;const b=map.getBounds();rt.sinir[w.id]=[b.getWest(),b.getSouth(),b.getEast(),b.getNorth()];for(const f of[...rt.oynat])f();};
  async function kur(){
    const st={version:8,sources:{},layers:[]},an=rt.altlik[w.id]??a.altlik;let alt=null;
    if(an&&an!=="yok")try{alt=await altlikAl(an);Object.assign(st,{glyphs:alt.glyphs,sprite:alt.sprite,sources:{...alt.sources},layers:[...alt.layers]});}catch{bildirim("Altlık harita alınamadı, internet bağlantısını kontrol et");}
    const etk=[],res={},sec1=[],gor=["case",["boolean",["feature-state","sec"],false],1,0];
    for(const L of[...t.cizim].reverse()){
      kn[L.id]=[];const id="k_"+L.id,ar=zumAralik(L.olcek);
      if(L.tur==="karo"){st.sources[id]={type:"raster",tiles:[L.url],tileSize:256,minzoom:L.enk,maxzoom:L.enb};st.layers.push({id,type:"raster",source:id,...ar,paint:{"raster-opacity":L.opaklik??1}});kn[L.id].push(id);continue;}
      if(L.tur==="resim"){const[b,g,d,k]=L.kose;st.sources[id]={type:"image",url:resimYolu(`resim/${a.harita}/${L.id}`),coordinates:[[b,k],[d,k],[d,g],[b,g]]};st.layers.push({id,type:"raster",source:id,...ar,paint:{"raster-fade-duration":0,"raster-opacity":1}});kn[L.id].push(id);continue;}
      const K=KATMAN[L.id];if(!K)continue;const o=katmanStil(L,K,K.geo);Object.assign(res,o.res);
      st.sources[id]={type:"geojson",data:o.geo,tolerance:.3};st.sources[id+"_n"]={type:"geojson",data:o.nok};
      st.layers.push(...o.kat);const e=etiketStil(L,K.geo,!!alt);etk.push(...e);kn[L.id].push(...o.kat.map(x=>x.id),...e.map(x=>x.id));
      const enb=Math.max(6,...L.siniflar.flatMap(s=>s.parca.map(p=>typeof p.boy==="number"?p.boy:0)));
      sec1.push(K.geo==="Nokta"?{id:id+"-sec",type:"circle",source:id,paint:{"circle-color":"rgba(0,0,0,0)","circle-radius":["+",["/",["coalesce",["get","_b"],enb],2],3],"circle-stroke-width":3,"circle-stroke-opacity":gor,"circle-stroke-color":ctx.app.tema.ana}}:{id:id+"-sec",type:"line",source:id,layout:{"line-join":"round"},paint:{"line-color":ctx.app.tema.metin,"line-width":3,"line-opacity":gor}});
    }
    st.layers.push(...sec1,...etk);for(const l of st.layers)if(l.id.startsWith("k_"))ops[l.id]=Object.entries(l.paint||{}).filter(([p])=>/opacity$/.test(p));
    const rs=Object.entries(res),rv=await Promise.all(rs.map(x=>resimYukle(x[1])));if(bitti)return;
    const bak=rt.bak[w.id];
    try{map=new maplibregl.Map({container:tuv,style:st,attributionControl:false,dragRotate:false,pitchWithRotate:false,touchPitch:false,maxPitch:0,fadeDuration:150,scrollZoom:a.tekerlek!==false,cooperativeGestures:a.tekerlek===false&&ctx.canli&&matchMedia("(pointer:coarse)").matches,minZoom:a.zumEnk||0,maxZoom:Math.max(a.zumEnk||0,a.zumEnb||22),center:bak?.m||[35,39],zoom:bak?.z??5,locale:{"AttributionControl.ToggleAttribution":"Kaynakları göster","CooperativeGesturesHandler.MobileHelpText":"Haritayı iki parmakla kaydır"}});}
    catch(e){el.replaceChildren(bosluk("harita","Tarayıcı haritayı çizemedi (WebGL kapalı)"));return;}
    son.push(()=>{map.remove();map=null;});map.touchZoomRotate.disableRotation();map.keyboard.disableRotation?.();if(!bak)ilk();
    map.addControl(new maplibregl.AttributionControl({compact:kut.clientWidth<560,customAttribution:kaynakYazi}),"bottom-right");
    if(arc.includes("olcek"))map.addControl(new maplibregl.ScaleControl({maxWidth:110,unit:"metric"}),"bottom-left");
    araclar();
    map.on("error",e=>{const m=String(e.error?.message||"");if(m&&!/Failed to fetch|AbortError|404|403|429/.test(m))console.warn(m);});
    map.on("move",()=>{const c=map.getCenter();rt.bak[w.id]={m:[c.lng,c.lat],z:map.getZoom()};yerPop();if(!esli&&hazir&&(w.eylem||[]).some(e=>e.olay==="gorunum"))eylemYap(ctx,w,"gorunum",{bak:rt.bak[w.id]});});
    map.on("moveend",()=>{oynadi();iz();});map.on("resize",()=>{yerPop();});
    map.once("style.load",()=>rs.forEach(([k],i)=>rv[i]&&map.addImage(k,rv[i],{pixelRatio:2})));
    map.on("load",()=>{hazir=true;kut.dataset.hazir="1";saydamYaz="{}";guncel();ekCiz();oynadi();});
    const tik=t.cizim.filter(L=>L.tur==="vektor").flatMap(L=>(kn[L.id]||[]).filter(x=>!/-e\d+$/.test(x)));
    const gorunen=()=>tik.filter(x=>map.getLayer(x)&&map.getLayoutProperty(x,"visibility")!=="none");
    const bul=p=>{const kt=gorunen();if(!kt.length)return null;for(const y of[0,5]){const f=map.queryRenderedFeatures([[p.x-y,p.y-y],[p.x+y,p.y+y]],{layers:kt}).find(f=>!dis[f.source.slice(2)]?.has(f.id));if(f)return f;}return null;};
    kutuBul=(p,q)=>{const kt=gorunen(),m={};if(kt.length)for(const f of map.queryRenderedFeatures([p,q],{layers:kt})){const s=f.source.slice(2);if(!dis[s]?.has(f.id))(m[s]??=new Set()).add(f.id);}return m;};
    map.on("click",e=>{if(!hazir)return;if(tikF){const f=tikF;tikF=null;map.getCanvas().style.cursor="";return f([e.lngLat.lng,e.lngLat.lat]);}if(kip==="olc")return olcEkle(e.lngLat);const f=bul(e.point),ck=cokluMu(e.originalEvent),vl=vektorler(a.harita);if(f){const s=f.source.slice(2);if(!ck)for(const L of vl)if(L!==s)rt.sec[L]=[];sec(ctx,w,s,f.id,ck);}else if(!ck&&vl.some(s=>(rt.sec[s]||[]).length)){for(const s of vl)rt.sec[s]=[];sec(ctx,w,vl[0],null);}});
    let sn=0;map.on("mousemove",e=>{if(!hazir||performance.now()-sn<50)return;sn=performance.now();if(kip||tikF){ipu.hidden=true;return;}const f=bul(e.point);map.getCanvas().style.cursor=f?"pointer":"";
      const r=a.ipucu&&f&&KATMAN[f.source.slice(2)]?._k.find(x=>x.id===f.id);ipu.hidden=!r;if(r){ipu.textContent=r.ad;const g=ipu.offsetWidth;ipu.style.left=Math.max(4,Math.min(kut.clientWidth-g-4,e.point.x+12))+"px";ipu.style.top=Math.max(4,e.point.y-ipu.offsetHeight-8)+"px";}});
    map.on("mouseout",()=>{ipu.hidden=true;});
  }
  function ekCiz(){
    if(!hazir)return;for(const[ad,c]of Object.entries(rt.cizim[w.id]||{})){const id="x_"+ad,s=map.getSource(id);if(s)s.setData(c.geo);else if(c.geo.features.length){map.addSource(id,{type:"geojson",data:c.geo});c.kat.forEach((k,i)=>map.addLayer({id:id+i,source:id,...k}));}}
  }
  const cizEk=(ad,geo,kat)=>{const o=rt.cizim[w.id]??={};if(!geo&&!o[ad])return;o[ad]={geo:geo||{type:"FeatureCollection",features:[]},kat:kat||o[ad]?.kat||[]};ekCiz();};
  const resim=()=>new Promise((ok,no)=>{const z=setTimeout(()=>no(Error("harita çizilemedi")),6000);map.once("render",()=>{clearTimeout(z);const c=map.getCanvas();ok({url:c.toDataURL("image/png"),oran:c.width/kut.clientWidth,kaynak:(kut.querySelector(".maplibregl-ctrl-attrib-inner")?.textContent||"").replace(/\s*\|\s*MapLibre\s*|MapLibre\s*\|?\s*/g,"").trim()});});map.triggerRepaint();});
  const olcekAl=()=>{const g=kut.clientWidth,b=kut.clientHeight/2,p=map.unproject([0,b]),q=map.unproject([g,b]),m=yolBoy([[p.lng,p.lat],[q.lng,q.lat]])/g;if(!(m>0)||m*g>5e6)return null;const u=m*110,t=10**Math.floor(Math.log10(u)),v=[5,3,2,1].find(x=>x*t<=u)*t;return{px:v/m,ad:v>=1000?tr(v/1000)+" km":tr(v)+" m"};};
  let kutuBul=()=>({}),gec=[],gi=-1,gd=false,isaret=null,olc=[],olcK=null;const dgm={};
  function iz(){
    if(!dgm.geri||gd){gd=false;}else{const b=rt.bak[w.id]||(()=>{const c=map.getCenter();return{m:[c.lng,c.lat],z:map.getZoom()};})(),e=gec[gi];if(!e||Math.abs(e.m[0]-b.m[0])+Math.abs(e.m[1]-b.m[1])>1e-7||Math.abs(e.z-b.z)>1e-3){gec=[...gec.slice(0,gi+1),{m:[...b.m],z:b.z}].slice(-40);gi=gec.length-1;}}
    if(dgm.geri){dgm.geri.disabled=gi<=0;dgm.ileri.disabled=gi>=gec.length-1;}
  }
  const gecGit=y=>{const b=gec[gi+y];if(!b)return;gi+=y;gd=true;map.easeTo({center:b.m,zoom:b.z,duration:350});};
  const nokta=(m,z)=>{if(!map)return;isaret?.remove();isaret=new maplibregl.Marker({color:ctx.app.tema.ana}).setLngLat(m).addTo(map);map.easeTo({center:m,zoom:Math.max(map.getZoom(),z||12),duration:600});};
  function kipSec(k){
    kip=kip===k?null:k;for(const x of["olc","kutu"])dgm[x]?.setAttribute("aria-pressed",String(kip===x));
    kut.querySelector(".hkt")?.remove();map.getCanvas().style.cursor=kip==="olc"?"crosshair":"";kip==="olc"?map.doubleClickZoom.disable():map.doubleClickZoom.enable();
    if(kip!=="olc"){olc=[];olcCiz();}else olcYaz();
    if(kip==="kutu"){
      const kt=h("div",{class:"hkt",onpointerdown:e=>{if(e.button)return;e.preventDefault();kt.setPointerCapture(e.pointerId);const[b,o]=olcu(),n=v=>[(v.clientX-b.left)/o,(v.clientY-b.top)/o],p=n(e),d=h("i",{});kt.append(d);
        const g=v=>{const q=n(v);Object.assign(d.style,{left:Math.min(p[0],q[0])+"px",top:Math.min(p[1],q[1])+"px",width:Math.abs(q[0]-p[0])+"px",height:Math.abs(q[1]-p[1])+"px"});},bt=v=>{kt.removeEventListener("pointermove",g);d.remove();const q=n(v),ck=cokluMu(v),m=kutuBul([Math.min(p[0],q[0]),Math.min(p[1],q[1])],[Math.max(p[0],q[0]),Math.max(p[1],q[1])]),l=Object.keys(m);
          for(const s of vektorler(a.harita)){const y=[...(m[s]||[])];rt.sec[s]=ck?[...new Set([...(rt.sec[s]||[]),...y])]:y;}const s=l[0]||vektorler(a.harita)[0];rt.sonSec=s;eylemYap(ctx,w,"secim",{src:s,id:rt.sec[s]||[]});bildir(ctx);};
        kt.addEventListener("pointermove",g);kt.addEventListener("pointerup",bt,{once:true});}});
      kut.append(kt);
    }
  }
  const olcVeri=()=>({type:"FeatureCollection",features:[...(olc.length>2?[{type:"Feature",properties:{},geometry:{type:"Polygon",coordinates:[[...olc,olc[0]]]}}]:[]),...(olc.length>1?[{type:"Feature",properties:{},geometry:{type:"LineString",coordinates:olc}}]:[]),...olc.map(p=>({type:"Feature",properties:{},geometry:{type:"Point",coordinates:p}}))]});
  function olcCiz(){
    if(!map)return;const s=map.getSource("olc_");if(s)s.setData(olcVeri());else if(olc.length){const r=ctx.app.tema.ana;map.addSource("olc_",{type:"geojson",data:olcVeri()});
      map.addLayer({id:"olc_a",type:"fill",source:"olc_",filter:["==",["geometry-type"],"Polygon"],paint:{"fill-color":r,"fill-opacity":.14}});map.addLayer({id:"olc_l",type:"line",source:"olc_",filter:["==",["geometry-type"],"LineString"],paint:{"line-color":r,"line-width":2.5}});map.addLayer({id:"olc_n",type:"circle",source:"olc_",filter:["==",["geometry-type"],"Point"],paint:{"circle-color":"#fff","circle-radius":4.5,"circle-stroke-color":r,"circle-stroke-width":2.5}});}
    olcYaz();
  }
  function olcYaz(){
    if(kip!=="olc"){olcK?.remove();olcK=null;return;}
    if(!olcK){olcK=h("div",{class:"hol",role:"status"});kut.append(olcK);}
    olcK.replaceChildren(olc.length<2?h("p",{},olc.length?"İkinci noktaya bas":"Ölçmek için haritada noktalara bas"):h("dl",{},h("dt",{},"Uzunluk"),h("dd",{},boyYaz(yolBoy(olc))),olc.length>2&&[h("dt",{},"Çevre"),h("dd",{},boyYaz(yolBoy([...olc,olc[0]]))),h("dt",{},"Alan"),h("dd",{},alanYazi(kureAlan(olc)))]),h("div",{},olc.length>0&&h("button",{type:"button",class:"szg",onclick:()=>{olc.pop();olcCiz();}},"Son noktayı sil"),olc.length>0&&h("button",{type:"button",class:"szg",onclick:()=>{olc=[];olcCiz();}},"Temizle"),h("button",{type:"button",class:"szg",onclick:()=>kipSec("olc")},"Bitir")));
  }
  const olcEkle=p=>{const n=[p.lng,p.lat],s=olc.at(-1);if(s&&Math.abs(s[0]-n[0])+Math.abs(s[1]-n[1])<1e-9)return;olc.push(n);olcCiz();};
  function araclar(){
    const d=(k,i,ad,f,bas)=>dgm[k]=h("button",{type:"button",title:ad,"aria-label":ad,"aria-pressed":bas?"false":null,onclick:f},ikon(i,17)),g=(...x)=>x.some(Boolean)&&h("div",{class:"htg"},x),v=k=>arc.includes(k);
    const s=[g(v("yakin")&&d("arti","ekle","Yakınlaştır",()=>map.zoomIn()),v("yakin")&&d("eksi","eksi","Uzaklaştır",()=>map.zoomOut()),v("ilk")&&d("ilk","ev","Başlangıç görünümü",()=>ilk(true))),
      g(v("gecmis")&&d("geri","ok","Önceki görünüm",()=>gecGit(-1)),v("gecmis")&&d("ileri","sagok","Sonraki görünüm",()=>gecGit(1))),
      g(v("kutu")&&d("kutu","secim","Dikdörtgenle seç",()=>kipSec("kutu"),true),v("olc")&&d("olc","cetvel","Uzunluk ve alan ölç",()=>kipSec("olc"),true),v("altlik")&&d("altlik","katman","Altlık haritayı değiştir",e=>{const an=rt.altlik[w.id]??a.altlik??"yok",m=acilir(e.currentTarget,Object.entries(ALTLIK).map(([k,ad])=>h("button",{type:"button","aria-pressed":String(k===an),onclick:()=>{m.remove();rt.altlik[w.id]=k;el._sil();el.replaceChildren();haritaCiz(el,w,ctx);const wk=el.closest(".wk");if(wk)wk._an=haritaImza(w,ctx);}},ad)));}),
        v("konum")&&d("konum","konum","Konumumu göster",()=>{if(!navigator.geolocation)return bildirim("Bu tarayıcı konum vermiyor");navigator.geolocation.getCurrentPosition(p=>nokta([p.coords.longitude,p.coords.latitude],14),()=>bildirim("Konum alınamadı, tarayıcının konum iznini kontrol et"),{timeout:10000});}),
        v("tam")&&d("tam","tam","Tam ekran",()=>{document.fullscreenElement?document.exitFullscreen():kut.requestFullscreen?.().catch(()=>bildirim("Tarayıcı tam ekrana izin vermedi"));}))].filter(Boolean);
    if(s.length)kut.append(h("div",{class:"hta "+(a.arac||"sag-alt")},s));if(dgm.geri)dgm.geri.disabled=dgm.ileri.disabled=true;
  }
  rt.harita[w.id]={git,nokta,ciz:cizEk,resim,olcek:()=>map&&olcekAl(),sigdir:b=>map&&sigdir(b,true,.14,17),popGizle:()=>{pop.hidden=true;},tikAl:f=>{tikF=f||null;if(f)pop.hidden=true;if(map)map.getCanvas().style.cursor=f?"crosshair":"";},gorunumeGit:g=>map?.easeTo({center:g.m,zoom:g.z+Math.log2(Math.min(kut.clientWidth/(g.w||kut.clientWidth),kut.clientHeight/(g.h||kut.clientHeight))),duration:700}),ilk:()=>ilk(true),tazele:guncel,isaretSil:()=>{isaret?.remove();isaret=null;},esle:b=>{if(!map||esli)return;esli=true;map.jumpTo({center:b.m,zoom:b.z});esli=false;},gorunum:()=>{const c=map.getCenter();return{m:[+c.lng.toFixed(5),+c.lat.toFixed(5)],z:+map.getZoom().toFixed(2),w:kut.clientWidth,h:kut.clientHeight};},src:anaKatman(a.harita),get map(){return map;}};
  el._sil=()=>{bitti=true;son.forEach(f=>f());son.length=0;hazir=false;delete rt.sinir[w.id];};
  el._guncel=guncel;kur();
}
const HARITA_FORM=[{t:"harita"},{t:"baslangic"},
{t:"grup",ad:"Araçlar",acik:true,ic:[{k:"araclar",t:"coklu",ad:"Haritadaki araçlar",v:["yakin","ilk"],o:[["yakin","Yakınlaştır, uzaklaştır"],["ilk","Başlangıç görünümü"],["gecmis","Önceki ve sonraki görünüm"],["kutu","Dikdörtgenle seçim"],["olc","Uzunluk ve alan ölçme"],["altlik","Altlık harita değiştirme"],["konum","Konumumu göster"],["tam","Tam ekran"],["olcek","Ölçek çubuğu"]]},{k:"arac",t:"sec",ad:"Araçların yeri",o:[["sag-alt","Sağ alt"],["sag-ust","Sağ üst"],["sol-ust","Sol üst"],["sol-alt","Sol alt"]]}]},
{t:"grup",ad:"Görünüm",ic:[{k:"altlik",t:"sec",ad:"Altlık harita",o:Object.entries(ALTLIK)},{k:"etiket",t:"ac",ad:"Etiketler",v:true},{k:"ipucu",t:"ac",ad:"Üzerine gelince adını göster"},{k:"kapali",t:"katmanlar",ad:"Açılışta görünen katmanlar",ters:true,kendi:true}]},
{t:"grup",ad:"Hareket",ic:[{k:"tekerlek",t:"ac",ad:"Tekerlekle ve tek parmakla hareket",v:true},{k:"zumEnk",t:"sayi",ad:"En uzak yakınlık (0-22)",min:0,max:22,bosluk:"Sınır yok"},{k:"zumEnb",t:"sayi",ad:"En yakın yakınlık (0-22)",min:0,max:22,bosluk:"Sınır yok"}]},
{t:"grup",ad:"Pop-up",acik:true,ic:[{k:"popup",t:"ac",ad:"Pop-up",v:true},{k:"popupYer",t:"sec",ad:"Pop-up yeri",o:[["kayit","Kaydın yanında"],["ust-sag","Sağ üstte sabit"],["ust-sol","Sol üstte sabit"]],iste:a=>a.popup!==false},{t:"popupDuzenle"}]}];
const mKatman=(m,a)=>haritaKatman(m.ayar.harita).filter(([id])=>!(a.gizle||[]).includes(id));
function katmanCiz(el,w,ctx){const acik=new Set();let q="";
  const gir=h("input",{type:"search",placeholder:"Katman ara","aria-label":"Katman ara",oninput:()=>{q=duzYazi(gir.value.trim());el._guncel();gir.focus();}}),kutu=h("label",{class:"wara"},ikon("arama",15),gir);
  canli(el,()=>{
    const a=w.ayar,arc=a.araclar??["yakin","saydam","lejant"],m=hedefHarita(ctx,a);if(!m)return el.replaceChildren(bosluk("katman","Bağlı harita yok"));
    const rt=ctx.rt,kp=kapaliAl(ctx,m),tum=mKatman(m,a),l=tum.filter(x=>duzYazi(x[1]).includes(q)),yaz=k=>{rt.kapali[m.id]=k;bildir(ctx);},hep=tum.every(x=>!kp.includes(x[0]));
    const odak=document.activeElement===gir;
    const degis=(nes,id)=>{const e=rt[nes][m.id]||[];rt[nes][m.id]=e.includes(id)?e.filter(x=>x!==id):[...e,id];bildir(ctx);};
    govde(el,wBas(a.baslik??"Katmanlar",arc.includes("hepsi")&&h("button",{type:"button",class:"szg",onclick:()=>yaz(hep?[...new Set([...kp,...tum.map(x=>x[0])])]:kp.filter(x=>!tum.some(t=>t[0]===x)))},hep?"Hepsini kapat":"Hepsini aç")),arc.includes("ara")&&kutu,
      h("div",{class:"kts"},l.map(([id,ad])=>{const L=HARITA[m.ayar.harita].cizim?.find(x=>x.id===id),vk=!!KATMAN[id],ay=arc.includes("saydam")||vk&&(arc.includes("lejant")&&L?.siniflar?.length>0||arc.includes("etiket")&&L?.etiketler?.length||arc.includes("popup")),ac=acik.has(id);
        return h("div",{class:"kt1"+(kp.includes(id)?" kap":"")},h("div",{class:"ktb"},h("label",{class:"kl"},h("input",{type:"checkbox",checked:!kp.includes(id),onchange:e=>yaz(e.target.checked?kp.filter(x=>x!==id):[...kp,id])}),h("span",{},ad)),vk&&arc.includes("yakin")&&h("button",{type:"button",class:"wd",title:"Katmana yakınlaş","aria-label":ad+" katmanına yakınlaş",onclick:()=>rt.harita[m.id]?.git(id,KATMAN[id].kayit.map(r=>r.id))},ikon("sigdir",15)),ay&&h("button",{type:"button",class:"wd ktk","aria-expanded":String(ac),title:"Ayrıntılar","aria-label":ad+" ayrıntıları",onclick:()=>{ac?acik.delete(id):acik.add(id);el._guncel();}},ikon("asagi",15))),
          ac&&h("div",{class:"kta"},arc.includes("lejant")&&L?.siniflar?.map(s=>h("div",{class:"lj"},h("img",{src:s.simge,alt:""}),L.siniflar.length===1?ad:s.ad)),arc.includes("saydam")&&h("label",{class:"kts1"},"Görünürlük",h("input",{type:"range",min:0,max:100,value:Math.round((rt.saydam[m.id]?.[id]??1)*100),oninput:e=>{(rt.saydam[m.id]??={})[id]=e.target.value/100;e.target.nextSibling.textContent="%"+e.target.value;rt.harita[m.id]?.tazele();}}),h("small",{},"%"+Math.round((rt.saydam[m.id]?.[id]??1)*100))),
            vk&&arc.includes("etiket")&&L?.etiketler?.length>0&&h("label",{class:"kl"},h("input",{type:"checkbox",checked:!(rt.etkapali[m.id]||[]).includes(id),onchange:()=>degis("etkapali",id)}),"Etiketler"),vk&&arc.includes("popup")&&h("label",{class:"kl"},h("input",{type:"checkbox",checked:!(rt.popkapali[m.id]||[]).includes(id),onchange:()=>degis("popkapali",id)}),"Pop-up")));}),!l.length&&h("p",{class:"yok"},q?"Aramaya uyan katman yok":"Listelenecek katman yok")));
    if(odak)gir.focus();
  });
}
const KATMAN_FORM=[T_HEDEF,{k:"baslik",t:"metin",ad:"Başlık",bosluk:"Katmanlar",v:"Katmanlar"},{k:"araclar",t:"coklu",ad:"Araçlar",v:["yakin","saydam","lejant"],o:[["ara","Arama kutusu"],["hepsi","Hepsini aç ya da kapat"],["yakin","Katmana yakınlaşma"],["saydam","Görünürlük ayarı"],["lejant","Renkleri göster"],["etiket","Etiketleri açma kapama"],["popup","Pop-up açma kapama"]]},{k:"gizle",t:"katmanlar",ad:"Listelenen katmanlar",ters:true}];
function lejantCiz(el,w,ctx){canli(el,()=>{
  const a=w.ayar,m=hedefHarita(ctx,a);if(!m)return el.replaceChildren(bosluk("lejant","Bağlı harita yok"));
  el._gorunur=!!a.gorunen;const id=m.ayar.harita,cz=HARITA[id]?.cizim;if(!cz)return el.replaceChildren(bosluk("lejant",HARITA[id]?.hata||(window.SITE?"Yükleniyor":"QGIS'ten okunuyor")));
  const kp=kapaliAl(ctx,m),sn=a.gorunen&&ctx.rt.sinir[m.id],hesap=a.gorunen||a.adet||a.sec;
  const l=cz.filter(L=>L.siniflar?.length&&!kp.includes(L.id)&&!(a.gizle||[]).includes(L.id)).map(L=>{
    const K=KATMAN[L.id],say=L.siniflar.map(()=>[]);if(hesap&&K?._k){const v=new Set(kayitlar(ctx,L.id).map(r=>r.id));K._k.forEach((r,i)=>{if(!v.has(r.id)||sn&&!kesisir(r.b,sn))return;for(const s of[].concat(L.sinif[i]??[]))say[s]?.push(r.id);});}
    return{L,s:L.siniflar.map((s,i)=>({...s,id:say[i]})).filter(s=>!a.gorunen||!K?._k||s.id.length)};}).filter(x=>x.s.length);
  const oge=(L,s,ad)=>{const ic=[h("img",{src:s.simge,alt:""}),h("span",{},ad),a.adet&&KATMAN[L.id]&&h("small",{},tr(s.id.length))];if(!a.sec||!KATMAN[L.id])return h("div",{class:"lj"},ic);const sc=ctx.rt.sec[L.id]||[];return h("button",{type:"button",class:"lj",title:"Bu gruptaki kayıtları seç","aria-pressed":String(s.id.length>0&&s.id.length===sc.length&&ayniMi(s.id,sc)),onclick:e=>sec(ctx,w,L.id,s.id,cokluMu(e))},ic);};
  govde(el,wBas(a.baslik),h("div",{class:"lju d-"+(a.dizilis||"dikey")},l.map(({L,s})=>L.siniflar.length===1?h("div",{class:"ljg"},oge(L,s[0],L.ad)):h("div",{class:"ljg"},a.katmanAd!==false&&h("h5",{},L.ad),h("div",{class:"ljs"},s.map(x=>oge(L,x,x.ad)))))),!l.length&&h("p",{class:"yok"},a.gorunen?"Bu alanda gösterilecek kayıt yok":"Gösterilecek katman yok"));});}
const LEJANT_FORM=[T_HEDEF,{k:"baslik",t:"metin",ad:"Başlık"},{k:"dizilis",t:"sec",ad:"Diziliş",o:[["dikey","Alt alta"],["yatay","Yan yana"]]},{k:"katmanAd",t:"ac",ad:"Katman adlarını yaz",v:true},{k:"gorunen",t:"ac",ad:"Yalnızca haritada görünen sınıflar"},{k:"adet",t:"ac",ad:"Kayıt sayılarını yaz"},{k:"sec",t:"ac",ad:"Sınıfa basınca kayıtları seç"},{k:"gizle",t:"katmanlar",ad:"Gösterilen katmanlar",ters:true}];
const koordinat=s=>{const m=/^\s*(-?\d{1,2}(?:[.,]\d+)?)\s*[,;\s]\s*(-?\d{1,3}(?:[.,]\d+)?)\s*$/.exec(s);if(!m)return null;const e=+m[1].replace(",","."),b=+m[2].replace(",",".");return Math.abs(e)<=90&&Math.abs(b)<=180?[b,e]:null;};
function aramaCiz(el,w,ctx){
  const a=w.ayar,kl=[{kaynak:a.kaynak,araAlan:a.araAlan},...(a.kaynaklar||[])].filter(x=>katmanAl(x.kaynak)),li=h("ul",{class:"onr",role:"listbox",hidden:true,onmousedown:e=>e.preventDefault()});let secN=-1,l=[],kay="";
  const kapa=()=>{li.hidden=true;secN=-1;gir.setAttribute("aria-expanded","false");},m=()=>hedefHarita(ctx,a),ad=x=>x.ad||katmanAl(x.kaynak).ad;
  const temizle=()=>{gir.value="";kapa();sil.hidden=true;delete ctx.rt.suz[w.id];for(const x of kl)ctx.rt.sec[kok1(x.kaynak)]=[];const t=m();if(t)ctx.rt.harita[t.id]?.isaretSil();bildir(ctx);};
  const git=o=>{
    kapa();sil.hidden=false;const t=m(),hr=t&&ctx.rt.harita[t.id];if(o.k){hr?.nokta(o.k);return;}
    gir.value=o.r.ad;const src=kok1(o.s);ctx.rt.aranan=[{s:o.s,r:o.r},...ctx.rt.aranan.filter(x=>x.r!==o.r)].slice(0,5);
    if(a.suz)suzKoy(ctx,w.id,src,{id:{sec:[o.r.id]}});ctx.rt.sec[src]=[o.r.id];ctx.rt.sonSec=src;if(a.yakin!==false)hr?.git(src,[o.r.id]);eylemYap(ctx,w,"secim",{src,id:[o.r.id]});bildir(ctx);
  };
  const ciz=()=>{
    const ham=gir.value.trim(),q=duzYazi(ham);l=[];const s=[],dg=(o,...ic)=>{const i=l.length;l.push(o);return h("li",{role:"option",id:`o${w.id}_${i}`,class:"os","aria-selected":"false",onclick:()=>git(o),onpointermove:()=>sc(i)},ic);};
    if(!q){if(a.son!==false&&ctx.rt.aranan.length){s.push(h("li",{class:"ob"},"Son aranan"),...ctx.rt.aranan.map(x=>dg(x,h("b",{},x.r.ad))));}}
    else{
      const k=a.koordinat&&koordinat(ham);if(k)s.push(dg({k},h("b",{},`${tr(k[1])}, ${tr(k[0])}`),h("small",{},"Bu koordinata git")));
      const n=Math.max(1,Math.min(50,a.sinir||6));
      for(const x of kl){
        if(kay&&x.kaynak!==kay)continue;const al=(x.araAlan?.length?x.araAlan:["ad"]).filter(z=>alanlar(x.kaynak)[z]),b=[];
        for(const r of kayitlar(ctx,x.kaynak,w.id)){let e=null;for(const f of al){const v=duzYazi(degerYaz(r[f]));if(!v)continue;const p=a.tam?(v===q?0:-1):v===q?0:v.startsWith(q)?1:v.includes(q)?2:-1;if(p>=0&&(!e||p<e.p))e={p,f};}if(e)b.push({r,s:x.kaynak,...e});}
        b.sort((p,r)=>p.p-r.p||p.r.ad.localeCompare(r.r.ad,"tr"));if(!b.length)continue;if(kl.length>1&&!kay)s.push(h("li",{class:"ob"},ad(x)));
        s.push(...b.slice(0,n).map(o=>dg(o,h("b",{},o.f==="ad"?vurgula(o.r.ad,q):o.r.ad),o.f!=="ad"&&h("small",{},alanAdi(ctx.app,o.s,o.f)+": ",vurgula(degerYaz(o.r[o.f]),q)))));if(b.length>n)s.push(h("li",{class:"on"},`${tr(b.length-n)} sonuç daha var`));
      }
      if(!s.length)s.push(h("li",{class:"yok"},"Sonuç yok"));
    }
    li.replaceChildren(...s);li.hidden=!s.length;gir.setAttribute("aria-expanded",String(!!s.length));secN=-1;
    const b=el.getBoundingClientRect(),k=el.closest(".sahne")?.getBoundingClientRect();if(k)li.classList.toggle("yuk",b.bottom+li.offsetHeight*(b.height/(el.offsetHeight||1))>k.bottom&&b.top-k.top>k.bottom-b.bottom);
  };
  const sc=i=>{secN=i;li.querySelectorAll(".os").forEach((e,j)=>e.setAttribute("aria-selected",String(i===j)));gir.setAttribute("aria-activedescendant",i>=0?`o${w.id}_${i}`:"");li.querySelectorAll(".os")[i]?.scrollIntoView({block:"nearest"});};
  const yz=a.ipucu||"Yer ara",gir=h("input",{type:"text",role:"combobox",autocomplete:"off",spellcheck:"false","aria-expanded":"false","aria-autocomplete":"list",placeholder:yz,"aria-label":yz,oninput:()=>{sil.hidden=!gir.value;ciz();},onfocus:ciz,onblur:kapa,onkeydown:e=>{if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();if(li.hidden)ciz();if(l.length)sc((secN+(e.key==="ArrowDown"?1:secN<0?0:-1)+l.length)%l.length);}else if(e.key==="Enter"){if(l.length&&!li.hidden)git(l[Math.max(0,secN)]);}else if(e.key==="Escape")li.hidden?temizle():kapa();}});
  const sil=h("button",{type:"button",class:"wd",hidden:true,title:"Aramayı temizle","aria-label":"Aramayı temizle",onmousedown:e=>e.preventDefault(),onclick:temizle},ikon("kapat",15));
  if(!kl.length)gir.placeholder=veriDurum(a.kaynak);
  el.append(h("div",{class:"ark"},ikon("arama",17),a.kaynakSec&&kl.length>1&&h("select",{"aria-label":"Aranacak katman",onchange:e=>{kay=e.target.value;gir.focus();ciz();}},h("option",{value:""},"Hepsi"),kl.map(x=>h("option",{value:x.kaynak},ad(x)))),gir,sil),li);
  let sf=ctx.rt.sifir;el._guncel=()=>{if(sf!==ctx.rt.sifir){sf=ctx.rt.sifir;gir.value="";sil.hidden=true;}};
}
const ARAMA_FORM=[T_KAYNAK,{k:"araAlan",t:"alanlar",ad:"Aranacak alanlar",yok:"Boşsa kaydın adında aranır"},{k:"kaynaklar",t:"kaynaklar",ad:"Başka katmanlarda da ara"},{...T_HEDEF},
{t:"grup",ad:"Davranış",acik:true,ic:[{k:"yakin",t:"ac",ad:"Bulununca yakınlaş",v:true},{k:"suz",t:"ac",ad:"Diğer widget'ları bulunan kayda göre filtrele"},{k:"tam",t:"ac",ad:"Yalnızca birebir eşleşen"},{k:"koordinat",t:"ac",ad:"Koordinat yazılabilsin (39,92 32,85)"},{k:"son",t:"ac",ad:"Son arananları göster",v:true},{k:"sinir",t:"sayi",ad:"Katman başına sonuç",min:1,max:50,v:6}]},
{t:"grup",ad:"Görünüş",ic:[{k:"ipucu",t:"metin",ad:"Kutudaki yazı",bosluk:"Yer ara"},{k:"kaynakSec",t:"ac",ad:"Katman seçme kutusu",iste:a=>a.kaynaklar?.length}]}];
const sokul=kok=>kok?.querySelectorAll?.(".wi").forEach(e=>{e._sil?.();e._sil=null;});

const KOSUL_GOR={sayi:[["","Otomatik"],["aralik","Aralık"],["etiket","Etiketler"],["liste","İşaretli liste"],["acilir","Açılır liste"]],metin:[["","Otomatik"],["yazi","Yazarak ara"],["etiket","Etiketler"],["liste","İşaretli liste"],["acilir","Açılır liste"]],tarih:[["","Tarih aralığı"],["liste","İşaretli liste"],["acilir","Açılır liste"]]};
const bosMu=v=>v==null||v==="";
const kosulGecer=(k,v)=>{
  if(k.sec)return k.sec.includes(bosMu(v)?null:v);
  if(bosMu(v))return false;
  if(k.yazi!=null)return duzYazi(v).includes(duzYazi(k.yazi));
  const x=k.tarih?String(v).slice(0,10):v;
  return(k.enk==null||x>=k.enk)&&(k.enb==null||x<=k.enb);
};
const kosulFn=(kos,birles)=>{const l=Object.entries(kos);return birles==="veya"?r=>l.some(([a,k])=>kosulGecer(k,r[a])):r=>l.every(([a,k])=>kosulGecer(k,r[a]));};
function suzKoy(ctx,id,src,kos,birles){
  if(Object.keys(kos).length)ctx.rt.suz[id]={src,kos,birles,fn:kosulFn(kos,birles)};else delete ctx.rt.suz[id];
}
function suzTemizle(ctx){
  const og={};for(const[w]of tumOge(ctx.app))og[w.id]=w;let n=0;
  for(const id in ctx.rt.suz){const w=og[id];if(!w||!(["suzgec","ozel","zaman","yakinimda","puanla"].includes(w.tur)||w.tur==="arama"&&w.ayar.suz)){delete ctx.rt.suz[id];n++;}}
  return n;
}
const tabanKayit=(app,kaynak)=>kayitlar({app,rt:yeniRt()},String(kaynak).endsWith("/secili")?kok1(kaynak):kaynak);
const sayiOku=s=>{s=String(s).replace(/\s/g,"");if(!s)return null;s=s.includes(",")?s.replace(/\./g,"").replace(",","."):/^-?\d{1,3}(\.\d{3})+$/.test(s)?s.replace(/\./g,""):s;const n=Number(s);return Number.isFinite(n)?n:NaN;};
function szAralik(k,taban,uy){
  const v=taban.map(r=>r[k.alan]).filter(x=>typeof x==="number"&&Number.isFinite(x));if(!v.length)return{e:h("p",{class:"yok"},"Bu alanda sayı yok"),g(){}};
  let mn=v[0],mx=v[0];for(const x of v){if(x<mn)mn=x;if(x>mx)mx=x;}
  if(mn===mx)return{e:h("p",{class:"yok"},`Bütün kayıtlarda ${tr(mn)}`),g(){}};
  const tam=v.every(Number.isInteger),lg=mn>0&&mx/mn>100,f=x=>lg?(Math.log(x)-Math.log(mn))/(Math.log(mx)-Math.log(mn)):(x-mn)/(mx-mn),ters=o=>{if(o<=0)return mn;if(o>=1)return mx;const x=lg?Math.exp(Math.log(mn)+o*(Math.log(mx)-Math.log(mn))):mn+o*(mx-mn),y=lg?Number(x.toPrecision(3)):Number(((mx-mn)/1000).toPrecision(1)),z=lg?x.toPrecision(3)*1:Math.round(x/y)*y;return Math.max(mn,Math.min(mx,tam?Math.round(z):Number(z.toPrecision(12))));};
  const N=24,say=l=>{const b=Array(N).fill(0);for(const r of l){const x=r[k.alan];if(typeof x==="number"&&Number.isFinite(x))b[Math.max(0,Math.min(N-1,Math.floor(f(x)*N)))]++;}return b;},hep=say(taban),en=Math.max(...hep);
  const cub=hep.map(n=>h("i",{style:{height:n?Math.max(6,n/en*100)+"%":"0"}},h("b",{}))),iz=h("span",{class:"szd"}),ad=uy.ad;
  const sur=(e,a)=>h("input",{type:"range",min:0,max:1000,step:1,"aria-label":ad+", "+a,oninput:()=>{let x=+s1.value,y=+s2.value;if(x>y){if(e)y=x;else x=y;s1.value=x;s2.value=y;}yaz(x<=0?null:ters(x/1000),y>=1000?null:ters(y/1000));}});
  const s1=sur(0,"en az"),s2=sur(1,"en çok"),yaz=(a,b)=>uy.yaz(a==null&&b==null?null:{enk:a,enb:b});
  const kutu=u=>h("input",{type:"text",inputmode:"decimal",onchange:e=>{const q=uy.al()||{},x=sayiOku(e.target.value);if(Number.isNaN(x))return g();let a=u?q.enk??null:x,b=u?x:q.enb??null;if(a!=null&&a<=mn)a=null;if(b!=null&&b>=mx)b=null;if(a!=null&&b!=null&&a>b)[a,b]=[b,a];yaz(a,b);},onkeydown:e=>{if(e.key==="Enter")e.target.blur();}});
  const k1=kutu(0),k2=kutu(1);
  function g(){
    const q=uy.al()||{},a=q.enk??mn,b=q.enb??mx,x=Math.max(0,Math.min(1,f(Math.max(mn,a)))),y=Math.max(0,Math.min(1,f(Math.min(mx,Math.max(mn,b))))),dg=say(uy.diger());
    if(document.activeElement!==s1&&document.activeElement!==s2||q.enk==null&&q.enb==null){s1.value=x*1000;s2.value=y*1000;}
    if(document.activeElement!==k1)k1.value=tr(a);if(document.activeElement!==k2)k2.value=tr(b);
    s1.setAttribute("aria-valuetext",tr(a));s2.setAttribute("aria-valuetext",tr(b));s1.style.zIndex=x>.9?3:"";
    iz.style.left=x*100+"%";iz.style.right=(1-y)*100+"%";
    cub.forEach((c,i)=>{c.className=(i+1)/N>x+1e-9&&i/N<=y-1e-9||x===y&&Math.min(N-1,Math.floor(x*N))===i?"ic":"";c.firstChild.style.height=hep[i]?dg[i]/hep[i]*100+"%":"0";});
  }
  return{e:h("div",{class:"szr"},h("div",{class:"szh","aria-hidden":"true"},cub),h("div",{class:"szk"},iz,s1,s2),h("div",{class:"szn"},h("label",{},"En az",k1),h("label",{},"En çok",k2))),g};
}
function szTarih(k,taban,uy){
  const v=taban.map(r=>r[k.alan]).filter(x=>!bosMu(x)).map(x=>String(x).slice(0,10)).sort();if(!v.length)return{e:h("p",{class:"yok"},"Bu alanda tarih yok"),g(){}};
  const gi=u=>h("input",{type:"date",min:v[0],max:v.at(-1),onchange:e=>{const q={...(uy.al()||{tarih:true})};q[u]=e.target.value||null;uy.yaz(q.enk||q.enb?q:null);}}),a=gi("enk"),b=gi("enb");
  return{e:h("div",{class:"szn"},h("label",{},"Başlangıç",a),h("label",{},"Bitiş",b)),g(){const q=uy.al()||{};if(document.activeElement!==a)a.value=q.enk||"";if(document.activeElement!==b)b.value=q.enb||"";}};
}
function szSecenek(k,taban,uy,gor){
  const m=new Map();for(const r of taban){const x=bosMu(r[k.alan])?null:r[k.alan];m.set(x,(m.get(x)||0)+1);}
  const sr=[...m.keys()].sort((x,y)=>x==null?1:y==null?-1:typeof x==="number"&&typeof y==="number"?x-y:String(x).localeCompare(String(y),"tr",{numeric:true})),yz=x=>x==null?"Boş":typeof x==="number"?tr(x):String(x);
  if(k.adetSira)sr.sort((x,y)=>m.get(y)-m.get(x));
  gor=gor||(sr.length<=8?"etiket":"liste");
  const say=()=>{const c=new Map();for(const r of uy.diger()){const x=bosMu(r[k.alan])?null:r[k.alan];c.set(x,(c.get(x)||0)+1);}return c;},sec=()=>uy.al()?.sec||[];
  if(gor==="acilir"){const s=h("select",{"aria-label":uy.ad,onchange:()=>uy.yaz(s.value===""?null:{sec:[sr[+s.value]]})},h("option",{value:""},"Hepsi"),sr.map((x,i)=>h("option",{value:i},yz(x))));return{e:s,g(){const c=say(),q=sec();[...s.options].forEach((o,i)=>{if(i)o.textContent=yz(sr[i-1])+(uy.sayi?` (${tr(c.get(sr[i-1])||0)})`:"");});s.value=q.length?String(sr.indexOf(q[0])):"";}};}
  const cev=x=>{const q=sec(),y=q.includes(x)?q.filter(z=>z!==x):k.tek?[x]:[...q,x];uy.yaz(y.length?{sec:y}:null);};
  const et=gor==="etiket",kap=h("div",{class:et?"sze":"szl"}),oge=new Map();let ara="";
  for(const x of sr){const n=h("small",{}),e=et?h("button",{type:"button","aria-pressed":"false",onclick:()=>cev(x)},h("span",{},yz(x)),n):h("label",{},h("input",{type:"checkbox",role:k.tek?"radio":null,class:k.tek?"yuv":"",onchange:()=>cev(x)}),h("span",{},yz(x)),n);oge.set(x,{e,n,y:duzYazi(yz(x))});}
  const diz=()=>{const q=sec(),l=sr.filter(x=>!ara||oge.get(x).y.includes(ara)),g=l.slice(0,200);for(const x of q)if(!ara&&!g.includes(x))g.unshift(x);kap.replaceChildren(...g.map(x=>oge.get(x).e),...(l.length>200?[h("p",{class:"yok"},`${tr(l.length-200)} seçenek daha var, aramayla daralt`)]:l.length?[]:[h("p",{class:"yok"},"Sonuç yok")]));};
  diz();
  return{e:h("div",{},sr.length>10&&h("label",{class:"sza"},ikon("arama",15),h("input",{type:"search",placeholder:"Seçeneklerde ara","aria-label":uy.ad+" seçeneklerinde ara",oninput:e=>{ara=duzYazi(e.target.value.trim());diz();}})),kap),g(){const c=say(),q=sec();oge.forEach((o,x)=>{const n=c.get(x)||0,v=q.includes(x);o.n.textContent=uy.sayi?tr(n):"";o.e.classList.toggle("az",!n&&!v);if(et)o.e.setAttribute("aria-pressed",String(v));else o.e.firstChild.checked=v;});}};
}
function szYazi(k,taban,uy){
  let z;const gir=h("input",{type:"search",placeholder:"Yazmaya başla","aria-label":uy.ad,oninput:()=>{clearTimeout(z);z=setTimeout(()=>{const q=gir.value.trim();uy.yaz(q?{yazi:q}:null);},250);}});
  return{e:h("label",{class:"wara"},ikon("arama",15),gir),g(){const q=uy.al()?.yazi||"";if(document.activeElement!==gir||!q&&duzYazi(gir.value.trim())&&!z)gir.value=q;}};
}
function suzgecCiz(el,w,ctx){
  const a=w.ayar,src=kok1(a.kaynak);if(!katmanAl(src)||okunuyor(src)||katmanAl(src).hata)return yuksuz(el,"suzgec",src);
  const gr=new Set(),l=(Array.isArray(a.kosul)?a.kosul:[]).filter(k=>k&&alanlar(src)[k.alan]&&!gr.has(k.alan)&&gr.add(k.alan));
  const eski=ctx.rt.suz[w.id],kos=eski?.src===src?Object.fromEntries(Object.entries(eski.kos).filter(([x])=>gr.has(x))):{};
  l.forEach(k=>{const q=kos[k.alan],t=tip(src,k.alan),ol=k.gor==="yazi"&&t==="metin"?"yazi":t==="sayi"&&(!k.gor||k.gor==="aralik")||t==="tarih"&&!k.gor?"aralik":"sec";if(q&&(q.sec?"sec":q.yazi!=null?"yazi":"aralik")!==ol)delete kos[k.alan];else if(q?.sec?.length>1&&(k.tek||k.gor==="acilir"))kos[k.alan]={sec:q.sec.slice(0,1)};});
  const koy2=()=>{suzKoy(ctx,w.id,src,{...kos},a.birles);const f=ctx.rt.suz[w.id];if(f&&a.buSayfa)f.sayfa=ctx.sayfa.id;},iz=q=>q?JSON.stringify([q.src,q.kos,q.birles]):"",once=iz(eski);koy2();if(once!==iz(ctx.rt.suz[w.id]))setTimeout(()=>bildir(ctx));
  if(!l.length)return el.replaceChildren(bosluk("suzgec","Filtrelenecek alan seçilmedi"));
  const taban=tabanKayit(ctx.app,a.kaynak);let kare=0,zm;
  const bil=()=>{cancelAnimationFrame(kare);kare=requestAnimationFrame(()=>{bildir(ctx);clearTimeout(zm);if(w.eylem?.length)zm=setTimeout(()=>eylemYap(ctx,w,"suzum",{src,id:Object.keys(kos).length?kayitlar(ctx,src).map(r=>r.id):[]}),350);});};
  let bekle=false,sf=ctx.rt.sifir,ds;const koy1=()=>{bekle=false;koy2();bil();},degisti=()=>{if(a.uygula){bekle=true;el._guncel();}else koy1();};
  const ayarla=(al,q)=>{if(q)kos[al]=q;else delete kos[al];degisti();};
  const bol=l.map(k=>{
    const ad=k.baslik||alanAdi(ctx.app,src,k.alan),t=tip(src,k.alan),uy={ad,sayi:a.sayi!==false,al:()=>kos[k.alan],yaz:q=>ayarla(k.alan,q),diger:()=>{const id=new Set(kayitlar(ctx,src,w.id).map(r=>r.id)),{[k.alan]:_,...dg}=kos,f=a.birles!=="veya"&&Object.keys(dg).length?kosulFn(dg):null;return taban.filter(r=>id.has(r.id)&&(!f||f(r)));}};
    const p=t==="sayi"&&(!k.gor||k.gor==="aralik")?szAralik(k,taban,uy):t==="tarih"&&!k.gor?szTarih(k,taban,uy):t==="metin"&&k.gor==="yazi"?szYazi(k,taban,uy):szSecenek(k,taban,uy,k.gor==="aralik"?"":k.gor),sil=h("button",{type:"button",class:"szt",title:ad+" filtresini kaldır","aria-label":ad+" filtresini kaldır",onclick:e=>{e.preventDefault();ayarla(k.alan,null);}},ikon("kapat",13));
    return{e:h("details",{class:"szb",open:!k.kapali},h("summary",{},ikon("sagok",14),h("span",{},ad),sil),h("div",{class:"szi"},p.e)),g(){sil.hidden=!kos[k.alan];p.g();}};
  });
  const sayac=h("b",{class:"szc"}),tem=h("button",{type:"button",class:"szg",onclick:()=>{for(const x in kos)delete kos[x];koy1();}},"Temizle"),uyg=a.uygula&&h("button",{type:"button",class:"szu",onclick:()=>{koy1();}},"Uygula"),alt=h("span",{"aria-live":"polite"}),cz=h("i",{});
  el.replaceChildren(h("div",{class:"szw"+(a.yon==="yatay"?" yatay":"")},h("header",{class:"wb"},h("h4",{},a.etiket||"Filtre"),sayac,tem),h("div",{class:"szo"},bol.map(b=>b.e)),(a.altbilgi!==false||uyg)&&h("footer",{class:"szf"},a.altbilgi!==false&&h("div",{},cz),h("div",{class:"szy"},a.altbilgi!==false&&alt,uyg))));
  canli(el,()=>{if(sf!==ctx.rt.sifir){sf=ctx.rt.sifir;bekle=false;for(const x in kos)delete kos[x];}const df=ctx.rt.suz[w.id];if(df?.dis&&df.dis!==ds){ds=df.dis;for(const x in kos)delete kos[x];Object.assign(kos,df.kos);}if(uyg)uyg.disabled=!bekle;const n=Object.keys(kos).length,v=new Set(kayitlar(ctx,src).map(r=>r.id)),g=taban.reduce((t,r)=>t+v.has(r.id),0);sayac.hidden=tem.hidden=!n;sayac.textContent=n;alt.textContent=`${tr(g)} / ${tr(taban.length)} kayıt`;cz.style.width=(taban.length?g/taban.length*100:0)+"%";bol.forEach(b=>b.g());});
}

const SUZGEC_FORM=[T_KAYNAK,{k:"kosul",t:"kosul",ad:"Filtrelenecek alanlar"},{k:"birles",t:"sec",ad:"Birden çok alan seçilince",o:[["ve","Hepsine uyanlar kalsın"],["veya","Herhangi birine uyan kalsın"]],iste:a=>(a.kosul||[]).length>1},{k:"uygula",t:"ac",ad:"Uygula düğmesine basınca filtrele"},{k:"buSayfa",t:"ac",ad:"Yalnızca bu sayfayı filtrele"},
{t:"grup",ad:"Görünüş",ic:[{k:"etiket",t:"metin",ad:"Başlık",bosluk:"Filtre"},{k:"yon",t:"sec",ad:"Diziliş",o:[["dikey","Alt alta"],["yatay","Yan yana"]]},{k:"sayi",t:"ac",ad:"Seçeneklerde kayıt sayısı",v:true},{k:"altbilgi",t:"ac",ad:"Kalan kayıt sayısını altta göster",v:true}]}];

const GRAFIK=[["cubuk","Yatay çubuk"],["sutun","Sütun"],["cizgi","Çizgi"],["alan","Alan"],["pasta","Pasta"],["halka","Halka"],["sacilim","Saçılım"],["histogram","Histogram"]];
const seriliMi=a=>!["pasta","halka","sacilim","histogram"].includes(a.cizim);
const NOTR="color-mix(in srgb,var(--metin) 38%,var(--yuzey))";
function tikler(mn,mx,n){
  if(mn===mx){mx=mn+1;}const ham=(mx-mn)/n,u=10**Math.floor(Math.log10(ham)),o=ham/u,ad=(o<=1?1:o<=2?2:o<=2.5?2.5:o<=5?5:10)*u,out=[];
  for(let v=Math.ceil(mn/ad-1e-9)*ad;v<=mx+ad*1e-6;v+=ad)out.push(Number(v.toPrecision(12)));return{t:out,ad};
}
function grupAnahtar(a){
  if(tip(a.kaynak,a.grup)!=="tarih")return r=>bosMu(r[a.grup])?null:r[a.grup];
  const n={yil:4,ay:7,gun:10}[a.tarihAra||"yil"];return r=>bosMu(r[a.grup])?null:String(r[a.grup]).slice(0,n);
}
const katAdi=x=>x==null?"Boş":typeof x==="number"?String(x).replace(".",","):String(x);
function grafikVeri(ctx,w,k,serbest){
  const a=w.ayar,s=a.kaynak,ek=(a.ekler||[]).filter(x=>x!==a.alan&&tip(s,x)==="sayi"),pas=["pasta","halka"].includes(a.cizim),kt=a.kategori||"kayit",al=[a.alan,...(pas?[]:ek)],is=a.islem||"toplam",sayi=v=>typeof v==="number"&&Number.isFinite(v);
  let kat=[],seri=[],hes;
  if(kt==="alanlar"){seri=[{ad:ISLEM[is][0]}];kat=[a.alan,...ek].map(x=>({ad:alanAdi(ctx.app,s,x),k:[],d:[hesapla(k,x,is)]}));}
  else if(kt==="grup"){
    const an=grupAnahtar(a),m=new Map();for(const r of k){const x=an(r);if(x==null&&!a.bosKat)continue;if(!m.has(x))m.set(x,[]);m.get(x).push(r);}
    if(a.bol&&!pas){
      const t=new Map();for(const r of tabanKayit(ctx.app,s)){const x=bosMu(r[a.bol])?null:r[a.bol];t.set(x,(t.get(x)||0)+1);}
      let v=[...t].sort((x,y)=>y[1]-x[1]).map(x=>x[0]);const fz=v.length>8,ana=(fz?v.slice(0,7):v).sort((x,y)=>katAdi(x).localeCompare(katAdi(y),"tr",{numeric:true})),kume=new Set(ana);
      seri=[...ana.map(x=>({ad:katAdi(x),v:x})),...(fz?[{ad:"Diğer",diger:true}]:[])];
      hes=l=>seri.map(q=>hesapla(l.filter(r=>{const x=bosMu(r[a.bol])?null:r[a.bol];return q.diger?!kume.has(x):x===q.v;}),a.alan,is));
    }else{const dz=is==="adet"?[a.alan]:al;seri=dz.map(x=>({ad:is==="adet"?"Kayıt sayısı":alanAdi(ctx.app,s,x)}));hes=l=>dz.map(x=>hesapla(l,x,is));}
    kat=[...m].map(([x,l])=>({ad:katAdi(x),k:l,d:hes(l)}));
  }else{seri=al.map(x=>({ad:alanAdi(ctx.app,s,x)}));kat=k.filter(r=>al.some(x=>sayi(r[x]))).map(r=>({ad:r.ad,k:[r],d:al.map(x=>sayi(r[x])?r[x]:null)}));}
  if(pas)kat=kat.filter(c=>c.d[0]>0);
  const top=c=>a.yigin&&a.yigin!=="yan"||c.d.length===1?topla(c.d.map(x=>x||0)):c.d[0]??-Infinity;
  const dz=a.duzen||(kt==="grup"&&(tip(s,a.grup)==="tarih"||["cizgi","alan"].includes(a.cizim))?"ad":pas||kt!=="alanlar"?"buyuk":"veri");
  if(dz==="buyuk")kat.sort((x,y)=>top(y)-top(x));else if(dz==="kucuk")kat.sort((x,y)=>top(x)-top(y));else if(dz==="ad")kat.sort((x,y)=>(x.ad==="Boş")-(y.ad==="Boş")||x.ad.localeCompare(y.ad,"tr",{numeric:true}));
  const n=Math.max(1,Math.min(pas?8:200,a.adet||10)),tum=kat.length;
  if(!serbest&&tum>n){const dg=a.diger??pas,on=kat.slice(0,dg?Math.max(1,n-1):n),kl=kat.slice(on.length);if(dg&&kt!=="alanlar"){const l=kl.flatMap(c=>c.k);on.push({ad:`Diğer (${kl.length})`,k:l,d:hes&&!["enb","enk"].includes(is)?hes(l):seri.map((_,j)=>topla(kl.map(c=>c.d[j]||0))),diger:true});}kat=on;}
  for(const c of kat)c.id=c.k.map(r=>r.id);
  return{kat,seri,tum};
}
function histogramVeri(ctx,w,k){
  const a=w.ayar,l=k.filter(r=>typeof r[a.alan]==="number"&&Number.isFinite(r[a.alan]));if(!l.length)return null;
  const v=l.map(r=>r[a.alan]),mn=ISLEM.enk[1](v),mx=ISLEM.enb[1](v),n=Math.max(2,Math.min(60,a.kutu||10)),ad=(mx-mn)/n||1,kat=Array.from({length:mx===mn?1:n},(_,i)=>({b:mn+i*ad,s:mn+(i+1)*ad,k:[]}));
  for(const r of l)kat[Math.min(kat.length-1,Math.floor((r[a.alan]-mn)/ad))].k.push(r);
  for(const c of kat){c.ad=`${sayiYaz(c.b,{kisalt:true})} - ${sayiYaz(c.s,{kisalt:true})}`;c.d=[c.k.length];c.id=c.k.map(r=>r.id);}
  return{kat,seri:[{ad:"Kayıt sayısı"}],mn,mx:kat.at(-1).s,ort:ortala(v),ortanca:ISLEM.ortanca[1](v)};
}
function grafikCiz(el,w,ctx){
  let tablo=false,son="";const goz=new ResizeObserver(()=>{const c=el.querySelector(".gfk");if(c&&c.clientWidth+"x"+c.clientHeight!==son&&el._cizim)el._cizim();});
  el._sil=()=>goz.disconnect();
  canli(el,()=>{
    const a=w.ayar,s=a.kaynak,src=kok1(s);el._cizim=null;if(!hazirMi(s))return yuksuz(el,"grafik",s);
    const k=kayitW(ctx,w),tur=a.cizim||"cubuk",koyu=!acikmi(gorAl(w.gor||{},ctx.app.tema).palet?.yuzey||ctx.app.tema.yuzey),pal=PALET[koyu?"koyu":"acik"],pas=tur==="pasta"||tur==="halka";
    const V=tur==="histogram"?histogramVeri(ctx,w,k):tur==="sacilim"?{kat:k.filter(r=>[a.x,a.y].every(x=>typeof r[x]==="number"&&Number.isFinite(r[x]))).slice(0,3000).map(r=>({ad:r.ad,id:[r.id],k:[r],d:[r[a.x],r[a.y]]})),seri:[{ad:alanAdi(ctx.app,s,a.x)},{ad:alanAdi(ctx.app,s,a.y)}]}:grafikVeri(ctx,w,k);
    const bas=a.baslik??"",oto=tur==="sacilim"?`${V.seri[1].ad} ve ${V.seri[0].ad}`:tur==="histogram"?`${alanAdi(ctx.app,s,a.alan)} dağılımı`:a.kategori==="grup"?`${alanAdi(ctx.app,s,a.grup)}: ${a.islem==="adet"?"kayıt sayısı":(V.seri.length>1&&!a.bol?"":alanAdi(ctx.app,s,a.alan)+", ")+ISLEM[a.islem||"toplam"][0].toLocaleLowerCase("tr")}`:alanAdi(ctx.app,s,a.alan);
    const by={kisalt:a.kisalt!==false,ondalik:a.ondalik},tam={ondalik:a.ondalik},f=v=>sayiYaz(v,by)+(a.birim?" "+a.birim:""),fT=v=>sayiYaz(v,tam)+(a.birim?" "+a.birim:"");
    const sc=new Set(ctx.rt.sec[src]||[]),secMi=c=>c.id.some(x=>sc.has(x)),varSec=sc.size>0&&V&&V.kat.some(secMi),sinif=c=>varSec?(secMi(c)?" sec":" sol"):"";
    let renkKat=null;if(a.renkTur==="katman"&&a.kategori!=="alanlar"&&tur!=="histogram"&&(V?.seri.length===1||tur==="sacilim")){const m=katmanRenk(src);if(m)renkKat=c=>m.get(c.id[0])||NOTR;}
    if(!renkKat&&V&&(pas||a.renkTur==="kategori"&&tur!=="histogram"&&tur!=="sacilim"&&V.seri.length===1)){const t=grafikVeri(ctx,{...w,ayar:{...a,duzen:"buyuk"}},tabanKayit(ctx.app,s),true).kat.slice(0,pas?8:7),m=new Map(t.map((c,i)=>[c.ad,i]));renkKat=c=>c.diger||!m.has(c.ad)?NOTR:pal[m.get(c.ad)];}
    const serR=j=>V.seri.length===1||tur==="sacilim"||tur==="histogram"?a.renk||"var(--ana)":V.seri[j].diger?NOTR:pal[j%8],renk=(c,j)=>renkKat?renkKat(c):serR(j);
    const gip=h("div",{class:"gip",hidden:true}),bg=h("div",{class:"gfk"+(tur==="cubuk"?" yat":"")}),lj=a.lejant||"alt",ck=V&&(pas&&lj!=="yok"||V.seri.length>1&&tur!=="sacilim"&&lj!=="yok");
    const lejant=ck&&h("div",{class:"glj"},pas?V.kat.map(c=>h("span",{},h("i",{style:{background:renk(c,0)}}),c.ad)):V.seri.map((q,j)=>h("span",{},h("i",{style:{background:serR(j)}}),q.ad)));
    const dg=V?.kat.length>0&&!ctx.kucuk&&h("button",{type:"button",class:"wd","aria-pressed":String(tablo),title:tablo?"Grafiği göster":"Tablo olarak göster","aria-label":tablo?"Grafiği göster":"Tablo olarak göster",onclick:()=>{tablo=!tablo;el._guncel();}},ikon(tablo?"grafik":"tablo",16));
    const ust=el.querySelector(".gfk")?.scrollTop||0;
    el.replaceChildren(h("div",{class:"wg gfw lj-"+lj},h("header",{class:"wb"},h("div",{class:"wbt"},h("h4",{},bas||oto),a.alt&&h("p",{},a.alt)),dg),h("div",{class:"gfo"},bg,lejant),gip));
    if(!V?.kat.length)return bg.append(h("p",{class:"yok"},"Gösterilecek kayıt yok"));
    if(tablo){bg.classList.add("yat");bg.append(h("table",{class:"gft"},h("thead",{},h("tr",{},h("th",{},tur==="histogram"?"Aralık":a.kategori==="grup"?alanAdi(ctx.app,s,a.grup):"Ad"),V.seri.map(q=>h("th",{class:"r"},q.ad)))),h("tbody",{},V.kat.map(c=>h("tr",{},h("td",{},c.ad),c.d.map(v=>h("td",{class:"r"},v==null?"":fT(v))))))));return;}
    const tpl=pas?topla(V.kat.map(c=>c.d[0])):0;
    const gipAc=(i,e)=>{const c=V.kat[i];if(!c)return gip.hidden=true;const kt=el.firstChild,b=kt.getBoundingClientRect(),o=b.width/(kt.offsetWidth||1),tt=a.yigin==="yuzde"?topla(c.d.map(x=>Math.abs(x||0))):0;
      gip.replaceChildren(h("b",{},c.ad),...V.seri.map((q,j)=>h("div",{},tur!=="sacilim"&&h("i",{style:{background:renk(c,j)}}),h("span",{},q.ad),h("strong",{},c.d[j]==null?"yok":fT(c.d[j])+(pas?` (%${tr(c.d[0]/tpl*100,1)})`:tt?` (%${tr(Math.abs(c.d[j])/tt*100,1)})`:"")))));
      gip.hidden=false;const x=(e.clientX-b.left)/o,y=(e.clientY-b.top)/o,g=gip.offsetWidth,yk=gip.offsetHeight;gip.style.left=Math.max(4,Math.min(kt.offsetWidth-g-4,x+14+g>kt.offsetWidth?x-g-12:x+14))+"px";gip.style.top=Math.max(4,Math.min(kt.offsetHeight-yk-4,y-yk-10<4?y+16:y-yk-10))+"px";};
    const bul=e=>{const t=e.target.closest?.("[data-i]");return t?+t.dataset.i:-1;};
    bg.addEventListener("pointermove",e=>{const i=bul(e);if(i<0){gip.hidden=true;bg.querySelectorAll(".uz").forEach(x=>x.classList.remove("uz"));return;}gipAc(i,e);if(bg._u!==i){bg._u=i;bg.querySelectorAll(".uz").forEach(x=>x.classList.remove("uz"));bg.querySelectorAll(`[data-k="${i}"]`).forEach(x=>x.classList.add("uz"));}});
    bg.addEventListener("pointerleave",()=>{gip.hidden=true;bg._u=-1;bg.querySelectorAll(".uz").forEach(x=>x.classList.remove("uz"));});
    const sc1=(i,e)=>{const c=V.kat[i];if(c?.id.length)sec(ctx,w,src,c.id,cokluMu(e));};
    bg.addEventListener("click",e=>{const i=bul(e);if(i>=0)sc1(i,e);});
    bg.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.tagName!=="BUTTON"){const i=bul(e);if(i>=0){e.preventDefault();sc1(i,e);}}});
    const yz=a.yigin==="yuzde"&&V.seri.length>1,yg=(a.yigin==="yigin"||yz)&&V.seri.length>1,py=c=>yz?(topla(c.d.map(x=>Math.abs(x||0)))||1)/100:1;
    const uc=()=>{let mn=0,mx=0;for(const c of V.kat){const p=py(c);if(yg){let u=0,al=0;for(const v of c.d)v>0?u+=v/p:al+=(v||0)/p;mx=Math.max(mx,u);mn=Math.min(mn,al);}else for(const v of c.d)if(v!=null){mx=Math.max(mx,v);mn=Math.min(mn,v);}}return[mn,mx||(mn?0:1)];};
    const erisim=c=>esc(c.ad+": "+c.d.map((v,j)=>V.seri[j].ad+" "+(v==null?"yok":fT(v))).join(", ")),odak=V.kat.length<=60;
    const ort=a.ortalama&&V.seri.length===1?ortala(V.kat.filter(c=>!c.diger).map(c=>c.d[0]).filter(x=>x!=null)):null;
    if(tur==="cubuk"){
      const[mn,mx]=uc(),bt=mx-mn||1,yer=(v,t)=>`left:${(Math.min(t,t+v)-mn)/bt*100}%;width:${Math.max(.4,Math.abs(v)/bt*100)}%`,cok=!yg&&V.seri.length>1;
      bg.append(h("div",{class:"gc"+(cok?" cok":"")},V.kat.map((c,i)=>{let u=0,al=0;const p=py(c);return h("button",{type:"button",class:"gcs"+sinif(c),"data-i":i,"aria-label":c.ad+": "+c.d.map(v=>v==null?"yok":fT(v)).join(", ")},h("span",{class:"ga"},c.ad),
        h("span",{class:"gb"},V.seri.map((q,j)=>{const v=c.d[j];if(v==null)return cok&&h("span",{class:"gi"});let t=0;if(yg){t=v>0?u:al;v>0?u+=v/p:al+=v/p;}const i1=h("i",{style:yer(v/p,t)+";background:"+(v<0&&V.seri.length===1&&!renkKat?"var(--eksi)":renk(c,j)),class:mn<0?"ik2":""});return cok?h("span",{class:"gi"},i1):i1;}),ort!=null&&h("em",{style:`left:${(ort-mn)/bt*100}%`,title:"Ortalama: "+fT(ort)})),
        a.deger!==false&&h("span",{class:"gd"},cok?"":f(yg?topla(c.d.map(x=>x||0)):c.d[0])));})));
      bg.scrollTop=ust;return;
    }
    const ciz=()=>{
      const G=bg.clientWidth,Y=bg.clientHeight;son=G+"x"+Y;if(G<40||Y<40)return;const p=[];
      if(pas){
        const R=Math.min(G,Y)/2-6,r=tur==="halka"?R*.62:0,cx=G/2,cy=Y/2;let t=-Math.PI/2;const nk=(q,x)=>`${(cx+Math.cos(x)*q).toFixed(2)} ${(cy+Math.sin(x)*q).toFixed(2)}`;
        V.kat.forEach((c,i)=>{const o=c.d[0]/tpl,u=t+Math.min(o,.99999)*Math.PI*2,b=o>.5?1:0;p.push(`<path class="gm${sinif(c)}" data-i="${i}" data-k="${i}" ${odak?`tabindex="0" role="button" aria-label="${erisim(c)}"`:""} fill="${renk(c,0)}" d="M${nk(R,t)}A${R} ${R} 0 ${b} 1 ${nk(R,u)}L${r?nk(r,u)+`A${r} ${r} 0 ${b} 0 ${nk(r,t)}`:cx+" "+cy}Z"/>`);
          if(a.deger!==false&&o>=.06){const m=(t+u)/2,q=r?(R+r)/2:R*.68;p.push(`<text class="gy" x="${cx+Math.cos(m)*q}" y="${cy+Math.sin(m)*q+4}" text-anchor="middle">%${tr(o*100,0)}</text>`);}t=u;});
        if(r>34)p.push(`<text class="gt" x="${cx}" y="${cy+2}" text-anchor="middle">${esc(f(tpl))}</text><text class="gx" x="${cx}" y="${cy+18}" text-anchor="middle">toplam</text>`);
      }else{
        const sa=tur==="sacilim",hi=tur==="histogram";let xm,xM,[mn,mx]=sa?[0,0]:uc();
        if(sa){const xs=V.kat.map(c=>c.d[0]),ys=V.kat.map(c=>c.d[1]);xm=ISLEM.enk[1](xs);xM=ISLEM.enb[1](xs);mn=ISLEM.enk[1](ys);mx=ISLEM.enb[1](ys);const q=(xM-xm||1)*.05,z=(mx-mn||1)*.06;xm-=q;xM+=q;mn-=z;mx+=z;}
        const yt=tikler(mn,mx,Math.max(2,Math.min(5,Math.floor(Y/46))));if(!sa){mx=Math.max(mx,yt.t.at(-1)+(yt.t.at(-1)<mx-1e-9?yt.ad:0));if(!yt.t.includes(mx)&&yt.t.at(-1)<mx)yt.t.push(Number(mx.toPrecision(12)));if(mn<0&&yt.t[0]>mn){mn=yt.t[0]-yt.ad;yt.t.unshift(Number(mn.toPrecision(12)));}}
        const ty=v=>yz?"%"+tr(v,0):sayiYaz(v,by),sol=Math.min(90,Math.max(...yt.t.map(v=>ty(v).length))*6.4+10)+(a.eksenY?16:0),alt=24+(a.eksenX||sa?16:0),us=a.deger&&!sa?18:8,X0=sol,X1=G-10,Y0=us,Y1=Y-alt,py1=v=>Y1-(v-mn)/(mx-mn||1)*(Y1-Y0);
        for(const v of yt.t)p.push(a.izgara!==false||v===0?`<line class="${v===0?"g0":"gg"}" x1="${X0}" x2="${X1}" y1="${py1(v)}" y2="${py1(v)}"/>`:"",`<text class="gx" x="${X0-6}" y="${py1(v)+4}" text-anchor="end">${esc(ty(v))}</text>`);
        const ex=a.eksenX||(sa?V.seri[0].ad:""),ey=a.eksenY||"";if(ex)p.push(`<text class="gx" x="${(X0+X1)/2}" y="${Y-3}" text-anchor="middle">${esc(ex)}</text>`);if(ey)p.push(`<text class="gx" transform="translate(11 ${(Y0+Y1)/2}) rotate(-90)" text-anchor="middle">${esc(ey)}</text>`);
        if(sa){
          const px=v=>X0+(v-xm)/(xM-xm||1)*(X1-X0),xt=tikler(xm,xM,Math.max(2,Math.floor((X1-X0)/90)));for(const v of xt.t)p.push(`<text class="gx" x="${px(v)}" y="${Y1+16}" text-anchor="middle">${esc(sayiYaz(v,by))}</text>`);
          V.kat.forEach((c,i)=>p.push(`<circle class="gn${sinif(c)}" data-i="${i}" data-k="${i}" cx="${px(c.d[0]).toFixed(1)}" cy="${py1(c.d[1]).toFixed(1)}" r="${a.nokta||4.5}" fill="${renk(c,0)}"/>`));
          if(a.egilim&&V.kat.length>2){const xs=V.kat.map(c=>c.d[0]),ys=V.kat.map(c=>c.d[1]),ox=ortala(xs),oy=ortala(ys),sx=topla(xs.map(x=>(x-ox)**2)),sy=topla(ys.map(y=>(y-oy)**2)),xy=topla(xs.map((x,i)=>(x-ox)*(ys[i]-oy)));if(sx>0&&sy>0){const m=xy/sx,b=oy-m*ox,x1=ISLEM.enk[1](xs),x2=ISLEM.enb[1](xs);p.push(`<clipPath id="kp${w.id}"><rect x="${X0}" y="${Y0}" width="${X1-X0}" height="${Y1-Y0}"/></clipPath><line class="ge" clip-path="url(#kp${w.id})" x1="${px(x1)}" y1="${py1(m*x1+b)}" x2="${px(x2)}" y2="${py1(m*x2+b)}"/><text class="gx" x="${X1}" y="${Y0+8}" text-anchor="end">R² = ${tr(xy*xy/(sx*sy),2)}</text>`);}}
        }else{
          const n=V.kat.length,bn=(X1-X0)/n,cz=tur==="cizgi"||tur==="alan",mr=i=>X0+bn*(i+.5),sg=Math.max(1,Math.ceil((hi?64:Math.min(74,Math.max(...V.kat.map(c=>c.ad.length))*6+8))/bn)),kh=Math.max(3,Math.floor(bn*sg/6.2));
          V.kat.forEach((c,i)=>{p.push(`<rect class="gh" data-i="${i}" data-k="${i}" ${odak&&!ctx.kucuk?`tabindex="0" role="button" aria-label="${erisim(c)}"`:""} x="${X0+bn*i}" y="${Y0}" width="${bn}" height="${Y1-Y0+18}"/>`);if(!hi&&i%sg===0)p.push(`<text class="gx${secMi(c)?" sec":""}" x="${mr(i)}" y="${Y1+16}" text-anchor="middle">${esc(c.ad.length>kh?c.ad.slice(0,Math.max(1,kh-1))+"…":c.ad)}</text>`);});
          if(hi){const adm=Math.max(1,Math.ceil(56/bn));for(let i=0;i<=n;i+=adm)p.push(`<text class="gx" x="${X0+bn*i}" y="${Y1+16}" text-anchor="${i===0?"start":i===n?"end":"middle"}">${esc(sayiYaz(i===n?V.mx:V.kat[i].b,by))}</text>`);}
          if(cz){
            const taban1=V.kat.map(()=>0),z=py1(Math.max(mn,Math.min(mx,0)));
            V.seri.forEach((q,j)=>{const alt1=[...taban1],ns=V.kat.map((c,i)=>{const v=c.d[j];if(v==null&&!yg)return null;const y=(v||0)/py(c)+(yg?taban1[i]:0);if(yg)taban1[i]=y;return[mr(i),py1(y)];}),pr=[];let g=[];ns.forEach((q1,i)=>{if(q1)g.push([...q1,i]);else if(g.length){pr.push(g);g=[];}});if(g.length)pr.push(g);
              for(const l of pr){const yol=l.map((q1,i)=>{if(!i||!a.yumusak)return(i?"L":"M")+q1[0].toFixed(1)+" "+q1[1].toFixed(1);const o=l[i-1],m=(o[0]+q1[0])/2;return`C${m.toFixed(1)} ${o[1].toFixed(1)} ${m.toFixed(1)} ${q1[1].toFixed(1)} ${q1[0].toFixed(1)} ${q1[1].toFixed(1)}`;}).join("");
                if(tur==="alan"){const ger=yg?[...l].reverse().map(q1=>`L${q1[0].toFixed(1)} ${py1(alt1[q1[2]]).toFixed(1)}`).join(""):`L${l.at(-1)[0].toFixed(1)} ${z}L${l[0][0].toFixed(1)} ${z}`;p.push(`<path class="gl0" fill="${serR(j)}" fill-opacity="${yg?.55:.14}" d="${yol}${ger}Z"/>`);}
                p.push(`<path class="gl" stroke="${serR(j)}" d="${yol}"/>`);for(const q1 of l){const c=V.kat[q1[2]];if(n<=30||l.length===1||secMi(c))p.push(`<circle class="gn yok2${sinif(c)}" data-k="${q1[2]}" cx="${q1[0].toFixed(1)}" cy="${q1[1].toFixed(1)}" r="4" fill="${serR(j)}"/>`);if(a.deger&&V.seri.length===1&&q1[2]%Math.max(1,Math.ceil(48/bn))===0)p.push(`<text class="gv" x="${q1[0]}" y="${q1[1]-9}" text-anchor="middle">${esc(f(c.d[j]))}</text>`);}}});
          }else{
            const m=V.seri.length,br=hi?bn-2:Math.min(yg||m===1?56:200,bn*.72),tk=yg||m===1?br:(br-(m-1)*2)/m,z=py1(Math.max(mn,0));
            V.kat.forEach((c,i)=>{let u=0,al=0;c.d.forEach((v,j)=>{if(v==null||v===0)return;const q=v/py(c);let t=0;if(yg){t=q>0?u:al;q>0?u+=q:al+=q;}const y1=py1(Math.max(t,t+q)),y2=py1(Math.min(t,t+q)),b=mr(i)-br/2+(yg||m===1?0:j*(tk+2)),yk=Math.max(1,y2-y1-(yg&&y2-y1>4?2:0)),r=Math.min(4,tk/2,yk),son1=!yg||c.d.slice(j+1).every(x=>!(x&&x>0===v>0));
              p.push(`<path class="gm${sinif(c)}" data-i="${i}" data-k="${i}" fill="${v<0&&m===1&&!renkKat?"var(--eksi)":renk(c,j)}" d="${!son1?`M${b} ${y1}h${tk}v${yk}h${-tk}Z`:v>0?`M${b} ${y1+yk}v${-(yk-r)}q0 ${-r} ${r} ${-r}h${tk-2*r}q${r} 0 ${r} ${r}v${yk-r}Z`:`M${b} ${y1}v${yk-r}q0 ${r} ${r} ${r}h${tk-2*r}q${r} 0 ${r} ${-r}v${-(yk-r)}Z`}"/>`);
              if(a.deger&&(!yg&&tk>=26))p.push(`<text class="gv" x="${b+tk/2}" y="${v>0?y1-5:y2+13}" text-anchor="middle">${esc(f(v))}</text>`);});});
          }
          if(ort!=null)p.push(`<line class="ge" x1="${X0}" x2="${X1}" y1="${py1(ort)}" y2="${py1(ort)}"/><text class="gx" x="${X1}" y="${py1(ort)-5}" text-anchor="end">Ortalama ${esc(f(ort))}</text>`);
          if(hi)for(const[ac,ad,v]of[[a.ortalama,"Ortalama",V.ort],[a.ortanca,"Ortanca",V.ortanca]])if(ac){const x=X0+(v-V.mn)/(V.mx-V.mn||1)*(X1-X0),sg1=x>(X0+X1)/2;p.push(`<line class="ge" x1="${x}" x2="${x}" y1="${Y0}" y2="${Y1}"/><text class="gx" x="${x+(sg1?-5:5)}" y="${Y0+(ad==="Ortanca"?22:9)}" text-anchor="${sg1?"end":"start"}">${ad} ${esc(f(v))}</text>`);}
        }
      }
      bg.innerHTML=`<svg width="${G}" height="${Y}" role="group" aria-label="${esc(bas||oto)}">${p.join("")}</svg>`;
    };
    el._cizim=ciz;ciz();goz.disconnect();goz.observe(bg);
  });
}
const gS=a=>seriliMi(a),gG=a=>a.kategori==="grup"&&!["sacilim","histogram"].includes(a.cizim);
const GRAFIK_FORM=[T_KAYNAK,{k:"cizim",t:"turler",ad:"Grafik türü",o:GRAFIK},
{t:"grup",ad:"Veri",acik:true,ic:[
  {k:"kategori",t:"sec",ad:"Neye göre çizilsin",o:[["kayit","Her kayıt ayrı"],["grup","Bir alana göre grupla"],["alanlar","Alanları karşılaştır"]],iste:a=>!["sacilim","histogram"].includes(a.cizim)},
  {k:"grup",t:"alan",ad:"Gruplama alanı",iste:gG},
  {k:"tarihAra",t:"sec",ad:"Tarih aralığı",o:[["yil","Yıl"],["ay","Ay"],["gun","Gün"]],iste:a=>gG(a)&&tip(a.kaynak,a.grup)==="tarih"},
  {k:"islem",t:"sec",ad:"Hesap",o:ISLEMLER,iste:a=>gG(a)||a.kategori==="alanlar"&&!["sacilim","histogram"].includes(a.cizim)},
  {k:"alan",t:"alan",ad:"Değer",sayi:true,iste:a=>a.cizim!=="sacilim"&&!(gG(a)&&a.islem==="adet")},
  {k:"x",t:"alan",ad:"Yatay eksen",sayi:true,iste:a=>a.cizim==="sacilim"},{k:"y",t:"alan",ad:"Dikey eksen",sayi:true,iste:a=>a.cizim==="sacilim"},
  {k:"ekler",t:"alanlar",ad:"Yanına eklenecek değerler",sayi:true,haric:"alan",iste:a=>(gS(a)||a.kategori==="alanlar"&&["pasta","halka"].includes(a.cizim))&&!(gG(a)&&(a.bol||a.islem==="adet"))},
  {k:"bol",t:"alan",ad:"Renklere böl",bos:"Bölme",iste:a=>gS(a)&&gG(a)},
  {k:"kutu",t:"sayi",ad:"Aralık sayısı",min:2,max:60,v:10,iste:a=>a.cizim==="histogram"},
  {k:"duzen",t:"sec",ad:"Sıralama",o:[["","Otomatik"],["buyuk","Büyükten küçüğe"],["kucuk","Küçükten büyüğe"],["ad","Ada göre"],["veri","Verideki sıra"]],iste:a=>!["sacilim","histogram"].includes(a.cizim)},
  {k:"adet",t:"sayi",ad:"En çok kaç tane",min:1,max:200,iste:a=>!["sacilim","histogram"].includes(a.cizim)&&a.kategori!=="alanlar"},
  {k:"diger",t:"ac",ad:"Kalanları \"Diğer\" altında topla",vf:a=>["pasta","halka"].includes(a.cizim),iste:a=>!["sacilim","histogram"].includes(a.cizim)&&a.kategori!=="alanlar"},
  {k:"bosKat",t:"ac",ad:"Boş değerleri de göster",iste:gG},
  T_GORUNUR,T_HEDEF_G]},
{t:"grup",ad:"Görünüş",ic:[
  {k:"baslik",t:"metin",ad:"Başlık"},{k:"alt",t:"metin",ad:"Alt başlık"},
  {k:"yigin",t:"sec",ad:"Çoklu değer",o:[["yan","Yan yana"],["yigin","Üst üste"],["yuzde","Yüzde olarak"]],iste:gS},
  {k:"renkTur",t:"sec",ad:"Renk",o:[["tek","Tek renk"],["kategori","Her birine ayrı"],["katman","Haritadaki renkler"]],iste:a=>!["histogram","pasta","halka"].includes(a.cizim)},{k:"renkTur",t:"turler",ad:"Renk",o:[["kategori","Her birine ayrı"],["katman","Haritadaki renkler"]],iste:a=>["pasta","halka"].includes(a.cizim)},
  {k:"renk",t:"renk",ad:"Ana renk",iste:a=>(a.renkTur||"tek")==="tek"&&!["pasta","halka"].includes(a.cizim)},
  {k:"deger",t:"ac",ad:"Değerleri yaz",vf:a=>["cubuk","pasta","halka"].includes(a.cizim||"cubuk"),iste:a=>a.cizim!=="sacilim"&&a.cizim!=="histogram"},
  {k:"kisalt",t:"ac",ad:"Büyük sayıları kısalt (bin, mn)",v:true},{k:"ondalik",t:"sayi",ad:"Ondalık basamak",min:0,max:6,bosluk:"Otomatik"},{k:"birim",t:"metin",ad:"Birim"},
  {k:"lejant",t:"sec",ad:"Lejant yeri",o:[["alt","Altta"],["ust","Üstte"],["sag","Sağda"],["yok","Gösterme"]],iste:a=>!["sacilim","histogram"].includes(a.cizim)},
  {k:"izgara",t:"ac",ad:"Yatay çizgiler",v:true,iste:a=>!["cubuk","pasta","halka"].includes(a.cizim||"cubuk")},
  {k:"yumusak",t:"ac",ad:"Yumuşak çizgi",iste:a=>["cizgi","alan"].includes(a.cizim)},
  {k:"ortalama",t:"ac",ad:"Ortalama çizgisi",iste:a=>!["sacilim","pasta","halka"].includes(a.cizim)},{k:"ortanca",t:"ac",ad:"Ortanca çizgisi",iste:a=>a.cizim==="histogram"},
  {k:"egilim",t:"ac",ad:"Eğilim çizgisi ve R²",iste:a=>a.cizim==="sacilim"},{k:"nokta",t:"sayi",ad:"Nokta boyutu",min:2,max:14,v:4.5,iste:a=>a.cizim==="sacilim"},
  {k:"eksenX",t:"metin",ad:"Yatay eksen yazısı",iste:a=>!["cubuk","pasta","halka"].includes(a.cizim||"cubuk")},{k:"eksenY",t:"metin",ad:"Dikey eksen yazısı",iste:a=>!["cubuk","pasta","halka"].includes(a.cizim||"cubuk")}]}];

function gostergeCiz(el,w,ctx){canli(el,()=>{
  const a=w.ayar,s=a.kaynak;if(!hazirMi(s))return yuksuz(el,"gosterge",s);
  const is=ISLEM[a.islem]?a.islem:"toplam",k=kayitW(ctx,w),v=hesapla(k,a.alan,is),b={kisalt:a.kisalt,ondalik:a.ondalik},yz=(x,o)=>(a.onek||"")+sayiYaz(x,{...b,...o})+(a.birim?" "+a.birim:"");
  const kars=a.karsi||"yok",bic=a.bicim||"sade",olcek=bic==="halka"||bic==="cubuk",pay=["toplam","adet","farkli"].includes(is),tum=(kars==="tum"||olcek&&kars!=="hedef"&&a.enb==null)?hesapla(tabanKayit(ctx.app,s),a.alan,is):null;
  const alAd=alanAdi(ctx.app,s,a.alan),oto=is==="adet"?"Kayıt sayısı":alAd+", "+ISLEM[is][0].toLocaleLowerCase("tr");let alt=null;
  const fark=(o,ad)=>{if(o==null||v==null||!o)return null;const f=(v-o)/Math.abs(o)*100,y=Math.abs(f)<.005?0:f>0?1:-1,iyi=y*(a.ters?-1:1);return h("span",{class:"gf"+(iyi>0?" iyi":iyi<0?" kot":"")},y!==0&&ikon(y>0?"yukari":"asagi",13),h("b",{},"%"+tr(Math.abs(f),Math.abs(f)>=100?0:1)),h("span",{},ad));};
  if(kars==="tum")alt=pay?tum?h("span",{class:"gf"},h("b",{},"%"+tr((v||0)/tum*100,1)),h("span",{},"tümü "+yz(tum))):null:fark(tum,"tümüne göre");
  if(kars==="alan"&&a.alan2)alt=fark(hesapla(k,a.alan2,is),alanAdi(ctx.app,s,a.alan2)+" değerine göre");
  if(kars==="hedef"&&a.hedefDeger)alt=h("span",{class:"gf"},h("b",{},"%"+tr((v||0)/a.hedefDeger*100,1)),h("span",{},"hedef "+yz(a.hedefDeger)));
  let renk=a.renk||"";for(const e of a.esik||[])if(v!=null&&e.deger!==""&&e.deger!=null&&OP[e.op]?.(v,+e.deger))renk=e.renk;
  const mn=a.enk??0,mx=kars==="hedef"&&a.hedefDeger?a.hedefDeger:a.enb??tum??1,o=v==null?0:Math.max(0,Math.min(1,(v-mn)/(mx-mn||1))),et=h("span",{class:"ge1"},metinDoldur(ctx,w,a.etiket).m||oto),dg=h("strong",{},v==null?"yok":(a.onek||"")+sayiYaz(v,b),a.birim&&v!=null&&h("em",{},a.birim)),nt=a.alt&&h("small",{},metinDoldur(ctx,w,a.alt).m);
  const kap=h("div",{class:`gst b-${bic} y-${a.boyut||"orta"} h-${a.hiza||"sol"}`,style:renk?{"--gr":renk}:null});
  if(bic==="halka"){const R=42,C=2*Math.PI*R*.75;kap.append(h("div",{class:"ghk",html:`<svg viewBox="0 0 100 88" aria-hidden="true"><g transform="rotate(135 50 50)"><circle cx="50" cy="50" r="${R}" class="ghz" stroke-dasharray="${C} 400"/><circle cx="50" cy="50" r="${R}" class="ghd" stroke-dasharray="${C*o} 400"/></g></svg>`}),h("div",{class:"ghy"},dg,et,alt,nt));}
  else kap.append(...[bic==="simge"&&h("i",{class:"wbi"},ikon(IKON[a.simge]?a.simge:IKON[is]?is:"gosterge",20)),h("div",{class:"gic"},et,dg,bic==="cubuk"&&h("div",{class:"gcz"},h("i",{style:{width:o*100+"%"}})),alt,nt)].filter(Boolean));
  if((w.eylem||[]).some(e=>e.olay==="tik")){kap.setAttribute("role","button");kap.tabIndex=0;kap.classList.add("tkl");kap.onclick=()=>{eylemYap(ctx,w,"tik",{src:kok1(s),id:k.map(r=>r.id)});bildir(ctx);};kap.onkeydown=e=>{if(e.key==="Enter")kap.click();};}
  govde(el,kap);});}
const GOSTERGE_FORM=[T_KAYNAK,{k:"islem",t:"sec",ad:"Hesap",o:ISLEMLER},{k:"alan",t:"alan",ad:"Alan",sayi:a=>a.islem!=="farkli",iste:a=>a.islem!=="adet"},
{k:"bicim",t:"turler",ad:"Biçim",o:[["sade","Sade"],["simge","Simgeli"],["cubuk","İlerleme"],["halka","Kadran"]]},
{t:"grup",ad:"Yazı ve sayı",ic:[{k:"etiket",t:"metin",ad:"Başlık"},{k:"alt",t:"metin",ad:"Alt yazı"},{k:"onek",t:"metin",ad:"Önek"},{k:"birim",t:"metin",ad:"Birim"},{k:"kisalt",t:"ac",ad:"Büyük sayıyı kısalt (bin, mn)"},{k:"ondalik",t:"sayi",ad:"Ondalık basamak",min:0,max:6,bosluk:"Otomatik"}]},
{t:"grup",ad:"Karşılaştırma",ic:[{k:"karsi",t:"sec",ad:"Neyle karşılaştırılsın",o:[["yok","Karşılaştırma yok"],["tum","Filtresiz bütün kayıtlar"],["alan","Başka bir alan"],["hedef","Elle yazılan hedef"]]},{k:"alan2",t:"alan",ad:"Karşılaştırılan alan",sayi:true,bos:"Seç",iste:a=>a.karsi==="alan"},{k:"hedefDeger",t:"sayi",ad:"Hedef",iste:a=>a.karsi==="hedef"},{k:"ters",t:"ac",ad:"Azalması iyi",iste:a=>["alan","tum"].includes(a.karsi)},{k:"enk",t:"sayi",ad:"En küçük değer",bosluk:"0",iste:a=>["halka","cubuk"].includes(a.bicim)},{k:"enb",t:"sayi",ad:"En büyük değer",bosluk:"Filtresiz sonuç",iste:a=>["halka","cubuk"].includes(a.bicim)&&a.karsi!=="hedef"}]},
{t:"grup",ad:"Görünüş",ic:[{k:"boyut",t:"sec",ad:"Boyut",o:[["orta","Orta"],["kucuk","Küçük"],["buyuk","Büyük"]]},{k:"hiza",t:"sec",ad:"Hizalama",o:[["sol","Sola"],["orta","Ortaya"]]},{k:"simge",t:"ikon",ad:"Simge",iste:a=>a.bicim==="simge"},{k:"renk",t:"renk",ad:"Renk"},{k:"esik",t:"esik",ad:"Değere göre renk"},T_GORUNUR,T_HEDEF_G]}];

const urlMu=v=>typeof v==="string"&&/^https?:\/\/\S+$/i.test(v);
function tabloCiz(el,w,ctx){
  const a=w.ayar,arc=a.araclar||[];let si=0,sr=a.sirala?[[a.sirala,!!a.siralaTers]]:[],q="",giz=new Set(),yal=false,gor=!!a.gorunur,sonT=null,dizi=[];
  const sek=()=>[{kaynak:a.kaynak,alanlar:a.alanlar,ad:a.ad1},...(a.sekmeler||[])],S=()=>sek()[si]||sek()[si=0];
  const gir=h("input",{type:"search",placeholder:"Tabloda ara","aria-label":"Tabloda ara",oninput:()=>{q=duzYazi(gir.value.trim());el._n=0;ciz();}}),ust=h("div",{class:"tbu"}),kut=h("div",{class:"tbk"}),alt=h("div",{class:"tba"});
  const kap=h("div",{class:`tbw s-${a.satir||"normal"}${a.zebra?" zeb":""}${a.sar?" sar":""}${a.sabitSutun?" sab":""}`},ust,kut,alt);el.replaceChildren(kap);
  const satirlar=()=>{const g=S(),src=kok1(g.kaynak),al=(g.alanlar||["ad"]).filter(x=>alanlar(src)[x]);let k=kayitW(ctx,w,g.kaynak,gor);if(q)k=k.filter(r=>al.some(x=>duzYazi(degerYaz(r[x])).includes(q)));if(yal){const s=new Set(ctx.rt.sec[src]||[]);k=k.filter(r=>s.has(r.id));}
    for(const[x,t]of[...sr].reverse())if(alanlar(src)[x]&&k.length)k=sirala(k,x,tip(src,x)==="sayi"?!t:t);return{g,src,al,gr:al.filter(x=>!giz.has(x)),k};};
  const ustCiz1=()=>{
    const g=S(),dg=(i,ad,f,on)=>h("button",{type:"button",class:"wd",title:ad,"aria-label":ad,"aria-pressed":on==null?null:String(on),onclick:f},ikon(i,16)),sk=sek();
    ust.hidden=!(a.baslik||sk.length>1||arc.length);
    ust.replaceChildren(...[a.baslik&&h("h4",{},a.baslik),sk.length>1&&h("div",{class:"tbs",role:"tablist"},sk.map((x,i)=>h("button",{type:"button",role:"tab","aria-selected":String(i===si),onclick:()=>{si=i;sr=[];giz=new Set();el._n=0;ustCiz1();ciz();}},x.ad||katmanAl(x.kaynak)?.ad||"Veri yok"))),h("span",{class:"yay"}),arc.includes("ara")&&h("label",{class:"wara"},ikon("arama",15),gir),
      arc.includes("secili")&&dg("secim","Yalnızca seçilenleri göster",()=>{yal=!yal;ustCiz1();ciz();},yal),arc.includes("gorunur")&&dg("harita","Haritada görünenleri göster",()=>{gor=!gor;el._gorunur=gor;ustCiz1();ciz();},gor),
      arc.includes("sutun")&&dg("sutun","Sütunları göster ya da gizle",e=>{const{al,src}=satirlar();acilir(e.currentTarget,al.map(x=>h("label",{class:"kl"},h("input",{type:"checkbox",checked:!giz.has(x),onchange:v=>{v.target.checked?giz.delete(x):giz.add(x);ciz();}}),alanAdi(ctx.app,src,x))));}),
      arc.includes("csv")&&dg("indir","CSV olarak indir",()=>{const{gr,src,k}=satirlar();csvYaz(katmanAl(src)?.ad||"tablo",gr.map(x=>alanAdi(ctx.app,src,x)),k.map(r=>gr.map(x=>r[x])));})].filter(Boolean));
  };
  const ciz=()=>{
    const g=S();if(!hazirMi(g.kaynak)){alt.hidden=true;return kut.replaceChildren(bosluk("tablo",veriDurum(g.kaynak)));}
    const{src,gr,k}=satirlar(),s=ctx.rt.sec[src]||[],sk=new Set(s),t0=kut.querySelector(".tb"),y0=t0?.scrollTop||0,x0=t0?.scrollLeft||0,ilk=s.length?k.findIndex(r=>r.id===s[0]):-1,n=Math.max(el._n||SAYFA,ilk+20),d=k.slice(0,n);dizi=k;
    const sayi=x=>tip(src,x)==="sayi",hc=(r,x)=>{const v=r[x];return urlMu(v)?h("a",{href:v,target:"_blank",rel:"noopener noreferrer",onclick:e=>e.stopPropagation()},"Aç"):q?vurgula(degerYaz(v),q):degerYaz(v);};
    const tik=(e,r,i)=>{if(getSelection()?.toString())return;if(e.shiftKey&&sonT!=null){const j=dizi.findIndex(z=>z.id===sonT);if(j>=0)return sec(ctx,w,src,dizi.slice(Math.min(i,j),Math.max(i,j)+1).map(z=>z.id));}sonT=r.id;sec(ctx,w,src,r.id,e.ctrlKey||e.metaKey);};
    const tab=h("table",{},h("thead",{},h("tr",{},a.numara&&h("th",{class:"no"},"#"),gr.map(x=>{const o=sr.findIndex(z=>z[0]===x),t=o>=0?sr[o][1]:null;return h("th",{class:sayi(x)?"r":"","aria-sort":o<0?null:t?"descending":"ascending"},h("button",{type:"button",title:"Sırala, Shift ile ikinci sütun eklenir",onclick:e=>{const yeni=o<0?[x,false]:t?null:[x,true];sr=e.shiftKey?[...sr.filter(z=>z[0]!==x),...(yeni?[yeni]:[])]:yeni?[yeni]:[];ciz();}},h("span",{},alanAdi(ctx.app,src,x)),h("i",{class:"so"},o<0?"":(t?"↓":"↑")+(sr.length>1?o+1:""))));}))),
      h("tbody",{},d.map((r,i)=>h("tr",{class:sk.has(r.id)?"sec":"",tabindex:i===Math.max(0,ilk)?0:-1,"data-id":r.id,onclick:e=>tik(e,r,i)},a.numara&&h("td",{class:"no"},i+1),gr.map(x=>h("td",{class:sayi(x)?"r":"",title:!a.sar&&String(r[x]??"").length>28?String(r[x]):null},hc(r,x)))))),
      a.toplam&&k.length>0&&h("tfoot",{},h("tr",{},a.numara&&h("td",{}),gr.map((x,i)=>h("td",{class:sayi(x)?"r":""},sayi(x)?sayiYaz(hesapla(k,x,a.toplam)):i===0?ISLEM[a.toplam][0]:"")))));
    const tb=h("div",{class:"tb",onkeydown:e=>{const t=e.target.closest("tr[data-id]");if(!t)return;const y=e.key==="ArrowDown"?t.nextElementSibling:e.key==="ArrowUp"?t.previousElementSibling:null;if(y){e.preventDefault();y.focus();}if(e.key==="Enter"||e.key===" "){e.preventDefault();sec(ctx,w,src,+t.dataset.id,e.ctrlKey);}}},tab,!k.length&&h("p",{class:"yok"},a.bos||(q?"Aramaya uyan kayıt yok":"Kayıt yok")),dahaFazla(el,n,k.length));
    const od=kut.contains(document.activeElement)&&document.activeElement.closest("tr")?.dataset.id;kut.replaceChildren(tb);tb.scrollTop=y0;tb.scrollLeft=x0;if(od)tb.querySelector(`tr[data-id="${od}"]`)?.focus({preventScroll:true});
    const y=tb.querySelector("tr.sec");if(y&&!el.matches(":hover")&&el._sonSec!==s[0])tb.scrollTop=y.offsetTop-tb.clientHeight/2;el._sonSec=s[0];
    alt.hidden=a.altbilgi===false;alt.replaceChildren(h("span",{},`${tr(k.length)} kayıt`+(s.length?`, ${tr(s.length)} seçili`:"")),...(s.length?[h("button",{type:"button",class:"szg",onclick:()=>sec(ctx,w,src,null)},"Seçimi kaldır")]:[]));
  };
  el._gorunur=gor;ustCiz1();canli(el,()=>{if(sek().length>1)ustCiz1();ciz();});
}
const TABLO_ARAC=[["ara","Arama kutusu"],["secili","Yalnızca seçilenler"],["gorunur","Haritada görünenler"],["sutun","Sütun gizleme"],["csv","CSV indirme"]];
const TABLO_FORM=[T_KAYNAK,{k:"alanlar",t:"alanlar",ad:"Sütunlar"},{k:"sekmeler",t:"sekmeler",ad:"Ek sekmeler"},{k:"ad1",t:"metin",ad:"İlk sekmenin adı",iste:a=>a.sekmeler?.length},
{t:"grup",ad:"Araçlar",acik:true,ic:[{k:"araclar",t:"coklu",ad:"Üstteki araçlar",o:TABLO_ARAC},T_GORUNUR,{...T_HEDEF,iste:a=>a.gorunur||a.araclar?.includes("gorunur")}]},
{t:"grup",ad:"Sıralama ve toplam",ic:[{k:"sirala",t:"alan",ad:"İlk sıralama",bos:"Verideki sıra"},{k:"siralaTers",t:"ac",ad:"Büyükten küçüğe",iste:a=>a.sirala},{k:"toplam",t:"sec",ad:"Alt satırdaki hesap",o:[["","Yok"],...ISLEMLER.filter(x=>!["adet","farkli"].includes(x[0]))]}]},
{t:"grup",ad:"Görünüş",ic:[{k:"baslik",t:"metin",ad:"Başlık"},{k:"satir",t:"sec",ad:"Satır aralığı",o:[["normal","Normal"],["sik","Sık"],["genis","Geniş"]]},{k:"zebra",t:"ac",ad:"Satırlar bir açık bir koyu"},{k:"numara",t:"ac",ad:"Sıra numarası"},{k:"sabitSutun",t:"ac",ad:"İlk sütun sabit kalsın"},{k:"sar",t:"ac",ad:"Uzun yazı alt satıra geçsin"},{k:"altbilgi",t:"ac",ad:"Kayıt sayısını altta göster",v:true},{k:"bos",t:"metin",ad:"Kayıt yokken yazı"}]}];
function acilir(d,ic){
  document.querySelector(".aclk")?.remove();const s=d.closest(".sahne")||d.closest("dialog")||document.body,r=d.getBoundingClientRect(),b=s.getBoundingClientRect(),o=b.width/(s.offsetWidth||1),m=h("div",{class:"aclk"},ic);s.append(m);
  m.style.left=Math.max(6,Math.min((r.right-b.left)/o-m.offsetWidth,s.offsetWidth-m.offsetWidth-6))+"px";const y=(r.bottom-b.top)/o+4;m.style.top=Math.max(6,y+m.offsetHeight>s.offsetHeight-6?(r.top-b.top)/o-m.offsetHeight-4:y)+"px";
  const kp=e=>{if(m.contains(e.target))return;m.remove();removeEventListener("pointerdown",kp,true);};setTimeout(()=>addEventListener("pointerdown",kp,true));return m;
}
function listeCiz(el,w,ctx){
  const a=w.ayar;let q="",sr=a.sirala||"ad",ters=!!a.siralaTers,sonT=null;const s0=a.kaynak,src=kok1(s0);
  const gir=h("input",{type:"search",placeholder:a.ipucu||"Listede ara","aria-label":"Listede ara",oninput:()=>{q=duzYazi(gir.value.trim());el._n=0;ciz();}}),kut=h("div",{class:"lsk"});
  const secenek=[...new Set([a.sirala||"ad","ad",...sayilar(s0).slice(0,8)])].filter(x=>alanlar(s0)[x]);
  const say=h("small",{}),ust=(a.baslik||a.arama||a.siralaSec)&&h("div",{class:"lsu"},a.baslik&&h("header",{class:"wb"},h("h4",{},a.baslik),say),a.arama&&h("label",{class:"wara"},ikon("arama",15),gir),a.siralaSec&&h("div",{class:"lss"},h("select",{"aria-label":"Sıralama",onchange:e=>{sr=e.target.value;ciz();}},secenek.map(x=>h("option",{value:x,selected:x===sr},alanAdi(ctx.app,s0,x)))),h("button",{type:"button",class:"wd",title:"Sırayı ters çevir","aria-label":"Sırayı ters çevir",onclick:()=>{ters=!ters;ciz();}},ikon("sirala",16))));
  el.replaceChildren(h("div",{class:"lsw"},ust,kut));
  const ciz=()=>{
    if(!hazirMi(s0))return kut.replaceChildren(bosluk("liste",veriDurum(s0)));
    let k=sirala(kayitW(ctx,w),sr,ters);if(a.gorselli&&a.resimAlan)k=k.filter(r=>guvenliResim(r[a.resimAlan]));const yz=(t,r)=>doldur(t||"",r,x=>x);if(q)k=k.filter(r=>duzYazi(yz((a.ust||"{ad}")+" "+(a.alt||""),r)).includes(q));say.textContent=tr(k.length);
    const s=ctx.rt.sec[src]||[],sk=new Set(s),n=Math.max(el._n||SAYFA,s.length?k.findIndex(r=>r.id===s[0])+20:0),y0=kut.querySelector(".ls")?.scrollTop||0,en=a.sagAlan&&a.sagCubuk?kayitW(ctx,w).reduce((x,r)=>Math.max(x,Math.abs(+r[a.sagAlan]||0)),1e-9):0;
    const L=h("div",{class:`ls b-${a.bicim||"satir"}`,style:{"--ss":Math.max(1,Math.min(4,a.sutun||1))}},k.slice(0,n).map((r,i)=>{const im=a.resimAlan&&guvenliResim(r[a.resimAlan]),v=a.sagAlan?r[a.sagAlan]:null;return h("button",{type:"button","data-id":r.id,"aria-pressed":String(sk.has(r.id)),class:sk.has(r.id)?"sec":"",onclick:e=>{if(e.shiftKey&&sonT!=null){const j=k.findIndex(z=>z.id===sonT);if(j>=0)return sec(ctx,w,src,k.slice(Math.min(i,j),Math.max(i,j)+1).map(z=>z.id));}sonT=r.id;sec(ctx,w,src,r.id,e.ctrlKey||e.metaKey);}},
      a.resimAlan&&h("span",{class:"lsr"},im?h("img",{src:im,alt:"",loading:"lazy"}):ikon("gorsel",18)),a.numara&&h("span",{class:"lsn"},i+1),h("span",{class:"lsy"},h("b",{},vurgula(yz(a.ust||"{ad}",r),q)),a.alt&&h("span",{},vurgula(yz(a.alt,r),q)),en>0&&typeof v==="number"&&h("span",{class:"lsc"},h("i",{style:{width:Math.abs(v)/en*100+"%"}}))),a.sagAlan&&h("span",{class:"lsv"},typeof v==="number"?sayiYaz(v,{kisalt:a.kisalt}):degerYaz(v)));}),!k.length&&h("p",{class:"yok"},a.bos||(q?"Aramaya uyan kayıt yok":"Kayıt yok")),dahaFazla(el,n,k.length));
    const od=kut.contains(document.activeElement)&&document.activeElement.dataset.id;kut.replaceChildren(L);L.scrollTop=y0;if(od)L.querySelector(`[data-id="${od}"]`)?.focus({preventScroll:true});
    const y=L.querySelector(".sec");if(y&&!el.matches(":hover")&&(y.offsetTop<L.scrollTop||y.offsetTop+y.offsetHeight>L.scrollTop+L.clientHeight))L.scrollTop=y.offsetTop-L.clientHeight/2;
  };
  canli(el,ciz);
}
const LISTE_FORM=[T_KAYNAK,{k:"ust",t:"metin",ad:"Üst satır",bosluk:"{ad}"},{k:"alt",t:"metin",ad:"Alt satır"},{t:"not",ad:"Alan eklemek için {alan} ya da {alan|sayi} yaz. Kısa adlar Veri bölümünde görünür."},
{t:"grup",ad:"İçerik",acik:true,ic:[{k:"sagAlan",t:"alan",ad:"Sağdaki değer",bos:"Yok"},{k:"sagCubuk",t:"ac",ad:"Değeri çubukla da göster",iste:a=>a.sagAlan&&tip(a.kaynak,a.sagAlan)==="sayi"},{k:"kisalt",t:"ac",ad:"Büyük sayıyı kısalt",iste:a=>a.sagAlan},{k:"resimAlan",t:"alan",ad:"Görsel adresi olan alan",bos:"Görsel yok"},{k:"gorselli",t:"ac",ad:"Yalnızca görseli olanlar",iste:a=>a.resimAlan},{k:"numara",t:"ac",ad:"Sıra numarası"}]},
{t:"grup",ad:"Arama ve sıralama",ic:[{k:"sirala",t:"alan",ad:"Sıralama"},{k:"siralaTers",t:"ac",ad:"Sırayı ters çevir"},{k:"arama",t:"ac",ad:"Arama kutusu"},{k:"ipucu",t:"metin",ad:"Kutudaki yazı",iste:a=>a.arama},{k:"siralaSec",t:"ac",ad:"Sıralama kullanıcıya bırakılsın"},T_GORUNUR,T_HEDEF_G]},
{t:"grup",ad:"Görünüş",ic:[{k:"baslik",t:"metin",ad:"Başlık"},{k:"bicim",t:"sec",ad:"Biçim",o:[["satir","Çizgili satırlar"],["kart","Kartlar"],["galeri","Büyük görselli kartlar"]]},{k:"sutun",t:"sayi",ad:"Yan yana kaç tane",min:1,max:4,v:1},{k:"bos",t:"metin",ad:"Kayıt yokken yazı"}]}];
function bilgiCiz(el,w,ctx){let sira=0,im="";canli(el,()=>{
  const a=w.ayar,src=a.tum&&(ctx.rt.sec[ctx.rt.sonSec]||[]).length?ctx.rt.sonSec:kok1(a.kaynak);if(!hazirMi(src))return yuksuz(el,"bilgi",src);
  const s=new Set(ctx.rt.sec[src]||[]),l=s.size?KATMAN[src].kayit.filter(r=>s.has(r.id)):a.tumu?kayitlar(ctx,a.tum?src:a.kaynak,w.id):[],y=src+[...s].join();if(y!==im){im=y;sira=0;}
  if(!l.length)return el.replaceChildren(bosluk("bilgi",a.bos||"Haritadan ya da listeden bir kayıt seçilince burada açılır"));
  sira=Math.max(0,Math.min(sira,l.length-1));const r=l[sira],git=d=>{sira=(sira+d+l.length)%l.length;el._guncel();},m=a.yakin&&hedefHarita(ctx,a),dg=(i,ad,f)=>h("button",{type:"button",class:"wd",title:ad,"aria-label":ad,onclick:f},ikon(i,16)),pop=a.icerik==="popup",al=(src===kok1(a.kaynak)?a.alanlar||[]:Object.keys(alanlar(src)).slice(0,12)).filter(x=>x!=="ad"&&alanlar(src)[x]&&!(a.bosGizle&&bosMu(r[x])));
  const ust0=el.querySelector(".blk1")?.scrollTop||0,ar=[a.gezin!==false&&l.length>1&&[dg("ok","Önceki kayıt",()=>git(-1)),h("span",{class:"bls"},`${tr(sira+1)} / ${tr(l.length)}`),dg("sagok","Sonraki kayıt",()=>git(1))],m&&dg("konum","Haritada yakınlaş",()=>ctx.rt.harita[m.id]?.git(src,[r.id])),a.sil!==false&&s.size>0&&dg("kapat","Seçimi kaldır",()=>sec(ctx,w,src,null))].flat().filter(Boolean);
  el.replaceChildren(h("div",{class:"blw"},(ar.length>0||!pop)&&h("header",{class:"wb"},h("div",{class:"wbt"},!pop&&h("h4",{},doldur(a.baslik||"{ad}",r,x=>x)),a.tum&&!pop&&h("p",{},KATMAN[src].ad)),ar),h("div",{class:"blk1"+(pop?" pp1":"")},pop?popupCiz(popupKod(ctx.app,src),r,ctx.app,src):h("dl",{class:"bl"},al.map(x=>[h("dt",{},alanAdi(ctx.app,src,x)),h("dd",{},urlMu(r[x])?h("a",{href:r[x],target:"_blank",rel:"noopener noreferrer"},"Aç"):bosMu(r[x])?"yok":degerYaz(r[x]))])))));
  el.querySelector(".blk1").scrollTop=ust0;});}
const BILGI_FORM=[T_KAYNAK,{k:"tum",t:"ac",ad:"Hangi katmandan seçilirse onu göster"},{k:"icerik",t:"sec",ad:"İçerik",o:[["alanlar","Alan listesi"],["popup","Katmanın pop-up tasarımı"]]},{k:"alanlar",t:"alanlar",ad:"Alanlar",iste:a=>a.icerik!=="popup"},{k:"baslik",t:"metin",ad:"Başlık",bosluk:"{ad}",iste:a=>a.icerik!=="popup"},
{t:"grup",ad:"Araçlar",acik:true,ic:[{k:"gezin",t:"ac",ad:"Kayıtlar arasında gezinme",v:true},{k:"tumu",t:"ac",ad:"Seçim yokken bütün kayıtlar gezilsin"},{k:"yakin",t:"ac",ad:"Haritada yakınlaş düğmesi"},{...T_HEDEF,iste:a=>a.yakin},{k:"sil",t:"ac",ad:"Seçimi kaldır düğmesi",v:true},{k:"bosGizle",t:"ac",ad:"Boş alanları gizle",iste:a=>a.icerik!=="popup"},{k:"bos",t:"metin",ad:"Seçim yokken yazı"}]}];

const YAZITIPI=[["","Temanın yazı tipi"],["Segoe UI","Segoe UI"],["Georgia","Georgia"],["Verdana","Verdana"],["Trebuchet MS","Trebuchet MS"],["Consolas","Consolas"]];
function zenginYazi(s){
  const ic=t=>esc2(t).replace(/\[([^\]\n]+)\]\(([^)\s"'<>]+)\)/g,(t,y,u)=>`<a href="${/^s:/.test(u)?"#"+u:adresDuz(u)}">${y}</a>`).replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>").replace(/(^|[^*\w])\*([^*\s][^*\n]*?)\*(?![*\w])/g,"$1<em>$2</em>");
  const out=[];let ls=null,p=[];const kp=()=>{if(p.length){out.push("<p>"+p.join("<br>")+"</p>");p=[];}},kl=()=>{if(ls){out.push(`<${ls.t}>${ls.o.map(x=>"<li>"+x+"</li>").join("")}</${ls.t}>`);ls=null;}};
  for(const r of String(s||"").split(/\r?\n/)){
    let m;if((m=/^(#{1,3})\s+(.+)$/.exec(r))){kp();kl();out.push(`<h${m[1].length+1}>${ic(m[2])}</h${m[1].length+1}>`);}
    else if((m=/^\s*(?:([-•])|\d+[.)])\s+(.+)$/.exec(r))){kp();const t=m[1]?"ul":"ol";if(ls&&ls.t!==t)kl();ls??={t,o:[]};ls.o.push(ic(m[2]));}
    else{kl();if(r.trim())p.push(ic(r));else if(p.length)kp();else out.push('<p class="bosl"></p>');}
  }
  kp();kl();return out.join("");
}
function metinCiz(el,w,ctx){canli(el,()=>{
  const a=w.ayar,o=el.closest(".wk")?._r?.yazi||(ctx.ekran==="telefon"&&a.boyut>26?.7:1),v=metinDoldur(ctx,w,zenginYazi(a.metin),esc),m=v.eksik&&a.bosYazi?zenginYazi(a.bosYazi):v.m;
  const im=m+JSON.stringify([o,a.boyut,a.kalin,a.hiza,a.dikey,a.yazi,a.satir]);if(im===el._im&&el.firstChild)return;el._im=im;
  el.replaceChildren(tikla(h("div",{class:"mt d-"+(a.dikey||"ust"),onclick:e=>{const u=e.target.closest("a")?.getAttribute("href");if(u?.startsWith("#s:")){e.preventDefault();const s=ctx.app.sayfalar.find(x=>x.id===u.slice(3));if(s)ctx.sayfaAc?.(s.id);else bildirim("Bağlantının gittiği sayfa yok");}},style:{fontSize:(a.boyut||16)*o+"px",fontWeight:a.kalin?700:null,textAlign:a.hiza,lineHeight:a.satir||null,fontFamily:a.yazi?`"${a.yazi}",system-ui,sans-serif`:null}},h("div",{html:temiz(m)})),w,ctx));});}
const METIN_FORM=[{k:"metin",t:"zengin",ad:"Metin"},{k:"kaynak",t:"kaynak",ad:"Metindeki verinin katmanı"},{t:"tikKisa"},{t:"uzer"},{t:"cerceve",ad:"Çerçeve"},
{t:"grup",ad:"Yazı",acik:true,ic:[{k:"boyut",t:"sayi",ad:"Yazı boyutu",min:8,max:120},{k:"kalin",t:"ac",ad:"Hepsi kalın"},{k:"hiza",t:"turler",ad:"Yatay hizalama",o:[["left","Sola"],["center","Ortaya"],["right","Sağa"]]},{k:"dikey",t:"turler",ad:"Dikey hizalama",o:[["ust","Üste"],["orta","Ortaya"],["alt","Alta"]]},{k:"yazi",t:"sec",ad:"Yazı tipi",o:YAZITIPI},{k:"satir",t:"sayi",ad:"Satır aralığı",min:1,max:3,adim:.05,bosluk:"1,45"},{k:"bosYazi",t:"metin",ad:"Kayıt seçilmemişken yazı",iste:a=>/\{\w+(\|\w+)?\}/.test(a.metin||"")&&a.kaynak}]}];
function buyukResim(src,ad){const d=h("dialog",{class:"gbu","aria-label":ad||"Görsel",onclick:()=>d.close(),onclose:()=>d.remove()},h("img",{src,alt:ad||""}),h("button",{type:"button",class:"gbk","aria-label":"Kapat"},ikon("kapat",20)));document.body.append(d);d.showModal();}
function gorselCiz(el,w,ctx){canli(el,()=>{
  const a=w.ayar,tr1=a.nereden||"dosya",r=tr1==="alan"&&a.kaynak?seciliKayit(ctx,a.kaynak)||(a.ilk?kayitlar(ctx,a.kaynak,w.id)[0]:null):null,src=tr1==="dosya"?a.resim:guvenliResim(tr1==="adres"?a.adres:r?.[a.resimAlan]);
  const bos=()=>bosluk("gorsel",tr1==="dosya"?"Görsel seçilmedi":tr1==="adres"?"Görsel adresi yazılmadı":r?"Bu kayıtta görsel yok":"Kayıt seçilince görseli burada açılır");
  const im=JSON.stringify([src?.slice(0,200),src?.length,a,r?.id]);if(el._im===im&&el.firstChild)return;el._im=im;if(!src)return el.replaceChildren(bos());
  const tik=(w.eylem||[]).some(e=>e.olay==="tik"),ad=a.aciklama||r?.ad||"",yz=a.altYazi&&metinDoldur(ctx,w,a.altYazi).m,g=h("img",{class:"gr",src,alt:ad,title:a.ipucu||null,referrerpolicy:"no-referrer",style:{objectFit:a.sigdir||"cover",objectPosition:a.konum||null},onerror:()=>el.replaceChildren(bosluk("gorsel","Görsel açılamadı"))});
  const ic=tik||a.buyut?h("button",{type:"button",class:"grb","aria-label":ad||"Görseli aç",onclick:()=>{if(tik){eylemYap(ctx,w,"tik",r&&{src:kok1(a.kaynak),id:[r.id]});bildir(ctx);}else buyukResim(src,ad);}},g):g;
  el.replaceChildren(h("figure",{class:"grf"+(a.sekil==="daire"?" dai":"")},ic,yz&&h("figcaption",{},yz)));});}
const GORSEL_FORM=[{k:"nereden",t:"turler",ad:"Görsel nereden",o:[["dosya","Dosya"],["adres","Adres"],["alan","Katman alanı"]]},{k:"resim",t:"resim",ad:"Dosya",iste:a=>(a.nereden||"dosya")==="dosya"},{k:"adres",t:"metin",ad:"Görsel adresi",bosluk:"https://",iste:a=>a.nereden==="adres"},{...T_KAYNAK,iste:a=>a.nereden==="alan"},{k:"resimAlan",t:"alan",ad:"Adresin yazılı olduğu alan",bos:"Seç",iste:a=>a.nereden==="alan"&&a.kaynak},{k:"ilk",t:"ac",ad:"Seçim yokken ilk kaydı göster",iste:a=>a.nereden==="alan"},
{t:"grup",ad:"Görünüş",acik:true,ic:[{k:"sigdir",t:"sec",ad:"Yerleşim",o:[["cover","Alanı doldur"],["contain","Tamamı görünsün"]]},{k:"konum",t:"sec",ad:"Kırpılınca görünen yer",o:[["","Orta"],["top","Üst"],["bottom","Alt"],["left","Sol"],["right","Sağ"]],iste:a=>a.sigdir!=="contain"},{k:"sekil",t:"sec",ad:"Şekil",o:[["","Dikdörtgen"],["daire","Daire"]]},{k:"altYazi",t:"metin",ad:"Alt yazı"}]},
{t:"tikKisa"},{t:"uzer"},{t:"grup",ad:"Davranış",ic:[{k:"buyut",t:"ac",ad:"Basınca büyük aç"},{k:"ipucu",t:"metin",ad:"Üzerine gelince yazı"},{k:"aciklama",t:"metin",ad:"Ekran okuyucu için açıklama"}]}];
function dugmeCiz(el,w,ctx){canli(el,()=>{
  const a=w.ayar,v=metinDoldur(ctx,w,a.yazi??"Düğme").m,yl=a.ikonYer==="yalniz"&&a.simge,im=JSON.stringify([v,a]);if(el._im===im&&el.firstChild)return;el._im=im;
  el.replaceChildren(h("button",{type:"button",class:`dg b-${a.bicim||"dolu"}${a.ikonYer==="sag"?" ters":""}`,title:a.ipucu||(yl?v:null),"aria-label":yl?v:null,style:{...(a.renk?{"--dr":a.renk,"--dy":acikmi(a.renk)?"#10151d":"#fff"}:{}),fontSize:a.boyut?a.boyut+"px":null},onclick:()=>{eylemYap(ctx,w,"tik");bildir(ctx);}},a.simge&&ikon(a.simge,(a.boyut||14)+4),!yl&&h("span",{},v)));});}
const DUGME_FORM=[{k:"yazi",t:"metin",ad:"Yazı"},{t:"tikKisa"},{t:"uzer"},{k:"bicim",t:"turler",ad:"Biçim",o:[["dolu","Dolu"],["cerceve","Çerçeveli"],["yumusak","Açık renk"],["yazi","Yalnız yazı"]]},{k:"simge",t:"ikon",ad:"Simge"},{k:"ikonYer",t:"sec",ad:"Simgenin yeri",o:[["sol","Yazının solunda"],["sag","Yazının sağında"],["yalniz","Yalnızca simge"]],iste:a=>a.simge},{k:"renk",t:"renk",ad:"Renk"},{k:"boyut",t:"sayi",ad:"Yazı boyutu",min:10,max:40,bosluk:"14"},{k:"ipucu",t:"metin",ad:"Üzerine gelince yazı"},{k:"kaynak",t:"kaynak",ad:"Yazıdaki verinin katmanı"}];
function menuCiz(el,w,ctx){
  const a=w.ayar,yon=a.yon||"yatay",sf=ctx.app.sayfalar.filter(s=>!s.gizli),git=(s,k)=>h("button",{type:"button",class:s.id===ctx.sayfa.id?"sec":"","aria-current":s.id===ctx.sayfa.id?"page":null,onclick:()=>{k?.();ctx.sayfaAc?.(s.id);}},a.ikonlar?.[s.id]&&ikon(a.ikonlar[s.id],17),h("span",{},s.ad));
  const oge=k=>[...sf.map(s=>git(s,k)),...(a.baglantilar||[]).filter(b=>b.ad&&/^(https?:|mailto:|tel:)/i.test(b.adres||"")).map(b=>h("a",{href:b.adres,target:/^http/i.test(b.adres)?"_blank":null,rel:"noopener noreferrer"},h("span",{},b.ad),ikon("disari",13)))];
  const ad=(a.adGoster||a.resim)&&h("div",{class:"mna"},a.resim&&h("img",{src:a.resim,alt:a.adGoster?"":ctx.app.ad}),a.adGoster&&h("b",{},a.adYazi||ctx.app.ad)),lis=h("div",{class:"mnl"},oge()),hb=h("button",{type:"button",class:"mnh","aria-label":"Menüyü aç",onclick:()=>{const m=acilir(hb,h("nav",{class:"mnd"},oge(()=>m.remove())));}},ikon("menu",20));
  const n=h("nav",{class:`mn y-${yon} b-${a.bicim||"cizgi"} h-${a.hiza||"sol"}`,"aria-label":"Sayfalar",style:{"--mb":(a.aralik??4)+"px",fontSize:a.boyut?a.boyut+"px":null}},ad,lis,hb);el.append(n);
  const bak=()=>{if(yon==="dikey")return;if(yon==="simge"){n.classList.add("dar");return;}n.classList.remove("dar");const top1=[...lis.children].reduce((t,x)=>t+x.offsetWidth,0)+Math.max(0,lis.children.length-1)*(a.aralik??4);if(top1>lis.clientWidth+1||n.scrollWidth>n.clientWidth+1)n.classList.add("dar");};
  const g=new ResizeObserver(bak);g.observe(el);bak();el._sil=()=>g.disconnect();
}
const MENU_FORM=[{k:"yon",t:"turler",ad:"Tür",o:[["yatay","Yatay"],["dikey","Dikey"],["simge","Açılır"]]},{k:"bicim",t:"turler",ad:"Açık sayfanın görünüşü",o:[["cizgi","Alt çizgi"],["hap","Dolgulu"],["sade","Yalnız renk"]],iste:a=>a.yon!=="simge"},{k:"hiza",t:"turler",ad:"Hizalama",o:[["sol","Sola"],["orta","Ortaya"],["sag","Sağa"]]},{t:"not",ad:"Sayfa sekmesindeki sayfalar sırayla gelir. Yatay menü sığmayınca açılır menüye döner."},
{t:"grup",ad:"Ad ve logo",ic:[{k:"adGoster",t:"ac",ad:"Uygulama adını göster"},{k:"adYazi",t:"metin",ad:"Farklı ad",iste:a=>a.adGoster},{k:"resim",t:"resim",ad:"Logo"}]},{t:"grup",ad:"Simgeler ve bağlantılar",ic:[{k:"ikonlar",t:"sayfaIkon",ad:"Sayfa simgeleri"},{k:"baglantilar",t:"baglantilar",ad:"Ek bağlantılar"}]},{t:"grup",ad:"Ölçü",ic:[{k:"aralik",t:"sayi",ad:"Sayfa adları arası boşluk",min:0,max:60,v:4},{k:"boyut",t:"sayi",ad:"Yazı boyutu",min:10,max:32,bosluk:"14"}]}];
const CUBUKTA=["katman","lejant","arama","suzgec","gosterge","grafik","tablo","liste","bilgi","metin","zaman","yerimi","yakinimda","rota","puanla","paylas","yazdir","koordinat","gomme","ozel"],SABITBOY=["tablo","liste","grafik","gomme","ozel"];
function cubukCiz(el,w,ctx){
  const a=w.ayar,l=cubukOge(w),kap=h("div",{class:"cbk"}),ds={},pn={},rt=ctx.rt,acik=()=>(ctx.canli?rt:rt.duz||{}).acikPanel?.[w.id]||[],kok=el.closest(".sahne");
  const yer=()=>{
    if(!kok)return;const m=kok.getBoundingClientRect(),b=el.getBoundingClientRect(),o=m.width/(kok.offsetWidth||1),yat=a.yon==="yatay"||a.yon!=="dikey"&&el.offsetWidth>el.offsetHeight,dar=m.width/o<600,sag=(b.left+b.right)/2<(m.left+m.right)/2,ust=(b.top+b.bottom)/2>(m.top+m.bottom)/2,s=kap.style,px=n=>n+"px";
    const L=(b.left-m.left)/o,T=(b.top-m.top)/o,R=(m.right-b.right)/o,B=(m.bottom-b.bottom)/o,uh=kok._uh||0,ah=kok._ah||0,H=m.height/o;Object.assign(s,{left:"",right:"",top:"",bottom:"",width:"",maxHeight:"",height:""});kap.classList.toggle("dar",dar);kap.classList.toggle("sab",a.yer==="sabit"&&!dar);
    if(dar){s.left=px(-L+8);s.right=px(-R+8);s.width="auto";if(T-uh>B-ah){s.bottom=`calc(100% + 8px)`;s.maxHeight=px(Math.max(160,Math.min(H*.6,T-uh-16)));}else{s.top=`calc(100% + 8px)`;s.maxHeight=px(Math.max(160,Math.min(H*.6,B-ah-16)));}return;}
    if(a.yer==="sabit"){s[sag?"left":"right"]=`calc(100% + ${yat?0:8}px)`;if(yat)s[sag?"left":"right"]=px(sag?-L:-R);s.top=px(yat&&!ust?b.height/o+8:-T+uh+8);s.height=px(yat?(ust?T-uh-16:B-ah-16):H-uh-ah-16);return;}
    if(yat){s[sag?"left":"right"]="0";s[ust?"bottom":"top"]="calc(100% + 8px)";s.maxHeight=px((ust?T-uh:B-ah)-16);}else{s[sag?"left":"right"]="calc(100% + 8px)";s[ust?"bottom":"top"]="0";s.maxHeight=px((ust?H-B-uh:H-T-ah)-8);}
  };
  const sok=id=>{const p=pn[id];if(!p)return;p.ic._sil?.();p.e.remove();delete pn[id];};
  const kur=()=>{
    const ac=acik().filter(id=>l.some(x=>x._o.id===id));for(const id in pn)if(!ac.includes(id))sok(id);l.forEach(x=>ds[x._o.id].setAttribute("aria-pressed",String(ac.includes(x._o.id))));
    kap.hidden=!ac.length;kok?.classList.toggle("panelacik",!!kok.querySelector(".cbk:not([hidden])"));if(!ac.length)return;yer();
    for(const id of ac)if(!pn[id]){
      const x=l.find(y=>y._o.id===id),o=x._o,ic=h("div",{class:"cbi t-"+x.tur}),p=h("section",{class:"cbp"+(SABITBOY.includes(x.tur)?" tam":""),"aria-label":x.ad,style:{"--pg":(o.w||(x.tur==="tablo"?460:340))+"px","--py":(o.h||(SABITBOY.includes(x.tur)?380:0))+"px"}},h("header",{},h("b",{},x.ad),h("button",{type:"button",class:"wd",title:"Kapat","aria-label":x.ad+" panelini kapat",onclick:()=>degis(id)},ikon("kapat",16))),ic);
      if(o.h)p.classList.add("tam");kap.append(p);W[x.tur].ciz(ic,x,ctx);pn[id]={e:p,ic,w:x};
    }
  };
  const degis=id=>{const v=acik(),var_=v.includes(id);rt.acikPanel[w.id]=var_?v.filter(x=>x!==id):a.coklu?[...v,id]:[id];kur();if(!var_)oy();};
  const oy=()=>{if(Object.values(pn).some(p=>p.w.ayar.gorunur))el._guncel();};
  const cz=h("div",{class:`cbr h-${a.hiza||"orta"}${a.etiketli?" etk":""}${a.yon?" y-"+a.yon:""}`,role:"toolbar","aria-label":w.ad},l.map(x=>ds[x._o.id]=h("button",{type:"button",title:x.ad,"aria-label":x.ad,"aria-pressed":"false",onclick:()=>degis(x._o.id)},ikon(x._o.ikon||x.tur,20),a.etiketli&&h("span",{},x.ad))));
  if(!l.length)cz.append(h("span",{class:"cbo"},ikon("ekle",18)));
  el.append(cz,kap);kap.hidden=true;rt.cubuk[w.id]=id=>l.some(x=>x._o.id===id)&&degis(id);el._gorunur=()=>Object.values(pn).some(p=>p.w.ayar.gorunur||p.ic._gorunur);
  el._guncel=()=>Object.values(pn).forEach(p=>p.ic._guncel?.());el._sil=()=>Object.keys(pn).forEach(sok);
  if(ctx.canli)rt.acikPanel[w.id]??=l.filter(x=>x._o.acik).slice(0,a.coklu?9:1).map(x=>x._o.id);{if(acik().length)requestAnimationFrame(()=>el.isConnected&&kur());}
}
const CUBUK_FORM=[{k:"ogeler",t:"ogeler",ad:"Çubuktaki widget'lar"},{k:"yer",t:"turler",ad:"Panelin yeri",o:[["yuzen","Çubuğun yanında"],["sabit","Kenar boyunca"]]},{k:"coklu",t:"ac",ad:"Aynı anda birden çok panel açılsın"},{k:"etiketli",t:"ac",ad:"Simgelerin altına ad yaz"},{k:"yon",t:"sec",ad:"Diziliş",o:[["","Kutuya göre"],["dikey","Alt alta"],["yatay","Yan yana"]]},{k:"hiza",t:"sec",ad:"Simgelerin yeri",o:[["orta","Ortada"],["bas","Başta"],["son","Sonda"]]},{...T_HEDEF,ad:"Yeni eklenenlerin bağlı haritası"}];

const tikVar=w=>(w.eylem||[]).some(e=>e.olay==="tik");
function tikla(e,w,ctx,ad,v){
  if(!tikVar(w))return e;const yap=x=>{if(x.target.closest("a,button,input,select")&&x.target.closest("a,button,input,select")!==e)return;eylemYap(ctx,w,"tik",v);bildir(ctx);};
  e.classList.add("tkl1");e.setAttribute("role","link");e.tabIndex=0;if(ad)e.setAttribute("aria-label",ad);e.addEventListener("click",yap);e.addEventListener("keydown",x=>{if(x.key==="Enter"&&x.target===e)yap(x);});return e;
}
const adresDuz=s=>{s=String(s||"").trim();return!s||/^([a-z][a-z\d+.-]*:|\{|#)/i.test(s)?s:/^[^\s@/]+@[^\s@/]+\.\w+$/.test(s)?"mailto:"+s:"https://"+s.replace(/^\/+/,"");};
function gommeAdres(s){
  s=String(s||"").trim();const f=/<iframe[^>]*\ssrc\s*=\s*["']([^"']+)/i.exec(s);if(f)s=f[1].replace(/&amp;/g,"&");s=adresDuz(s);let u;try{u=new URL(s);}catch{return"";}
  if(!/^https?:$/.test(u.protocol))return"";const ev=u.hostname.replace(/^(www|m)\./,""),t=u.searchParams.get("t")||u.searchParams.get("start"),bas=t?"?start="+parseInt(t):"";let m;
  if(ev==="youtu.be")return"https://www.youtube-nocookie.com/embed/"+u.pathname.slice(1).split("/")[0]+bas;
  if(ev==="youtube.com"){if(u.searchParams.get("v"))return"https://www.youtube-nocookie.com/embed/"+u.searchParams.get("v")+bas;if((m=/^\/(?:shorts|live)\/([\w-]+)/.exec(u.pathname)))return"https://www.youtube-nocookie.com/embed/"+m[1];}
  if(ev==="vimeo.com"&&(m=/^\/(\d+)/.exec(u.pathname)))return"https://player.vimeo.com/video/"+m[1];
  if((m=/^\/(document|spreadsheets|presentation|forms)\/d\/(e\/)?([\w-]+)/.exec(u.pathname))&&ev==="docs.google.com")return`https://docs.google.com/${m[1]}/d/${m[2]||""}${m[3]}/${m[1]==="forms"?"viewform?embedded=true":m[1]==="presentation"?"embed":"preview"}`;
  if(ev==="drive.google.com"&&(m=/^\/file\/d\/([\w-]+)/.exec(u.pathname)))return`https://drive.google.com/file/d/${m[1]}/preview`;
  return u.href;
}
function gommeCiz(el,w,ctx){canli(el,()=>{
  const a=w.ayar,kod=a.nereden==="kod",v=metinDoldur(ctx,w,a.adres||"",encodeURIComponent),ad=kod?"":v.eksik?"":gommeAdres(v.m),im=JSON.stringify([ad,v.eksik,a,ctx.canli]);if(el._im===im&&el.firstChild)return;el._im=im;
  if(kod?!String(a.kod||"").trim():!ad)return el.replaceChildren(bosluk("gomme",kod?"HTML kodu yazılmadı":v.eksik?"Kayıt seçilince burada açılır":a.adres?"Adres anlaşılmadı":"Web adresi yazılmadı"));
  const kur=()=>{const f=h("iframe",{class:"gmf",title:a.baslik||w.ad,loading:"lazy",allowfullscreen:true,allow:"fullscreen; autoplay; encrypted-media; picture-in-picture; clipboard-write",referrerpolicy:"strict-origin-when-cross-origin",sandbox:kod?"allow-scripts allow-popups allow-forms":"allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-forms allow-presentation"});
    if(kod){const t=ctx.app.tema;f.srcdoc=`<!doctype html><meta charset="utf-8"><style>body{margin:0;font:14px/1.45 "${t.yazi}",system-ui,sans-serif;color:${t.metin};padding:${/<iframe/i.test(a.kod)?0:12}px}</style>`+a.kod;}else f.src=ad;
    el.replaceChildren(h("div",{class:"gmw"},f,!kod&&a.dugme&&h("a",{class:"gmd",href:ad,target:"_blank",rel:"noopener noreferrer"},ikon("disari",14),"Yeni sekmede aç")));};
  if(a.bekle&&ctx.canli)el.replaceChildren(h("button",{type:"button",class:"gmb",onclick:kur},a.kapak&&h("img",{src:a.kapak,alt:""}),h("span",{},ikon("oynat",26)),h("b",{},a.baslik||"İçeriği aç")));else kur();
});}
const GOMME_FORM=[{k:"nereden",t:"turler",ad:"Ne gömülecek",o:[["adres","Web adresi"],["kod","HTML kodu"]]},{k:"adres",t:"metin",ad:"Adres ya da iframe kodu",bosluk:"https://",iste:a=>a.nereden!=="kod"},{k:"kod",t:"uzun",ad:"HTML kodu",iste:a=>a.nereden==="kod"},{t:"not",ad:"YouTube, Vimeo, Google Haritalar, Google Form ve Drive adresleri kendiliğinden gömme adresine çevrilir. Bazı siteler başka sayfada açılmaya izin vermez, o zaman alan boş kalır.",iste:a=>a.nereden!=="kod"},{k:"kaynak",t:"kaynak",ad:"Adresteki {alan} değerinin katmanı",iste:a=>a.nereden!=="kod"},
{t:"grup",ad:"Davranış",ic:[{k:"baslik",t:"metin",ad:"Başlık",bosluk:"Ekran okuyucu ve kapak için"},{k:"bekle",t:"ac",ad:"Basınca yüklensin"},{k:"kapak",t:"resim",ad:"Kapak görseli",iste:a=>a.bekle},{k:"dugme",t:"ac",ad:"Yeni sekmede aç bağlantısı",iste:a=>a.nereden!=="kod"}]}];
function kartCiz(el,w,ctx){canli(el,()=>{
  const a=w.ayar,r=a.kaynak?seciliKayit(ctx,a.kaynak):null,d=s=>metinDoldur(ctx,w,s).m,im=JSON.stringify([a,r?.id,a.kaynak?[d(a.baslik),d(a.metin)]:0]);if(el._im===im&&el.firstChild)return;el._im=im;
  const src=guvenliResim(a.resim);el.replaceChildren(tikla(h("article",{class:`krt d-${a.duzen||"dikey"} h-${a.hiza||"sol"}`},src?h("img",{class:"kri",src,alt:"",style:a.resimBoy?{[a.duzen==="yatay"?"width":"height"]:a.resimBoy+"px"}:null}):a.simge&&h("i",{class:"krs"+(a.simgeZemin===false?" yl":""),style:a.renk?{"--kr":a.renk}:null},ikon(a.simge,a.simgeBoy||26)),
    h("div",{class:"krm"},a.baslik&&h("h3",{style:a.boyut?{fontSize:a.boyut+"px"}:null},d(a.baslik)),a.metin&&h("p",{},d(a.metin)),a.dugme&&h("span",{class:"krd"},d(a.dugme),ikon("sagok",15)))),w,ctx,d(a.baslik)));
});}
const KART_FORM=[{k:"baslik",t:"metin",ad:"Başlık"},{k:"metin",t:"uzun",ad:"Açıklama"},{k:"dugme",t:"metin",ad:"Alttaki bağlantı yazısı",bosluk:"Örneğin: İncele"},{t:"tikKisa"},{t:"grup",ad:"Simge ya da görsel",acik:true,ic:[{k:"simge",t:"ikon",ad:"Simge",iste:a=>!a.resim},{k:"simgeZemin",t:"ac",ad:"Simgenin arkasında zemin",v:true,iste:a=>a.simge&&!a.resim},{k:"renk",t:"renk",ad:"Simge rengi",iste:a=>a.simge&&!a.resim},{k:"simgeBoy",t:"sayi",ad:"Simge boyutu",min:14,max:96,bosluk:"26",iste:a=>a.simge&&!a.resim},{k:"resim",t:"resim",ad:"Görsel"},{k:"resimBoy",t:"sayi",ad:"Görsel ölçüsü (px)",min:30,max:800,bosluk:"Otomatik",iste:a=>a.resim}]},{t:"grup",ad:"Görünüş",ic:[{k:"duzen",t:"turler",ad:"Diziliş",o:[["dikey","Üst üste"],["yatay","Yan yana"]]},{k:"hiza",t:"turler",ad:"Hizalama",o:[["sol","Sola"],["orta","Ortaya"]]},{k:"boyut",t:"sayi",ad:"Başlık boyutu",min:11,max:48,bosluk:"17"},{k:"kaynak",t:"kaynak",ad:"Yazılardaki {alan} değerinin katmanı"}]}];
function slaytCiz(el,w,ctx){
  const a=w.ayar,rt=ctx.rt;let t=null,l=[],kok=null;
  const git=n=>{rt.slayt[w.id]=(n+l.length)%l.length;ciz(true);};
  const ciz=()=>{
    l=a.nereden==="alan"?(hazirMi(a.kaynak)?kayitW(ctx,w).map(r=>({adres:guvenliResim(r[a.resimAlan]),yazi:a.yazili===false?"":r.ad,r})).filter(x=>x.adres).slice(0,50):[]):(a.resimler||[]).map(x=>({adres:guvenliResim(x.adres),yazi:x.yazi,git:x.git})).filter(x=>x.adres);
    if(!l.length){el._im=null;kok=null;return el.replaceChildren(bosluk("slayt",a.nereden==="alan"?"Görsel adresi olan kayıt yok":"Slayta görsel ekle"));}
    const i=Math.min(rt.slayt[w.id]||0,l.length-1),x=l[i],im=JSON.stringify([i,l.length,x.adres.slice(0,300),x.adres.length,x.yazi,a.sigdir,a.oklar,a.noktalar]);if(im===el._im)return;el._im=im;const od=el.contains(document.activeElement)&&document.activeElement.className;
    kok=h("div",{class:"sly",role:"group","aria-roledescription":"slayt","aria-label":w.ad,onkeydown:e=>{if(e.key==="ArrowRight")git(i+1);if(e.key==="ArrowLeft")git(i-1);}},h("img",{class:"slr",src:x.adres,alt:x.yazi||"",referrerpolicy:"no-referrer",style:{objectFit:a.sigdir||"cover"},onclick:()=>{if(x.r)sec(ctx,w,kok1(a.kaynak),x.r.id);else if(a.buyut)buyukResim(x.adres,x.yazi);}}),x.yazi&&h("p",{class:"sly1"},x.yazi),
      l.length>1&&a.oklar!==false&&[h("button",{type:"button",class:"slo sol","aria-label":"Önceki görsel",onclick:()=>git(i-1)},ikon("ok",20)),h("button",{type:"button",class:"slo sag","aria-label":"Sonraki görsel",onclick:()=>git(i+1)},ikon("sagok",20))],l.length>1&&a.noktalar!==false&&(l.length<=12?h("div",{class:"sln"},l.map((_,j)=>h("button",{type:"button","aria-label":`Görsel ${j+1}`,"aria-current":String(j===i),onclick:()=>git(j)}))):h("div",{class:"sln yz"},`${i+1} / ${l.length}`)));
    let x0=null;kok.addEventListener("pointerdown",e=>{x0=e.clientX;});kok.addEventListener("pointerup",e=>{if(x0!=null&&Math.abs(e.clientX-x0)>40)git(i+(e.clientX<x0?1:-1));x0=null;});el.replaceChildren(kok);if(od)[...kok.querySelectorAll("button")].find(b=>b.className===od)?.focus();
  };
  canli(el,ciz);if(ctx.canli&&a.sure>0&&!matchMedia("(prefers-reduced-motion:reduce)").matches)t=setInterval(()=>{if(l.length>1&&!document.hidden&&!kok?.matches(":hover,:focus-within"))git((rt.slayt[w.id]||0)+1);},Math.max(2,a.sure)*1000);el._sil=()=>clearInterval(t);
}
const SLAYT_FORM=[{k:"nereden",t:"turler",ad:"Görseller nereden",o:[["liste","Elle eklenen"],["alan","Katman alanı"]]},{k:"resimler",t:"resimler",ad:"Görseller",iste:a=>a.nereden!=="alan"},{...T_KAYNAK,iste:a=>a.nereden==="alan"},{k:"resimAlan",t:"alan",ad:"Görsel adresinin olduğu alan",bos:"Seç",iste:a=>a.nereden==="alan"&&a.kaynak},{k:"yazili",t:"ac",ad:"Kaydın adını yaz",v:true,iste:a=>a.nereden==="alan"},{t:"grup",ad:"Davranış",acik:true,ic:[{k:"sure",t:"sayi",ad:"Kendiliğinden geçiş (saniye)",min:0,max:120,bosluk:"Kapalı"},{k:"oklar",t:"ac",ad:"Ok düğmeleri",v:true},{k:"noktalar",t:"ac",ad:"Alttaki noktalar",v:true},{k:"buyut",t:"ac",ad:"Basınca büyük aç",iste:a=>a.nereden!=="alan"},{k:"sigdir",t:"sec",ad:"Yerleşim",o:[["cover","Alanı doldur"],["contain","Tamamı görünsün"]]}]}];
function ayracCiz(el,w){const a=w.ayar,dk=a.yon==="dikey",k=a.kalin||1,c=`${k}px ${a.stil||"solid"} ${a.renk||"var(--cizgi)"}`;el.append(h("div",{class:"ayr"+(dk?" dk":""),role:"separator"},h("i",{style:dk?{borderLeft:c}:{borderTop:c}}),!dk&&a.yazi&&[h("span",{},a.yazi),h("i",{style:{borderTop:c}})]));}
const AYRAC_FORM=[{k:"yon",t:"turler",ad:"Yön",o:[["yatay","Yatay"],["dikey","Dikey"]]},{k:"yazi",t:"metin",ad:"Ortadaki yazı",iste:a=>a.yon!=="dikey"},{k:"kalin",t:"sayi",ad:"Kalınlık",min:1,max:20,v:1},{k:"stil",t:"sec",ad:"Çizgi türü",o:[["solid","Düz"],["dashed","Kesikli"],["dotted","Noktalı"],["double","Çift"]]},{k:"renk",t:"renk",ad:"Renk"}];
const PAYLAS=[["kopyala","Bağlantıyı kopyala","baglanti"],["whatsapp","WhatsApp","mesaj"],["x","X","x"],["linkedin","LinkedIn","linkedin"],["eposta","E-posta","posta"],["cihaz","Telefonun paylaş menüsü","paylas"]];
function paylasCiz(el,w,ctx){
  const a=w.ayar,l=a.kanallar||["kopyala","whatsapp","x","eposta"],adres=()=>a.adres?adresDuz(a.adres):location.href.split("#")[0],yazi=()=>metinDoldur(ctx,w,a.yazi||"{uygulama}").m,ac=u=>window.open(u,"_blank","noopener");
  const yap={kopyala:async()=>{try{await navigator.clipboard.writeText(adres());bildirim("Bağlantı kopyalandı");}catch{bildirim("Tarayıcı kopyalamaya izin vermedi");}},whatsapp:()=>ac("https://wa.me/?text="+encodeURIComponent(yazi()+" "+adres())),x:()=>ac(`https://x.com/intent/post?text=${encodeURIComponent(yazi())}&url=${encodeURIComponent(adres())}`),linkedin:()=>ac("https://www.linkedin.com/sharing/share-offsite/?url="+encodeURIComponent(adres())),eposta:()=>{location.href=`mailto:?subject=${encodeURIComponent(yazi())}&body=${encodeURIComponent(adres())}`;},cihaz:()=>navigator.share({title:ctx.app.ad,text:yazi(),url:adres()}).catch(()=>{})};
  el.append(h("div",{class:"pyl"+(a.dizilis==="dikey"?" dk":"")},a.baslik&&h("h4",{},a.baslik),h("div",{class:"pyd"},PAYLAS.filter(([k])=>l.includes(k)&&(k!=="cihaz"||navigator.share||!ctx.canli)).map(([k,ad,i])=>h("button",{type:"button",title:ad,"aria-label":ad,onclick:yap[k]},ikon(i,18),a.yazili&&h("span",{},ad))))));
}
const PAYLAS_FORM=[{k:"kanallar",t:"coklu",ad:"Düğmeler",v:["kopyala","whatsapp","x","eposta"],o:PAYLAS.map(x=>[x[0],x[1]])},{k:"yazi",t:"metin",ad:"Paylaşılan yazı",bosluk:"Uygulamanın adı"},{k:"adres",t:"metin",ad:"Paylaşılan adres",bosluk:"Açık olan sayfa"},{k:"baslik",t:"metin",ad:"Başlık"},{k:"yazili",t:"ac",ad:"Adlarını da yaz"},{k:"dizilis",t:"turler",ad:"Diziliş",o:[["yatay","Yan yana"],["dikey","Alt alta"]]}];
const resimAl=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src;});
async function haritaCikti(ctx,m,a){
  const rt=ctx.rt.harita[m.id];if(!rt?.map)throw Error("Harita daha açılmadı");const g=await rt.resim(),im=await resimAl(g.url),o=g.oran,W0=Math.round(im.width),P=24*o,t=ctx.app.tema,yz=(b,k)=>`${k?700:400} ${b*o}px "${t.yazi}",system-ui,sans-serif`;
  const kp=kapaliAl(ctx,m),lj=a.lejant===false?[]:HARITA[m.ayar.harita].cizim.filter(L=>L.siniflar?.length&&!kp.includes(L.id)).flatMap(L=>L.siniflar.length===1?[[L.ad,L.siniflar[0].simge]]:[[L.ad,null],...L.siniflar.map(s=>[s.ad,s.simge])]),rs=await Promise.all(lj.map(x=>x[1]?resimAl(x[1]).catch(()=>null):null));
  const bas=a.baslik===""?"":a.baslik||ctx.app.ad,kat=Math.max(1,Math.floor((W0-0)/(230*o))),sat=Math.ceil(lj.length/kat),BH=bas?58*o:0,LH=lj.length?(sat*26+20)*o:0,AH=34*o,c=document.createElement("canvas"),x=c.getContext("2d");
  c.width=W0+2*P;c.height=im.height+BH+LH+AH+P;x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.fillStyle="#17202c";x.textBaseline="middle";if(bas){x.font=yz(22,true);x.fillText(bas,P,P/2+BH/2,W0);}
  const y0=BH+(bas?P/2:P);x.drawImage(im,P,y0);x.strokeStyle="#c9d0d9";x.lineWidth=o;x.strokeRect(P,y0,W0,im.height);
  lj.forEach(([ad],i)=>{const k=Math.floor(i/sat),s=i%sat,X=P+k*W0/kat,Y=y0+im.height+(10+s*26+13)*o,r=rs[i];if(r){const b=Math.min(18*o/r.height,24*o/r.width);x.drawImage(r,X+12*o-r.width*b/2,Y-r.height*b/2,r.width*b,r.height*b);}x.font=yz(13,!r);x.fillStyle="#17202c";x.fillText(ad,X+(r?32*o:0),Y,W0/kat-(r?40:8)*o);});
  x.font=yz(11);x.fillStyle="#5a6470";const YA=c.height-AH/2-4*o,kay=[a.tarih!==false&&new Date().toLocaleDateString("tr-TR"),a.not,g.kaynak].filter(Boolean).join("   ");x.fillText(kay,P,YA,W0*.78);
  const dk=rt.olcek();if(dk){const w=dk.px*o;x.strokeStyle="#17202c";x.lineWidth=1.5*o;x.beginPath();x.moveTo(P+W0-w,YA-4*o);x.lineTo(P+W0-w,YA+3*o);x.lineTo(P+W0,YA+3*o);x.lineTo(P+W0,YA-4*o);x.stroke();x.textAlign="center";x.fillStyle="#17202c";x.fillText(dk.ad,P+W0-w/2,YA-6*o);}
  return c;
}
function yazdirCiz(el,w,ctx){
  const a=w.ayar,l=a.bicimler||["yazdir","png"],m=()=>{const x=hedefHarita(ctx,a);if(!x)bildirim("Bağlı harita yok");return x;},sar=(b,f)=>async()=>{const x=m();if(!x)return;b().disabled=true;try{await f(await haritaCikti(ctx,x,a));}catch(e){bildirim("Çıktı hazırlanamadı: "+e.message);}b().disabled=false;};
  const bt=(i,ad,f)=>{let d;return d=h("button",{type:"button",class:"yzd",onclick:sar(()=>d,f)},ikon(i,17),h("span",{},ad));};
  el.append(h("div",{class:"yzw"+(a.dizilis==="dikey"?" dk":"")},l.includes("yazdir")&&bt("yazici",a.yaziYazdir||"Yazdır ya da PDF",c=>{const f=h("iframe",{style:{position:"fixed",width:"0",height:"0",border:"0"},"aria-hidden":"true"});document.body.append(f);const d=f.contentDocument,g=c.width>c.height;d.title=ctx.app.ad;d.head.append(Object.assign(d.createElement("style"),{textContent:`@page{size:A4 ${g?"landscape":"portrait"};margin:10mm}body{margin:0}img{max-width:100%;max-height:${g?188:275}mm;display:block;margin:auto}`}));const i=d.createElement("img");i.onload=()=>{f.contentWindow.focus();f.contentWindow.print();setTimeout(()=>f.remove(),60000);};i.src=c.toDataURL("image/png");d.body.append(i);}),
    l.includes("png")&&bt("indir",a.yaziPng||"Resim indir",c=>new Promise(ok=>c.toBlob(b=>{indir(b,(a.baslik||ctx.app.ad).replace(/[\\/:*?"<>|]+/g," ").trim()+".png");ok();})))));
}
const YAZDIR_FORM=[T_HEDEF,{k:"bicimler",t:"coklu",ad:"Düğmeler",v:["yazdir","png"],o:[["yazdir","Yazdır ya da PDF"],["png","Resim indir"]]},{t:"grup",ad:"Çıktıda bulunanlar",acik:true,ic:[{k:"baslik",t:"metin",ad:"Başlık",bosluk:"Uygulamanın adı"},{k:"lejant",t:"ac",ad:"Lejant",v:true},{k:"tarih",t:"ac",ad:"Tarih",v:true},{k:"not",t:"metin",ad:"Alt not"}]},{k:"dizilis",t:"turler",ad:"Diziliş",o:[["yatay","Yan yana"],["dikey","Alt alta"]]}];
function sayacCiz(el,w){
  const a=w.ayar,ilk=a.tarih?new Date(a.tarih):null;if(ilk&&a.yillik)while(ilk<Date.now())ilk.setFullYear(ilk.getFullYear()+1);const hd=ilk?ilk.getTime():NaN;if(!Number.isFinite(hd)){el.append(bosluk("saat","Tarih seçilmedi"));return;}
  const k=h("div",{class:"syc"});el.append(k);let son="";const ciz=()=>{const f=hd-Date.now(),n=Math.abs(f)/1e3|0,ge=f<=0&&a.ileri!==true,b=[["gün",n/86400|0],["saat",n/3600%24|0],["dakika",n/60%60|0],["saniye",n%60|0]].filter(x=>x[0]!=="saniye"||a.saniye!==false),y=ge?"bitti":b.join();if(y===son)return;son=y;k.replaceChildren(...[a.baslik&&h("h4",{},a.baslik),ge?h("strong",{},a.bitince||"Süre doldu"):h("div",{class:"syd"},b.map(([ad,v])=>h("div",{},h("b",{},v),h("small",{},ad))))].filter(Boolean));};
  ciz();const t=setInterval(ciz,1000);el._sil=()=>clearInterval(t);
}
const SAYAC_FORM=[{k:"baslik",t:"metin",ad:"Başlık"},{k:"tarih",t:"tarihsaat",ad:"Tarih ve saat"},{k:"saniye",t:"ac",ad:"Saniyeyi göster",v:true},{k:"yillik",t:"ac",ad:"Her yıl yinele"},{k:"ileri",t:"ac",ad:"Tarihten sonra geçen süreyi say",iste:a=>!a.yillik},{k:"bitince",t:"metin",ad:"Süre dolunca yazı",bosluk:"Süre doldu",iste:a=>!a.ileri&&!a.yillik}];

const wd=(ctx,w,ilk)=>ctx.rt.wd[w.id]??=ilk||{};
function zamanCiz(el,w,ctx){
  const a=w.ayar,s=a.kaynak;let t=null;const dur1=()=>{clearInterval(t);t=null;};el._sil=dur1;
  const AY=["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"],n={yil:4,ay:7,gun:10},ad=x=>typeof x==="number"?String(x):x.length===7?AY[+x.slice(5)-1]+" "+x.slice(0,4):x.length===10?+x.slice(8)+" "+AY[+x.slice(5,7)-1]+" "+x.slice(0,4):x;
  let anahtar=null,adim=[],im=null;
  const hazirla=()=>{const trh=tip(s,a.alan)==="tarih",deg=tabanKayit(ctx.app,s).map(r=>r[a.alan]).filter(v=>!bosMu(v));if(!trh)anahtar=v=>v;else{let b=a.birim||"oto";if(b==="oto")b=["gun","ay","yil"].find(k=>new Set(deg.map(v=>String(v).slice(0,n[k]))).size<=60)||"yil";anahtar=v=>String(v).slice(0,n[b]);}adim=[...new Set(deg.map(anahtar))].sort((x,y)=>typeof x==="number"&&typeof y==="number"?x-y:String(x).localeCompare(String(y),"tr",{numeric:true}));};
  const D1=wd(ctx,w,{i:null,sifir:ctx.rt.sifir}),uygula=()=>{if(D1.i==null)delete ctx.rt.suz[w.id];else{const h1=adim[D1.i],sr=new Map(adim.map((x,i)=>[x,i]));ctx.rt.suz[w.id]={src:kok1(s),kos:{},fn:r=>{const v=r[a.alan];if(bosMu(v))return false;const i=sr.get(anahtar(v));return a.kip==="birikimli"?i<=D1.i:anahtar(v)===h1;}};}};
  const git=i=>{D1.i=i==null?null:Math.max(0,Math.min(adim.length-1,i));uygula();bildir(ctx);};
  const oyna=()=>{if(t){dur1();ciz();return;}if(D1.i==null||D1.i>=adim.length-1)git(0);t=setInterval(()=>{if(!el.isConnected)return dur1();if(D1.i>=adim.length-1){if(a.dongu)git(0);else{dur1();ciz();}}else git(D1.i+1);},Math.max(200,(a.hiz||1)*1000));im=null;ciz();};
  const ciz=()=>{
    if(!hazirMi(s))return yuksuz(el,"zaman",s);if(!alanlar(s)[a.alan])return el.replaceChildren(bosluk("zaman","Tarih ya da yıl alanı seç"));
    if(!anahtar){hazirla();if(D1.i==null&&!D1.basladi){D1.basladi=true;if(a.basta==="ilk")D1.i=0;if(a.basta==="son")D1.i=adim.length-1;if(D1.i!=null){uygula();setTimeout(()=>bildir(ctx));}}}
    if(D1.sifir!==ctx.rt.sifir){D1.sifir=ctx.rt.sifir;D1.i=null;dur1();}
    if(adim.length<2)return el.replaceChildren(bosluk("zaman","Bu alanda tek bir zaman var"));
    const y=JSON.stringify([D1.i,!!t]),odak=el.contains(document.activeElement)&&document.activeElement.type==="range";if(y===im&&el.firstChild)return;im=y;
    if(odak){el.querySelector(".zmt").textContent=yz();el.querySelector(".zma").disabled=D1.i==null;return;}
    const sur=h("input",{type:"range",min:0,max:adim.length-1,step:1,"aria-label":"Zaman","aria-valuetext":yz(),value:D1.i??adim.length-1,oninput:e=>{dur1();git(+e.target.value);}});
    el.replaceChildren(h("div",{class:"zmw"},h("div",{class:"zmu"},a.baslik&&h("h4",{},a.baslik),h("b",{class:"zmt","aria-live":t?"off":"polite"},yz()),h("button",{type:"button",class:"szg zma",disabled:D1.i==null,onclick:()=>{dur1();git(null);}},"Tümü")),h("div",{class:"zmg"},h("button",{type:"button",class:"zmo","aria-label":t?"Durdur":"Oynat",title:t?"Durdur":"Oynat",onclick:oyna},ikon(t?"durdur":"oynat",18)),h("button",{type:"button",class:"wd","aria-label":"Önceki",disabled:D1.i===0,onclick:()=>{dur1();git((D1.i??adim.length)-1);}},ikon("ok",17)),sur,h("button",{type:"button",class:"wd","aria-label":"Sonraki",disabled:D1.i===adim.length-1,onclick:()=>{dur1();git((D1.i??-1)+1);}},ikon("sagok",17))),h("div",{class:"zml"},h("span",{},ad(adim[0])),h("span",{},ad(adim.at(-1))))));
  },yz=()=>D1.i==null?"Bütün zamanlar":a.kip==="birikimli"?ad(adim[D1.i])+" ve öncesi":ad(adim[D1.i]);
  canli(el,ciz);
}
const ZAMAN_FORM=[T_KAYNAK,{k:"alan",t:"alan",ad:"Tarih ya da yıl alanı",iste:a=>a.kaynak},{k:"birim",t:"sec",ad:"Adım",o:[["oto","Otomatik"],["gun","Gün"],["ay","Ay"],["yil","Yıl"]],iste:a=>a.kaynak&&tip(a.kaynak,a.alan)==="tarih"},{k:"kip",t:"turler",ad:"Gösterilen kayıtlar",o:[["adim","Yalnız o zaman"],["birikimli","O zamana kadar"]]},{t:"not",ad:"Seçilen zaman, aynı katmanı kullanan bütün widget'ları filtreler."},{t:"grup",ad:"Oynatma",ic:[{k:"hiz",t:"sayi",ad:"Adım süresi (saniye)",min:.2,max:20,bosluk:"1"},{k:"dongu",t:"ac",ad:"Bitince baştan başlasın"},{k:"basta",t:"sec",ad:"Açılışta",o:[["hepsi","Bütün zamanlar"],["ilk","İlk zaman"],["son","Son zaman"]]},{k:"baslik",t:"metin",ad:"Başlık"}]}];
function yerimiCiz(el,w,ctx){
  const an="yerimi-"+ctx.app.id+"-"+w.id,oku=()=>{try{const l=JSON.parse(localStorage.getItem(an)||"[]");return Array.isArray(l)?l:[];}catch{return[];}},yaz=l=>{try{localStorage.setItem(an,JSON.stringify(l));}catch{bildirim("Tarayıcı kaydetmeye izin vermedi");}};let ekle=false;
  canli(el,()=>{
    const a=w.ayar,m=hedefHarita(ctx,a);if(!m)return el.replaceChildren(bosluk("yerimi","Bağlı harita yok"));const l=a.yerler||[],o=ctx.canli&&a.ekle!==false?oku():[],hr=()=>ctx.rt.harita[m.id];
    const sat=(y,i,kul)=>h("li",{},h("button",{type:"button",class:"ymb",onclick:()=>hr()?.gorunumeGit(y)},ikon(kul?"yildiz":"yerimi",16),h("span",{},y.ad)),kul&&h("button",{type:"button",class:"wd","aria-label":y.ad+" yer imini sil",onclick:()=>{yaz(o.filter((_,j)=>j!==i));el._guncel();}},ikon("kapat",14)));
    if(ekle&&el.contains(document.activeElement)&&document.activeElement.tagName==="INPUT")return;
    govde(el,wBas(a.baslik??"Yer imleri",a.ekle!==false&&h("button",{type:"button",class:"wd",title:"Şimdiki görünümü ekle","aria-label":"Şimdiki görünümü ekle",onclick:()=>{ekle=!ekle;document.activeElement?.blur();el._guncel();el.querySelector(".ymf input")?.focus();}},ikon(ekle?"kapat":"ekle",16))),ekle&&h("form",{class:"ymf",onsubmit:e=>{e.preventDefault();const g=e.target.querySelector("input"),ad=g.value.trim(),v=hr()?.gorunum();if(!ad||!v)return;g.blur();yaz([...oku(),{ad,...v}].slice(-50));ekle=false;el._guncel();}},h("div",{class:"wara"},h("input",{placeholder:"Yer iminin adı",maxlength:60,"aria-label":"Yer iminin adı"})),h("button",{class:"szu"},"Ekle")),
      l.length+o.length?h("ul",{class:"yml b-"+(a.gorunus||"satir")},l.map((y,i)=>sat(y,i,false)),o.map((y,i)=>sat(y,i,true))):!ekle&&h("p",{class:"yok"},"Yer imi eklenmedi"));
  });
}
const YERIMI_FORM=[T_HEDEF,{k:"yerler",t:"yerler",ad:"Hazır yer imleri"},{k:"ekle",t:"ac",ad:"Ziyaretçi kendi yer imini ekleyebilsin",v:true},{t:"not",ad:"Ziyaretçinin ekledikleri yalnızca kendi tarayıcısında kalır.",iste:a=>a.ekle!==false},{k:"gorunus",t:"turler",ad:"Görünüş",o:[["satir","Satır"],["etiket","Etiket"]]},{k:"baslik",t:"metin",ad:"Başlık",v:"Yer imleri"}];
function karsilastirCiz(el,w,ctx){
  const a=w.ayar;if(!HARITA[a.harita]||!HARITA[a.harita2]){el.append(bosluk("karsilastir","Karşılaştırılacak iki haritayı seç"));return;}
  const yt=a.yon==="yatay",rt=ctx.rt,id=[w.id+"_a",w.id+"_b"],kt=[0,1].map(()=>h("div",{class:"krk"})),D1=wd(ctx,w,{y:a.bas??50}),kol=h("div",{class:"krt1"+(yt?" krd2":""),role:"slider",tabindex:0,"aria-label":"Karşılaştırma çizgisi","aria-valuemin":0,"aria-valuemax":100},h("i",{},ikon("karsilastir",18)));
  const yer=y=>{D1.y=Math.max(0,Math.min(100,y));kt[1].style.clipPath=yt?`inset(${D1.y}% 0 0 0)`:`inset(0 0 0 ${D1.y}%)`;kol.style[yt?"top":"left"]=D1.y+"%";kol.setAttribute("aria-valuenow",Math.round(D1.y));};
  const kap=h("div",{class:"krw"},kt,kol);el.append(kap);
  if(a.etiketli!==false)kap.append(h("span",{class:"kre bir"},a.ad1||HARITA[a.harita].ad),h("span",{class:"kre ikn"+(yt?" yt":"")},a.ad2||HARITA[a.harita2].ad));
  const mk=(i,hr,al)=>({id:id[i],tur:"harita",ad:HARITA[hr].ad,gor:{},ayar:{harita:hr,altlik:al,araclar:[],popup:a.popup!==false,...(a.gorunum?{gorunum:a.gorunum}:{})},eylem:[{olay:"gorunum",yap:"esle",hedef:id[1-i]}]}),ws=[mk(0,a.harita,a.altlik),mk(1,a.harita2,a.altlik2)];
  rt.bak[id[1]]??=rt.bak[id[0]];ws.forEach((x,i)=>haritaCiz(kt[i],x,ctx));
  if(!ctx.kucuk){kap.append(h("div",{class:"hta sag-alt krz"},h("div",{class:"htg"},[["ekle","Yakınlaştır",m=>m.map?.zoomIn()],["eksi","Uzaklaştır",m=>m.map?.zoomOut()],["ev","Başlangıç görünümü",m=>m.ilk()]].map(([i,ad,f])=>h("button",{type:"button",title:ad,"aria-label":ad,onclick:()=>rt.harita[id[0]]&&f(rt.harita[id[0]])},ikon(i,17))))));}
  kol.onpointerdown=e=>{e.preventDefault();kol.focus();kol.setPointerCapture(e.pointerId);const g=v=>{const b=kap.getBoundingClientRect();yer(yt?(v.clientY-b.top)/b.height*100:(v.clientX-b.left)/b.width*100);};kol.onpointermove=g;kol.onpointerup=kol.onpointercancel=()=>{kol.onpointermove=null;};};
  kol.onkeydown=e=>{const f={ArrowLeft:-2,ArrowUp:-2,ArrowRight:2,ArrowDown:2}[e.key];if(f){e.preventDefault();yer(D1.y+f);}};yer(D1.y);
  el._guncel=()=>kt.forEach(k=>k._guncel?.());el._sil=()=>{kt.forEach(k=>k._sil?.());id.forEach(i=>delete rt.harita[i]);};
}
const KARSILASTIR_FORM=[{k:"harita",t:"haritalar",ad:"Birinci harita"},{k:"altlik",t:"sec",ad:"Birincinin altlığı",o:Object.entries(ALTLIK)},{k:"harita2",t:"haritalar",ad:"İkinci harita"},{k:"altlik2",t:"sec",ad:"İkincinin altlığı",o:Object.entries(ALTLIK)},{k:"yon",t:"turler",ad:"Kaydırma yönü",o:[["dikey","Sağa sola"],["yatay","Yukarı aşağı"]]},{k:"bas",t:"sayi",ad:"Çizginin başlangıcı (%)",min:0,max:100,v:50},{t:"grup",ad:"Etiketler",ic:[{k:"etiketli",t:"ac",ad:"Harita adlarını göster",v:true},{k:"ad1",t:"metin",ad:"Birincinin adı",iste:a=>a.etiketli!==false},{k:"ad2",t:"metin",ad:"İkincinin adı",iste:a=>a.etiketli!==false},{k:"popup",t:"ac",ad:"Pop-up",v:true}]}];
const dms=(v,p,n)=>{const m=Math.abs(v),d=Math.floor(m),k=Math.floor((m-d)*60),s=((m-d)*60-k)*60;return`${d}° ${String(k).padStart(2,"0")}' ${s.toFixed(1).replace(".",",")}" ${v<0?n:p}`;};
const koorYaz=([l,b],bc)=>bc==="dms"?dms(b,"K","G")+"  "+dms(l,"D","B"):b.toFixed(5)+", "+l.toFixed(5);
function koordinatCiz(el,w,ctx){
  let map=null,son=null;const a=w.ayar,yz=h("span",{class:"kry"}),ol=h("span",{class:"kro"}),kp=h("button",{type:"button",class:"wd",title:"Ortanın koordinatını kopyala","aria-label":"Ortanın koordinatını kopyala",onclick:async()=>{if(!map)return;const c=map.getCenter();try{await navigator.clipboard.writeText(koorYaz([c.lng,c.lat],a.bicim));bildirim("Koordinat kopyalandı");}catch{bildirim("Tarayıcı kopyalamaya izin vermedi");}}},ikon("cogalt",14));
  el.append(h("div",{class:"krn"},ikon("konum",15),yz,a.olcek!==false&&ol,a.kopya!==false&&kp));
  const g=e=>{son=e?.lngLat||map.getCenter();yz.textContent=koorYaz([son.lng,son.lat],a.bicim);ol.textContent="1:"+tr(Math.round(279541132.014/2**map.getZoom()*Math.cos(map.getCenter().lat*Math.PI/180)/100)*100);},bk=()=>g();
  const bagla=()=>{const m=hedefHarita(ctx,a),y=m&&ctx.rt.harita[m.id]?.map;if(y===map)return;ayir();map=y||null;if(map){map.on("mousemove",g);map.on("move",bk);g();}else yz.textContent=m?"Harita açılıyor":"Bağlı harita yok";},ayir=()=>{try{map?.off("mousemove",g);map?.off("move",bk);}catch{}map=null;};
  el._gorunur=true;canli(el,bagla);el._sil=ayir;
}
const KOORDINAT_FORM=[T_HEDEF,{k:"bicim",t:"turler",ad:"Yazım",o:[["ondalik","Ondalık"],["dms","Derece dakika"]]},{k:"olcek",t:"ac",ad:"Ölçeği yaz",v:true},{k:"kopya",t:"ac",ad:"Kopyalama düğmesi",v:true}];

const YOL_Z=14,KARO=4096,yolSakla={};
const mercX=(l,z)=>(l+180)/360*2**z*KARO,mercY=(b,z)=>{const s=Math.sin(b*Math.PI/180);return(.5-Math.log((1+s)/(1-s))/(4*Math.PI))*2**z*KARO;};
const mercL=(x,z)=>x/(2**z*KARO)*360-180,mercB=(y,z)=>Math.atan(Math.sinh(Math.PI*(1-2*y/(2**z*KARO))))*180/Math.PI;
function mvtOku(tampon,istenen){
  const u=new Uint8Array(tampon),dv=new DataView(u.buffer,u.byteOffset,u.byteLength),td=new TextDecoder();let p=0;const out={};
  const vi=()=>{let r=0,s=1,b;do{b=u[p++];r+=(b&127)*s;s*=128;}while(b>127);return r;},atla=t=>{if(t===0)vi();else if(t===1)p+=8;else if(t===2){const n=vi();p+=n;}else if(t===5)p+=4;else throw Error("Karo okunamadı");};
  const zz=n=>n%2?-(n+1)/2:n/2;
  while(p<u.length){
    const t=vi();if(t!==26){atla(t&7);continue;}
    const son=vi()+p;let ad="",anahtar=[],deger=[],oge=[],genis=4096;
    while(p<son){
      const k=vi();
      if(k===10){const n=vi();ad=td.decode(u.subarray(p,p+n));p+=n;}
      else if(k===18){const n=vi();oge.push([p,p+n]);p+=n;}
      else if(k===26){const n=vi();anahtar.push(td.decode(u.subarray(p,p+n)));p+=n;}
      else if(k===34){const e=vi()+p;let v=null;while(p<e){const q=vi();if(q===10){const n=vi();v=td.decode(u.subarray(p,p+n));p+=n;}else if(q===21){v=dv.getFloat32(p,true);p+=4;}else if(q===25){v=dv.getFloat64(p,true);p+=8;}else if(q===32||q===40)v=vi()|0;else if(q===48)v=zz(vi());else if(q===56)v=!!vi();else atla(q&7);}deger.push(v);}
      else if(k===40)genis=vi();else atla(k&7);
    }
    if(!istenen.includes(ad)){p=son;continue;}
    out[ad]=oge.map(([b,s])=>{
      p=b;let tur=0;const oz={},cz=[];
      while(p<s){const k=vi();
        if(k===18){const e=vi()+p;while(p<e){const a=vi(),v=vi();oz[anahtar[a]]=deger[v];}}
        else if(k===24)tur=vi();
        else if(k===34){const e=vi()+p;let x=0,y=0,l=null;while(p<e){const c=vi(),n=c>>3,q=c&7;if(q===7)continue;for(let i=0;i<n;i++){x+=zz(vi());y+=zz(vi());if(q===1){l=[];cz.push(l);}l.push([x*KARO/genis,y*KARO/genis]);}}}
        else atla(k&7);}
      return{tur,oz,cz};});
    p=son;
  }
  return out;
}
function kirp(c){
  const out=[];let l=null;const K=KARO;
  for(let i=1;i<c.length;i++){
    let[x0,y0]=c[i-1],[x1,y1]=c[i],t0=0,t1=1,dx=x1-x0,dy=y1-y0,ok=true;
    for(const[p,q]of[[-dx,x0],[dx,K-x0],[-dy,y0],[dy,K-y0]]){if(p===0){if(q<0){ok=false;break;}}else{const r=q/p;if(p<0){if(r>t1){ok=false;break;}if(r>t0)t0=r;}else{if(r<t0){ok=false;break;}if(r<t1)t1=r;}}}
    if(!ok){l=null;continue;}
    const a=[x0+t0*dx,y0+t0*dy],b=[x0+t1*dx,y0+t1*dy];if(!l||t0>0){l=[a];out.push(l);}if(b[0]!==a[0]||b[1]!==a[1])l.push(b);if(t1<1)l=null;
  }
  return out.filter(x=>x.length>1);
}
let karoAdres=null;
async function yolKaro(z,x,y){
  karoAdres??=fetch("https://tiles.openfreemap.org/planet").then(r=>{if(!r.ok)throw Error("Yol verisi alınamadı");return r.json();}).then(d=>d.tiles[0]).catch(e=>{karoAdres=null;throw e;});
  const ad=await karoAdres,k=z+"/"+x+"/"+y;
  return yolSakla[k]??=fetch(ad.replace("{z}",z).replace("{x}",x).replace("{y}",y)).then(r=>{if(r.status===404||r.status===204)return null;if(!r.ok)throw Error("Yol verisi alınamadı ("+r.status+")");return r.arrayBuffer();}).then(b=>{
    const v=b?.byteLength?mvtOku(b,["transportation","transportation_name"]):{},cev=l=>l.map(([p,q])=>[p+x*KARO,q+y*KARO]);
    return{yol:(v.transportation||[]).filter(o=>o.tur===2&&YOL_SINIF[o.oz.class]).flatMap(o=>o.cz.flatMap(kirp).map(c=>({n:cev(c),o:o.oz}))),ad:(v.transportation_name||[]).filter(o=>o.tur===2&&(o.oz.name||o.oz.ref)).flatMap(o=>o.cz.map(c=>({n:cev(c),ad:o.oz.name||o.oz.ref})))};
  }).catch(e=>{delete yolSakla[k];throw e;});
}
const YOL_SINIF={motorway:[100,0,0],trunk:[80,1,1],primary:[60,1,1],secondary:[50,1,1],tertiary:[40,1,1],minor:[28,1,1],service:[15,1,1],track:[12,1,1],path:[0,1,1],busway:[0,1,1],raceway:[0,0,0]};
function agKur(yollar,z){
  const G=128,par=[],izg=new Map(),tol=1.6,hucre=(x,y)=>Math.floor(x/G)*1e7+Math.floor(y/G);
  yollar.forEach((y,yi)=>{const duz=y.o.brunnel==="bridge"||y.o.brunnel==="tunnel"?(y.o.brunnel[0]+(y.o.layer??"")):"0";for(let i=1;i<y.n.length;i++){const[a,b]=[y.n[i-1],y.n[i]];if(a[0]===b[0]&&a[1]===b[1])continue;
    const s={a,b,yi,duz,k:[],bas:i===1,son:i===y.n.length-1};const si=par.push(s)-1;
    const x0=Math.min(a[0],b[0])-tol,x1=Math.max(a[0],b[0])+tol,y0=Math.min(a[1],b[1])-tol,y1=Math.max(a[1],b[1])+tol;
    for(let gx=Math.floor(x0/G);gx<=Math.floor(x1/G);gx++)for(let gy=Math.floor(y0/G);gy<=Math.floor(y1/G);gy++){const k=gx*1e7+gy,l=izg.get(k);l?l.push(si):izg.set(k,[si]);}}});
  const izdus=(p,s)=>{const dx=s.b[0]-s.a[0],dy=s.b[1]-s.a[1],t=Math.max(0,Math.min(1,((p[0]-s.a[0])*dx+(p[1]-s.a[1])*dy)/(dx*dx+dy*dy))),x=s.a[0]+t*dx,y=s.a[1]+t*dy;return[t,x,y,Math.hypot(p[0]-x,p[1]-y)];};
  const gor=new Set();
  for(const l of izg.values())for(let i=0;i<l.length;i++)for(let j=i+1;j<l.length;j++){
    const m=l[i]*par.length+l[j],s=par[l[i]],q=par[l[j]];if(s.yi===q.yi&&Math.abs(l[i]-l[j])===1)continue;
    if(Math.max(s.a[0],s.b[0])+tol<Math.min(q.a[0],q.b[0])||Math.max(q.a[0],q.b[0])+tol<Math.min(s.a[0],s.b[0])||Math.max(s.a[1],s.b[1])+tol<Math.min(q.a[1],q.b[1])||Math.max(q.a[1],q.b[1])+tol<Math.min(s.a[1],s.b[1]))continue;
    if(gor.has(m))continue;gor.add(m);
    for(const[u,v]of[[s,q],[q,s]]){for(const[p,uc]of[[u.a,u.bas],[u.b,u.son]])if(uc||u.duz===v.duz){const r=izdus(p,v);if(r[3]<=tol&&r[0]>0&&r[0]<1)v.k.push([r[0],p]);}}
    if(s.duz===q.duz){const ax=s.b[0]-s.a[0],ay=s.b[1]-s.a[1],bx=q.b[0]-q.a[0],by=q.b[1]-q.a[1],D=ax*by-ay*bx;if(Math.abs(D)>1e-9){const cx=q.a[0]-s.a[0],cy=q.a[1]-s.a[1],t=(cx*by-cy*bx)/D,w=(cx*ay-cy*ax)/D;if(t>0&&t<1&&w>0&&w<1){const p=[s.a[0]+t*ax,s.a[1]+t*ay];s.k.push([t,p]);q.k.push([w,p]);}}}
  }
  const nok=[],yak=new Map(),dugum=p=>{const gx=Math.floor(p[0]/tol),gy=Math.floor(p[1]/tol);let en=tol,s=-1;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const n of yak.get((gx+i)*1e9+gy+j)||[]){const d=Math.hypot(nok[n][0]-p[0],nok[n][1]-p[1]);if(d<=en){en=d;s=n;}}if(s>=0)return s;s=nok.push(p)-1;const k=gx*1e9+gy,l=yak.get(k);l?l.push(s):yak.set(k,[s]);return s;};
  const ken=[],kom=[];
  const cog=p=>[mercL(p[0],z),mercB(p[1],z)];
  for(const s of par){const l=[[0,s.a],...s.k.sort((x,y)=>x[0]-y[0]),[1,s.b]];let o=dugum(l[0][1]);for(let i=1;i<l.length;i++){const n=dugum(l[i][1]);if(n===o)continue;const c=[nok[o],nok[n]],e=ken.push({a:o,b:n,m:yolBoy(c.map(cog)),y:yollar[s.yi]})-1;(kom[o]??=[]).push(e);(kom[n]??=[]).push(e);o=n;}}
  return{nok,ken,kom,z,cog};
}
const YOL_HIZ={yaya:4.8,bisiklet:15};
function kenarSure(e,kip,kural,yon){
  const o=e.y.o,c=o.class,K=YOL_SINIF[c]||YOL_SINIF.minor;let h;
  if(e.y.kat!=null){h=kip==="arac"?e.y.hiz||40:YOL_HIZ[kip];}
  else if(kip==="arac"){h=K[0];if(!h||o.access==="no")return Infinity;if(o.ramp)h=Math.min(h,40);}
  else{if(!K[kip==="yaya"?1:2]||o.access==="no"&&o.foot!=="yes"||o[kip==="yaya"?"foot":"bicycle"]==="no")return Infinity;h=YOL_HIZ[kip];if(o.subclass==="steps"){if(kip==="bisiklet")return Infinity;h=2.4;}else if(kip==="bisiklet"&&(c==="path"||c==="track"))h=10;}
  const tek=+o.oneway||0;if(tek&&kip!=="yaya"&&!(kip==="bisiklet"&&o.bicycle==="yes")&&(tek===1?yon<0:yon>0))return Infinity;
  let s=e.m/(h*(kip==="arac"?.65:1)/3.6);
  if(!kural)return s;
  let f=e.y.kat??1;if(kural.uzunluk)s=e.m/1.33;
  const az=k=>{const v=kural.kacin?.[k];if(v==="yok")f=Infinity;else if(v)f*=3;};
  if(o.surface==="unpaved"||c==="track")az("toprak");if(o.toll)az("ucretli");if(o.subclass==="steps")az("merdiven");if(o.brunnel==="bridge")az("kopru");if(o.brunnel==="tunnel")az("tunel");if(["motorway","trunk","primary"].includes(c))az("anayol");
  if(f!==Infinity&&kural.alan)f*=e.al??=kural.alan(e);
  return s*f;
}
class Yigin{constructor(){this.a=[];}ekle(k,v){const a=this.a;let i=a.push([k,v])-1;while(i){const p=i-1>>1;if(a[p][0]<=k)break;a[i]=a[p];i=p;}a[i]=[k,v];}al(){const a=this.a,t=a[0],s=a.pop();if(a.length){let i=0;for(;;){let c=2*i+1;if(c>=a.length)break;if(c+1<a.length&&a[c+1][0]<a[c][0])c++;if(a[c][0]>=s[0])break;a[i]=a[c];i=c;}a[i]=s;}return t;}get bos(){return!this.a.length;}}
function agParca(ag,kip){
  const s=new Int32Array(ag.nok.length).fill(-1),boy=[];
  for(let i=0;i<s.length;i++){if(s[i]>=0||!ag.kom[i])continue;const y=[i];s[i]=boy.length;let n=0;while(y.length){const u=y.pop();n++;for(const e of ag.kom[u]||[]){const k=ag.ken[e];if(kenarSure(k,kip,null,1)===Infinity&&kenarSure(k,kip,null,-1)===Infinity)continue;const v=k.a===u?k.b:k.a;if(s[v]<0){s[v]=s[i];y.push(v);}}}boy.push(n);}
  return{s,ana:boy.indexOf(Math.max(...boy,0)),boy};
}
function agaOtur(ag,pr,kip,kural,[l,b]){
  const p=[mercX(l,ag.z),mercY(b,ag.z)];let en=Infinity,s=null;
  ag.ken.forEach((e,i)=>{if(pr.s[e.a]!==pr.ana)return;const A=ag.nok[e.a],B=ag.nok[e.b];const kaba=Math.min(Math.hypot(A[0]-p[0],A[1]-p[1]),Math.hypot(B[0]-p[0],B[1]-p[1]))-Math.hypot(A[0]-B[0],A[1]-B[1]);if(kaba>en)return;
    const dx=B[0]-A[0],dy=B[1]-A[1],t=Math.max(0,Math.min(1,((p[0]-A[0])*dx+(p[1]-A[1])*dy)/(dx*dx+dy*dy))),q=[A[0]+t*dx,A[1]+t*dy],d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(d<en&&(kenarSure(e,kip,kural,1)<Infinity||kenarSure(e,kip,kural,-1)<Infinity)){en=d;s={e:i,t,q};}});
  if(s)s.uzak=yolBoy([[l,b],ag.cog(s.q)]);return s;
}
function enIyiYol(ag,kip,kural,bas,hedefler){
  const n=ag.nok.length,mal=new Float64Array(n).fill(Infinity),nerden=new Int32Array(n).fill(-1),y=new Yigin(),E=ag.ken[bas.e],ks=(e,yon)=>kenarSure(e,kip,kural,yon);
  const it=(v,m,e)=>{if(m<mal[v]){mal[v]=m;nerden[v]=e;y.ekle(m,v);}};
  it(E.b,ks(E,1)*(1-bas.t),-2);it(E.a,ks(E,-1)*bas.t,-2);
  const kalan=new Set(hedefler.flatMap(h=>[ag.ken[h.e].a,ag.ken[h.e].b]));
  while(!y.bos&&kalan.size){const[m,u]=y.al();if(m>mal[u])continue;kalan.delete(u);for(const i of ag.kom[u]||[]){const e=ag.ken[i],ileri=e.a===u,s=ks(e,ileri?1:-1);if(s<Infinity)it(ileri?e.b:e.a,m+s,i);}}
  const topla2=(e,x)=>[e.m*x,kenarSure(e,kip,null,1)===Infinity?kenarSure(e,kip,null,-1)*x:kenarSure(e,kip,null,1)*x];
  return hedefler.map(h=>{
    const e=ag.ken[h.e],sec=[];
    if(mal[e.a]<Infinity)sec.push([mal[e.a]+ks(e,1)*h.t,e.a,h.t]);if(mal[e.b]<Infinity)sec.push([mal[e.b]+ks(e,-1)*(1-h.t),e.b,1-h.t]);
    if(h.e===bas.e){const d=h.t-bas.t;sec.push([ks(e,d>=0?1:-1)*Math.abs(d),-1,Math.abs(d)]);}
    const s=sec.filter(x=>x[0]<Infinity).sort((a,b)=>a[0]-b[0])[0];if(!s)return null;
    const nok=[h.q],par=[];let m=0,sn=0,u=s[1],[q,w]=topla2(e,s[2]);m+=q;sn+=w;par.push([e,q]);
    if(u>=0){nok.push(ag.nok[u]);while(nerden[u]!==-2){const k=ag.ken[nerden[u]];[q,w]=topla2(k,1);m+=q;sn+=w;par.push([k,q]);u=k.a===u?k.b:k.a;nok.push(ag.nok[u]);}[q,w]=topla2(E,u===E.b?1-bas.t:bas.t);m+=q;sn+=w;par.push([E,q]);}
    nok.push(bas.q);return{maliyet:s[0],m,sn,cizgi:nok.reverse(),par:par.reverse()};
  });
}
function karoSec(noktalar,pay){
  for(const z of[14,12,10]){
    const x=noktalar.map(p=>mercX(p[0],z)/KARO),y=noktalar.map(p=>mercY(p[1],z)/KARO),k=pay/(40075016.7*Math.cos(noktalar[0][1]*Math.PI/180)/2**z);
    const x0=Math.floor(Math.min(...x)-k),x1=Math.floor(Math.max(...x)+k),y0=Math.floor(Math.min(...y)-k),y1=Math.floor(Math.max(...y)+k),l=[];
    if((x1-x0+1)*(y1-y0+1)>(z===14?80:64))continue;for(let i=x0;i<=x1;i++)for(let j=y0;j<=y1;j++)l.push([z,i,j]);return{z,l};
  }
  return null;
}
async function agYukle(noktalar,durum){
  const d=Math.max(...noktalar.map(p=>yolBoy([noktalar[0],p]))),s=karoSec(noktalar,Math.max(500,d*.25));if(!s)throw Error("Hedef yol tarifi için çok uzak");
  let n=0;const v=await Promise.all(s.l.map(k=>yolKaro(...k).then(r=>{durum?.(++n,s.l.length);return r;})));
  const ag=agKur(v.flatMap(x=>x.yol),s.z);ag.ad=v.flatMap(x=>x.ad);return ag;
}
function agKatman(src,a){
  const K=katmanAl(src),z=YOL_Z,out=[];
  K._k.forEach((r,i)=>{const g=K._g?.[i];if(!g)return;const l=g.type==="LineString"?[g.coordinates]:g.type==="MultiLineString"?g.coordinates:[];const v=a.cezaAlan?r[a.cezaAlan]:null,t=a.tekAlan?String(r[a.tekAlan]??"").toLocaleLowerCase("tr"):"";
    for(const c of l)out.push({n:c.map(p=>[mercX(p[0],z),mercY(p[1],z)]),o:{class:"minor",oneway:/^(1|evet|yes|true|ft|f)$/.test(t)?1:/^(-1|tf|t)$/.test(t)?-1:0},ad:r.ad,kat:typeof v==="number"?Math.max(.05,v):1,hiz:a.hizAlan&&+r[a.hizAlan]>0?+r[a.hizAlan]:0});});
  const ag=agKur(out,z);ag.ad=null;return ag;
}
const icinde=(p,h)=>{let c=false;for(let i=0,j=h.length-1;i<h.length;j=i++){const[a,b]=h[i],[d,e]=h[j];if(b>p[1]!==e>p[1]&&p[0]<(d-a)*(p[1]-b)/(e-b)+a)c=!c;}return c;};
const poligonda=(p,g)=>(g.type==="Polygon"?[g.coordinates]:g.type==="MultiPolygon"?g.coordinates:[]).some(h=>icinde(p,h[0])&&!h.slice(1).some(d=>icinde(p,d)));
const aci=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;
function yolAdim(ag,r){
  const adBul=c=>{if(!ag.ad)return"";const p=[(c[0][0]+c[1][0])/2,(c[0][1]+c[1][1])/2],q=aci(c[0],c[1]);let en=5,s="";for(const y of ag.ad)for(let i=1;i<y.n.length;i++){const[a,b]=[y.n[i-1],y.n[i]];if(Math.min(a[0],b[0])-5>p[0]||Math.max(a[0],b[0])+5<p[0]||Math.min(a[1],b[1])-5>p[1]||Math.max(a[1],b[1])+5<p[1])continue;const f=Math.abs(((q-aci(a,b))%180+270)%180-90);if(f>25)continue;const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1))),d=Math.hypot(a[0]+t*dx-p[0],a[1]+t*dy-p[1]);if(d<en){en=d;s=y.ad;}}return s;};
  const out=[];let ks=null;
  r.par.forEach(([e,m],i)=>{const c=[r.cizgi[i],r.cizgi[i+1]];if(!c[1]||c[0][0]===c[1][0]&&c[0][1]===c[1][1]){if(ks)ks.m+=m;return;}const ad=e.y.ad||adBul(c),q=aci(c[0],c[1]);
    if(!ks){ks={ad,m,q0:q,q1:q,don:""};out.push(ks);return;}
    const f=((q-ks.q1+540)%360)-180,kv=Math.abs(f)>42;
    if(ad&&ad===ks.ad||ad===ks.ad&&!kv||!ad&&Math.abs(f)<30||ks.ad&&m<8&&!kv){ks.m+=m;ks.q1=q;ks.ad||=ad;return;}
    if(kv&&!(ad&&ad===ks.ad)||ad!==ks.ad&&(ad||Math.abs(f)>30)){ks={ad,m,q1:q,don:Math.abs(f)<30?"duz":Math.abs(f)>150?"geri":f>0?"sag":"sol",yer:ag.cog(c[0])};out.push(ks);}else{ks.m+=m;ks.q1=q;}});
  return out.filter((x,i)=>i===0||x.m>=5).reduce((l,x)=>{const o=l.at(-1);if(o&&x.ad&&o.ad===x.ad)o.m+=x.m;else l.push(x);return l;},[]);
}

function geoUzak(p,g){
  if(!g)return Infinity;const kx=Math.cos(p[1]*Math.PI/180)*111320,ky=110574;let en=Infinity;
  const cz=l=>{for(let i=0;i<l.length;i++){const ax=(l[i][0]-p[0])*kx,ay=(l[i][1]-p[1])*ky;if(i===0){en=Math.min(en,Math.hypot(ax,ay));continue;}const bx=(l[i-1][0]-p[0])*kx,by=(l[i-1][1]-p[1])*ky,dx=ax-bx,dy=ay-by,t=Math.max(0,Math.min(1,-(bx*dx+by*dy)/(dx*dx+dy*dy||1)));en=Math.min(en,Math.hypot(bx+t*dx,by+t*dy));}};
  if(poligonda(p,g))return 0;
  const c=g.coordinates;if(g.type==="Point")return yolBoy([p,c]);if(g.type==="MultiPoint")return Math.min(...c.map(q=>yolBoy([p,q])));
  if(g.type==="LineString")cz(c);else if(g.type==="MultiLineString"||g.type==="Polygon")c.forEach(cz);else if(g.type==="MultiPolygon")c.flat().forEach(cz);return en;
}
const geoAl=(src,r)=>{const K=katmanAl(src);K._gi??=new Map();if(K._gi._v!==K.v){K._gi=new Map(K._k.map((x,i)=>[x.id,i]));K._gi._v=K.v;}return K._g?.[K._gi.get(r.id)];};
const daire=([l,b],m)=>{const c=[];for(let i=0;i<=72;i++){const t=i/72*2*Math.PI;c.push([l+m*Math.cos(t)/(111320*Math.cos(b*Math.PI/180)),b+m*Math.sin(t)/110574]);}return c;};
const oz=(g,p={})=>({type:"Feature",properties:p,geometry:g}),ozl=(...f)=>({type:"FeatureCollection",features:f.flat().filter(Boolean)});
function konumAl(ctx){return new Promise((ok,no)=>{if(!navigator.geolocation)return no(Error("Bu tarayıcı konum vermiyor"));navigator.geolocation.getCurrentPosition(p=>{ctx.rt.konum={m:[p.coords.longitude,p.coords.latitude],d:p.coords.accuracy,cihaz:true};ok(ctx.rt.konum);},e=>no(Error(e.code===1?"Konum izni verilmedi. Haritadan yer seçebilirsin.":"Konum alınamadı. Haritadan yer seçebilirsin.")),{enableHighAccuracy:true,timeout:12000,maximumAge:15000});});}
function yerSec(ctx,hr,bitince){
  const D1=ctx.rt.konum;let bek=false;
  const d=h("div",{class:"yrs"},h("button",{type:"button",class:"szu gnt",onclick:async e=>{const b=e.currentTarget;b.disabled=true;b.lastChild.textContent="Konum alınıyor";try{const k=await konumAl(ctx);bitince(k);}catch(x){bildirim(x.message);b.disabled=false;b.lastChild.textContent="Konumum";}}},ikon("konum",16),h("span",{},"Konumum")),
    h("button",{type:"button",class:"yr2","aria-pressed":"false",onclick:e=>{const b=e.currentTarget,m=hr();if(!m)return bildirim("Bağlı harita yok");bek=!bek;b.setAttribute("aria-pressed",String(bek));m.tikAl(bek?p=>{bek=false;ctx.rt.konum={m:p};bitince(ctx.rt.konum);}:null);if(bek)bildirim("Haritada başlangıç yerine bas");}},ikon("secim",16),h("span",{},"Haritadan seç")));
  if(D1)d.append(h("p",{class:"yrk"},ikon("konum",14),D1.cihaz?`Bulunduğun yer${D1.d?`, ${tr(Math.round(D1.d))} m doğrulukla`:""}`:"Haritadan seçilen yer"));return d;
}
function yakinimdaCiz(el,w,ctx){
  const a=w.ayar,D1=wd(ctx,w,{r:a.yaricap||1000,sifir:ctx.rt.sifir}),hr=()=>{const m=hedefHarita(ctx,a);return m&&ctx.rt.harita[m.id];};let im=null;
  const bul=()=>{const p=ctx.rt.konum.m;return kayitW(ctx,w).map(r=>[r,geoUzak(p,geoAl(a.kaynak,r))]).filter(x=>x[1]<=D1.r).sort((x,y)=>x[1]-y[1]);};
  const suz=l=>{const src=kok1(a.kaynak),y=a.suz&&l?new Set(l.map(x=>x[0].id)):null,e=ctx.rt.suz[w.id];if(!y){if(e){delete ctx.rt.suz[w.id];return true;}return false;}if(e?.s&&e.s.size===y.size&&[...y].every(i=>e.s.has(i)))return false;ctx.rt.suz[w.id]={src,kos:{},s:y,fn:r=>y.has(r.id)};return true;};
  const cizgi=()=>{const k=ctx.rt.konum,t=ctx.app.tema.ana;hr()?.ciz("y"+w.id,k&&D1.ac?ozl(oz({type:"Polygon",coordinates:[daire(k.m,D1.r)]}),oz({type:"Point",coordinates:k.m})):null,[{type:"fill",filter:["==",["geometry-type"],"Polygon"],paint:{"fill-color":t,"fill-opacity":.08}},{type:"line",filter:["==",["geometry-type"],"Polygon"],paint:{"line-color":t,"line-width":1.5,"line-dasharray":[3,2]}},{type:"circle",filter:["==",["geometry-type"],"Point"],paint:{"circle-color":t,"circle-radius":7,"circle-stroke-color":"#fff","circle-stroke-width":3}}]);};
  const yeni=yak=>{D1.ac=true;im=null;cizgi();const k=ctx.rt.konum,c=daire(k.m,D1.r);if(yak)hr()?.sigdir([c[36][0],c[54][1],c[0][0],c[18][1]]);suz(bul());bildir(ctx);};
  canli(el,()=>{
    if(!hazirMi(a.kaynak))return yuksuz(el,"yakinimda",a.kaynak);if(D1.sifir!==ctx.rt.sifir){D1.sifir=ctx.rt.sifir;D1.ac=false;cizgi();}
    const var_=D1.ac&&ctx.rt.konum;if(var_&&D1.kn!==ctx.rt.konum){D1.kn=ctx.rt.konum;cizgi();}const l=var_?bul():null;if(suz(l))setTimeout(()=>bildir(ctx));const sc=ctx.rt.sec[kok1(a.kaynak)]||[],y=JSON.stringify([D1.r,D1.ac,ctx.rt.konum,l?.map(x=>x[0].id),sc,!!ctx.rt.rota]);if(y===im&&el.firstChild)return;im=y;const od=document.activeElement?.type==="range"&&el.contains(document.activeElement);
    const enb=a.enb||10000,sur=h("input",{type:"range",min:0,max:100,value:Math.round(Math.log(D1.r/100)/Math.log(enb/100)*100),"aria-label":"Yarıçap",oninput:e=>{const v=100*(enb/100)**(e.target.value/100);D1.r=v>=1000?Math.round(v/100)*100:Math.round(v/10)*10;el.querySelector(".ykr b").textContent=boyYaz(D1.r);clearTimeout(sur._t);sur._t=setTimeout(()=>{if(D1.ac)yeni(false);},120);},onchange:()=>{if(D1.ac)yeni(true);}});
    if(od){const li=el.querySelector(".ykl");li?.replaceWith(liste(l,sc));return;}
    govde(el,wBas(a.baslik??"Yakınımda ne var",D1.ac&&h("button",{type:"button",class:"szg",onclick:()=>{D1.ac=false;suz(null);cizgi();bildir(ctx);}},"Temizle")),yerSec(ctx,hr,()=>yeni(true)),h("label",{class:"ykr"},h("span",{},"Uzaklık"),h("b",{},boyYaz(D1.r)),sur),l&&liste(l,sc));
  });
  function liste(l,sc){return h("div",{class:"ykl"},h("p",{class:"yks"},l.length?`${tr(l.length)} kayıt bulundu`:a.bos||"Bu uzaklıkta kayıt yok"),h("ul",{},l.slice(0,a.adet||20).map(([r,m])=>h("li",{class:sc.includes(r.id)?"sec":""},h("button",{type:"button",onclick:()=>{sec(ctx,w,kok1(a.kaynak),r.id);hr()?.git(a.kaynak,[r.id]);}},h("b",{},r.ad),a.alt&&h("small",{},doldur(a.alt,r))),h("span",{},m<1?"burada":boyYaz(m)),ctx.rt.rota&&h("button",{type:"button",class:"wd",title:"Yol tarifi al","aria-label":r.ad+" için yol tarifi al",onclick:()=>ctx.rt.rota(kok1(a.kaynak),r.id)},ikon("rota",16))))));}
  el._sil=()=>{hr()?.ciz("y"+w.id,null);};
}
const YAKINIMDA_FORM=[T_KAYNAK,T_HEDEF,{t:"grup",ad:"Uzaklık",acik:true,ic:[{k:"yaricap",t:"sayi",ad:"Başlangıç yarıçapı (m)",min:100,max:500000,v:1000},{k:"enb",t:"sayi",ad:"En büyük yarıçap (m)",min:500,max:1000000,v:10000}]},{k:"suz",t:"ac",ad:"Diğer widget'ları da bu alana göre filtrele"},{t:"grup",ad:"Liste",ic:[{k:"baslik",t:"metin",ad:"Başlık",v:"Yakınımda ne var"},{k:"alt",t:"metin",ad:"Adın altındaki yazı",bosluk:"{alan} yazılabilir"},{k:"adet",t:"sayi",ad:"En çok gösterilen kayıt",min:1,max:200,v:20},{k:"bos",t:"metin",ad:"Kayıt yokken yazı"}]},{t:"not",ad:"Uzaklık kuş uçuşu ölçülür. Yoldan gitmek için Yol tarifi widget'ı da eklenebilir."}];
const KACIN=[["merdiven","Merdiven",["yaya"]],["toprak","Toprak yol",["yaya","bisiklet","arac"]],["anayol","Ana yol",["yaya","bisiklet","arac"]],["ucretli","Ücretli yol",["arac"]],["kopru","Köprü",["yaya","bisiklet","arac"]],["tunel","Tünel",["yaya","bisiklet","arac"]]],KIP={yaya:["Yürüyerek","yaya"],bisiklet:["Bisikletle","bisiklet"],arac:["Araçla","araba"]};
const DON={sag:["Sağa dön","dsag"],sol:["Sola dön","dsol"],duz:["Düz devam et","dduz"],geri:["Geri dön","geri"]};
const sureYaz=s=>s<60?"1 dk":s<3600?Math.round(s/60)+" dk":Math.floor(s/3600)+" sa "+Math.round(s%3600/60)+" dk";
const yolYaz=m=>m<1000?tr(Math.max(5,Math.round(m/(m<100?5:10))*(m<100?5:10)))+" m":tr(m/1000,1)+" km";
function rotaCiz(el,w,ctx){
  const a=w.ayar,rt=ctx.rt,kipler=a.kipler?.length?a.kipler:["yaya","arac"],D1=wd(ctx,w,{kip:kipler[0],kacin:{},son:null,sira:0,sifir:rt.sifir}),hr=()=>{const m=hedefHarita(ctx,a);return m&&rt.harita[m.id];},src=kok1(a.kaynak);if(!kipler.includes(D1.kip))D1.kip=kipler[0];
  let is=0,iz=null,im=null,yaz1="",sonHesap=0;const engeller=()=>(a.engel||[]).filter(e=>hazirMi(e.kaynak));
  const engelKur=()=>{const l=engeller().flatMap(e=>kayitlar(ctx,e.kaynak).map(r=>[r.b,geoAl(e.kaynak,r),e.nasil==="uzak"?4:1000,e])).filter(x=>x[1]&&/Polygon/.test(x[1].type));if(!l.length)return{alan:null,ic:()=>null};const ic=p=>{let f=1,k=null;for(const[b,g,c,e]of l)if(c>f&&p[0]>=b[0]&&p[0]<=b[2]&&p[1]>=b[1]&&p[1]<=b[3]&&poligonda(p,g)){f=c;k=e;}return[f,k];};return{ic};};
  const hedefSec=p=>{const tek=D1.tek&&katmanAl(a.kaynak)?.kayit.find(r=>r.id===D1.tek);if(tek)return[[tek,yolBoy([p,tek.c])]];return kayitW(ctx,w).filter(r=>r.c&&(!a.sartAlan||a.sartDeger===""||a.sartDeger==null||r[a.sartAlan]!=null&&OP[a.sartOp||"≥"](r[a.sartAlan],typeof r[a.sartAlan]==="number"?Number(String(a.sartDeger).replace(",",".")):a.sartDeger))).map(r=>[r,geoUzak(p,geoAl(a.kaynak,r))]).sort((x,y)=>x[1]-y[1]).slice(0,a.adet||5);};
  async function hesapla1(yak=true){
    const no=++is,p=rt.konum?.m;if(!p)return;sonHesap=Date.now();D1.hata=null;D1.is=true;yaz1="Yol aranıyor";ciz();
    try{
      let c=hedefSec(p);if(!c.length)throw Error(a.sartAlan?"Şarta uyan hedef yok":"Gidilecek kayıt yok");let ag;
      if(a.yol==="katman"){if(!hazirMi(a.yolKaynak))throw Error("Yol katmanı seçilmedi ya da okunuyor");ag=D1.ag&&D1.agA==="k"+KATMAN[kok1(a.yolKaynak)].v+JSON.stringify([a.yolKaynak,a.cezaAlan,a.tekAlan,a.hizAlan])?D1.ag:agKatman(a.yolKaynak,a);D1.agA="k"+KATMAN[kok1(a.yolKaynak)].v+JSON.stringify([a.yolKaynak,a.cezaAlan,a.tekAlan,a.hizAlan]);if(!ag.ken.length)throw Error("Yol katmanında çizgi yok");}
      else{const pay=x=>Math.max(500,Math.max(...x.map(y=>y[1]))*.25);const hep=[...c],kare=()=>karoSec([p,...c.map(x=>x[0].c)],pay(c));while(c.length>1&&kare()?.z!==14)c.pop();if(kare()?.z!==14){c=hep;while(c.length>1&&!kare())c.pop();}const n=[p,...c.map(x=>x[0].c)],s=karoSec(n,pay(c));if(!s)throw Error("En yakın kayıt yol tarifi için çok uzak: "+yolYaz(c[0][1]));const an="a"+JSON.stringify([s.z,s.l[0],s.l.at(-1)]);ag=D1.agA===an?D1.ag:await agYukle(n,(i,t)=>{if(no===is){yaz1=`Yollar okunuyor, ${i} / ${t}`;const y=el.querySelector(".rti");if(y)y.textContent=yaz1;}});D1.agA=an;}
      if(no!==is)return;D1.ag=ag;ag.ken.forEach(e=>{e.al=undefined;});const eng=engelKur(),kc={};for(const[k]of KACIN)kc[k]=a.kacin?.[k]==="yok"?"yok":D1.kacin[k]??!!a.kacin?.[k]?"az":null;
      const orta=e=>ag.cog([(ag.nok[e.a][0]+ag.nok[e.b][0])/2,(ag.nok[e.a][1]+ag.nok[e.b][1])/2]),kural={kacin:kc,uzunluk:a.olcut==="uzunluk",alan:eng.alan===null?null:e=>Math.max(eng.ic(orta(e))[0],eng.ic(ag.cog(ag.nok[e.a]))[0])};
      const pr=agParca(ag,D1.kip),B=agaOtur(ag,pr,D1.kip,kural,p);const sn=a.yol==="katman"?Infinity:ag.z===14?2000:5000;if(!B||B.uzak>sn)throw Error("Başlangıç yerinin yakınında gidilebilecek yol yok");
      const H=c.map(x=>[x[0],agaOtur(ag,pr,D1.kip,kural,x[0].c)]).filter(x=>x[1]&&x[1].uzak<=sn);if(!H.length)throw Error("Hedefin yakınında gidilebilecek yol yok");const r=enIyiYol(ag,D1.kip,kural,B,H.map(x=>x[1]));let l=H.map(([k,o],i)=>r[i]&&{k,...r[i],ek:o.uzak,bas:B.uzak}).filter(Boolean);if(!l.length)throw Error("Bu koşullarla gidilebilecek yol bulunamadı");
      if(a.tercihAlan&&l.length>1){const v=l.map(x=>+x.k[a.tercihAlan]).filter(Number.isFinite),e0=Math.min(...v),e1=Math.max(...v),g=(a.tercihAgirlik??50)/50;for(const x of l){const q=Number.isFinite(+x.k[a.tercihAlan])&&x.k[a.tercihAlan]!==null?(+x.k[a.tercihAlan]-e0)/(e1-e0||1):null,iyi=q==null?0:a.tercihYon==="dusuk"?1-q:q;x.puan=x.maliyet*(1+g*(1-iyi));}}
      l.sort((x,y)=>(x.puan??x.maliyet)-(y.puan??y.maliyet));for(const x of l){const y=x.k;x.kod=x.cizgi.map(ag.cog);x.tm=x.m+x.bas+x.ek;x.ts=x.sn+(x.bas+x.ek)/1.33;x.adim=null;x.ic=0;if(eng.alan!==null)x.par.forEach(([e,m])=>{const[f,k]=eng.ic(orta(e));if(f>1){x.ic+=m;x.icAd=katmanAl(k.kaynak).ad;}});x.id=y.id;}
      D1.son=l;D1.sira=0;D1.z=ag.z;D1.bas=p;D1.is=false;sonuc(yak);
    }catch(e){if(no!==is)return;D1.is=false;D1.son=null;D1.hata=/fetch|network/i.test(e.message)?"Yol verisi alınamadı, internet bağlantısını kontrol et":e.message;cizgi();ciz();}
  }
  function sonuc(yak){const x=D1.son[D1.sira];x.adim??=yolAdim(D1.ag,x);cizgi();if(yak){hr()?.popGizle();const c=[...x.kod,D1.bas,x.k.c];hr()?.sigdir([Math.min(...c.map(q=>q[0])),Math.min(...c.map(q=>q[1])),Math.max(...c.map(q=>q[0])),Math.max(...c.map(q=>q[1]))]);}im=null;bildir(ctx);}
  function cizgi(){
    const x=D1.son?.[D1.sira],k=rt.konum,t=ctx.app.tema.ana,nk=(p,q)=>oz({type:"Point",coordinates:p},{q}),ln=(c,q)=>oz({type:"LineString",coordinates:c},{q});
    hr()?.ciz("r"+w.id,x||k&&D1.ac?ozl(x&&[...(a.digerleri===false?[]:D1.son.filter(y=>y!==x).map(y=>ln(y.kod,"d"))),ln([D1.bas,x.kod[0]],"b"),ln([x.kod.at(-1),x.k.c],"b"),ln(x.kod,"y"),nk(x.k.c,"h")],k&&nk(k.m,"k")):null,[{type:"line",filter:["==",["get","q"],"d"],layout:{"line-cap":"round","line-join":"round"},paint:{"line-color":"#7b8494","line-width":4,"line-opacity":.55}},{type:"line",filter:["==",["get","q"],"b"],paint:{"line-color":t,"line-width":3,"line-dasharray":[1,1.5]}},{type:"line",filter:["==",["get","q"],"y"],layout:{"line-cap":"round","line-join":"round"},paint:{"line-color":"#fff","line-width":9}},{type:"line",filter:["==",["get","q"],"y"],layout:{"line-cap":"round","line-join":"round"},paint:{"line-color":a.renk||t,"line-width":5.5}},{type:"circle",filter:["==",["get","q"],"h"],paint:{"circle-color":"#fff","circle-radius":7,"circle-stroke-color":a.renk||t,"circle-stroke-width":5}},{type:"circle",filter:["==",["get","q"],"k"],paint:{"circle-color":a.renk||t,"circle-radius":7,"circle-stroke-color":"#fff","circle-stroke-width":3}}]);
  }
  const kalan=()=>{const x=D1.son?.[D1.sira],p=rt.konum?.m;if(!x||!p)return null;let en=Infinity,yer=0,i0=0;const c=x.kod;for(let i=1;i<c.length;i++){const d=geoUzak(p,{type:"LineString",coordinates:[c[i-1],c[i]]});if(d<en){en=d;i0=i;}}yer=yolBoy([p,...c.slice(i0),x.k.c]);return{sap:en,m:yer};};
  const izle=()=>{if(iz!=null){navigator.geolocation.clearWatch(iz);iz=null;im=null;return ciz();}if(!navigator.geolocation)return bildirim("Bu tarayıcı konum vermiyor");
    iz=navigator.geolocation.watchPosition(g=>{rt.konum={m:[g.coords.longitude,g.coords.latitude],d:g.coords.accuracy,cihaz:true};const k=kalan();cizgi();hr()?.map?.easeTo({center:rt.konum.m,duration:500});if(k&&(k.m<25||yolBoy([rt.konum.m,D1.son[D1.sira].k.c])<25)){navigator.geolocation.clearWatch(iz);iz=null;D1.vardi=true;im=null;return ciz();}if(k&&k.sap>Math.max(50,(g.coords.accuracy||0)*1.5)&&Date.now()-sonHesap>10000)hesapla1(false);else{im=null;ciz();}},()=>{bildirim("Konum izlenemedi");if(iz!=null)navigator.geolocation.clearWatch(iz);iz=null;im=null;ciz();},{enableHighAccuracy:true,maximumAge:2000});im=null;ciz();};
  const basla=()=>{D1.ac=true;D1.vardi=false;hesapla1();},temizle=()=>{is++;if(iz!=null)navigator.geolocation.clearWatch(iz);iz=null;Object.assign(D1,{son:null,ac:false,tek:null,hata:null,is:false,vardi:false});cizgi();im=null;ciz();};
  function ciz(){
    if(!hazirMi(a.kaynak))return yuksuz(el,"rota",a.kaynak);if(D1.sifir!==rt.sifir){D1.sifir=rt.sifir;return temizle();}
    const ss=rt.sec[src]||[],sc=ss.length===1?katmanAl(a.kaynak).kayit.find(r=>r.id===ss[0]):null;if(sc&&!D1.ac&&D1.oto!==sc.id)D1.tek=D1.oto=sc.id;const x=D1.son?.[D1.sira],y=JSON.stringify([rt.konum?.m,D1.kip,D1.kacin,D1.sira,D1.is,D1.hata,D1.tek,D1.ac,D1.vardi,x?.id,x?.tm,sc?.id,iz!=null]);if(y===im&&el.firstChild)return;im=y;const kay1=el.querySelector(".wg")?.scrollTop||0,kc=(a.sor||[]).filter(k=>KACIN.find(q=>q[0]===k)?.[2].includes(D1.kip)),kl=iz!=null&&kalan(),ad=a.adGenel||"En yakın yere git";
    govde(el,wBas(a.baslik??"Yol tarifi",(x||D1.hata)&&h("button",{type:"button",class:"szg",onclick:temizle},"Temizle")),
      kipler.length>1&&h("div",{class:"rtk",role:"group","aria-label":"Nasıl gidilecek"},kipler.map(k=>h("button",{type:"button","aria-pressed":String(k===D1.kip),onclick:()=>{D1.kip=k;im=null;D1.ac&&rt.konum?hesapla1():ciz();}},ikon(KIP[k][1],18),h("span",{},KIP[k][0])))),
      !x&&!D1.is&&h("div",{class:"rth"},h("p",{},D1.tek?["Hedef: ",h("b",{},katmanAl(a.kaynak).kayit.find(r=>r.id===D1.tek)?.ad||"")]:ad),sc&&D1.tek!==sc.id&&h("button",{type:"button",class:"szg",onclick:()=>{D1.tek=sc.id;im=null;rt.konum&&D1.ac?hesapla1():ciz();}},sc.ad+" için tarif al"),D1.tek&&h("button",{type:"button",class:"szg",onclick:()=>{D1.tek=null;im=null;ciz();}},"En yakını bul")),
      x&&!D1.is&&sc&&sc.id!==x.k.id&&h("div",{class:"rth"},h("button",{type:"button",class:"szg",onclick:()=>{D1.tek=sc.id;im=null;hesapla1();}},sc.ad+" için tarif al")),
      yerSec(ctx,hr,basla),!x&&!D1.is&&rt.konum&&h("button",{type:"button",class:"szu gnt",onclick:basla},ikon("rota",16),h("span",{},"Yolu bul")),
      kc.length>0&&h("details",{class:"rtt",open:!!D1.tercih,ontoggle:e=>{D1.tercih=e.target.open;}},h("summary",{},"Kaçınılacak yollar"),kc.map(k=>h("label",{class:"kl"},h("input",{type:"checkbox",checked:D1.kacin[k]??!!a.kacin?.[k],onchange:e=>{D1.kacin[k]=e.target.checked;if(D1.ac&&rt.konum)hesapla1();}}),KACIN.find(q=>q[0]===k)[1]))),
      D1.is&&h("p",{class:"rti",role:"status"},yaz1),D1.hata&&h("p",{class:"rte",role:"alert"},ikon("uyari",16),D1.hata),D1.vardi&&h("p",{class:"rtv",role:"status"},ikon("bayrak",18),"Hedefe ulaştın"),
      x&&!D1.is&&[h("div",{class:"rts","aria-live":"polite"},h("h4",{},x.k.ad),h("p",{},h("b",{},kl?yolYaz(kl.m):sureYaz(x.ts)),h("span",{},kl?"kaldı":yolYaz(x.tm)))),
        x.ic>0&&h("p",{class:"rte"},ikon("uyari",16),`Yolun ${yolYaz(x.ic)} kısmı ${x.icAd} alanından geçiyor`),(x.bas>150||x.ek>150)&&h("p",{class:"rtn"},`${x.bas>150?`Başlangıç yola ${yolYaz(x.bas)}`:""}${x.bas>150&&x.ek>150?", ":""}${x.ek>150?`hedef yola ${yolYaz(x.ek)}`:""} uzakta, bu kısım kesikli çizildi`),D1.z<14&&a.yol!=="katman"&&h("p",{class:"rtn"},"Hedef uzak olduğu için yalnızca ana yollar kullanıldı"),
        h("div",{class:"rtd"},a.takip!==false&&h("button",{type:"button",class:"yr2","aria-pressed":String(iz!=null),onclick:izle},ikon("konum",16),h("span",{},iz!=null?"Takibi bitir":"Beni takip et")),a.disari&&h("a",{class:"yr2",target:"_blank",rel:"noopener noreferrer",href:`https://www.google.com/maps/dir/?api=1&origin=${D1.bas[1]},${D1.bas[0]}&destination=${x.k.c[1]},${x.k.c[0]}&travelmode=${{yaya:"walking",bisiklet:"bicycling",arac:"driving"}[D1.kip]}`},ikon("disari",15),h("span",{},"Google Haritalar"))),
        a.adimlar!==false&&h("ol",{class:"rta"},x.adim.map((q,i)=>h("li",{},ikon(i?DON[q.don][1]:"konum",17),h("span",{},i?DON[q.don][0]:"Başla",q.ad&&h("b",{},q.ad)),h("small",{},yolYaz(q.m)))),h("li",{},ikon("bayrak",17),h("span",{},"Varış",h("b",{},x.k.ad)))),
        D1.son.length>1&&h("div",{class:"rto"},h("h5",{},"Diğer seçenekler"),D1.son.map((q,i)=>i!==D1.sira&&h("button",{type:"button",onclick:()=>{D1.sira=i;sonuc(true);}},h("span",{},q.k.ad),h("small",{},sureYaz(q.ts)+", "+yolYaz(q.tm)))))],
      a.uyari!==""&&h("p",{class:"rtu"},a.uyari??"Kapalı ya da hasarlı yollar bilinmez, yoldaki işaretlere uyun."),a.yol!=="katman"&&h("p",{class:"rtu"},"Yol verisi: ",h("a",{href:"https://www.openstreetmap.org/copyright",target:"_blank",rel:"noopener noreferrer"},"OpenStreetMap"),", ",h("a",{href:"https://openfreemap.org",target:"_blank",rel:"noopener noreferrer"},"OpenFreeMap")));
    const g=el.querySelector(".wg");if(g)g.scrollTop=kay1;
  }
  rt.rota=(s,id)=>{if(s!==src)return bildirim("Yol tarifi başka bir katmana bağlı");D1.tek=id;im=null;if(rt.konum)basla();else{ciz();el.scrollIntoView({block:"nearest"});}};
  const rf=rt.rota;canli(el,ciz);el._sil=()=>{is++;if(D1.is)D1.is=false;if(iz!=null)navigator.geolocation.clearWatch(iz);if(rt.rota===rf)rt.rota=null;};setTimeout(()=>{if(el.isConnected&&D1.son)cizgi();});
}
const ROTA_FORM=[{k:"kaynak",t:"kaynak",ad:"Gidilecek yerler"},T_HEDEF,{k:"kipler",t:"coklu",ad:"Nasıl gidilsin",v:["yaya","arac"],o:Object.entries(KIP).map(([k,x])=>[k,x[0]])},{k:"olcut",t:"turler",ad:"Yol neye göre seçilsin",o:[["sure","En kısa süre"],["uzunluk","En kısa yol"]]},
{t:"grup",ad:"Yol ağı",acik:true,ic:[{k:"yol",t:"turler",ad:"Yollar nereden",o:[["altlik","OpenStreetMap"],["katman","Kendi katmanım"]]},{t:"not",ad:"Yollar internetten okunur, yol tarifi ziyaretçinin tarayıcısında hesaplanır. Sunucu gerekmez.",iste:a=>a.yol!=="katman"},{k:"yolKaynak",t:"kaynak",ad:"Yol katmanı (çizgi)",iste:a=>a.yol==="katman"},{k:"hizAlan",t:"yolAlan",ad:"Hız alanı (km/sa)",sayi:true,iste:a=>a.yol==="katman"&&a.yolKaynak},{k:"tekAlan",t:"yolAlan",ad:"Tek yön alanı",iste:a=>a.yol==="katman"&&a.yolKaynak},{k:"cezaAlan",t:"yolAlan",ad:"Zorluk çarpanı alanı",sayi:true,iste:a=>a.yol==="katman"&&a.yolKaynak},{t:"not",ad:"Zorluk çarpanı 1 olan yol normaldir. 3 yazan yol, üç kat uzunmuş gibi değerlendirilir.",iste:a=>a.yol==="katman"&&a.cezaAlan}]},
{t:"grup",ad:"Hedef seçme",ic:[{k:"adet",t:"sayi",ad:"Karşılaştırılan en yakın kayıt",min:1,max:15,v:5},{k:"sartAlan",t:"alan",ad:"Yalnızca şuna uyanlar",bos:"Şart yok"},{k:"sartOp",t:"sec",ad:"Koşul",o:["≥","≤",">","<","=","içerir"],iste:a=>a.sartAlan},{k:"sartDeger",t:"metin",ad:"Değer",iste:a=>a.sartAlan},{k:"tercihAlan",t:"alan",ad:"Tercih edilen özellik",sayi:true,bos:"Yalnızca yola bak"},{k:"tercihYon",t:"turler",ad:"Hangisi iyi",o:[["yuksek","Yüksek olan"],["dusuk","Düşük olan"]],iste:a=>a.tercihAlan},{k:"tercihAgirlik",t:"sayi",ad:"Tercihin etkisi (0-100)",min:0,max:100,v:50,iste:a=>a.tercihAlan}]},
{t:"grup",ad:"Kaçınılacaklar",ic:[{k:"kacin",t:"kacin",ad:"Yol türleri"},{k:"sor",t:"coklu",ad:"Ziyaretçi de değiştirebilsin",v:[],o:KACIN.map(x=>[x[0],x[1]])},{k:"engel",t:"engeller",ad:"Uzak durulacak alanlar"}]},
{t:"grup",ad:"Görünüş",ic:[{k:"baslik",t:"metin",ad:"Başlık",v:"Yol tarifi"},{k:"adGenel",t:"metin",ad:"Açıklama",bosluk:"En yakın yere git"},{k:"adimlar",t:"ac",ad:"Adım adım tarif",v:true},{k:"digerleri",t:"ac",ad:"Diğer yolları da çiz",v:true},{k:"takip",t:"ac",ad:"Beni takip et düğmesi",v:true},{k:"disari",t:"ac",ad:"Google Haritalar'da aç bağlantısı"},{k:"renk",t:"renk",ad:"Yol rengi"},{k:"uyari",t:"metin",ad:"Alttaki not",v:"Kapalı ya da hasarlı yollar bilinmez, yoldaki işaretlere uyun."}]}];
function puanlaCiz(el,w,ctx){
  const a=w.ayar,s=a.kaynak,D1=wd(ctx,w,{ag:{},sifir:ctx.rt.sifir}),ol=(a.olcut||[]).filter(o=>alanlar(s)[o.alan]),hr=()=>{const m=hedefHarita(ctx,a);return m&&ctx.rt.harita[m.id];};let im=null;const agr=o=>D1.ag[o.alan]??o.agirlik??50;
  const hes=()=>{const t=tabanKayit(ctx.app,s),en=ol.map(o=>{const v=t.map(r=>r[o.alan]).filter(Number.isFinite);return[v.reduce((x,y)=>Math.min(x,y),Infinity),v.reduce((x,y)=>Math.max(x,y),-Infinity)];}),W0=topla(ol.map(agr));return kayitW(ctx,w).map(r=>{let p=0,eks=false;ol.forEach((o,i)=>{const v=r[o.alan];if(!Number.isFinite(v)){eks=eks||agr(o)>0;return;}const q=(v-en[i][0])/(en[i][1]-en[i][0]||1);p+=agr(o)*(o.yon==="dusuk"?1-q:q);});return{r,p:W0?p/W0*100:0,eks};}).filter(x=>!x.eks).sort((x,y)=>y.p-x.p);};
  const suz=l=>{const e=ctx.rt.suz[w.id],y=a.suz&&l?new Set(l.map(x=>x.r.id)):null;if(!y){if(e){delete ctx.rt.suz[w.id];return true;}return false;}if(e?.s&&e.s.size===y.size&&[...y].every(i=>e.s.has(i)))return false;ctx.rt.suz[w.id]={src:kok1(s),kos:{},s:y,fn:r=>y.has(r.id)};return true;};
  const isaret=l=>hr()?.ciz("p"+w.id,a.isaretle===false?null:ozl(l.filter(x=>x.r.c).map((x,i)=>oz({type:"Point",coordinates:x.r.c},{i}))),[{type:"circle",paint:{"circle-color":"rgba(0,0,0,0)","circle-radius":["interpolate",["linear"],["get","i"],0,16,Math.max(1,(a.adet||10)-1),9],"circle-stroke-color":ctx.app.tema.ana,"circle-stroke-width":3}}]);
  const liste=l=>{const sc=ctx.rt.sec[kok1(s)]||[];return h("ol",{class:"pnl"},l.map(({r,p},i)=>h("li",{class:sc.includes(r.id)?"sec":""},h("button",{type:"button",onclick:()=>{sec(ctx,w,kok1(s),r.id);hr()?.git(s,[r.id]);}},h("i",{},i+1),h("span",{},h("b",{},r.ad),h("u",{},h("s",{style:{width:p+"%"}}))),h("strong",{},tr(p,0))))),!l.length&&h("p",{class:"yok"},"Bütün ölçütleri dolu kayıt yok"));};
  canli(el,()=>{
    if(!hazirMi(s))return yuksuz(el,"puanla",s);if(!ol.length)return el.replaceChildren(bosluk("puanla","Ölçüt eklenmedi"));if(D1.sifir!==ctx.rt.sifir){D1.sifir=ctx.rt.sifir;D1.ag={};im=null;}
    const l=hes().slice(0,a.adet||10);if(suz(l))setTimeout(()=>bildir(ctx));isaret(l);const y=JSON.stringify([l.map(x=>[x.r.id,Math.round(x.p)]),ctx.rt.sec[kok1(s)],D1.ag]);if(y===im&&el.firstChild)return;im=y;
    if(el.contains(document.activeElement)&&document.activeElement.type==="range")return el.querySelector(".pnl").replaceWith(liste(l));
    govde(el,wBas(a.baslik??"En uygun yerler",Object.keys(D1.ag).length>0&&h("button",{type:"button",class:"szg",onclick:()=>{D1.ag={};im=null;bildir(ctx);}},"Sıfırla")),a.ayarla!==false&&h("div",{class:"pna"},ol.map(o=>h("label",{},h("span",{},o.ad||alanAdi(ctx.app,s,o.alan),h("small",{},o.yon==="dusuk"?" az olan iyi":" çok olan iyi")),h("output",{},agr(o)),h("input",{type:"range",min:0,max:100,step:5,value:agr(o),oninput:e=>{D1.ag[o.alan]=+e.target.value;e.target.previousSibling.textContent=e.target.value;bildir(ctx);}})))),liste(l));
  });
  el._sil=()=>hr()?.ciz("p"+w.id,null);
}
const PUANLA_FORM=[T_KAYNAK,T_HEDEF,{k:"olcut",t:"olcutler",ad:"Ölçütler ve önemleri"},{k:"ayarla",t:"ac",ad:"Ziyaretçi önemleri değiştirebilsin",v:true},{k:"adet",t:"sayi",ad:"Gösterilen kayıt",min:1,max:100,v:10},{k:"isaretle",t:"ac",ad:"Haritada işaretle",v:true},{k:"suz",t:"ac",ad:"Diğer widget'larda yalnızca bunlar kalsın"},{k:"baslik",t:"metin",ad:"Başlık",v:"En uygun yerler"},{t:"not",ad:"Her ölçüt 0 ile 100 arasına çevrilir, önemine göre toplanır. Ölçütlerinden biri boş olan kayıt sıralanmaz."}];

const kapIci=["metin","gorsel","dugme","kart","slayt","gomme","ayrac","sayac","paylas","yazdir","katman","lejant","arama","suzgec","zaman","yerimi","koordinat","gosterge","grafik","tablo","liste","bilgi","yakinimda","rota","puanla","menu","ozel"];
const KAPBOY={ozel:200,grafik:300,tablo:300,liste:320,gorsel:200,slayt:200,gomme:240};
const DOGALBOY=["katman","lejant","suzgec","metin","bilgi","gosterge","kart","ayrac","sayac","paylas","yazdir","zaman","yerimi","koordinat","yakinimda","rota","puanla"];
function kapBolme(kut,x,ctx,adli){
  const o=x._o,b=o.h||KAPBOY[x.tur]||(x.tur==="arama"||x.tur==="dugme"?44:x.tur==="menu"?48:0),ic=h("div",{class:"cbi t-"+x.tur+(b?" sbb":" dgl"),style:b?{height:b+"px"}:null});
  kut.append(h("div",{class:"kpo"},adli&&h("h4",{class:"kpa"},x.ad),ic));W[x.tur].ciz(ic,x,ctx);return{ic,w:x};
}
function kapKur(el,pn){
  el._gorunur=()=>pn.some(p=>p.w.ayar.gorunur||(typeof p.ic._gorunur==="function"?p.ic._gorunur():p.ic._gorunur));
  el._guncel=()=>pn.forEach(p=>p.ic._guncel?.());el._sil=()=>{pn.forEach(p=>p.ic._sil?.());pn.length=0;};
}
const kapBos=(ad)=>h("div",{class:"kpb"},ikon("ekle",20),h("p",{},ad));
function yanpanelCiz(el,w,ctx){
  const a=w.ayar,rt=ctx.rt,l=cubukOge(w),pn=[],wk=el.closest(".wk"),sag=a.taraf==="sag",acikMi=()=>!ctx.canli||(rt.yan[w.id]??(ctx.ekran==="telefon"?!!a.telAcik:a.acik!==false));
  const govde1=h("div",{class:"ypi"}),kol=h("button",{type:"button",class:"ypk "+(sag?"sag":"sol"),onclick:()=>{rt.yan[w.id]=!acikMi();yer();}},ikon(sag?"sagok":"ok",16));
  el.append(h("div",{class:"ypg"},a.baslik&&h("header",{class:"ypb"},h("b",{},a.baslik)),govde1),a.kapanir!==false&&kol);
  l.forEach(x=>pn.push(kapBolme(govde1,x,ctx,a.adlar!==false&&!["metin","ayrac","dugme","gorsel","kart","menu","arama"].includes(x.tur))));if(!l.length)govde1.append(kapBos("Panele widget ekle"));
  const yer=()=>{
    const ac=acikMi(),kok=el.closest(".sahne");wk.classList.toggle("ykp",!ac);kol.setAttribute("aria-expanded",String(ac));kol.setAttribute("aria-label",w.ad+(ac?" kapat":" aç"));kol.title=ac?"Paneli kapat":"Paneli aç";kol.classList.toggle("ters",!ac);
    const r=wk._r;if(!r||a.genislet===false||!kok?._dug)return;
    for(const[id,e]of Object.entries(kok._dug)){const q=e._r;if(e===wk||!q||e.parentNode!==wk.parentNode||q.y>=r.y+r.h||q.y+q.h<=r.y)continue;
      const ara=sag?r.x-(q.x+q.w):q.x-(r.x+r.w);if(ara<-1||ara>32)continue;const s=e.style;
      if(e._sol==null)Object.assign(e,{_sol:s.left,_sag:s.right,_gen:s.width});
      if(ac){s.left=e._sol;s.right=e._sag;s.width=e._gen;delete e._sol;continue;}
      const f=r.w+ara;if(sag){if(e._sag)s.right=`calc(${e._sag} - ${f}px)`;if(e._gen)s.width=`calc(${e._gen} + ${f}px)`;if(e._sag&&e._gen)s.width=`calc(${e._gen} + ${f}px)`;}
      else{if(e._sol)s.left=`calc(${e._sol} - ${f}px)`;if(e._gen)s.width=`calc(${e._gen} + ${f}px)`;}}
  };
  kapKur(el,pn);el._yerles=()=>{for(const e of Object.values(el.closest(".sahne")?._dug||{}))delete e._sol;yer();};
}
function sekmeCiz(el,w,ctx){
  const a=w.ayar,rt=ctx.rt,l=cubukOge(w),pn=[],kok=h("div",{class:"skw y-"+(a.yer||"ust")}),bar=h("div",{class:"skb b-"+(a.bicim||"cizgi")+(a.esit?" esit":""),role:"tablist","aria-label":w.ad}),ic=h("div",{class:"ski",role:"tabpanel"});
  if(!l.length){el.append(kapBos("Sekme olarak widget ekle"));return;}
  const al=()=>{const s=ctx.canli?rt.sekme[w.id]:rt.duz?.acikPanel?.[w.id]?.[0];return l.find(x=>x._o.id===s)||l[0];},dg=l.map(x=>h("button",{type:"button",role:"tab",onclick:()=>{rt.sekme[w.id]=x._o.id;kur();},onkeydown:e=>{const i=l.indexOf(x)+(e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0);if(l[i]!==x&&l[i]){rt.sekme[w.id]=l[i]._o.id;kur();dg[i].focus();}}},(a.simgeli||x._o.ikon)&&ikon(x._o.ikon||x.tur,16),h("span",{},x.ad),x.tur==="suzgec"&&h("em",{class:"skf",hidden:true})));
  bar.append(...dg);kok.append(bar,ic);el.append(kok);let t=null;
  const kur=()=>{const x=al();dg.forEach((b,i)=>{b.setAttribute("aria-selected",String(l[i]===x));b.tabIndex=l[i]===x?0:-1;});pn.forEach(p=>p.ic._sil?.());pn.length=0;ic.replaceChildren();const c=h("div",{class:"cbi t-"+x.tur+(DOGALBOY.includes(x.tur)?" kay1":"")});ic.append(c);W[x.tur].ciz(c,x,ctx);pn.push({ic:c,w:x});};
  kapKur(el,pn);const sil=el._sil,gun=el._guncel;el._sil=()=>{clearInterval(t);sil();};const isaret=()=>l.forEach((x,i)=>{const e=dg[i].querySelector(".skf");if(e){const n=Object.keys(rt.suz[x.id]?.kos||{}).length;e.hidden=!n;e.textContent=n;}});el._guncel=()=>{gun?.();isaret();};kur();isaret();
  if(ctx.canli&&a.oto>0)t=setInterval(()=>{if(kok.matches(":hover,:focus-within")||document.hidden)return;rt.sekme[w.id]=l[(l.indexOf(al())+1)%l.length]._o.id;kur();},Math.max(2,a.oto)*1000);
}
function bolumCiz(el,w,ctx){
  const a=w.ayar,rt=ctx.rt,l=cubukOge(w),pn=[],kok=h("div",{class:"blmw"});el.append(kok);if(!l.length){kok.append(kapBos("Bölüm olarak widget ekle"));return kapKur(el,pn);}
  const ac=new Set(ctx.canli?rt.bolum[w.id]??=l.filter((x,i)=>x._o.acik||a.ilkAcik!==false&&i===0&&!l.some(y=>y._o.acik)).map(x=>x._o.id):rt.duz?.acikPanel?.[w.id]||[l[0]._o.id]),ds={};
  const kapa=id=>{const i=pn.findIndex(p=>p.w._o.id===id);if(i>=0){pn[i].ic._sil?.();pn.splice(i,1);}ds[id].d.querySelector(".kpo")?.remove();},ciz=()=>{for(const x of l){const id=x._o.id,s=ds[id],y=ac.has(id);s.b.setAttribute("aria-expanded",String(y));if(y&&!pn.some(p=>p.w._o.id===id))pn.push(kapBolme(s.d,x,ctx,false));if(!y)kapa(id);s.d.hidden=!y;}};
  for(const x of l){const id=x._o.id,d=h("div",{class:"blmi"}),b=h("button",{type:"button",class:"blmb",onclick:()=>{const y=ac.has(id);if(!y&&!a.coklu)ac.clear();y?ac.delete(id):ac.add(id);rt.bolum[w.id]=[...ac];ciz();}},x._o.ikon&&ikon(x._o.ikon,17),h("span",{},x.ad),ikon("asagi",16));ds[id]={b,d};kok.append(h("section",{class:"blm"},b,d));}
  kapKur(el,pn);ciz();
}
const T_OGE=ad=>({k:"ogeler",t:"ogeler",ad}),T_KHEDEF={...T_HEDEF,ad:"Yeni eklenenlerin bağlı haritası"};
const YANPANEL_FORM=[T_OGE("Paneldeki widget'lar"),{k:"taraf",t:"turler",ad:"Hangi kenarda",o:[["sol","Sol"],["sag","Sağ"]]},{k:"baslik",t:"metin",ad:"Panel başlığı",bosluk:"Başlıksız"},{k:"adlar",t:"ac",ad:"Widget adlarını yaz",v:true},
{t:"grup",ad:"Açılıp kapanma",acik:true,ic:[{k:"kapanir",t:"ac",ad:"Kapatma düğmesi olsun",v:true},{k:"acik",t:"ac",ad:"Açık başlasın",v:true,iste:a=>a.kapanir!==false},{k:"telAcik",t:"ac",ad:"Telefonda da açık başlasın",iste:a=>a.kapanir!==false},{k:"genislet",t:"ac",ad:"Kapanınca yanındaki öğe genişlesin",v:true,iste:a=>a.kapanir!==false}]},T_KHEDEF];
const SEKME_FORM=[T_OGE("Sekmeler"),{k:"bicim",t:"turler",ad:"Sekme görünüşü",o:[["cizgi","Alt çizgi"],["hap","Dolgulu"],["kutu","Kutu"]]},{k:"yer",t:"turler",ad:"Sekmelerin yeri",o:[["ust","Üstte"],["alt","Altta"],["yan","Solda"]]},{k:"simgeli",t:"ac",ad:"Simgeleri göster"},{k:"esit",t:"ac",ad:"Sekmeler eşit genişlikte olsun",iste:a=>a.yer!=="yan"},{k:"oto",t:"sayi",ad:"Kendiliğinden geçiş (saniye)",min:0,max:120,bosluk:"Kapalı"},T_KHEDEF];
const BOLUM_FORM=[T_OGE("Bölümler"),{k:"coklu",t:"ac",ad:"Aynı anda birden çok bölüm açılsın"},{k:"ilkAcik",t:"ac",ad:"İlk bölüm açık başlasın",v:true},T_KHEDEF];

const W={
harita:{ad:"Harita",grup:"Harita",boy:[640,420],ayar:{harita:null},form:HARITA_FORM,ciz:haritaCiz},
katman:{ad:"Katman listesi",grup:"Harita",boy:[270,220],ayar:{},form:KATMAN_FORM,ciz:katmanCiz},
lejant:{ad:"Lejant",grup:"Harita",boy:[220,200],ayar:{},form:LEJANT_FORM,ciz:lejantCiz},
arama:{ad:"Arama",grup:"Harita",boy:[300,44],ayar:{kaynak:null},form:ARAMA_FORM,ciz:aramaCiz},
suzgec:{ad:"Filtre",grup:"Veri",boy:[300,320],ayar:{kaynak:null,kosul:[],birles:"ve"},form:SUZGEC_FORM,ciz:suzgecCiz},
gosterge:{ad:"Gösterge",grup:"Veri",boy:[260,104],ayar:{kaynak:null,islem:"toplam"},form:GOSTERGE_FORM,ciz:gostergeCiz},
grafik:{ad:"Grafik",grup:"Veri",boy:[400,320],ayar:{kaynak:null,adet:10,cizim:"cubuk"},form:GRAFIK_FORM,ciz:grafikCiz},
tablo:{ad:"Tablo",grup:"Veri",boy:[560,280],ayar:{kaynak:null,alanlar:[],araclar:["ara","sutun","csv"]},form:TABLO_FORM,ciz:tabloCiz},
liste:{ad:"Liste",grup:"Veri",boy:[300,420],ayar:{kaynak:null,alt:null,sirala:"ad"},form:LISTE_FORM,ciz:listeCiz},
bilgi:{ad:"Öznitelik bilgisi",grup:"Veri",boy:[300,240],ayar:{kaynak:null,alanlar:[]},form:BILGI_FORM,ciz:bilgiCiz},
metin:{ad:"Metin",grup:"Sayfa",boy:[320,80],ayar:{metin:"Metin yaz",boyut:16,kaynak:null},form:METIN_FORM,ciz:metinCiz},
gorsel:{ad:"Görsel",grup:"Sayfa",boy:[320,220],ayar:{kaynak:null},form:GORSEL_FORM,ciz:gorselCiz},
dugme:{ad:"Düğme",grup:"Sayfa",boy:[160,40],ayar:{yazi:"Düğme",kaynak:null},form:DUGME_FORM,ciz:dugmeCiz},
menu:{ad:"Menü",grup:"Sayfa",boy:[640,48],ayar:{},form:MENU_FORM,ciz:menuCiz},
cubuk:{ad:"Widget çubuğu",grup:"Sayfa",boy:[52,152],ayar:{icerik:["katman","lejant","suzgec"]},form:CUBUK_FORM,ciz:cubukCiz},
ozel:{ad:"Kendi widget'ım",grup:"Kod",boy:[320,200],ayar:{kaynak:null},form:[],kod:src=>OZEL_SABLON.siralama[1](src),ciz:ozelCiz}
};
Object.assign(W,{
yanpanel:{ad:"Yan panel",grup:"Kap",boy:[320,560],ayar:{ogeler:[]},form:YANPANEL_FORM,ciz:yanpanelCiz,kap:kapIci},
sekme:{ad:"Sekmeler",grup:"Kap",boy:[420,360],ayar:{ogeler:[]},form:SEKME_FORM,ciz:sekmeCiz,kap:kapIci},
bolum:{ad:"Açılır bölümler",grup:"Kap",boy:[320,420],ayar:{ogeler:[]},form:BOLUM_FORM,ciz:bolumCiz,kap:kapIci},
gomme:{ad:"Web sayfası göm",grup:"Sayfa",boy:[480,300],ayar:{adres:""},form:GOMME_FORM,ciz:gommeCiz},
kart:{ad:"Bağlantı kartı",grup:"Sayfa",boy:[260,190],ayar:{baslik:"Başlık",metin:"Kısa açıklama",simge:"harita"},form:KART_FORM,ciz:kartCiz},
slayt:{ad:"Görsel slaytı",grup:"Sayfa",boy:[480,300],ayar:{resimler:[]},form:SLAYT_FORM,ciz:slaytCiz},
ayrac:{ad:"Ayraç çizgi",grup:"Sayfa",boy:[400,20],ayar:{},form:AYRAC_FORM,ciz:ayracCiz},
sayac:{ad:"Geri sayım",grup:"Sayfa",boy:[320,110],ayar:{},form:SAYAC_FORM,ciz:sayacCiz},
paylas:{ad:"Paylaş",grup:"Sayfa",boy:[200,48],ayar:{},form:PAYLAS_FORM,ciz:paylasCiz},
yazdir:{ad:"Harita çıktısı",grup:"Harita",boy:[320,48],ayar:{},form:YAZDIR_FORM,ciz:yazdirCiz},
zaman:{ad:"Zaman kaydırıcısı",grup:"Harita",boy:[420,104],ayar:{kaynak:null},form:ZAMAN_FORM,ciz:zamanCiz},
yerimi:{ad:"Yer imleri",grup:"Harita",boy:[260,220],ayar:{},form:YERIMI_FORM,ciz:yerimiCiz},
karsilastir:{ad:"Harita karşılaştırma",grup:"Harita",boy:[640,420],ayar:{},form:KARSILASTIR_FORM,ciz:karsilastirCiz},
koordinat:{ad:"Koordinat ve ölçek",grup:"Harita",boy:[330,36],ayar:{},form:KOORDINAT_FORM,ciz:koordinatCiz},
rota:{ad:"Yol tarifi",grup:"Analiz",boy:[320,460],ayar:{kaynak:null},form:ROTA_FORM,ciz:rotaCiz},
yakinimda:{ad:"Yakınımda ne var",grup:"Analiz",boy:[320,400],ayar:{kaynak:null},form:YAKINIMDA_FORM,ciz:yakinimdaCiz},
puanla:{ad:"En uygun yerler",grup:"Analiz",boy:[320,420],ayar:{kaynak:null},form:PUANLA_FORM,ciz:puanlaCiz}
});
W.cubuk.kap=CUBUKTA;
const YALIN=["metin","harita","gorsel","dugme","menu","ayrac"];
const uzerStil=(e,w)=>{const u=w.gor.uzer||{},S=e.style;for(const k of["yuksel","buyut","cizgi","parlak"])e.classList.toggle("u-"+k,u.efekt===k);for(const[k,v]of[["renk",u.renk],["zemin",u.zemin],["kenar",u.kenar]]){e.classList.toggle("u-"+k,!!v);v?S.setProperty("--u"+k,v):S.removeProperty("--u"+k);}e.classList.toggle("uz1",!!(u.efekt||u.renk||u.zemin||u.kenar));};
for(const k in W)W[k].tur=k;
const OZEL_SABLON={
siralama:["Sıralama",src=>({
  json:'{\n  "ad": "Sıralama",\n  "ayarlar": [\n    { "k": "alan", "t": "alan", "ad": "Sıralanacak alan" },\n    { "k": "adet", "t": "sayi", "ad": "Kayıt sayısı", "v": 5 },\n    { "k": "baslik", "t": "metin", "ad": "Başlık", "v": "Sıralama" }\n  ]\n}',
  html:'<h4 id="baslik"></h4>\n<ol id="liste"></ol>',
  css:'h4 { margin: 0 0 8px; }\nol { margin: 0; padding-left: 22px; }\nli { padding: 3px 0; cursor: pointer; }\nli:hover, li.sec { color: var(--ana); font-weight: 600; }',
  js:'const alan = geo.ayar.alan;\n\ngeo.veri((kayitlar, secili) => {\n  document.querySelector("#baslik").textContent = geo.ayar.baslik;\n  const liste = document.querySelector("#liste");\n  liste.replaceChildren(...kayitlar\n    .sort((a, b) => b[alan] - a[alan])\n    .slice(0, geo.ayar.adet)\n    .map(k => {\n      const satir = document.createElement("li");\n      satir.textContent = `${k.ad}: ${geo.sayi(k[alan])}`;\n      satir.className = secili.includes(k.id) ? "sec" : "";\n      satir.onclick = () => geo.sec(k.id);\n      return satir;\n    }));\n});'})],
kartlar:["Kart galerisi",src=>({
  json:JSON.stringify({ad:"Kart galerisi",ayarlar:[{k:"alan",t:"alan",ad:"Karttaki değer",v:ilkSayi(src)||"ad"},{k:"adet",t:"sayi",ad:"Kart sayısı",v:6},{k:"renk",t:"renk",ad:"Seçili kart rengi",v:""}]},null,2),
  html:'<div id="kartlar"></div>',
  css:'#kartlar { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 8px; }\nbutton { font: inherit; color: inherit; text-align: left; background: none; border: 1px solid var(--cizgi); border-radius: 8px; padding: 10px 12px; cursor: pointer; }\nbutton.sec { border-color: var(--secili, var(--ana)); box-shadow: 0 0 0 1px var(--secili, var(--ana)); }\nb { display: block; font-size: 18px; }',
  js:'if (geo.ayar.renk) document.documentElement.style.setProperty("--secili", geo.ayar.renk);\n\ngeo.veri((kayitlar, secili) => {\n  document.querySelector("#kartlar").replaceChildren(...kayitlar.slice(0, geo.ayar.adet).map(k => {\n    const d = document.createElement("button");\n    const deger = document.createElement("b");\n    deger.textContent = typeof k[geo.ayar.alan] === "number" ? geo.sayi(k[geo.ayar.alan]) : k[geo.ayar.alan];\n    d.append(k.ad, deger);\n    d.className = secili.includes(k.id) ? "sec" : "";\n    d.onclick = () => { geo.sec(k.id); geo.yakinla(k.id); };\n    return d;\n  }));\n});'})],
ozet:["Seçim özeti",src=>({
  json:JSON.stringify({ad:"Seçim özeti",ayarlar:[{k:"alan",t:"alan",ad:"Toplanacak alan",v:ilkSayi(src)||"ad"}]},null,2),
  html:'<p id="yazi"></p>\n<button id="yakin">Seçilenlere yakınlaş</button>',
  css:'p { margin: 0 0 10px; font-size: 16px; }\nbutton { font: inherit; font-weight: 600; color: var(--ana); background: none; border: 1px solid var(--ana); border-radius: 8px; padding: 7px 14px; cursor: pointer; }',
  js:'const alan = geo.alanlar.find(a => a.k === geo.ayar.alan);\nlet secilenler = [];\n\ngeo.veri((kayitlar, secili) => {\n  secilenler = secili;\n  const l = secili.length ? kayitlar.filter(k => secili.includes(k.id)) : kayitlar;\n  const t = l.reduce((a, k) => a + (Number(k[alan.k]) || 0), 0);\n  document.querySelector("#yazi").textContent = `${secili.length ? "Seçilen" : "Toplam"} ${l.length} kayıt, ${alan.ad}: ${geo.sayi(t)}`;\n  document.querySelector("#yakin").hidden = !secili.length;\n});\n\ndocument.querySelector("#yakin").onclick = () => geo.yakinla(secilenler);'})],
bos:["Boş",()=>({json:'{\n  "ad": "Widget",\n  "ayarlar": []\n}',html:"<p>Merhaba</p>",css:"p { margin: 0; }",js:""})]
};
const KOD_ORNEK={
grafik:w=>({json:JSON.stringify({ad:"Grafik",ayarlar:[{k:"baslik",t:"metin",ad:"Başlık",v:w.ayar.baslik||alanlar(w.ayar.kaynak)[w.ayar.alan]?.ad||"Grafik"},{k:"alan",t:"alan",ad:"Değer",v:w.ayar.alan||"ad"},{k:"adet",t:"sayi",ad:"Çubuk sayısı",v:w.ayar.adet||10}]},null,2),html:'<h4 id="baslik"></h4>\n<div id="grafik"></div>',css:".satir { display: grid; grid-template-columns: 100px 1fr auto; gap: 10px; align-items: center; padding: 4px 0; cursor: pointer; }\n.cubuk { height: 14px; background: var(--ana); border-radius: 0 4px 4px 0; }\n.sec { font-weight: 700; }\nh4 { margin: 0 0 8px; }",js:'geo.veri((kayitlar, secili) => {\n  const alan = geo.ayar.alan;\n  const l = kayitlar.filter(k => typeof k[alan] === "number").sort((a, b) => b[alan] - a[alan]).slice(0, geo.ayar.adet);\n  const enb = Math.max(...l.map(k => Math.abs(k[alan])), 1);\n  document.querySelector("#baslik").textContent = geo.ayar.baslik;\n  document.querySelector("#grafik").replaceChildren(...l.map(k => {\n    const satir = document.createElement("div");\n    satir.className = secili.includes(k.id) ? "satir sec" : "satir";\n    const ad = document.createElement("span"), cubuk = document.createElement("div"), deger = document.createElement("span");\n    ad.textContent = k.ad;\n    cubuk.className = "cubuk";\n    cubuk.style.width = Math.abs(k[alan]) / enb * 100 + "%";\n    deger.textContent = geo.sayi(k[alan]);\n    satir.append(ad, cubuk, deger);\n    satir.onclick = () => geo.sec(k.id);\n    return satir;\n  }));\n});'}),
tablo:w=>({json:'{\n  "ad": "Tablo",\n  "ayarlar": []\n}',html:'<table>\n  <thead><tr id="baslik"></tr></thead>\n  <tbody id="govde"></tbody>\n</table>',css:"body { margin: 0; }\ntable { border-collapse: collapse; width: 100%; font-size: 13px; }\nth, td { text-align: left; padding: 8px 12px; border-bottom: 1px solid var(--cizgi); }\nth { position: sticky; top: 0; background: var(--yuzey); }\ntr.sec { font-weight: 700; color: var(--ana); }",js:`const alanlar = ${JSON.stringify(w.ayar.alanlar?.length?w.ayar.alanlar:["ad"])};\nconst hucre = (tur, yazi) => {\n  const e = document.createElement(tur);\n  e.textContent = typeof yazi === "number" ? geo.sayi(yazi) : yazi ?? "";\n  return e;\n};\n\ndocument.querySelector("#baslik").append(...alanlar.map(a => hucre("th", geo.alanlar.find(x => x.k === a)?.ad || a)));\n\ngeo.veri((kayitlar, secili) => {\n  document.querySelector("#govde").replaceChildren(...kayitlar.map(k => {\n    const satir = document.createElement("tr");\n    satir.className = secili.includes(k.id) ? "sec" : "";\n    satir.append(...alanlar.map(a => hucre("td", k[a])));\n    satir.onclick = () => geo.sec(k.id);\n    return satir;\n  }));\n});`}),
bilgi:w=>({json:'{\n  "ad": "Öznitelik bilgisi",\n  "ayarlar": []\n}',html:'<h4 id="ad"></h4>\n<dl id="liste"></dl>',css:"h4 { margin: 0 0 8px; }\ndl { display: grid; grid-template-columns: auto 1fr; gap: 6px 16px; margin: 0; }\ndd { margin: 0; text-align: right; font-weight: 600; }",js:`const alanlar = ${JSON.stringify(w.ayar.alanlar||[])};\n\ngeo.veri((kayitlar, secili) => {\n  const k = kayitlar.find(k => k.id === secili[0]);\n  document.querySelector("#ad").textContent = k ? k.ad : "Bir kayıt seç";\n  document.querySelector("#liste").replaceChildren(...(k ? alanlar : []).flatMap(a => {\n    const dt = document.createElement("dt"), dd = document.createElement("dd");\n    dt.textContent = geo.alanlar.find(x => x.k === a)?.ad || a;\n    dd.textContent = typeof k[a] === "number" ? geo.sayi(k[a]) : k[a] ?? "yok";\n    return [dt, dd];\n  }));\n});`}),
suzgec:w=>{const al=w.ayar.kosul?.[0]?.alan||"ad",s=tip(w.ayar.kaynak,al)==="sayi",json=JSON.stringify({ad:"Filtre",ayarlar:[{k:"baslik",t:"metin",ad:"Başlık",v:w.ayar.etiket||w.ayar.kosul?.[0]?.baslik||alanlar(w.ayar.kaynak)[al]?.ad||al}]},null,2);return s?{json,html:'<h4 id="baslik"></h4>\n<label>En az <input id="enaz" type="number"></label>\n<label>En çok <input id="encok" type="number"></label>\n<button id="temizle">Temizle</button>',css:"h4 { margin: 0 0 10px; }\nlabel { display: block; margin-bottom: 8px; }\ninput { width: 100%; font: inherit; padding: 7px 9px; border: 1px solid var(--cizgi); border-radius: 8px; }\nbutton { font: inherit; color: var(--ana); background: none; border: 0; padding: 4px 0; cursor: pointer; }",js:`const alan = ${JSON.stringify(al)};\nconst enaz = document.querySelector("#enaz");\nconst encok = document.querySelector("#encok");\ndocument.querySelector("#baslik").textContent = geo.ayar.baslik;\n\nfunction uygula() {\n  geo.suz({ [alan]: {\n    enk: enaz.value === "" ? null : Number(enaz.value),\n    enb: encok.value === "" ? null : Number(encok.value)\n  } });\n}\n\nenaz.oninput = uygula;\nencok.oninput = uygula;\ndocument.querySelector("#temizle").onclick = () => {\n  enaz.value = encok.value = "";\n  geo.suz(null);\n};\n\ngeo.veri(kayitlar => {\n  const d = kayitlar.map(k => k[alan]).filter(x => typeof x === "number");\n  if (!d.length) return;\n  enaz.placeholder = geo.sayi(Math.min(...d));\n  encok.placeholder = geo.sayi(Math.max(...d));\n});`}:{json,html:'<h4 id="baslik"></h4>\n<div id="secenek"></div>',css:"h4 { margin: 0 0 10px; }\n#secenek { display: flex; flex-wrap: wrap; gap: 6px; }\nbutton { font: inherit; color: inherit; background: none; border: 1px solid var(--cizgi); border-radius: 99px; padding: 5px 12px; cursor: pointer; }\nbutton.sec { color: var(--ana); border-color: var(--ana); font-weight: 600; }",js:`const alan = ${JSON.stringify(al)};\nlet secilen = [];\ndocument.querySelector("#baslik").textContent = geo.ayar.baslik;\n\ngeo.veri(function ciz(kayitlar) {\n  const degerler = [...new Set(kayitlar.map(k => k[alan]))].sort();\n  document.querySelector("#secenek").replaceChildren(...degerler.map(d => {\n    const b = document.createElement("button");\n    b.textContent = d ?? "Boş";\n    b.className = secilen.includes(d) ? "sec" : "";\n    b.onclick = () => {\n      secilen = secilen.includes(d) ? secilen.filter(x => x !== d) : [...secilen, d];\n      geo.suz(secilen.length ? { [alan]: { sec: secilen } } : null);\n      ciz(kayitlar);\n    };\n    return b;\n  }));\n});`};},
gosterge:w=>({json:JSON.stringify({ad:"Gösterge",ayarlar:[{k:"etiket",t:"metin",ad:"Başlık",v:w.ayar.etiket||"Toplam"},{k:"birim",t:"metin",ad:"Birim",v:w.ayar.birim||""}]},null,2),html:'<span id="etiket"></span>\n<strong><b id="deger"></b> <em id="birim"></em></strong>',css:"span { display: block; opacity: .72; font-size: 13px; }\nstrong { font-size: 26px; }\nem { font-size: 13px; font-style: normal; font-weight: 400; opacity: .72; }",js:`geo.veri(kayitlar => {\n  const degerler = kayitlar.map(k => k.${w.ayar.alan||"id"}).filter(d => typeof d === "number");\n  const sonuc = ${{toplam:"degerler.reduce((a, b) => a + b, 0)",ortalama:"degerler.reduce((a, b) => a + b, 0) / degerler.length",farkli:`new Set(kayitlar.map(k => k.${w.ayar.alan||"id"})).size`,sapma:"Math.sqrt(degerler.reduce((t, d) => t + (d - degerler.reduce((a, b) => a + b, 0) / degerler.length) ** 2, 0) / (degerler.length - 1))",enb:"Math.max(...degerler)",enk:"Math.min(...degerler)",adet:"kayitlar.length",ortanca:"(degerler.sort((a, b) => a - b)[Math.floor((degerler.length - 1) / 2)] + degerler[Math.floor(degerler.length / 2)]) / 2"}[w.ayar.islem||"toplam"]};\n  document.querySelector("#etiket").textContent = geo.ayar.etiket;\n  document.querySelector("#deger").textContent = Number.isFinite(sonuc) ? geo.sayi(sonuc) : "yok";\n  document.querySelector("#birim").textContent = geo.ayar.birim;\n});`}),
metin:w=>({json:'{\n  "ad": "Metin",\n  "ayarlar": []\n}',html:zenginYazi(w.ayar.metin||""),css:`p { margin: 0; font-size: ${w.ayar.boyut||16}px; font-weight: ${w.ayar.kalin?700:400}; }`,js:""}),
liste:w=>({json:'{\n  "ad": "Liste",\n  "ayarlar": []\n}',html:'<div id="liste"></div>',css:"button { display: block; width: 100%; text-align: left; font: inherit; color: inherit; background: none; border: 0; border-bottom: 1px solid var(--cizgi); padding: 9px 4px; cursor: pointer; }\nbutton.sec { color: var(--ana); font-weight: 700; }",js:`const alan = ${JSON.stringify(ilkSayi(w.ayar.kaynak)||"ad")};\n`+'geo.veri((kayitlar, secili) => {\n  document.querySelector("#liste").replaceChildren(...kayitlar\n    .sort((a, b) => a.ad.localeCompare(b.ad, "tr"))\n    .map(k => {\n      const d = document.createElement("button");\n      d.textContent = `${k.ad} (${geo.sayi(k[alan])})`;\n      d.className = secili.includes(k.id) ? "sec" : "";\n      d.onclick = () => geo.sec(k.id);\n      return d;\n    }));\n});'})
};
const CERCEVE=`const js=document.currentScript.dataset.js,bas=JSON.parse(document.currentScript.dataset.ayar);
let f=null,son=null,hata=false;const yolla=m=>parent.postMessage({geo:1,...m},"*");
const de=(m,s)=>{hata=true;yolla({t:"hata",m:String(m).replace(/^Uncaught /,"").replace(/Failed to execute 'append' on '\\w+': /,""),s});};
addEventListener("error",e=>de(e.message,e.lineno));addEventListener("unhandledrejection",e=>de(e.reason));
window.geo={ayar:bas.ayar,alanlar:bas.alanlar,tema:bas.tema,sayfalar:bas.sayfalar,veri(g){f=g;if(son)f(kop(son.k),son.s);},sec(id,ekle){yolla({t:"sec",id,ekle:!!ekle});},yakinla(id){yolla({t:"yakin",id});},sayfa(ad){yolla({t:"sayfa",ad});},suz(kos){yolla({t:"suz",kos});},filtre(kos){yolla({t:"suz",kos});},sayi:(n,o)=>Number(n).toLocaleString("tr-TR",{maximumFractionDigits:o??2})};
const kop=k=>k.map(r=>({...r}));
addEventListener("message",e=>{if(e.source!==parent||e.data?.t!=="veri")return;son=e.data;if(f)f(kop(son.k),son.s);if(!hata)yolla({t:"hazir"});});
const s=document.createElement("script");s.textContent=js+"\\n//# sourceURL=widget.js";document.body.append(s);yolla({t:"basla"});`;
function ozelAyar(w){try{const j=JSON.parse(w.kod.json||"{}");return Object.fromEntries((Array.isArray(j.ayarlar)?j.ayarlar:[]).map(a=>[a.k,w.ayar[a.k]??a.v??(a.t==="alan"?ilkSayi(w.ayar.kaynak)||"ad":a.t==="sec"?[].concat(a.o?.[0]??"")[0]:a.v)]));}catch{return{};}}
const ozelForm=w=>{try{const j=JSON.parse(w.kod.json||"{}");return(Array.isArray(j.ayarlar)?j.ayarlar:[]).filter(a=>a&&a.k&&a.ad&&["metin","uzun","sayi","ac","sec","renk","alan","alanlar"].includes(a.t)&&(a.t!=="sec"||Array.isArray(a.o)));}catch{return[];}};
const KAPALIAG=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; media-src data: blob:; form-action 'none'">`;
function ozelCiz(el,w,ctx){
  const t=ctx.app.tema,src=kok1(w.ayar.kaynak),at=n=>{if(n){n.f.remove();removeEventListener("message",n.al);}};
  at(el._yeni);el._yeni=null;
  const css=`:root{--ana:${t.ana};--metin:${t.metin};--cizgi:${t.cizgi};--yuzey:${t.yuzey}}html{color:var(--metin);font:14px/1.45 "${t.yazi}",sans-serif}body{margin:12px;overflow:auto}*{box-sizing:border-box}`;
  const f=h("iframe",{sandbox:"allow-scripts",title:w.ad,class:el._on?"yeni":""}),n={f};
  f.srcdoc=`<!doctype html><meta charset="utf-8">${w.ag===false?KAPALIAG:""}<style>${css}</style><style>${(w.kod.css||"").replace(/<\/style/gi,"<\\/style")}</style><body>${w.kod.html||""}<script data-js="${esc(w.kod.js||"")}" data-ayar="${esc(JSON.stringify({ayar:ozelAyar(w),tema:{ana:t.ana,zemin:t.zemin,yuzey:t.yuzey,metin:t.metin,cizgi:t.cizgi},alanlar:Object.entries(alanlar(src)).filter(([k])=>!veriAl(ctx.app,src).gizli.includes(k)).map(([k,x])=>({k,ad:alanAdi(ctx.app,src,k),tip:x.tip})),sayfalar:ctx.app.sayfalar.filter(s=>!s.gizli).map(s=>s.ad)}))}">${CERCEVE}<\/script>`;
  n.gonder=()=>f.contentWindow?.postMessage({t:"veri",k:kayitW(ctx,w).map(({b,c,...r})=>r),s:ctx.rt.sec[src]||[]},"*");
  n.al=e=>{
    if(!f.contentWindow||e.source!==f.contentWindow||!e.data?.geo)return;const m=e.data;
    if(m.t==="basla"){if(ctx.rt.suz[w.id]){delete ctx.rt.suz[w.id];bildir(ctx);}n.gonder();}
    if(m.t==="suz"&&KATMAN[src]){
      const kos={};for(const[x,q]of Object.entries(m.kos&&typeof m.kos==="object"?m.kos:{})){if(!alanlar(src)[x]||!q)continue;if(Array.isArray(q.sec)){if(q.sec.length)kos[x]={sec:q.sec.map(y=>bosMu(y)?null:y)};}else if(q.enk!=null||q.enb!=null)kos[x]={enk:q.enk??null,enb:q.enb??null,tarih:tip(src,x)==="tarih"};}
      if(JSON.stringify(kos)!==JSON.stringify(ctx.rt.suz[w.id]?.kos||{})){suzKoy(ctx,w.id,src,kos);bildir(ctx);}
    }
    if(m.t==="hazir"){if(el._yeni===n){at(el._on);el._on=n;el._yeni=null;f.className="";}ctx.kodHata?.(w.id,null);}
    if(m.t==="hata"){ctx.kodHata?.(w.id,{m:String(m.m).slice(0,300),s:Number(m.s)||null});if(el._yeni===n){at(n);el._yeni=null;}}
    const idl=()=>{const l=new Set([].concat(m.id??[]));return(KATMAN[src]?.kayit||[]).filter(r=>l.has(r.id)).map(r=>r.id);};
    if(m.t==="sec"&&KATMAN[src]){const l=idl();if(l.length||m.id==null||Array.isArray(m.id))sec(ctx,w,src,l.length?l:null,m.ekle);}
    if(m.t==="yakin"){const l=idl(),hr=hedefHarita(ctx,w.ayar);if(l.length&&hr)ctx.rt.harita[hr.id]?.git(src,l);}
    if(m.t==="sayfa"){const s=ctx.app.sayfalar.find(x=>x.ad===m.ad||x.id===m.ad);if(s)ctx.sayfaAc?.(s.id);}
  };
  if(el._on)el._yeni=n;else el._on=n;
  addEventListener("message",n.al);el._guncel=()=>el._on?.gonder();el._sil=()=>{at(el._yeni);at(el._on);el._yeni=el._on=null;};el.append(f);
}
const karis=(a,b,o)=>"#"+[16,8,0].map(k=>Math.round((parseInt(a.slice(1),16)>>k&255)*(1-o)+(parseInt(b.slice(1),16)>>k&255)*o).toString(16).padStart(2,"0")).join("");
const yaziRengi=c=>acikmi(c)?"#10151d":"#ffffff";
const doluPalet=t=>{const m=yaziRengi(t.ana);return{ana:karis(t.ana,m,.78),yuzey:t.ana,metin:m,cizgi:karis(t.ana,m,.26)};};
const DESEN={
kart:{ad:"Yumuşak kart",gor:{zemin:"yuzey",kenar:false,golge:"orta",kose:18}},
ust:{ad:"Üst çizgili",gor:{zemin:"yuzey",kenar:false,golge:"az",kose:4,ustcizgi:true}},
ton:{ad:"Açık ton",gor:{zemin:"yuzey",kenar:false,golge:"",kose:16},palet:t=>({ana:t.ana,yuzey:karis(t.yuzey,t.ana,.1),metin:t.metin,cizgi:karis(t.yuzey,t.ana,.26)})},
dolu:{ad:"Dolu renk",gor:{zemin:"yuzey",kenar:false,golge:"",kose:16},palet:doluPalet},
gecis:{ad:"Geçişli",gor:{zemin:"yuzey",kenar:false,golge:"orta",kose:18,gecis:true},palet:doluPalet},
kontur:{ad:"Eş yükselti",gor:{zemin:"yuzey",kenar:false,golge:"orta",kose:18,gecis:true,kontur:true},palet:doluPalet},
gece:{ad:"Gece",gor:{zemin:"yuzey",kenar:false,golge:"orta",kose:16},palet:()=>({ana:"#6fd3c4",yuzey:"#0e1624",metin:"#edf3fb",cizgi:"#2a384c"})},
cam:{ad:"Buzlu cam",gor:{zemin:"yuzey",kenar:true,golge:"orta",kose:20,cam:true}},
cerceve:{ad:"Kalın çerçeve",gor:{zemin:"yuzey",kenar:true,kenarKal:2,kenarRenk:"var(--ana)",golge:"",kose:12}},
defter:{ad:"Defter",gor:{zemin:"yuzey",kenar:true,kenarKal:4,kenarStil:"double",kenarRenk:"#c9a27a",golge:"",kose:2,yazi:"Georgia"},palet:()=>({ana:"#8f3324",yuzey:"#fbf4e4",metin:"#2b241d",cizgi:"#e0d0b2"})},
bos:{ad:"Zeminsiz",gor:{zemin:"yok",kenar:false,golge:""}}
};
function gorAl(g,t){const d=DESEN[g.desen],p=d?.palet||g.palet?{...d?.palet?.(t),...g.palet}:null;if(p&&g.palet?.yuzey&&!g.palet.cizgi)p.cizgi=karis(p.yuzey,p.metin||t.metin,.17);return{...d?.gor,...g,palet:p};}
function kutuStil(e,w,r,boy,app){
  const d={left:"",right:"",top:"",bottom:"",width:"",height:""},px=n=>n+"px";
  const yz=(n,t)=>+(n/t*100).toFixed(4)+"%";
  if(r.ax==="oran"){d.left=yz(r.x,boy.dw);d.width=yz(r.w,boy.dw);}else if(r.ax==="doldur"){d.left=px(r.x);d.right=px(boy.dw-r.x-r.w);}else if(r.ax==="sag"){d.right=px(boy.dw-r.x-r.w);d.width=px(r.w);}else if(r.ax==="orta"){d.left=`calc(50% + ${r.x+r.w/2-boy.dw/2}px - ${r.w/2}px)`;d.width=px(r.w);}else{d.left=px(r.x);d.width=px(r.w);}
  if(r.ay==="oran"){d.top=yz(r.y,boy.dh);d.height=yz(r.h,boy.dh);}else if(r.ay==="doldur"){d.top=px(r.y);d.bottom=px(boy.dh-r.y-r.h);}else if(r.ay==="alt"){d.bottom=px(boy.dh-r.y-r.h);d.height=px(r.h);}else{d.top=px(r.y);d.height=px(r.h);}
  Object.assign(e.style,d);uzerStil(e,w);
  const g=gorAl(w.gor,app.tema),P=g.palet,yalin=YALIN.includes(w.tur),z=g.zemin??(yalin||app._blg?"yok":"yuzey"),dolu=w.tur==="harita"&&r.ax==="doldur"&&r.x===0,kn=g.kenar??(z==="yuzey"||w.tur==="harita"&&!dolu),kl=kn?g.kenarKal??1:0,ks=g.kose??(w.tur==="menu"&&!kn||dolu?0:app.tema.kose),gl=g.golge===true?"orta":g.golge===false?"":g.golge??(z==="yuzey"?"az":"");
  e.style.background=z==="yok"?"transparent":z==="yuzey"?"var(--yuzey)":z==="ana"?"var(--ana)":z;
  for(const k of["ana","yuzey","metin","cizgi"])if(P?.[k])e.style.setProperty("--"+k,P[k]);else e.style.removeProperty("--"+k);
  if(P?.ana)e.style.setProperty("--ustana",yaziRengi(P.ana));else e.style.removeProperty("--ustana");
  e.classList.toggle("plt",!!P);e.style.colorScheme=P?.yuzey?acikmi(P.yuzey)?"light":"dark":"";e.style.fontFamily=g.yazi?`"${g.yazi}",system-ui,sans-serif`:"";
  const cam=g.cam&&z==="yuzey";if(cam)e.style.background="color-mix(in srgb,var(--yuzey) 70%,transparent)";e.style.backdropFilter=cam?"blur(16px) saturate(1.5)":"";
  if(g.gecis&&z==="yuzey"){const y=P?.yuzey||app.tema.yuzey;e.style.background=`${g.kontur?DAG+" center/cover,":""}linear-gradient(135deg,${karis(y,"#ffffff",.1)},${y} 45%,${karis(y,"#000000",.28)})`;}
  e.style.color=g.renk||(z==="ana"?"var(--ustana)":P?"var(--metin)":"");
  e.style.borderRadius=px(ks);e.style.setProperty("--ick",px(Math.max(0,ks-kl)));
  e.style.boxShadow=gl==="az"?"var(--g1)":gl==="orta"?"var(--g2)":gl==="cok"?"var(--g3)":"";
  e.style.border=kl?`${kl}px ${g.kenarStil||"solid"} ${g.kenarRenk||"var(--cizgi)"}`:"0";if(g.vurgu)e.style.borderLeft=`4px solid ${g.vurguRenk||"var(--ana)"}`;if(g.ustcizgi)e.style.borderTop="4px solid var(--ana)";
  e.style.padding=px(g.bosluk??0);e.style.opacity=g.opak!=null&&g.opak<100?g.opak/100:"";
}
const acikmi=c=>{const n=parseInt(c.slice(1),16),f=x=>{x/=255;return x<=.03928?x/12.92:((x+.055)/1.055)**2.4;};return .2126*f(n>>16)+.7152*f(n>>8&255)+.0722*f(n&255)>.32;};
function temaStil(e,t){for(const k of["ana","zemin","yuzey","metin","cizgi","su"])e.style.setProperty("--"+k,t[k]);e.style.colorScheme=acikmi(t.zemin)?"light":"dark";e.style.setProperty("--ustana",acikmi(t.ana)?"#10151d":"#fff");e.style.setProperty("--yazi",`"${t.yazi}",system-ui,sans-serif`);}
function sayfaCiz(kok,ctx){
  const s=ctx.sayfa,app1=ctx.app,ek=ctx.ekran,E=EKRAN[ek],W1=ctx.boy[0],ub=bolgeAl(app1,"ust",s),ab=bolgeAl(app1,"alt",s),uh=ub?duzen(ub,ek,app1).h:0,ah=ab?duzen(ab,ek,app1).h:0,d=duzen(s,ek,app1),Eb=E.h-uh-ah,kay=d.h>Eb+1,Hb=kay?Math.max(d.h,ctx.boy[1]-uh-ah):ctx.boy[1]-uh-ah,H1=uh+Hb+ah,boy={dw:E.w,dh:kay?d.h:Eb};
  kok.classList.add("sahne");temaStil(kok,app1.tema);kok.style.width=W1+"px";kok.style.height=(ctx.canli?ctx.boy[1]:H1)+"px";kok._uh=uh;kok._ah=ah;
  let k=kok._k,u,ic,ue,ae;
  if(!k){ic=h("div",{class:"ici"});k=h("div",{class:"kay"},ic);u=h("div",{class:"ustk"});ue=h("header",{class:"blg ust"});ae=h("footer",{class:"blg alt"});kok.append(k,u);Object.assign(kok,{_k:k,_u:u,_ic:ic,_ue:ue,_ae:ae});}
  ({_u:u,_ic:ic,_ue:ue,_ae:ae}=kok);
  const us=ub&&ub.sabit!==false,as=ab&&ab.sabit!==false,yerles=(e,b,sb,once,y)=>{if(!b){e.remove();return;}const p=sb?kok:k;if(e.parentNode!==p)once&&!sb?p.prepend(e):p.append(e);e.classList.toggle("sbt",sb);e.style.height=y+"px";const g=b.gor||{},z=g.zemin||"yuzey";e.style.background=z==="yok"?"transparent":z==="yuzey"?"var(--yuzey)":z==="ana"?"var(--ana)":z;e.style.color=g.renk||(z==="ana"?"var(--ustana)":"");e.classList.toggle("czg",g.cizgi!==false);e.classList.toggle("glg",!!g.golge);};
  yerles(ue,ub,us,true,uh);yerles(ae,ab,as,false,ah);
  k.style.top=us?uh+"px":"0";k.style.bottom=as?ah+"px":"0";u.style.top=uh+"px";u.style.bottom=ah+"px";
  k.style.overflowY=ctx.canli&&kay?"auto":"hidden";ic.style.height=Hb+"px";
  const dug=kok._dug??={},v=new Set(),atik=suzTemizle(ctx),hr=Object.values(s.oge).filter(o=>o.tur==="harita").map(o=>o.id+o.ayar.harita);
  const ds=JSON.stringify([app1.tema,app1.veri,app1.popup,app1.popstil,app1.ad,app1.sayfalar.map(x=>[x.id,x.ad,x.gizli]),ek,ctx.canli,s.id,VS]);
  const bas=(b,yer,by,kap)=>Object.entries(yer).forEach(([id,r],i)=>{
    const w=b.oge[id];if(!w)return;v.add(id);
    const mp=["metin","gorsel","menu","gomme","kart","slayt","ayrac","sayac"].includes(w.tur)?0:hr,an=w.tur==="harita"?haritaImza(w,ctx):JSON.stringify([w.tur,w.ayar,w.eylem,w.kod,w.ag,mp,r.yazi,W[w.tur].kap?[r.w,r.h]:0,w.gor.desen,w.gor.palet?.yuzey])+ds,ana=!b.bolge&&r.sabit&&ctx.canli?u:kap;let e=dug[id];
    if(!e||e._tur!==w.tur){if(e){sokul(e);e.remove();delete ctx.rt.suz[id];}e=dug[id]=h("section",{class:"wk t-"+w.tur,"data-w":id},h("div",{class:"wi"}));e._tur=w.tur;}
    if(e.parentNode!==ana)ana.append(e);e._r=r;
    e.style.zIndex=w.tur==="harita"&&r.w>E.w*.65?0:i+1;kutuStil(e,w,r,by,b.bolge?{tema:app1.tema,_blg:true}:app1);e.setAttribute("aria-label",w.ad);const c=e.firstChild;
    if(e._an!==an){e._an=an;if(w.tur!=="ozel"){c._sil?.();c._sil=null;c.replaceChildren();c._guncel=null;c._n=0;c._im=null;c._gorunur=null;c._yerles=null;}c._w=w;try{W[w.tur].ciz(c,w,ctx);if(w.tur==="harita")c._guncel?.();}catch(q){console.error(q);c._guncel=null;c.replaceChildren(bosluk("uyari","Bu widget çizilemedi: "+q.message));}}else if(w.tur==="harita")c._guncel?.();
  });
  bas(s,d.yer,boy,ic);if(ub)bas(ub,duzen(ub,ek,app1).yer,{dw:E.w,dh:uh},ue);if(ab)bas(ab,duzen(ab,ek,app1).yer,{dw:E.w,dh:ah},ae);
  for(const e of Object.values(dug))e.firstChild._yerles?.();
  for(const id in dug)if(!v.has(id)){sokul(dug[id]);dug[id].remove();delete dug[id];}
  ctx.rt.dinle.delete(kok._f);kok._f=()=>Object.values(dug).forEach(e=>e.firstChild._guncel?.());ctx.rt.dinle.add(kok._f);
  ctx.rt.oynat.delete(kok._o);kok._o=()=>Object.values(dug).forEach(e=>{const c=e.firstChild,g=c._gorunur;if(c._w?.ayar.gorunur||(typeof g==="function"?g():g))c._guncel?.();});ctx.rt.oynat.add(kok._o);if(atik)kok._f();
  return{kay,H1,uh,ah,Hb,sabit:[us,as]};
}

window.SITE=true;let app=null,ctx=null,sahne=null;
function baglantiDurum(){}
function bildirim(m){let k=$("#bld");if(!k)document.body.append(k=h("div",{id:"bld"}));const b=h("div",{class:"bld",role:"status"},m);k.replaceChildren(b);clearTimeout(bildirim.t);bildirim.t=setTimeout(()=>b.remove(),3600);}
const sayfaBul=()=>app.sayfalar.find(s=>"#"+s.id===location.hash)||app.sayfalar[0];
function siteCiz(){
  if(!app)return;
  const W=innerWidth,H=innerHeight,ek=W<app.sinir.telefon?"telefon":W<app.sinir.tablet?"tablet":"pc",o=Math.min(1,W/EKRAN[ek].w),S=sayfaBul();
  const y={app,sayfa:S,ekran:ek,boy:[W/o,H/o],canli:true,rt:siteCiz.rt??=yeniRt(),sayfaAc:id=>{if(id!==S.id)location.hash=id;}};
  const kok=$("#kok");
  if(!sahne||sahne._s!==S.id+ek){y.rt.dinle.clear();y.rt.oynat.clear();sokul(kok);sahne=h("div",{});sahne._s=S.id+ek;sahne._ctx=y;kok.replaceChildren(sahne);}
  ctx=Object.assign(sahne._ctx,y);sayfaCiz(sahne,ctx);sahne.style.transformOrigin="0 0";sahne.style.transform=o<1?`scale(${o})`:"";
  document.title=S===app.sayfalar[0]?app.ad:S.ad+" - "+app.ad;
}
window.yenidenCiz=siteCiz;
async function siteBasla(){
  try{await projeOku();app=await apiJson("uygulama");}catch(e){$("#kok").replaceChildren(h("p",{class:"sht"},"Sayfa açılamadı. Bağlantını denetleyip yeniden dene."));return;}
  siteCiz();let z;addEventListener("resize",()=>{clearTimeout(z);z=setTimeout(siteCiz,80);});addEventListener("hashchange",siteCiz);
}
