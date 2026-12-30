/* ==================== guardado: en el navegador y, si se puede, copia en la cuenta ==================== */
const bestD=()=>S.wb[S.world];
let ref=null,busy=false,dirty=false,remote=null,cloudSt=0,savedAt=0;        // cloudSt: 0 buscando · 1 con copia en la cuenta · 2 solo en este navegador
/* cuál va por delante: primero si se borró y empezó de cero, luego la nave y sus piezas, los vuelos y la hora */
const avance=s=>(POS[s.ship]||0)*1000+CATS.reduce((a,k)=>a+s.lv[k],0), newer=(a,b)=>a.gen-b.gen||avance(a)-avance(b)||a.flights-b.flights||a.t-b.t;
/* juntar dos partidas del mismo jugador: manda la que va por delante, y de la otra se rescatan récords, destinos, jefes y ropa */
function mezcla(a,b){const[m,o]=newer(a,b)>=0?[a,b]:[b,a],r=fix(JSON.parse(JSON.stringify(m)));if(a.gen!==b.gen)return r;for(const k of['wb','bs','zv'])r[k]=r[k].map((v,i)=>Math.max(v,o[k][i]||0));r.ww=r.ww.map((v,i)=>v||o.ww[i]||0);r.flights=Math.max(r.flights,o.flights);r.wt=r.wt.map((v,i)=>v&&o.wt[i]?Math.min(v,o.wt[i]):v||o.wt[i]||0);for(const k of['plo','eso','coo','pco'])r[k]|=o[k];r.fo=[...new Set([...r.fo,...o.fo])];r.et=Math.max(r.et,o.et);if(o.rg>r.rg||o.rgd>r.rgd){r.rg=Math.max(r.rg,o.rg);r.rgd=o.rgd>r.rgd?o.rgd:r.rgd;r.bo=o.bo}if(o.day.d>r.day.d||o.day.d===r.day.d&&o.day.m>r.day.m)r.day={...o.day};for(const k in r.st)if(k!=='from')r.st[k]=Math.max(r.st[k],o.st[k]||0);return r}
const igual=(a,b)=>JSON.stringify({...a,t:0,pending:0,pt:0,pa:0})===JSON.stringify({...b,t:0,pending:0,pt:0,pa:0});
let localOK=true;const keep=()=>{if(real)return;try{localStorage.setItem(KEY,JSON.stringify(S));localOK=true}catch(e){localOK=false}};
function save(){if(real)return;S.t=Date.now();keep();dirty=true;push();enlD=1;enlSube()}
async function push(){if(!ref||busy||!dirty)return;busy=true;dirty=false;let wait=400;try{await ref.set(JSON.parse(JSON.stringify(real||S)));cloudSt=1;savedAt=Date.now()}catch(e){dirty=true;wait=6000}busy=false;if(dirty)setTimeout(push,wait)}
function adopt(){if(!remote||real||G.mode!=='hangar'&&G.mode!=='title')return 0;const r=mezcla(remote,S),va=newer(remote,S)>0;remote=null;if(igual(r,S))return 0;const m=[S.mus,S.sfx,S.vib,S.pending,S.pt,S.pa];S=r;[S.mus,S.sfx,S.vib,S.pending,S.pt,S.pa]=m;keep();evoKey='';mapK=-1;crewK=-1;if(G.mode!=='title'&&!SHUT())hangar(va&&enl?{t:'Partida al día',s:'Sigues donde lo dejaste en el otro aparato.'}:undefined);return 1}
/* no se recarga el taller si hay una hoja abierta encima */
const SHUT=()=>[...document.querySelectorAll('.sheet')].some(e=>!e.hidden&&e.id!=='mov');
const nap=ms=>new Promise(r=>setTimeout(r,ms));
async function cloud(){
  try{for(let i=0;i<40&&!(window.claude&&window.claude.use);i++)await nap(500);if(!(window.claude&&window.claude.use)){cloudSt=2;return}
    let db=null,user=null;for(let i=0;i<4&&!(db&&user);i++){if(i)await nap(4000*i);[db,user]=await Promise.all([claude.use('db'),claude.use('user')])}if(!db||!user){cloudSt=2;return}
    let id='';for(let i=0;i<5&&!id;i++){if(i)await nap(3000);try{id=await user.id()}catch(e){}}if(!id){cloudSt=2;return}
    const r=db.doc('data/users/'+id+'/save');let s=null;
    for(let i=0;i<6;i++){if(i)await nap(2500*i);try{const q=await r.get();if(q.exists||!(q.metadata&&q.metadata.fromCache)){s=q;break}}catch(e){}}   // «no existe» sacado de la caché no vale: se vuelve a preguntar
    if(!s){cloudSt=2;setTimeout(cloud,45000);return}
    if(s.exists)remote=fix(JSON.parse(JSON.stringify(s.data())));const mine=!remote||newer(real||S,remote)>0;ref=r;cloudSt=1;adopt();if(mine&&(real||S).t){dirty=true;push()}
  }catch(e){cloudSt=2}
}
/* --- llevarse la partida: un código de texto que se copia y se pega en otro navegador --- */
const b64=s=>btoa(String.fromCharCode(...new TextEncoder().encode(s))), un64=s=>new TextDecoder().decode(Uint8Array.from(atob(s),q=>q.charCodeAt(0)));
const sum=s=>{let h=7;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h.toString(36)};
async function zip(s){try{const r=new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('deflate-raw')));const a=new Uint8Array(await r.arrayBuffer());return'z'+btoa(String.fromCharCode(...a))}catch(e){return'p'+b64(s)}}
async function unzip(s){if(s[0]==='p')return un64(s.slice(1));const a=Uint8Array.from(atob(s.slice(1)),q=>q.charCodeAt(0));return await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text()}
async function codeOut(){const z=await zip(JSON.stringify(real||S));return'FAROUT.'+sum(z)+'.'+z}
async function codeIn(t){const m=/FAROUT\.([0-9a-z]+)\.([A-Za-z0-9+/=]+)/.exec(String(t).replace(/\s+/g,''));if(!m)throw 0;if(sum(m[2])!==m[1])throw 1;const o=JSON.parse(await unzip(m[2]));if(!o||typeof o.flights!=='number')throw 0;return fix(o)}

