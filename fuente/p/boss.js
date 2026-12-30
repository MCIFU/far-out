/* ==================== jefes y tramos especiales ==================== */
const EVN={solar:['Tormenta solar','Sal de las franjas antes de que ardan'],belt:['Cinturón de asteroides','Las monedas marcan el hueco'],cometa:['El gran cometa','Vete al lado que quede libre'],chorro:['Corriente en chorro','Déjate llevar'],carga:['Reparto aéreo','Va soltando monedas: síguelo'],estrellas:['Lluvia de estrellas','Caza las doradas. Las rojas queman']};
/* it: lo que recoges para contraatacar · atk: ataques según los golpes que ya lleva · end: cómo acaba */
const BOSS={
  gaviota:{n:'La gaviota jefa',s:'Tírale bocadillos y te dejará en paz',hp:2,it:'bocata',sk:'pico',y:180,end:'¡Se va con el buche lleno!',f:'Manda en el puerto y en todo lo que vuele por debajo de 5 km. Pierde la cabeza por un bocadillo.',atk:[['picado','bandada','plof'],['picado','plof','picado','bandada']]},
  nube:{n:'Nubarrón',s:'Recoge sus chispas y devuélveselas',hp:3,it:'chispa',sk:'rayo',y:186,end:'¡El Nubarrón se deshace!',f:'Lleva semanas de mal humor. Avisa siempre antes de soltar un rayo: mira dónde chispea.',atk:[['pares','perse','granizo'],['barrido','alterno','perse','muro'],['alterno','muro','barrido','perse','granizo']]},
  ovni:{n:'Ovni nodriza',s:'Recoge pilas para dispararle',hp:3,it:'pila',sk:'laser',y:174,end:'¡Ovni derribado!',f:'Tres tripulantes y ningún mapa. Llevan años dando vueltas a la misma órbita.',atk:[['orbes','perse'],['orbes','barre','perse'],['barre','alterno','orbes','perse']]},
  guarda:{n:'El guardián de piedra',s:'Recoge núcleos y rómpele la coraza',hp:4,it:'nucleo',sk:'ojo',y:198,end:'¡El guardián se hace pedazos!',f:'Vigila la entrada desde antes de que hubiera nadie a quien vigilar.',atk:[['alterno','misil','perse'],['barre','muro','misil'],['anillo','alterno','barre','misil'],['anillo','muro','perse','barre','alterno']]}};
const BK=Object.keys(BOSS), isBoss=k=>!!BOSS[k], LN=4, laneW=PW/LN;
const SKIN={rayo:['#8ad4ff','#3a8cff','#bfeaff'],sol:['#ff5a2a','#ff2a1a','#ff9a5a'],laser:['#ff5ab0','#c01a7a','#ffb0dc'],ojo:['#ff4a3a','#b01010','#ffa090'],pico:['#ffd968','#f0941c','#fff0b8'],tent:['#6ad8ff','#1a5a9a','#c8f4ff'],canto:['#ff9ad8','#8a5aff','#ffd8f4'],gamma:['#b08aff','#5a2ad0','#e6dcff']}, CAUSE={rayo:'rayo',sol:'solar',laser:'laser',ojo:'ojo',pico:'gaviota',tent:'kraken',canto:'canto',gamma:'gamma'};
function evPlan(){                                // qué toca en este vuelo
  G.ev=null;G.belt=null;G.evq=[];if(G.ch){if(G.ch.jf)G.evq=[{d:G.ch.d+420,k:G.ch.jf}];return}
  const z=real&&LAB[labI];G.evq=(z&&z.ev?[[z.d+350,z.ev]]:encounters()).filter(e=>e[0]>G.d).map(([d,k])=>({d,k}));
}
function drop(k,x,y,vx,vs,o={}){G.ents.push({k,d:G.d+G.ry-y,x,cx:x,vx,vd:G.v-vs,a:0,va:0,s:rnd(0,9),wave:0,near:99,ap:.4,nm:1,fr:1,...o})}
const evHold=()=>!!G.ev&&G.ev.k!=='belt', evVmax=v=>!evHold()?v:isBoss(G.ev.k)?Math.min(v,120):G.ev.k==='chorro'?v*1.6+60:G.ev.k==='carga'?v*.9:v*.8;
/* cinturón: cinco filas de roca con un hueco que va culebreando, y las monedas por dentro */
function beltSec(d){const s=clamp(scr(vmax())*.52,96,220),B=G.belt,half=shipR()+38,l=[];let x0=B.x;for(let i=0;i<5;i++){const x1=clamp(x0+rnd(-92,92),half+16,PW-half-16),y=d+(i+.5)*s;
    for(const sd of[-1,1]){let x=x1+sd*(half+rnd(14,24));while(x>-6&&x<PW+6){const big=Math.random()<.34;add(big?'ast1':'ast0',y+rnd(-13,13),x+sd*(big?12:0),{vx:0,va:rnd(-1.6,1.6)});x+=sd*(big?rnd(66,84):rnd(44,62))}}
    l.push([y-s*.5,lerp(x0,x1,.5)],[y-s*.25,lerp(x0,x1,.85)],[y,x1]);x0=x1}
  B.x=x0;group(l);return s*5}
