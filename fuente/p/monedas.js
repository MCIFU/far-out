/* ==================== monedas: cómo entran, qué formas hacen, las tres sorpresas y cómo se cogen ==================== */
const eBoun=t=>{t=clamp(t,0,1);const n=7.5625,d=2.75;return t<1/d?n*t*t:t<2/d?n*(t-=1.5/d)*t+.75:t<2.5/d?n*(t-=2.25/d)*t+.9375:n*(t-=2.625/d)*t+.984375};
/* entradas: 0 salta · 1 cae y rebota · 3 llega girando · 4 el camino se dibuja solo: cada moneda sale de la anterior · 5 la figura se abre desde el centro, en orden.
   Solo cambian el dibujo: la moneda siempre está donde toca cogerla */
const ENT_T=[.3,.5,.3,.42,.24,.42];
function coinIn(e,y){const T0=ENT_T[e.en|0],p=clamp((e.ap-(e.en===5?Math.min(.25,(e.i|0)*.014):0))/T0,0,1);let ox=0,oy=0,k=1,sp=0;if(e.pull||p>=1)return[0,0,1,0,1];
  if(e.en===1){oy=-120*(1-eBoun(p));k=Math.min(1,p*4)}else if(e.en===3){k=1+1.500*(1-eOut(p));sp=(1-p)*14}
  else if(e.en===4){const q=eOut(p);if(e.pv){ox=(e.pv.x-e.x)*(1-q);oy=(e.d-e.pv.d)*(1-q)}k=back(p);sp=(1-p)*7}else if(e.en===5&&e.o5){const q=eBack(p);ox=(e.o5[0]-e.x)*(1-q);oy=(e.d-e.o5[1])*(1-q);k=p<=0?0:.35+.65*q;sp=(1-p)*5}else k=back(p);return[ox,oy,k,sp,p]}
/* el hilo de luz que une un camino: se ve de un vistazo por dónde va. Todo en un solo trazo */
function hiloDraw(){let n=0;c.beginPath();for(const e of G.ents){if(!e.pt||!e.pv||e.pull||e.ap<=0||e.pv.ya||e.pv.pull)continue;const y=sy(e.d);if(y>H+40)continue;c.moveTo(e.pv.x,sy(e.pv.d));c.lineTo(e.x,y);n++}if(!n)return;c.lineCap='round';c.strokeStyle='#fff0b0';c.globalAlpha=.2;c.lineWidth=9;c.stroke();c.globalAlpha=.34;c.lineWidth=2.200;c.stroke();c.globalAlpha=1}
/* la moneda, con su canto, su brillo y, cuando la llama el imán, estirada y con cola */
function coinDraw(e,y){if(e.ap<=0)return;const[ox,oy,k,sp,p]=coinIn(e,y),X=e.x+ox,Y=y+oy+(e.pull?0:Math.sin(clock*2.400+e.s)*1.600);
  if(e.pull&&e.qx!==undefined){const vx=X-e.qx,vy=Y-e.qy,v=Math.hypot(vx,vy);if(v>1.500){const a=Math.atan2(vy,vx),l=Math.min(46,v*4.200),z=clamp(v/26,0,.5);c.strokeStyle=lg(c,X-Math.cos(a)*l,Y-Math.sin(a)*l,X,Y,'#ff9a2000','#ffd968d0');c.lineWidth=14;c.lineCap='round';c.beginPath();c.moveTo(X-Math.cos(a)*l,Y-Math.sin(a)*l);c.lineTo(X,Y);c.stroke();
      c.save();c.translate(X,Y);c.rotate(a);c.scale(1+z,1-z*.55);c.rotate(-a);const s=SP.coin;c.drawImage(s.o,-s.w/2,-s.h/2,s.w,s.h);c.restore();e.qx=X;e.qy=Y;return}}
  if(p<1&&p>0){add_(1);c.globalAlpha=(1-p)*.9;blob('sun',X,Y,16+18*(1-p));c.globalAlpha=1;add_(0)}
  e.qx=X;e.qy=Y;const q=Math.cos(clock*3.200+e.s+sp);put('coin',X,Y,0,Math.max(.22,Math.abs(q))*k,k);if(q>.985&&!sp){add_(1);blob('glint',X-4,Y-5,12);add_(0)}}

