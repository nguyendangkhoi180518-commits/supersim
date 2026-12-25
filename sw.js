// Cho chơi khi mất mạng: lưu sẵn mọi tệp của game. Đổi số phiên bản khi cập nhật game.
const V="linhthu-v7";
const FILES=["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","js/data.js","js/art.js","js/decor.js","js/draw.js","js/fx.js","js/lessons.js","js/learn.js","js/quest.js","js/game.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match("index.html"))))});
