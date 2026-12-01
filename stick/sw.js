const CACHE='stick-v0-6-1';
const CORE=['./','./index.html','./manifest.json','./icon.png','./count-one.wav','./count-two.wav','./count-three.wav','./count-four.wav','./count-and.wav'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.indexOf('stick-')===0&&k!==CACHE).map(k=>caches.delete(k))) /* only Stick's own old copies; the shelf and other apps keep theirs */).then(()=>self.clients.claim())); });
self.addEventListener('message',e=>{ if(e.data&&e.data.type==='SKIP_WAITING')self.skipWaiting(); });
self.addEventListener('fetch',e=>{ if(e.request.method!=='GET')return; if(new URL(e.request.url).searchParams.has('vc'))return; /* version checks always go to the network */ e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{ if(res.ok&&new URL(e.request.url).origin===location.origin){ const cp=res.clone(); caches.open(CACHE).then(c=>c.put(e.request,cp)); } return res; }))); });
