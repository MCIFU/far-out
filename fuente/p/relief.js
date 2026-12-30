/* ==================== montañas de verdad: un relieve calculado, con su sol, su sombra y su nieve ==================== */
const hs2=(i,j)=>{let n=Math.imul(i,374761393)+Math.imul(j,668265263);n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v),p=hs2(i,j),q=hs2(i+1,j),r=hs2(i,j+1),s=hs2(i+1,j+1);return p+(q-p)*a+(r-p)*b+(p-q-r+s)*a*b};
const crest=(x,y,o=5)=>{let s=0,a=.55,w=1;for(let i=0;i<o;i++){let n=1-Math.abs(2*vn(x,y)-1);n*=n*w;s+=n*a;w=Math.min(1,n*2.200);const t=x*2.070+y*.31+17.3;y=y*2.070-x*.31+9.1;x=t;a*=.5}return s};
/* h(x,z): altura en px, z crece hacia quien mira · tx,ty: dónde cae la cumbre · luz desde la derecha, como el sol del juego */
function* relief(g,W,HH,q,o){
  const S=o.s||3,z0=o.z0,z1=o.z1,nx=Math.ceil(W/S)+2,nz=Math.ceil((z1-z0)/S)+2,h=new Float32Array(nx*nz),C=new Float32Array(nx*nz*3),tilt=o.tilt||.34,X=i=>i*S-o.tx,Z=j=>z0+j*S;
  for(let j=0;j<nz;j++){for(let i=0;i<nx;i++)h[j*nx+i]=o.h(X(i),Z(j));if(j%4===3)yield}
  const L=o.L||[.66,.52,.54],P=o.c,R=[0,0,0],CA=new Float32Array(nx);
  for(let j=0;j<nz;j++){let sh=-1e9;for(let i=nx-1;i>=0;i--){const k=j*nx+i,H0=h[k],dx=(h[j*nx+Math.min(nx-1,i+1)]-h[j*nx+Math.max(0,i-1)])/(2*S),dz=(h[Math.min(nz-1,j+1)*nx+i]-h[Math.max(0,j-1)*nx+i])/(2*S),m=1/Math.hypot(dx,1,dz),ny=m;
    sh=Math.max(sh-S*.62,H0);const cast=o.sm?(CA[i]=lerp(clamp((sh-H0)/18,0,1),CA[i],.62)):clamp((sh-H0)/14,0,1),li=clamp((-dx*L[0]+L[1]-dz*L[2])*m,0,1)*(1-cast*.8),x=X(i),z=Z(j),n=vn(x*.05+3,z*.05+H0*.02),f=vn(x*.09,H0*.05+z*.07);
    /* roca por capas, prado abajo y nieve donde se sujeta */
    const t=clamp(li*1.250+.02,0,1),m2=.9+.2*f;R[0]=lerp(P.d[0],P.l[0],t)*m2;R[1]=lerp(P.d[1],P.l[1],t)*m2;R[2]=lerp(P.d[2],P.l[2],t)*m2;
    if(P.g){const v=clamp((-H0-P.gy+(n-.5)*150)/90,0,1)*clamp((ny-.42)*5,0,1);for(let e=0;e<3;e++)R[e]=lerp(R[e],lerp(P.gd[e],P.g[e],t)*(.8+.4*f),v)}
    if(o.tint)o.tint(x,z,H0,R,t,ny,f);const sn=clamp((P.sy+H0+(n-.5)*P.sr)/40,0,1)*clamp((ny-P.ss+f*.16)*6,0,1);for(let e=0;e<3;e++)C[k*3+e]=lerp(R[e],lerp(P.sd[e],P.sl[e],clamp(li*1.500,0,1)),sn)}if(j%4===3)yield}
  const w=Math.ceil(W*q),hh=Math.ceil(HH*q),im=g.createImageData(w,hh),D8=im.data,dz=S*.8/Math.max(1,q);
  for(let px=0;px<w;px++){const u=px/q/S,i=Math.floor(u),fu=u-i;let top=hh;
    for(let z=z1;z>=z0&&top>0;z-=dz){const v=(z-z0)/S,j=Math.floor(v),fv=v-j,k=j*nx+i,a=(1-fu)*(1-fv),b=fu*(1-fv),d=(1-fu)*fv,e=fu*fv,y=(o.ty-(h[k]*a+h[k+1]*b+h[k+nx]*d+h[k+nx+1]*e)+z*tilt)*q;
      if(y>=top)continue;const y0=Math.max(0,Math.ceil(y)),K3=k*3,N3=K3+nx*3,r0=C[K3]*a+C[K3+3]*b+C[N3]*d+C[N3+3]*e,r1=C[K3+1]*a+C[K3+4]*b+C[N3+1]*d+C[N3+4]*e,r2=C[K3+2]*a+C[K3+5]*b+C[N3+2]*d+C[N3+5]*e;
      for(let Y=y0;Y<Math.min(hh,Math.ceil(top));Y++){const s=(Y*w+px)*4;D8[s]=r0;D8[s+1]=r1;D8[s+2]=r2;D8[s+3]=255}if(y0>0&&y0<=hh){const s=((y0-1)*w+px)*4;D8[s]=r0;D8[s+1]=r1;D8[s+2]=r2;D8[s+3]=255*(y0-y)}top=y}if(px%14===13)yield}
  return im}
