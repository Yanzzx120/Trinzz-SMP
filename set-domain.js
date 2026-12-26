// Pakai: node set-domain.js https://domainmu.com
const fs=require("fs"),path=require("path");
const baru=(process.argv[2]||"").replace(/\/+$/,"");
if(!/^https?:\/\/[^\s"'<>$]+$/.test(baru)){console.log("Contoh: node set-domain.js https://domainmu.com");process.exit(1)}
for(const f of ["index.html","pages/rank.html","pages/docs.html","pages/vote.html","pages/status.html"]){
  const p=path.join(__dirname,f);let s=fs.readFileSync(p,"utf8");
  const m=s.match(/property="og:image" content="(.*?)\/assets\/img\/og-image\.jpg"/);
  if(m){fs.writeFileSync(p,s.split(m[1]).join(baru));console.log("OK",f)}
}
