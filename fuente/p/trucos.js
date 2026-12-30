/* ==================== acrobacias: una por nave, del biplano en adelante ==================== */
/* k: cuál · cd: recarga · T: lo que dura (y mientras dura, nada te toca) · dx: cuánto se aparta · z: su sonido */
const TRK=[],TR=(i,k,n,cd,T,dx,z,s)=>TRK[i]={k,n,s,cd,T,dx,z};
TR(7,'rizo','Rizo',9,1.1,96,4,'Una vuelta entera, y de paso atrae las monedas de alrededor.');
TR(22,'tonel','Tonel',8.5,.9,128,3,'Rueda hacia un lado y cruza lo que tenga delante.');
TR(23,'rebote','Rebote',9.5,1.3,0,13,'Salta como un canto en el agua. Todo pasa por debajo y tú sigues llevando el timón.');
TR(24,'rafaga','Ráfaga',9.5,1.5,0,6,'Dispara al frente. Todo lo que derriba cae hecho monedas.');
TR(13,'cobra','Cobra',10,1.7,0,11,'Levanta el morro y frena el mundo: todo va a cámara lenta menos tú.');
TR(25,'estampido','Estampido',10.5,1.05,0,10,'Rompe la barrera del sonido. La onda barre la pantalla de abajo arriba.');
TR(8,'cohetazo','Cohetazo',10,1.15,0,8,'Enciende el motor de emergencia y atraviesa lo que pille.');
TR(3,'cofia','Cofia fuera',9.5,1.2,0,7,'Suelta la cofia. Cada mitad sale zigzagueando y limpia un lado.');
TR(14,'bodega','Bodega abierta',9.5,1.5,0,7,'Abre las compuertas y se traga todas las monedas y bidones a la vista.');
TR(4,'aletazo','Aletazo',8.5,1.05,0,9,'De una aletada aparta a los lados todo lo que viene.');
TR(5,'orbita','Gravedad propia',9,2.1,0,2,'Su anillo atrapa lo que se acerca, lo hace girar y lo lanza lejos.');
TR(9,'luz','Destello',7,.8,160,5,'Se vuelve luz un instante. Lo que atraviesa se convierte en monedas.');
TR(15,'gancho','Bola de demolición',9,2,0,12,'Voltea una bola de acero atada a un cable. No deja nada entero.');
TR(10,'andanada','Andanada',9,1.15,0,14,'Fija hasta ocho blancos y los deshace de una salva.');
TR(16,'coraza','Campana',9,2,0,2,'Se cierra dos segundos como una campana de cristal y rompe todo lo que toca.');
TR(20,'abd','Abducción',9,1.800,0,4,'Un rayo se traga lo que tengas delante y lo escupe hecho monedas.');
TR(11,'salto','Salto espacial',6.5,.62,190,5,'Desaparece y sale en el hueco más seguro. Rompe lo que haya al lado.');
TR(17,'nova','Nova',11,1.2,0,4,'Convierte en monedas grandes todo lo que haya en pantalla.');
/* las que se llevan la nave de lado no dejan conducir; las demás, sí. ROMPE: lo que te toca se hace pedazos */
const FIJA={tonel:1,rizo:1,luz:1,salto:1}, ROMPE={coraza:1,rafaga:1,estampido:1,cohetazo:1,cofia:1,orbita:1,gancho:1,andanada:1,aletazo:1};
const tk=()=>(TRK[S.ship]||{}).k, libre=()=>!FIJA[tk()], tkOn=k=>!!G.tk&&tk()===k;
/* cámara lenta de la cobra: 1 es normal */
const lento=()=>{const k=G.tk;return(k&&tk()==='cobra'?1-.72*clamp(Math.min(k.t*7,(k.T-k.t)*3.500),0,1):1)*gata()};
const aMoneda=(e,val,big)=>Object.assign(e,{k:big?'big':'coin',val,vx:0,vd:0,va:0,a:0,wave:0,bounce:0,z:0,row:0,pull:.01,ap:.4,nm:0,inm:0,cap:0,fr:0,en:0,orb:0,o5:0,pt:0,near:99});
/* derribado por una acrobacia: puntos, trozos y una moneda que viene sola */
function fuera(e,m=3){if(e.gone||!T[e.k])return;const v=suVal(),y=sy(e.d);dodge(e,v);debris(e.k,e.x,y,.7);Snd.smash((e.x-195)/200);burst(e.x,y,7,190,{r0:6,r1:1,m:.45,add:1});aMoneda(e,v*m,m>3)}
const sinMuros=f=>{if(G.ev&&G.ev.wl)G.ev.wl=G.ev.wl.filter(f)};
function trick(){const k=TRK[S.ship];if(!k||G.mode!=='fly'||G.paused||G.tk)return;if(G.tc>0){buzz('tap');G.tno=1;return}
  let dir=Math.abs(G.tx-G.x)>14?Math.sign(G.tx-G.x):risk(G.x-k.dx)<=risk(G.x+k.dx)?-1:1;const m=shipR()+6;if(G.x+dir*k.dx<m||G.x+dir*k.dx>PW-m)dir=-dir;
  let to=clamp(G.x+dir*k.dx,m,PW-m);if(k.k==='salto'){let b=1e9;for(let x=m;x<=PW-m;x+=16){const q=Math.abs(x-G.x);if(q<60||q>k.dx+20)continue;const r=risk(x)*100+Math.abs(q-110)*.2;if(r<b){b=r;to=x}}dir=Math.sign(to-G.x)||1}
  const t=G.tk={t:0,T:k.T,dir,x0:G.x,x1:to,n:0,sh:[],ob:[]};G.tc=G.tc0=trickCd();G.inv=Math.max(G.inv,k.T+1);G.az=k.T+1;if(FIJA[k.k])G.vx=0;S.st.acr++;S.tv=S.ship;Snd.trick(k.z);buzz('trick');$('hint').hidden=true;
  if(EMPIEZA[k.k])EMPIEZA[k.k](t)}
