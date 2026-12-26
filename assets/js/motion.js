// Animasi: pindah halaman halus (geser sesuai arah menu), indikator menu bawah, progres scroll.
(function(){
var rm=matchMedia("(prefers-reduced-motion:reduce)").matches,de=document.documentElement;
var SS=function(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}};
var main=document.querySelector("main"),dock=document.getElementById("dock");
var links=dock?[].slice.call(dock.querySelectorAll("a")):[],ind=dock&&dock.querySelector(".ind");
var cur=Math.max(0,links.findIndex(function(a){return a.classList.contains("active")}));

/* arah transisi + indikator menu meluncur dari posisi halaman sebelumnya */
var prev=SS("octo-di");prev=prev===null?cur:+prev;
if(prev!==cur)de.setAttribute("data-dir",prev<cur?"1":"-1");
function place(i){if(ind)ind.style.transform="translateX("+(i*100)+"%)"}
if(ind){
  ind.style.transition="none";place(prev);void ind.offsetWidth;
  requestAnimationFrame(function(){requestAnimationFrame(function(){ind.style.transition="";place(cur)})});
}
SS("octo-di",String(cur));
/* menu expanding: membuka dari posisi halaman sebelumnya */
if(prev!==cur&&links[prev]&&!rm){
  links.forEach(function(l,i){l.classList.toggle("active",i===prev)});void dock.offsetWidth;
  requestAnimationFrame(function(){requestAnimationFrame(function(){links.forEach(function(l,i){l.classList.toggle("active",i===cur)})})});
}

/* progres scroll + bayangan header */
var bar=document.createElement("div");bar.id="scrollbar";document.body.appendChild(bar);
var hd=document.querySelector("header"),tk=false;
function sc(){tk=false;var m=de.scrollHeight-innerHeight,y=scrollY;bar.style.transform="scaleX("+(m>0?Math.min(1,y/m):0)+")";if(hd)hd.classList.toggle("scrolled",y>6)}
addEventListener("scroll",function(){if(!tk){tk=true;requestAnimationFrame(sc)}},{passive:true});sc();

/* klik link internal: halaman lama memudar & bergeser, lalu pindah */
document.addEventListener("click",function(e){
  var a=e.target.closest&&e.target.closest("a[href]");
  if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||a.target==="_blank"||a.hasAttribute("download"))return;
  var u=new URL(a.href,location.href);
  if(u.origin!==location.origin&&location.protocol!=="file:")return;
  if(u.protocol!==location.protocol||(u.pathname===location.pathname&&u.hash)||!/\.html?$|\/$/.test(u.pathname))return;
  if(u.pathname===location.pathname){e.preventDefault();scrollTo({top:0,behavior:"smooth"});return}
  if(rm)return;
  e.preventDefault();
  var ti=links.indexOf(a);
  if(ti>-1){
    de.setAttribute("data-dir",ti>cur?"1":"-1");
    links.forEach(function(l,i){l.classList.toggle("active",i===ti)});place(ti);
  }
  if(main){de.classList.add("pt");main.classList.add("leave")}
  setTimeout(function(){location.href=a.href},160);
});
addEventListener("pageshow",function(e){if(e.persisted&&main){main.classList.remove("leave");links.forEach(function(l,i){l.classList.toggle("active",i===cur)});place(cur)}});

})();

/* v19 — aurora latar, muncul dengan blur saat scroll, blur tepi layar */
(function(){
var rm=matchMedia("(prefers-reduced-motion:reduce)").matches,de=document.documentElement;

/* latar aurora cair */
var au=document.createElement("div");au.className="aurora";au.setAttribute("aria-hidden","true");
au.innerHTML="<i></i><i></i><i></i><i></i><i></i>";document.body.insertBefore(au,document.body.firstChild);

/* render ulang data ditunda sampai scroll berhenti */
var pend=false,_rd=window.render;
if(typeof _rd==="function"){window.render=function(){if(de.classList.contains("scrolling")){pend=true;return}pend=false;return _rd.apply(this,arguments)}}
/* tandai sedang scroll (menjeda animasi latar) */
var st,sg=false;
addEventListener("scroll",function(){if(!sg){sg=true;de.classList.add("scrolling")}clearTimeout(st);st=setTimeout(function(){sg=false;de.classList.remove("scrolling");if(pend&&window.render)window.render()},150)},{passive:true});

/* kaca anak dimatikan sementara saat halaman baru masuk (lebih ringan) */
if(!rm){var m0=document.querySelector("main"),endPt=function(){de.classList.remove("pt")};
  de.classList.add("pt");if(m0)m0.addEventListener("animationend",endPt,{once:true});setTimeout(endPt,900)}
addEventListener("pageshow",function(e){if(e.persisted)de.classList.remove("pt")});

/* jam di header: jam.menit.detik + tanggal */
var hcT=document.getElementById("hcT"),hcD=document.getElementById("hcD");
if(hcT&&hcD){var lastD="";function p2(n){return("0"+n).slice(-2)}
  function hT(){var d=new Date();hcT.textContent=p2(d.getHours())+"."+p2(d.getMinutes())+"."+p2(d.getSeconds());
    var k=d.toDateString();if(k!==lastD){lastD=k;hcD.textContent=d.toLocaleDateString("id-ID",{weekday:"short",day:"numeric",month:"short"})}}
  hT();setInterval(hT,1000)}

/* docs: pencarian membuka semua bagian */
var dq=document.getElementById("docQ");
if(dq)dq.addEventListener("input",function(){var on=!!dq.value.trim();[].forEach.call(document.querySelectorAll("details.sec"),function(d){if(on)d.open=true})});

/* elemen muncul dari blur saat masuk layar */
var SEL=".view>*:not(#cartBar):not(.modal):not(h1),.bento>*,.pulse>*,#rankList>*,.vgrid>*,.podium>*,.grid2>*,.tiles>*,details.faq";
var late=false;setTimeout(function(){late=true},1500);
var io=("IntersectionObserver" in window)?new IntersectionObserver(function(en){
  var n=0;
  en.forEach(function(x){
    if(!x.isIntersecting)return;var el=x.target;io.unobserve(el);
    if(n>3)el.classList.add("nb");el.style.setProperty("--d",Math.min(n++,8)*60+"ms");
    el.classList.add("in");
    setTimeout(function(){el.classList.add("done")},1100+n*70);
  });
},{threshold:.08,rootMargin:"0px 0px -6% 0px"}):null;

function tag(root){
  [].forEach.call((root||document).querySelectorAll(SEL),function(el){
    if(el.__rv)return;el.__rv=1;
    if(rm||!io){return}
    el.classList.add("rv");
    var r=el.getBoundingClientRect();
    if(late&&r.top<innerHeight&&r.bottom>0){el.classList.add("in","nt","done")}   /* data yang diperbarui: tanpa animasi ulang */
    else io.observe(el);
  });
}
tag();
var mo=new MutationObserver(function(){tag()});
var m=document.querySelector("main");if(m)mo.observe(m,{childList:true,subtree:true});
addEventListener("pageshow",function(e){if(e.persisted)[].forEach.call(document.querySelectorAll(".rv"),function(el){el.classList.add("in","done")})});
})();
