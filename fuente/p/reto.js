/* ==================== reto del día, estrellas y regalo diario ==================== */
/* sale de la fecha: ese día es el mismo para todo el mundo. Doce pruebas que van rotando, y los domingos, dos dificultades a la vez
   k: qué se mide (s aguantar · pc porcentaje de monedas · n roces · ra racha de filas · du jefe · cr llegar antes) · md: dificultades · T: tiempo */
const PRU=[
 {n:'Un golpe y fuera',s:'Al primer golpe se acaba.',k:'s',md:[0],m:[12,25,45]},
 {n:'Cazamonedas',s:'40 segundos. Cuenta qué parte de las monedas te llevas.',k:'pc',md:[7],T:40,m:[65,82,94]},
 {n:'A oscuras',s:'Solo ves lo que alumbra tu foco.',k:'s',md:[2],m:[15,30,55]},
 {n:'Contrarreloj',s:'Llega a la meta cuanto antes. Cada golpe suma 2 segundos.',k:'cr',md:[5,12],m:[40,34,30]},
 {n:'Vendaval',s:'El viento cambia sin avisar y te arrastra.',k:'s',md:[6],m:[15,32,55]},
 {n:'Por los pelos',s:'40 segundos. Pasa rozando los obstáculos sin tocarlos.',k:'n',md:[5,8],T:40,m:[3,6,9]},
 {n:'Mandos al revés',s:'Izquierda es derecha y derecha es izquierda.',k:'s',md:[3],m:[12,25,45]},
 {n:'Duelo',s:'Un jefe te espera nada más salir.',k:'du',md:[11],m:[1,2,3]},
 {n:'Con lo justo',s:'Sales con 9 segundos de combustible. Cada bidón da 4 más.',k:'s',md:[9],m:[18,30,45]},
 {n:'Lluvia de rocas',s:'Todo cae de arriba, y cae rápido.',k:'s',md:[4],m:[18,35,60]},
 {n:'Fila a fila',s:'60 segundos. Completa filas seguidas sin que se te escape una moneda.',k:'ra',md:[10],T:60,m:[3,6,10]},
 {n:'A toda pastilla',s:'Vas un 30 % más rápido.',k:'s',md:[1],m:[18,35,60]}];
const DOBLE=[[[0,1],'Un golpe y a toda pastilla'],[[2,4],'Rocas a oscuras'],[[3,6],'Al revés y con viento'],[[2,5],'A oscuras y todo suelto'],[[1,6],'Deprisa y con viento'],[[0,2],'A oscuras y un solo golpe']];
/* en cada duelo: jefe, puesto de la nave, viaje, altura y mapa */
const DUEL=[['gaviota',2,0,1500,1],['cabezudo',4,0,2500,1],['gargola',6,0,3000,2],['tornado',7,0,3000,3],['dragon',8,0,6000,4],['escarabajo',8,0,3500,5],['pinguino',7,0,2500,6],['nube',12,0,13000,0],['zepelin',13,0,20500,0],['ovni',16,0,29000,0],['arana',17,0,37500,0],['guarda',18,1,30000,0],['helio',19,2,40000,0],['reina',20,4,30000,0],['mancha',19,3,60000,0],['coloso',21,5,30000,0],['kraken',22,6,50000,0],['ballena',24,10,50000,0],['abismo',24,11,60000,0]];
const rm=x=>!!G.ch&&G.ch.md.includes(x), DAYN=k=>Math.floor(Date.parse(k+'T12:00:00Z')/864e5);
const baraja12=n=>{const R=mulb(hash('ciclo'+n)),A=PRU.map((_,i)=>i);for(let i=A.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[A[i],A[j]]=[A[j],A[i]]}return A};
function daily(k=dkey()){const N=DAYN(k),cy=Math.floor(N/12),A=baraja12(cy),L=baraja12(cy-1)[11];if(A[0]===L)[A[0],A[1]]=[A[1],A[0]];
  const R=mulb(hash('rumbo'+k)),dom=(N+4)%7===0,q=dom?(d=>({n:'Domingo doble',s:d[1]+'. Vale el doble.',k:'s',md:d[0],m:[12,26,45],dom:1}))(DOBLE[Math.floor(R()*DOBLE.length)]):{...PRU[A[N%12]]};
  const min=q.md.includes(4)||q.md.includes(12)?5:q.md.includes(1)?3:q.md.includes(8)||q.md.includes(9)?2:0;let ship=ORDER[min+Math.floor(R()*(NS-min))];if(q.md.includes(4)&&LIGHT[ship])ship=ORDER[5];
  const st=DSTART[ship][Math.floor(R()*2)];let w=st[0],d=st[1],mp=w?0:Math.floor(R()*7);if(q.k==='du'){const D=DUEL[Math.floor(R()*DUEL.length)];q.jf=D[0];ship=ORDER[D[1]];w=D[2];d=D[3];mp=D[4];q.n=`Duelo: ${BOSS[q.jf].n}`}
  return{t:k,ship,w,d,mp,h:w?0:Math.floor(R()*4),seed:Math.floor(R()*1e9),...q}}
