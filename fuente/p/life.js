/* ==================== misiones, reto del día, cuaderno de viaje ==================== */
const AVG=[];[110,230,450,700,1200,1700,2300,2900,3700,4500,5500,7000,9000,12000,15000,16500,18500,40000,130000,230000,400000,700000,1500000,2300000,3100000,4200000].forEach((v,i)=>AVG[ORDER[i]]=v);          // monedas de un vuelo normal con cada nave: de aquí salen los premios
const r5=n=>n<100?Math.round(n/5)*5:n<2000?Math.round(n/10)*10:Math.round(n/100)*100;
/* k: contador · c: se acumula entre vuelos · g: metas por nivel (o función) · q: 0 fácil, 1 normal, 2 difícil · s: nombre corto para el aviso en vuelo · ok: cuándo puede salir. El orden no se toca: va en la partida guardada */
const lowMark=(a,b)=>{const B=S.wb[0]||1e3,L=WORLDS[0].marks.filter(m=>m.d>B*a&&m.d<=B*b);return(L.length?L[Math.floor(Math.random()*L.length)]:WORLDS[0].marks.find(m=>m.d>B*a)||WORLDS[0].marks[14]).d}, markA=d=>(WORLDS[0].marks.find(m=>Math.abs(m.d-d)<1)||SITIOS.find(m=>Math.abs(m.d-d)<1)||WORLDS[0].marks[0]).a;
const MIS=[
  {k:'rows',q:1,s:'Filas',t:n=>n===1?'Completa una fila de monedas':`Completa ${n} filas de monedas en un vuelo`,g:[2,3,4,6,8]},
  {k:'near',q:1,s:'Rozando',t:n=>`Pasa rozando ${n} cosas en un vuelo`,g:[3,4,6,8,10]},
  {k:'combo',q:2,s:'Racha',t:n=>`Consigue una racha ×${n}`,g:[3,4,5]},
  {k:'big',q:0,s:'Monedas grandes',c:1,t:n=>`Recoge ${n} monedas grandes`,g:[4,7,11,16,22]},
  {k:'clean',q:1,t:n=>`Vuela ${n} segundos sin un golpe`,g:l=>Math.round(Math.round(SH().t[0]*.75)+Math.min(l,4)*2)},
  {k:'smash',q:2,s:'Con el turbo',c:1,t:n=>`Rompe ${n} cosas con el turbo`,g:[3,5,8,12,16],ok:()=>tier()>2},
  {k:'can',q:0,s:'Bidones',c:1,t:n=>`Coge ${n} bidones`,g:[2,3,5,7,10],ok:()=>tier()>0},
  {k:'coins',q:1,t:n=>`Gana ${fmt(n)} monedas en un vuelo`,g:()=>r5(AVG[S.ship]*(.85+pieces()*.04))},
  {k:'fly',q:0,c:1,t:n=>`Haz ${n} vuelos`,g:[3,4,5]},
  {k:'buy',q:0,c:1,t:n=>n===1?'Monta una pieza en la nave':`Monta ${n} piezas en la nave`,g:[1,2,3],ok:()=>pieces()<16},
  {k:'place',q:2,t:()=>'Llega a un lugar nuevo del cuaderno',g:[1],ok:()=>W().marks.some(m=>m.d>bestD())},
  {k:'ovni',q:2,t:()=>'Derriba el ovni nodriza',g:[1],ok:()=>!S.world&&(!CEIL[S.ship]||CEIL[S.ship]>34000)},
  {k:'storm',q:2,t:()=>'Cruza una tormenta solar sin un golpe',g:[1],ok:()=>S.ww[0]&&tier()>6&&S.world<2},
  {k:'trick',q:1,s:'Esquivas',c:1,t:n=>`Quítate de encima ${n} peligros con acrobacias`,g:[2,4,6,9,13],ok:()=>!!TRK[S.ship]},
  {k:'turbo',q:0,s:'Turbos',c:1,t:n=>n===1?'Coge un turbo':`Coge ${n} turbos`,g:[1,2,3,4],ok:()=>tier()>2},
  {k:'top',q:1,km:1,t:n=>`Sube hasta ${markA(n)}`,g:()=>lowMark(.55,1),ok:()=>!S.ww[0]&&S.wb[0]>600},
  {k:'ctop',q:2,km:1,t:n=>`Sube hasta ${markA(n)} sin un golpe`,g:()=>lowMark(.3,.8),ok:()=>!S.ww[0]&&S.wb[0]>2500},
  {k:'boss',q:2,s:'Jefes',c:1,t:n=>n===1?'Vence a un jefe':`Vence a ${n} jefes`,g:[1,1,1,2,2],ok:()=>S.flights>3},
  {k:'ray',q:1,s:'Ataques esquivados',c:1,t:n=>`Esquiva ${n} ataques de jefes`,g:[4,6,8,10],ok:()=>S.flights>3},
  {k:'cn',q:0,s:'Monedas',c:1,t:n=>`Recoge ${n} monedas sueltas`,g:l=>[60,110,170,240][Math.min(l,3)]+Math.round(tier())*10},
  {k:'last',q:0,t:()=>'Supera tu último vuelo',g:[1],ok:()=>S.flights>1},
  {k:'nube',q:2,t:()=>'Vence al Nubarrón',g:[1],ok:()=>S.flights>5&&(CEIL[S.ship]||0)>16100&&!S.world},
  {k:'foto',q:1,x:1,t:n=>`Haz una foto ${siteDe(n)}`,g:()=>siteGoal('foto'),ok:()=>S.flights>3&&!!siteGoal('foto')},
  {k:'mu',q:1,s:'Muestras',c:1,t:n=>`Recoge ${n} muestras`,g:[3,5,8,12],ok:()=>S.flights>2},
  {k:'paq',q:2,x:1,t:n=>`Lleva un paquete ${al(siteOf(n)?siteOf(n).m.a:'')}`,g:()=>siteGoal('paq'),ok:()=>S.flights>4&&!!siteGoal('paq')},
  {k:'pu',q:0,s:'Ayudas',c:1,t:n=>`Coge ${n} ayudas: imán, escudo o ×2`,g:[2,3,5,7]}];