function hurt(k,X,Y,src){                         // golpe sin obstáculo suelto: rayos, llamaradas, el cometa
  if(G.mode!=='fly')return;if(G.tk){if(src&&!src.dg){src.dg=1;dodge(null,W().zones[zoneAt(G.d)].coin)}return}
  if(G.inv>0||G.tb>0)return;if(G.ev)G.ev.hurt=G.ev.hu_=1;if(src)src.hit=1;if(G.sh){shieldPop();return}G.hp--;S.st.hits++;G.q.cl=0;if(G.hp<=0&&!lastLife()){die(k);return}
  G.inv=1.5+.3*soft()+fx('inv');counter();G.slow=calm?0:.07;G.shake=calm?0:13;G.flash=.3;G.zap=.9;Snd.hit(k);buzz('hit');burst(G.x+X/2,G.ry+Y/2,20,300,{r0:6,r1:1,m:.5,add:1})}
function evEnd(win){const e=G.ev;G.ev=null;G.nSec=Math.max(G.nSec===9e9?0:G.nSec,G.d+G.ry+Math.max(120,G.v*.62)+200);if(e.fin)e.fin();Snd.mood=MOOD[S.world][zoneAt(G.d)];if(!win)return;
  const v=W().zones[zoneAt(G.d)].coin,p=Math.round(v*({gaviota:20,nube:30,ovni:38,guarda:70,cometa:24,solar:20,belt:18,helio:60,mancha:60,kraken:64,ballena:64,abismo:95,dragon:25,zepelin:40,arana:44,reina:62,coloso:60,cabezudo:27,gargola:27,tornado:27,escarabajo:27,pinguino:27}[e.k]||0)*(e.hurt?1:1.5));if(!p)return;G.coins+=p;say((e.hurt?'¡Fuera de peligro! +':'¡Ni un rasguño! +')+fmt(p),PW/2,G.ry-110,'#ffd968',24);Snd.best();buzz('best');confetti(G.x,G.ry-30,30,320);if(e.k==='solar'&&!e.hurt)G.q.storm++}