const anillos=(n,s=.1)=>{for(let i=0;i<n;i++)rings.push({x:G.x,y:G.ry,l:.2-i*s})};
const EMPIEZA={
  nova(){nova()},abd(){anillos(1)},coraza(){anillos(1);burst(G.x,G.ry,16,200,{s:'spark',r0:10,r1:2,m:.5,add:1})},
  luz(t){for(let i=0;i<16;i++)P('glint',G.x-t.dir*12,G.ry+10,{vx:-t.dir*rnd(60,260),vy:rnd(-70,90),r0:rnd(6,12),r1:rnd(20,34),m:rnd(.4,.9),a:.7})},
  salto(){anillos(1);burst(G.x,G.ry,18,230,{s:'glowB',r0:14,r1:2,m:.45,add:1})},
  rebote(){salpica(1)},
  estampido(t){t.y=t.y0=G.ry-20;G.shake=calm?0:12;G.flash=calm?.1:.4;burst(G.x,G.ry,18,240,{s:'puff',r0:14,r1:46,m:.7,a:.7})},
  cohetazo(){G.shake=calm?0:10;burst(G.x,G.ry+foot(),20,260,{s:'fire',r0:22,r1:4,m:.5,add:1})},
  cofia(t){t.L=[-1,1].map(q=>({q,x:G.x,y:G.ry-30}));G.shake=calm?0:6;burst(G.x,G.ry-40,14,220,{s:'puff',r0:8,r1:26,m:.5,a:.8})},
  aletazo(){G.shake=calm?0:5},
  orbita(){anillos(2)},
  andanada(t){t.ob=G.ents.filter(e=>T[e.k]&&!e.inm&&sy(e.d)>-10&&e.d-G.d>-30).sort((a,b)=>Math.hypot(a.x-G.x,a.d-G.d)-Math.hypot(b.x-G.x,b.d-G.d)).slice(0,8).map((e,i)=>({e,t:.3+i*.075,f:0,q:i%2?1:-1}))}};