/* sitios para fotos y paquetes: los que se ven al pasar, a tu alcance pero no a la puerta de casa */
const siteName={concorde:'un Concorde',record:'el globo del récord',capsula:'el salto de Baumgartner',gps:'un satélite GPS',geo:'un satélite de la tele'}, PQ={has:b=>b==='iss'||!!TALL[b]};
const siteDe=n=>{const q=siteOf(n);return q?al(siteName[q.m.b]||q.m.a):''};
const siteGoal=k=>{const w=S.world,b=S.wb[w]||0,L=W().marks.map((m,i)=>[m,i]).filter(([m])=>m.b&&m.d>500&&m.d<=b*.96&&(k==='foto'||w||PQ.has(m.b)));if(!L.length)return 0;const F=L.slice(-5),q=F[Math.floor(Math.random()*F.length)];return w*100+q[1]+1};
/* quién encarga cada cosa y qué dice. [cara, frase] */
const WHO={rows:[5,'Una fila a medias suena desafinada.'],near:[1,'Cuanto más cerca, mejor.'],combo:[5,'Que no pare la música.'],big:[2,'Las gordas, para mí.'],clean:[4,'Sin una abolladura, por favor.'],smash:[3,'Prueba de resistencia. Tú eres la prueba.'],can:[0,'En el taller hace falta de todo.'],coins:[2,'El pasto no se paga solo.'],fly:[0,'A volar se aprende volando.'],buy:[0,'Esa nave me está pidiendo una pieza.'],place:[4,'En mi mapa ahí hay un hueco.'],ovni:[6,'Es mi cuñado. Dale con ganas.'],storm:[3,'Necesito datos. Y que vuelvas.'],trick:[1,'Sin acrobacias no hay aplausos.'],turbo:[1,'A fondo. Siempre a fondo.'],top:[4,'Quiero saber qué se ve desde ahí.'],ctop:[7,'Limpio y a la primera, cadete.'],boss:[7,'Alguien tiene que hacerlo, cadete.'],ray:[6,'Tranquilo, apuntan fatal.'],cn:[2,'Moneda a moneda se compra un prado.'],last:[7,'Solo se compite con uno mismo.'],nube:[5,'Me mojó la gaita. Es personal.'],foto:[4,'Para el álbum. Que salga centrado.'],mu:[3,'Es para el laboratorio. No lo pruebes.'],paq:[9,'Frágil. No lo agites, no lo golpees.'],pu:[0,'Pruébalos, a ver si aguantan.']};
/* los encargos de sitios solo valen en el viaje en el que se pidieron */
function misFix(){if(real)return;for(let i=0;i<3;i++){const s=slot(i);if(s.m.x&&!s.done){const q=siteOf(s.goal);if(!q||q.w!==S.world)newMis(i,s.id)}}}
/* rangos: se suben cerrando tandas, y cada uno deja una ventaja para siempre */
const RANK=[[0,'Novato',''],[2,'Aprendiz','Un 5 % más de monedas'],[5,'Piloto','Escudo al despegar: aguanta el primer golpe'],[9,'Veterano','El imán llega un 20 % más lejos'],[14,'Capitán','Las acrobacias se recargan un 25 % antes'],[20,'Comandante','Los turbos duran un segundo más'],[28,'Leyenda','Aguantas un golpe más']];
function rank(){let i=0;while(RANK[i+1]&&S.ms.set>=RANK[i+1][0])i++;return i}
function perk(i){return !G.ch&&rank()>=i}
const FQ=[.11,.18,.3], QN=['Fácil','Normal','Difícil'];
const slot=i=>{const a=S.ms.a,m=MIS[a[i*4]]||MIS[0];return{m,id:a[i*4],goal:a[i*4+1],prog:a[i*4+2],rew:Math.round((a[i*4+3]||r5(AVG[S.ship]*FQ[m.q]))),done:!!S.ms.dn[i]}};
function newMis(i,not=-1){const used=[0,1,2].filter(j=>j!==i).map(j=>S.ms.a[j*4]);let ids=MIS.map((m,k)=>k).filter(k=>MIS[k].q===i&&k!==not&&!used.includes(k)&&(!MIS[k].ok||MIS[k].ok()));if(!ids.length)ids=MIS.map((m,k)=>k).filter(k=>MIS[k].q<2&&k!==not&&!used.includes(k)&&(!MIS[k].ok||MIS[k].ok()));const id=ids[Math.floor(Math.random()*ids.length)],m=MIS[id],l=S.ms.l[id]||0;
  S.ms.a.splice(i*4,4,id,typeof m.g==='function'?m.g(l):m.g[Math.min(l,m.g.length-1)],0,r5(AVG[S.ship]*FQ[i]));S.ms.dn[i]=0}
