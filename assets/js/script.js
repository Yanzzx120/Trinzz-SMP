var $=function(i){return document.getElementById(i)||document.createElement("div")};
var S={java:null,bedrock:null,checked:null,fail:false};
var BIP=CFG.bedrockIp||CFG.ip||"";
var ADDR=CFG.ip?CFG.ip+(CFG.port?":"+CFG.port:""):"",BADDR=BIP?BIP+(CFG.bedrockPort?":"+CFG.bedrockPort:""):"";
var COPYMAP={addr:ADDR,baddr:BADDR,ip:CFG.ip||"",port:String(CFG.port||""),bip:BIP,bport:String(CFG.bedrockPort||"")};
window.THUMB=window.THUMB||function(){return ""};
function pad(n){return String(n).padStart(2,"0")}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function hm(d){return pad(d.getHours())+"."+pad(d.getMinutes())+"."+pad(d.getSeconds())}
function md(t){return esc(t).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>")}
function rp(n){return Number(n).toLocaleString("id-ID")+" Coins"+(IDR[n]?" · Rp "+IDR[n].toLocaleString("id-ID"):"")}
var IDR={7650:7000,15300:17000,22950:23000,30600:35000,38250:55000};
function toast(t){var e=$("toast");e.textContent=t;e.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove("show")},1800)}

/* ---------- jam & sapaan ---------- */
function tick(){var d=new Date(),h=d.getHours();
  $("clock").textContent=hm(d);
  $("date").textContent=d.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
  $("greet").textContent="Selamat "+(h<11?"pagi":h<15?"siang":h<19?"sore":"malam")+", "+(CFG.greetName||"Gamers");}

/* ---------- ambil data ---------- */
function getJSON(url){var c=new AbortController(),t=setTimeout(function(){c.abort()},8000);
  return fetch(url,{signal:c.signal,cache:"no-store"}).then(function(r){clearTimeout(t);if(!r.ok)throw 0;return r.json()}).catch(function(){clearTimeout(t);return null})}
function viaB(d,bed){if(!d||typeof d.online!=="boolean")return null;if(!d.online)return{online:false};
  var v=d.version||{};return{online:true,players:d.players||{online:0,max:0},version:v.name_clean||v.name||"--",motd:{clean:[(d.motd&&d.motd.clean)||""]},icon:d.icon,hostname:d.host,ip:d.ip_address,port:d.port,software:d.software||(bed?"Bedrock":"")}}
function probe(host,port,bed){
  var hp=encodeURIComponent(host)+":"+port;
  return getJSON("https://api.mcsrvstat.us/"+(bed?"bedrock/":"")+"3/"+hp).then(function(a){
    if(a&&a.online)return a;
    return getJSON("https://api.mcstatus.io/v2/status/"+(bed?"bedrock":"java")+"/"+hp).then(function(b){return viaB(b,bed)||a})})}
function check(){
  if(!CFG.ip){S.java=S.bedrock=null;S.fail=false;S.checked=new Date();hist();render();return Promise.resolve()}
  return Promise.all([probe(CFG.ip,CFG.port||25565,false),probe(BIP,CFG.bedrockPort||19266,true)])
  .then(function(r){S.java=r[0];S.bedrock=r[1];if(BIP===CFG.ip&&r[0]&&r[0].online&&!(r[1]&&r[1].online))S.bedrock={online:true,follow:true};S.fail=!r[0]&&!r[1];S.checked=new Date();hist();render()})}
function loadData(){if(!CFG.dataUrl)return Promise.resolve();
  return getJSON(CFG.dataUrl).then(function(d){if(d){for(var k in d)DATA[k]=d[k];applyData()}})}

var H=[];
function hist(){var m=S.java&&S.java.online?S.java:(S.bedrock&&S.bedrock.online?S.bedrock:null),p=m&&m.players||{online:0,max:1};
  H.push({on:!!m,n:p.online,pct:p.max?p.online/p.max*100:0});if(H.length>24)H.shift()}
