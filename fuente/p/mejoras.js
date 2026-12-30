
/* ==================== mejoras: al completar un apartado de la nave eliges una carta de tres ====================
   S.mj guarda las activas: [clave, valor, dura, quedan, rareza] · dura: 0 vuelos, 1 naves (contando esta), 2 para siempre
   Cada una suma a la tabla FX y el resto del juego solo mira fx('clave').
   a: apartado (0 motor, 1 depósito, 2 casco, 3 imán) · v: valor en común, rara y ultra para «esta nave» · b: es de sí o no, y su rareza mínima · c: tope sumando las que son para siempre · fijo: el valor no cambia con la duración */
const RAR=['Común','Rara','Ultra'], pct=v=>Math.round(v*100), DV=[1.5,1,.5];
const MJ={
  spd:{a:0,n:'Motor afinado',v:[.03,.05,.08],c:.05,t:v=>`Subes un ${pct(v)} % más rápido.`},
  tb:{a:0,n:'Turbo largo',v:[.6,1,1.6],c:1,t:v=>`Los turbos duran ${dec(v,1)} s más.`},
  start:{a:0,n:'Arranque de feria',v:[.25,.35,.5],c:.25,t:v=>`Los primeros diez segundos subes un ${pct(v)} % más rápido.`},
  tbn:{a:0,n:'Buena estrella',v:[.15,.24,.33],c:.2,t:v=>`Aparecen un ${pct(1/(1-v)-1)} % más de turbos.`},
  steer:{a:0,n:'Mandos finos',v:[.15,.25,.4],c:.3,t:v=>`La nave responde un ${pct(v)} % más rápido al dedo.`},
  cd:{a:0,n:'Muelles nuevos',v:[.15,.25,.4],c:.25,t:v=>`Las piruetas se recargan un ${pct(v)} % antes.`,ok:()=>!!TRK[S.ship]},
  st:{a:0,n:'Salida a turbo',b:1,t:()=>'El impulso de salida dura tres segundos más.'},
  norm:{a:0,n:'Motor incansable',b:0,t:()=>'Los golpes ya no te frenan.'},
  fuel:{a:1,n:'Depósito de contrabando',v:[.04,.06,.09],c:.06,t:v=>`Vuelas un ${pct(v)} % más de tiempo.`},
  can:{a:1,n:'Embudo de taller',v:[.12,.2,.3],c:.15,t:v=>`Los bidones llenan un ${pct(v)} % más.`},
  cann:{a:1,n:'Mapa de gasolineras',v:[.06,.09,.13],c:.07,t:v=>`Aparecen un ${pct(1/(1-v)-1)} % más de bidones.`},
  rs:{a:1,n:'Depósito de reserva',v:[.04,.06,.08],c:.04,t:v=>`Al quedarte seco, un ${pct(v)} % de depósito extra. Una vez por vuelo.`},
  row:{a:1,n:'Repostar al vuelo',v:[.05,.1,.15],c:.05,t:v=>`Cada fila de monedas completa te da ${dec(v,2)} s de combustible.`},
  canm:{a:1,n:'Imán de emergencia',b:0,t:()=>'Con el depósito bajo, los bidones vienen solos desde cualquier sitio.'},
  cantb:{a:1,n:'Mezcla picante',b:1,t:()=>'Cada bidón te da un segundo de turbo.'},
  canhp:{a:1,n:'Kit de parches',b:1,t:()=>'Cada bidón repara un golpe.'},
  hp:{a:2,n:'Piel de rinoceronte',v:[1,2,4],c:3,int:1,t:v=>v===1?'Aguantas un golpe más.':`Aguantas ${v} golpes más.`},
  inv:{a:2,n:'Buen encaje',v:[.6,1,1.6],c:1,t:v=>`Tras un golpe, ${dec(v,1)} s más a salvo.`},
  slim:{a:2,n:'Perfil fino',v:[.1,.15,.22],c:.12,t:v=>`Ocupa un ${pct(v)} % menos: cabe por huecos más estrechos.`},
  fix:{a:2,n:'Taller a bordo',v:[40,30,20],fijo:1,t:v=>`Repara un golpe cada ${v} segundos.`},
  shr:{a:2,n:'Escudo de repuesto',v:[35,26,18],fijo:1,t:v=>`Aguanta ${v} segundos sin golpes y te pone un escudo.`},
  sh:{a:2,n:'Escudo de estreno',b:0,t:()=>'Despegas con un escudo puesto.'},
  cnt:{a:2,n:'Contragolpe',b:1,t:()=>'Cuando te dan, revienta todo lo que tengas cerca.'},
  life:{a:2,n:'Siete vidas',b:2,t:()=>'Una vez por vuelo, el golpe final te deja a uno.'},
  mag:{a:3,n:'Alcance enorme',v:[.25,.4,.7],c:.5,t:v=>`El imán llega un ${pct(v)} % más lejos.`},
  coin:{a:3,n:'Ojo para el dinero',v:[.1,.17,.28],c:.25,t:v=>`Un ${pct(v)} % más de monedas.`},
  big:{a:3,n:'Monedas gordas',v:[.05,.08,.125],c:.08,t:v=>`Una de cada ${Math.round(1/v)} monedas sale grande.`},
  pup:{a:3,n:'Pilas nuevas',v:[.4,.65,1],c:.6,t:v=>`El imán gigante y las monedas dobles duran un ${pct(v)} % más.`},
  whip:{a:3,n:'Latigazo',v:[26,20,14],fijo:1,t:v=>`Cada ${v} segundos atrae todo lo que hay en pantalla.`},
  cost:{a:3,n:'Cliente habitual',v:[.05,.08,.13],c:.15,t:v=>`Las piezas te cuestan un ${pct(v)} % menos.`}};
