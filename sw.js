// Cho chơi khi mất mạng: lưu sẵn mọi tệp của game. Đổi số phiên bản khi cập nhật game.
const V="linhthu-v12";
const FILES=["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","js/data.js","js/art.js","js/decor.js","js/phong-canh.js","js/draw.js","js/fx.js","js/tieng-anh.js","js/lessons.js","js/learn.js","js/quest.js","js/game.js","js/hengio.js"];
// Hình linh thú (21 loài x 5 bậc): lưu riêng, thiếu một hình thì game vẫn cài được.
const PETS="soi gau rua meo chuot ga tho cao sua rong soc chim ma cu ngua cauvong longngoc baoho hoalan loc cachep".split(" ").flatMap(id=>[1,2,3,4,5].map(k=>"assets/pets/"+id+"-"+k+".webp"));
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES).then(()=>Promise.all(PETS.map(u=>c.add(u).catch(()=>{}))))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match("index.html"))))});
