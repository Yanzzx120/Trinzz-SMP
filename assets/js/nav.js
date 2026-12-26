/* Ikon tema, popup komunitas, status kartu server, tombol Acak, titik status. */
(function(){
if(window.syncTheme)syncTheme();
var SS=function(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}};

/* popup komunitas */
var sheet=document.getElementById("sheet");
if(sheet){
  var wa=CFG.waGroup||(CFG.whatsapp?"https://wa.me/"+CFG.whatsapp:""),dc=CFG.discord||"";
  [["shWa",wa],["shDc",dc]].forEach(function(p){
    var a=document.getElementById(p[0]);if(!a)return;
    if(/^https?:\/\//.test(p[1])){a.href=p[1];a.target="_blank";a.rel="noopener"}
    else{a.removeAttribute("href");a.style.cursor="pointer";a.onclick=function(){toast("Link belum diisi di config.js")}}
  });
  if(!SS("octo-sheet"))setTimeout(function(){sheet.classList.add("show")},1800);
  sheet.addEventListener("click",function(e){if(e.target.closest("[data-sheet-close]")){sheet.classList.remove("show");SS("octo-sheet","1")}});
}

/* kartu server: jumlah player, sinyal, keterangan */
function ui(){
  var j=S.java&&S.java.online,b=S.bedrock&&S.bedrock.online,m=j?S.java:(b?S.bedrock:null),o=!!m,pl=(o&&m.players)||{online:0,max:0};
  $("cntOn").textContent=pl.online;$("cntMax").textContent="/"+(o?pl.max:"--");
  $("sig").className="sig"+(o?" on":"");
  var os=$("onSub");os.className="tagw";os.textContent=o?"Server online":(CFG.ip?"Server offline / maintenance":"IP server belum diisi");
  $("onPct").textContent=o&&pl.max?Math.round(pl.online/pl.max*100)+"% dari slot":"";
}
var _r=render;render=function(){_r();ui()};ui();

/* titik status di header = refresh */
var hd=document.getElementById("hdot");
if(hd){hd.style.cursor="pointer";hd.title="Status server · ketuk untuk refresh";hd.addEventListener("click",function(){doRefresh()})}

/* tombol ACAK: mengacak warna aksen */
var ak=document.getElementById("acak");
if(ak)ak.addEventListener("click",function(){
  var p=OCTO_PAL.slice();for(var i=p.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=p[i];p[i]=p[j];p[j]=t}
  applyPal(p);try{localStorage.setItem("octo-pal",JSON.stringify(p))}catch(e){}
  ak.classList.remove("roll");void ak.offsetWidth;ak.classList.add("roll");toast("Warna diacak!")});
})();

/* panel info server di beranda */
(function(){
if(!document.getElementById("jIp"))return;
function put(k,s,ip,port){var on=!!(s&&s.online),e=$(k+"St");
  $(k+"Ip").textContent=ip||"Belum diatur";$(k+"Port").textContent=port||"--";
  e.textContent=on?"Online":"Offline";e.className="srvs"+(on?" on":"")}
function info(){var bi=CFG.bedrockIp||CFG.ip;
  put("j",S.java,CFG.ip,CFG.port||(CFG.ip?25565:""));put("b",S.bedrock,bi,CFG.bedrockPort||(bi?19132:""))}
var _r=render;render=function(){_r();info()};info();
})();

/* troli di bagian bawah sidebar */
(function(){
var t=document.querySelector("#dock .troli");if(!t)return;
var em=t.querySelector("em"),m=document.getElementById("cartM");
if(m)document.body.appendChild(m); /* supaya jendela troli selalu di tengah layar */
function count(){var n=0;try{n=JSON.parse(localStorage.getItem("octo-cart3")||"[]").length}catch(e){}
  em.textContent=n;em.hidden=!n;t.hidden=!n;t.setAttribute("aria-label","Troli, "+n+" item")}
function open(){m.classList.add("show")}
t.addEventListener("click",function(){
  if(m){open();return}
  try{sessionStorage.setItem("octo-troli","1")}catch(e){}
  var a=document.createElement("a");a.href=(/\/pages\//.test(location.pathname)?"":"pages/")+"rank.html";document.body.appendChild(a);a.click();a.remove()});
try{if(m&&sessionStorage.getItem("octo-troli")){sessionStorage.removeItem("octo-troli");open()}}catch(e){}
document.addEventListener("click",function(){setTimeout(count,0)});
addEventListener("pageshow",count);count();
})();

/* PWA: daftarkan service worker (hanya di https atau localhost) */
if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost")){
  var swRoot=/\/pages\//.test(location.pathname)?"../":"./";
  addEventListener("load",function(){navigator.serviceWorker.register(swRoot+"sw.js").catch(function(){})});
}

/* tautan komunitas di footer diambil dari config.js */
[].forEach.call(document.querySelectorAll(".mfoot [data-soc]"),function(a){var u=CFG[a.getAttribute("data-soc")];if(u)a.href=u;else a.hidden=true;
  if(!a.parentNode.querySelector("[data-soc]:not([hidden])")&&a===a.parentNode.lastElementChild){var s=document.createElement("span");s.textContent="Segera hadir";a.parentNode.appendChild(s)}});
/* supaya efek :active langsung jalan di iOS */
document.addEventListener("touchstart",function(){},{passive:true});