/* --- la misma partida en varios aparatos --- un código de doce letras y un rincón en el servidor del juego. La copia de aquí no se quita nunca: sin conexión se juega igual y se junta después */
const ENK='rumbo-enlace', A32='0123456789ABCDEFGHJKMNPQRSTVWXYZ', limpio=t=>String(t).toUpperCase().replace(/O/g,'0').replace(/[IL]/g,'1').replace(/[^0-9A-Z]/g,'');
let enl=null,enlOk=0,enlB=0,enlD=0,enlU=0,enlT=0,enlE=0;                    // enl: {c: código, v: versión que hay en el servidor, t: última vez}
try{const q=JSON.parse(localStorage.getItem(ENK));if(q&&/^[0-9A-Z]{12}$/.test(q.c))enl={c:q.c,v:+q.v||0,t:+q.t||0}}catch(e){}
const enlKeep=()=>{try{enl?localStorage.setItem(ENK,JSON.stringify(enl)):localStorage.removeItem(ENK)}catch(e){}};
const enlPide=async b=>{const r=await fetch('api/partida',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b),keepalive:true});return[r.status,await r.json().catch(()=>({}))]};
/* el código corto: seis letras que duran quince minutos */
const pasePide=async b=>{const r=await fetch('api/pase',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)});return[r.status,await r.json().catch(()=>({}))]};
/* la primera vez pregunta si el servidor está en marcha; dentro de Claude no hace falta, porque ya hay copia en la cuenta */
async function enlHay(){if(enlOk||!/^https:|^http:\/\/localhost/.test(location.href)||window.claude)return enlOk;try{const r=await fetch('api/partida',{cache:'no-store'});enlOk=r.ok&&(await r.json()).listo?1:2}catch(e){enlOk=0}return enlOk}
/* sube la partida: como mucho cada 20 s, y siempre al salir. Si otro aparato ha guardado entretanto, se juntan y se vuelve a subir */
async function enlSube(f){if(!enl||real||!f&&!enlD)return;if(enlB){enlD=1;return}const w=20000-(Date.now()-enlU);if(!f&&w>0){clearTimeout(enlT);enlT=setTimeout(enlSube,w+50);return}
  enlB=1;enlD=0;enlU=Date.now();try{for(let i=0;i<4;i++){const[s,o]=await enlPide({c:enl.c,v:enl.v,s:{...S,pending:0,pt:0,pa:0}});if(s===200){enl.v=o.v;enl.t=Date.now();enlE=0;enlKeep();break}if(s!==409)throw s;enl.v=o.v;remote=fix(o.s);if(G.mode!=='hangar'&&G.mode!=='title'){enlD=1;break}adopt()}}catch(e){enlE=1;enlD=1;enlT=setTimeout(enlSube,60000)}enlB=0;enlPinta()}
/* mira si el otro aparato ha avanzado */
async function enlBaja(){if(!enl||real||enlB||document.hidden)return;enlB=1;let sube=0;try{const[s,o]=await enlPide({c:enl.c});if(s===404){enl.v=0;sube=1}else if(s===200){enlE=0;enl.t=Date.now();const otra=o.v!==enl.v;enl.v=o.v;if(otra){remote=fix(o.s);adopt()}sube=enlD||!remote&&!igual(fix(o.s),S)}else throw s;enlKeep()}catch(e){enlE=1}enlB=0;if(sube){enlD=1;enlSube(1)}enlPinta()}
/* unirse: trae la del código, y si aquí había otra, se queda la que va por delante con lo mejor de las dos */
async function enlUne(c){const[s,o]=await enlPide({c});if(s!==200)throw s;return{v:o.v,s:fix(o.s)}}
addEventListener('online',()=>enlBaja());setInterval(()=>{if(G.mode==='hangar')enlBaja()},60000);
