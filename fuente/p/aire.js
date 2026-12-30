/* ==================== el aire: corrientes, térmicas, lluvia y nieve ==================== */
/* G.aires: lo que hay por delante. k 0: corriente de lado · 1: térmica, sube · 2: bolsa de aire frío, baja
   G.af: empujón de lado que nota la nave · G.lift: cuánto cambia la subida · G.wv: viento a la vista (lluvia, nieve, hojas) */
const edge=(d,a,b,s)=>clamp((d-a)/s,0,1)*clamp((b-d)/s,0,1);
function airPlan(){const top=G.d+(G.ry+260);while(G.nAir<top){if(G.nAir>20500)return;const d0=G.nAir,z=clamp(d0/13000,0,1),r=RNG(),th=hour()===3?.12:.3,k=r<th?1:r<th+.14?2:0,vv=Math.max(1,vmax()/200);
    const o=k?{k,d0,L:rnd(620,900)*vv,x:rnd(84,PW-84),w:rnd(48,62),s:k===1?.42:-.34}:{k,d0,L:rnd(420,700)*vv,dir:WX.t===1&&RNG()<.7?WX.w:S1(),s:lerp(70,165,z)*(WX.t===1?1.250:1)*rnd(.85,1.150)};G.aires.push(o);G.nAir=d0+o.L+rnd(900,2300)*vv*(WX.t===1?.55:1)}}
function airStep(dt){let af=0,li_=0,wv=0;G.on=0;const h=HND[S.ship],k0=h.a;
  if(!G.ch&&!evHold()){
    if(WX.t===1){const a=S.world?1:clamp((21000-zo(G.d))/5000,0,1)*clamp(G.d/500,0,1),v=WX.w*a*(52+30*Math.sin(clock*.9)*Math.sin(clock*.37+1));af+=v;wv+=v*2.200}
    if(!S.world){airPlan();for(const o of G.aires){const e=edge(G.d,o.d0,o.d0+o.L,o.k?90:130);if(e<=0)continue;if(!o.k){const f=o.dir*o.s*e*(.86+.14*Math.sin(clock*3.100+o.d0));af+=f;wv+=f*2.400;G.on=1;if(!o.hi){o.hi=1;Snd.gust(o.dir);if(S.flights<14&&!G.airN){G.airN=1;note(`Corriente hacia la ${o.dir>0?'derecha':'izquierda'}: compénsala`)}}}
        else{const q=clamp((o.w+16-Math.abs(G.x-o.x))/26,0,1)*e;if(q>0){li_+=o.s*q*(k0<.3?.35:clamp(.55+k0*.45,0,1.100));G.on=o.k+1;if(q>.6&&!o.hi){o.hi=1;Snd.gust(0,o.k===1);if(o.k===1){say('¡Térmica!',G.x,G.ry-84,'#ffe08a',24);buzz('row')}else say('Aire frío',G.x,G.ry-84,'#a8d8ff',21)}}}}
      while(G.aires.length&&G.aires[0].d0+G.aires[0].L<G.d-(H-G.ry)-60)G.aires.shift()}}
  G.af=lerp(G.af||0,af*k0,1-Math.exp(-dt*4));G.lift=lerp(G.lift||0,li_,1-Math.exp(-dt*3));G.wv=lerp(G.wv||0,wv,1-Math.exp(-dt*2.200));
  if(G.lift>.12&&G.fuel>0&&!G.tb)G.fuel=Math.min(tankS(),G.fuel+dt*.9)}
