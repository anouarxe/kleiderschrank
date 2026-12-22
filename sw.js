// Sofortstart: die App kommt immer aus dem Zwischenspeicher, neue Versionen werden im Hintergrund geladen.
// Bei jeder Änderung an der App die Nummer erhöhen.
const CACHE='kleiderschrank-v11';
const FILES=['./index.html','./manifest.webmanifest','./icon-180.png','./apple-icon-a.png','./icon-192.png','./icon-512.png','./fonts/crimson-semibold.woff','./fonts/crimson-italic.woff','./fonts/crimson-semibolditalic.woff'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kleiderschrank-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(CACHE).then(c=>c.match(r.mode==='navigate'?'./index.html':r,{ignoreSearch:true})).then(m=>m||fetch(r)))});
