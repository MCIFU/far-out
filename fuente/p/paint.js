/* ==================== pintura: color principal, casco y dibujo, sobre cualquier nave ==================== */
/* c: sombra, medio, luz · fx: 1 = irisado, el tono cambia con la altura */
const COL=[{n:'De serie'},{n:'Rojo',c:'#e0382c'},{n:'Naranja',c:'#ff7a1c'},{n:'Amarillo',c:'#ffcb1f'},{n:'Lima',c:'#a8dc2a'},{n:'Verde',c:'#2fa84e'},{n:'Turquesa',c:'#18bfae'},{n:'Cielo',c:'#5ab8f4'},{n:'Azul',c:'#2468e0'},{n:'Violeta',c:'#8048f0'},{n:'Rosa',c:'#ff5a9e'},{n:'Crema',c:'#f4dfb4'},{n:'Blanco',c:'#e8eefa'},{n:'Grafito',c:'#525c78'},{n:'Negro',c:'#20263c'},
  {n:'Cobre',g:['#4a1c08','#c8703a','#ffd8b0']},{n:'Oro',g:['#6a3c04','#f0b42a','#fff6c0']},{n:'Aurora',g:['#0a2a4a','#2ad8b0','#e8fff4'],fx:1},{n:'Perla',g:['#7a6a9c','#f2dcea','#ffffff']},{n:'Holograma',g:['#3a2a8a','#e078e0','#c8fff4'],fx:1}];
const PAT=['Liso','Franja','Llamas','Damero','Estrellas','Avispa','Plumas','Tormenta','Abducción','Ruinas','Llamarada','Remolino','Ventosas','Oleaje','Horizonte','Farolillos','Remiendos','Telaraña','Facetas','Remaches'];
/* del sexto en adelante, uno por jefe: se ganan venciéndolo */
const PATB=['a la gaviota','al Nubarrón','al ovni nodriza','al guardián','a Helios','a la Gran Mancha','al kraken','a la ballena','al abismo','al dragón','al zepelín','a la araña','a la reina','al coloso'], patHas=i=>i<6||!!real||S.bs[i-6]>0;
const mixc=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const ramps={};function ramp(i,h=0){const k=i+'.'+h;if(ramps[k])return ramps[k];const q=COL[i],S3=q.g?q.g.map(hex):(m=>[mixc(m,[8,10,34],.72),m,mixc(m,[255,255,255],.78)])(hex(q.c)),L=new Uint8Array(768);
  for(let j=0;j<256;j++){let v=j<128?mixc(S3[0],S3[1],j/128):mixc(S3[1],S3[2],(j-128)/127);if(q.fx){const a=h*TAU/12,m=(v[0]+v[1]+v[2])/3,cs=Math.cos(a),sn=Math.sin(a)*.577;const[r,g,b]=v.map(x=>x-m);v=[m+r*cs+(b-g)*sn,m+g*cs+(r-b)*sn,m+b*cs+(g-r)*sn]}L[j*3]=clamp(v[0],0,255);L[j*3+1]=clamp(v[1],0,255);L[j*3+2]=clamp(v[2],0,255)}return ramps[k]=L}