/* rizo de viento de toda la vida: una línea que corre y acaba en caracol */
const curlP=(L,r)=>`M0 0H${L}C${L+r*1.500} 0 ${L+r*1.500} ${-r*2} ${L} ${-r*2}C${L-r*1.100} ${-r*2} ${L-r*.9} ${-r*.6} ${L} ${-r*.7}`;
const CURL=[[92,11],[64,8],[118,13]].map(([L,r])=>({L,r,n:L+r*7.600,p:new Path2D(curlP(L,r))}));
function airDraw(D0){if(S.world||G.ch||!G.aires||G.mode!=='fly'&&G.mode!=='dead')return;const sp=span(),x0=-W2-20;
  for(const o of G.aires){const y0=sy(o.d0+o.L),y1=sy(o.d0);if(y1<-40||y0>H+40)continue;const h=y1-y0;
    if(!o.k){c.fillStyle=lg(c,0,y0,0,y1,[0,'#ffffff00'],[.16,'#e8f6ff48'],[.5,'#e8f6ff34'],[.84,'#e8f6ff48'],[1,'#ffffff00']);c.fillRect(x0,y0,sp+40,h);
      /* hilos de aire: una sola pasada */
      const v=230+o.s*2.600;c.fillStyle='#ffffff';c.globalAlpha=.5;c.beginPath();for(let i=0;i<24;i++){const u=seed(i+o.d0),L=60+seed(i+o.d0+3)*120,y=y0+18+(h-36)*((i+u*.8)/24)+Math.sin(clock*2+i)*3;if(y<-10||y>H+10)continue;const t=((seed(i*3+o.d0)*(sp+300)+clock*v*(.7+.6*u))%(sp+300)),x=o.dir>0?x0-130+t:PW+W2+150-t,w=1.200+u*1.700,q=o.dir;c.moveTo(x,y-w);c.quadraticCurveTo(x-q*L*.4,y-w*.6-2,x-q*L,y);c.quadraticCurveTo(x-q*L*.4,y+w-2,x,y+w);c.closePath()}c.fill();
      /* caracoles */
      c.strokeStyle='#ffffff';c.lineCap='round';for(let i=0;i<6;i++){const C=CURL[i%3],T0=2.100,q=(clock/T0+seed(i+o.d0+20))%1,n=Math.floor(clock/T0+seed(i+o.d0+20)),y=y0+h*(.14+.72*((i+seed(n+i*9+o.d0))/6)),x=x0+40+seed(n*3+i+o.d0)*(sp-60);if(y<-30||y>H+30)continue;c.save();c.translate(x+o.dir*q*70,y);c.scale(o.dir,1);c.globalAlpha=Math.min(1,Math.sin(q*Math.PI)*1.700);c.lineWidth=2.900;c.setLineDash([C.n*.62,C.n*2]);c.lineDashOffset=C.n*(.62-q*1.500);c.stroke(C.p);c.restore()}c.setLineDash([]);
      /* lo que arrastra: hojas abajo, cristales de hielo arriba */
      const low=o.d0<5200;for(let i=0;i<7;i++){const t=(seed(i+o.d0+50)*(sp+120)+clock*(170+o.s)*(.8+seed(i)*.5))%(sp+120),x=o.dir>0?x0-40+t:PW+W2+60-t,y=y0+h*seed(i+o.d0+60)+Math.sin(clock*3+i*2)*13;if(y<-20||y>H+20)continue;if(low){c.globalAlpha=.95;put('petal',x,y,clock*5+i,.66)}else{c.globalAlpha=.75;blob('glint',x,y,4.500+2*Math.sin(clock*8+i))}}c.globalAlpha=1}
    else{const up=o.k===1,a=clamp((H+60-y0)/200,0,1),col=up?'#ffd98a':'#4a7ae0',x=o.x,w=o.w;c.globalAlpha=a;
      const Y0=Math.max(-30,y0),Y1=Math.min(H+30,y1);c.save();c.beginPath();c.rect(x-w-34,Y0,w*2+68,Y1-Y0);c.clip();c.fillStyle=lg(c,x-w-16,0,x+w+16,0,[0,col+'00'],[.3,col+'48'],[.5,col+'60'],[.7,col+'48'],[1,col+'00']);c.fillRect(x-w-16,Y0,w*2+32,Y1-Y0);
      c.strokeStyle='#ffffff';c.lineWidth=3;c.lineJoin='round';const g0=74,off=(clock*(up?-120:230)+D0)%g0;for(let y=Y0-g0+((off-Y0)%g0+g0)%g0;y<Y1+g0;y+=g0){const f=edge(y,y0,y1,90);if(f<=0)continue;c.globalAlpha=a*.62*f;const k=up?-1:1,b=Math.sin(y*.012+clock)*6;c.beginPath();c.moveTo(x-w*.62+b,y-k*9);c.quadraticCurveTo(x+b,y+k*15,x+w*.62+b,y-k*9);c.stroke()}
      for(let i=0;i<9;i++){const u=((seed(i+o.d0)+clock*(up?.26:.3))%1),yy=up?Y1-(Y1-Y0)*u:Y0+(Y1-Y0)*u,q=clock*2.600+i*2.100;c.globalAlpha=a*.85*Math.sin(u*Math.PI);blob(up?'spark':'glint',x+Math.sin(q)*w*.8,yy,up?5:4)}c.restore();
      /* dos aves dando vueltas dentro de la térmica, como hacen los buitres */
      if(up&&hour()!==3)for(let i=0;i<2;i++){const q=clock*1.100+i*Math.PI,bx=x+Math.cos(q)*w*.9,by=y0+h*.34+i*46+Math.sin(q)*13,f=Math.sin(clock*2.300+i)*1.500,z=.8+.25*Math.sin(q);if(by<-20||by>H+20)continue;c.globalAlpha=a*.9;c.save();c.translate(bx,by);c.scale(z*(Math.sin(q)>0?-1:1),z);pa(c,`M0 1.500Q-7 ${-5-f} -17 ${-2-f}Q-9 ${-1.500} -3 3.500L0 6L3 3.500Q9 -1.500 17 ${-2-f}Q7 ${-5-f} 0 1.500Z`,'#2a2230');c.restore()}c.globalAlpha=1}}}

