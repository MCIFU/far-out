/* ==================== turbo: que se note la velocidad ==================== */
/* G.bz sube de golpe y baja despacio (0…1) · G.kick: el tirón de la salida (1→0) y el frenazo (-1→0) */
function boostStep(dt){const on=G.tb>0,e=G.ev&&G.ev.k==='chorro'&&G.ev.t<6.2,t=on?clamp(G.tb/.45,.3,1):e?.7:0,b=G.bz||0;
  if(on&&G.tb>(G.tb0||0))G.tb0=G.tb;
  if(on&&!G.bon){G.bon=1;G.kick=1;rings.push({x:G.x,y:G.ry,l:.03});if(!calm){G.shake=Math.max(G.shake,9);for(let i=0;i<22;i++){const q=i%2?1:-1;P(S.world?'glowB':'puff',G.x+q*rnd(4,16),G.ry+foot()*.8,{vx:q*rnd(80,360),vy:rnd(-30,60),r0:rnd(8,16),r1:rnd(26,48),m:rnd(.45,.9),a:S.world?.35:.7,w:.5,add:S.world?1:0})}}$('hud').classList.add('tb')}
  else if(!on&&G.bon){G.bon=0;G.tb0=0;G.kick=-1;Snd.brake();rings.push({x:G.x,y:G.ry,l:.12});$('hud').classList.remove('tb')}
  G.bz=b+(t-b)*(1-Math.exp(-dt*(t>b?9:2.800)));if(G.bz<.004)G.bz=0;G.kick=(G.kick||0)*Math.exp(-dt*5);G.bp=(G.bp||0)+dt*(.35+G.bz)}
