/* skeleton loader, multi step form (Store) */
(function(){
var main=document.querySelector("main");if(!main||typeof DATA==="undefined")return;
var page=(document.body.className.match(/pg-(\w+)/)||[])[1]||(document.querySelector("main section")||{}).id||"home";
var ranks=DATA.store[0].items.filter(function(r){return r.price>0});
function rp(n){return n.toLocaleString("id-ID")+" Coins"+(IDR[n]?" · Rp "+IDR[n].toLocaleString("id-ID"):"")}
var IDR={7650:7000,15300:17000,22950:23000,30600:35000,38250:55000};
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return "&#"+c.charCodeAt(0)+";"})}
function add(cls,html){var e=document.createElement("div");e.className="blk "+cls;e.innerHTML=html;main.appendChild(e);return e}

/* multi step form */
if(document.getElementById("rankList")){
var st=0,d={r:0,ed:"Java",nick:""};
var mf=add("msf",'<h2>Beli rank dalam 3 langkah</h2><div class="box"><ol class="wz"><li>Rank</li><li>Akun</li><li>Kirim</li></ol><div class="stp"></div><p class="err" role="alert"></p><div class="nv"><button type="button" class="btn back">Kembali</button><button type="button" class="btn next">Lanjut</button></div></div>');
var body=mf.querySelector(".stp"),err=mf.querySelector(".err"),back=mf.querySelector(".back"),next=mf.querySelector(".next");
function opt(n,v,on,label){return '<label class="opt"><input type="radio" name="'+n+'" value="'+v+'"'+(on?" checked":"")+'><span>'+label+'</span></label>'}
function draw(){
  err.textContent="";back.style.visibility=st?"visible":"hidden";next.textContent=st===2?"Kirim ke WhatsApp":"Lanjut";
  [].forEach.call(mf.querySelectorAll(".wz li"),function(l,i){l.className=i<=st?"on":""});
  body.innerHTML=st===0?ranks.map(function(r,i){return opt("r",i,i===d.r,"<b>"+esc(r.name)+"</b> "+rp(r.price))}).join("")
   :st===1?opt("ed","Java",d.ed==="Java","Java Edition")+opt("ed","Bedrock",d.ed==="Bedrock","Bedrock Edition")+'<input class="nick" maxlength="16" placeholder="Nickname Minecraft" aria-label="Nickname Minecraft" value="'+esc(d.nick)+'">'
   :'<dl><dt>Rank</dt><dd>'+esc(ranks[d.r].name)+'</dd><dt>Edisi</dt><dd>'+d.ed+'</dd><dt>Nickname</dt><dd>'+esc(d.nick)+'</dd><dt>Total</dt><dd>'+rp(ranks[d.r].price)+'</dd></dl>';
  body.className="stp";void body.offsetWidth;body.className="stp in"}
body.addEventListener("input",function(e){var t=e.target;if(t.name==="r")d.r=+t.value;else if(t.name==="ed")d.ed=t.value;else d.nick=t.value});
back.onclick=function(){st--;draw()};
next.onclick=function(){
  if(st===1&&!/^[\w .]{3,16}$/.test(d.nick.trim())){err.textContent="Isi nickname 3 sampai 16 karakter (huruf, angka, garis bawah).";return}
  if(st<2){st++;draw();return}
  if(!CFG.whatsapp){err.textContent="Nomor WhatsApp Owner belum diisi di config.js.";return}
  window.open("https://wa.me/"+CFG.whatsapp+"?text="+encodeURIComponent("Halo Owner "+CFG.name+", saya mau beli rank "+ranks[d.r].name+" ("+rp(ranks[d.r].price)+"). Edisi: "+d.ed+". Nickname: "+d.nick.trim()),"_blank")};
draw();
}
/* skeleton loader */
var sk=document.createElement("div");sk.className="skel";sk.setAttribute("aria-hidden","true");sk.innerHTML='<i class="s1"></i><i class="s2"></i><i class="s3"></i><i class="s4"></i><i class="s3"></i>';
main.insertBefore(sk,main.firstChild);main.classList.add("loading");
setTimeout(function(){main.classList.remove("loading");sk.remove()},250);
})();
