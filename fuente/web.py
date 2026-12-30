import json,re,hashlib,os
OUT=os.environ.get('SALIDA','web')
from min import minify
s=open('out/index.html').read()
s=re.sub(r'<meta name="claude:search"[^>]*>\n?','',s)
desc='Empiezas en una caja de cartón y acabas más allá de los agujeros negros. 26 naves, 14 destinos y 19 jefes.'
s=s.replace('<title>Far Out</title>',f'<title>Far Out</title>\n<meta name="description" content="{desc}">\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" href="/favicon.ico" sizes="48x48">\n<link rel="icon" type="image/png" sizes="192x192" href="iconos/icono-192.png">\n<link rel="apple-touch-icon" sizes="180x180" href="iconos/icono-180.png">\n<meta property="og:title" content="Far Out">\n<meta property="og:description" content="{desc}">\n<meta property="og:type" content="website">\n<meta property="og:image" content="https://far-out-zeta.vercel.app/iconos/icono-512.png">\n<meta name="robots" content="noindex">',1)
assert 'manifest.webmanifest' in s
s=s.replace('</body>','<script>if("serviceWorker"in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(()=>{});if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})</script>\n</body>',1)
s=minify(s)
open(OUT+'/index.html','w',newline='\n').write(s)
v=hashlib.sha1(s.encode()).hexdigest()[:10]
open(OUT+'/sw.js','w',newline='\n').write("""const V="farout-%s",BASE=["./","manifest.webmanifest","iconos/icono-192.png","iconos/icono-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
/* primero la red, para tener siempre la ultima version; si tarda mas de 4 s o no hay conexion, la copia guardada */
const red=(q,ms)=>new Promise((si,no)=>{const t=setTimeout(no,ms);fetch(q).then(r=>{clearTimeout(t);si(r)},e=>{clearTimeout(t);no(e)})});
self.addEventListener("fetch",e=>{const q=e.request,u=new URL(q.url);if(q.method!=="GET"||u.origin!==self.location.origin||u.pathname.startsWith("/api/")||u.pathname.startsWith("/.well-known/"))return;
const copia=()=>caches.match(q,{ignoreSearch:true}).then(r=>r||(q.mode==="navigate"?caches.match("./"):undefined));
e.respondWith((async()=>{const c=await copia();try{const r=await red(q,c?4000:60000);if(r.ok&&!u.pathname.startsWith("/capturas/")){const z=r.clone();caches.open(V).then(k=>k.put(q.mode==="navigate"&&u.pathname==="/"?"./":q,z))}return r}catch(x){return c||Response.error()}})())});
"""%v)
TAM=[48,72,96,128,144,152,167,180,192,256,384,512,1024]
ic=[{"src":f"iconos/icono-{n}.png","sizes":f"{n}x{n}","type":"image/png","purpose":"any"} for n in TAM]+[{"src":f"iconos/mascara-{n}.png","sizes":f"{n}x{n}","type":"image/png","purpose":"maskable"} for n in(192,384,512,1024)]+[{"src":"iconos/mono-512.png","sizes":"512x512","type":"image/png","purpose":"monochrome"}]
cap=[("telefono-1","1080x1920","narrow","El taller: cuatro mejoras para cada nave"),("telefono-2","1080x1920","narrow","Esquiva y recoge monedas"),("telefono-4","1080x1920","narrow","Jefes con ataques propios"),("telefono-6","1080x1920","narrow","De camino a Saturno"),("telefono-7","1080x1920","narrow","El agujero negro del centro de la galaxia"),("pc-1","1920x1080","wide","El taller en pantalla grande"),("pc-2","1920x1080","wide","Un vuelo en pantalla grande")]
json.dump({"id":"/","name":"Far Out","short_name":"Far Out","description":desc,"lang":"es","dir":"ltr","start_url":"/","scope":"/","display":"fullscreen","display_override":["fullscreen","standalone"],"orientation":"portrait","background_color":"#0a1550","theme_color":"#1b4793","categories":["games","entertainment"],"prefer_related_applications":False,"launch_handler":{"client_mode":"focus-existing"},"icons":ic,"screenshots":[{"src":f"capturas/{a}.jpg","sizes":b,"type":"image/jpeg","form_factor":c,"label":d} for a,b,c,d in cap],"shortcuts":[{"name":"Reto del día","short_name":"Reto","description":"La prueba de hoy","url":"/?ir=reto","icons":[{"src":"iconos/icono-192.png","sizes":"192x192","type":"image/png"}]}]},open(OUT+'/manifest.webmanifest','w',newline='\n'),ensure_ascii=False,indent=1)
print(len(s),v)
open('out/artifact.html','w',newline='\n').write(minify(open('out/index.html').read()))
