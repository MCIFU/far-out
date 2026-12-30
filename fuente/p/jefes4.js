/* ==================== cada jefe, a su manera: ataques que solo tiene él, forma de moverse y vida ==================== */
Object.assign(ATK,{
  /* ovni: tres platillos pequeños que cruzan en diagonal */
  platillos(e,r){const n=3+r;for(let i=0;i<n;i++)later(e,.4+i*.7,()=>{const q=i%2?1:-1;drop('ufo',q>0?-20:PW+20,60+rnd(0,60),q*rnd(95,130),rnd(120,150),{z:.62,nm:0});Snd.laser(-q*.5)})},
  /* Sol: arden los lados, luego el centro, y vuelta a empezar */
  corona(e,r){const n=2+(r>1?1:0);for(let j=0;j<n;j++)for(const x of j%2?[PW/2]:[56,PW-56])beam(e,x,1.150,{hw:j%2?72:54,dl:j*1.650,f:.5})},
  /* Mancha: centellas que bajan haciendo eses */
  centellas(e,r){const n=4+r*2;for(let i=0;i<n;i++)later(e,.4+i*.55,()=>{const x=rnd(90,PW-90);drop('orb',x,e.y+40,0,150+r*12,{wave:78,hz:2.300,s:i*1.500})})},
  /* dragón: una llamarada que serpentea; el hueco va por detrás */
  aliento(e,r){beam(e,PW/2,1.300,{hw:46,f:2.900,sn:2.100+r*.2,am:128*S1(),x0:PW/2})},
  /* araña: telas cuyo hueco se mueve */
  telabaila(e,r){let g=G.x;for(let i=0;i<1+(r>1?1:0);i++){g=clamp(g+S1()*rnd(50,100),96,PW-96);e.wl.push({y:-40-i*270,v:170+r*10,gx:g,g0:g,sw:rnd(.1,6),gw:136+shipR()*1.100,web:1})}Snd.web()},
  /* coloso: un desfile de juguetes en formación */
  juguetes(e,r){const n=2+(r>0?1:0);for(let i=0;i<n;i++)later(e,.4+i*1.350,()=>{const q=i%2?1:-1,x=PW/2+q*rnd(60,120);for(let j=-1;j<=1;j++)drop('drone',x+j*44,-26-(1-Math.abs(j))*34,-q*46,165+r*12,{nm:0});Snd.wing()})},
  /* abismo: lo que se cae hacia él, y sale disparado */
  rocas(e,r){const n=5+r;for(let i=0;i<n;i++)later(e,.3+i*.5,()=>{const q=i%2?1:-1;drop('ast0',q>0?-16:PW+16,rnd(40,150),q*rnd(100,150),rnd(130,175),{va:q*4,nm:0})})},
  /* cabezudo: tres escobazos de lado a lado */
  escobazo(e,r){const q=S1(),T0=1.150;for(let j=0;j<1+(r>0?1:0);j++){const s=j%2?-q:q;beam(e,s>0?40:PW-40,1.200,{hw:40,f:T0,vx:s*(PW*.56)/T0,dl:j*2.700})}},
  /* ballena: coletazo. Una ola con el hueco ancho en un lado */
  coletazo(e,r){const q=S1();e.wl.push({y:-60,v:165+r*10,gx:PW/2+q*96,gw:172});if(r>1)e.wl.push({y:-360,v:165+r*10,gx:PW/2-q*96,gw:172})}});
/* qué hace cada uno, según lo enfadado que está */
const ATQ={
  gaviota:[['picado','plof'],['bandada','picado','plof']],
  nube:[['pares','granizo'],['barrido','granizo','pares']],
  ovni:[['orbes','platillos'],['barre','platillos','orbes']],
  guarda:[['misil','perse'],['muro','misil'],['anillo','perse','misil']],
  helio:[['bolas','corona'],['corona','bolas']],
  mancha:[['remolino','centellas'],['centellas','remolino']],
  kraken:[['brazos','tinta'],['abrazo','tinta','brazos']],
  ballena:[['burbujas','canto'],['coletazo','burbujas','canto']],
  abismo:[['succion','rocas'],['rocas','barre'],['anillo','succion','rocas']],
  dragon:[['petardos','cometas'],['aliento','petardos','cometas']],
  zepelin:[['canones','bombas'],['bombas','canones']],
  arana:[['tela','tuercas'],['telabaila','tuercas']],
  reina:[['esquirlas','prisma'],['prisma','esquirlas']],
  coloso:[['punos','juguetes'],['juguetes','punos']],
  cabezudo:[['caramelos','escobazo'],['escobazo','caramelos']],
  gargola:[['cascotes','alterno'],['alterno','cascotes']],
  tornado:[['vacas','soplo'],['soplo','vacas']],
  escarabajo:[['bolas','barrido'],['barrido','bolas']],
  pinguino:[['nieve','carambanos'],['carambanos','nieve']]};
const VIDA={gaviota:2,nube:2,ovni:3,guarda:3,helio:3,mancha:3,kraken:3,ballena:3,abismo:4,dragon:2,zepelin:3,arana:3,reina:3,coloso:3,cabezudo:2,gargola:2,tornado:2,escarabajo:2,pinguino:2};
for(const k in ATQ){BOSS[k].atk=ATQ[k];BOSS[k].hp=VIDA[k]}
/* cómo se mueve: sigue (te va detrás) · salta (de carril en carril) · ocho (dibuja un ocho) · los demás se balancean */
const MOVE={gaviota:'ocho',dragon:'ocho',tornado:'ocho',ballena:'ocho',ovni:'salta',arana:'salta',reina:'salta',pinguino:'salta',zepelin:'sigue',guarda:'sigue',cabezudo:'sigue',kraken:'sigue'};
function bossGo(e,dt){const m=MOVE[e.k],[f,A]=SWAY[e.k];if(m==='sigue'){e.mx=lerp(e.mx??PW/2,clamp(G.x,90,PW-90),1-Math.exp(-dt*.8));return e.mx}
  if(m==='salta'){if((e.mj=(e.mj??1.200)-dt)<=0){e.mj=rnd(1.500,2.400);e.mx=rnd(90,PW-90)}return e.mx??PW/2}
  return PW/2+Math.sin(e.t*f)*A*Math.min(1,e.t/2)}
/* botín: una mejora rara o ultra para elegir en el taller, un poco de combustible, dos golpes reparados y monedas de verdad */
function botin(e,first){if(real)return 0;S.bq=Math.min(9,S.bq+1);G.fuel=Math.min(tankS(),G.fuel+tankS()*.05);G.fp=1;G.hp=Math.min(hpMax(),G.hp+2);G.hpM=Math.max(G.hpM,G.hp);G.btn=1;const p=r5(AVG[S.ship]*(first?.45:.3));gain_(p);return p}
/* la zona que golpea es más pequeña que el dibujo: el borde perdona, y se cabe por sitios estrechos */
for(const k in T)T[k].h=T[k].h.map(([x,y,r])=>[x*(r>9?.94:1),y*(r>9?.94:1),r>9?r*.8:r*.88]);