function newSet(){const old=[0,1,2].map(i=>S.ms.a[i*4]);for(let i=0;i<3;i++)newMis(i,old[i]);S.ms.ch=0;S.ms.r=0}
const Q0=()=>({rows:0,near:0,big:0,smash:0,can:0,clean:0,cl:0,boss:0,ovni:0,nube:0,storm:0,place:0,buy:0,fly:0,trick:0,turbo:0,ray:0,cn:0,ct:0,mu:0,pu:0,ok:{}});
const misVal=(k,n)=>k==='foto'||k==='paq'?(G.q.ok[n]?n:0):k==='combo'?G.maxC:k==='coins'?G.coins:k==='top'?(S.world?0:G.top):k==='ctop'?(S.world?0:G.q.ct):k==='last'?(G.lt0>0&&G.top>G.lt0?1:0):G.q[k]||0;
const misNow=i=>{const s=slot(i);if(s.done)return s.goal;const fly=G.mode!=='hangar'&&G.q&&!G.mw[i];return Math.min(s.goal,(s.m.c?s.prog:0)+(fly?misVal(s.m.k,s.goal):0))};
/* cumplida: el premio va al vuelo en marcha (o a la hucha). Con las tres, cofre */
function misDone(i,air){const s=slot(i);if(s.done)return;if(air)G.coins+=s.rew;else{S.coins+=s.rew;S.st.coins+=s.rew}S.ms.n++;S.ms.dn[i]=1;S.ms.l[s.id]=(S.ms.l[s.id]||0)+1;G.mdn=(G.mdn||0)+1;const all=S.ms.dn.every(Boolean);if(all)S.ms.ch=1;save();
  note(all?'¡Tanda completa! Te espera un cofre':'Encargo cumplido',s.rew);Snd.mission();buzz('mission');if(G.mode==='fly')confetti(G.x,G.ry-30,all?40:16,260)}
