// ===================================================================
//  CONFIG.JS — satu-satunya file yang perlu kamu edit.
//  Di sini diatur: nama & teks situs, IP/port (status LIVE otomatis mengikuti ip, port, bedrockIp, bedrockPort di bawah), komunitas (WA, Discord, sosmed),
//  rank, rules, cara join (docs), FAQ, vote, galeri, leaderboard.
//  Tes cepat tanpa edit file:  index.html?ip=mc.hypixel.net&port=25565
// ===================================================================
var CFG={
  name:"TRINZZ SMP",          // nama server (sidebar & judul halaman)
  logo:"TRINZZ",              // stiker logo di header
  logoSub:"SMP",           // teks di sebelah logo
  greetName:"Trinzz Gamers",     // "Selamat malam, <greetName>"
  tagline:"Server Minecraft **Java dan Bedrock**. Lihat siapa yang online, beli rank, atau langsung gabung.",
  thumb:"assets/img/octo-thumb.jpg", // gambar thumbnail server (file: assets/img/octo-thumb.jpg)
  ip:"play.trinzzsmp.biz.id",                       // IP / domain server (KOSONG — isi nanti, contoh \"play.octonetwork.id\")
  port:"19266",                     // port Java (KOSONG — isi nanti, biasanya 25565)
  bedrockIp:"play.trinzzsmp.biz.id",                // IP Bedrock (kosongkan jika sama dengan ip)
  bedrockPort:"19266",              // port Bedrock (KOSONG — isi nanti, biasanya 19132)
  // ---- Komunitas (kosong = kartu tampil "SEGERA") ----
  whatsapp:"6285167490302",                 // nomor WhatsApp Owner
  bugWa:"https://wa.me/6285842176747?text=Halo%2C%20saya%20mau%20lapor%20bug%20di%20TRINZZ%20SMP%3A%20", // lapor bug
  waGroup:"https://chat.whatsapp.com/KNuZ3hh1D0pDIsQmTbgDKl?s=cl&p=a&iam=2",                  // link grup WhatsApp, contoh "https://chat.whatsapp.com/xxxx"
  discord:"",                  // link invite Discord, contoh "https://discord.gg/xxxx"
  socials:[                    // sosmed lain, isi url agar muncul. icon: insta | youtube | music | send | gamepad | chat | link (kosong = ditebak dari nama)
    {name:"Instagram",icon:"insta",url:"https://www.instagram.com/trinzzsmp/",desc:"Update & dokumentasi server"},
    {name:"TikTok",icon:"music",url:"https://www.tiktok.com/@trinzznusantaraserver",desc:"Klip seru dari player"},
    {name:"YouTube",icon:"youtube",url:"",desc:"Trailer & event"}
  ],
  refreshSec:30,               // auto refresh status (detik)
  dataUrl:""                   // opsional: URL JSON dari backend/plugin/bot untuk rank, rules, vote, stats (format sama dengan DATA)
};