const ROCK={
  caliza:{l:[226,214,204],d:[74,90,138],sl:[255,253,247],sd:[150,182,230],sy:210,sr:330,ss:.36,g:[132,172,98],gd:[40,86,92],gy:330},
  volcan:{l:[206,146,112],d:[70,58,98],sl:[255,251,244],sd:[168,188,226],sy:96,sr:190,ss:.5,g:[112,148,92],gd:[42,72,86],gy:520},
  hielo:{l:[166,142,140],d:[48,60,108],sl:[255,254,250],sd:[132,170,230],sy:900,sr:300,ss:.4}};
const PEAK={
  pico:{c:ROCK.caliza,h:(x,z)=>{const r=Math.hypot(x,z*1.050),k=clamp(r/120,0,1),wx=x+(vn(x*.010,z*.010)-.5)*90*k,wz=z+(vn(x*.010+9,z*.010)-.5)*90*k;return -r*.98-Math.min(r,50)*.55+k*(crest(wx*.0056+.35,wz*.0056+1.3)-.62)*230+k*(crest(wx*.019,wz*.019,2)-.5)*22}},
  teide:{z1:980,c:ROCK.volcan,h:(x,z)=>{const r=Math.hypot(x,z*1.050),a=Math.atan2(z,x),k=clamp((r-20)/150,0,1),cone=-(250*(1-Math.exp(-r/230))+r*.42),gul=crest(Math.cos(a)*2.900+4,Math.sin(a)*2.900+r*.0016,4)-.5;return cone+(r<20?-(20-r)*.55-(20-r)*.25*Math.sign(z):0)+k*gul*(40+r*.11)+k*(vn(x*.03,z*.03)-.5)*12+70*Math.exp(-((x+190)**2+(z-10)**2)/5200)}},
  everest:{c:ROCK.hielo,h:(x,z)=>{const r=Math.hypot(x,z),k=clamp(r/130,0,1),wx=x+(vn(x*.007,z*.007)-.5)*110*k,wz=z+(vn(x*.007+5,z*.007)-.5)*110*k,p=Math.max(wx*.80+wz*.34,-wx*.92+wz*.30,wz*.9,-wz*1.300);return -p*1.040-r*.12+k*(crest(wx*.0048+2.6,wz*.0048+.2)-.60)*200+k*(crest(wx*.017+1,wz*.017,2)-.5)*20}}};
