/* ==================== reglas del juego ==================== */
const PW=390;                                    // ancho jugable, en unidades de juego
const WORLDS=[                                   // zonas: dónde acaban (unidades y km reales) y valor de la moneda. vis: equivalencia con el paisaje de fondo
 {goal:56000,km0:0,vis:[[0,0],[20500,3000],[27500,7000],[34000,13000],[43500,21000],[56000,30000]],zones:[
   {n:'Colinas',d:5500,km:2,coin:1},{n:'Nubes',d:20500,km:12,coin:2},{n:'Estratosfera',d:27500,km:50,coin:3},{n:'Borde del espacio',d:34000,km:400,coin:4},{n:'Órbita',d:43500,km:36000,coin:6},{n:'Camino a la Luna',d:56000,km:384400,coin:8}],
  marks:[[.33,'Torre Eiffel','330 m','Torre Eiffel'],[.828,'Burj Khalifa, el edificio más alto','828 m','Burj Khalifa'],[2.65,'Torrecerredo, Picos de Europa','2650 m','Torrecerredo'],[3.715,'Teide','3715 m','Teide'],[8.849,'Everest','8849 m','Everest'],
   [18,'El Concorde volaba aquí','18 km','Concorde'],[21,'Récord en globo de aire caliente','21 km','récord en globo'],[39,'Salto de Felix Baumgartner','39 km','salto de Baumgartner'],[100,'Línea de Kármán','100 km: aquí empieza el espacio','línea de Kármán'],
   [400,'Estación Espacial Internacional','400 km','Estación Espacial'],[1660,'Laika, en el Sputnik 2','1660 km','Sputnik 2'],[20200,'Satélites GPS','20.200 km','satélites GPS'],[35786,'Órbita geoestacionaria','35.786 km','35.786 km'],
   [192200,'Mitad de camino','192.200 km','mitad de camino'],[346000,'La Luna ya tira más que la Tierra','346.000 km','346.000 km']]},
 {goal:68000,km0:384400,vis:[[0,0],[68000,52000]],zones:[
   {n:'Órbita lunar',d:7700,km:450000,coin:10},{n:'Adiós a la Tierra',d:17500,km:2e6,coin:11},{n:'El vacío',d:29200,km:2e7,coin:12},{n:'Espacio profundo',d:42800,km:1e8,coin:13},{n:'Rumbo rojo',d:56400,km:1.9e8,coin:14},{n:'Llegada a Marte',d:68000,km:2.25e8,coin:16}],
  marks:[[1.5e6,'Telescopio James Webb','1,5 M km','James Webb'],[1e7,'La luz tarda 33 segundos','10 M km','10 M km'],[4e7,'Venus, cuando más se acerca','40 M km','40 M km'],[9e7,'La luz tarda 5 minutos','90 M km','90 M km'],
   [1.5e8,'Tan lejos como el Sol','150 M km','150 M km'],[1.8e8,'La luz tarda 10 minutos','180 M km','180 M km']]}];