/* filas que se mueven: basta con tres de cada cuatro, y dejar alguna no rompe la racha */
const softRow=n0=>{const e=G.ents[n0],r=e&&rows[e.row];if(r){r.sf=1;r.of=Math.ceil(r.of*.75)}};
/* ---------- formas nuevas ---------- */
FIG.push(['...#...','..###..','#######','.#####.','.##.##.','.#...#.'],['#..#..#','##.#.##','#######','#######','.#####.'],['...##..','#.####.','###.###','#######','#.####.','...##..'],['...#...','..###..','..#.#..','..###..','.#####.','##.O.##','#..#..#'],['..##...','.##....','#####..','..####.','...##..','..##...','.#.....']);
/* una serpiente que ondula mientras te acercas */
SEC.snake=(d,s,P)=>{const n=13,st=40,a=rnd(50,74),q=S1(),l=[];for(let i=0;i<n;i++)l.push([d+s*.2+i*st,PW/2]);const n0=G.ents.length;group(l);const L=G.ents.slice(n0);L.forEach((e,i)=>{e.wave=a;e.s=i*.44*q;e.hz=clamp(vmax()/170,.45,1.900)});softRow(n0);const top=d+s*.2+n*st;add(pick(P.st),d+s*.2+n*st*.33,q>0?34:PW-34,still);add(pick(P.st),d+s*.2+n*st*.8,q>0?PW-34:34,still);return top-d+s*.35};
/* una noria: dos aros que giran al revés y una grande en medio */
SEC.wheel=(d,s,P)=>{const R=78,cx=rnd(R+34,PW-R-34),dc=d+s*.35+R,q=S1(),l=[],n0=G.ents.length;for(let i=0;i<10;i++)l.push([dc,cx]);for(let i=0;i<5;i++)l.push([dc,cx]);l.push([dc,cx,1]);group(l);G.ents.slice(n0).forEach((e,i)=>{if(i<15)e.orb=i<10?[cx,dc,R,i/10*TAU,1.300*q]:[cx,dc,R*.5,(i-10)/5*TAU,-1.900*q];e.en=5;e.o5=[cx,dc]});softRow(n0);add(pick(P.st),dc+R+rad(P.st[0])+26,cx<PW/2?cx+R+50:cx-R-50,still);return s*.6+R*2};
/* un embudo que se va cerrando hasta una grande */
SEC.funnel=(d,s)=>{const L=s*2.300,cx=PW/2+rnd(-34,34),q=S1();path(d+s*.15,L,u=>cx+q*Math.cos(u*TAU*1.900)*112*(1-u)**.8,44,1);return L+s*.45};
/* dos filas en paralelo que se separan y se vuelven a juntar */
SEC.rails=(d,s,P)=>{const L=s*2.100,n=Math.round(L/46),l=[];for(let i=0;i<=n;i++){const u=i/n,w=26+Math.sin(u*Math.PI)*70;l.push([d+s*.15+u*L,PW/2+(i%2?-1:1)*w])}l.push([d+s*.15+L+46,PW/2,1]);group(l);add(pick(P.st),d+s*.15+L*.5,PW/2,still);return L+s*.6};
/* una espiral que se enrosca hasta una grande */
SEC.spiral=(d,s,P)=>{const n=17,R=92,cx=rnd(R+26,PW-R-26),dc=d+s*.3+R,q=S1(),l=[];for(let i=0;i<n;i++){const u=i/n,a=-Math.PI/2+q*u*TAU*1.650,r=R*(1-u*.78);l.push([dc+Math.sin(a)*r,cx+Math.cos(a)*r])}l.push([dc,cx,1]);group(l,1);return s*.55+R*2};
/* flechas que señalan por dónde sigue lo bueno */
SEC.chev=(d,s,P)=>{const q=S1(),l=[];let x=clamp(G.lx,96,PW-96);for(let j=0;j<4;j++){const y=d+s*.2+j*78;for(let i=-2;i<=2;i++)l.push([y-Math.abs(i)*22,x+i*27]);x=clamp(x+q*46,80,PW-80)}l.push([d+s*.2+4*78,x,1]);group(l);add(pick(P.st),d+s*.2+130,x>PW/2?46:PW-46,still);return 4*78+s*.45};
const SECW={spiral:1.500,chev:1.300,snake:1.700,wheel:1.500,funnel:1.500,rails:1.400};