/* se calculan a ratos, sin parar el juego: unos milisegundos por fotograma mientras estás en el taller */
let bakeQ=[];
const bakeTick=ms=>{const t=performance.now();while(bakeQ.length&&performance.now()-t<ms)if(bakeQ[0].next().done)bakeQ.shift()};
const bakeNow=j=>{let r;do r=j.next();while(!r.done)};
const PKW=780,PKH=1040,PKT=30;
function* bakePeak(k){if(SP[k]&&SP[k].pc)return;const q=1.150,o=document.createElement('canvas');o.width=Math.ceil(PKW*q);o.height=Math.ceil(PKH*q);const g=o.getContext('2d'),im=yield* relief(g,PKW,PKH,q,{tx:PKW/2,ty:PKT,z0:-160,z1:760,...PEAK[k]});g.putImageData(im,0,0);g.globalCompositeOperation='destination-out';g.fillStyle=lg(g,0,o.height*.1,0,o.height*.86,'#0000','#000000d0');g.fillRect(0,0,o.width,o.height);SP[k]={o,w:PKW,h:PKH,pc:1}}
/* las montañas se levantan detrás del horizonte: nunca se les ve el pie, y se hunden tras las colinas al subir */
let mnC=null;
function peaks(D0){if(S.world||G.mode==='hangar')return;W().marks.forEach((m,mi)=>{const k=m.b;if(NUBE[k]){const y=G.ry-(m.d-D0);if(y>H+60||y<-760)return;const s=plc(k),x=PW-50+W2*.3+(G.x-PW/2)*-.03,u=s.o.width/s.w,h=620;
    /* el rascacielos asoma de un banco de nubes: nunca se le ve el pie en el aire */
    c.globalAlpha=.9;c.drawImage(s.o,0,0,s.o.width,h*u,x-s.w/2,y-20,s.w,h);tapa(s.o,x-s.w/2,y-20,s.w,h,1,h/s.h);buV={t:clock,x,y};for(let i=0;i<9;i++){const q=SP['cloud'+i%3],w=150+seed(i+840)*120,X=x+(seed(i+850)-.5)*170+Math.sin(clock*.2+i)*6,Y=y+h-84+(i%3)*24+seed(i+860)*20;c.globalAlpha=.96;c.drawImage(q.o,X-w/2,Y-w*.2,w,w*.42);tapa(q.o,X-w/2,Y-w*.2,w,w*.42)}c.globalAlpha=1;return}if(!PEAK[k])return;const y=G.ry-(m.d-D0),a=clamp((y+340)/280,0,1);if(a<=0||y>H+20)return;if(!SP[k]||!SP[k].pc){if(!bakeQ.length)bakeQ.push(bakePeak(k));return}
  const x=(S.mp&&mi===3?PW-84+W2*.5:96-W2*.5)+(G.x-PW/2)*-.035,s=SP[k];c.globalAlpha=a*.94;c.drawImage(s.o,x-s.w/2,y-PKT,s.w,s.h);tapa(s.o,x-s.w/2,y-PKT,s.w,s.h,a);tapa(s.o,x-s.w/2,y-PKT,s.w,s.h,a);
  if(HUMO[k]&&!calm)for(let i=0;i<8;i++){const t=(clock*.11+i/8)%1;c.globalAlpha=a*.62*Math.sin(t*Math.PI)**.7;blob(k==='popo'?'smoke':'puff',x+Math.sin(t*3+clock*.3)*8+t*44,y+8-t*92,8+t*30)}c.globalAlpha=a;
  if(k==='everest'&&!calm)for(let i=0;i<9;i++){const t=(clock*.22+i/9)%1;c.globalAlpha=a*.5*Math.sin(t*Math.PI);blob('puff',x+4-t*120,y+3-Math.sin(t*2.4)*13+Math.sin(clock*2+i*2)*2,5+t*20)}c.globalAlpha=1})}
