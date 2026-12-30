/* ==================== agujeros negros: la luz se calcula rayo a rayo (Schwarzschild) y el fondo se curva alrededor ==================== */
const BHM=11.500,BHW=32,BHU=10.500,BHL=8.500,BHF=14;  // px por radio M, ancho, y cuánto se ve por arriba y por abajo; fotogramas del giro
function* bakeHole(){if(SP.bh)return;
  const w=Math.round(BHW*BHM),h=Math.round((BHU+BHL)*BHM),n=w*h,inc=81*Math.PI/180,ci=Math.cos(inc),si=Math.sin(inc),R=[new Float32Array(n),new Float32Array(n)],A=[new Float32Array(n),new Float32Array(n)],r0=5.400,r1=15.200,dp=.045;
  for(let y=0;y<h;y++){const be=BHU-(y+.5)/BHM;for(let x=0;x<w/2;x++){const al=(x+.5)/BHM-BHW/2,b=Math.hypot(al,be),sn=be/b;let p1=Math.atan2(-ci,sn*si);while(p1<=0)p1+=Math.PI;let u=1e-4,v=1/b,p=0,k=0,next=p1;
      while(k<2&&p<9){const u0=u;v+=dp*.5*(3*u*u-u);u+=dp*v;v+=dp*.5*(3*u*u-u);p+=dp;if(u>.5||u<0)break;if(p>=next){const q=lerp(u,u0,(p-next)/dp),r=1/q;if(r>r0&&r<r1){const X=r*Math.sin(next)*al/b,Y=r*(-si*Math.cos(next)+ci*Math.sin(next)*sn),i=y*w+x,j=y*w+w-1-x,a=Math.atan2(Y,X);R[k][i]=R[k][j]=r;A[k][i]=a;A[k][j]=Math.PI-a}k++;next+=Math.PI}}}
    if(y%6===5)yield}
  const P=9,N=(a,b)=>{const j=Math.floor(b),f=b-j,i=Math.floor(a),e=a-i,u=e*e*(3-2*e),v=f*f*(3-2*f),q=(m,o)=>hs2(m,(o%P+P)%P);return lerp(lerp(q(i,j),q(i+1,j),u),lerp(q(i,j+1),q(i+1,j+1),u),v)},fr=[];
  const RAMP=[[0,0,0],[90,14,6],[214,58,12],[255,138,38],[255,208,118],[255,248,224],[255,255,255]];
  for(let f=0;f<BHF;f++){const o=document.createElement('canvas');o.width=w;o.height=h;const g=o.getContext('2d'),im=g.createImageData(w,h),D8=im.data;
    for(let i=0;i<n;i++){let I=0,al=0,T=0;for(let k=1;k>=0;k--){const r=R[k][i];if(!r)continue;const x=(i%w+.5)/BHM-BHW/2,gd=Math.sqrt(1-3/r)/(1+x*si/r**1.5),a=((A[k][i]/TAU*3+r*.13-f/BHF)%1+1)%1*P,t=.42+.95*N(r*1.700,a)*N(r*4.200+7,a*2),q=clamp((r-r0)*2.200,0,1)*clamp((r1-r)/7,0,1)**.8*(6/r)**.9*t*(.35+gd)**1.900*1.950,e=clamp(q*(k?.9:1.450),0,1);I=I*(1-e)+q*e;T=T*(1-e)+gd*e;al=1-(1-al)*(1-e)}
      if(al<=.004)continue;const m=clamp(Math.pow(I/al,.62)*3.700+(T/al-1)*1.300,.35,5.990),j=Math.floor(m),z=m-j,s=i*4;for(let e=0;e<3;e++)D8[s+e]=lerp(RAMP[j][e],RAMP[j+1][e],z);D8[s+3]=255*Math.min(1,al*1.100)}
    g.putImageData(im,0,0);fr.push(o);if(!f)SP.bh={fr,w:BHW,h:BHU+BHL,o};yield}}
/* si hace falta ya, se calcula un fotograma y el resto se deja para luego */
const holeNow=()=>{const j=bakeHole();while(!SP.bh)j.next();bakeQ.push(j)};
/* R: radio de la sombra en pantalla */
function holeDisc(g,x,y,R,t,rot=-.16){if(!SP.bh)holeNow();const s=R/5.200,b=SP.bh,n=b.fr.length,f=b.fr[(Math.floor(t*14)%n+n)%n];g.save();g.translate(x,y);g.fillStyle=rg(g,0,0,R*3.600,[0,'#ff9a3a70'],[.3,'#ff7a2a48'],[.6,'#ff4a1a18'],[1,'#ff3a0a00']);g.globalCompositeOperation='lighter';g.fillRect(-R*3.6,-R*3.6,R*7.2,R*7.2);g.globalCompositeOperation='source-over';el(g,0,0,R*.99,R*.99,'#000');g.rotate(rot);g.drawImage(f,-BHW/2*s,-BHU*s,BHW*s,b.h*s);g.restore();
  g.save();g.globalCompositeOperation='lighter';g.strokeStyle='#ffe6b8';g.globalAlpha=.55;g.lineWidth=Math.max(.7,R*.022);g.stroke(disc(x,y,R*1.015));g.restore()}
/* lente: lo que ya está pintado detrás se copia y se vuelve a pintar doblado, en anillos. β = θ − θE²/θ */
let lensC=null;
function lens(x,y,R,k=1){if(c.canvas!==cv||Q<2&&R<30)return;const m=c.getTransform(),s=m.a,X=m.a*x+m.e,Y=m.d*y+m.f,Rm=R*4.600,W=Rm*s,z=Math.min(1,460/(W*2)),n=Math.ceil(W*2*z);if(X+W<0||Y+W<0||X-W>cv.width||Y-W>cv.height)return;
  if(!lensC)lensC=document.createElement('canvas');if(lensC.width<n||lensC.height<n)lensC.width=lensC.height=n;const g=lensC.getContext('2d');g.globalCompositeOperation='copy';g.drawImage(cv,X-W,Y-W,W*2,W*2,0,0,n,n);
  const E=R*1.950*k,N=Math.round(clamp(R*.8,13,46)),pt=c.createPattern(lensC,'no-repeat'),u=W*2/n;c.save();c.setTransform(1,0,0,1,X,Y);c.fillStyle=pt;const rad=i=>Rm*(R*.9/Rm)**(i/N);
  for(let i=0;i<N;i++){const o=rad(i),a=(o+rad(i+1))/2,b=a-E*E*(1/a-a/Rm/Rm),q=clamp(a/(Math.abs(b)<.02?.02:b),-9,9)*u;pt.setTransform(new DOMMatrix([q,0,0,q,-n/2*q,-n/2*q]));c.beginPath();c.arc(0,0,o*s,0,TAU);c.arc(0,0,Math.max(1,rad(i+1)*s-.8),0,TAU,true);c.fill()}c.restore()}
function hole(x,y,R,t,rot){lens(x,y,R);holeDisc(c,x,y,R,t,rot)}