/* --- franjas: avisan, y luego queman. t<0 espera · hasta w avisa · hasta w+f dispara --- */
function beam(e,x,w,o={}){w*=1.150;const b={x,hw:laneW/2-3,w,f:.36,k:e.sk,t:0,tr:0,vx:0,...o};b.t=-(o.dl||0);e.bm.push(b);return b}
function beamsStep(e,dt){for(const b of e.bm){b.t+=dt;if(b.t<0)continue;if(!b.a){b.a=1;if(clock-(e.wt||0)>.16){e.wt=clock;Snd.beamWarn(b.k!=='rayo')}}
    if(b.tr&&b.t<b.w-.42){b.x=clamp(lerp(b.x,G.x,1-Math.exp(-dt*9)),b.hw*.6,PW-b.hw*.6)}else if(b.tr&&!b.lk){b.lk=1;Snd.lock();buzz('tap')}
    if(b.t<b.w)continue;
    if(!b.on){b.on=1;const near=Math.abs(G.x-b.x)-b.hw;if(b.k==='rayo'){Snd.thunder((b.x-195)/200);G.flash=Math.max(G.flash,.22);buzz('thunder')}else if(b.k==='pico'||b.k==='puno')Snd.dive((b.x-195)/200);else{Snd.beam();buzz('smash')}if(b.k!=='pico'&&b.k!=='puno')G.shake=calm?0:Math.max(G.shake,7);
      if(b.k!=='pico'&&b.k!=='puno')for(let j=0;j<8;j++)P('spark',b.x+rnd(-b.hw*.7,b.hw*.7),rnd(0,H),{vx:rnd(-60,60),vy:rnd(120,420),r0:rnd(3,7),r1:1,m:rnd(.3,.7),add:1});
      if(near>=0&&near<22&&G.inv<=0&&!G.tk){const q=W().zones[zoneAt(G.d)].coin*3;G.coins+=q;S.st.near++;G.q.near++;say(pick(CLOSE)+' +'+q,G.x,G.ry-70,'#fff',22);Snd.near(Math.sign(b.x-G.x)||1);buzz('near')}}
    b.x+=b.vx*dt;if(b.sn)b.x=clamp(b.x0+Math.sin((b.t-b.w)*b.sn)*b.am,b.hw*.6,PW-b.hw*.6);const dx=Math.abs(G.x-b.x);
    if(b.k==='pico'){b.y=lerp(-150,H+190,(b.t-b.w)/b.f);if(Math.abs(b.y-G.ry)<62&&dx<b.hw-6+shipR()*.3)hurt('gaviota',b.x-G.x,-20,b);if(Math.random()<dt*40)P('feather',b.x+rnd(-30,30),b.y-40,{vx:rnd(-60,60),vy:rnd(-60,30),r0:rnd(7,11),r1:7,m:1.2,rot:rnd(0,6),vr:rnd(-4,4)})}
    else if(b.k==='puno'){b.y=lerp(-90,H+120,Math.sin(clamp((b.t-b.w)/b.f,0,1)*Math.PI)**.8);if(Math.abs(b.y-G.ry)<50&&dx<b.hw-6+shipR()*.3)hurt('puno',b.x-G.x,-20,b)}
    else if(dx<b.hw-3&&(b.k!=='tent'||tentTip(b)>G.ry-34))hurt(CAUSE[b.k],0,-20,b)}
  e.bm=e.bm.filter(b=>{if(b.t<b.w+b.f)return true;if(!b.hit)G.q.ray++;return false})}