function misStep(){if(real||!G.q)return;if(S.st.hits===G.hits0)G.q.ct=G.top;for(let i=0;i<3;i++){const s=slot(i);if(s.done||G.mw[i])continue;const n=misNow(i);if(n>=s.goal)misDone(i,1);else if(s.m.s&&n>(G.mp[i]||0)){if(G.mp[i]!==undefined&&n>0&&(s.goal<=12||Math.floor(n/s.goal*5)>Math.floor(G.mp[i]/s.goal*5)))progNote(`${s.m.s}: ${n} de ${s.goal}`);G.mp[i]=n}else if(G.mp[i]===undefined)G.mp[i]=n}}
function misEnd(){if(real||!G.q)return;for(let i=0;i<3;i++){const s=slot(i);if(s.done||G.mw[i])continue;const k=s.m.k;if(s.m.c){S.ms.a[i*4+2]=s.prog+(k==='fly'?1:G.q[k]||0);if(S.ms.a[i*4+2]>=s.goal)misDone(i,0)}else if(misNow(i)>=s.goal)misDone(i,0)}S.ms.r=0;G.mw=[0,0,0]}
function misBuy(){if(real)return;for(let i=0;i<3;i++){const s=slot(i);if(s.m.k==='buy'&&!s.done){S.ms.a[i*4+2]++;if(s.prog+1>=s.goal){misDone(i,0);if(S.ms.ch)setTimeout(chest,900)}}}}
let progT=0;function progNote(t){const e=$('mprog'),l=$('mlist');if(!l.hidden&&G.t<5.5){[...l.children].forEach((q,i)=>{const s=slot(i);q.classList.toggle('ok',!!s.done);q.lastElementChild.textContent=s.done?'Hecho':misTxt(s,misNow(i))});return}e.textContent=t;e.hidden=false;e.style.animation='none';void e.offsetWidth;e.style.animation='';clearTimeout(progT);progT=setTimeout(()=>e.hidden=true,1700)}
/* cofre de la tanda: monedas, y el rango nuevo si toca */
function chest(){if(!S.ms.ch||real||G.mode!=='hangar'||G.evo||!$('chest').hidden)return;$('chest').hidden=false;$('chest').className='layer';$('chh1').textContent=`Tanda ${S.ms.set+1} completada`;$('chp').textContent='Toca el cofre para abrirlo';$('chr').innerHTML='';$('chok').hidden=true;$('chbox').disabled=false;Snd.page()}
function chestOpen(){if($('chbox').disabled)return;$('chbox').disabled=true;$('chest').className='layer open';Snd.chest();buzz('evolve');
  const r0=rank(),p=r5(AVG[S.ship]*(.45+Math.random()*.3));S.ms.set++;S.ms.ch=0;S.coins+=p;S.st.coins+=p;const r=rank();newSet();save();
  setTimeout(()=>{$('chp').textContent='';$('chr').innerHTML=`<b class="cn"><span class="c"></span>+${fmt(p)}</b>${r>r0?`<b class="rk"><small>Rango nuevo</small>${RANK[r][1]}<small>${RANK[r][2]}</small></b>`:RANK[r+1]?`<span class="nx">${RANK[r+1][0]-S.ms.set===1?'Falta 1 tanda':`Faltan ${RANK[r+1][0]-S.ms.set} tandas`} para ${RANK[r+1][1]}</span>`:''}`;$('chok').hidden=false;if(r>r0)Snd.best();shop(p)},720)}

/* avisos pequeños, en cola, arriba del todo */
const noteQ=[];let noteT=0;
function note(t,coins){noteQ.push([t,coins]);if(!noteT)noteNext()}
function noteNext(){const n=noteQ.shift(),e=$('mnote');if(!n){noteT=0;e.hidden=true;return}e.innerHTML=`<span>${n[0]}</span>${n[1]?`<b><span class="c"></span>+${fmt(n[1])}</b>`:''}`;e.hidden=false;e.style.top=G.mode==='hangar'?$('wx').offsetTop+$('wx').offsetHeight+10+'px':'';e.style.animation='none';void e.offsetWidth;e.style.animation='';noteT=setTimeout(noteNext,noteQ.length?1700:2700)}

