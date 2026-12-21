// Limited scope: cache only the standalone generic offline notice, never responses containing users or saved data.
const CACHE='ey-learning-offline-v1'
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.add('/learning-offline.html')).then(()=>self.skipWaiting())))
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ey-learning-offline-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 if(event.request.method==='GET'&&event.request.mode==='navigate'&&url.origin===self.location.origin&&(url.pathname==='/learn'||url.pathname.startsWith('/learn/')))event.respondWith(fetch(event.request).catch(()=>caches.match('/learning-offline.html')))
})