/* muros: bajan de lado a lado con un hueco; los que no tienen hueco hay que cruzarlos con una acrobacia */
function wallsStep(e,dt){for(const w of e.wl){w.y+=w.v*dt;if(w.sw)w.gx=clamp(w.g0+Math.sin(w.y*.012+w.sw)*62,w.gw/2,PW-w.gw/2);if(w.y>G.ry-13&&w.y<G.ry+15&&(!w.gw||Math.abs(G.x-w.gx)>w.gw/2-shipR()*.35))hurt(w.web?'tela':w.gw?CAUSE[e.sk]:'anillo',0,-10,w)}e.wl=e.wl.filter(w=>{if(w.y<H+40)return true;if(!w.hit)G.q.ray++;return false})}
/* tentáculo: hasta dónde baja */
const tentTip=b=>Math.sin(clamp((b.t-b.w)/b.f,0,1)*Math.PI)**.55*(H+70)-20, SHOTS=['orb','granizo','plof','misil','tinta','burbuja','plasma'], isCos=k=>k==='helio'||k==='ballena'||k==='abismo'||k==='mancha';
const SWAY={gaviota:[1.25,118],nube:[.5,22],ovni:[.85,112],guarda:[.6,58],helio:[.5,34],mancha:[.45,26],kraken:[.7,62],ballena:[.55,96],abismo:[.6,72]};
const evDanger=x=>pelig(G.ev,x)||pelig(G.plg,x), pelig=(e,x)=>{const r=shipR()*.5+6;if(!e)return false;if(e.bm)for(const b of e.bm)if(b.t>-.12&&Math.abs(x-b.x-(b.t>b.w-.3?b.vx*.35:0))<b.hw+r+Math.abs(b.vx)*.12)return true;if(e.wl)for(const w of e.wl)if(w.gw&&w.y>G.ry-300&&w.y<G.ry+20&&Math.abs(x-w.gx)>w.gw/2-r)return true;return e.cx!==undefined&&e.ph<2&&Math.abs(x-e.cx)<e.cw+r};
const lane=i=>(i+.5)*laneW, myLane=()=>clamp(Math.floor(G.x/laneW),0,LN-1), later=(e,t,f)=>e.tm.push({t,f});
/* --- los ataques. r = cuánto lo has enfadado: todo va más deprisa --- */
const ATK={
  pares(e,r){const me=myLane(),n=r>1||e.k==='solar'&&e.w>3?3:2,safe=clamp(me+(me===0?1:me===LN-1?-1:S1()),0,LN-1),L=[me,...[0,1,2,3].filter(i=>i!==me&&i!==safe).sort(()=>Math.random()-.5)].slice(0,n),w=1.12-r*.1;for(const i of L)beam(e,lane(i),w,{f:e.sk==='sol'?.55:.36});const v=W().zones[zoneAt(G.d)].coin;for(let i=0;i<3;i++)drop('coin',lane(safe),-20-i*34,0,G.ry/w,{val:v,s:i,row:0})},
  barrido(e,r){const q=S1(),st=.56-r*.05;for(let i=0;i<3;i++)beam(e,lane(q>0?i:LN-1-i),1,{dl:i*st,f:.4})},
  alterno(e,r){const n=3+(r>1?1:0),p=Math.random()<.5?0:1,w=1.02-r*.07;for(let j=0;j<n;j++)for(const i of(j+p)%2?[1,3]:[0,2])beam(e,lane(i),w,{dl:j*(w+.42)})},
  perse(e,r){const n=2+Math.min(2,r);for(let j=0;j<n;j++)beam(e,G.x,1.12-r*.06,{tr:1,hw:36,dl:j*1.28,f:.34})},
  barre(e,r){const q=S1(),T0=1.75-r*.12,x0=q>0?34:PW-34;beam(e,x0,1.25,{hw:36,f:T0,vx:q*(PW*.62)/T0})},
  muro(e,r){const n=1+(r>0?1:0)+(r>2?1:0);let g=G.x;for(let i=0;i<n;i++){g=clamp(g+S1()*rnd(70,150),66,PW-66);e.wl.push({y:-30-i*250,v:215+r*14,gx:g,gw:122+shipR()*1.1})}},
  anillo(e){if(!TRK[S.ship]){ATK.muro(e,1);return}G.tc=Math.min(G.tc,.9);e.wl.push({y:-140,v:235,gx:0,gw:0});toast('¡Acrobacia!','No hay hueco: atraviésalo',1);Snd.lock()},
  granizo(e,r){const n=8+r*3;for(let i=0;i<n;i++)later(e,.5+i*.23,()=>drop('granizo',clamp((Math.random()<.45?G.x:rnd(20,PW-20))+rnd(-40,40),18,PW-18),e.y+44,rnd(-24,24),rnd(215,285)))},
  picado(e,r){const n=2+r;for(let j=0;j<n;j++)beam(e,G.x,1.15-r*.08,{tr:1,hw:44,dl:j*1.72,f:.66})},
  bandada(e,r){const g=clamp(G.x+S1()*rnd(60,130),50,PW-50);for(let i=0;i<9;i++){const x=i*48+3;if(Math.abs(x-g)<44+shipR())continue;drop('bird',x,-26-Math.abs(x-g)*.34,0,150+r*22,{nm:0})}},
  plof(e,r){const n=6+r*2;for(let i=0;i<n;i++)later(e,.35+i*.3,()=>{drop('plof',e.x+rnd(-8,8),e.y+34,(G.x-e.x)*.22,rnd(200,250));Snd.plof()})},
  orbes(e,r){const n=3+r;for(let i=0;i<n;i++)later(e,.5+i*(.95-r*.1),()=>{const k=Math.random(),sp=205+r*24,X=e.x,Y=e.y+34,go=a=>drop('orb',X,Y,Math.sin(a)*sp,Math.cos(a)*sp),aim=clamp(Math.atan2(G.x-X,G.ry-Y),-.8,.8);if(k<.4)go(aim);else if(k<.78)for(const q of[-.34,0,.34])go(aim+q);else for(let j=-2;j<=2;j++)go(j*.3+rnd(-.08,.08));Snd.laser((X-195)/200);P('glint',X,Y,{r0:34,r1:4,m:.25,add:1})})},
  misil(e,r){const n=2+r;for(let i=0;i<n;i++)later(e,.5+i*.62,()=>{const q=i%2?1:-1;drop('misil',clamp(e.x+q*74,24,PW-24),e.y+10,q*60,185+r*10,{hm:1.9,a:0});Snd.shot()})}};