/* ---------- sorpresas: una hucha que se rompe, una moneda con alas que huye y fuegos artificiales ---------- */
const suVal=()=>W().zones[zoneAt(G.d)].coin;
/* lo que nace mientras se repasa la lista de cosas se apunta aquí y entra en el fotograma siguiente */
const luego_=[];
function suStep(dt){if(luego_.length)for(const f of luego_.splice(0))f();if(G.ch||G.mode!=='fly')return;if(G.t<G.nSu||G.ents.some(e=>e.sp)||evHold()||G.d>W().goal-1500)return;G.nSu=G.t+rnd(17,29);let k;do k=pick(['hu','al','fw']);while(k===G.lSu);G.lSu=k;
  const x=rnd(70,PW-70),up=G.ry+50;if(k==='hu')G.ents.push({k,sp:1,d:G.d+up,x,cx:x,vx:0,vd:0,a:0,va:0,s:rnd(0,9),ap:0,wave:34,near:99});
  else if(k==='al'){G.ents.push({k,sp:1,d:G.d+up,x,vx:0,vd:0,a:0,va:0,s:rnd(0,9),ap:0,t:0,dr:.5,near:99});Snd.wing()}
  else{G.ents.push({k,sp:1,d:G.d-(H-G.ry)-30,x,vx:0,vd:0,a:0,va:0,s:0,ap:1,t:0,near:99});Snd.fizz()}}
/* devuelve si sigue viva */
function suTick(e,dt,dx,dy){const y=sy(e.d),v=suVal();
  if(e.k==='hu'){if(Math.abs(dx)<44&&Math.abs(dy)<62){luego_.push(()=>huBreak(e,y));return false}return dy<200}
  if(e.k==='al'){e.t+=dt;const y1=lerp(-24,G.ry-92,clamp((e.t-.2)/5.200,0,1)**.8),X=PW/2+Math.sin(e.t*1.500+e.s)*(PW/2-54)*.9+Math.sin(e.t*3.700+e.s)*16;if(e.t<6.600){e.d=G.d+(G.ry-y1);e.x=X;e.y0=y1}else e.d+=(G.v+520)*dt;
    if((e.dr-=dt)<=0&&e.t<6.300&&y>10){e.dr=.34;{const q={k:'coin',d:e.d-16,x:e.x,cx:e.x,vx:0,vd:0,a:0,va:0,s:e.t*4,val:v,row:0,ap:.01,en:3,i:0};luego_.push(()=>G.ents.push(q))}P('spark',e.x,y+12,{vy:70,r0:3,r1:.5,m:.5,add:1})}
    if(Math.abs(dx)<48&&Math.abs(dy)<96&&e.t>.8){const g=Math.max(3,Math.round(v*16))*G.cv;gain_(g);say('¡Te pillé! +'+g,G.x,G.ry-92,'#ffd968',30);Snd.big();Snd.row(4);buzz('best');rings.push({x:e.x,y,l:.15});burst(e.x,y,20,260,{r0:7,r1:1,m:.6,add:1});for(let i=0;i<8;i++){P('pluma',e.x,y,{vx:rnd(-120,120),vy:rnd(-140,20),r0:9,r1:8,m:1.300,rot:rnd(0,6),vr:rnd(-5,5),g:90});flies.push({x:e.x+rnd(-16,16),y:y+rnd(-16,16),l:-i*.08})}return false}
    return y>-90}
  e.t+=dt;const q=clamp(e.t/.95,0,1),y1=lerp(H+30,G.ry-300<70?70:G.ry-300,1-(1-q)**2);e.d=G.d+(G.ry-y1);P('spark',e.x+rnd(-2,2),y1+16,{vx:rnd(-16,16),vy:rnd(60,150),r0:rnd(3,6),r1:.6,m:.5,add:1});
  if(q>=1){luego_.push(()=>fwOpen(e,y1));return false}return true}
/* rompe la hucha: las monedas saltan, dudan un instante y van hacia ti */
function huBreak(e,y){const v=suVal();Snd.smash(0);Snd.big();buzz('big');G.shake=calm?0:5;rings.push({x:e.x,y,l:.1});for(let i=0;i<11;i++)P('hub'+i%3,e.x+rnd(-14,14),y+rnd(-12,12),{vx:rnd(-210,210),vy:rnd(-260,30),r0:rnd(7,11),r1:6,m:1.200,rot:rnd(0,6),vr:rnd(-11,11),g:520});say('¡Hucha!',e.x,y-30,'#ffb0c8',28);
  for(let i=0;i<13;i++){const a=i/13*TAU,r=rnd(56,118),big=i===0;G.ents.push({k:big?'big':'coin',d:e.d,x:e.x,cx:e.x,vx:Math.cos(a)*r*2.200,vd:-Math.sin(a)*r*1.900+90,a:0,va:0,s:i,val:big?v*8:v,row:0,ap:9,en:0,wt:rnd(.3,.55)})}}
