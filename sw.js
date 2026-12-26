/* service worker: jaringan dulu, cache dipakai saat offline */
var C="octo-v87",F=["./", "index.html", "404.html", "manifest.webmanifest", "assets/css/style.css", "assets/fonts/archivo-latin-500-normal.woff2", "assets/fonts/archivo-latin-700-normal.woff2", "assets/fonts/archivo-latin-800-normal.woff2", "assets/fonts/ibm-plex-mono-latin-400-normal.woff2", "assets/fonts/ibm-plex-mono-latin-600-normal.woff2", "assets/img/logo.svg", "assets/img/octo-icon.png", "assets/img/octo-thumb.jpg", "assets/img/og-image.jpg", "assets/img/pwa-180.png", "assets/img/pwa-192.png", "assets/img/pwa-512.png", "assets/js/blocks.js", "assets/js/config.js", "assets/js/extras.js", "assets/js/features.js", "assets/js/icons.js", "assets/js/motion.js", "assets/js/nav.js", "assets/js/script.js", "assets/js/theme.js", "pages/docs.html", "pages/rank.html", "pages/status.html", "pages/vote.html"];
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C&&n.indexOf("octo-")===0}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  function net(){return fetch(r).then(function(res){if(res.ok){var cp=res.clone();e.waitUntil(caches.open(C).then(function(c){return c.put(r,cp)}))}return res})}
  /* halaman: jaringan dulu. File lain: cache dulu supaya cepat */
  e.respondWith(r.mode==="navigate"
    ?net().catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||caches.match("index.html")})})
    :caches.match(r).then(function(m){return m||net().catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(o){return o||Response.error()})})}))});