function attack(e,list,r){let L=list.filter(k=>k!==e.last);if(!L.length)L=list;const k=L[Math.floor(Math.random()*L.length)];e.last=k;e.q=k;e.qt=0;ATK[k](e,r)}
const evBusy=e=>e.bm.length||e.wl.length||e.tm.length||e.wd;
const wdStep=(e,dt)=>{const w=e.wd;w.t-=dt;const v=(w.c?clamp((e.x-G.x)/60,-1,1)*w.v:w.v)*clamp(w.t*3,0,1)*clamp((w.T-w.t)*2.5,0,1);if(!G.tk){G.tx+=v*dt;if(drag)drag.t+=v*dt}if(w.t<=0){e.wd=null;G.q.ray++}};
function evStep(dt){
  if(!G.ev){const n=G.evq&&G.evq[0];if(!n)return;if(n.k==='belt'&&!G.belt)G.belt={a:n.d+200,b:n.d+200+(S.world?5600:4200),x:PW/2};if(G.d<n.d)return;
    G.evq.shift();const B=BOSS[n.k],hp=B?(n.k==='ovni'&&!S.world?2:B.hp):0;G.ev={k:n.k,t:0,w:0,ph:3,pt:0,hp,h0:hp,sk:B?B.sk:'sol',x:PW/2,y:-190,at:2.2,pl:1.6,sh:null,bm:[],wl:[],tm:[],q:null,pz:B?2.1:1.4,last:''};if(B&&!real){S.ju=0;S.jl=BK.indexOf(n.k)+1}
    if(B)toast(B.n,B.s,1);else toast(EVN[n.k][0],EVN[n.k][1]);if(n.k==='gaviota')Snd.gull();Snd.bossIn();buzz('low');if(B||n.k==='solar'||n.k==='cometa')Snd.mood='boss';return}
  const e=G.ev;e.t+=dt;if(e.wd)wdStep(e,dt);if(e.bm.length)beamsStep(e,dt);if(e.wl.length)wallsStep(e,dt);for(const q of e.tm)q.t-=dt;for(const q of e.tm.filter(q=>q.t<=0))if(e.dead===undefined)q.f();e.tm=e.tm.filter(q=>q.t>0);if(G.mode!=='fly'||G.ev!==e)return;
  const coin=W().zones[zoneAt(G.d)].coin;
  if(e.k==='belt'){if(G.d>G.belt.b+260){G.belt=null;evEnd(1)}return}
  if(e.k==='solar'){if(evBusy(e))return;if((e.pz-=dt)>0)return;if(e.w>=7){evEnd(1);return}attack(e,e.w%2?['barrido','alterno','perse']:['pares','barrido'],Math.floor(e.w/3));e.w++;e.pz=.45;return}
  if(e.k==='cometa'){e.pt+=dt;
    if(e.ph===3){if(e.pt>(e.w?.5:1.5)){if(e.w>=6){evEnd(1);return}e.w++;e.pt=0;e.ph=0;const o=e.w>2&&Math.random()<.34?1:G.x<PW/2?0:2;e.cx=[92,PW/2,PW-92][o];e.cw=o===1?72:98;e.wt=Math.max(.95,1.5-e.w*.1);Snd.warn((e.cx-195)/200)}}
    else if(e.ph===0){if(e.pt>e.wt){e.ph=1;e.pt=0;e.y=-170;e.hitS={};Snd.comet((e.cx-195)/200);buzz('low')}}
    else if(e.ph===1){e.y+=(H+420)/.95*dt;G.shake=calm?0:Math.max(G.shake,5);if(Math.random()<dt*50)P(Math.random()<.5?'shard':'glint',e.cx+rnd(-60,60),e.y-rnd(0,120),{vx:rnd(-120,120),vy:rnd(-40,120),r0:rnd(6,12),r1:3,m:rnd(.5,1),rot:rnd(0,6),vr:rnd(-8,8)});
      if(Math.abs(e.y-G.ry)<96&&Math.abs(G.x-e.cx)<e.cw-6+shipR()*.4)hurt('cometa',e.cx-G.x,0,e.hitS);if(e.y>H+250){e.ph=3;e.pt=0;e.cx=undefined}}
    return}
  if(e.k==='chorro'){if(!e.go){e.go=1;Snd.turbo();buzz('turbo');const n=26,l=[],q=S1(),v=evVmax(vmax());for(let i=0;i<n;i++)l.push([G.d+G.ry+90+i*v*.21,PW/2+q*Math.sin(i*.42)*112,i===n-1]);group(l)}if(e.t>6.6)evEnd(1);return}
  if(e.k==='carga'){const out=e.t>9.5;e.y=lerp(e.y,out?-190:122,1-Math.exp(-dt*(out?3:2.4)));e.x=PW/2+Math.sin(e.t*1.05)*128;if(e.t>1.3&&!out&&(e.at-=dt*4)<=0){e.at=.9;e.w++;if(e.w%9===0)drop('big',e.x,e.y+34,0,170,{val:coin*6,row:0});else drop('coin',e.x+rnd(-5,5),e.y+30,0,190,{val:coin,s:e.w*.3,row:0});P('glint',e.x,e.y+34,{r0:16,r1:3,m:.2,add:1})}if(e.t>10.6)evEnd(1);return}
  if(e.k==='estrellas'){if(e.t<9){if((e.at-=dt*6)<=0){e.at=rnd(1.1,2.1);const x=rnd(30,PW-30),vx=rnd(-70,70);drop('coin',x-vx*1.1,-24,vx,rnd(300,400),{val:coin,star:1,row:0})}if((e.pl-=dt)<=0){e.pl=rnd(1.1,1.7);const x=clamp(G.x+rnd(-130,130),30,PW-30),vx=rnd(-50,50);G.ents.push({k:S.world?'comet':'meteor',d:G.d+G.ry+Math.max(120,G.v*.6),x:x-vx*1.4,cx:x,vx,vd:-rnd(80,150),a:0,va:0,s:0,wave:0,near:99,ap:0})}}if(e.t>10.4)evEnd(1);return}
  bossStep(e,dt,coin);
}
function bossStep(e,dt,coin){
  const B=BOSS[e.k],r=e.h0-e.hp;
  for(const q of G.ents)if(q.hm>0){q.hm-=dt;q.vx+=clamp((G.x-q.x)*3.2,-260,260)*dt;q.vx=clamp(q.vx,-150,150);q.a=clamp(-q.vx/260,-.6,.6);if(Math.random()<dt*30)P('smoke',q.x,sy(q.d)-14,{vx:rnd(-8,8),vy:-20,r0:4,r1:12,m:.5,a:.5})}
  if(G.ents.some(q=>q.fz>0))fuseStep(dt);
  if(e.dead!==undefined){dieStep(e,dt,coin);return}
  if(e.out){e.y-=300*dt;if(e.y<-200)evEnd(0);return}
  const dive=e.bm.find(b=>b.k==='pico'&&b.t>b.w-.1),bt=e.bm.find(b=>b.t>=0&&!b.st&&(b.k==='laser'||(b.k==='ojo'||b.k==='gamma'||b.k==='fuego'||b.k==='foco')&&(b.vx||b.sn)));
  e.y=lerp(e.y,dive?-190:B.y*Math.min(1,H/680)+Math.sin(e.t*(e.k==='gaviota'?3:1.7))*(e.k==='nube'||e.k==='mancha'?5:MOVE[e.k]==='ocho'?24:11),1-Math.exp(-dt*(dive?9:2.6)));
  const gx=bt?bt.x:bossGo(e,dt);e.x=lerp(e.x,gx,1-Math.exp(-dt*(bt?14:4)));
  if(e.hit>0)e.hit-=dt*2.4;
  if(e.t>52&&!evBusy(e)){e.out=1;toast(e.k==='gaviota'?'Ha visto un barco pesquero':e.k==='helio'||e.k==='mancha'?'Lo dejas atrás':'Se cansa de ti y se va');return}
  if(e.sh){e.sh.t+=dt*2.4;if(e.sh.t>=1){e.sh=null;e.hp--;e.hit=1;e.bm=[];e.wl=[];e.tm=[];G.flash=.3;G.shake=calm?0:12;Snd.bossHit(e.k);buzz('hit');burst(e.x,e.y+14,26,340,{r0:7,r1:1,m:.6,add:1});if(e.k==='gaviota')debris('bird',e.x,e.y,2);else if(e.k==='guarda')debris('ast2',e.x,e.y,1);else if(e.k==='ovni')debris('sat',e.x,e.y,1);else if(e.k==='kraken'||e.k==='reina')debris('ice',e.x,e.y,1.500);else if(e.k==='dragon')debris('kite',e.x,e.y,1.500);else if(e.k==='zepelin')debris('plane',e.x,e.y,1);else if(e.k==='arana'||e.k==='coloso')nuts(e.x,e.y,14);else if(e.k==='cabezudo')debris('kite',e.x,e.y,1.500);else if(e.k==='gargola'||e.k==='escarabajo')debris('ast2',e.x,e.y,1);else if(e.k==='pinguino')debris('ice',e.x,e.y,1.300);else if(e.k==='tornado')burst(e.x,e.y,12,240,{s:'puff',r0:12,r1:40,m:.7,a:.7});e.pz=1.5;if(e.hp<=0)dieStart(e);else say(e.hp===1?'¡Uno más!':'¡Tocado!',e.x,e.y+96,'#fff',26)}return}
  if(e.q&&!evBusy(e)){e.q=null;e.pz=e.hu_?1.7:.95-r*.08;e.hu_=0;e.n=(e.n||0)+1;if(!G.ents.some(q=>q.it)){const x=clamp(G.x+S1()*rnd(70,150),40,PW-40);drop(B.it,x,-24,0,190,{it:1})}}
  if(!e.q&&(e.pz-=dt)<=0)attack(e,B.atk[Math.min(r,B.atk.length-1)],Math.min(2,r));
}
function evItem(y){const e=G.ev;G.fuel=Math.min(tankS(),G.fuel+1);if(!e||!isBoss(e.k)||e.dead!==undefined||e.sh){G.coins+=5;return}e.sh={t:0,x:G.x,y:G.ry-46};Snd.shot();buzz('turbo');burst(G.x,G.ry-46,12,220,{r0:6,r1:1,m:.4,add:1})}