const mjTx=q=>MJ[q[0]].t(q[1]), mjDur=q=>q[2]===2?'Para siempre':q[2]===1?S.ship===LAST?'Para siempre':q[3]>1?`${q[3]} naves`:'Mientras lleves esta nave':q[3]===1?'1 vuelo':`${q[3]} vuelos`;
/* por muchas que juntes, de aquí no pasa ninguna */
const TOPE={spd:.1,fuel:.12,can:.35,cann:.15,tbn:.33,start:.5,tb:2,row:.15,rs:.08,cd:.6,cost:.4,mag:1.2,pup:1.5,steer:.8,slim:.3,big:.2,inv:3,hp:9};
let FX={},fxS=null;const CADA={fix:1,shr:1,whip:1};
/* jefes distintos que has vencido: cada uno deja un 2 % más de monedas para siempre */
const trofeos=()=>S.bs.filter(Boolean).length;
function fxCalc(){FX={};fxS=S;for(const[k,v]of S.mj)FX[k]=CADA[k]?Math.min(FX[k]||1e9,v):(FX[k]||0)+v;FX.coin=(FX.coin||0)+trofeos()*.02;for(const k in TOPE)if(FX[k])FX[k]=Math.min(TOPE[k],FX[k])}
const fx=k=>{if(G.ch)return 0;if(fxS!==S)fxCalc();return FX[k]||0};
const baraja=(A,R)=>{for(let i=A.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[A[i],A[j]]=[A[j],A[i]]}return A};
/* las tres cartas: una fuerte que dura unos vuelos, una para esta nave y una que puede ser para siempre. Cerrar y abrir no las cambia */
function cartas(i){const jefe=i>3,R=mulb(hash(`mj${S.gen}.${jefe?'j'+trofeos()+'.'+S.bq:S.ship+'.'+i}`)),sum=k=>S.mj.reduce((a,q)=>a+(q[0]===k&&q[2]===2?q[1]:0),0),has=k=>S.mj.some(q=>q[0]===k),P=pos();
  const K=baraja(Object.keys(MJ).filter(k=>(jefe||MJ[k].a===i)&&(!MJ[k].ok||MJ[k].ok())&&!(MJ[k].b!==undefined&&has(k))),R),L=[];
  const du=[0,1,R()<.6?2:1];let mej=0;
  for(const D of du){const k=K.find(k=>!L.some(q=>q[0]===k)&&(D<2||MJ[k].c&&sum(k)<MJ[k].c));if(!k)continue;const M=MJ[k],u=R();let r=u<.09+P*.002?2:u<.36+P*.004?1:0;if(jefe)r=Math.max(1,r);if(M.b!==undefined)r=Math.max(r,M.b);mej=Math.max(mej,r);L.push([k,0,D,0,r])}
  if(P>0&&!mej&&L.length)L[Math.floor(R()*L.length)][4]=1;
  for(const q of L){const M=MJ[q[0]],r=q[4],D=q[2];q[1]=M.b!==undefined?1:M.fijo?M.v[r]:M.int?Math.max(1,Math.round(M.v[r]*DV[D])):Math.round(M.v[r]*DV[D]*200)/200;q[3]=D===0?[6,8,10][r]:D===1?r===2?2:1:0}
  return L}