/* ---------- lluvia y nieve ---------- */
function copos(){if(SP.copo0&&SP.copo0.kd===K*D)return;for(let k=0;k<3;k++)mk('copo'+k,40,40,g=>{g.fillStyle=rg(g,0,0,19,'#ffffff60','#e8f4ff20','#e8f4ff00');g.fillRect(-20,-20,40,40);g.strokeStyle='#ffffff';g.lineWidth=1.500;for(let i=0;i<6;i++){g.save();g.rotate(i*TAU/6);g.beginPath();g.moveTo(0,0);g.lineTo(0,-15);if(k!==1){g.moveTo(0,-9);g.lineTo(-4.500,-13);g.moveTo(0,-9);g.lineTo(4.500,-13)}if(k!==0){g.moveTo(0,-5);g.lineTo(-4,-8.500);g.moveTo(0,-5);g.lineTo(4,-8.500)}if(k===1){g.moveTo(-3,-15);g.lineTo(3,-15)}g.stroke();g.restore()}},2);SP.copo0.kd=K*D}
/* lo lejano va en un solo trazo: rayitas o puntos, no una imagen del tamaño de la pantalla */
function farRain(n,sd,off,sh,al,wd,L0_){const sp=span()+60,P1=H+60;c.globalAlpha=al;c.strokeStyle='#d8ecff';c.lineWidth=wd;c.lineCap='butt';c.beginPath();for(let i=0;i<n;i++){const y=((seed(i+sd)*1700+off*(.85+.3*seed(i+sd+400)))%P1)-30,x=-W2-30+((seed(i+sd+200)*sp+y*sh+sp)%sp),L=L0_*(.7+.7*seed(i+sd+300));c.moveTo(x,y);c.lineTo(x-sh*L,y-L)}c.stroke();c.globalAlpha=1}
function farSnow(n,sd,off,sh,al,r0,r1){const sp=span()+20,P1=H+20;c.globalAlpha=al;c.fillStyle='#ffffff';c.beginPath();for(let i=0;i<n;i++){const y=((seed(i+sd)*1700+off*(.8+.4*seed(i+sd+400)))%P1)-10,x=-W2-10+(((seed(i+sd+200)*sp+y*sh+Math.sin(clock*.9+i)*5)%sp)+sp)%sp,r=r0+(r1-r0)*seed(i+sd+300);c.moveTo(x+r,y);c.arc(x,y,r,0,TAU)}c.fill();c.globalAlpha=1}
let boltT=6,boltL=0;const gotas=[];
function rainDraw(D0,a,hg){const sp=span(),v0=hg?0:G.v,sh=clamp(-(G.wv||0)/900-(hg?.05:0)+(G.vx||0)/2600,-.42,.42),fl=boltL>0?boltL:0;
  if(fl){c.globalAlpha=fl*.5*a;c.fillStyle=lg(c,0,-20,0,H*.8,'#e8f0ff','#a8c0ff00');c.fillRect(-W2-20,-20,sp+40,H);c.globalAlpha=1}
  farRain(560,1401,clock*(520+v0*.7),sh,.5*a,.85,14);farRain(210,3401,clock*(820+v0)+90,sh,.62*a,1.150,21);
  /* gotas de cerca: largas, con la cabeza más gorda que la cola */
  const v=1250+v0*1.200,Lk=1+v0/520;c.fillStyle='#e8f4ff';c.globalAlpha=.55*a;c.beginPath();for(let i=0;i<30;i++){const q=.75+seed(i+455)*.6,P1=H+160,y=((seed(i+453)*2200+clock*v*q)%P1)-80,x=-W2-60+((seed(i+451)*(sp+120)+(y+80)*sh+sp+120)%(sp+120)),L=(17+seed(i+457)*16)*Lk*q,w=.8*q;c.moveTo(x-w,y);c.lineTo(x-sh*L,y-L);c.lineTo(x+w,y);c.arc(x,y,w,0,Math.PI)}c.fill();c.globalAlpha=1;
  if(hg){const gy=G.ry+foot();c.strokeStyle='#e8f4ff';c.lineWidth=1.100;for(let i=0;i<22;i++){const q=(clock*1.900+seed(i+471))%1,n=Math.floor(clock*1.900+seed(i+471)),x=-W2+seed(n*7+i+473)*sp,y=gy+8+seed(n*5+i+475)*62,z=.7+(y-gy)/90;c.globalAlpha=(1-q)*.75*a;c.beginPath();c.ellipse(x,y,2+q*11*z,(2+q*11*z)*.28,0,0,TAU);c.stroke();if(q<.4){c.beginPath();for(const e of[-1,0,1]){c.moveTo(x+e*3*z*q*3,y-10*z*Math.sin(q*2.500*Math.PI/1.200)*(e?.7:1));c.lineTo(x+e*3.400*z*q*3,y-3*z*Math.sin(q*2.500*Math.PI/1.200))}c.stroke()}}c.globalAlpha=1}
  else if(G.mode==='fly'&&!calm){/* salpica en lo alto de la nave */const f=(SHIPS[S.ship].hit[0][1]-SHIPS[S.ship].hit[0][2]-4);c.fillStyle='#ffffff';for(let i=0;i<6;i++){const q=(clock*4.500+i/6)%1,n=Math.floor(clock*4.500+i/6),x=G.x+(seed(n*3+i)-.5)*shipR()*1.500,y=G.ry+f+Math.abs(x-G.x)*.5;c.globalAlpha=(1-q)*.8*a;c.beginPath();for(const e of[-1,1])c.rect(x+e*q*9,y-7*Math.sin(q*Math.PI)+q*8,1.500,1.500);c.fill()}c.globalAlpha=1}}