/* estalla el cohete: una flor de monedas que cuenta como una fila */
function fwOpen(e,y){const n=12,R=84,cx=clamp(e.x,R+22,PW-R-22),dc=G.d+(G.ry-y),l=[],n0=G.ents.length;for(let i=0;i<n;i++){const a=i/n*TAU;l.push([dc+Math.sin(a)*R,cx+Math.cos(a)*R])}l.push([dc,cx,1]);group(l);G.ents.slice(n0).forEach(q=>{q.en=5;q.o5=[cx,dc];q.ap=.01;q.fw=1});softRow(n0);Snd.boomS();G.flash=Math.max(G.flash,calm?0:.16);rings.push({x:cx,y,l:0});
  if(!calm)for(let i=0;i<34;i++){const a=i/34*TAU,q=i%2?300:200;P(i%3?'spark':'glowR',cx,y,{vx:Math.cos(a)*q,vy:Math.sin(a)*q,r0:i%3?6:9,r1:1,m:rnd(.6,.95),g:120,add:1})}}

/* ---------- cogerlas ---------- */
/* toca cualquier parte de la nave, no solo el centro */
const coinHit=(dx,dy,HIT,r)=>{for(const[x,y,q]of HIT)if(Math.hypot(dx-x,dy-y)<q+r)return true;return false};
/* suma con contador junto a la nave: crece mientras encadenas y al parar sale volando al marcador */
function gain_(n){G.coins+=n;if(G.sT>.7||!G.sN){G.sN=0;G.sum=0}G.sum+=n;G.sN++;G.sT=0;G.sB=1;G.gulp=Math.min(1,(G.gulp||0)+.45);G.glow=Math.min(1,(G.glow||0)+.09)}
function sumStep(dt){if(G.sN){G.sT+=dt;G.sB=Math.max(0,G.sB-dt*6);if(G.sT>.7){if(G.sN>3)G.sF={n:G.sum,x:G.sx||G.x,y:G.sy||G.ry,l:0};G.sN=0;G.sum=0}}if(G.sF&&(G.sF.l+=dt*2.100)>=1){G.sF=null;G.purse=1}
  G.gulp=(G.gulp||0)*Math.exp(-dt*11);G.glow=Math.max(0,(G.glow||0)-dt*.6)}
function sumText(n,x,y,z,a){c.globalAlpha=a;c.font=`700 ${z.toFixed(1)}px ${FN}`;c.textAlign='center';c.lineJoin='round';c.strokeStyle='#081235d0';c.lineWidth=z*.27;const t='+'+fmt(n);c.strokeText(t,x,y);c.fillStyle='#ffd968';c.fillText(t,x,y);c.globalAlpha=1}
function sumDraw(){if(G.sN>3&&G.mode==='fly'){const s=G.x>PW*.62?-1:1;G.sx=G.x+s*(Math.max(...SHIPS[S.ship].hit.map(h=>Math.abs(h[0])+h[2]))+34);G.sy=G.ry+4;sumText(G.sum,G.sx,G.sy,Math.min(30,18+G.sN*.45)*(1+G.sB*.24),.96)}if(G.sF){const f=G.sF,t=f.l*f.l*(3-2*f.l);sumText(f.n,lerp(f.x,PW-46,t),lerp(f.y,46,t)-Math.sin(t*Math.PI)*24,lerp(28,15,t),1-t*.35)}}
/* la nave se enciende por detrás mientras vas cogiendo */
function glowDraw(){if(G.glow>.02&&G.mode==='fly'){add_(1);c.globalAlpha=G.glow*.55;blob('sun',G.x,G.ry,shipR()+44+G.gulp*10);c.globalAlpha=1;add_(0)}}
/* las que van al marcador: en arco, encogiendo y con cola */
function flyDraw(){for(const f of flies)if(f.l>0){const at=l=>{const t=l*l*(3-2*l);return[lerp(f.x,PW-34,t),lerp(f.y,46,t)+Math.sin(t*Math.PI)*34]},[x,y]=at(f.l),[u,v]=at(Math.max(0,f.l-.1));c.strokeStyle=lg(c,u,v,x,y,'#ff9a2000','#ffd968b0');c.lineWidth=8*(1-f.l*.5);c.lineCap='round';c.beginPath();c.moveTo(u,v);c.lineTo(x,y);c.stroke();put('coin',x,y,0,lerp(.9,.5,f.l)*Math.max(.3,Math.abs(Math.cos(f.l*9))),lerp(.9,.5,f.l))}}