/* ---------- render status live ---------- */
function setSt(id,on){$("o"+id[1]).className="orb"+(on?" on":"");var e=$(id);e.textContent=on?"Online":"Offline";e.className="stv "+(on?"on":"off")}
function render(){
  var j=S.java&&S.java.online,b=S.bedrock&&S.bedrock.online;
  var m=j?S.java:(b?S.bedrock:null),on=!!m,pl=(on&&m.players)||{online:0,max:0},info=m||S.java||S.bedrock||{};
  $("pill").className="pill"+(on?" on":"");$("ptxt").textContent=on?"Server online":(CFG.ip?"Server offline":"IP belum diatur");
  $("hdot").className="dot"+(on?" on":"");
  $("online").textContent=pl.online;$("max2").textContent=on?pl.max:"--";$("max").textContent=on?pl.max:"--";
  var pct=on&&pl.max?Math.min(100,Math.round(pl.online/pl.max*100)):0;
  var os=$("onSub");os.className="tagp"+(on?"":" bad");os.innerHTML=on?ICON("up")+"Aktif":"Offline";
  $("onPct").textContent=on?pct+"% dari slot":"server tidak merespons";
  $("onBar").style.width=pct+"%";$("ringN").textContent=pl.online;$("ring").style.strokeDashoffset=326.7*(1-pct/100);
  var ver=on?(m.version||"--"):"--";
  window.LIVEVER=ver;infoList();$("ver").textContent=ver;$("ver2").textContent=ver;$("docVer").textContent=ver;
  $("motd").textContent=on&&m.motd&&m.motd.clean?(m.motd.clean.join(" ").trim()||"--"):"--";
  $("liveTag").className="live"+(on?" on":"");$("liveTxt").textContent=on?"LIVE":"OFFLINE";
  $("hist").innerHTML=H.map(function(x){return '<i class="'+(x.on?"":"off")+'" title="'+x.n+' online" style="height:'+(x.on?Math.max(14,x.pct):8)+'%"></i>'}).join("");
  $("upd").textContent="Update "+hm(S.checked||new Date());
  if($("laddr")){$("laddr").textContent=CFG.ip+":"+CFG.port;$("lsw").textContent=on&&m.software?m.software:"--";}
  /* halaman status */
  setSt("sj",j);setSt("sb",b);
  $("sp").textContent=pl.online+" / "+(on?pl.max:"--");
  $("st").textContent=S.checked?hm(S.checked):"--";
  $("sw").textContent=on&&m.software?m.software:"--";
  $("hn").textContent=info.hostname||CFG.ip||"--";
  $("rip").textContent=info.ip?(info.ip+(info.port?":"+info.port:"")):"--";
  $("sfail").style.display=S.fail?"block":"none";
  var pg=on?(m.plugins||[]).concat(m.mods||[]):[];
  $("plugBox").style.display=pg.length?"block":"none";
  $("plugCount").textContent=pg.length;
  $("plugList").innerHTML=pg.map(function(x){return '<span class="pill w">'+esc(x.name)+(x.version?" "+esc(x.version):"")+'</span>'}).join(" ");
}

/* ---------- konten (rank, rules, vote, stats) ---------- */
function applyData(){team();
  $("statSold").textContent=Number(DATA.stats&&DATA.stats.ranksSold||0).toLocaleString("id-ID");
  $("statTotal").textContent=Number(DATA.stats&&DATA.stats.totalPlayers||0).toLocaleString("id-ID");
  $("rulesList").innerHTML=(DATA.rules||[]).map(function(t,i){return '<div class="item"><div class="n">'+(i+1)+'</div>'+esc(t)+'</div>'}).join("");
  var V=DATA.vote||{sites:DATA.votes||[]};
  $("voteTitle").textContent=V.title||"Vote";$("voteIntro").textContent=V.intro||"";$("voteCd").textContent=V.cooldown||"24 jam";
  $("voteSteps").innerHTML=(V.steps||[]).map(function(t,i){return '<div class="vs"><b>'+(i+1)+'</b><span>'+esc(t)+'</span></div>'}).join("");
  $("voteList").innerHTML=(V.sites||[]).map(function(x,i){var on=/^https?:\/\//.test(x.url||"");
    return '<div class="box vc vcard"><div class="vchead"><span class="vcstar">'+ICON("vote")+'</span><div><small>Situs vote</small><b>'+esc(x.name)+'</b></div><em>'+(on?"AKTIF":"SEGERA")+'</em></div><div class="vcgift"><span>Hadiah</span><b>'+esc(x.reward||"")+'</b></div><div class="vcchips"><i>「 ᴠᴏᴛᴇʀ 」Trinzz</i><i>Money 20.000</i><i>Coins 10</i><i>Fly 12 jam</i><i>Dan lain-lain</i></div>'+(on?'<a class="btn vcgo" target="_blank" rel="noopener" href="'+esc(x.url)+'">Vote sekarang'+ICON("arrow")+'</a>':'')+'<div class="vx" data-vx="'+i+'"></div></div>'}).join("")}