function weatherStep(dt){const wet=!S.world&&!G.ch&&S.flights>0&&WX.t===2&&(G.mode==='hangar'||G.mode==='fly'&&zo(G.d)<13000);if(boltL>0)boltL=Math.max(0,boltL-dt*(boltL>.5?5:2.600));if(!wet){gotas.length=0;return}
  if((boltT-=dt)<0){boltT=rnd(7,16);if(!calm){boltL=1;Snd.thunder(rnd(.5,1.400))}}
  if(G.mode==='fly'&&gotas.length<7&&Math.random()<dt*2.200)gotas.push({x:rnd(-W2+14,PW+W2-14),y:rnd(60,H*.86),r:rnd(3.500,8.500),l:0,T:rnd(2.600,4.500),v:0});
  for(const g of gotas){g.l+=dt;if(g.l>g.T*.45){g.v=Math.min(130,g.v+70*dt*(g.r/6));g.y+=g.v*dt;g.x+=Math.sin(g.y*.09)*14*dt}}for(let i=gotas.length;i--;)if(gotas[i].l>gotas[i].T||gotas[i].y>H+20)gotas.splice(i,1)}
/* gotas en el cristal, por delante de todo */
function gotasDraw(D0){if(!gotas.length||G.mode!=='fly')return;const a=clamp((13000-zo(D0))/1500,0,1);for(const g of gotas){const q=clamp(g.l*7,0,1)*clamp((g.T-g.l)*2.500,0,1)*a,r=g.r*(g.l<.15?.6+g.l*2.700:1),st=1+g.v/160;c.globalAlpha=q*.75;c.fillStyle=lg(c,g.x,g.y-r*st,g.x,g.y+r,[0,'#0a183080'],[.5,'#a8c8f030'],[1,'#ffffffa0']);c.beginPath();c.ellipse(g.x,g.y,r*.86,r*st,0,0,TAU);c.fill();c.globalAlpha=q;c.fillStyle='#ffffff';c.beginPath();c.ellipse(g.x-r*.3,g.y-r*.45*st,r*.2,r*.3,.5,0,TAU);c.fill()}c.globalAlpha=1}
/* a: cuánta · m: 1 nevada de verdad, .5 los cuatro copos de Navidad */
function snowDraw(D0,a,hg,m){copos();const sp=span(),wv=(G.wv||0)+(hg?18:0),sh=clamp(-wv/260,-.7,.7)*(hg?1:clamp(1-G.v/900,.25,1)),fall=clock*46+(hg?0:D0*.62);
  if(m>=1){c.fillStyle=lg(c,0,-20,0,H,[0,`rgba(214,230,250,${.3*a})`],[.6,`rgba(226,238,252,${.12*a})`],[1,`rgba(240,246,255,${.34*a})`]);c.fillRect(-W2-20,-20,sp+40,H+40)}
  farSnow(m>=1?460:330,1501,fall*.8,sh*.7,.7*a,.7,1.500);if(m>=1)farSnow(150,3501,fall*1.250+70,sh,.85*a,1,2.500);
  /* copos sueltos: caen dando bandazos, cada uno a su aire */
  const n=m>=1?46:16,drift=clock*wv*.5;for(let i=0;i<n;i++){const z=seed(i+421),near=i%6===0,P1=H+70,y=((seed(i+423)*1900+fall*(1.500+z)+clock*(24+z*30))%P1)-35,sw=Math.sin(clock*(.8+z)+i*1.700),x=-W2-30+(((seed(i+425)*(sp+60)+sw*(16+z*18)+drift*(.8+z*.6))%(sp+60))+sp+60)%(sp+60);c.globalAlpha=a*(near?.7:1);
    if(near)put('puff',x,y,0,.34+z*.2);else if(i%3===1)put('copo'+i%2,x,y,clock*(.5+z)*(i&1?1:-1)+i,(.42+z*.42));else blob('puff',x,y,3.600+z*4.200)}c.globalAlpha=1}
