/* ==================== naves: herramientas de dibujo, partes que se mueven y cómo se pintan en pantalla ==================== */
/* cada nave vive en nav1, nav2 o nav3 con el mismo formato: DRAW[id] dibuja lo quieto con sus 20 piezas y MOV[id] = {n: salidas de fuego, b: lo que se mueve detrás, f: lo que se mueve delante} */
const DRAW=[],MOV=[];
const tone=(g,x,w,a,b,d)=>lg(g,x-w,0,x+w,0,[0,d],[.3,a],[.55,b],[1,d]);
const steel=(g,x,w)=>lg(g,x-w,0,x+w,0,[0,'#64759b'],[.22,'#dfe7f3'],[.4,'#ffffff'],[.68,'#c3cfe4'],[1,'#53638a']);
/* metales y pinturas: luz, medio, sombra */
const MT={red:['#ff8a72','#e0382c','#7a120e'],cop:['#ffd0a0','#d0803a','#6a3410'],drk:['#8794b8','#48527a','#1d2544'],blk:['#5a668c','#2a3252','#0c1024'],gold:['#fff0b0','#f0ac1c','#8a5a08'],yel:['#ffec8a','#ffc21f','#a86a04'],org:['#ffc07a','#ff8a2a','#a84a08'],teal:['#8ff0dc','#22b0a0','#0a4c4a'],blu:['#8ab8ff','#2f68dc','#122c78'],wht:['#ffffff','#d2dcec','#7484ac'],wood:['#e8b870','#b8803c','#5e3812'],grn:['#a4e4a0','#3f9a52','#17482a'],vio:['#d8b8ff','#8a5ae0','#341a7a'],cream:['#fff4d8','#ecd3a0','#a07c48'],rust:['#d8a888','#a8623c','#55281a']};
const TN=(g,x,w,k)=>k==='steel'?steel(g,x,w):tone(g,x,w,...MT[k]);
const RED=(g,x,w)=>TN(g,x,w,'red'),COP=(g,x,w)=>TN(g,x,w,'cop'),DRK=(g,x,w)=>TN(g,x,w,'drk');
/* degradado en diagonal, para chapas planas */
const slab=(g,x0,y0,x1,y1,k)=>lg(g,x0,y0,x1,y1,...(k==='steel'?['#ffffff','#c3cfe4','#6a7aa8']:MT[k]));
const mir=(g,f)=>{for(const s of[-1,1]){g.save();g.scale(s,1);f(s);g.restore()}};
/* cilindro con brillo, campana de motor, remaches */
const tub=(g,x,y,w,h,r,k)=>{rr(g,x-w/2,y,w,h,r,TN(g,x,w/2,k));rr(g,x-w*.3,y+h*.12,w*.14,h*.7,w*.07,'#ffffff78')};
const bell=(g,x,y,w,h,k='drk')=>{pa(g,`M${x-w*.45} ${y}H${x+w*.45}Q${x+w*.6} ${y+h*.5} ${x+w} ${y+h}H${x-w}Q${x-w*.6} ${y+h*.5} ${x-w*.45} ${y}Z`,TN(g,x,w,k));for(const q of[.38,.7])ln(g,`M${x-w*(.45+q*.35)} ${y+h*q}H${x+w*(.45+q*.35)}`,'#0005',.9);el(g,x,y+h,w,w*.2,'#141a30');el(g,x,y+h,w*.62,w*.12,'#ff9a4a')};
const bolts=(g,L,r=.9,k='#3a4468')=>{for(const[x,y]of L){el(g,x,y,r,r,k);el(g,x-r*.3,y-r*.3,r*.4,r*.4,'#ffffff90')}};
/* ventana redonda con el piloto dentro */
function win(g,x,y,r,k='steel',ps=.74,dy=.2){el(g,x,y,r*1.300,r*1.300,TN(g,x,r*1.300,k));el(g,x,y,r*1.050,r*1.050,'#0c1838');el(g,x,y,r,r,rg(g,x-r*.3,y-r*.4,r*1.600,'#3a78c8','#17306b'));clip(g,disc(x,y,r),()=>{pilot(g,x,y+r*dy,r*ps);g.strokeStyle='#ffffffb0';g.lineWidth=r*.17;g.beginPath();g.arc(x,y,r*.78,3.450,4.500);g.stroke()});el(g,x-r*.92,y-r*.92,r*.13,r*.13,'#fff8')}
/* cabina de cristal con cualquier forma */
function glass(g,path,f,k=['#8fd4ff','#2a62b0','#10244f']){const p=new Path2D(path);g.fillStyle=lg(g,0,-1,0,0,k[1],k[1]);g.fill(p);clip(g,p,f)}
function horseshoe(g,x,y,s,a=0){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);g.lineCap='butt';g.strokeStyle='#8e1a14';g.lineWidth=5.400;g.beginPath();g.moveTo(-5,7);g.lineTo(-5,0);g.arc(0,0,5,Math.PI,0);g.lineTo(5,7);g.stroke();g.strokeStyle='#ff5a48';g.lineWidth=3.800;g.stroke();g.strokeStyle='#ffb0a0';g.lineWidth=1;g.beginPath();g.arc(0,0,6,3.400,4.700);g.stroke();g.fillStyle='#eef2fa';g.fillRect(-7.700,4.600,5.400,4);g.fillRect(2.300,4.600,5.400,4);g.restore()}
const hangMag=(g,x,y0,y,s=.8)=>{ln(g,`M${x} ${y0}V${y-4}`,'#e8f0fa',1.100);horseshoe(g,x,y,s,Math.PI)};
function bottle(g,x,y,w,h,k='org'){rr(g,x-w*.22,y-h/2-3,w*.44,5,1.200,'#8794b8');rr(g,x-w/2,y-h/2,w,h,w*.4,TN(g,x,w/2,k));rr(g,x-w/2,y+h*.14,w,h*.14,0,'#ffffffb0');rr(g,x-w*.28,y-h*.32,w*.15,h*.5,w*.07,'#ffffff80')}
function sac(g,x,y){ln(g,`M${x} ${y-6}V${y}`,'#6a4a2a',1);pa(g,`M${x-1.400} ${y-1}Q${x-5} ${y+3} ${x-3.400} ${y+8}H${x+3.400}Q${x+5} ${y+3} ${x+1.400} ${y-1}Z`,tone(g,x,4,'#e8d0a0','#c0986a','#7a5a34'))}
function net(g,x,y,s){g.save();g.translate(x,y);g.scale(s,1);ln(g,'M0 8L12 -10','#a8652f',2.200);pa(g,'M9 -12Q11 0 19 -1Q24 -8 23 -19Z','#ffffff80');ln(g,'M12 -10L20 -4M15 -13L22 -7M14 -4L21 -14M11 -9L18 -17','#ffffffb0',.7);g.strokeStyle='#ffc93c';g.lineWidth=1.900;g.beginPath();g.ellipse(16,-15,7.800,4.200,-.5,0,TAU);g.stroke();g.restore()}
const wood=(g,x,y,w,h)=>{rr(g,x,y,w,h,1.400,lg(g,x,y,x+w,y+h,'#e0ac70','#8a5426'));for(let i=1;i<3;i++)ln(g,`M${x+1} ${y+h*i/3}H${x+w-1}`,'#5a341480',.8)};
const coil=(g,x,y,rx,n=4,st=2.800)=>{for(let i=0;i<n;i++){g.strokeStyle='#7a3c10';g.lineWidth=2.400;g.beginPath();g.ellipse(x,y+i*st,rx,rx*.2,0,-.1,Math.PI+.1);g.stroke();g.strokeStyle='#ffa85a';g.lineWidth=1.300;g.stroke()}};
const panel=(g,x,y,w,h,n=4)=>{rr(g,x,y,w,h,1.600,'#dfe7f3');rr(g,x+1,y+1,w-2,h-2,1,lg(g,x,y,x+w,y+h,'#7ab0ff','#2450a8','#0e1f56'));for(let i=1;i<n;i++)ln(g,`M${x+w*i/n} ${y+1}V${y+h-1}`,'#a8ccffa0',.7);ln(g,`M${x+1} ${y+h/2}H${x+w-1}`,'#a8ccffa0',.7);pa(g,`M${x+1} ${y+1}H${x+w*.3}L${x+w*.1} ${y+h-1}H${x+1}Z`,'#ffffff28')};
const dot=(g,x,y,r,c1='#35d0bd')=>{el(g,x,y,r*1.350,r*1.350,'#1d2544');el(g,x,y,r,r,c1);el(g,x-r*.3,y-r*.35,r*.35,r*.35,'#fff')};
/* bola: depósitos esféricos */
const ball=(g,x,y,r,a,b,d)=>{el(g,x,y,r,r,rg(g,x-r*.4,y-r*.45,r*1.700,a,b,d));el(g,x-r*.38,y-r*.42,r*.26,r*.18,'#ffffffd0',-.6)};

