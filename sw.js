const C='fazaa-v5';
const A=['./','index.html','app.css?v=5','lib/leaflet.js','lib/leaflet.css','js/core.js?v=5','js/data.js?v=5','js/cust.js?v=5','js/dash.js?v=5','js/boot.js?v=5','manifest.json','img/icon.png','img/icon192.png','img/tech.jpg','img/ac.jpg','img/plumb.jpg','img/elec.jpg','img/appl.jpg','img/paint.jpg','img/hero.jpg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)))});