/* --- dibujo de franjas y muros --- */
function beamDraw(e,b){if(b.t<0)return;const x=b.x-b.hw,w2=b.hw*2,[A,B2,C]=SKIN[b.k],top=isBoss(e.k)?Math.max(-20,e.y+(e.k==='nube'?34:26)):-20;
  if(b.t<b.w){const q=clamp(b.t/b.w,0,1),bl=.5+.5*Math.sin(b.t*(12+q*26));c.globalAlpha=.1+q*.2+bl*.08+(b.lk?.14:0);c.fillStyle=lg(c,0,0,0,H,A,B2);c.fillRect(x,-20,w2,H+40);c.globalAlpha=.5+bl*.4;c.fillStyle=C;c.fillRect(x,-20,1.6,H+40);c.fillRect(x+w2-1.6,-20,1.6,H+40);c.globalAlpha=1;
    if(b.tr){const y=G.ry-4,r=lerp(74,34,q);c.strokeStyle=b.lk?'#ff4a38':C;c.lineWidth=b.lk?3.4:2.2;c.globalAlpha=.95;for(let i=0;i<4;i++){const a=i*Math.PI/2+(b.lk?0:b.t*1.6);c.beginPath();c.arc(b.x,y,r,a+.25,a+Math.PI/2-.25);c.stroke()}c.globalAlpha=1}else put('warn',b.x,isBoss(e.k)?Math.min(e.y+(e.k==='nube'?126:112),322):92+Math.sin(b.t*18)*3,0,.9+bl*.25);
    if(b.k==='rayo')for(let i=0;i<1+q*2;i++)if(Math.random()<.5){const a=rnd(-26,26);ln(c,`M${b.x+a} ${top}L${b.x+a+rnd(-9,9)} ${top+14}L${b.x+a+rnd(-9,9)} ${top+30}`,'#e6f6ff',1.6)}
    if(b.k==='laser'||b.k==='ojo'||b.k==='gamma'||b.k==='fuego'||b.k==='prisma'||b.k==='foco'){add_(1);c.globalAlpha=q;blob(b.k==='gamma'?'glowB':'glowR',b.x,top+6,14+q*22+bl*6);c.globalAlpha=1;add_(0)}return}
  const u=(b.t-b.w)/b.f;if(b.k==='pico'){gullDive(b);return}if(b.k==='tent'){tentacle(b);return}if(b.k==='puno'){fistDraw(b);return}
  if(b.k==='rayo'){add_(1);c.globalAlpha=Math.max(0,1-u);c.fillStyle=lg(c,x,0,x+w2,0,'#6cc4ff00','#bfeaffc0','#6cc4ff00');c.fillRect(x,top,w2,H+40);for(let j=0;j<3;j++){let s=`M${b.x} ${top}`,y=top,q=b.x;while(y<H+10){y+=rnd(22,48);q=clamp(q+rnd(-24,24),x+10,x+w2-10);s+=`L${q} ${y}`;if(j===2&&Math.random()<.35)s+=`L${q+rnd(-30,30)} ${y+rnd(10,26)}M${q} ${y}`}ln(c,s,['#9fdcff','#ffffff','#d8f2ff'][j],[7,2.8,1.4][j])}blob('glowB',b.x,H-20,70);c.globalAlpha=1;add_(0);return}
  const w=Math.sin(Math.min(1,u)*Math.PI)**(b.vx?.16:.4),hot=b.k==='gamma'?['#5a2ad000','#7a4af0d0','#c8b0ff','#ffffff']:b.k==='canto'?['#8a3ad000','#d06ae0d0','#ffc0ec','#ffffff']:b.k==='sol'?['#ff3a1000','#ff5a1ad0','#ffb04a','#fffbe6']:b.k==='fuego'||b.k==='canon'?['#ff4a1000','#ff6a1ad0','#ffc04a','#fffbe0']:b.k==='prisma'?['#6a5aff00','#8a7affd0','#d0d8ff','#ffffff']:b.k==='foco'?['#ffb01c00','#ffc02ad0','#ffec9a','#ffffff']:b.k==='ojo'?['#ff1a1000','#e0201ad0','#ff8a6a','#fff0ea']:[B2+'00',A+'d0',C,'#ffffff'],m=b.x,h2=b.hw*1.04;c.fillStyle=lg(c,m-h2*w,0,m+h2*w,0,[0,hot[0]],[.18,hot[1]],[.36,hot[2]],[.5,hot[3]],[.64,hot[2]],[.82,hot[1]],[1,hot[0]]);c.fillRect(m-h2*w,top,h2*2*w,H+40);add_(1);for(let j=0;j<6;j++){c.globalAlpha=.45;blob(b.k==='sol'||b.k==='fuego'||b.k==='canon'||b.k==='foco'?'fire':b.k==='gamma'||b.k==='prisma'?'glowB':'glowR',m+Math.sin(clock*30+j*2)*b.hw*.36,((clock*1500+j*170)%(H+120))-60,b.hw*1.1)}c.globalAlpha=1;add_(0)}