/* qué apartados tienen una elección pendiente; el 4 es el botín de un jefe */
const mjPend=()=>{const L=CATS.map((k,i)=>i).filter(i=>S.lv[CATS[i]]>=5&&!S.mq[i]);if(S.bq>0)L.push(4);return L};
function mjTake(i,q){const o=q[2]===2&&S.mj.find(m=>m[0]===q[0]&&m[2]===2);if(o){o[1]=Math.round((o[1]+q[1])*1000)/1000;o[4]=Math.max(o[4],q[4])}else S.mj.push([...q]);if(i>3)S.bq--;else S.mq[i]=q[4]+1;fxCalc()}
/* gasta una unidad de las que duran vuelos (0) o naves (1), y avisa de la que se acaba */
function mjUse(c){S.mj=S.mj.filter(q=>{if(q[2]!==c)return true;if(--q[3]>0)return true;note(`Se acabó: ${MJ[q[0]].n}`);return false});fxCalc()}
/* partidas de antes: las especialidades y las herencias que tenías pasan a la lista nueva con lo que les quedaba */
const VIEJO_E=[[['st',1],['spd',.08],['norm',1],['spd',.08],['tb',2],['spd',.08],['spd',.06],['steer',.3]],[['rs',.15],['can',.5],['fuel',.12],['row',.5],['cann',.28],['cantb',1],['canhp',1],['spd',.06]],[['fix',30],['cnt',1],['shr',30],['coin',.1],['slim',.15],['steer',.2],['hp',2],['inv',1.5]],[['coin',.12],['mag',.45],['coin',.12],['big',.066],['canm',1],['pup',.6],['whip',20],['coin',.1]]];
const VIEJO_H='0start.6 0coin.6 0life1 0mag1 0hp3 0spd.12 0tbn.5 0fuel.2 1fuel.08 1coin.15 1coin.08 1cost.1 1can.35 1coin.1 1inv1 1steer.15 1coin.08 1pup.5 2spd.02 2fuel.03 2coin.04 2mag.07 2hp1 2coin.03 2coin.03 0big.125 0sh1 0slim.2 1cann.2 1steer.15 1fix45 2cost.03 2tb.5 2can.08 2coin.02 2steer.05 1hp1 1rs.12 1spd.06 1steer.2 1steer.2 1start.5 1tb1.5 1fuel.1 1coin.08 1coin.08 1big.1 1coin.08 1life1 1coin.05 1inv1 1st1 1mag.4 1slim.12 1fuel.1 1spd.08 1canm1 1hp3 1cd.25 1pup.6 1whip25'.split(' ').map(s=>/^(\d)([a-z]+)([\d.]+)$/.exec(s).slice(1)).map(([c,k,v])=>[k,+v,+c]);
function mjVieja(f,o){(o.sp||[]).forEach((v,i)=>{const q=VIEJO_E[i]&&VIEJO_E[i][(v|0)-1];if(q){f.mj.push([q[0],q[1],1,1,1]);f.mq[i]=2}});(o.hr||[]).forEach((n,i)=>{const q=VIEJO_H[i];if(!q||!(n>0))return;const[k,v,c]=q;if(c===2){const e=f.mj.find(m=>m[0]===k&&m[2]===2);if(e)e[1]=Math.round((e[1]+v*n)*1000)/1000;else f.mj.push([k,Math.round(v*n*1000)/1000,2,0,1])}else f.mj.push([k,v,c,n|0,c?1:2])})}
const mjFix=a=>Array.isArray(a)?a.filter(q=>Array.isArray(q)&&MJ[q[0]]&&Number.isFinite(+q[1])).slice(0,80).map(q=>[q[0],clamp(+q[1],0,60),clamp(q[2]|0,0,2),clamp(q[3]|0,0,99),clamp(q[4]|0,0,2)]).filter(q=>q[2]===2||q[3]>0):[];