/* qué trozos cuentan como «color principal» además del rojo: la tela del globo, la madera del biplano… [arriba, abajo] en unidades de dibujo */
const PZONE={0:[-95,8],2:[-95,20],7:[-95,95],9:[-95,95],12:[-95,-34]};
/* naves cuyo color principal no es el rojo: [tono desde, tono hasta, saturación mínima] */
const PHUE={16:[278,345,.2],1:[150,190,.3],4:[238,285,.24],17:[250,352,.2],6:[34,56,.42],8:[214,240,.4],11:[238,285,.22],13:[208,236,.42],15:[34,56,.42],20:[150,185,.35],21:[20,42,.22],22:[36,56,.42],24:[66,110,.18],25:[205,226,.4]};
const PAINT_={get A(){return S.cA?COL[S.cA].c||COL[S.cA].g[1]:null},get B(){return S.cB?COL[S.cB].c||COL[S.cB].g[1]:null}};
const STARP=(x,y)=>{const gx=Math.floor(x/11+((Math.floor(y/11)&1)?.5:0)),gy=Math.floor(y/11),cx=(gx+.5-((gy&1)?.5:0))*11,cy=(gy+.5)*11,dx=x-cx,dy=y-cy,r=Math.hypot(dx,dy),a=Math.atan2(dx,-dy);return r<2.300+2.100*Math.cos(a*5)};
const patAt=[null,x=>Math.abs(x)<3.400||Math.abs(Math.abs(x)-6)<.9,(x,y)=>y>26-Math.abs(Math.sin(x*.42+1))*34-Math.abs(x)*.25,(x,y)=>(Math.floor((x+60)/7)+Math.floor((y+95)/7))&1,STARP,(x,y)=>((x+y+400)%13)<6.500,
  (x,y)=>Math.floor((y+400-5*Math.sqrt(Math.max(0,1-(((x+405.500)%11)/5.500-1)**2)))/8)&1,
  (x,y)=>{const z=((y+400)%15)/15,k=Math.floor((y+400)/15);return((x+405+(z<.62?z*15:9.300-(z-.62)*24)+(k&1?0:0))%21)<5.400},
  (x,y)=>(Math.hypot(x,y+22)%11)<5.500,
  (x,y)=>{const u=((x+406.500)%13)-6.500,v=((y+403)%13)-6.500,m=Math.max(Math.abs(u),Math.abs(v));return m<1.800||m>3.300&&m<5.300&&!(u>1&&Math.abs(v+1)<1.600)},
  (x,y)=>{const a=Math.atan2(x,-(y-30))/TAU*22+22,q=Math.hypot(x,y-30);return q<9||(a+Math.sin(q*.16)*.35)%1<.5},
  (x,y)=>((Math.atan2(y,x)/TAU*3+Math.hypot(x,y)/15+30)%1)<.5,
  (x,y)=>{const j=Math.floor((y+400)/11),v=((y+400)%11)-5.500,u=((x+400+(j&1?6:0))%12)-6,q=Math.hypot(u,v);return q<1.300||q>2.500&&q<4.700},
  (x,y)=>{const r0=Math.floor(y/5.500);for(let k=2;k>=0;k--){const j=r0+k,o=j&1?.5:0,cy=j*5.500+3,cx=(Math.floor(x/15+o)+.5-o)*15,q=Math.hypot(x-cx,y-cy);if(q<7.900)return Math.floor(q/2.640)&1}return 0},
  (x,y)=>{const q=Math.hypot(x,y+6)||.1,s=(q+520/(q+10))/q,X=x*s,Y=(y+6)*s;return((X+606)%12)<2.700||((Y+606)%12)<2.700},
  /* farolillos en guirnalda · remiendos cosidos · telaraña · facetas de cristal · chapas con remaches */
  (x,y)=>{const j=Math.floor((y+400)/16),v=((y+400)%16)-9,u=((x+400+(j&1?7:0))%14)-7,q=Math.hypot(u/5.200,v/5);return v<-6.500&&v>-8.300||Math.abs(u)<.8&&v<-4||q<1&&Math.abs(Math.abs(u)-2.300)>.6},
  (x,y)=>{const i=Math.floor((x+406)/17),j=Math.floor((y+400)/17),u=((x+406)%17)-8.500,v=((y+400)%17)-8.500,m=Math.max(Math.abs(u),Math.abs(v));if((i*7+j*5)%3)return m>7.600&&((Math.floor((Math.abs(u)>Math.abs(v)?v:u)/2+90))&1);return m<6.800&&!(m>4.700&&m<5.700&&((Math.floor((Math.abs(u)>Math.abs(v)?v:u)/2+90))&1))},
  (x,y)=>{const Y=y+26,q=Math.hypot(x,Y),a=Math.atan2(Y,x)/TAU*12+24,f=a%1,w=(q+3.500*Math.cos((f-.5)*Math.PI))%10;return Math.min(f,1-f)*q*.52<1||w<1.700},
  (x,y)=>{const u=(x+400)/13,v=(y+400)/15,i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j,d=(i+j)&1,k=d?(a>b?1:0):(a+b>1?1:0);return((i*3+j*7+k*5)%4)<2},
  (x,y)=>{const j=Math.floor((y+400)/14),v=(y+400)%14,u=((x+400+(j&1?9:0))%18);if(v<1.500||u<1.500)return 1;const a=Math.min(u-1.500,18-u),b=Math.min(v-1.500,14-v);return Math.hypot(a-2.600,b-2.600)<1.500}];
