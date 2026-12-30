const V="farout-99756b6f50",BASE=["./","manifest.webmanifest","iconos/icono-192.png","iconos/icono-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
/* primero la red, para tener siempre la ultima version; si tarda mas de 4 s o no hay conexion, la copia guardada */
const red=(q,ms)=>new Promise((si,no)=>{const t=setTimeout(no,ms);fetch(q).then(r=>{clearTimeout(t);si(r)},e=>{clearTimeout(t);no(e)})});
self.addEventListener("fetch",e=>{const q=e.request,u=new URL(q.url);if(q.method!=="GET"||u.origin!==self.location.origin||u.pathname.startsWith("/api/")||u.pathname.startsWith("/.well-known/"))return;
const copia=()=>caches.match(q,{ignoreSearch:true}).then(r=>r||(q.mode==="navigate"?caches.match("./"):undefined));
e.respondWith((async()=>{const c=await copia();try{const r=await red(q,c?4000:60000);if(r.ok&&!u.pathname.startsWith("/capturas/")){const z=r.clone();caches.open(V).then(k=>k.put(q.mode==="navigate"&&u.pathname==="/"?"./":q,z))}return r}catch(x){return c||Response.error()}})())});