/* cómo se escribe cada marca y qué pide cada medalla */
const FV={s:v=>dec(v,1)+' s',cr:v=>dec(v,1)+' s',pc:v=>`${Math.round(v)} %`,n:v=>v===1?`${v} roce`:`${v} roces`,ra:v=>v===1?`${v} fila`:`${v} filas`,du:v=>dec(v,1)+' s'};
const METAS=q=>q.k==='du'?['Quítale media vida','Véncelo','Sin un golpe']:q.m.map(v=>q.k==='s'?v+' s':q.k==='cr'?`Antes de ${v} s`:q.k==='pc'?`${v} %`:q.k==='n'?`${v} roces`:`${v} seguidas`);
const mejorQue=(q,a,b)=>!b||(q.k==='cr'||q.k==='du'?a<b:a>b);
const chalVal=q=>q.k==='pc'?100*G.q.cn/Math.max(1,G.q.cn+(G.pe||0)):q.k==='n'?G.q.near:q.k==='ra'?G.maxC:q.k==='cr'?G.t+2*(S.st.hits-(G.hits0||0)):G.t;
/* en las pruebas de aguantar, cada segundo aprieta un poco más: de 0 a 1 */
const aprieta=()=>G.ch&&G.ch.k==='s'&&!rm(9)?Math.min(1,G.t/75):0;
function chalMed(q,fin){if(q.k==='du')return G.duW?(G.duH?2:3):G.ev&&G.ev.k===q.jf&&G.ev.hp<=G.ev.h0/2?1:G.duM||0;if(q.k==='cr')return G.d-q.d>=q.L?q.m.filter(v=>chalVal(q)<=v).length:0;if(q.k==='pc')return fin&&G.t>=q.T-.05?q.m.filter(v=>chalVal(q)>=v).length:0;return q.m.filter(v=>chalVal(q)>=v).length}
const dayS=()=>S.day.d===dkey()?S.day:{d:dkey(),m:0,b:0,s:S.day.d===dkey(-1)?S.day.s:0};
const dayRew=(i,st,q=daily())=>r5(AVG[st.ship]*[.4,.5,.8][i]*(q.dom?2:1));
function chal(){if(real||G.evo||S.ver===2)return;const q=daily(),mine=S;real=mine;S=fix(JSON.parse(JSON.stringify(mine)));Object.assign(S,{ship:q.ship,lv:{motor:4,tank:5,hull:q.md.includes(0)?0:4,mag:3},world:q.w,mp:q.mp,ww:Array(14).fill(1),sp:[0,0,0,0],flights:9});evoKey='';ponMapa();G.ch=q;G.chm=0;G.pe=G.duW=G.duH=G.duM=G.duT=0;G.wn=null;launch();
  if(q.k==='cr'){const s=S.ship,v=vmax();q.L=Math.round(v*38)}if(rm(9))G.fuel=9;toast(q.n,q.s)}
