// Change VERSION à chaque modification d'un fichier, sinon les téléphones gardent l'ancienne version.
const VERSION='mon-coran-43caa9f227';
const FILES=["./", "index.html", "style.css", "app.js", "quran.json", "manifest.webmanifest", "fonts/figtree.woff2", "fonts/reem-kufi.woff2", "fonts/amiri-quran.woff2", "icons/180.png", "icons/192.png", "icons/512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mon-coran-')&&x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(VERSION).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});
