const F=['./','index.html','manifest.json','icon192.png','icon512.png'],V='maro-paiso-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request,{cache:'no-cache'}).catch(()=>caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})))));
