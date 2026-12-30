// foto de un ataque o peligro: node at.js
const {chromium}=require('playwright');
const L=[['ovni','platillos',0,30000,1.6],['helio','corona',2,60000,1.8],['mancha','centellas',3,60000,2.4],['dragon','aliento',0,6000,2.6],['arana','telabaila',0,38000,2],['coloso','juguetes',4,60000,1.8],['abismo','rocas',11,60000,2],['cabezudo','escobazo',0,6000,1.8],['ballena','coletazo',10,60000,1.7],
 ['pel','viento',1,20000,1.2],['pel','franja',3,20000,2],['pel','lluvia',5,20000,2.3],['pel','oscuro',7,20000,2],['pel','franja',2,20000,2]];
(async()=>{const b=await chromium.launch({channel:'chrome',args:['--no-sandbox']});const p=await b.newPage({viewport:{width:390,height:780},locale:'es-ES'});p.on('pageerror',e=>console.log('ERR',e.message,e.stack.slice(0,300)));
const only=process.argv[2]?process.argv[2].split(',').map(Number):L.map((_,i)=>i);await p.goto('file://'+require('path').resolve('test.html'));await p.waitForTimeout(700);const F=[];
for(const i of only){const[k,a,w,d,t]=L[i];await p.evaluate(([k,a,w,d])=>{const {G}=T_;document.getElementById('title').hidden=true;const S=T_.S;S.flights=50;S.rgd=E_('dkey()');S.world=w;S.ww=S.ww.map((v,i)=>i<w?1:0);S.ship=w?9:w===0&&d>20000?3:22;S.lv={motor:3,tank:3,hull:5,mag:3};G.mode='hangar';T_.hangar();T_.launch();G.tb=0;G.d=d;G.v=200;G.ents=[];G.nSec=9e9;G.nCan=9e9;G.t=20;G.evq=[];G.hp=9;G.fuel=60;
 if(k!=='pel'){G.evq=[{d:d-10,k}]}else{G.plT=0;E_('PEL')[w]=[[a,...E_('PEL')[w][0].filter(x=>!['viento','franja','lluvia','oscuro'].includes(x))],'','']}},[k,a,w,d]);
 if(k!=='pel'){await p.waitForTimeout(1700);await p.evaluate(a=>{const e=T_.G.ev;e.bm=[];e.wl=[];e.tm=[];e.q=a;e.last=a;T_.ATK[a](e,1)},a)}
 await p.waitForTimeout(t*1000);await p.evaluate(()=>{T_.G.inv=0});const f='pruebas/salida/at'+i+'.png';await p.screenshot({path:f});F.push(f)}
console.log(F.join(' '));await b.close()})()
