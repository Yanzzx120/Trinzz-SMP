/* Fitur tambahan: pengumuman, tips (Home) · cari & urut + promo (Store) · cari docs, salin command, sanksi (Docs)
   · cooldown & streak vote (Vote) · pengingat server online + hitung mundur refresh (Status) */
(function(){
var LS=function(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
var q=function(s){return document.querySelector(s)},qa=function(s){return [].slice.call(document.querySelectorAll(s))};

/* ---- Home: tips acak ---- */
var tt=q("#tipTxt");
if(tt){var T=DATA.tips||[],ti=Math.floor(Math.random()*Math.max(1,T.length));
  function tip(n){tt.style.animation="none";void tt.offsetWidth;tt.style.animation="";tt.textContent=T[ti%T.length]||"Belum ada tips."}
  tip();q("#tipBtn").onclick=function(){ti++;tip()}}

/* ---- Docs: cari, salin command, sanksi ---- */
var pl=q("#punList");
if(pl)pl.innerHTML=((DATA.docs||{}).punish||[]).map(function(x){return '<div class="item"><span class="n">'+esc(x.k)+'</span><span class="pn">'+esc(x.v)+'</span></div>'}).join("");
var dq=q("#docQ");
if(dq)dq.addEventListener("input",function(){var v=dq.value.trim().toLowerCase();
  qa("#cmdList .item,#rulesList .item,#infoList .item,#punList .item,#faqList details").forEach(function(el){el.classList.toggle("hide",!!v&&el.textContent.toLowerCase().indexOf(v)<0)})});
document.addEventListener("click",function(e){var it=e.target.closest("#cmdList .item");if(it){var c=it.querySelector(".cmd");if(c)copyText(c.textContent.replace(/\s*<.*>/,""))}});

/* ---- Vote: cooldown 24 jam + streak ---- */
var vl=q("#voteList");
if(vl){
  var CD=24*3600*1000,K=function(i){return"octo-vote-"+i};
  function day(t){var d=new Date(t);return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
  function stats(){var st=q("#voteStats");if(!st)return;var s=parseInt(LS("octo-vstreak")||"0",10),n=parseInt(LS("octo-vtotal")||"0",10);
    var t=n%10===0&&n?10:n%10,deg=-135+t*27;
    st.innerHTML='<div class="tile"><span class="lbl">Streak</span><b>'+s+' hari</b></div><div class="tile knobbox"><span class="lbl">Total vote kamu</span><div class="knob" style="--a:-135deg" role="img" aria-label="Total vote '+n+'"><i class="karc"></i><i class="kcap"></i><b>'+n+'</b></div><small>'+(10-n%10)+' vote lagi menuju '+(Math.floor(n/10)+1)*10+'</small></div>';
    var k=st.querySelector(".knob");requestAnimationFrame(function(){requestAnimationFrame(function(){k.style.setProperty("--a",deg+"deg")})});
    /* bisa diputar, lalu memantul balik ke angka asli */
    var drag=false;k.onpointerdown=function(e){drag=true;k.classList.add("drag");k.setPointerCapture(e.pointerId)};
    k.onpointermove=function(e){if(!drag)return;var r=k.getBoundingClientRect(),g=Math.atan2(e.clientX-r.left-r.width/2,r.top+r.height/2-e.clientY)*180/Math.PI;k.style.setProperty("--a",Math.max(-135,Math.min(135,g))+"deg")};
    k.onpointerup=k.onpointercancel=function(){drag=false;k.classList.remove("drag");k.style.setProperty("--a",deg+"deg")}}
  function left(ms){var h=Math.floor(ms/3600000),m=Math.floor(ms%3600000/60000),s=Math.floor(ms%60000/1000);return h+"j "+pad(m)+"m "+pad(s)+"d"}
  function tick(){qa("[data-vx]").forEach(function(el){var i=el.getAttribute("data-vx");
    if(!el.firstChild)el.innerHTML='<span class="vt"></span><button class="btn sm" data-voted="'+i+'">Tandai sudah vote</button>';
    var t=parseInt(LS(K(i))||"0",10),r=t+CD-Date.now(),vt=el.querySelector(".vt"),b=el.querySelector("button");
    if(r>0){vt.textContent="Vote lagi dalam "+left(r);vt.className="vt";b.disabled=true;b.textContent="Sudah vote"}
    else{vt.textContent="Siap vote sekarang";vt.className="vt rdy";b.disabled=false;b.textContent="Tandai sudah vote"}})}
  document.addEventListener("click",function(e){var b=e.target.closest("[data-voted]");if(!b)return;
    var now=Date.now(),last=parseInt(LS("octo-vlast")||"0",10),s=parseInt(LS("octo-vstreak")||"0",10);
    if(last&&day(last)!==day(now))s=(day(last)===day(now-86400000))?s+1:1;else if(!last)s=1;
    LS("octo-vstreak",String(Math.max(1,s)));LS("octo-vlast",String(now));LS("octo-vtotal",String(parseInt(LS("octo-vtotal")||"0",10)+1));
    LS(K(b.getAttribute("data-voted")),String(now));stats();tick();toast("Vote tercatat. Streak "+Math.max(1,s)+" hari")});
  stats();tick();setInterval(tick,1000);
  new MutationObserver(function(){tick()}).observe(vl,{childList:true});
}

/* ---- Status: pengingat online + hitung mundur refresh ---- */
var nb=q("#notifyBtn");
if(nb){
  function nbUI(){var on=LS("octo-notify")==="1"&&window.Notification&&Notification.permission==="granted";nb.textContent=on?"Aktif ✓":"Aktifkan";nb.classList.toggle("g",on)}
  nbUI();
  nb.onclick=function(){
    if(!window.Notification){toast("Browser tidak mendukung notifikasi");return}
    if(LS("octo-notify")==="1"){LS("octo-notify","0");nbUI();toast("Pengingat dimatikan");return}
    Notification.requestPermission().then(function(p){if(p==="granted"){LS("octo-notify","1");toast("Kamu akan diberi tahu saat server online")}else toast("Izin notifikasi ditolak");nbUI()})};
  var was=null,_r=render;
  render=function(){_r();var on=!!(S.java&&S.java.online||S.bedrock&&S.bedrock.online);
    if(was===false&&on&&LS("octo-notify")==="1"&&window.Notification&&Notification.permission==="granted"){try{new Notification(CFG.name+" sudah online!",{body:"Server bisa dimasuki sekarang."})}catch(e){}}
    was=on};
  setInterval(function(){var n=q("#nextRef");if(!n)return;
    if(!CFG.ip){n.textContent="IP server belum diisi";return}
    var r=Math.max(0,Math.round(((S.checked?+S.checked:Date.now())+CFG.refreshSec*1000-Date.now())/1000));n.textContent="Cek otomatis lagi dalam "+r+" detik"},1000);
}
})();
