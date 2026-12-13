const C="ayat-v11",F=["./","index.html","font.css","data-0.js","sd-0.js","sd-1.js","sd-2.js","part-1.js","part-2.js","part-3.js","part-4.js","part-5.js","part-6.js","part-7.js","manifest.json","quran-imlaei.b64","mstats.b64"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))));