/* ---------- docs, komunitas, ticker (dari config) ---------- */
function infoList(){var D=DATA.docs||{},V=(window.LIVEVER&&window.LIVEVER!=="--")?window.LIVEVER:"-";
  var NA="Belum diisi",M={name:CFG.name,ip:CFG.ip||NA,port:CFG.port||NA,bip:BIP||NA,bport:CFG.bedrockPort||NA,ver:V};
  $("infoList").innerHTML=(D.info||[]).map(function(x){return '<div class="item"><span class="pn">'+esc(x.k)+'</span><span>'+esc(String(x.v).replace(/\{(\w+)\}/g,function(m,k){return M[k]!=null?M[k]:m}))+'</span></div>'}).join("")}
function applyDocs(){var D=DATA.docs||{};
  $("modeList").innerHTML=(D.modes||[]).map(function(m,i){return '<span class="pill mode" style="--c:var(--a'+(i%5+1)+')">'+esc(m)+'</span>'}).join("");
  $("cmdList").innerHTML=(D.commands||[]).map(function(x){return '<div class="item"><code class="cmd">'+esc(x.c)+'</code><span>'+esc(x.d)+'</span></div>'}).join("");
  var hb=[];if(CFG.whatsapp)hb.push(["WhatsApp Owner","https://wa.me/"+CFG.whatsapp]);if(CFG.waGroup)hb.push(["Grup WhatsApp",CFG.waGroup]);if(CFG.discord)hb.push(["Discord",CFG.discord]);
  $("helpBtns").innerHTML=hb.map(function(x){return '<a class="btn pri" target="_blank" rel="noopener" href="'+esc(x[1])+'">'+ICON("chat")+esc(x[0])+'</a>'}).join("")||'<span class="muted">Isi whatsapp / discord di config.js agar tombol muncul.</span>';
  infoList();
  $("javaSteps").innerHTML=(D.java||[]).map(function(t){return "<li><span>"+md(t)+"</span></li>"}).join("");
  $("bedSteps").innerHTML=(D.bedrock||[]).map(function(t){return "<li><span>"+md(t)+"</span></li>"}).join("");
  $("faqList").innerHTML=(D.faq||[]).map(function(f){return '<details class="faq"><summary>'+esc(f.q)+'</summary><p>'+esc(f.a)+'</p></details>'}).join("")}
function team(){var el=document.getElementById("teamList");if(!el)return;
  var IC={owner:"crown",developer:"code",dev:"code",admin:"shield",moderator:"shield",staff:"user"},T=DATA.team||[];
  el.innerHTML=T.map(function(m,k){var r=String(m.role||"Staff"),ic=PX(IC[r.toLowerCase()]||"user"),on=isUrl(m.url),
    cls=/owner/i.test(r)?"owner":/dev/i.test(r)?"dev":/admin/i.test(r)?"admin":"other",
    av=m.ign?'<img class="av tmav" alt="" src="https://mc-heads.net/avatar/'+encodeURIComponent(m.ign)+'/80" onerror="this.style.display=\'none\'">':"",
    b='<div class="tmtop"><span class="tmic">'+ic+'</span>'+av+'</div><div class="tmbody"><span class="pill w rk-'+cls+'">'+esc(r)+'</span><b>'+esc(m.name)+'</b><small>'+esc(m.desc||"")+'</small></div>'+(on?'<span class="cmgo">Hubungi'+ICON("arrow")+'</span>':""),
    c='style="--c:var(--a'+([2,5,1,3,4][(r.toLowerCase()==="owner"?0:/dev/i.test(r)?1:r.toLowerCase()==="admin"?2:k%2?3:4)])+')"';
    return on?'<a class="box cm tm" '+c+' target="_blank" rel="noopener" href="'+esc(m.url)+'">'+b+'</a>':'<div class="box cm tm" '+c+'>'+b+'</div>'}).join("")||'<div class="muted">Isi DATA.team di config.js.</div>'}