/* nieve posada: en el suelo del taller y encima de la nave */
function snowGround(gy){if(WX.t!==3&&!(XMAS&&!warmLoc())||S.world||!S.flights)return;const full=WX.t===3,x0=L0(),x1=R0(),a=full?1:.8;let s=`M${x0} ${gy+(full?15:17)}`;for(let i=0;i<=26;i++){const x=x0+(x1-x0)*i/26;s+=`L${x.toFixed(1)} ${(gy+(full?6:11)+Math.sin(i*1.700)*2.600+Math.sin(i*.63+2)*2.400).toFixed(1)}`}s+=`L${x1} ${gy+24}`;for(let i=26;i>=0;i--){const x=x0+(x1-x0)*i/26;s+=`L${x.toFixed(1)} ${(gy+(full?25:18)+Math.sin(i*2.300+1)*4.500).toFixed(1)}`}c.globalAlpha=a;pa(c,s+'Z',lg(c,0,gy+4,0,gy+30,'#ffffff','#e4eefb','#b8cdea'));c.globalAlpha=1;
  if(full)for(let i=0;i<9;i++){const x=x0+seed(i+481)*(x1-x0),y=gy+34+seed(i+483)*70,r=18+seed(i+485)*34;c.globalAlpha=.85;el(c,x,y,r,r*.2,'#f4f9ff');el(c,x+r*.1,y+r*.06,r*.8,r*.12,'#cfe0f4')}c.globalAlpha=1}