/* --- azar con semilla; el reto del día está en reto.js --- */
const dkey=(o=0)=>{const d=new Date();d.setDate(d.getDate()+o);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const mulb=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hash=s=>{let h=2166136261;for(const q of s)h=Math.imul(h^q.charCodeAt(0),16777619);return h>>>0};
const DSTART=[];[[[0,0],[0,900]],[[0,0],[0,2400]],[[0,0],[0,2600]],[[0,0],[0,3000]],[[0,1000],[0,4000]],[[0,1500],[0,5000]],[[0,2000],[0,6000]],[[0,2500],[0,7000]],[[0,3000],[0,8000]],[[0,3600],[0,9500]],[[0,4500],[0,10500]],[[0,6000],[0,12000]],[[0,7000],[0,14000]],[[0,9000],[0,20000]],[[0,11000],[0,22000]],[[0,14500],[0,26000]],[[0,21500],[1,1000]],[[0,28500],[0,36000]],[[1,2500],[1,19000]],[[2,2000],[3,12000]],[[3,2000],[4,12000]],[[4,2000],[5,14000]],[[6,2000],[7,12000]],[[8,2000],[9,13000]],[[9,2000],[10,16000]],[[11,2000],[12,12000]]].forEach((v,i)=>DSTART[ORDER[i]]=v);const MED=['','Bronce','Plata','Oro'];
/* --- cuaderno de viaje: cómo se nombra cada sitio y qué se apunta de él --- */
const BOOK=[[['la Torre Eiffel','Se inauguró en 1889 y fue la construcción más alta del mundo durante 41 años.'],['el Burj Khalifa','Está en Dubái, tiene 163 plantas y abrió en 2010.'],['Torrecerredo','La cima más alta de la cordillera Cantábrica, entre Asturias y León.'],['el Teide','El pico más alto de España. Medido desde el fondo del mar pasa de 7000 m.'],['el Everest','Hillary y Tenzing fueron los primeros en llegar arriba y volver, en 1953.'],['la altura del Concorde','Iba de París a Nueva York en unas tres horas y media. Dejó de volar en 2003.'],['el récord en globo','Vijaypat Singhania subió hasta aquí en 2005, desde Bombay.'],['el salto de Baumgartner','En 2012 se tiró desde aquí y rompió la barrera del sonido cayendo.'],['la línea de Kármán','Es una frontera por convenio: a partir de aquí se habla de espacio.'],['la Estación Espacial','Hay gente viviendo en ella sin interrupción desde noviembre de 2000.'],['el Sputnik 2','En 1957, Laika fue el primer animal en dar la vuelta a la Tierra.'],['los satélites GPS','Sus relojes adelantan 38 microsegundos al día, y hay que corregirlo.'],['la órbita geoestacionaria','Aquí se tarda un día en dar la vuelta. Por eso las parabólicas no se mueven.'],['la mitad del camino','Un avión de pasajeros tardaría nueve días en llegar hasta aquí.'],['el tirón de la Luna','Desde este punto, si te paras, caes hacia la Luna.']],
  [['el James Webb','Despegó el día de Navidad de 2021 y mira el universo en infrarrojo.'],['los 10 millones de km','Son 26 veces la distancia de la Tierra a la Luna.'],['la distancia de Venus','Ningún otro planeta se acerca tanto a la Tierra.'],['los 90 millones de km','Si llamas a casa, la respuesta tarda diez minutos.'],['la distancia del Sol','Su luz tarda 8 minutos y 20 segundos en llegar a la Tierra.'],['los 180 millones de km','Con este retraso nadie puede conducir un robot en directo. Los de Marte se apañan solos.']]];
WORLDS.forEach((w,i)=>w.marks.forEach((m,j)=>{if(BOOK[i]){m.a=BOOK[i][j][0];m.f=BOOK[i][j][1]}}));
const dist=x=>dist0(x)||(x<1?fmt(Math.max(1,x*1000))+' m':x<10?dec(x,1)+' km':x>=1e6?(x<1e8?dec(x/1e6,1):fmt(x/1e6))+' M km':fmt(x)+' km');
/* «Te han faltado…»: solo si de verdad ha sido por poco */
function missTxt(top,rec0){const w=W(),L=w.marks.map(m=>[m.d,m.a]);if(!w.inf)L.push([w.goal,w.n]);if(rec0>500&&rec0<w.goal)L.push([rec0,'batir tu récord']);const n=L.filter(m=>m[0]>top).sort((a,b)=>a[0]-b[0])[0];if(!n)return'';const g=n[0]-top;return g<Math.max(420,top*.1)?`Te han faltado ${dist(km(n[0])-km(top))} para ${n[1]}.`:''}
