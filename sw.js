// Page and catalog: newest from the network, saved copy when there is no reception. Pictures: saved copy first.
const V='cohen-e871d0ac',PICS='cohen-pics';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(['./','catalog.json','manifest.webmanifest','icon-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==PICS).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url),mine=u.origin===location.origin;
  if(r.mode==='navigate'||(mine&&/(json|webmanifest)$/.test(u.pathname))){const k=r.mode==='navigate'?'./':r;e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(V).then(c=>c.put(k,y)))}return x}).catch(()=>caches.match(k)))}
  else if(mine||/fonts\.g/.test(u.host))e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();e.waitUntil(caches.open(PICS).then(c=>c.put(r,y)))}return x})))});
