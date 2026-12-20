const PREFIX='protoboard:'+self.registration.scope+':';
const CACHE=PREFIX+'v0114-71';
const FILES=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const INDEX=new URL('./index.html',self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES.map(p=>new Request(new URL(p,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const req=event.request;const url=new URL(req.url);if(req.method!=='GET'||url.origin!==location.origin||!url.href.startsWith(self.registration.scope))return;
 if(req.mode==='navigate'){event.respondWith(fetch(req).then(response=>{if(!response.ok)throw Error('Network unavailable');return response;}).catch(()=>caches.open(CACHE).then(cache=>cache.match(INDEX)).then(response=>response||Response.error())));return;}
 if(!FILES.some(p=>new URL(p,self.registration.scope).href===url.href))return;
 event.respondWith(caches.open(CACHE).then(cache=>cache.match(req)).then(response=>response||fetch(req)));
});
