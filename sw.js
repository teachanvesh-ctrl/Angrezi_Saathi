// Angrezi Saathi service worker — offline support
const CACHE = "angrezi-saathi-v1-ac7c3a23";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./icons/apple-touch-icon.png"];
self.addEventListener("install", e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())); });
self.addEventListener("activate", e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k !== CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener("fetch", e=>{
  const req = e.request; if(req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  // Pages: network first (so GitHub updates arrive), cache when offline
  if(req.mode === "navigate"){
    e.respondWith(fetch(req).then(r=>{ const c = r.clone(); caches.open(CACHE).then(x=>x.put("./index.html", c)); return r; }).catch(()=>caches.match("./index.html")));
    return;
  }
  e.respondWith(caches.match(req).then(m=>m || fetch(req).then(r=>{ const c = r.clone(); caches.open(CACHE).then(x=>x.put(req, c)); return r; })));
});
