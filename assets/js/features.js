function rpx(c,i){return Number(c).toLocaleString("id-ID")+" Coins · Rp "+Math.round(i).toLocaleString("id-ID")}
(function(){
var HK="octo-hl-"+CFG.ip+":"+CFG.port,HL=[],cart=[],LB="kills",LBU={kills:"kills",playtime:"jam",money:"coins"};
try{HL=JSON.parse(localStorage.getItem(HK)||"[]")}catch(e){}
try{cart=JSON.parse(localStorage.getItem("octo-cart3")||"[]")}catch(e){}
var SC=null;
if(window.OCTO_SEED&&HL.length<2){for(var k=0;k<48;k++){var off=k==20||k==21;HL.push({n:off?0:Math.round(30+14*Math.sin(k/6)+Math.random()*6),on:!off})}}
var T=document.body,G=function(i){return document.getElementById(i)};
function sideT(o){T.classList.toggle("sopen",o)}
function closeM(){document.querySelectorAll(".modal").forEach(function(m){m.classList.remove("show")})}
function stores(){return DATA.store||[{key:"rank",name:"Rank",icon:"",items:DATA.ranks||[]}]}
function itemOf(k){var p=String(k).split(":"),c=stores().filter(function(s){return s.key===p[0]})[0],it=c&&c.items&&c.items[+p[1]];return it?{it:it,c:c}:null}
function plain(n){return String(n).replace(/^[^\p{L}\p{N}]+/u,"")}
var CP=null,QS="",SO="";try{CP=localStorage.getItem("octo-cpn")}catch(e){}
function cpd(){return (DATA.coupons||[]).filter(function(x){return x.code===CP})[0]||null}
function sub(){return cart.reduce(function(s,k){var o=itemOf(k);return s+(o?o.it.price:0)},0)}
function disc(){var c=cpd();return c?Math.round(sub()*c.percent/100):0}
function tot(){return sub()-disc()}
function fq(o){return !QS||(o.r.name+" "+(o.r.desc||"")).toLowerCase().indexOf(QS)>-1}
function fs(a,b){return SO==="asc"?a.r.price-b.r.price:SO==="desc"?b.r.price-a.r.price:0}
function saveCart(){try{localStorage.setItem("octo-cart3",JSON.stringify(cart))}catch(e){}}
function grouped(){var g={},o=[];cart.forEach(function(k){if(!g[k]){g[k]=0;o.push(k)}g[k]++});return o.map(function(k){return{k:k,q:g[k],o:itemOf(k)}})}
function idrTot(){var d=cpd();return grouped().reduce(function(s,x){return s+x.o.it.idr*x.q},0)*(1-(d?d.percent:0)/100)}
function cartUI(){cart=cart.filter(function(k){return itemOf(k)});var n=cart.length;
  $("cartBar").style.display=n?"flex":"none";$("cartTxt").textContent=n+" item, "+rpx(tot(),idrTot());$("cartTotal").textContent=rpx(tot(),idrTot());var cd=cpd();$("cartDiscRow").style.display=cd?"flex":"none";$("cartDiscT").textContent=cd?"Promo "+cd.code+" (-"+cd.percent+"%)":"";$("cartDisc").textContent=cd?"-"+rp(disc()):"";
  $("cartItems").innerHTML=grouped().map(function(x){return '<div class="item"><span class="pn">'+esc(x.o.it.name)+(x.q>1?' <b>×'+x.q+'</b>':'')+'</span><b class="pr">'+rpx(x.o.it.price*x.q,x.o.it.idr*x.q)+'</b><button class="x" data-rm="'+esc(x.k)+'">Hapus</button></div>'}).join("")||'<div class="muted">Keranjang kosong.</div>'}
function store(){var S=stores();if(!S.some(function(s){return s.key===SC}))SC=S[0]&&S[0].key;
  $("storeTabs").style.display=S.length<2?"none":"";$("storeTabs").innerHTML=S.map(function(s){return '<button class="tab'+(s.key===SC?' active':'')+'" data-cat="'+esc(s.key)+'">'+esc(s.name)+'</button>'}).join("");
  var c=S.filter(function(s){return s.key===SC})[0]||{items:[]};
  $("storeNote").textContent=c.desc||"";
  $("rankList").innerHTML=(c.items||[]).map(function(r,i){return{r:r,i:i}}).filter(fq).sort(fs).map(function(o,n,all){var r=o.r,i=o.i,k=c.key+":"+i,head=r.group&&(!n||all[n-1].r.group!==r.group)?'<h2 class="rgrp">'+esc(r.group)+'</h2>':"";
    if(r.name==="MEMBER"||r.name==="VOTER"){var fid=r.name.toLowerCase(),vt=fid==="voter";
      return head+'<div class="box rank gui" data-r="'+fid+'"><div class="guiwin"><img class="guibg" src="../assets/img/rank/'+fid+'.png" alt="'+esc(r.name)+' Rank" width="176" height="75">'+(fid==="member"?'<img class="guislot" src="../assets/img/rank/p-member.png" alt="">':'<img class="guislot" src="../assets/img/rank/p-voter.png" alt="">')+(vt?'<a class="guistore" href="vote.html" aria-label="Vote untuk rank Voter"></a>':'')+'</div>'+
      '<div class="tip-mc"><h3>Rank '+esc(r.name.charAt(0)+fid.slice(1))+'</h3><p>'+esc(r.desc)+'</p><h4>Rank Perks</h4><ul>'+r.perks.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul></div>'+
      '<div class="buy"><b>Gratis</b>'+(vt?'<a class="btn sm" href="vote.html">Vote</a>':'')+'</div></div>';}
    if(r.cmds){var id=r.name.toLowerCase(),li=function(x){return '<li>'+esc(x)+'</li>'};
      return head+'<div class="box rank gui" data-r="'+esc(id)+'"><div class="guiwin"><img class="guibg" src="../assets/img/rank/'+id+'.png" alt="'+esc(r.name)+' Rank" width="176" height="75"><img class="guislot" src="../assets/img/rank/p-'+id+'.png" alt=""><button type="button" class="guistore" data-add="'+esc(k)+'" aria-label="Tambah rank '+esc(r.name)+' ke troli"></button></div>'+
      '<div class="tip-mc"><h3>Rank '+esc(r.name.charAt(0)+id.slice(1))+'</h3><p>'+esc(r.desc)+'</p><h4>Rank Perks</h4><ul>'+r.perks.map(li).join("")+'</ul><h4>Rank Commands</h4><ul class="cmds">'+r.cmds.map(li).join("")+'</ul></div>'+
      '<div class="buy"><b>'+rp(r.price)+'</b><button class="btn sm" data-add="'+esc(k)+'">'+ICON("plus")+'Tambah</button></div></div>';}
    return head+'<div class="box rank" data-r="'+esc(r.name.toLowerCase())+'" style="--c:'+esc(r.color||"var(--a"+(i%5+1)+")")+'">'+(r.badge?'<span class="pill badge">'+esc(r.badge)+'</span>':'')+'<h3>'+esc(r.name)+'</h3><p>'+esc(r.desc||"")+'</p>'+(r.perks?'<ul class="perks">'+r.perks.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul>':'')+'<div class="buy"><b>'+(r.price?rp(r.price):"Gratis")+'</b>'+(r.price?'<button class="btn sm" data-add="'+esc(k)+'">'+ICON("plus")+'Tambah</button>':r.name==="VOTER"?'<a class="btn sm" href="vote.html">Vote</a>':"")+'</div></div>'}).join("")||'<div class="muted">Belum ada item.</div>'}
function av(n,c){return '<img class="av '+(c||"")+'" alt="" src="https://mc-heads.net/avatar/'+encodeURIComponent(n)+'/64" onerror="this.style.display=\'none\'">'}
function fmt(v){return Number(v).toLocaleString("id-ID")}
function lb(){var d=(DATA.leaderboard||{})[LB]||[],u=LBU[LB]||"";
  document.querySelectorAll("[data-lb]").forEach(function(b){b.classList.toggle("active",b.getAttribute("data-lb")===LB)});
  $("podium").innerHTML=[0,1,2].map(function(i){var x=d[i];return x?'<div class="pod p'+(i+1)+'">'+(i==0?'<span class="crown">'+ICON("crown")+'</span>':'')+av(x.name)+'<b>'+esc(x.name)+'</b><small>'+fmt(x.score)+' '+u+'</small><div class="step">'+(i+1)+'</div></div>':''}).join("");
  $("lbList").innerHTML=d.slice(3).map(function(x,i){return '<div class="item"><div class="n">'+(i+4)+'</div>'+av(x.name)+'<span class="pn">'+esc(x.name)+'</span><span>'+fmt(x.score)+' '+u+'</span></div>'}).join("")||(d.length?"":'<div class="muted">Belum ada data.</div>')}
function more(){
  store();
  $("galList").innerHTML=(DATA.gallery||[]).map(function(g,i){var im=/^https?:\/\//.test(g.url||"")?'<img loading="lazy" alt="" src="'+esc(g.url)+'">':THUMB(g.caption||i,"");
    return '<div class="gt" data-gal="'+i+'">'+im+'<small>'+esc(g.caption||"")+'</small></div>'}).join("");
  lb();cartUI()}
var _a=applyData;applyData=function(){_a();more()};
var _h=hist;hist=function(){_h();var m=S.java&&S.java.online?S.java:(S.bedrock&&S.bedrock.online?S.bedrock:null);
  HL.push({n:m&&m.players?m.players.online:0,on:!!m,j:S.java&&S.java.online&&S.java.players?S.java.players.online:0,b:S.bedrock&&S.bedrock.online&&S.bedrock.players?S.bedrock.players.online:0});if(HL.length>144)HL.shift();try{localStorage.setItem(HK,JSON.stringify(HL))}catch(e){}};
function spark(id,v){var e=G(id);if(!e)return;
  if(v.length<2){e.innerHTML='<path class="wait" d="M0,40H160"/>';return}
  var mx=Math.max.apply(null,v.concat(1)),p=v.map(function(y,i){return(i*154/(v.length-1)).toFixed(1)+","+(43-y/mx*38).toFixed(1)}),l="M"+p.join("L"),z=p[p.length-1].split(",");
  e.innerHTML='<path class="fill" d="'+l+'L154,48L0,48Z"/><path class="line" d="'+l+'"/><path class="tip" d="M'+z+'h.01"/>'}
function charts(){
  var on=S.java&&S.java.online||S.bedrock&&S.bedrock.online,m=S.java&&S.java.online?S.java:S.bedrock,n=on&&m.players?m.players.online:0;
  $("sbDot").className="dot"+(on?" on":"");$("sbInfo").textContent=on?n+" player online":"Server offline";
  if(!G("chart"))return;var H2=HL.slice(-40),len=HL.length,ns=HL.map(function(x){return x.n}),up=len?Math.round(HL.filter(function(x){return x.on}).length/len*100):0;
  spark("chart",H2.map(function(x){return x.n}));spark("sJ",H2.map(function(x){return x.j||0}));spark("sB",H2.map(function(x){return x.b||0}));spark("sU",H2.map(function(x){return x.on?1:0}));
  $("chartNote").textContent=len<2?"Mengumpulkan data… biarkan halaman terbuka.":"Riwayat tersimpan di browser ini";
  $("cPeak").textContent=len?Math.max.apply(null,ns):"--";$("cAvg").textContent=len?Math.round(ns.reduce(function(a,b){return a+b},0)/len):"--";$("cCnt").textContent=len;$("ring2N").textContent=up+"%";
  [["J",S.java],["B",S.bedrock]].forEach(function(x){var o=x[1]&&x[1].online&&x[1].players;$("m"+x[0]+"t").textContent=o?o.online+" / "+o.max+" pemain":"offline"})}
var _r=render;render=function(){_r();charts()};
document.addEventListener("click",function(e){var t=e.target;
  if(t.closest("#menuBtn")){sideT(!T.classList.contains("sopen"));return}
  if(t.closest("#ov")||t.closest("#side a"))sideT(false);
  if(t.classList&&t.classList.contains("modal")||t.closest("[data-close]")){closeM();return}
  var l=t.closest("[data-lb]");if(l){LB=l.getAttribute("data-lb");lb();return}
  var ct=t.closest("[data-cat]");if(ct){SC=ct.getAttribute("data-cat");store();return}
  var a=t.closest("[data-add]");if(a){var k=a.getAttribute("data-add"),o=itemOf(k);if(!o)return;
    if(cart.indexOf(k)>-1&&!o.c.multi)toast("Sudah ada di keranjang");else{cart.push(k);saveCart();cartUI();toast("Ditambahkan: "+plain(o.it.name))}return}
  var r=t.closest("[data-rm]");if(r){var i=cart.lastIndexOf(r.getAttribute("data-rm"));if(i>-1)cart.splice(i,1);saveCart();cartUI();return}
  var so=t.closest("[data-sort]");if(so){var v=so.getAttribute("data-sort");SO=SO===v?"":v;document.querySelectorAll("[data-sort]").forEach(function(b){b.classList.toggle("active",b.getAttribute("data-sort")===SO)});store();return}
  if(t.closest("#cpnBtn")){var cv=$("cpnIn").value.trim().toUpperCase(),cc=(DATA.coupons||[]).filter(function(x){return x.code===cv})[0];
    if(!cc){toast("Kode promo tidak valid");return}CP=cv;try{localStorage.setItem("octo-cpn",CP)}catch(e){}cartUI();toast("Promo "+cv+" aktif: -"+cc.percent+"%");return}
  if(t.closest("#cartBar")){$("cartM").classList.add("show");return}
  if(t.closest("#clear")){cart=[];saveCart();cartUI();return}
  if(t.closest("#checkout")){var ign=$("ign").value.trim();
    if(!cart.length){toast("Keranjang kosong");return}if(!ign){toast("Isi IGN dulu");return}
    if(!CFG.whatsapp){toast("Isi nomor WhatsApp Owner di CFG.whatsapp");return}
    window.open("https://wa.me/"+CFG.whatsapp+"?text="+encodeURIComponent("Halo Owner "+CFG.name+", saya mau beli:\n"+grouped().map(function(x){return "- "+plain(x.o.it.name)+" ["+x.o.c.name+"]"+(x.q>1?" x"+x.q:"")+" ("+rpx(x.o.it.price*x.q,x.o.it.idr*x.q)+")"}).join("\n")+(cpd()?"\nPromo: "+CP+" (-"+cpd().percent+"%)":"")+"\nTotal: "+rpx(tot(),idrTot())+"\nIGN: "+ign),"_blank");return}
  var g=t.closest("[data-gal]");if(g){var x=DATA.gallery[+g.getAttribute("data-gal")];
    $("lbImg").innerHTML=/^https?:\/\//.test(x.url||"")?'<img alt="" src="'+esc(x.url)+'">':THUMB(x.caption||i,"");$("lbCap").textContent=x.caption||"";$("lbox").classList.add("show")}
});
document.addEventListener("input",function(e){if(e.target.id==="storeQ"){QS=e.target.value.trim().toLowerCase();store()}});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){sideT(false);closeM()}});
applyData();render();
})();
