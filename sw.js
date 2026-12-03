const C="site-3.9.10";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","icons/icon-192.png"])).catch(()=>{}))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&(e.request.mode==="navigate"||/icons\//.test(u.pathname))){const cp=r.clone();caches.open(C).then(c=>c.put(e.request.mode==="navigate"?"./":e.request,cp))}return r}).catch(()=>caches.match(e.request.mode==="navigate"?"./":e.request)))});