/* v: velocidad [base, por nivel] · t: segundos de vuelo [base, por nivel] · hp: golpes por nivel · k: agilidad · foot: del centro al suelo · B: precio base · P: precio de construirla */
const SHIPS=[
 {n:'Globo',v:[128,9],t:[17,2.4],hp:[1,2,2,3,3,4],k:5.5,foot:47,B:56,P:0,hit:[[0,-26,22],[0,37,10]],focus:{motor:[0,18,18],tank:[0,-26,50],hull:[0,-24,44],mag:[0,52,38]},up:{
   motor:['Fuego','Subes más rápido',['Quemador de camping','Segunda llama','Boquilla de cobre','Quemador triple','Llama azul']],
   tank:['Aire','Vuelas más tiempo',['Globo un poco mayor','Globo mediano','Globo ancho','Globo grande','Globo gigante']],
   hull:['Tela','Aguantas más golpes',['Cenefa bordada','Cesta de mimbre','Gajos rojos','Cordones dorados','Tela de fiesta']],
   mag:['Recogida','Atrae las monedas',['Imán con cuerda','Imán más grande','Imán de altavoz','Imán dorado','Electroimán']]}},
 {n:'Dirigible',v:[180,10],t:[30,2.8],hp:[1,2,3,3,4,4],k:7.5,foot:60,B:170,P:760,hit:[[0,-46,17],[0,-12,22],[0,24,15]],focus:{motor:[0,14,50],tank:[0,16,38],hull:[0,-20,58],mag:[0,44,34]},up:{
   motor:['Hélices','Subes más rápido',['Hélice izquierda','Hélice derecha','Palas de metal','Motores rojos','Hélices dobles']],
   tank:['Helio','Vuelas más tiempo',['Bombonas pequeñas','Bombonas grandes','Casco más ancho','Bombonas doradas','Tela plateada']],
   hull:['Estructura','Aguantas más golpes',['Morro de acero','Cinchas de cuero','Costillas de aluminio','Aletas grandes','Góndola blindada']],
   mag:['Imán','Atrae las monedas',['Imán colgante','Imán grande','Imán de grúa','Imán dorado','Electroimán']]}},
 {n:'Cohete casero',v:[255,11],t:[40,2.9],hp:[2,3,3,4,4,5],k:10,foot:46,B:740,P:4200,hit:[[0,-36,10],[0,-10,14],[0,18,15]],focus:{motor:[0,28,38],tank:[-4,8,40],hull:[0,-14,42],mag:[0,14,38]},up:{
   motor:['Propulsión','Subes más rápido',['Embudo de cobre','Embudo grande','Dos extintores','Extintores grandes','Todo de acero']],
   tank:['Bidones','Vuelas más tiempo',['Otro bidón','Bidones pintados','Tercer bidón','Franja blanca','Bidones cromados']],
   hull:['Chapuzas','Aguantas más golpes',['Cinta americana','Aletas de surf','Remaches','Olla en el morro','Puerta de lavadora']],
   mag:['Imán','Atrae las monedas',['Imán de nevera','Imán de altavoz','Imán de desguace','Imán dorado','Electroimán']]}},
 {n:'Cohete',v:[368,12],t:[58,4],hp:[4,4,5,6,6,7],k:14,foot:42,B:2900,P:16000,hit:[[0,-40,9],[0,-14,15],[0,14,17]],focus:{motor:[0,24,44],tank:[0,4,40],hull:[0,-8,52],mag:[0,-28,42]},up:{
   motor:['Motor','Subes más rápido',['Tobera ancha','Dos aceleradores','Tres toberas','Aceleradores largos','Cuatro aceleradores']],
   tank:['Depósito','Vuelas más tiempo',['Cuerpo más largo','Franja y válvulas','Cuerpo extralargo','Depósitos esféricos','Etapa de hidrógeno']],
   hull:['Casco','Aguantas más golpes',['Aletas nuevas','Anillos de acero','Losetas térmicas','Punta reforzada','Blindaje completo']],
   mag:['Imán','Atrae las monedas',['Anillo magnético','Segundo anillo','Antena','Anillos brillantes','Campo magnético']]}},
 {n:'Manta orbital',v:[405,11],t:[66,4.6],hp:[4,5,5,6,7,8],k:16,foot:48,B:5600,P:31000,hit:[[0,-34,10],[0,-4,15],[-28,2,11],[28,2,11],[0,28,10]],focus:{motor:[0,34,42],tank:[0,14,48],hull:[0,-8,72],mag:[0,-22,72]},up:{
   motor:['Motores','Subes más rápido',['Tercer motor','Llama azul','Motores en las alas','Posquemador','Motor de plasma']],
   tank:['Energía','Vuelas más tiempo',['Células de energía','Cuerpo más largo','Paneles solares','Depósitos gemelos','Reactor']],
   hull:['Fuselaje','Aguantas más golpes',['Morro cerámico','Alas anchas','Bordes reforzados','Placas de titanio','Escudo de energía']],
   mag:['Campo','Atrae las monedas',['Emisor en el morro','Emisores en las alas','Aro magnético','Segundo aro','Rayo tractor']]}},
 {n:'Nave interplanetaria',v:[455,11],t:[58,5.2],hp:[6,7,8,9,10,12],k:16,foot:61,B:17000,P:78000,hit:[[0,-48,14],[0,-12,13],[0,24,13]],focus:{motor:[0,46,34],tank:[0,14,66],hull:[0,-26,58],mag:[0,-56,50]},up:{
   motor:['Iones','Subes más rápido',['Segundo motor iónico','Tercer motor iónico','Toberas de grafeno','Motor de fusión','Antimateria']],
   tank:['Energía','Vuelas más tiempo',['Tanques de xenón','Tanques grandes','Paneles solares','Paneles anchos','Reactor de fusión']],
   hull:['Estructura','Aguantas más golpes',['Escudo de hielo','Anillo rojo','Anillo ancho','Lámina de oro','Escudo de plasma']],
   mag:['Gravedad','Atrae las monedas',['Emisor','Emisores laterales','Emisores grandes','Emisores dorados','Ondas de gravedad']]}}];