const boostCam=()=>{const b=G.bz||0;if(b<.01&&Math.abs(G.kick||0)<.01||calm)return;const z=1+b*.045+Math.max(0,G.kick)*.085;c.translate(PW/2+Math.sin(clock*97)*1.300*b,G.ry+Math.cos(clock*83)*1.100*b);c.scale(z,z);c.translate(-PW/2,-G.ry)};
/* líneas de velocidad en fuga: nacen arriba y se abren hacia los lados */
function streaks(n,sd,sp,len,w,a,col,edge){const b=G.bz||0;if(b<.02)return;c.globalAlpha=a*b;c.fillStyle=col;c.beginPath();const cx=PW/2,hw=PW/2+W2+20,T=H+len*2;for(let i=0;i<n;i++){const s=seed(sd+i)<.5?-1:1,u=edge+(1.080-edge)*seed(sd+i+40)**.8,L=len*(.45+.8*seed(sd+i+80))*(.25+.75*b),y=((seed(sd+i+120)*T+G.bp*sp*(.75+.5*seed(sd+i+160)))%T)-len,f=q=>cx+s*u*hw*(.62+.5*q/H),x0=f(y-L),x1=f(y),q=w*(.5+.7*seed(sd+i+200));c.moveTo(x0,y-L);c.lineTo(x1-q,y-q);c.quadraticCurveTo(x1,y+q,x1+q,y-q);c.closePath()}c.fill();c.globalAlpha=1}
function boostBack(){if((G.bz||0)<.02)return;add_(1);streaks(30,900,1500,190,1.100,S.world?.42:.3,S.world?'#9fd0ff':'#ffffff',.1);streaks(20,1300,2500,300,1.700,S.world?.4:.28,S.world?'#ffffff':'#fff6dc',.26);add_(0)}
/* desenfoque de velocidad: solo el fondo, para que monedas y peligros sigan nítidos. Cada pasada dobla el estirón de la anterior */
let blurC=null,blurD=null;const blurK=()=>Math.min(1.300,(G.bz||0)+Math.max(0,G.kick||0)*.6);
/* cuando el desenfoque lo tapa todo, el fondo se dibuja ya en pequeño: un turbo cuesta menos que volar normal */
const blurOn=()=>G.mode==='fly'&&!calm&&Q>1&&blurK()>=.834;
function blurSz(){const w=Math.ceil(cv.width/4),h=Math.ceil(cv.height/4),nw=()=>{const o=document.createElement('canvas');o.width=w;o.height=h;return o};if(!blurC||blurC.width!==w||blurC.height!==h){blurC=nw();blurD=nw()}return[w,h]}
function blurIn(){blurSz();c=blurC.getContext('2d');const z=scl()/4;c.globalCompositeOperation='source-over';c.globalAlpha=1;c.setTransform(z,0,0,z,W2*z,0)}
function boostBlur(low){const b=blurK();if(low){c=cv.getContext('2d');if(G.shake>.3)c.translate(Math.sin(clock*71)*G.shake*.9,Math.cos(clock*59)*G.shake*.9);boostCam()}if(b<.05||calm||Q<2)return;const[w,h]=blurSz();
  let A=blurC,B=blurD;{const g=A.getContext('2d');g.setTransform(1,0,0,1,0,0);if(!low){g.globalCompositeOperation='copy';g.globalAlpha=1;g.drawImage(cv,0,0,w,h)}}const X=w/2,Y=(G.ry-H*.18)/H*h;
  for(let i=0;i<3;i++){const e=[.022,.05,.112][i]*b,g=B.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='copy';g.globalAlpha=1;g.drawImage(A,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=.5;const sx=1+e*.34,sy2=1+e;g.drawImage(A,X-X*sx,Y-Y*sy2,w*sx,h*sy2);[A,B]=[B,A]}
  c.save();c.setTransform(1,0,0,1,0,0);if(low)c.globalCompositeOperation='copy';else c.globalAlpha=Math.min(1,b*1.200);c.drawImage(A,0,0,cv.width,cv.height);c.restore()}
/* estela de copias, chorro largo y onda de choque en el morro */
function boostShip(){const b=G.bz||0;if(b<.03||G.mode!=='fly')return;if(!SP.shipW)shipSprite(curShip());const f=foot(),cold=LIGHT[S.ship]||(nozzles(curShip())[0]||[])[4]!=='or';c.save();c.translate(G.x,G.ry);c.rotate(G.tilt);add_(1);
  for(let i=4;i>0;i--){c.globalAlpha=.13*b*(1-i/5);c.drawImage(SP.shipW.o,-75,-95+i*15*b,150,190)}
  c.globalAlpha=b;const k=.9+.1*Math.sin(clock*61)+rnd(-.05,.05);if(!LIGHT[S.ship])c.drawImage(SP[cold?'plumeB':'plume'].o,-35*(1.050-k*.1),f-14,70,230*b*k);else c.globalAlpha=b*.7;
  c.globalAlpha=b*.85;const z=1+.03*Math.sin(clock*47),u=f>54?1.120:1;c.drawImage(SP.bow.o,-85*z*u,(-88-6*Math.sin(clock*39))*u,170*z*u,190*u);c.restore();add_(0);c.globalAlpha=1}
function boostFront(){const b=G.bz||0;if(b<.02)return;add_(1);streaks(13,1700,3600,430,3.400,.34,S.world?'#bfe4ff':'#ffffff',.72);const q=S.world?'#3a8cff':'#8ac8ff';for(const s of[-1,1]){const x=s<0?-W2:PW+W2;c.globalAlpha=b*((S.world?.34:.15)+.05*Math.sin(clock*31));c.fillStyle=lg(c,x,0,x-s*96,0,q,q+'00');c.fillRect(s<0?x:x-96,-20,96,H+40)}c.globalAlpha=1;add_(0)}
function boostSprites(){
  mk('shk',260,260,g=>{g.fillStyle=rg(g,0,0,130,[0,'#ffffff00'],[.7,'#ffd9a000'],[.9,'#ffd09a48'],[.955,'#fff4dcd0'],[.968,'#ffffff'],[1,'#ffffff00']);g.fillRect(-130,-130,260,260)},1.200);
  mk('bow',170,190,g=>{for(let i=0;i<4;i++){const w=44+i*11,t=-78-i*4;g.strokeStyle=lg(g,0,t,0,84,[0,['#ffffff','#e8f8ff','#bfe8ff','#8accff'][i]+['f0','90','60','38'][i]],[.45,'#9fdcff40'],[1,'#6ac0ff00']);g.lineWidth=[2.600,5,8,12][i];g.beginPath();g.moveTo(-w,84);g.bezierCurveTo(-w*.98,0,-w*.52,t,0,t);g.bezierCurveTo(w*.52,t,w*.98,0,w,84);g.stroke()}},1.500);
  const pl_=(k,A)=>mk(k,70,230,g=>{const L=(w,a)=>{g.fillStyle=lg(g,0,-115,0,115,[0,a+'f0'],[.35,a+'90'],[1,a+'00']);g.beginPath();g.moveTo(-w*.55,-115);g.bezierCurveTo(-w*1.300,-70,-w*.8,20,0,115);g.bezierCurveTo(w*.8,20,w*1.300,-70,w*.55,-115);g.fill()};g.filter='blur(5px)';L(25,A[0]);g.filter='blur(2px)';L(15,A[1]);g.filter='none';L(6.500,'#ffffff');for(let i=0;i<5;i++){const y=-88+i*30,s=1-i*.16;g.fillStyle=rg(g,0,y,15*s,'#ffffff',A[1]+'90',A[1]+'00');g.save();g.translate(0,y);g.scale(.75,1);g.translate(0,-y);g.fillRect(-20,y-20,40,40);g.restore()}},1.500);
  pl_('plume',['#ff4a14','#ffb040']);pl_('plumeB',['#2a6cff','#7ad8ff'])}