/* agua que salta al despegar y al caer */
function salpica(f){rings.push({x:G.x,y:G.ry+16,l:.25});for(let i=0;i<22*f;i++){const a=rnd(-Math.PI,0);P('glowB',G.x+rnd(-20,20),G.ry+22,{vx:Math.cos(a)*rnd(60,260),vy:Math.sin(a)*rnd(60,250),r0:rnd(4,8),r1:2,m:rnd(.4,.8),g:560,a:.9})}}
const PASOT={
  coraza(k,dt){if(Math.random()<dt*40)P('glowR',G.x+rnd(-26,26),G.ry+rnd(0,40),{vx:rnd(-50,50),vy:rnd(120,260),r0:rnd(5,9),r1:1,m:.5,add:1})},
  abd(k,dt){abduce(dt)},
  tonel(k,dt,q){if(Math.random()<dt*60)for(const s of[-1,1])P('glint',G.x+Math.cos(q*TAU)*20*s,G.ry+18,{r0:9,r1:2,m:.4,add:1,w:.5})},
  rizo(k,dt){for(const e of G.ents)if((e.k==='coin'||e.k==='big')&&Math.hypot(e.x-G.x,G.d-e.d)<230&&e.ap>0)e.pull=(e.pull||0)+dt*2;P('puff',G.x+rnd(-3,3),G.ry-Math.sin(clamp(k.t/k.T,0,1)*Math.PI)*64+20,{r0:5,r1:17,m:.8,a:.65,w:.35})},
  salto(k,dt,q){if(!k.out&&q>=.42){k.out=1;G.flash=calm?.1:.25;burst(G.x,G.ry,26,330,{s:'glowC',r0:12,r1:2,m:.5,add:1});Snd.blink();boomRing(118)}},
  rebote(k,dt,q){if(!k.out&&q>=.86){k.out=1;salpica(1.4);G.shake=calm?0:5;Snd.trick(13);boomRing(120)}},
  rafaga(k,dt){k.c=(k.c||0)-dt;for(;k.c<=0&&k.t<k.T-.38;){k.c+=.07;k.s=-(k.s||1);k.sh.push({x:G.x+k.s*12,y:G.ry-34});k.mz=.05}k.mz=(k.mz||0)-dt;
    for(const s of k.sh){s.y-=1250*dt;for(const e of G.ents){if(!T[e.k]||e.k==='agu'||e.gone)continue;const R=T[e.k].r*(e.z||1),dy=sy(e.d)-s.y;if(Math.abs(e.x-s.x)<R+12&&Math.abs(dy)<R+14){s.y=-99;e.hb=(e.hb||0)+1;P('spark',s.x,sy(e.d)+R*.5,{r0:12,r1:2,m:.14,add:1});if(e.hb>=(T[e.k].soft?1:R>38?3:2))fuera(e);break}}}k.sh=k.sh.filter(s=>s.y>-20)},
  cobra(k,dt){if(Math.random()<dt*46)for(const s of[-1,1])P('puff',G.x+s*rnd(12,26),G.ry+rnd(-8,14),{vx:s*rnd(40,130),vy:rnd(-20,50),r0:7,r1:30,m:.6,a:.5})},
  estampido(k,dt){if(k.t<.1)return;k.y-=dt*(k.y0+110)/.62;for(const e of G.ents){if(!T[e.k])continue;const y=sy(e.d),bow=k.y+((e.x-G.x)/195)**2*46;if(y>bow-16&&y<G.ry+30)fuera(e)}sinMuros(w=>w.y<k.y||w.y>G.ry)},
  cohetazo(k,dt){for(let i=0;i<2;i++)P('fire',G.x+rnd(-8,8),G.ry+foot()+rnd(0,20),{vx:rnd(-50,50),vy:rnd(300,560),r0:rnd(14,24),r1:3,m:.34,add:1});for(const e of G.ents)if((e.k==='coin'||e.k==='big')&&Math.hypot(e.x-G.x,G.d-e.d)<130)e.pull=(e.pull||0)+dt},
  cofia(k){const u=clamp(k.t/(k.T-.1),0,1);for(const h of k.L){const b=h.q<0?46:PW-46;h.x=k.x0+(b-k.x0)*Math.abs(Math.sin(u*Math.PI*1.500));h.y=k.y=G.ry-26-(G.ry+90)*u**1.250;h.a=h.q*(u*9);for(const e of G.ents)if(T[e.k]&&Math.hypot(e.x-h.x,sy(e.d)-h.y)<50+T[e.k].r*(e.z||1))fuera(e)}},
  bodega(k,dt){for(const e of G.ents){const y=sy(e.d);if(y<-10||y>H)continue;if(e.k==='coin'||e.k==='big'){e.pull=(e.pull||0)+dt*1.600;e.far=1;e.wave=0}else if(PUP[e.k]||e.k==='can'||e.k==='tb'||e.k==='mu'){const dx=e.x-G.x,dy=G.d-e.d,q=Math.hypot(dx,dy)||1,s=Math.min(1,(620+k.t*500)*dt/q);e.x-=dx*s;e.d+=dy*s;e.wave=0}}},
  aletazo(k,dt){if(k.t<.1||k.t>.75)return;for(const e of G.ents){if(!T[e.k]||e.gone)continue;const y=sy(e.d);if(y<-30||y>G.ry+50)continue;if(e.pk!==k){e.pk=k;e.ps=e.x>=G.x?1:-1;e.vx=0;e.wave=0;e.bounce=0;dodge(e,suVal())}e.x+=e.ps*dt*820*(1-.45*Math.abs(y-G.ry)/(G.ry+60));e.a+=e.ps*dt*5;if(e.x<-60||e.x>PW+60)e.gone=1}sinMuros(w=>w.y<G.ry-300||w.y>G.ry)},
  orbita(k,dt){for(const e of G.ents)if(T[e.k]&&!e.inm&&!e.gone&&e.k!=='agu'&&T[e.k].r*(e.z||1)<60&&k.ob.length<7&&k.t<k.T-.4&&Math.hypot(e.x-G.x,e.d-G.d)<185){e.inm=1;e.fr=1;e.vx=e.vd=e.wave=0;e.bounce=0;k.ob.push({e,a:Math.atan2(G.d-e.d,e.x-G.x),r:Math.hypot(e.x-G.x,e.d-G.d)});dodge(e,suVal());buzz('near')}
    const fin=k.t>k.T-.3;for(const o of k.ob){const e=o.e;if(o.x)continue;if(fin){o.x=1;e.vx=Math.cos(o.a)*760;e.vd=G.v-Math.sin(o.a)*760;e.va=9;continue}o.a+=dt*(4.500+260/Math.max(60,o.r));o.r=lerp(o.r,96,1-Math.exp(-dt*7));e.x=G.x+Math.cos(o.a)*o.r;e.d=G.d-Math.sin(o.a)*o.r;e.a+=dt*4}
    if(fin&&!k.z){k.z=1;Snd.trick(3);buzz('near')}for(const o of k.ob)for(const e of G.ents)if(T[e.k]&&!e.inm&&Math.hypot(e.x-o.e.x,e.d-o.e.d)<T[e.k].r*(e.z||1)+20)fuera(e)},
  gancho(k,dt){const g=clamp(Math.min(k.t*4,(k.T-k.t)*4),0,1);k.a=(k.a===undefined?-Math.PI/2:k.a)+dt*11.500*(.4+.6*g);k.r=24+94*g;k.bx=G.x+Math.cos(k.a)*k.r;k.by=G.ry+Math.sin(k.a)*k.r;for(const e of G.ents){if(!T[e.k])continue;const R=T[e.k].r*(e.z||1),y=sy(e.d);if(Math.hypot(e.x-k.bx,y-k.by)<R+25||Math.hypot(e.x-G.x,y-G.ry)<k.r*.72)fuera(e)}},
  andanada(k){for(const o of k.ob)if(!o.f&&k.t>=o.t){o.f=k.t;if(!o.e.gone&&T[o.e.k]){o.x=o.e.x;o.y=sy(o.e.d);fuera(o.e,4);k.rc=1}else o.x=0}}};