const CATS=['motor','tank','hull','mag'],MAXL=5,CF={motor:1.05,tank:1.05,hull:.95,mag:.85};
const SH=()=>SHIPS[S.ship], pieces=()=>CATS.reduce((a,k)=>a+Math.min(5,S.lv[k]),0);
const cost=(k,l)=>{const n=SH().B*CF[k]*(l<5?1+.3*l:2.8*1.16**(l-5))*(1-Math.min(.3,fx('cost')))*(pos()>1?1.140:1),q=n<200?1:n<5e3?5:n<5e4?50:500;return Math.round(n/q)*q};
const vmax=()=>(SH().v[0]+SH().v[1]*effV(S.lv.motor))*(1+fx('spd')), tankS=()=>(SH().t[0]+SH().t[1]*eff(S.lv.tank))*(1+fx('fuel')), hpMax=()=>SH().hp[Math.min(5,S.lv.hull)]+Math.floor(Math.max(0,S.lv.hull-5)/3)+(perk(6)?1:0)+fx('hp'), magR=()=>(28+tier()*3+eff(S.lv.mag)*(13+tier()*.8))*(perk(3)?1.2:1)*(1+fx('mag'));
/* impulso de salida: cada pieza de motor te lanza un poco más lejos antes de empezar a gastar combustible */
const impulso=()=>Math.min(5,S.lv.motor)*(S.ship===21?.2:.24)+(fx('st')?3:0)+(S.ship===LAST?Math.max(0,S.lv.motor-5)*.08:0);
/* piezas de casco que no dan un golpe más: dan más rato a salvo después de cada golpe */
const soft=()=>{const h=SH().hp;let n=0;for(let i=1;i<=Math.min(5,S.lv.hull);i++)if(h[i]===h[i-1])n++;return n+Math.max(0,S.lv.hull-5)*.15};
const W=()=>WORLDS[S.world];
/* los decorados altos (mar de nubes, auroras, copos…) se pensaron para otra escala: zo la traduce a la de ahora */
const ZO=[[0,0],[5500,4000],[20500,14000],[27500,21000],[34000,29000],[43500,42000],[56000,56000]];
const zo=d=>{if(S.world)return d;let i=1;while(i<6&&d>ZO[i][0])i++;const a=ZO[i-1],b=ZO[i];return lerp(a[1],b[1],clamp((d-a[0])/(b[0]-a[0]),0,1))};
const zoneAt=(d,w=W())=>{const i=w.zones.findIndex(z=>d<z.d);return i<0?w.zones.length-1:i};
const vz=(d,w=W())=>{const v=w.vis;let i=1;while(i<v.length-1&&d>v[i][0])i++;const a=v[i-1],b=v[i];return lerp(a[1],b[1],clamp((d-a[0])/(b[0]-a[0]),0,1))};
function km(d,w=W()){                            // la distancia de juego crece lineal; los km, cada vez más deprisa
  if(d<=0)return w.km0;const N=w.zones.length-1;if(d>=w.goal)return w.zones[N].km;
  const i=zoneAt(d,w),b=w.zones[i];if(!i&&!w.km0)return b.km*(d/b.d)**1.15;
  const a=i?w.zones[i-1]:{d:0,km:w.km0};return a.km*(b.km/a.km)**((d-a.d)/(b.d-a.d))}
/* «384.400 km» escrito como toca en cada lengua */
const nk=s=>LG==='es'||!/^[\d.,]+ (M )?km$/.test(s)?s:s.replace(/[.,]/g,x=>x===','?LG==='en'?'.':',':{en:',',fr:'\u202f'}[LG]||'.');for(const w of WORLDS)if(w.end)w.end[1]=nk(w.end[1]);
for(const w of WORLDS)w.marks=w.marks.map(([k,t,s,n],mi)=>{let a=0,b=w.goal;for(let i=0;i<60;i++){const m=(a+b)/2;km(m,w)<k?a=m:b=m}const x=w.mk&&w.mk[mi];return{d:a,t,s:nk(s),n:nk(n),a:x?x[4]:'',f:x?x[5]:'',b:x?x[6]:''}});
/* idioma */
const LOCALE={es:'es-ES',en:'en-US',pt:'pt-BR',fr:'fr-FR',de:'de-DE',it:'it-IT'}[LG],DS=LG==='en'?'.':',',ART={es:/^(el|la|los|las) /,en:/^(the|an?) /i,pt:/^(os?|as?) /i,fr:/^(les? |la |l['’])/i,de:/^(der|die|das|den|dem) /i,it:/^(il |lo |la |i |gli |le |l['’])/i}[LG],lc=s=>LG==='de'?s:s.toLowerCase(),lc1=s=>LG==='de'?s:s[0].toLowerCase()+s.slice(1);
const fmt=n=>Math.round(n).toLocaleString(LOCALE), dec=(n,p)=>n.toFixed(p).replace('.',DS);
const dist0=k=>k>=1e12?(k/LY>=1e6?dec(k/LY/1e6,k/LY<1e8?1:0)+' M':k/LY<1?dec(k/LY,2):k/LY<100?dec(k/LY,1):fmt(k/LY))+' años luz':null;
const kmTxt=(d,w)=>{const k=km(d,w),L=dist0(k);return L?L:k<1?Math.round(k*1000)+' m':(k>=1e6?(k<1e8?dec(k/1e6,1):fmt(k/1e6))+' M':k<10?dec(k,1):fmt(k))+' km'};
const secs=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');