function isUrl(u){return /^https?:\/\//.test(u||"")}
function guessIcon(n){n=String(n||"").toLowerCase();return/insta/.test(n)?"insta":/youtube|yt/.test(n)?"youtube":/tiktok/.test(n)?"music":/discord/.test(n)?"gamepad":/telegram/.test(n)?"send":/admin|dev/.test(n)?"user":/whatsapp|wa/.test(n)?"chat":"link"}
function comm(){var el=$("commList");if(!document.getElementById("commList"))return;
  var L=[{n:"WhatsApp Grup",i:"chat",u:CFG.waGroup,d:"Ngobrol bareng member lain"},
    {n:"WhatsApp Owner",i:"user",u:CFG.whatsapp?"https://wa.me/"+CFG.whatsapp:"",d:"Chat langsung dengan Owner"},
    {n:"Lapor Bug",i:"chat",u:CFG.bugWa,d:"Kirim laporan bug via WhatsApp"}]
   .concat((CFG.socials||[]).filter(function(x){return isUrl(x.url)}).map(function(x){return{n:x.name,i:(window.ICONS&&ICONS[x.icon])?x.icon:guessIcon(x.name),u:x.url,d:x.desc||""}}));
  el.innerHTML=L.map(function(x,k){var on=isUrl(x.u),c='style="--c:var(--a'+(k%5+1)+')"',
    b='<span class="cmi">'+PX(x.i)+'</span><div class="cmbody"><b>'+esc(x.n)+'</b><small>'+esc(x.d)+'</small></div><span class="cmgo">'+(on?(x.n==="WhatsApp Owner"?"Contact":x.n==="Lapor Bug"?"Lapor":"Gabung")+ICON("arrow"):"Segera")+'</span>';
    return on?'<a class="box cm" '+c+' target="_blank" rel="noopener" href="'+esc(x.u)+'">'+b+'</a>':'<div class="box cm off" '+c+'>'+b+'</div>'}).join("")}
/* ---------- copy ---------- */
function copyText(t){
  function fb(){var a=document.createElement("textarea");a.value=t;a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();var ok=false;try{ok=document.execCommand("copy")}catch(e){}document.body.removeChild(a);toast(ok?"Disalin: "+t:t)}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){toast("Disalin: "+t)},fb);else fb()}


/* ---------- init ---------- */
document.querySelectorAll("[data-fill]").forEach(function(e){var v=COPYMAP[e.getAttribute("data-fill")];if(v)e.textContent=v;else{e.textContent="Belum diatur";e.classList.add("empty")}});
document.addEventListener("click",function(e){
  var t=e.target.closest("[data-tab]");if(t){document.querySelectorAll(".tab,.panel").forEach(function(x){x.classList.remove("active")});t.classList.add("active");$(t.getAttribute("data-tab")).classList.add("active");return}
  var c=e.target.closest("[data-copy]");if(c){var cv=COPYMAP[c.getAttribute("data-copy")];if(!cv){toast("IP / port belum diisi di config.js");return}copyText(cv);return}
});
function doRefresh(){var b=$("refresh");b.classList.add("spin");return Promise.all([check(),loadData()]).then(function(){b.classList.remove("spin");toast(!CFG.ip?"IP server belum diisi":S.fail?"Gagal mengambil status":"Data diperbarui")})}
$("refresh").onclick=doRefresh;$("refresh2").onclick=doRefresh;

document.querySelectorAll("[data-cfg]").forEach(function(e){var v=CFG[e.getAttribute("data-cfg")];if(v!=null)e.textContent=v});
document.title=document.title.replace("TRINZZ SMP",CFG.name);
applyDocs();comm();$("lead").innerHTML=md(CFG.tagline||"");
applyData();tick();render();setInterval(tick,1000);
check();loadData();if($("liveRef"))$("liveRef").onclick=function(){$("upd").textContent="Mengecek server...";check()};setInterval(check,CFG.refreshSec*1000);if(CFG.dataUrl)setInterval(loadData,60000);