/* repinta un lienzo ya dibujado. k: píxeles por unidad · ox, oy: dónde cae el (0,0) · pm: caras que hay que respetar */
function repaint(cn,g,id,k,ox,oy,pm){if(!S.cA&&!S.cB&&!S.cP)return;const w=cn.width,h=cn.height,im=g.getImageData(0,0,w,h),D8=im.data,Z=PZONE[id],pf=patAt[S.cP],fxOf=q=>q&&COL[q].fx,ia=S.cA,ib=S.cB,pa1=S.cC||ib||12,pa2=S.cC||ia||1,C=[0,ia,ib],V=[0,pa1,pa2];   // V: el color del dibujo sobre el principal y sobre el casco
  /* el dibujo se mira en las esquinas de cada píxel: así los bordes salen suaves */
  let E=null;if(pf){E=new Uint8Array((w+1)*(h+1));for(let y=0,n=0;y<=h;y++){const uy=(y-oy)/k;for(let x=0;x<=w;x++,n++)E[n]=pf((x-ox)/k,uy)?1:0}}
  for(let y=0,i=0;y<h;y++){const uy=(y-oy)/k,hb=Math.floor(((uy+95)/16)%12+12)%12;for(let x=0;x<w;x++,i+=4){const al=D8[i+3];if(al<8)continue;const r=D8[i],G_=D8[i+1],b=D8[i+2],mx=r>G_?r>b?r:b:G_>b?G_:b,mn=r<G_?r<b?r:b:G_<b?G_:b,d=mx-mn,l=(mx+mn)>>1;
    let cls=0,t=0;                               // 1 = principal, 2 = casco
    if(d<mx*.2&&l>62){cls=2;t=l*.66+6}
    else{let hu=d?mx===r?((G_-b)/d)*60:mx===G_?120+((b-r)/d)*60:240+((r-G_)/d)*60:0;if(hu<0)hu+=360;const s=d/mx;
      const Q_=PHUE[id];if(Q_?hu>=Q_[0]&&hu<=Q_[1]&&s>=Q_[2]:(hu<16||hu>344)&&s>.42&&mx>70){cls=1;t=l*(id===8?1.900:1.120)}
      else if(s<.3&&l>92&&hu>200&&hu<250){cls=2;t=l*.66+6}
      else if(Z&&uy>Z[0]&&uy<Z[1]){if(id===12){if(hu<60){cls=hu>34&&l>150?2:1;t=cls===1?l*1.050:l*.7}}else if(id===0&&(hu<62||hu>285)&&s>.07&&l>46||hu>18&&hu<56&&s>.16&&l>(id===6?80:58)){cls=1;t=l*.98}}}
    if(!cls)continue;if(pm){let sk=0;for(const p of pm){const a=x-p[0],q=y-p[1];if(a*a+q*q<p[2]*p[2]){sk=1;break}}if(sk)continue}
    if(t>255)t=255;const j=(t|0)*3,c0=C[cls];let R1=r,G1=G_,B1=b;if(c0){const L=ramp(c0,fxOf(c0)?hb:0);R1=L[j];G1=L[j+1];B1=L[j+2]}
    if(E){const n=y*(w+1)+x,cv1=(E[n]+E[n+1]+E[n+w+1]+E[n+w+2])/4;if(cv1){const c1=V[cls],L=ramp(c1,fxOf(c1)?hb:0);R1+=(L[j]-R1)*cv1;G1+=(L[j+1]-G1)*cv1;B1+=(L[j+2]-B1)*cv1}}D8[i]=R1;D8[i+1]=G1;D8[i+2]=B1}}
  g.putImageData(im,0,0)}
/* dibuja la nave pintada en g; k0 = píxeles por unidad que tiene g ahora mismo */
let tmpC=null,tmpM=null;const cnv=(o,w,h)=>{o=o||document.createElement('canvas');o.width=w;o.height=h;return o};
/* acabado común: luz en el canto de arriba a la izquierda, sombra en el contrario y un contorno oscuro para que la nave se lea sobre cualquier cielo */
function finish_(g,k0){const w=tmpC.width,h=tmpC.height,q=tmpC.getContext('2d');tmpM=cnv(tmpM,w,h);const m=tmpM.getContext('2d'),sil=(col,dx,dy)=>{m.setTransform(1,0,0,1,0,0);m.globalCompositeOperation='copy';m.drawImage(tmpC,0,0);m.globalCompositeOperation='source-in';m.fillStyle=col;m.fillRect(0,0,w,h);if(dx||dy){m.globalCompositeOperation='destination-out';m.drawImage(tmpC,dx,dy)}},d=1.150*k0;
  q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-atop';sil('#ffffff',d,d);q.globalAlpha=.62;q.drawImage(tmpM,0,0);sil('#0a0c34',-d*1.3,-d*1.3);q.globalAlpha=.5;q.drawImage(tmpM,0,0);q.globalAlpha=1;q.globalCompositeOperation='source-over';
  sil('#101538',0,0);const e=1.250*k0;g.save();g.globalAlpha*=.92;for(let i=0;i<12;i++){const a=i*TAU/12;g.drawImage(tmpM,-85+Math.cos(a)*e/k0,-105+Math.sin(a)*e/k0,170,210)}g.restore();g.drawImage(tmpC,-85,-105,170,210)}
