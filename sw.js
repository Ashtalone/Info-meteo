const V="dbbc-hud-v4";
const FICHIERS=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FICHIERS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=="GET"||u.origin!==location.origin)return; /* la prévision en ligne passe directement par le réseau */
 e.respondWith(caches.match(r).then(c=>{
  const reseau=fetch(r).then(x=>{if(x&&x.ok)caches.open(V).then(k=>k.put(r,x.clone()));return x}).catch(()=>c);
  return c||reseau}))});