let capK='';
function snowCap(x,y,tilt){if(S.world||!S.flights||WX.t!==3&&!(XMAS&&!warmLoc()&&G.mode==='hangar'))return;const a=G.mode==='hangar'?1:clamp(1-(G.t-.6)*.7,0,1);if(a<=0||G.evo||!SP.shipW)return;const o=SP.shipW.o,k=shipKeys.ship+K*D;if(capK!==k){capK=k;const n=cnv(SP.cap&&SP.cap.o,o.width,o.height),g=n.getContext('2d'),q=o.width/150;g.globalCompositeOperation='copy';g.drawImage(o,0,0);g.globalCompositeOperation='destination-out';g.drawImage(o,0,3.400*q);g.globalCompositeOperation='source-over';SP.cap={o:n,w:150,h:190}}
  c.save();c.translate(x,y);c.rotate(tilt);c.globalAlpha=a;c.drawImage(SP.cap.o,-75,-95.600,150,190);c.restore();c.globalAlpha=1}
/* llamada desde el cielo de cada fotograma */
function weather(D0){if(G.ch||!S.flights||S.world&&WX.t!==1)return;const hg=G.mode==='hangar',sp=span(),t=WX.t;
  if(XMAS&&t!==3&&t!==2&&!S.world&&!warmLoc()&&D0<4500)snowDraw(D0,clamp((4500-D0)/1500,0,1),hg,.5);
  if(t===1){const a=S.world?.8:clamp((21000-zo(D0))/5000,0,1);if(a<=0)return;c.fillStyle=S.world?'#ffd0a0':'#ffffff';c.globalAlpha=a*.34;c.beginPath();for(let i=0;i<16;i++){const z=.6+seed(i+31)*.8,L=46+seed(i+33)*80,t=(seed(i+35)*(sp+260)+clock*(240+90*z))%(sp+260),x=WX.w>0?-W2-130+t:PW+W2+130-t,y=((seed(i+37)*1300+D0*.9)%(H+40))-20,q=WX.w;if(hg&&y<G.sub+30)continue;c.moveTo(x,y-z);c.quadraticCurveTo(x-q*L*.5,y-z*.5-4*Math.sin(clock*3+i),x-q*L,y);c.quadraticCurveTo(x-q*L*.5,y+z-4*Math.sin(clock*3+i),x,y+z);c.closePath()}c.fill();
    if(!S.world&&D0<4200)for(let i=0;i<8;i++){const x=((seed(i+41)*(sp+80)+clock*WX.w*170)%(sp+80)+sp+80)%(sp+80)-W2-40,y=((seed(i+43)*1200+D0+Math.sin(clock*2+i)*30)%(H+40))-20;if(hg&&y<G.sub+30)continue;c.globalAlpha=.85;put('petal',x,y,clock*4+i,.6)}c.globalAlpha=1;return}
  if(S.world)return;const a=clamp((13000-zo(D0))/2200,0,1);if(a<=0||!t)return;
  if(t===2)rainDraw(D0,a,hg);else if(t===3)snowDraw(D0,a,hg,1);
  else{const b=clamp((8600-zo(D0))/1800,0,1);if(b<=0)return;for(let i=0;i<7;i++){const y=((seed(i+71)*1500+D0*.5)%(H+300))-150,x=-W2+((seed(i+73)*(sp+300)+clock*(9+i*3))%(sp+300))-60;if(hg&&y<G.sub+120)continue;c.globalAlpha=b*.4;put('fg',x,y,0,1.7+seed(i+75)*.6,1)}c.globalAlpha=1}}
