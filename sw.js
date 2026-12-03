const C="ayat-v2",F=["./","index.html","font.css","data-0.js","part-1.js","part-2.js","part-3.js","part-4.js","part-5.js","part-6.js","part-7.js","manifest.json"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))));