/* ---------- fuego, luz y campos ---------- */
const PAL={or:['#ff7a33e6','#ffb14af0','#fff6d8'],bl:['#3a8cffc0','#8fd0fff0','#ffffff'],pl:['#7a5affc0','#6ce0fff0','#ffffff'],io:['#1fa8ffa0','#8ff5ffe0','#ffffff'],mg:['#ff3a9ab0','#ffa0e0f0','#ffffff'],wh:['#ffffff50','#ffffff90','#ffffff'],tb:['#ff5a1acc','#ffb04a','#ffffff'],gr:['#2adf7ab0','#a0ffb8f0','#ffffff'],fx:['#ff5aa8a0','#ffc86af0','#fffbe8'],wf:['#b07affb0','#ffd8f4f0','#ffffff']};
const COLD={bl:'glowB',pl:'glowB',io:'glowB',mg:'glowR',gr:'glowC',fx:'glowR',wf:'glowB'};
const nozzles=st=>{const q=MOV[st.ship].n;return q?q(st.lv):[]};
function flame(g,x,y,w,l,col,vac=0){l*=rnd(.86,1.14)*(1+vac*.25);w*=1+vac*.7;const C=PAL[col];[1,.68,.38].forEach((q,i)=>{g.fillStyle=C[i];g.beginPath();g.moveTo(x-w*q*.8,y);g.bezierCurveTo(x-w*q*1.5,y+l*q*.35,x-w*q*.5,y+l*q*.75,x,y+l*q);g.bezierCurveTo(x+w*q*.5,y+l*q*.75,x+w*q*1.5,y+l*q*.35,x+w*q*.8,y);g.fill()})}
const gblob=(g,k,x,y,r)=>g.drawImage(SP[k].o,x-r,y-r,r*2,r*2);
const li=(g,al,f)=>{const a=g.globalAlpha;g.globalCompositeOperation='lighter';g.globalAlpha=a*clamp(al,0,1);f();g.globalAlpha=a;g.globalCompositeOperation='source-over'};
const pulse=(w,k=0)=>.5+.5*Math.sin(clock*w+k);
/* hélice vista de canto */
function prop(g,x,y,r,blades,sp,col,fl=.3){const a=clock*sp;g.save();g.translate(x,y);g.scale(1,fl);const a0=g.globalAlpha;g.globalAlpha=a0*.34;el(g,0,0,r,r,'#fff');g.globalAlpha=a0*.5;g.strokeStyle='#ffffff';g.lineWidth=1.500;g.beginPath();g.arc(0,0,r*.96,0,TAU);g.stroke();g.globalAlpha=a0;for(let i=0;i<blades;i++){const q=Math.cos(a+i*TAU/blades);g.fillStyle='#1d2544';g.fillRect(Math.min(0,q*r)-1,-6,Math.abs(q*r)+2,12);g.fillStyle=col;g.fillRect(Math.min(0,q*r),-3.600,Math.abs(q*r),7.200)}g.restore();el(g,x,y,3.200,3.200,'#1d2544');el(g,x,y,2.300,2.300,'#ffc93c')}
/* media elipse por detrás o por delante, con chispas que la recorren */
function aro(g,y,rx,ry,front,c1='#8ff5e6',w=2.400,sp=3,n=1,k='glowC'){g.strokeStyle=c1;g.lineWidth=w;g.beginPath();g.ellipse(0,y,rx,ry,0,front?0:Math.PI,front?Math.PI:TAU);g.stroke();li(g,.9,()=>{for(let i=0;i<n;i++){const q=clock*sp+i*TAU/n;if(Math.sin(q)>0===!!front)gblob(g,k,Math.cos(q)*rx,y+Math.sin(q)*ry,w*3.600)}})}
/* ondas que salen del imán */
function ondas(g,x,y,r0,c1='#8ff5e6',R=30,n=3){const a0=g.globalAlpha;g.strokeStyle=c1;g.lineWidth=1.500;for(let i=0;i<n;i++){const q=(clock*.8+i/n)%1;g.globalAlpha=a0*Math.sin(q*Math.PI)*.55;for(const e of[0,Math.PI]){g.beginPath();g.arc(x,y,r0+q*R,e-.62,e+.62);g.stroke()}}g.globalAlpha=a0}
/* rayo entre dos puntos */
function spark(g,x0,y0,x1,y1,c1='#a8f4ff',am=5){const n=7,k=Math.floor(clock*16),R=i=>{const v=Math.sin((i+1)*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)-.5};li(g,.95,()=>{for(const[w,q]of[[4,c1+'50'],[1.500,'#ffffff']]){g.strokeStyle=q;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);for(let i=1;i<n;i++)g.lineTo(lerp(x0,x1,i/n)+R(i)*am,lerp(y0,y1,i/n)+R(i+9)*am*2);g.lineTo(x1,y1);g.stroke()}gblob(g,'glowC',x0,y0,7);gblob(g,'glowC',x1,y1,7)})}
/* burbuja de escudo: solo el borde y un reflejo que gira */
function shield(g,y,r,c1){const a0=g.globalAlpha;g.globalAlpha=a0*(.5+.1*Math.sin(clock*3));g.fillStyle=rg(g,0,y,r,[0,c1+'00'],[.84,c1+'0a'],[.97,c1+'48'],[1,c1+'00']);g.beginPath();g.arc(0,y,r,0,TAU);g.fill();g.strokeStyle='#ffffffa0';g.lineWidth=2;g.beginPath();g.arc(0,y,r*.94,clock*.6,clock*.6+.7);g.stroke();g.globalAlpha=a0}