function trickStep(dt){if(G.az>0)G.az-=dt;if(G.tc>0&&!G.tk){G.tc-=dt;if(G.tc<=0){G.tc=0;Snd.ready();buzz('tap');P('glint',G.x,G.ry,{r0:40,r1:4,m:.35,add:1})}}
  const k=G.tk;if(!k)return;k.t+=dt;const q=clamp(k.t/k.T,0,1),K2=tk();
  if(FIJA[K2]){G.x=lerp(k.x0,k.x1,K2==='salto'?q<.42?0:1:ease(q));G.tx=G.x;G.vx=0}
  if(PASOT[K2])PASOT[K2](k,dt,q);
  if(k.t>=k.T){if(k.n>1)say('Limpio ×'+k.n,G.x,G.ry-92,'#8ff5e6',26);G.tk=null;if(drag&&FIJA[K2]){drag.x=drag.cx||drag.x;drag.t=G.tx}}}
/* abducción: lo que caiga en el haz sube girando, encoge y sale hecho moneda grande */
function abduce(dt){const v=W().zones[zoneAt(G.d)].coin;for(const e of G.ents){const dd=e.d-G.d,dx=e.x-G.x;if(dd<-10||dd>390||Math.abs(dx)>34+dd*.3)continue;if(e.k==='coin'||e.k==='big'){e.pull=(e.pull||0)+dt*3;continue}if(!T[e.k]||e.k==='agu')continue;e.near=99;e.wave=0;e.bounce=0;e.vx=-dx*2.400;e.a+=dt*7;e.ab=(e.ab||0)+dt;e.z=(e.z||1)*Math.exp(-dt*2.200);if(e.ab>.34||dd<70){dodge(e,v);const y=sy(e.d);burst(e.x,y,8,150,{s:'glowC',r0:10,r1:2,m:.5,add:1});aMoneda(e,v*6,1);e.pull=.3}}
  if(G.ev&&G.ev.wl)G.ev.wl=G.ev.wl.filter(w=>G.ry-w.y>330||w.y>G.ry)}