/* ---------- dibujos ---------- */
function coinArt(){mk('hu',84,112,g=>{/* paracaídas */pa(g,'M-34 -22C-34 -50 34 -50 34 -22Q28 -28 22.700 -22Q17 -28 11.300 -22Q5.600 -28 0 -22Q-5.600 -28 -11.300 -22Q-17 -28 -22.700 -22Q-28 -28 -34 -22Z',lg(g,-34,0,34,0,'#ffe08a','#ffb22e','#d0780a'));pa(g,'M-11.300 -22Q-9 -40 0 -43Q9 -40 11.300 -22Q5.600 -28 0 -22Q-5.600 -28 -11.300 -22Z','#fffbe8');ln(g,'M-34 -22L-9 10M34 -22L9 10M-11.300 -22L-4 8M11.300 -22L4 8','#eef2fa',1.100);
    /* cerdito */for(const x of[-12,10])rr(g,x-3.500,34,8,9,2.500,'#c85a80');el(g,0,24,23,17,rg(g,-7,14,36,'#ffd6e2','#ff9cba','#d05a86'));pa(g,'M-20 14L-23 3L-10 9Z','#e87aa0');pa(g,'M4 9L15 1L14 13Z','#ff9cba');el(g,-19,25,7.500,6.500,'#ffb8ce');el(g,-21,25,1.300,2,'#a83a64');el(g,-17.500,25,1.300,2,'#a83a64');el(g,-10,18,1.900,2.300,'#3a1024');el(g,-10.600,17.200,.7,.7,'#fff');rr(g,-4,8.500,13,2.800,1.400,'#7a2446');ln(g,'M22 22Q29 20 27 15Q24 13 24 17','#d05a86',2);el(g,-3,14,6,2.400,'#ffffff80',-.3);
    g.save();g.translate(7,25);g.scale(.42,.42);const s='M0 -15L4.400 -5L15 -5L6.500 2L9.500 13L0 6.500L-9.500 13L-6.500 2L-15 -5L-4.400 -5Z';pa(g,s,'#fff3cf');g.restore()});
  mk('ala',46,40,g=>{for(const[p,q]of[['M-18 8Q-6 -18 20 -14Q17 -7 11 -4Q16 -4 17 -1Q12 5 5 5Q9 7 9 9Q0 15 -10 13Z',['#ffffff','#dfe8f8','#94a6cc']]])pa(g,p,lg(g,0,-16,0,14,...q));ln(g,'M-6 2Q4 -6 14 -8M-6 7Q2 1 11 0','#8a9cc4',1.100)});
  mk('pluma',22,10,g=>{pa(g,'M-10 0Q-3 -5 10 -2Q4 4 -10 0Z',lg(g,0,-4,0,4,'#ffffff','#b8c6de'));ln(g,'M-10 0L8 -1','#94a6cc',.8)});
  mk('cf',20,44,g=>{ln(g,'M0 6V20','#c98a4a',2);rr(g,-5,-10,10,18,2,lg(g,-5,0,5,0,'#ff8a72','#e0382c','#7a120e'));rr(g,-5,-4,10,3,0,'#fff4dc');rr(g,-5,2,10,3,0,'#fff4dc');pa(g,'M-6.500 -9L0 -20L6.500 -9Z',lg(g,-6,0,6,0,'#8ab8ff','#2f68dc','#122c78'))});
  for(let i=0;i<3;i++)mk('hub'+i,20,18,g=>{pa(g,['M-8 -4L4 -7L8 3L-3 7Z','M-6 -6L7 -3L3 7L-8 3Z','M-7 0L0 -7L8 -1L2 6Z'][i],lg(g,-8,-7,8,7,'#ffd6e2','#ff9cba','#c85a80'))})}
function suDraw(e,y){const b=back((e.ap+.02)/.4);if(e.ap<=0)return;add_(1);c.globalAlpha=.4+.16*Math.sin(clock*5+e.s);blob('sun',e.x,y+(e.k==='hu'?12:0),e.k==='fw'?30:58*b);c.globalAlpha=1;add_(0);
  if(e.k==='hu')put('hu',e.x,y+Math.sin(clock*2+e.s)*3,Math.sin(clock*1.700+e.s)*.13,b);
  else if(e.k==='fw')put('cf',e.x,y,Math.sin(e.t*30)*.05,1.150);
  else{const f=Math.sin(clock*15);for(const s of[-1,1]){c.save();c.translate(e.x+s*17,y-4);c.scale(s,1);c.rotate(-.15-f*.5);c.scale(1.350,1.200*(.8+.35*f));const a=SP.ala;c.drawImage(a.o,-5,-a.h/2-3,a.w,a.h);c.restore()}put('coin',e.x,y,Math.sin(clock*4)*.12,1.900)}}
