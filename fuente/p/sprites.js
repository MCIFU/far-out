/* ==================== dibujos ==================== */
const SP={};
/* lo recién dibujado se manda a la gráfica poco a poco, dos por fotograma, antes de que haga falta: si no, el primer uso en pleno vuelo da un tirón */
const nuevos=[];function calienta(n){while(n-->0&&nuevos.length){const o=nuevos.shift();if(!o.width)continue;c.globalAlpha=.004;c.drawImage(o,0,0,2,2)}c.globalAlpha=1}
function mk(k,w,h,f,q=Math.min(3,K*D)){const o=document.createElement('canvas');o.width=Math.ceil(w*q);o.height=Math.ceil(h*q);const g=o.getContext('2d');g.scale(q,q);g.translate(w/2,h/2);g.lineJoin=g.lineCap='round';f(g);SP[k]={o,w,h};nuevos.push(o)}
const lg=(g,x0,y0,x1,y1,...s)=>{const q=g.createLinearGradient(x0,y0,x1,y1);s.forEach((v,i)=>Array.isArray(v)?q.addColorStop(v[0],v[1]):q.addColorStop(i/(s.length-1),v));return q};
const rg=(g,x,y,r,...s)=>{const q=g.createRadialGradient(x,y,0,x,y,r);s.forEach((v,i)=>Array.isArray(v)?q.addColorStop(v[0],v[1]):q.addColorStop(i/(s.length-1),v));return q};
const el=(g,x,y,a,b,col,r=0)=>{g.fillStyle=col;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()};
const pa=(g,s,col)=>{g.fillStyle=col;g.fill(typeof s==='string'?new Path2D(s):s)};
const ln=(g,s,col,w=1.4)=>{g.strokeStyle=col;g.lineWidth=w;g.stroke(new Path2D(s))};
const rr=(g,x,y,w,h,r,col)=>{g.fillStyle=col;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const clip=(g,s,f)=>{g.save();g.clip(typeof s==='string'?new Path2D(s):s);f();g.restore()};
const disc=(x,y,r)=>{const p=new Path2D();p.arc(x,y,r,0,TAU);return p};
const LAND='/*LAND*/';

function sprites(){
  const soft=(k,...s)=>mk(k,64,64,g=>{g.fillStyle=rg(g,0,0,32,...s);g.fillRect(-32,-32,64,64)},2);
  soft('puff',[0,'#ffffffe6'],[.45,'#f4f7fdb0'],[.75,'#dbe5f450'],[1,'#dbe5f400']);soft('smoke',[0,'#3b4160e0'],[.5,'#4a5072a0'],[1,'#4a507200']);
  soft('fire',[0,'#fffbe6'],[.25,'#ffd766'],[.55,'#ff7a2acc'],[1,'#ff3a1000']);soft('spark',[0,'#ffffff'],[.3,'#ffe08a'],[1,'#ff8a2a00']);
  soft('glowC',[0,'#d8fffa'],[.35,'#35d0bdaa'],[1,'#35d0bd00']);soft('glowB',[0,'#e8f6ff'],[.3,'#6cc4ffaa'],[1,'#3a8cff00']);soft('glowR',[0,'#fff'],[.25,'#ff5b4acc'],[1,'#ff2a1a00']);
  soft('sun',[0,'#fffdf0'],[.1,'#fff2c4f0'],[.22,'#ffd48a80'],[.5,'#ffb06a30'],[1,'#ff9a5a00']);soft('sunS',[0,'#ffffff'],[.12,'#ffffff'],[.2,'#dfeaff90'],[.45,'#9fc0ff24'],[1,'#7fa8ff00']);soft('star0',[0,'#fff'],[.2,'#dcebffcc'],[1,'#8fb8ff00']);
  mk('warn',40,36,g=>{pa(g,'M0 -15L16 12H-16Z','#ff4a38');pa(g,'M0 -10L11.500 9.500H-11.500Z','#ffd968');g.fillStyle='#0f1f4d';g.fillRect(-1.6,-4,3.2,7);g.fillRect(-1.6,5,3.2,3)});
  mk('glint',64,64,g=>{g.fillStyle=rg(g,0,0,30,'#ffffffcc','#ffe08a00');pa(g,'M0 -30Q2 -2 30 0Q2 2 0 30Q-2 2 -30 0Q-2 -2 0 -30Z',g.fillStyle)},2);
  mk('bit0',24,24,g=>pa(g,'M-9 -4L6 -9L10 3L-4 9Z',lg(g,-8,-8,8,8,'#ff7a68','#8e1a14')),2);mk('bit1',24,24,g=>pa(g,'M-10 -6L8 -8L6 7L-8 5Z',lg(g,-8,-8,8,8,'#fff','#8194b8')),2);
  mk('bit2',24,24,g=>pa(g,'M-7 -8L9 -3L4 9L-9 4Z',lg(g,-8,-8,8,8,'#b9c4da','#48527a')),2);mk('bit3',24,24,g=>pa(g,'M-10 0L2 -9L9 2L-1 9Z',lg(g,-8,-8,8,8,'#8791ad','#2b3454')),2);
  /* nubes con volumen: sombra, cuerpo y luz desde la izquierda */
  const cloud=(k,w,h,n,sd)=>mk(k,w,h,g=>{const b=[];for(let i=0;i<n;i++){const x=(seed(sd+i)-.5)*w*.68,e=1-Math.abs(x)/(w*.42);b.push([x,h*.16-seed(sd+i+99)*e*h*.36,h*(.12+.13*seed(sd+i+50))*(.55+e*.6)])}
    const pass=(dx,dy,m,col,c0)=>{for(const[x,y,r]of b){g.fillStyle=rg(g,x+dx,y+dy,r*m,[0,col],[.55,col],[1,c0]);g.fillRect(x+dx-r*m,y+dy-r*m,r*m*2,r*m*2)}};
    pass(3,h*.06,1.05,'#8fa9cf80','#8fa9cf00');pass(0,0,1,'#dfe9f7a0','#dfe9f700');pass(-2,-h*.03,.72,'#ffffffb8','#ffffff00');pass(-5,-h*.06,.42,'#fffaf0c0','#fffaf000')},Math.min(1.6,K*D));
  cloud('cloud0',250,130,34,1);cloud('cloud1',210,110,28,200);cloud('cloud2',300,140,42,400);cloud('deck',520,190,90,700);
  mk('globe',84,112,g=>{const e='M0 -52C23 -52 35 -36 35 -18C35 2 18 14 9 27L-9 27C-18 14 -35 2 -35 -18C-35 -36 -23 -52 0 -52Z';pa(g,e,'#e0382c');
    clip(g,e,()=>{pa(g,'M-22 -54C-31 -20 -14 8 -6 28L-1 28C-6 5 -14 -20 -8 -54Z M8 -54C14 -20 6 5 1 28L6 28C14 8 31 -20 22 -54Z','#fff4dc');g.fillStyle=lg(g,-35,0,35,0,[0,'#6a0f3000'],[.45,'#6a0f3000'],[1,'#4a1040a0']);g.fillRect(-40,-56,80,90);g.fillStyle=lg(g,0,-10,0,28,'#4a104000','#4a104070');g.fillRect(-40,-56,80,90);el(g,-15,-34,8,13,'#ffffff40',.4)});
    ln(g,'M-8 27L-6 38M8 27L6 38M0 28V38','#5b3a2a',1.2);rr(g,-9,37,18,13,3,lg(g,-9,0,9,0,'#d08a4a','#6b3a1a'));rr(g,-10,36,20,3.4,1.6,'#e8b06a')});
  mk('kite',44,48,g=>{pa(g,'M0 -20L15 -3L0 -3Z','#ff5a48');pa(g,'M0 -20L-15 -3L0 -3Z','#ffc93c');pa(g,'M0 18L15 -3L0 -3Z','#3a8cd8');pa(g,'M0 18L-15 -3L0 -3Z','#35d0a0');pa(g,'M0 -20L15 -3L0 18Z','#0a154020');ln(g,'M0 -20V18M-15 -3H15','#5a3a1c',1.6);ln(g,'M0 -20L15 -3L0 18L-15 -3Z','#ffffffc0',1.2)});
  mk('drone',60,40,g=>{for(const s of[-1,1]){ln(g,`M${s*5} 0L${s*15} -5`,'#2b3454',3);rr(g,s*15-2.5,-8,5,6,1.5,'#48527a');ln(g,`M${s*6} 6L${s*9} 12H${s*13}`,'#2b3454',1.8)}rr(g,-9,-6,18,12,5,lg(g,0,-6,0,6,'#ffffff','#b9c4da','#7d8cb4'));el(g,0,4,3.6,3.6,'#10244f');el(g,-1,3,1.1,1.1,'#9fe0ff')});
  mk('storm',130,84,g=>{const b=[[-34,6,20],[-14,-8,26],[12,-12,28],[34,4,21],[0,8,24]];for(const[x,y,r]of b)el(g,x+2,y+6,r,r*.82,'#1d2544');for(const[x,y,r]of b)el(g,x,y,r,r*.84,rg(g,x-r*.4,y-r*.5,r*1.7,'#8b97ba','#4a5680','#2a3358'));for(const[x,y,r]of b.slice(1,3))el(g,x-r*.3,y-r*.42,r*.4,r*.22,'#c3cfe460',-.3)});
  mk('plane',112,54,g=>{pa(g,'M-46 -2L-55 -25L-43 -25L-28 -4Z',lg(g,-55,-25,-28,0,'#ff6a55','#a9231c'));const b='M-53 -2C-53 -9 -30 -10 0 -10L30 -10C44 -10 54 -2 54 3C54 9 40 12 26 12L-20 12C-40 12 -53 4 -53 -2Z';pa(g,b,lg(g,0,-10,0,12,[0,'#fff'],[.42,'#eef3fb'],[.55,'#2d55a8'],[1,'#12265c']));
    ln(g,'M-48 -4C-20 -8 20 -8 40 -6','#fff',1.6);pa(g,'M34 -8C43 -7 48 -3 50 0L36 0Z',lg(g,34,-8,50,0,'#0c1b47','#4a8ad0'));for(let i=0;i<9;i++)rr(g,-30+i*7,-5,3.6,4.6,1.5,'#1d3b7a');
    pa(g,'M4 5L-24 25L-12 25L20 6Z',lg(g,0,5,-10,25,'#dfe7f3','#6f81a6'));rr(g,-6,11,18,8.5,4,lg(g,0,11,0,20,'#ff6a55','#8e1a14'));el(g,11,15,2,3.6,'#3a0d0a');pa(g,'M-42 0L-56 7L-48 8L-31 2Z','#8b9cbd')});
  mk('spy',116,44,g=>{pa(g,'M-44 0L-53 -19L-42 -19L-30 -1Z',lg(g,-53,-19,-30,0,'#56628c','#1d2544'));pa(g,'M-53 0C-40 -7 10 -8 30 -6C44 -4 55 1 55 3C46 9 10 10 -12 9C-34 8 -48 5 -53 0Z',lg(g,0,-8,0,9,[0,'#8794c2'],[.3,'#4a5680'],[1,'#141a36']));
    pa(g,'M22 -6C32 -11 40 -5 45 -1L24 -1Z',lg(g,22,-10,40,0,'#d8f4ff','#3a8cc0'));pa(g,'M6 2L-28 20L-15 20L18 3Z',lg(g,0,2,-14,20,'#39446e','#10152c'));el(g,-53,1,3,4,'#ff8a3d')});
  mk('sonda',60,108,g=>{el(g,0,-20,23,26,rg(g,-9,-30,44,'#ffe2da','#ff8f7c','#b83f38'));el(g,-9,-30,5,8,'#ffffff90',.4);pa(g,'M-4 5L4 5L2 10L-2 10Z','#b83f38');ln(g,'M0 10V30','#ffffffd0',1.2);rr(g,-9,30,18,16,3,lg(g,-9,30,9,46,'#fff','#8fa0c4'));rr(g,-6,34,6,5,1,'#17306b');el(g,5,42,1.6,1.6,'#ff5b4a')});
  mk('meteor',70,150,g=>{const f=(w,y,a,b)=>{g.fillStyle=lg(g,0,y,0,36,a,b);g.beginPath();g.moveTo(0,y);g.quadraticCurveTo(w,10,w*.92,34);g.arc(0,34,w*.92,0,Math.PI);g.quadraticCurveTo(-w,10,0,y);g.fill()};
    f(28,-74,'#ff4a1a00','#ff5a1ad0');f(21,-48,'#ff9a3a00','#ffb04a');f(16,-20,'#fff2c400','#fff2c4');const r='M-15 32L-8 21L6 20L15 29L14 42L4 49L-9 47Z';pa(g,r,rg(g,-5,42,26,'#ffb070','#8a4a3a','#3a2028'));el(g,4,37,4,3,'#2a141c');el(g,-6,31,3,2.4,'#4a2a2c')});
  mk('comet',80,190,g=>{const f=(w,y,a,b)=>{g.fillStyle=lg(g,0,y,0,54,a,b);g.beginPath();g.moveTo(0,y);g.quadraticCurveTo(w,20,w*.9,54);g.arc(0,54,w*.9,0,Math.PI);g.quadraticCurveTo(-w,20,0,y);g.fill()};
    f(30,-94,'#3a8cff00','#5ab4ffa0');f(20,-60,'#9adcff00','#c8f0ff');pa(g,'M-14 52L-7 41L7 40L15 50L12 62L1 68L-11 64Z',rg(g,-4,48,24,'#fff','#a8dcf4','#3a6a9a'));el(g,5,56,3.4,2.6,'#5a8ab4')});
  mk('ice',40,40,g=>{pa(g,'M-15 -5L-5 -16L9 -13L16 1L8 15L-9 14Z',lg(g,-14,-14,14,14,'#f4fdff','#8fd4f0','#2f7fb8'));pa(g,'M-15 -5L-5 -16L0 -3L-9 14Z','#ffffff80');pa(g,'M0 -3L16 1L8 15L-9 14Z','#2f6fb040');ln(g,'M-5 -16L0 -3L16 1M0 -3L-9 14','#ffffffb0',1)});
  mk('ufo',84,60,g=>{el(g,0,-4,18,18,rg(g,-6,-12,26,'#eafff8','#7fe0cc','#1a6a72'));el(g,0,-6,6,7,'#2f8f5a');el(g,-2.4,-7,1.5,2.2,'#0a1a14');el(g,2.4,-7,1.5,2.2,'#0a1a14');el(g,-7,-13,4,6,'#ffffff90',.6);
    el(g,0,5,34,11,lg(g,0,-6,0,16,'#e8eefb','#7d8cb4','#2b3454'));el(g,0,2,24,5,'#b9c4da');for(let i=-2;i<=2;i++)el(g,i*12.5,8-Math.abs(i)*1.3,2.6,2.2,i%2?'#ffc93c':'#ff5b4a')});
  mk('sat',108,60,g=>{for(const s of[-1,1]){g.save();g.scale(s,1);rr(g,12,-2,10,4,1,'#aab4cc');rr(g,20,-14,31,28,2,lg(g,20,-14,51,14,'#5a94f0','#234c9f','#12265c'));g.strokeStyle='#9cc4ff90';g.lineWidth=1;g.stroke(new Path2D('M30 -14V14M41 -14V14M20 -5H51M20 5H51'));g.strokeStyle='#dce8fb';g.strokeRect(20,-14,31,28);g.restore()}
    rr(g,-12,-15,24,30,4,lg(g,-12,-8,12,8,'#fff0b8','#ffc02c','#9a5f08'));ln(g,'M-12 -4H12M-3 -15V15','#9a5f0880',1);rr(g,-9,2,10,8,2,'#17306b');pa(g,'M-10 -16A10 9 0 0 1 10 -16Z',lg(g,-10,0,10,0,'#fff','#8fa0c4'));rr(g,-1,-29,2,8,1,'#eef2fa')});
  mk('junk',44,44,g=>{pa(g,'M-16 -9L-2 -16L4 -8L16 -6L11 6L14 14L0 12L-9 16L-11 4Z',lg(g,-14,-14,14,14,'#eef3fb','#8791ad','#2b3454'));el(g,2,2,5.5,5.5,'#1d2544');el(g,1,1,3.4,3.4,'#48527a');pa(g,'M11 6L14 14L0 12L4 7Z','#ff8a3d');ln(g,'M-14 -8L-3 -14','#fff',1.2)});
  mk('station',196,100,g=>{rr(g,-90,-3,180,6,2,lg(g,0,-3,0,3,'#eef2fa','#7d8cb4'));for(const x of[-86,-64,44,66])for(const s of[-1,1]){const y=s<0?-44:6;rr(g,x,y,19,38,2,lg(g,x,y,x+19,y+38,'#ffd98a','#c97f12','#7a4606'));g.strokeStyle='#ffe9b8a0';g.lineWidth=.9;for(let i=1;i<5;i++){g.beginPath();g.moveTo(x,y+i*7.6);g.lineTo(x+19,y+i*7.6);g.stroke()}ln(g,`M${x+9.5} ${y}v38`,'#7a4606',1.2)}
    rr(g,-36,-12,72,24,11,lg(g,0,-12,0,12,'#fff','#d5deee','#7d8cb4'));rr(g,-11,-32,22,64,10,lg(g,-11,0,11,0,'#fff','#dfe7f3','#7d8cb4'));for(const x of[-26,-18,18,26])el(g,x,-3,2.8,2.8,'#ffe9a0');el(g,-1,-17,4.6,4.6,rg(g,-2,-19,7,'#bfe8ff','#1d4f8f'));ln(g,'M-34 6H-13M13 6H34','#7d8cb480',1)});
  for(const[i,r,p]of[[0,17,'M-16 -4L-7 -16L9 -14L17 -1L11 13L-4 17L-15 9Z'],[1,30,'M-28 -8L-20 -22L-6 -29L10 -28L25 -15L30 2L24 18L10 28L-10 28L-25 16Z'],[2,45,'M-43 -10L-34 -29L-14 -43L8 -44L30 -34L42 -14L43 10L32 31L12 43L-14 43L-34 29L-43 10Z']])
    mk('ast'+i,r*2+8,r*2+8,g=>{pa(g,p,rg(g,-r*.4,-r*.45,r*1.7,'#d8c8c4','#9a8890','#4a3f58','#241d38'));clip(g,p,()=>{for(let j=0;j<9+i*4;j++){const x=(seed(i*40+j)-.5)*r*1.7,y=(seed(i*40+j+20)-.5)*r*1.7,q=r*(.06+.16*seed(i*40+j+30));el(g,x+q*.16,y+q*.2,q,q,'#ffffff24');el(g,x,y,q,q,lg(g,x-q,y-q,x+q,y+q,'#2a2238c0','#8a7a8480'))}ln(g,p,'#ffffff30',2.4)})});
  coinArt();mk('coin',32,32,g=>{el(g,0,0,14,14,lg(g,-10,-10,10,10,'#ffe9a0','#b0720a'));el(g,0,0,11.6,11.6,lg(g,-9,-9,9,9,'#fff0b0','#ffc02c','#e09410'));let s='';for(let i=0;i<10;i++){const a=i*TAU/10-Math.PI/2,q=i%2?3.2:7;s+=(i?'L':'M')+Math.cos(a)*q+' '+Math.sin(a)*q}g.save();g.translate(.7,.9);pa(g,s+'Z','#a8680a90');g.restore();pa(g,s+'Z','#fff8dc')});
  mk('can',72,72,g=>{g.fillStyle=rg(g,0,0,36,[0,'#35d0bd90'],[.6,'#35d0bd40'],[1,'#35d0bd00']);g.fillRect(-36,-36,72,72);rr(g,-14,-13,28,33,6,lg(g,-14,0,14,0,'#7ff0e0','#22bba8','#0c6a60'));rr(g,-7,-21,12,10,3,'#0c5a52');rr(g,6,-19,7,8,2,lg(g,6,0,13,0,'#fff','#8fa0c4'));ln(g,'M-10 -8V15','#ffffff90',2);pa(g,'M1 -7C7 1 8 4 8 8A7 7 0 0 1 -6 8C-6 4 -5 1 1 -7Z','#fff')});
  mk('tb',80,80,g=>{g.fillStyle=rg(g,0,0,40,[0,'#ffb04ab0'],[.6,'#ff6a2a50'],[1,'#ff6a2a00']);g.fillRect(-40,-40,80,80);el(g,0,0,20,20,lg(g,-14,-14,14,14,'#ff9a6a','#e0382c','#8e1a14'));g.strokeStyle='#fff';g.lineWidth=2.4;g.stroke(disc(0,0,19));pa(g,'M4 -14L-9 3L-1 3L-4 14L9 -3L1 -3Z','#fff6d0')});
  /* planetas */
  const ball=(k,R,f)=>mk(k,R*2.4,R*2.4,g=>f(g,R),Math.min(2,Math.max(1.3,K*D*.8)));
  const night=(g,R,col)=>{g.fillStyle=lg(g,-R*.75,-R*.45,R*.85,R*.6,[0,col+'00'],[.48,col+'00'],[.78,col+'b8'],[1,col+'f0']);g.fillRect(-R,-R,R*2,R*2)};
  ball('earth',300,(g,R)=>{g.fillStyle=rg(g,0,0,R*1.18,[0,'#6cc4ff'],[.84,'#6cc4ff'],[.86,'#8fd4ffb0'],[.92,'#5aa8ff40'],[1,'#5aa8ff00']);g.fillRect(-R*1.2,-R*1.2,R*2.4,R*2.4);
    clip(g,disc(0,0,R),()=>{g.fillStyle=rg(g,-R*.3,-R*.3,R*1.4,'#4aa8e8','#1f6fc0','#0d3f86');g.fillRect(-R,-R,R*2,R*2);const L=new Path2D(LAND);pa(g,L,'#6aa860');
      g.save();g.clip(L);const hz=(y,h,col)=>{g.fillStyle=lg(g,0,y-h,0,y+h,col+'00',col,col+'00');g.fillRect(-R,y-h,R*2,h*2)};hz(-90,95,'#d8b878');hz(-92,60,'#e6c88c');hz(38,90,'#3f8f52');hz(150,70,'#c8b070');hz(-262,60,'#ffffff');for(let i=0;i<60;i++)el(g,(seed(i+900)-.5)*R*2,(seed(i+960)-.5)*R*2,10+seed(i)*26,5+seed(i+9)*12,i%2?'#ffffff14':'#1c4a2a1c');g.restore();
      for(let i=0;i<70;i++){const a=(seed(i+500)-.5)*2,x=a*R*.95,y=(seed(i+560)-.5)*R*1.9;g.save();g.translate(x,y);g.rotate(y/R*.5+(seed(i+600)-.5)*.5);g.scale(1,.24);const w=20+seed(i+640)*64;g.fillStyle=rg(g,0,0,w,'#ffffffb0','#ffffff50','#ffffff00');g.fillRect(-w,-w,w*2,w*2);g.restore()}
      g.fillStyle=rg(g,0,0,R,[0,'#8fd4ff00'],[.8,'#8fd4ff00'],[1,'#bfe8ffb0']);g.fillRect(-R,-R,R*2,R*2);night(g,R,'#030a28');
      const tc=document.createElement('canvas').getContext('2d');for(let i=0;i<900;i++){const x=(seed(i+7000)-.5)*2*R,y=(seed(i+8000)-.5)*2*R;if(x*.75+y*.45<R*.34||!tc.isPointInPath(L,x,y)||y>-40&&seed(i+50)>.4)continue;const z=.8+seed(i+9000)*1.5;g.fillStyle='#ffcf7a40';g.fillRect(x-z*1.6,y-z*1.6,z*3.2,z*3.2);g.fillStyle='#ffe6b0';g.fillRect(x-z*.5,y-z*.5,z,z)}})});
  ball('moon',170,(g,R)=>{g.fillStyle=rg(g,0,0,R*1.15,[0,'#fff3'],[.87,'#ffffff40'],[1,'#ffffff00']);g.fillRect(-R*1.2,-R*1.2,R*2.4,R*2.4);
    clip(g,disc(0,0,R),()=>{g.fillStyle=rg(g,-R*.35,-R*.35,R*1.6,'#fbfbf8','#d8dae2','#9aa0b4');g.fillRect(-R,-R,R*2,R*2);
      for(const[x,y,a,b]of[[-.34,-.46,.27,.23],[.16,-.42,.17,.15],[.3,-.12,.21,.17],[-.62,-.05,.24,.42],[-.2,.02,.2,.13],[.72,-.3,.1,.12],[.55,.1,.13,.16],[-.25,.4,.15,.11],[.42,.02,.12,.12]])el(g,x*R,y*R,a*R,b*R,rg(g,x*R,y*R,Math.max(a,b)*R,[0,'#767e98b0'],[.7,'#7f87a0a0'],[1,'#8b93ab00']));
      for(let i=0;i<150;i++){const a=seed(i+20)*TAU,q=Math.sqrt(seed(i+90))*.97,x=Math.cos(a)*q*R,y=Math.sin(a)*q*R,r=R*(.008+.045*seed(i+160)**3),f=Math.sqrt(1-q*q*.9);g.save();g.translate(x,y);g.rotate(a);g.scale(f,1);el(g,-r*.2,-r*.2,r*1.18,r*1.18,'#ffffff80');el(g,0,0,r,r,lg(g,-r,-r,r,r,'#6d7590','#d5d8e2'));g.restore()}
      const ty=[-.08*R,.68*R];for(let i=0;i<14;i++){const a=i/14*TAU+seed(i)*.3,l=R*(.3+.5*seed(i+7));g.save();g.translate(...ty);g.rotate(a);g.fillStyle=lg(g,0,0,l,0,'#ffffff60','#ffffff00');g.fillRect(0,-1.6,l,3.2);g.restore()}el(g,...ty,R*.05,R*.045,'#f8f8f4');el(g,...ty,R*.03,R*.026,'#8b93ab');night(g,R,'#050820')})});
  ball('mars',170,(g,R)=>{g.fillStyle=rg(g,0,0,R*1.17,[0,'#ffb080'],[.855,'#ffb080'],[.87,'#ff9a6a70'],[1,'#ff8a5a00']);g.fillRect(-R*1.2,-R*1.2,R*2.4,R*2.4);
    clip(g,disc(0,0,R),()=>{g.fillStyle=rg(g,-R*.35,-R*.35,R*1.6,'#f0a070','#cc6238','#7a2c1c');g.fillRect(-R,-R,R*2,R*2);
      for(let i=0;i<70;i++){const x=(seed(i+30)-.5)*2*R,y=(seed(i+70)-.5)*1.5*R;g.save();g.translate(x,y);g.scale(1,.4);const w=R*(.08+.26*seed(i+110));g.fillStyle=rg(g,0,0,w,i%3?'#7a301c50':'#ffc89040','#7a301c00');g.fillRect(-w,-w,w*2,w*2);g.restore()}
      pa(g,'M-.45 .05C-.2 -.03 .1 .02 .5 .1C.2 .12 -.1 .1 -.45 .05Z'.replace(/-?\.?\d+/g,n=>(+n*R).toFixed(1)),'#5a1d14a0');for(const[x,y,r]of[[-.62,-.3,.1],[-.42,-.1,.05],[-.38,-.22,.05],[-.34,-.34,.05]]){el(g,x*R,y*R,r*R,r*R,rg(g,x*R,y*R,r*R,'#8a3a22','#e89868a0','#e8986800'))}
      el(g,0,-R*.97,R*.36,R*.13,'#ffffffe8');el(g,R*.06,R*.98,R*.24,R*.08,'#ffffffd0');night(g,R,'#14060c')})});
  /* vía láctea y aurora */
  mk('neb',430,900,g=>{for(let i=0;i<90;i++){const t=seed(i+3)*1,x=(t-.5)*560+(seed(i+300)-.5)*170,y=(t-.5)*-820+(seed(i+333)-.5)*200,r=40+seed(i+31)*120;g.fillStyle=rg(g,x,y,r,['#5a86d828','#3aa0b424','#a86a9a20','#d8b08a1c'][i%4],'#0000');g.fillRect(x-r,y-r,r*2,r*2)}
    for(let i=0;i<620;i++){const t=seed(i+1000),x=(t-.5)*560+(seed(i+2000)-.5)*220,y=(t-.5)*-820+(seed(i+3000)-.5)*240;g.fillStyle='#ffffff';g.globalAlpha=.12+.5*seed(i+4000)**3;const s=.6+seed(i+5000);g.fillRect(x,y,s,s)}},1.2);
  mk('aur',460,150,g=>{for(let i=0;i<230;i++){const x=-230+i*2,y=Math.sin(i*.058)*16+Math.sin(i*.15)*7,h=66+26*Math.sin(i*.11)+16*Math.sin(i*.37)+12*Math.sin(i*.83);g.globalAlpha=.42+.2*Math.sin(i*.29);g.fillStyle=lg(g,0,y+42-h,0,y+46,'#8a6aff00','#4a9aff50','#5affb8b0','#3affb000');g.fillRect(x,y+42-h,5,h+4)}},.4);
  fxSprites();cosasSprites();for(const k in shipKeys)delete shipKeys[k];
}
const put=(k,x,y,a=0,sx=1,sy2=sx)=>{const s=SP[k];c.save();c.translate(x,y);if(a)c.rotate(a);if(sx!==1||sy2!==1)c.scale(sx,sy2);c.drawImage(s.o,-s.w/2,-s.h/2,s.w,s.h);c.restore()};
const blob=(k,x,y,r)=>c.drawImage(SP[k].o,x-r,y-r,r*2,r*2);
const add_=on=>c.globalCompositeOperation=on?'lighter':'source-over';