function haz(){const k=G.tk;if(!k||tk()!=='abd')return;const q=clamp(Math.min(k.t*6,(k.T-k.t)*5),0,1),x=G.x,y=G.ry-26,L=390*q,w=34+L*.3;c.save();add_(1);c.fillStyle=lg(c,0,y,0,y-L,'#b8ffd8b0','#5affb0');c.globalAlpha=.55*q;c.fillStyle=lg(c,0,y,0,y-L,'#c8ffe0','#5affb000');c.beginPath();c.moveTo(x-16,y);c.lineTo(x-w,y-L);c.lineTo(x+w,y-L);c.lineTo(x+16,y);c.fill();for(let i=0;i<6;i++){const u=1-((clock*1.500+i/6)%1),yy=y-L*u,ww=16+(w-16)*u;c.globalAlpha=.6*q*(1-u);c.strokeStyle='#e8fff0';c.lineWidth=2;c.beginPath();c.ellipse(x,yy,ww,ww*.2,0,0,TAU);c.stroke()}c.globalAlpha=1;add_(0);c.restore()}
/* nova: cada peligro a la vista pasa a ser una moneda grande */
function nova(){const v=W().zones[zoneAt(G.d)].coin;for(let i=0;i<3;i++)rings.push({x:G.x,y:G.ry,l:i*.12});G.flash=calm?.15:.5;G.shake=calm?0:8;Snd.blink();for(const e of G.ents){if(!T[e.k])continue;const y=sy(e.d);if(y<-20||y>H+20)continue;dodge(e,v);debris(e.k,e.x,y,.5);burst(e.x,y,6,160,{r0:6,r1:1,m:.5,add:1});aMoneda(e,v*6,1)}if(G.ev&&G.ev.wl)G.ev.wl=[]}
/* revienta lo que haya a menos de r */
function boomRing(r){rings.push({x:G.x,y:G.ry,l:0});const v=W().zones[zoneAt(G.d)].coin;G.ents=G.ents.filter(e=>{if(!T[e.k]||Math.hypot(e.x-G.x,G.d-e.d)>r)return true;dodge(e,v);debris(e.k,e.x,sy(e.d),1);return false});}
/* atravesar algo durante la acrobacia: cada uno cuenta una vez */
function dodge(e,v){if(e&&e.dg)return;if(e)e.dg=1;const k=G.tk;if(k)k.n++;const p=(v||1)*(tk()==='luz'?6:3)*(k?Math.min(4,k.n):1)*G.cv;G.coins+=p;G.q.trick++;S.st.dodge++;if(!k||k.n<4)say((ROMPE[tk()]?'¡Fuera! +':'¡Esquivado! +')+p,G.x,G.ry-66,'#8ff5e6',21);Snd.near(k?k.dir:1);buzz('near');if(!calm)G.slow=Math.max(G.slow,.05)}
/* ---------- cómo se ven ---------- */
/* debajo de la nave */
function trickBack(){const k=G.tk;if(!k)return;const q=clamp(k.t/k.T,0,1),K2=tk(),x=G.x,y=G.ry;c.save();
  if(K2==='abd')haz();
  if(K2==='rebote'){const a=Math.sin(Math.min(1,q/.86)*Math.PI);c.globalAlpha=.34*(1-a*.5);el(c,x+a*16,y+44+a*34,30*(1-a*.35),8*(1-a*.35),'#04122c');c.strokeStyle='#bfeaff';for(let i=0;i<3;i++){const u=clamp(k.t*1.600-i*.16,0,1);if(u<=0||u>=1)continue;c.globalAlpha=(1-u)*.8;c.lineWidth=4*(1-u)+1;c.beginPath();c.ellipse(k.x0,y+26,20+u*92,(20+u*92)*.3,0,0,TAU);c.stroke()}}
  if(K2==='estampido'&&k.y!==undefined){add_(1);const u=clamp((k.t-.1)/.62,0,1),f=1-u*.55;for(const[w,al,cl]of[[34,.10,'#8ad4ff'],[15,.3,'#bfe8ff'],[5,.95,'#ffffff']]){c.globalAlpha=al*f;c.strokeStyle=cl;c.lineWidth=w;c.beginPath();for(let X=-W2-20;X<=PW+W2+20;X+=22){const Y=k.y+((X-x)/195)**2*46;X===-W2-20?c.moveTo(X,Y):c.lineTo(X,Y)}c.stroke()}c.globalAlpha=.16*f;c.fillStyle=lg(c,0,k.y,0,k.y+190,'#d8f2ff','#d8f2ff00');c.fillRect(-W2-20,k.y+30,PW+W2*2+40,160);const v=Math.max(0,1-k.t*3);c.globalAlpha=v;c.save();c.translate(x,y-6);c.scale(1+k.t*2.400,.55+k.t);blob('puff',0,0,54);c.restore();add_(0)}
  if(K2==='cohetazo'){const a=clamp(Math.min(k.t*9,(k.T-k.t)*6),0,1),f=y+foot()-6,L=(170+Math.sin(clock*50)*18)*a;add_(1);for(const[w,l,A,B]of[[34,1,'#ff5a1470','#ff2a0000'],[20,.8,'#ffb03ac0','#ff7a1a00'],[9,.55,'#fffbe0','#ffe08a00']]){c.fillStyle=lg(c,0,f,0,f+L*l,A,B);c.beginPath();c.moveTo(x-w*.42,f);c.quadraticCurveTo(x-w,f+L*l*.34,x,f+L*l);c.quadraticCurveTo(x+w,f+L*l*.34,x+w*.42,f);c.fill()}for(let i=0;i<4;i++){c.globalAlpha=a*(.8-i*.18);blob('sun',x,f+18+i*L*.15,12-i*2)}c.globalAlpha=.5*a;c.strokeStyle='#ffe8c0';c.lineWidth=1.600;c.beginPath();for(let i=0;i<14;i++){const X=seed(i+410)*(PW+W2*2)-W2,Y=((seed(i+430)*H+clock*1900)%(H+160))-80;c.moveTo(X,Y);c.lineTo(X,Y+70+seed(i)*60)}c.stroke();add_(0)}
  if(K2==='bodega'){const a=clamp(Math.min(k.t*5,(k.T-k.t)*5),0,1);add_(1);c.fillStyle=rg(c,x,y-10,230*a+1,'#ffe9b070','#ffd06a20','#ffd06a00');c.fillRect(x-230,y-240,460,460);c.strokeStyle='#ffe9b0';for(let i=0;i<4;i++){const u=1-((clock*1.300+i/4)%1),r=26+u*190;c.globalAlpha=a*(1-u)*.8;c.lineWidth=1+2.400*(1-u);c.beginPath();c.ellipse(x,y-10,r,r*.92,0,0,TAU);c.stroke()}c.globalAlpha=1;add_(0);
    for(const s of[-1,1]){c.save();c.translate(x+s*24,y+2);c.scale(s,1);c.rotate(-.16*a);const w=36*a;pa(c,`M0 -32Q${w} -30 ${w} -20V30Q${w} 40 0 40Z`,lg(c,0,0,w+1,0,'#c8d4ea','#ffffff','#8a99bc'));for(let i=0;i<4;i++)ln(c,`M${w*.16} ${-20+i*15}H${w*.86}`,'#5a6ea080',1.400);c.restore()}}
  if(K2==='aletazo'){const u=clamp((k.t-.08)/.7,0,1);add_(1);c.lineCap='round';for(const s of[-1,1])for(let i=0;i<4;i++){const v=clamp(u*1.300-i*.09,0,1);if(v<=0||v>=1)continue;const r=30+v*230;c.globalAlpha=(1-v)*.9;c.strokeStyle=i%2?'#8ff5e6':'#d8f8ff';c.lineWidth=(9-i*1.600)*(1-v)+1;c.beginPath();c.ellipse(x,y-r*.42,r,r*1.050,0,s>0?-1.250:Math.PI-.15,s>0?.15:Math.PI+1.250);c.stroke()}add_(0)}
  if(K2==='orbita'){const a=clamp(Math.min(k.t*4,(k.T-k.t)*3.500),0,1);add_(1);blob('glowB',x,y,120*a);for(let i=0;i<3;i++){c.save();c.translate(x,y);c.rotate(clock*(1.200+i*.7)*(i%2?-1:1));c.globalAlpha=a*(.75-i*.18);c.strokeStyle=['#cfe6ff','#8ab8ff','#b9a0ff'][i];c.lineWidth=2.600-i*.5;c.beginPath();c.ellipse(0,0,96+i*22,96+i*22,0,0,TAU*.72);c.stroke();c.restore()}c.globalAlpha=1;add_(0);
    for(const o of k.ob)if(!o.x)for(let i=1;i<6;i++){c.globalAlpha=a*(.3-i*.05);el(c,x+Math.cos(o.a-i*.13)*o.r,y+Math.sin(o.a-i*.13)*o.r,9-i,9-i,'#cfe6ff')}}
  c.restore();c.globalAlpha=1}