/* cordillera para los paisajes lejanos: mismo relieve, a lo ancho, con bruma por encima */
let siS=3,siQ=1.500;function sierra(y,hh,sd,P,haze,f=.0068){const q=Math.min(siQ,K*D),W=Math.round(span()+100),HT=hh+70,o=document.createElement('canvas');o.width=Math.ceil(W*q);o.height=Math.ceil(HT*q);const g=o.getContext('2d'),j=relief(g,W,HT,q,{tx:0,ty:10,z0:-50,z1:170,s:siS,tilt:.3,c:{...P,sy:hh*.62,sr:hh*.5,gy:hh*.62},h:(x,z)=>{const k=clamp(1.150-Math.abs(z)/150,0,1.050),e=crest(x*f+sd,z*f+.4,5);return -hh+hh*1.160*e*k}});let r;do r=j.next();while(!r.done);g.putImageData(r.value,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=lg(g,0,0,0,o.height,haze[0],haze[1]);g.fillRect(0,0,o.width,o.height);c.drawImage(o,-W2-50,y-hh-10,W,HT);c.fillStyle=haze[2];c.fillRect(L0(),y+58,span()+28,60)}
/* la luna de noche se pinta después de oscurecer el paisaje, así que hay que recortarle todo lo que le pasa por delante: montañas, nubes, la torre y el rascacielos */
function moonN(x,y){const L=tapL.filter(t=>t[1]<x+38&&t[1]+t[3]>x-38&&t[2]<y+38&&t[2]+t[4]>y-38);if(!L.length){put('moon',x,y,-.3,.2);return}const z=K*D,n=Math.ceil(76*z);if(!mnC||mnC.width!==n){mnC=document.createElement('canvas');mnC.width=mnC.height=n}const g=mnC.getContext('2d'),m=SP.moon;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,n,n);g.setTransform(z,0,0,z,n/2,n/2);g.save();g.rotate(-.3);g.scale(.2,.2);g.drawImage(m.o,-m.w/2,-m.h/2,m.w,m.h);g.restore();g.globalCompositeOperation='destination-out';for(const[o,a,b,w,h,q,v]of L){g.globalAlpha=q;g.drawImage(o,0,0,o.width,o.height*v,a-x,b-y,w,h)}c.drawImage(mnC,x-38,y-38,76,76)}
/* luces de noche, pegadas a lo que se acaba de dibujar: la Torre Eiffel en dorado, con sus destellos, y las ventanas del Burj */
let eiV=null,buV=null;
function towerLights(){if(hour()!==3||S.world||G.mode==='hangar')return;const E=eiV&&eiV.t===clock?eiV:null,B=buV&&buV.t===clock?buV:null;if(!E&&!B)return;add_(1);
  if(E){const{x:X0,y:y0,z}=E,a=E.a,w=y=>2+90*Math.exp((y-690)/200);for(let i=0;i<54;i++){const y=30+650*seed(i+60)**.72,q=seed(i+61)*2-1,o=w(y),n=y<446?0:52*((y-446)/244)**1.250,X=X0+(q<0?-1:1)*lerp(n,o,Math.abs(q))*z,Y=y0+y*z;if(Y<-10||Y>H+10)continue;c.globalAlpha=a*.5;blob('sun',X,Y,9);const t=Math.sin(clock*(5+seed(i)*7)+i*4);if(t>.86){c.globalAlpha=a*(t-.86)*7;blob('star0',X,Y,9)}}const b=clock*.5,by=y0+100*z;for(const k of[0,Math.PI]){const e=Math.cos(b+k),L=260*Math.abs(e)+20,s=Math.sign(e);c.globalAlpha=a*.3;c.fillStyle=lg(c,X0,0,X0+s*L,0,'#ffe9b0','#ffe9b000');c.beginPath();c.moveTo(X0,by);c.lineTo(X0+s*L,by-26);c.lineTo(X0+s*L,by+14);c.fill()}}
  if(B){const hz=G.ry+foot()+G.d*.05-202;c.fillStyle='#ffe2a0';for(let i=0;i<90;i++){const y=150+seed(i+720)*390,q=(seed(i+721)*2-1)*(4+(y-130)*.046),Y=B.y+y;if(Y<-5||Y>hz)continue;c.globalAlpha=.3+.6*seed(i+722);c.fillRect(B.x+q,Y,1.800,1.600)}c.globalAlpha=.6+.4*Math.sin(clock*3);blob('glowR',B.x,B.y+2,9)}
  c.globalAlpha=1;add_(0)}
/* suelo de la Luna, de Marte y de los demás: cráteres con relieve, del horizonte a la rampa */
const RGH=640,rgHex=(h,m,t)=>{const a=hex(h),b=hex(m);return a.map((v,i)=>lerp(v,b[i],t))};
const rgM=w=>w<=2?1:w;                            // la Luna sirve para dos viajes
let rgK=-1;
function worldFloor(gy,w){const s=regolith(w);if(gy+RGH-6<H){c.fillStyle='#0a0818';c.fillRect(L0(),gy+RGH-8,span()+28,H-gy-RGH+30)}c.drawImage(s.o,-W2-50,gy-topM(w),s.w,s.h)}