/* ==================== partida guardada ==================== */
const ST0=()=>({time:0,coins:0,near:0,rows:0,hits:0,streak:0,boss:0,acr:0,dodge:0,from:0});   // totales para la pantalla de estadísticas; from: vuelos hechos antes de empezar a contarlos
/* misiones: a = tres huecos de [cuál, meta, llevas, premio]; n = cumplidas; l = nivel de cada tipo; r = ya cambiaste una desde el último vuelo */
const MS0=()=>({a:[9,1,0,30, 0,1,0,40, 2,2,0,60],dn:[0,0,0],ch:0,set:0,n:0,l:Array(32).fill(0),r:0});
const nums=(o,f)=>f.map((v,i)=>{const n=+(o||[])[i];return Number.isFinite(n)?n:v});
const MAPK=['','esp','eur','ame','asi','des','ant'], mapaV=()=>MAPK[S.mp|0]||'';
const KEY='rumbo-luna-1', FRESH=()=>({ver:3,et:0,rg:0,rgd:'',bo:0,fo:[],mp:0,tv:-1,gen:0,coins:0,ship:21,lv:{motor:0,tank:0,hull:0,mag:0},best:0,flights:0,won:0,bestT:0,world:0,best2:0,won2:0,bestT2:0,mus:true,sfx:true,vib:true,pending:0,pt:0,pa:0,st:ST0(),ms:MS0(),bs:Array(19).fill(0),lt:0,wb:Array(14).fill(0),ww:Array(14).fill(0),wt:Array(14).fill(0),mj:[],mq:[0,0,0,0],bq:0,ju:3,jl:0,day:{d:'',m:0,b:0,s:0},zv:Array(84).fill(0),pl:0,plo:1,es:0,eso:1,cA:0,cB:0,cP:0,cC:0,co:0,coo:0,pco:0,ct:'',cz:1,t:0,km:3,df:0});
let S=FRESH(), real=null;                       // real: tu partida, aparcada mientras juegas en el modo de pruebas
let fleetMsg='';
/* las naves con su artículo, en minúscula: para meterlas en mitad de una frase */
const SA=['el globo','el dirigible','el cohete casero','el cohete','la manta orbital','la nave interplanetaria','el autogiro','el biplano','el avión cohete','la vela solar','el crucero de fusión','la nave de curvatura','el paramotor','el reactor','el transbordador','el remolcador nuclear','la medusa','el fénix','la silla con globos','la mochila a reacción','el platillo','la caja de cartón','la avioneta','el hidroavión','el caza de hélice','el supersónico'];
const fix=o=>{const f=FRESH();if(!o||typeof o!=='object')return f;for(const k in f)if(typeof o[k]===typeof f[k]&&k!=='lv'&&typeof f[k]!=='object'&&k!=='ver')f[k]=o[k];
  const ms=o.ms||{};f.ms={a:nums(ms.a,f.ms.a),dn:nums(ms.dn,f.ms.dn),ch:ms.ch?1:0,set:ms.set===undefined?Math.floor((+ms.n||0)/3):+ms.set||0,n:+ms.n||0,l:nums(ms.l,f.ms.l),r:ms.r?1:0};f.bs=nums(o.bs,f.bs);f.wb=nums(o.wb,f.wb);f.ww=nums(o.ww,f.ww);f.wt=nums(o.wt,f.wt);f.bq=clamp(f.bq|0,0,40);if(o.mj===undefined)mjVieja(f,o);else{f.mj=mjFix(o.mj);f.mq=nums(o.mq,f.mq).map(v=>clamp(v|0,0,3))}
  /* cambió el orden de la flota: cada partida sigue a la misma altura del camino, y las herencias que te debían, también */
  if((o.km|0)<3){const v=o.km|0,A=[...(v<2?[]:[21]),0,18,19,12,1,6,7,13,2,8,14,3,4,5,9,15,10,16,20,11,17],a=clamp(Math.floor(o.ship)||0,0,21),n={18:0,12:19,6:7,7:22,2:13,14:3,3:14}[a]??a,owe=0;f.km=3;if(o.flights>0||o.ship>0){f.ship=n;if(n!==a)fleetMsg=`La flota tiene orden nuevo: ${SA[a]} ahora es ${SA[n]}, con las mismas piezas.`}}f.df=clamp(+f.df||0,-1,1);
  if(!o.wb){f.wb[0]=f.best;f.wb[1]=f.best2;f.ww[0]=f.won;f.ww[1]=f.won2;f.wt[0]=f.bestT;f.wt[1]=f.bestT2}
  let top=0;while(top<13&&f.ww[top])top++;f.world=clamp(Math.floor(f.world)||0,0,top);for(let i=0;i<13;i++)if(!f.ww[i])f.wb[i]=Math.min(f.wb[i],WORLDS[i].goal*.97);f.zv=nums(o.zv,f.zv);if(o.day&&typeof o.day.d==='string')f.day={d:o.day.d.slice(0,10),m:clamp(+o.day.m||0,0,3),b:+o.day.b||0,s:+o.day.s||0};
  if(ms.set===undefined&&o.flights>0){f.ms.a=[3,4,0,0, 0,2,0,0, 2,3,0,0];f.ms.dn=[0,0,0]}   // el premio 0 se calcula al empezar, según la nave que tengas
  f.fo=Array.isArray(o.fo)?[...new Set(o.fo.filter(v=>typeof v==='string'&&/^[\w.]{1,24}$/.test(v)))].slice(0,220):[];f.mp=clamp(f.mp|0,0,6);f.et=clamp(f.et|0,0,99999);f.rg=clamp(f.rg|0,0,99999);f.bo=clamp(f.bo|0,0,7);f.rgd=f.rgd.slice(0,10);f.cA=clamp(f.cA|0,0,19);f.cB=clamp(f.cB|0,0,19);f.cC=clamp(f.cC|0,0,19);f.cP=clamp(f.cP|0,0,24);if(f.cP>5&&!f.bs[f.cP-6])f.cP=0;if(o.cz===undefined&&o.flights>0)f.cz=0;for(const[k,m,n,b]of[['pl','plo',16,[[8,f.ww[12]],[10,f.bs[0]]]],['es','eso',9,[]],['co','coo',6,[[5,f.bs[7]]]]]){f[m]|=1;for(const[i,v]of b)if(v)f[m]|=1<<i;f[k]=clamp(f[k]|0,0,n);if(!(f[m]>>f[k]&1))f[k]=0}for(const k of['cA','cB','cC'])if(f[k]>14&&!(f.pco>>f[k]&1))f[k]=0;f.ct=String(f.ct).replace(/[\u0000-\u001f<>]/g,'').slice(0,12);
  for(const k in f.st)f.st[k]=Math.max(0,+(o.st||{})[k]||0);if(!o.st)f.st.from=f.flights;
  if(o.mus===undefined){const q=o.snd===undefined?(o.mute?2:0):o.snd;f.mus=q===0;f.sfx=q<2}f.ship=clamp(Math.floor(f.ship)||0,0,NS-1);
  const old=o.ver!==3&&(o.flights>0||o.coins>0);f.ver=old?2:3;   // partidas de antes de las seis naves: se pregunta qué hacer
  for(const k in f.lv)f.lv[k]=clamp(Math.floor(+(o.lv||{})[k]||0),0,old?12:f.ship===LAST?25:MAXL);return f};
/* «Seguir con mi cohete»: pasa una partida antigua a las naves nuevas, con su altura equivalente */
function carry(){const inv=(d,w,scale)=>{if(scale)return d*70000/52000;const v=w.vis;let i=1;while(i<v.length-1&&d>v[i][1])i++;const a=v[i-1],b=v[i];return lerp(a[0],b[0],clamp((d-a[1])/(b[1]-a[1]),0,1))};
  S.ship=S.won?4:3;for(const k in S.lv)S.lv[k]=clamp(Math.round(S.lv[k]*(k==='mag'?1:S.won?.42:.62)),0,MAXL);S.best=inv(S.best,WORLDS[0]);S.best2=inv(S.best2,WORLDS[1],1);S.bestT=S.bestT2=0;S.wb[0]=S.best;S.wb[1]=S.best2;S.ww[0]=S.won;S.ww[1]=S.won2;S.ver=3}
try{S=fix(JSON.parse(localStorage.getItem(KEY)))}catch(e){}