/* por encima */
function trickFront(){const k=G.tk;if(!k)return;const K2=tk(),x=G.x,y=G.ry;c.save();
  if(K2==='rafaga'){add_(1);c.lineCap='round';for(const s of k.sh){c.strokeStyle='#ffb03a90';c.lineWidth=7;c.beginPath();c.moveTo(s.x,s.y);c.lineTo(s.x,s.y+34);c.stroke();c.strokeStyle='#fff6d0';c.lineWidth=2.600;c.beginPath();c.moveTo(s.x,s.y);c.lineTo(s.x,s.y+26);c.stroke()}if(k.mz>0)for(const s of[-1,1])blob('sun',x+s*12,y-40,s===k.s?22:9);add_(0)}
  if(K2==='cofia')for(const h of k.L||[]){c.save();c.translate(h.x,h.y);c.rotate(h.a);c.scale(h.q*1.250,1.250);const p='M0 -34C16 -26 21 -4 21 12V32H4Q9 0 0 -34Z';c.lineJoin='round';c.lineWidth=4;c.strokeStyle='#12183a';c.stroke(new Path2D(p));pa(c,p,lg(c,2,0,22,0,'#8a99bc','#ffffff','#c8d2e6'));ln(c,'M14 -14Q18 4 18 30','#e0382c',3);c.restore();add_(1);c.globalAlpha=.35;blob('glowB',h.x,h.y,58);c.globalAlpha=1;add_(0)}
  if(K2==='gancho'&&k.bx!==undefined){add_(1);for(let i=5;i>0;i--){c.globalAlpha=.24-i*.036;blob('fire',x+Math.cos(k.a-i*.11)*k.r,y+Math.sin(k.a-i*.11)*k.r,24-i*2)}c.globalAlpha=1;add_(0);ln(c,`M${x} ${y}Q${(x+k.bx)/2+Math.sin(k.a)*12} ${(y+k.by)/2-Math.cos(k.a)*12} ${k.bx} ${k.by}`,'#12183a',5);ln(c,`M${x} ${y}Q${(x+k.bx)/2+Math.sin(k.a)*12} ${(y+k.by)/2-Math.cos(k.a)*12} ${k.bx} ${k.by}`,'#d8e0f0',2);el(c,k.bx,k.by,21,21,'#12183a');el(c,k.bx,k.by,18.500,18.500,rg(c,k.bx-6,k.by-7,27,'#ffffff','#9aa8c8','#3a4470','#1a2048'));for(let i=0;i<5;i++){const a=k.a*1.700+i*TAU/5;el(c,k.bx+Math.cos(a)*11,k.by+Math.sin(a)*11,2.400,2.400,'#2a3358')}}
  if(K2==='andanada'){for(const o of k.ob){if(!o.f&&T[o.e.k]){const X=o.e.x,Y=sy(o.e.d),u=clamp((k.t-(o.t-.3)*.5)/.22,0,1);if(u<=0)continue;const r=(T[o.e.k].r*(o.e.z||1)+12)*(1+(1-u)*1.200);c.globalAlpha=u;c.save();c.translate(X,Y);c.rotate((1-u)*1.600);for(const[w,cl]of[[5,'#2a0410a0'],[2.600,'#ff5a6a']]){c.lineWidth=w;c.strokeStyle=cl;c.beginPath();for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){c.moveTo(a*r,b*r*.5);c.lineTo(a*r,b*r);c.lineTo(a*r*.5,b*r)}c.stroke()}c.restore()}
      const l=k.t-o.f;if(o.f&&o.x&&l<.2){const u=1-l/.2,sx=x+o.q*24;add_(1);c.lineCap='round';for(const[w,cl]of[[15,'#ff3a5a60'],[7,'#ff9aa8c0'],[2.600,'#ffffff']]){c.globalAlpha=u;c.lineWidth=w*u+.5;c.strokeStyle=cl;c.beginPath();c.moveTo(sx,y-4);c.lineTo(o.x,o.y);c.stroke()}blob('sun',sx,y-4,20*u);blob('fire',o.x,o.y,52*u);add_(0)}}c.globalAlpha=1}
  if(K2==='cobra'){const a=clamp(Math.min(k.t*6,(k.T-k.t)*4),0,1),r=58;c.globalAlpha=a*.28;c.fillStyle=rg(c,x,y,H*.7,'#1a3a8a00','#1a3a8a30','#081a5a');c.fillRect(-W2-20,-20,PW+W2*2+40,H+40);c.globalAlpha=a*.9;c.strokeStyle='#ffffff40';c.lineWidth=5;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();c.strokeStyle='#8ff5e6';c.lineCap='round';c.beginPath();c.arc(x,y,r,-Math.PI/2,-Math.PI/2+TAU*(1-k.t/k.T));c.stroke()}
  c.restore();c.globalAlpha=1}