// Data yang TIDAK ada di protokol Minecraft (rules, rank, vote, statistik).
// Edit di sini, atau isi CFG.dataUrl agar diambil live dari server kamu.
var DATA={
  stats:{ranksSold:1284,totalPlayers:15420},
  rules:[
    "No bullying, toxic dan rasis",
    "No SARA (suku, agama, ras, antargolongan)",
    "No porn dan konten 18+ dalam bentuk apa pun",
    "No spam, flood chat dan promosi server lain",
    "No cheat, hack client, X-ray, auto-clicker atau macro curang",
    "No abuse bug / glitch. Wajib lapor ke staff, jangan dipakai untung sendiri",
    "No grief, steal, atau merusak bangunan player lain",
    "No scam. Transaksi hanya lewat trade / shop resmi server",
    "Dilarang jual-beli item, akun, atau rank di luar Store resmi",
    "Dilarang menyamar sebagai staff atau meminta password player lain",
    "No bypass filter chat dan no spam caps lock",
    "Satu akun per orang untuk event dan reward. Alt farming dilarang",
    "Hormati staff. Keputusan staff bersifat final, banding lewat jalur resmi",
    "Dilarang membagikan IP / data pribadi player lain (doxxing)"
  ],
  // ---- STORE: kategori & item. Tambah/ubah/hapus bebas. ----
  // Tiap kategori: key (unik), name, desc (teks kecil), multi:true (boleh beli lebih dari 1), items.
  // Tiap item: name, desc, price (Rupiah), color (opsional), badge (opsional, mis. "HOT")
  store:[
    {key:"rank",name:"Rank",desc:"VOTER gratis lewat vote (12 jam), MEMBER gratis untuk semua member, rank lainnya bisa dibeli.",items:[
      {"name": "VOTER", "group": "Rank Unlock Vote 12 Jam", "desc": "Rank Unlock Vote 12 jam. Gratis dengan vote, habis setelah 12 jam.", "perks": ["「 ᴠᴏᴛᴇʀ 」Trinzz", "Money: 20.000", "Coins: 10", "Unlock Fly 12 jam", "Dan lain-lain"], "price": 0, "color": "var(--a2)"},
      {"name": "MEMBER", "group": "Rank Free", "desc": "Rank Free. Semua member dapat.", "perks": ["「 ᴍᴇᴍʙᴇʀ 」Trinzz", "Money: 10.000", "Coins: 0", "Sethome: 2"], "price": 0, "color": "var(--a5)"},
      {"name": "KNIGHT", "group": "Buy Ranks", "desc": "Berbagai perk berguna di server untuk rank Knight.", "perks": ["Prefix Knight", "Set home 5x"], "price": 7650, "idr": 7000, "color": "var(--a1)", "cmds": ["/Nick", "/Back", "/Recipe", "/Feed", "/Disposal"]},
      {"name": "LORD", "group": "Buy Ranks", "desc": "Berbagai perk berguna di server untuk rank Lord.", "perks": ["Prefix Lord", "Set home 10x"], "price": 15300, "idr": 17000, "color": "var(--a2)", "cmds": ["/Nick", "/Back", "/Recipe", "/Feed", "/Disposal", "/Near", "/Craft", "/Fly"]},
      {"name": "PALADIN", "group": "Buy Ranks", "desc": "Berbagai perk berguna di server untuk rank Paladin.", "perks": ["Prefix Paladin", "Set home tanpa batas"], "price": 22950, "idr": 23000, "color": "var(--a3)", "cmds": ["/Nick", "/Back", "/Recipe", "/Feed", "/Disposal", "/Near", "/Craft", "/Enderchest", "/Ptime", "/Fly"]},
      {"name": "DUKE", "group": "Buy Ranks", "desc": "Berbagai perk berguna di server untuk rank Duke.", "perks": ["Prefix Duke", "Set home tanpa batas"], "price": 30600, "idr": 35000, "color": "var(--a4)", "cmds": ["/Nick", "/Back", "/Recipe", "/Feed", "/Disposal", "/Near", "/Craft", "/Enderchest", "/Ptime", "/Heal", "/Fly"]},
      {"name": "KING", "group": "Buy Ranks", "desc": "Berbagai perk berguna di server untuk rank King.", "perks": ["Prefix King", "Set home tanpa batas"], "price": 38250, "idr": 55000, "color": "var(--a5)", "cmds": ["/Nick", "/Back", "/Recipe", "/Feed", "/Disposal", "/Near", "/Craft", "/Enderchest", "/Ptime", "/Heal", "/Fly", "/Pweather", "/Repair"]}
    ]}
  ],
  // Tips acak di Home. Tambah bebas.
  tips:[
    "Pakai /sethome sebelum menjelajah jauh supaya gampang pulang.",
    "Vote tiap hari. Reward in-game langsung masuk lewat /vote.",
    "Lindungi bangunanmu dengan claim sebelum ditinggal lama.",
    "Gabung grup WhatsApp untuk info event dan maintenance paling cepat.",
    "Mau main dari HP? Bedrock / MCPE bisa langsung join dengan IP dan port.",
    "Cek halaman Status kalau tidak bisa join, mungkin server sedang maintenance."
  ],
  // Kode promo untuk keranjang Store (percent = diskon %)
  coupons:[
    {code:"TRINZZ10",percent:10},
    {code:"NEWBIE15",percent:15}
  ],
  // ---- VOTE: teks, langkah, dan daftar situs. url kosong = tampil "Segera". ----
  vote:{
    title:"Vote tiap hari, dapat hadiah",
    intro:"Vote untuk dapat rank ᴠᴏᴛᴇʀ selama 12 jam.\n「 ᴠᴏᴛᴇʀ 」Trinzz\nMoney 20.000 · Coins 10 · Fly 12 jam · dan lain-lain",
    cooldown:"24 jam",
    steps:["Buka situs vote lalu masukkan nickname Minecraft-mu","Selesaikan captcha dan klik Vote","Masuk server, reward otomatis masuk (atau ketik /vote)"],
    sites:[
      {name:"Minecraft-MP",url:"https://minecraft-mp.com/server-s368948",reward:"Rank ᴠᴏᴛᴇʀ 12 jam"}
    ]
  },
  // Tim server (tampil di dashboard). role bebas: Owner, Developer, Admin, Moderator, dll.
  // ign = nickname Minecraft (untuk foto skin), url = link kontak (WA/Discord/IG), boleh dikosongkan.
  team:[
    {role:"Owner",name:"Erick",ign:"",desc:"Pendiri & pemilik TRINZZ SMP",url:"https://wa.me/6285167490302"},
    {role:"Developer",name:"YanziiDev",ign:"",desc:"Plugin, website & sistem server",url:""},
    {role:"Admin",name:"Levv",ign:"",desc:"Admin TRINZZ SMP",url:""},
    {role:"Staff",name:"Belum ada",ign:"",desc:"Posisi staff masih kosong",url:""}
  ],
  // Halaman Docs: cara join & FAQ. Pakai **teks** untuk huruf tebal.
  docs:{
    // Info server. Placeholder: {name} {ip} {port} {bip} {bport} {ver}(versi live)
    info:[
      {k:"Nama Server",v:"{name}"},
      {k:"IP Java",v:"{ip}"},{k:"Port Java",v:"{port}"},
      {k:"IP Bedrock",v:"{bip}"},{k:"Port Bedrock",v:"{bport}"},
      {k:"Versi",v:"{ver}"},{k:"Crossplay",v:"Java + Bedrock"}
    ],
    punish:[
      {k:"Warn",v:"Peringatan pertama untuk pelanggaran ringan"},
      {k:"Mute",v:"Spam, toxic, atau bypass filter. 1 jam sampai 7 hari"},
      {k:"Kick",v:"Mengganggu gameplay player lain"},
      {k:"Temp-ban",v:"Pelanggaran berulang atau grief. 1 sampai 30 hari"},
      {k:"Perma-ban",v:"Cheat, scam, doxxing, atau pelanggaran berat"}
    ],
    modes:["Survival","Skyblock","PvP Arena","Minigames"],
    commands:[
      {c:"/spawn",d:"Kembali ke spawn"},
      {c:"/sethome <nama>",d:"Simpan lokasi rumah"},
      {c:"/home <nama>",d:"Teleport ke rumah"},
      {c:"/tpa <nick>",d:"Minta teleport ke player lain"},
      {c:"/shop",d:"Buka toko server"},
      {c:"/vote",d:"Lihat link vote & hadiah"},
      {c:"/rank",d:"Lihat daftar rank"}
    ],
    java:["Buka Minecraft Java Edition","Pilih **Multiplayer** lalu **Add Server**","Isi alamat server di bawah","Simpan dan klik **Join Server**"],
    bedrock:["Buka Minecraft Bedrock / MCPE","Pilih **Play** → **Servers** → **Add Server**","Isi IP dan port server","Simpan dan masuk ke server"],
    faq:[
      {q:"Tidak bisa join server?",a:"Pastikan IP dan port benar, versi Minecraft sesuai, lalu cek halaman Status apakah server online."},
      {q:"Bisa main dari HP?",a:"Bisa. Gunakan Bedrock/MCPE atau Java lewat Pojav, lalu pakai IP dan port di atas."},
      {q:"Bagaimana cara beli rank?",a:"Buka halaman Store, pilih paket, lalu checkout via WhatsApp Owner."}
    ]
  }
};

(function(){ // override lewat URL untuk testing
  var q=new URLSearchParams(location.search),p;
  if(q.get("ip"))CFG.ip=q.get("ip").trim();
  if((p=parseInt(q.get("port"),10)))CFG.port=p;
  if((p=parseInt(q.get("bport"),10)))CFG.bedrockPort=p;
})();