/* viento del vendaval: cambia cada pocos segundos, con un silbido antes */
function vientoStep(dt){const w=G.wn||(G.wn={v:0,to:0,t:1.200,L:[...Array(18)].map((_,i)=>[Math.random(),Math.random(),.5+Math.random()])});if((w.t-=dt)<=0){const o=w.to;do w.to=[-1,-.55,0,.55,1][Math.floor(G.rng()*5)];while(w.to===o);w.t=2+G.rng()*1.600;if(w.to){Snd.gust?Snd.gust(w.to*.6):Snd.warn(w.to*.5);buzz('tap')}}
  w.v=lerp(w.v,w.to,1-Math.exp(-dt*2.600));const p=w.v*(78+Math.min(62,G.t*1.500))*dt;G.tx=clamp(G.tx+p,shipR()+4,PW-shipR()-4);if(drag)drag.t+=p;for(const l of w.L)l[0]=(l[0]+w.v*dt*l[2]*1.700+10)%1}
function vientoDraw(){const w=G.wn;if(!rm(6)||!w||Math.abs(w.v)<.05)return;c.strokeStyle='#eaf6ff';c.lineCap='round';const n=span()+120;for(const[a,b,z]of w.L){c.globalAlpha=Math.min(.55,Math.abs(w.v)*.6)*z;c.lineWidth=1+z;const x=-W2-60+a*n,y=70+b*(H-120),l=w.v*(50+z*60);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+l*.5,y+Math.sin(clock*2+b*9)*7,x+l,y);c.stroke()}c.globalAlpha=1}
function chalStep(dt){const q=G.ch;if(rm(6))vientoStep(dt);
  if(q.k==='du'){const e=G.ev;if(S.st.hits>G.hits0)G.duH=1;if(e&&e.k===q.jf&&e.hp<=e.h0/2)G.duM=1;if(G.q.boss&&!G.duW){G.duW=1;G.duT=G.t;G.duE=G.t+2.800}if(G.duW&&G.t>G.duE){finish();return}}
  if(q.k==='cr'&&G.d-q.d>=q.L){G.chm=chalMed(q,1);finish();return}
  if(q.T&&G.t>=q.T){G.chm=chalMed(q,1);finish();return}
  const m=chalMed(q);if(m>G.chm){G.chm=m;Snd.best();buzz('best');confetti(G.x,G.ry-20,m>2?60:34,340);say(`¡${MED[m]}!`,PW/2,G.ry-100,['','#ffb27a','#e6eefb','#ffd968'][m],38)}}
/* lo que se lee arriba durante el reto */
function chalHud(){const q=G.ch,m=G.chm,M=METAS(q),nx=m<3?`${MED[m+1]}: ${lc1(M[m])}`:'¡Oro!';return q.T?`Quedan ${Math.max(0,Math.ceil(q.T-G.t))} s. ${nx}`:q.k==='cr'?`Falta el ${Math.max(0,Math.ceil(100-(G.d-q.d)/q.L*100))} %. ${chalVal(q)<q.m[2]?'Oro antes de '+q.m[2]:chalVal(q)<q.m[1]?'Plata antes de '+q.m[1]:chalVal(q)<q.m[0]?'Bronce antes de '+q.m[0]:'A por la meta'}${chalVal(q)<q.m[0]?' s':''}`:q.k==='s'&&m>2?'¡Oro! A ver hasta dónde llegas':nx}
const chalNum=()=>{const q=G.ch;return q.k==='s'||q.k==='cr'||q.k==='du'?Math.floor(q.k==='cr'?chalVal(q):G.t)+' s':FV[q.k](chalVal(q))};
/* estrellas: una por cada medalla nueva del día. No caducan, y con ellas llegan cosas que no salen de otra forma */
const PREM=[[4,'la estela Confeti'],[10,'Félicette, la gata'],[22,'el color Perla'],[40,'Vera, la campeona'],[70,'el color Holograma']], cofres=n=>n<70?0:Math.floor((n-70)/15);
function chalEnd(){const q=G.ch,v=q.k==='du'?G.duT:chalVal(q),m=G.chm,ok=q.k==='du'?G.duW:q.k==='cr'?G.d-q.d>=q.L:q.k==='pc'?G.t>=q.T-.05:1;S=real;real=null;G.ch=null;evoKey='';const D0=dayS();let p=0,st=0;for(let i=D0.m;i<m;i++){p+=dayRew(i,S,q);st+=q.dom?2:1}
  if(m&&!D0.m)D0.s=(D0.s||0)+1;p=r5(p*(1+Math.min(5,Math.max(0,D0.s-1))*.1));const e0=S.et,rec=ok&&D0.b>0&&mejorQue(q,v,D0.b);S.et+=st;p+=(cofres(S.et)-cofres(e0))*r5(AVG[S.ship]*2);S.day={d:D0.d,m:Math.max(D0.m,m),b:ok&&mejorQue(q,v,D0.b)?Math.floor(v*10)/10:D0.b,s:D0.s};S.coins+=p;S.st.coins+=p;save();
  const M=METAS(q),nx=m<3?lc1(M[m]):'',fal=q.k==='s'?`Te han faltado ${Math.max(1,Math.ceil(q.m[m]-v))} s para ${['el bronce','la plata','el oro'][m]}.`:q.k==='pc'&&!ok?'Hay que llegar a los 40 segundos.':q.k==='cr'&&!ok?'Esta vez no has llegado a la meta.':`Para ${['el bronce','la plata','el oro'][m]}: ${nx}.`;
  hangar({t:q.k==='du'?(ok?FV.du(v):'Ha ganado él'):q.k==='s'?Math.floor(v)+' s':q.k==='cr'&&!ok?'Sin llegar':FV[q.k](v),s:m===3?(p?'Oro en el reto de hoy. Mañana hay otro.':'Otra vez oro. Mañana hay otro reto.'):fal,p,rec:0,ch:m,st,best:rec})}