/* postura de la nave a mitad de acrobacia */
/* sube y baja suave al principio y al final */
const pMed=(k,a,b)=>clamp(Math.min(k.t*a,(k.T-k.t)*b),0,1);
const POSE={
  luz(k,q){const a=1-Math.sin(q*Math.PI)*.75;return{rot:k.dir*(Math.sin(q*Math.PI)*.3+ease(q)*TAU),sx:.4+.6*a,sy:1+(1-a)*.5,oy:0,al:.35+.65*a}},
  /* el platillo gira sobre sí mismo como una peonza y se bambolea */
  abd(k){const a=pMed(k,5,4),g=Math.cos(k.t*15);return{rot:G.tilt+Math.sin(k.t*7.500)*.2*a,sx:lerp(1,(Math.abs(g)<.3?.3*Math.sign(g||1):g),a),sy:1+.1*a,oy:-16*a+Math.sin(k.t*9)*5*a}},
  /* la medusa late: se cierra y se abre tres veces, y sube a cada golpe */
  coraza(k,q){const a=pMed(k,8,6),p=Math.sin(k.t/k.T*TAU*3);return{rot:G.tilt,sx:1+a*(.06+.24*p),sy:1+a*(.06-.2*p),oy:-18*a*Math.max(0,-p)}},
  /* el fénix sube, abre las alas del todo y da una vuelta de campana */
  nova(k,q){const a=Math.sin(q*Math.PI);return{rot:ease(q)*TAU*(k.dir||1),sx:1+a*.5,sy:1+a*.32,oy:-52*a}},
  tonel(k,q){const a=Math.cos(ease(q)*TAU);return{rot:k.dir*Math.sin(q*Math.PI)*.42,sx:Math.abs(a)<.12?.12*Math.sign(a||1):a,sy:1.04,oy:0}},
  rizo:(k,q)=>({rot:k.dir*ease(q)*TAU,sx:1,sy:1,oy:-Math.sin(q*Math.PI)*64}),
  salto(k,q){const a=q<.42?1-q/.42:(q-.42)/.58,b=Math.max(.04,q<.42?a*a:1-(1-a)**3);return{rot:0,sx:b,sy:1+(1-b)*.7,oy:0,al:b}},
  rebote(k,q){const u=Math.min(1,q/.86),a=Math.sin(u*Math.PI),l=q>.86?Math.sin((q-.86)/.14*Math.PI):0;return{rot:G.tilt,sx:1+.44*a+l*.16,sy:1+.44*a-l*.14,oy:-26*a}},
  /* dispara con el retroceso empujándole y remata con medio tonel */
  rafaga(k){const f=k.t<k.T-.5;if(f)return{rot:G.tilt+Math.sin(k.t*13)*.16,sx:1,sy:1,oy:9+Math.sin(k.t*90)*3};const u=(k.t-k.T+.5)/.5,g=Math.cos(ease(u)*TAU);return{rot:G.tilt,sx:Math.abs(g)<.14?.14*Math.sign(g||1):g,sy:1.050,oy:9*(1-u)-26*Math.sin(u*Math.PI)}},
  cobra(k){const a=clamp(Math.min(k.t*5,(k.T-k.t)*3.500),0,1);return{rot:G.tilt*(1-a*.5),sx:1+.2*a,sy:1-.6*a,oy:34*a+Math.sin(k.t*30)*1.500*a}},
  /* se encoge, y sale disparado hacia arriba girando */
  estampido(k,q){const u=clamp((k.t-.12)/.6,0,1),s=k.t<.12?Math.sin(k.t/.12*Math.PI/2):Math.max(0,1-(k.t-.12)*9),g=Math.cos(ease(u)*TAU);return{rot:G.tilt,sx:(Math.abs(g)<.14?.14*Math.sign(g||1):g)*(1+.25*s),sy:1-.34*s+.22*Math.sin(u*Math.PI),oy:20*s-74*Math.sin(u*Math.PI)}},
  cohetazo(k){const a=clamp(Math.min(k.t*7,(k.T-k.t)*5),0,1);const g=Math.cos(k.t*11);return{rot:G.tilt,sx:lerp(1,Math.abs(g)<.16?.16*Math.sign(g||1):g,a),sy:1+.16*a,oy:-58*a+rnd(-1,1)*a*(calm?0:1)}},
  /* el cohete da el tirón, y gira como un tornillo mientras las mitades limpian */
  cofia(k,q){const g=Math.cos(ease(clamp(q*1.150,0,1))*TAU*1.500);return{rot:G.tilt,sx:q>.87?1:Math.abs(g)<.16?.16*Math.sign(g||1):g,sy:1,oy:22*Math.exp(-k.t*5)}},
  /* como el de verdad: se tumba, da la vuelta con las compuertas abiertas y se endereza */
  bodega(k,q){return{rot:(k.dir||1)*ease(q)*TAU,sx:1+.14*Math.sin(q*Math.PI),sy:1+.14*Math.sin(q*Math.PI),oy:-14*Math.sin(q*Math.PI)}},
  aletazo(k,q){const a=Math.sin(Math.min(1,q*1.250)*TAU*1.500)*(1-q*.7);return{rot:G.tilt*.5+a*.12,sx:1-.5*a,sy:1+.2*a,oy:-40*Math.sin(q*Math.PI)}},
  /* gira dos vueltas enteras con lo que ha atrapado */
  orbita(k,q){return{rot:G.tilt+ease(q)*TAU*2,sx:1.080,sy:1.080,oy:0}},
  /* la bola tira de él: se balancea entero al compás */
  gancho(k){const a=pMed(k,4,4);return{rot:G.tilt-Math.cos(k.a||0)*.42*a,ox:-Math.cos(k.a||0)*13*a,sx:1,sy:1,oy:-Math.sin(k.a||0)*13*a}},
  andanada(k){k.rk=(k.rk||0)*.86+(k.rc?11:0);if(k.rc)k.rs=-(k.rs||1);k.rc=0;return{rot:G.tilt*.6+(k.rs||0)*k.rk*.022,ox:(k.rs||0)*k.rk*.7,sx:1+k.rk*.008,sy:1-k.rk*.012,oy:k.rk}}};
