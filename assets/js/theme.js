/* Mode terang / gelap. Dimuat di <head> supaya tidak berkedip saat halaman dibuka. */
(function(){
var K="octo-theme",t=null;
try{t=localStorage.getItem(K)}catch(e){}
try{var q=new URLSearchParams(location.search).get("theme");if(q==="dark"||q==="light")t=q}catch(e){}
if(t!=="dark"&&t!=="light")t=matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light";
function apply(v){
  document.documentElement.setAttribute("data-theme",v);
  var m=document.querySelector("meta[name=theme-color]");
  if(!m){m=document.createElement("meta");m.name="theme-color";document.head.appendChild(m)}
  m.content=v==="dark"?"#050c17":"#d6e7f2";
  [].forEach.call(document.querySelectorAll("[data-theme-toggle]"),function(b){
    if(window.ICON)b.innerHTML=ICON(v==="dark"?"sun":"moon");
    b.setAttribute("aria-label",v==="dark"?"Mode terang":"Mode gelap");
  });
}
apply(t);
window.syncTheme=function(){apply(t)};
document.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("[data-theme-toggle]");if(!b)return;
  t=t==="dark"?"light":"dark";try{localStorage.setItem(K,t)}catch(x){}apply(t);
});
})();
/* Palet warna: tombol ACAK mengacak pembagian warna aksen; tersimpan di browser. */
(function(){
var N=["--cr","--a1","--a2","--a3","--a4","--a5"];
window.OCTO_PAL=["#ff5f82","#ffbe30","#14c9a8","#ff8f4f","#8473ff","#2a98ff"];
window.applyPal=function(p){var s=document.documentElement.style;N.forEach(function(k,i){s.setProperty(k,p[i])})};
try{var p=JSON.parse(localStorage.getItem("octo-pal")||"null");if(p&&p.length===6)applyPal(p)}catch(e){}
})();