const ESTR='<svg class="es" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.500l2.500 5.400 5.900.7-4.400 4 1.200 5.800L10 14.500l-5.200 2.900L6 11.600l-4.400-4 5.900-.7z"/></svg>';
function retoSheet(){const q=daily(),D0=dayS(),M=METAS(q),e=S.et,i=PREM.findIndex(x=>e<x[0]),nx=i<0?null:PREM[i],a=i>0?PREM[i-1][0]:0,c1=70+(cofres(e)+1)*15;
  thumb($('dayh').firstChild,{ship:q.ship,lv:{motor:4,tank:5,hull:4,mag:3}},[0,-9,VIEW[q.ship]],0,[62,70]);$('dayn').textContent=q.n;$('days').textContent=q.w||q.mp?`${q.s} Con ${SA[q.ship]}, ${q.w?`en el viaje ${al(WORLDS[q.w].n)}`:`en el mapa ${MAPA[q.mp].n}`}.`:`${q.s} Con ${SA[q.ship]}.`;
  $('daym').innerHTML=M.map((s,j)=>`<div class="${D0.m>j?'on':''}"><b>${MED[j+1]}</b>${s}${D0.m>j?'':`<br><span class="c"></span>${fmt(dayRew(j,S,q))} ${ESTR.repeat(q.dom?2:1)}`}</div>`).join('');$('dayp').textContent=(D0.b?`Tu mejor marca de hoy: ${FV[q.k](D0.b)}. `:'Puedes repetirlo las veces que quieras. ')+(D0.s>1?`Llevas ${D0.s} días seguidos con medalla: +${Math.min(5,D0.s-1)*10} % de monedas.`:'');
  $('est').innerHTML=`<div class="bar"><span>${ESTR} Estrellas: <b>${fmt(e)}</b></span><b>${nx?`${e} de ${nx[0]}`:`${e} de ${c1}`}</b><i style="--w:${(nx?(e-a)/(nx[0]-a):1-(c1-e)/15)*100}%"></i></div><ul>${PREM.map(([n,t])=>`<li class="${e>=n?'on':''}"><b>${n}:</b> ${t}</li>`).join('')}<li><b>Y cada 15 más:</b> un cofre de monedas</li></ul>`;
  const t=S.rg%7,hoy=S.rgd===dkey(),j=hoy?(t+6)%7:t;$('gif').innerHTML=RGL.map((r,k)=>`<div class="${k<j||hoy&&k===j?'on':''}${!hoy&&k===j?' ya':''}">${GIC[r.i]}<b>${k+1}</b></div>`).join('');$('gifp').textContent=hoy?'El de hoy ya es tuyo. Si un día no entras, la cuenta te espera.':'Tienes el regalo de hoy sin abrir.';$('gifb').hidden=hoy}