function trickPose(){const k=G.tk;if(!k)return null;return POSE[tk()](k,clamp(k.t/k.T,0,1))}
/* rastro de copias, solo en las que se llevan la nave de lado */
function trickGhosts(){trickBack();const k=G.tk,K2=tk();if(!k||calm||Q<2||K2==='andanada'||K2==='salto'||K2==='abd'||K2==='rafaga')return;shipSprite(curShip());for(let i=3;i>0;i--){const t=k.t-i*.05;if(t<0)continue;const q=clamp(t/k.T,0,1),z=POSE[K2]({...k,t},q),x=FIJA[K2]?lerp(k.x0,k.x1,ease(q)):G.x;c.save();c.globalAlpha=.2-i*.045;c.translate(x+(z.ox||0),G.ry+z.oy);c.rotate(z.rot);c.scale(z.sx,z.sy);c.drawImage(SP.shipW.o,-75,-95,150,190);c.restore()}c.globalAlpha=1}
/* a salvo: burbuja que se ve durante la acrobacia y el segundo de después, y se apaga justo cuando deja de proteger */
function salvoDraw(){if(!(G.az>0)||G.mode!=='fly')return;const a=clamp(G.az*2.500,0,1)*(G.tk?.5:.6+.4*Math.sin(clock*18)*(G.az<.45?1:.2)),r=shipR()+34+Math.sin(clock*9)*1.500;add_(1);c.globalAlpha=a*.5;blob('glowB',G.x,G.ry,r*1.250);c.globalAlpha=a;c.strokeStyle='#8ff5e6';c.lineWidth=2.600;c.beginPath();c.arc(G.x,G.ry,r,0,TAU);c.stroke();c.globalAlpha=1;add_(0);if(!G.tk){c.strokeStyle='#ffffff';c.lineWidth=3.200;c.lineCap='round';c.beginPath();c.arc(G.x,G.ry,r,-Math.PI/2,-Math.PI/2+TAU*clamp(G.az,0,1));c.stroke()}}
/* dibujos del botón, uno por acrobacia */
const TICO={abd:'<path d="M9 9.500a5 5 0 0 1 10 0"/><path d="M3.500 11.500c0-3 21-3 21 0s-21 3-21 0Z"/><path d="M10 16L6 25M18 16L22 25M14 17V25"/>',tonel:'<path d="M14 3v22M8 8c-3 1.500-4 3.500-4 6s1 4.500 4 6M20 8c3 1.500 4 3.500 4 6s-1 4.500-4 6"/>',rizo:'<path d="M4 23c6 0 16-3 16-11a6 6 0 0 0-12 0c0 7 8 11 16 11"/>',salto:'<path d="M4 14h6M18 14h6M14 4v5M14 19v5"/><circle cx="14" cy="14" r="3"/>',luz:'<path d="M16 3L7 16h7l-2 9L21 12h-7z"/>',coraza:'<path d="M14 3L23 6.500V14C23 19.500 19 23 14 25C9 23 5 19.500 5 14V6.500Z"/><path d="M10 13.500L13 16.500L18.500 10.500"/>',nova:'<path d="M14 2.500V8M14 20V25.500M2.500 14H8M20 14H25.500M6 6L9.500 9.500M18.500 18.500L22 22M22 6L18.500 9.500M9.500 18.500L6 22"/><circle cx="14" cy="14" r="2.500"/>',
  rebote:'<path d="M3 21q3-3 6 0t6 0 6 0 4-1"/><path d="M5 15C8 4 20 4 23 13"/><path d="M19.500 11.500L23 14L25.500 10"/>',rafaga:'<path d="M9 24V17M19 24V17M9 13V8M19 13V8M9 4.500V3M19 4.500V3"/>',cobra:'<path d="M4 20H12C18 20 20 16 20 6"/><path d="M15.500 10L20 5L24.500 10"/><path d="M4 25H16"/>',estampido:'<path d="M3 13Q14 1 25 13"/><path d="M6 19Q14 9 22 19"/><path d="M14 18V25"/>',cohetazo:'<path d="M14 3Q19 8 19 15H9Q9 8 14 3Z"/><path d="M11 18V21M17 18V21M14 18V25"/>',cofia:'<path d="M12 4Q5 9 5 20H12ZM16 4Q23 9 23 20H16Z"/><path d="M4 25L2 22M24 25L26 22"/>',bodega:'<path d="M9 5Q3 8 3 14T9 23ZM19 5Q25 8 25 14T19 23Z"/><path d="M14 4V13M11 10.500L14 14L17 10.500"/><circle cx="14" cy="20" r="2.500"/>',aletazo:'<path d="M14 7V22M11 10Q4 9 2.500 18M17 10Q24 9 25.500 18"/><path d="M8 20L4 24M20 20L24 24"/>',orbita:'<circle cx="14" cy="14" r="4"/><ellipse cx="14" cy="14" rx="12" ry="5" transform="rotate(-24 14 14)"/><circle cx="23.500" cy="8" r="1.500"/>',gancho:'<path d="M5 4L13 12"/><circle cx="17.500" cy="17.500" r="6"/><path d="M24 8L26 6M8 24L6 26"/>',andanada:'<circle cx="14" cy="14" r="7"/><path d="M14 2.500V8M14 20V25.500M2.500 14H8M20 14H25.500"/>'};