/* partes que se mueven. on = motor encendido (0..1) */
function shipBack(g,st,on,o){                     // detrás del casco
  const{ship:s,lv}=st,vac=o.vac||0,M=MOV[s],N=nozzles(st);if(o.tb)li(g,.6,()=>{g.save();g.scale(1.150,1.600);gblob(g,'fire',0,-8,56*rnd(.95,1.050));g.restore()});if(M.b)M.b(g,lv,on,o);
  if(on>0&&N.length){const m=N[0],k=COLD[m[4]];if(!o.mini&&k!=='no')li(g,.24+.32*vac+(o.tb?.2:0),()=>gblob(g,k||'fire',0,m[1]+14,(44+lv.motor*4)*on*(o.tb?1.500:1)));for(const[x,y,w,l,c1]of N)flame(g,x,y,w,l*on*(o.tb?1.600:1),o.tb&&c1==='or'?'tb':c1,vac)}}
function shipFront(g,st,on,o){const M=MOV[st.ship];if(M.f)M.f(g,st.lv,on,o);if(o.tb)li(g,.16,()=>{g.save();g.scale(1,1.500);gblob(g,'fire',0,-10,46*rnd(.95,1.050));g.restore()})}
/* algunas respiran: la manta aletea, los globos se hinchan */
const latido=()=>{const q=(clock*.95)%1;return q<.28?Math.sin(q/.28*Math.PI):-.25*Math.sin((q-.28)/.72*Math.PI)};   // la medusa: un empujón corto y un descanso largo
const breath=id=>id===16?1-latido()*.075:id===17?1+Math.sin(clock*2.600)*.055:id===4?1+Math.sin(clock*2.100)*.045:id===18?1+Math.sin(clock*1.600)*.012:1;
const shipKeys={};
function shipSprite(st,name='ship'){const key=[st.ship,st.lv.motor,st.lv.tank,st.lv.hull,st.lv.mag,S.pl,S.cA,S.cB,S.cP,S.cC,st.dm||0,K*D,name].join();if(shipKeys[name]!==key){shipKeys[name]=key;const dq=Math.min(3,K*D*(name.startsWith('pt')?1.420:1));mk(name,150,190,g=>hullTo(g,st,dq),dq);const s=SP[name].o,o=document.createElement('canvas');o.width=s.width;o.height=s.height;const g=o.getContext('2d');g.drawImage(s,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#fff';g.fillRect(0,0,o.width,o.height);SP[name+'W']={o,w:150,h:190}}return SP[name]}
function drawShip(x,y,tilt,on,o={}){const st=o.st||curShip(),s=shipSprite(st,o.nm);const z=o.pose;c.save();c.translate(x+(z&&z.ox||0),y+(z?z.oy:0));c.rotate(z?z.rot:tilt);const q=o.sc||1;c.scale(q*(o.sx||1)*(z?z.sx:1)*breath(st.ship),q*(o.sy||1)*(z?z.sy:1));if(o.blink)c.globalAlpha=.35;if(z&&z.al!==undefined)c.globalAlpha=Math.max(.05,z.al);shipBack(c,st,on,o);c.drawImage(s.o,-75,-95,150,190);shipFront(c,st,on,o);if(o.white>0){c.globalAlpha=Math.min(1,o.white);c.drawImage(SP.shipW.o,-75,-95,150,190)}c.restore();c.globalAlpha=1}
/* miniatura en cualquier lienzo: para la fila de naves y los botones de mejora */
/* Zu: en tabletas, la interfaz va más grande */
let Zu=1;const dprZ=()=>Math.min(3,(devicePixelRatio||1)*Zu);
function thumb(cvs,st,box,dark,px){const q=dprZ();cvs.width=px[0]*q;cvs.height=px[1]*q;const g=cvs.getContext('2d'),[cx,cy,hw]=box,k=px[0]*q/(hw*2);g.translate(cvs.width/2,cvs.height/2);g.scale(k,k);g.translate(-cx,-cy);if(!dark)shipBack(g,st,.8,{mini:1});if(dark)DRAW[st.ship](g,st.lv);else hullTo(g,st,k);if(!dark)shipFront(g,st,.8,{mini:1});if(dark){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-in';g.fillStyle=dark;g.fillRect(0,0,cvs.width,cvs.height)}}