function wallDraw(e,w){if(w.y<-40)return;if(w.web){webDraw(w);return}const ry2=e.sk==='rayo'||e.sk==='tent'||e.sk==='gamma'||e.sk==='prisma'||e.sk==='canto',y=w.y,seg=(a,b)=>{if(b-a<4)return;add_(1);c.globalAlpha=.55;c.fillStyle=lg(c,0,y-22,0,y+22,ry2?'#3a8cff00':'#ff2a1a00',ry2?'#8ad4ff':'#ff6a4a',ry2?'#3a8cff00':'#ff2a1a00');c.fillRect(a,y-22,b-a,44);c.globalAlpha=1;for(let j=0;j<2;j++){let s=`M${a} ${y}`,x=a;while(x<b-14){x+=rnd(14,30);s+=`L${Math.min(x,b)} ${y+rnd(-8,8)}`}ln(c,s+`L${b} ${y}`,j?'#fff':ry2?'#9fdcff':'#ffb0a0',j?2.2:6)}add_(0)};
  if(!w.gw){seg(L0(),R0());c.globalAlpha=.6+.4*Math.sin(clock*14);put('warn',PW/2,y-30,0,1);c.globalAlpha=1;return}const a=w.gx-w.gw/2,b=w.gx+w.gw/2;seg(L0(),a);seg(b,R0());for(const x of[a,b]){add_(1);blob(ry2?'glowB':'glowR',x,y,24);add_(0);el(c,x,y,6,6,'#fff')}c.globalAlpha=.5+.3*Math.sin(clock*8);ln(c,`M${w.gx-9} ${y-7}L${w.gx} ${y+3}L${w.gx+9} ${y-7}`,'#ffffff',3);c.globalAlpha=1}