/* regalo por entrar: siete en fila y vuelta a empezar. Faltar un día no hace perder nada */
const RGL=[{c:.3,i:0},{b:1,i:1,n:'Escudo',s:'para el próximo vuelo'},{c:.5,i:0},{b:2,i:2,n:'Turbo al despegar',s:'en el próximo vuelo'},{c:.75,i:0},{b:4,i:3,n:'Monedas dobles',s:'en el próximo vuelo'},{c:1.6,e:3,i:4}];
const GIC=['<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="14" fill="#b86a0c"/><circle cx="20" cy="19" r="14" fill="#ffc93c"/><circle cx="20" cy="19" r="9.500" fill="none" stroke="#e09a14" stroke-width="2.500"/></svg>','<svg viewBox="0 0 40 40"><path d="M20 4l13 5v10c0 9-6 14-13 17C13 33 7 28 7 19V9z" fill="#1fa898"/><path d="M20 4l13 5v10c0 9-6 14-13 17z" fill="#8ff5e6"/></svg>','<svg viewBox="0 0 40 40"><path d="M20 3c6 7 11 13 11 21a11 11 0 0 1-22 0c0-4 2-7 4-9 1 3 2 4 4 5-1-7 0-12 3-17z" fill="#ff7a1c"/><path d="M20 19c3 4 5 6 5 9a5 5 0 0 1-10 0c0-3 2-5 5-9z" fill="#ffe27a"/></svg>','<svg viewBox="0 0 40 40"><circle cx="15" cy="17" r="11" fill="#e09a14"/><circle cx="15" cy="16" r="11" fill="#ffc93c"/><circle cx="26" cy="25" r="11" fill="#b86a0c"/><circle cx="26" cy="24" r="11" fill="#ffe08a"/></svg>','<svg viewBox="0 0 40 40"><rect x="5" y="16" width="30" height="19" rx="3" fill="#8a4c1c"/><path d="M5 17a8 8 0 0 1 8-9h14a8 8 0 0 1 8 9z" fill="#b8702a"/><rect x="5" y="16" width="30" height="4" fill="#ffc93c"/><rect x="16.500" y="14" width="7" height="9" rx="1.500" fill="#ffe08a"/></svg>'];
let giftOn=0;const hayRegalo=()=>!real&&S.flights>1&&S.ver===3&&S.rgd!==dkey();
function regalo(){if(!hayRegalo()||G.mode!=='hangar'||G.evo||!$('chest').hidden)return;giftOn=1;$('chest').hidden=false;$('chest').className='layer';$('chh1').textContent='Regalo de hoy';$('chp').textContent=`Día ${S.rg%7+1} de 7. Toca el cofre para abrirlo`;$('chr').innerHTML='';$('chok').hidden=true;$('chbox').disabled=false;Snd.page()}
function regaloAbre(){giftOn=0;$('chbox').disabled=true;$('chest').className='layer open';Snd.chest();buzz('evolve');const r=RGL[S.rg%7];S.rg++;S.rgd=dkey();let h='';
  if(r.c){const p=r5(AVG[S.ship]*r.c);S.coins+=p;S.st.coins+=p;h=`<b class="cn"><span class="c"></span>+${fmt(p)}</b>`}if(r.b){S.bo|=r.b;h+=`<b class="rk">${r.n}<small>${r.s}</small></b>`}if(r.e){S.et+=r.e;h+=`<b class="gf">${ESTR}+${r.e} estrellas</b>`}const s=RGL[S.rg%7];h+=`<span class="nx">Mañana: ${s.c?(s.e?'el cofre grande':'monedas'):s.n.toLowerCase()}</span>`;save();setTimeout(()=>{$('chp').textContent='';$('chr').innerHTML=h;$('chok').hidden=false;shop();avisos();place()},720)}
/* lo guardado para el próximo vuelo se gasta al despegar */
function usaRegalo(){if(real||!S.bo)return;if(S.bo&1)G.sh=1;if(S.bo&2)G.tb=Math.max(G.tb,3.200);if(S.bo&4){G.cv0*=2;setCv()}S.bo=0}
const boPills=()=>S.bo?RGL.filter(r=>r.b&&S.bo&r.b).map(r=>`<i>${r.n} <b>1 vuelo</b></i>`).join(''):'';