function hullTo(g,st,k0){const w=Math.ceil(170*k0),h=Math.ceil(210*k0),pt=S.cA||S.cB||S.cP;tmpC=cnv(tmpC,w,h);const q=tmpC.getContext('2d',{willReadFrequently:true});q.setTransform(k0,0,0,k0,w/2,h/2);q.lineJoin=q.lineCap='round';PM=pt?[]:null;DRAW[st.ship](q,st.lv);const pm=PM;PM=null;q.setTransform(1,0,0,1,0,0);if(pt)repaint(tmpC,q,st.ship,k0,w/2,h/2,pm);if(st.dm){q.setTransform(k0,0,0,k0,w/2,h/2);scar(q,st.dm,st.ship)}finish_(g,k0)}

/* ==================== estelas: todas son una cinta de verdad detrás de la nave ==================== */
const WAKE=['Sin estela','Humo de color','Estrellas','Banderines','Cometa','Aurora','Arcoíris','Oro puro','Cartel','Confeti'].map(n=>({n}));
const RBOW=['#ff5a5a','#ffa03c','#ffe04a','#5ad878','#4ab4ff','#a878ff'];
function wakePts(R,dt,v,x,y,lim){for(const p of R){p.y+=v*dt*.8;p.l+=dt}while(R.length&&(R[0].y>lim||R[0].l>1.500))R.shift();const q=R[R.length-1];if(!q||Math.hypot(q.x-x,q.y-y)>2.500)R.push({x,y,l:0});if(R.length>84)R.shift()}
function wakePaint(R,k){const n=R.length;if(n<4||!k)return;if(k===8){cartel(R);return}c.lineCap='round';c.lineJoin='round';
  /* cinta rellena de una vez: ancho w1 en la cola y w0 junto a la nave, con el color y la transparencia repartidos a lo largo */
  const rib=(w0,w1,al,col,f,pw=1)=>{const A=[],B=[];for(let j=0;j<n;j++){const p=R[j],a=R[Math.max(0,j-1)],b=R[Math.min(n-1,j+1)],o=f?f(p,j):0,oa=f?f(a,Math.max(0,j-1)):0,ob=f?f(b,Math.min(n-1,j+1)):0,dx=b.x+ob-a.x-oa,dy=b.y-a.y,q=Math.hypot(dx,dy)||1,w=lerp(w1,w0,j/(n-1))/2;A.push([p.x+o-dy/q*w,p.y+dx/q*w]);B.push([p.x+o+dy/q*w,p.y-dx/q*w])}
    c.beginPath();A.forEach((p,j)=>j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));for(let j=n-1;j>=0;j--)c.lineTo(B[j][0],B[j][1]);c.closePath();const y0=R[0].y,y1=R[n-1].y,g=c.createLinearGradient(0,y0,0,Math.abs(y1-y0)<2?y0-2:y1);for(let i=0;i<=8;i++){const u=i/8,q=col(1-u);g.addColorStop(u,`hsl(${q[0]} ${q[1]}% ${q[2]}% / ${(al*u**pw).toFixed(3)})`)}c.fillStyle=g;c.fill()},
   line=(f)=>{c.beginPath();for(let j=0;j<n;j++){const p=R[j];j?c.lineTo(p.x+f(p,j),p.y):c.moveTo(p.x+f(p,j),p.y)}c.stroke()},
   hsl=q=>{const[r,g,b]=hex(q).map(v=>v/255),M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,l=(M+m)/2;let h=0;if(d)h=M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4;return[h*60,d?d/(1-Math.abs(2*l-1))*100:0,l*100]},one=q=>()=>q;
  if(k===1){const A=hsl(PAINT_.A||'#e0382c'),B=hsl(PAINT_.B||'#ffffff'),w=s=>(p,j)=>(Math.sin(clock*3-j*.13+s)*7+Math.sin(clock*1.700-j*.3+s*2)*3)*(1-j/n);rib(9,46,.6,one(A),w(0),.7);rib(6,26,.45,one([A[0],A[1],Math.min(92,A[2]+18)]),w(.6),.8);rib(5,13,.75,one(B),w(.25),.9)}
  else if(k===2){add_(1);rib(6,1,.55,one([44,100,70]));add_(0);for(let j=n-3,i=0;j>0;j-=6,i++){const p=R[j],u=1-j/n,s=Math.sin(j*1.900)*(6+u*16);c.globalAlpha=Math.min(1,(1-u)*1.800);put('estr',p.x+s,p.y,clock*2+j,(.95-u*.5)*(i%3?.72:1))}}
  else if(k===3){const A=[PAINT_.A||'#e0382c','#fff4dc',PAINT_.B||'#ffc93c','#35d0bd'],f=(p,j)=>Math.sin(clock*6-j*.2)*(1-j/n)*13;c.globalAlpha=.95;c.strokeStyle='#fff4dc';c.lineWidth=1.500;line(f);let d=0,i=0;for(let j=n-2;j>0;j--){const p=R[j],q=R[j+1];d+=Math.hypot(p.x-q.x,p.y-q.y);if(d>13){d=0;const x=p.x+f(p,j),s=i%2?1:-1,w=Math.sin(clock*9-j*.5)*3;c.globalAlpha=Math.min(1,j/n*3);pa(c,`M${x} ${p.y-6}L${x+s*17} ${p.y+w}L${x} ${p.y+6}Z`,A[i%4]);i++}}}
  else if(k===4){add_(1);const f=(p,j)=>Math.sin(clock*17-j*.4)*3*(1-j/n);rib(34,3,.75,u=>[8+(1-u)*10,100,50],f,1.300);rib(21,2,.85,u=>[22+(1-u)*14,100,56],f,1.500);rib(10,1,1,u=>[48,100,80],f,2);add_(0)}
  else if(k===5){add_(1);for(let i=0;i<4;i++)rib(15,9,.62,u=>[150+i*38+u*80,90,60],(p,j)=>Math.sin(clock*2.600+i*1.500-j*.1)*(7+(1-j/n)*20),.7);add_(0)}
  else if(k===6)RBOW.forEach((q,i)=>{const o=(i-2.500)*4.400;c.globalAlpha=.9;c.strokeStyle=q;c.lineWidth=4.800;line((p,j)=>o+Math.sin(clock*7-j*.22)*2.600)});
  else if(k===7){const f=(p,j)=>Math.sin(clock*4-j*.16)*4*(1-j/n);rib(18,6,1,one([36,86,28]),f,.4);rib(13,4,1,u=>[43+Math.sin(u*14+clock*8)*5,100,56+Math.sin(u*18-clock*10)*20],f,.4);for(let j=n-6,i=0;j>4;j-=13,i++){const p=R[j],s=(i%2?1:-1)*(15+Math.sin(clock*3+i)*4);c.globalAlpha=Math.min(1,j/n*2);put('coin',p.x+s,p.y,0,.62*Math.max(.25,Math.abs(Math.cos(clock*4+i))),.62)}}
  else if(k===9){rib(4,8,.3,one([48,100,80]));const Q=['#ff5a5a','#ffd23c','#4ad07a','#4ab4ff','#c878ff','#ffffff'];for(let j=n-2,i=0;j>1;j-=2,i++){const p=R[j],u=1-j/n,r=(p.x*7.3+j*3.1)%6.28,s=Math.sin(j*2.399)*(7+u*32),w=Math.abs(Math.cos(clock*7+j*1.7));c.globalAlpha=Math.min(1,(1-u)*2.200);c.save();c.translate(p.x+s,p.y+Math.cos(j*1.7)*9);c.rotate(r+clock*(j%2?2:-2));c.fillStyle=Q[i%6];if(i%4===3){c.lineWidth=2.200;c.strokeStyle=Q[i%6];c.beginPath();c.moveTo(-6,0);c.quadraticCurveTo(-3,-5,0,0);c.quadraticCurveTo(3,5,6,0);c.stroke()}else c.fillRect(-4,-2.600*w-.5,8,5.200*w+1);c.restore()}}
  c.globalAlpha=1}
function wakeStep(dt){G.rb=G.rb||[];if(!S.es||G.mode!=='fly'){G.rb.length=0;return}const f=foot();wakePts(G.rb,dt,G.v,G.x-Math.sin(G.tilt)*f,G.ry+Math.cos(G.tilt)*f*.86,H+40);if(S.es===4&&Math.random()<dt*30)P('spark',G.x+rnd(-9,9),G.ry+f,{vx:rnd(-40,40),vy:rnd(80,220),w:.4,r0:rnd(3,6),r1:1,m:rnd(.4,.9),add:1})}
const wakeDraw=()=>{if(S.es&&G.rb&&G.mode==='fly')wakePaint(G.rb,S.es)};

