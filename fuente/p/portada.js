/* ==================== portada: un cartel de los setenta. Cielo al anochecer, un sol a franjas con los colores del logo, un mar de nubes y tus naves pasando ==================== */
const PTS=[21,0,7,23,13,14,3,4,9,16,20,11,17], PTR=[238,206,174,142,110], PTC=[['#a3266e','#6e1656'],['#ee4436','#c02a34'],['#ff9a3a','#f0702a'],['#ffd658','#ffb22e'],['#fffbe6','#ffe7a6']];
let ptK='',ptSky=null,ptSun=null,ptL=[],ptA=[],ptN=0;
const ptY=()=>H*.785, ptCy=()=>ptY()-84;
/* banco de nubes recortado, como de cartulina: varias hileras de lomos, cada una con su filo de luz, y casa consigo mismo por los lados. q: por hilera, [luz, sombra] */
function ptBank(w,h,z,sd,n,r0,r1,q,filo){const o=document.createElement('canvas');o.width=Math.ceil(w*z);o.height=Math.ceil(h*z);const g=o.getContext('2d');g.scale(o.width/w,z);
  q.forEach(([a,b],k)=>{const Y0=r1*1.050+34+k*r1*.8,L=[];for(let i=0;i<n;i++){const u=(i+(k&1?.5:0)+(seed(sd+i+k*50)-.5)*.5)/n,m=.5+.5*Math.sin(u*TAU*2+sd+k*2.100),r=lerp(r0,r1,m*.7+.3*seed(sd+i+k*50+20));L.push([u*w,Y0+(1-m)*r1*.75,r])}
    /* entre dos lomos siempre asoma otro más bajo: así no queda ningún hueco recto */
    for(let i=0;i<n;i++){const a=L[i],b=L[(i+1)%n],x2=b[0]+(i===n-1?w:0),r=(x2-a[0])*.62;L.push([((a[0]+x2)/2)%w,Math.max(a[1],b[1])+r*.42,r])}
    const P=new Path2D();for(const[x,y,r]of L)for(const dx of[-w,0,w])if(x+dx+r>-2&&x+dx-r<w+2){P.moveTo(x+dx+r,y);P.arc(x+dx,y,r,0,TAU);P.rect(x+dx-r,y,r*2,h)}P.rect(-2,Math.max(...L.map(q=>q[1]))+r0*.3,w+4,h);
    g.save();g.shadowColor='#1a083860';g.shadowBlur=14*z;g.shadowOffsetY=-3*z;g.fillStyle=lg(g,0,Y0-r1,0,Y0+r1*1.250,a,b);g.fill(P);g.restore();
    /* filo: la misma silueta corrida un par de puntos, recortada dentro de sí misma */
    g.save();g.clip(P);g.globalCompositeOperation='source-atop';g.lineWidth=2.600;g.strokeStyle=filo;g.globalAlpha=.8-k*.12;for(const[x,y,r]of L)for(const dx of[-w,0,w]){let hid=0;const Q=new Path2D();for(let t=-2.700;t<=-.44;t+=.12){const X=x+dx+Math.cos(t)*(r-1.300),Y=y+Math.sin(t)*(r-1.300);if(L.some(([x2,y2,r2])=>[-w,0,w].some(d2=>(x2+d2!==x+dx||y2!==y)&&Math.hypot(X-x2-d2,Y-y2)<r2-1.500))){hid=1;continue}if(hid!==2){Q.moveTo(X,Y);hid=2}else Q.lineTo(X,Y)}g.lineCap='round';g.stroke(Q)}g.restore()});return{o,w,h}}
function ptMake(){const z=scl(),w=span(),k=[cv.width,cv.height,K].join();if(k===ptK)return;ptK=k;const cy=ptCy(),mkc=(a,b)=>{const o=document.createElement('canvas');o.width=Math.ceil(a*z);o.height=Math.ceil(b*z);const g=o.getContext('2d');g.scale(z,z);return[o,g]};
  /* cielo: del azul de noche al naranja, estrellas arriba y el resplandor del sol */
  let[o,g]=mkc(w,H);g.fillStyle=lg(g,0,0,0,ptY()+20,[0,'#060a2a'],[.26,'#141449'],[.48,'#3a1d6c'],[.68,'#7f2a7c'],[.84,'#d2496c'],[1,'#ff9a5a']);g.fillRect(0,0,w,H);
  for(let i=0;i<190;i++){const y=seed(i+7100)**1.500*H*.62,r=.4+seed(i+7300)**4*1.300;g.globalAlpha=(1-y/(H*.62))*(.35+.65*seed(i+7500));el(g,seed(i+7700)*w,y,r,r,i%7?'#fff':i%2?'#ffd9b0':'#b8d4ff')}g.globalAlpha=1;
  g.globalCompositeOperation='lighter';g.fillStyle=rg(g,W2+PW/2,cy,H*.62,[0,'#ff8a4a90'],[.36,'#ff5a6a50'],[.7,'#a03a9a1c'],[1,'#a03a9a00']);g.fillRect(0,0,w,H);g.globalCompositeOperation='source-over';ptSky=o;
  const R=PTR[0]+4;[o,g]=mkc(R*2,R*2);g.translate(R,R);ptDisc(g,()=>1);ptSun=o;
  const W=Math.max(w,390)+60;const N=n=>Math.max(n,Math.round(n*W/450));ptL=[{...ptBank(W,274,z,31,N(7),30,50,[['#ffe2ae','#ffab78'],['#ffbe92','#ee7a72']],'#fffbe8'),y:-86,v:5,s:.55},{...ptBank(W,314,z,77,N(6),40,62,[['#f79a84','#c4587c'],['#d56a88','#8a3a80']],'#ffd8b8'),y:-24,v:11,s:.9},{...ptBank(W,364,z,121,N(5),54,80,[['#8a3c86','#4a206a'],['#4c2270','#1e0f48']],'#e892b4'),y:24,v:20,s:1.350}]}
/* el sol: cinco aros, cada uno con su sombra encima del anterior */
function ptDisc(g,f){PTR.forEach((r,i)=>{const q=r*f(i);if(q<1)return;g.fillStyle='#2a0a4a30';if(i){g.beginPath();g.arc(0,2.500,q+2.500,0,TAU);g.fill()}g.fillStyle=lg(g,0,-q,0,q,...PTC[i]);g.beginPath();g.arc(0,0,q,0,TAU);g.fill();g.strokeStyle='#ffffff38';g.lineWidth=1.200;g.beginPath();g.arc(0,0,q-.8,-2.700,-.45);g.stroke()})}
const eOut=t=>1-(1-clamp(t,0,1))**3, eBack=t=>{t=clamp(t,0,1);return 1+2.200*(t-1)**3+1.200*(t-1)**2};
/* cada nave: entra desde las nubes, se queda flotando y sale por arriba; la estela de franjas se recoge detrás */
const PT_IN=1.050,PT_OUT=5.300,PT_END=6.300, ptX=t=>PW/2+Math.sin(t*1.150)*30+Math.sin(t*.43+1)*9;
function ptPos(a){const y0=ptCy()-6+Math.sin(clock*1.300)*5,t=a.t;let y=y0,b=H+40;if(t<PT_IN)y=lerp(H+170,y0,eBack(t/PT_IN));if(t>PT_OUT){const u=(t-PT_OUT)/.62;y=y0+24*Math.sin(Math.min(1,u*2.200)*Math.PI)*(u<.46?1:0)-(H+260)*Math.max(0,u-.12)**2.400;b=lerp(H+40,-260,clamp((t-PT_OUT-.3)/.62,0,1)**1.700)}return{y,b}}
function ptStripe(a){const{y,b}=ptPos(a),top=Math.max(-30,y),bot=Math.min(H+30,b);if(bot-top<8)return;const P=new Path2D();let f=1;for(let v=top;;v=Math.min(bot,v+16)){const x=ptX(clock-(v-y)/150);f?P.moveTo(x,v):P.lineTo(x,v);f=0;if(v>=bot)break}
  const bw=8.500,ln_=(o,w,q)=>{c.save();c.translate(o,0);c.lineWidth=w;c.strokeStyle=q;c.stroke(P);c.restore()};c.lineCap='butt';c.lineJoin='round';ln_(0,bw*5+7,'#1a0f3c');['#a3266e','#ee4436','#ff9a3a','#ffd658','#fffbe6'].forEach((q,i)=>ln_((i-2)*bw,bw+.6,q));ln_(-2.400*bw,1.200,'#ffffff50')}
function titleStep(dt){clock+=dt;if(!ptA.length)ptA.push({id:PTS[0],t:-.55,n:0});for(const a of ptA)a.t+=dt;const l=ptA[ptA.length-1];
  if(tOut){for(const a of ptA)if(a.t<PT_OUT)a.t=PT_OUT}
  else if(l.t>PT_OUT+.16)ptA.push({id:PTS[++ptN%PTS.length],t:0,n:ptN%2});if(ptA[0].t>PT_END&&ptA.length>1)ptA.shift()}
const ptSt=id=>({ship:id,lv:{motor:4,tank:4,hull:4,mag:3}});
function titleDraw(){ptMake();const z=scl(),t=calm?9:clock-lgT,o=lgO?clock-lgO:0,cam=o*o*1500;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='copy';c.drawImage(ptSky,0,0);c.globalCompositeOperation='source-over';c.setTransform(z,0,0,z,W2*z,0);
  /* estrellas que parpadean y, de vez en cuando, una fugaz */
  add_(1);for(let i=0;i<9;i++){const q=Math.sin(clock*(.7+seed(i+40)*.9)+i*2.300);if(q>0){c.globalAlpha=q*.85;blob('glint',-W2+seed(i+7900)*span(),12+seed(i+7950)*H*.34,4+seed(i+60)*6)}}
  const fu=(clock%8.500)/.75;if(fu<1&&!calm){const n=Math.floor(clock/8.500),x=-W2+(.15+seed(n+90)*.5)*span()+fu*170,y=24+seed(n+95)*90+fu*62;c.globalAlpha=Math.sin(fu*Math.PI);c.strokeStyle=lg(c,x-70,y-25,x,y,'#ffffff00','#ffffff');c.lineWidth=2;c.lineCap='round';c.beginPath();c.moveTo(x-70,y-25);c.lineTo(x,y);c.stroke()}c.globalAlpha=1;add_(0);
  const sy_=ptCy()+cam*.35;if(t<1.700){c.save();c.translate(PW/2,sy_);ptDisc(c,i=>eBack((t-.1-i*.09)/.8));c.restore()}else{const R=PTR[0]+4,q=1+Math.sin(clock*.8)*.006;c.drawImage(ptSun,PW/2-R*q,sy_-R*q,R*2*q,R*2*q)}
  const bank=(i,up)=>{const l=ptL[i],x=-W2-30-((clock*l.v+i*90)%l.w),y=ptY()+l.y+(1-eOut((t-.15-i*.1)/1.200))*260+Math.sin(clock*.5+i*1.700)*3+cam*l.s;if(y>H+10)return;for(let k=0;k*l.w+x<PW+W2;k++)if(x+(k+1)*l.w>-W2)c.drawImage(l.o,x+k*l.w,y,l.w,l.h);if(y+l.h<H){c.fillStyle='#1e0f48';c.fillRect(-W2-5,y+l.h-2,span()+10,H-y)}};
  bank(0);for(const a of ptA)if(a.t>0){ptStripe(a)}
  for(const a of ptA){if(a.t<=0)continue;const{y}=ptPos(a);if(y<-190||y>H+190)continue;const st=ptSt(a.id),x=ptX(clock),tl=clamp((ptX(clock+.05)-x)/.05/300,-.2,.2);drawShip(x,y,tl,1,{st,nm:'pt'+a.n,sc:PTZ,tb:a.t>PT_OUT?1:0})}
  bank(1);bank(2);
  /* motas de luz que suben */
  if(!calm){add_(1);for(let i=0;i<16;i++){const u=(clock*(.035+seed(i+20)*.05)+seed(i+30))%1,x=-W2+((seed(i+10)+Math.sin(clock*.4+i)*.02)*span()),y=H*(1.020-u*.62)+cam;c.globalAlpha=Math.sin(u*Math.PI)*.6;blob('spark',x,y,1.500+seed(i+50)*2.200)}c.globalAlpha=1;add_(0)}
  /* la siguiente nave se deja dibujada antes de que haga falta */
  const l=ptA[ptA.length-1];if(l&&l.t>2.200&&!l.nx){l.nx=1;const k=S;S=tS;try{shipSprite(ptSt(PTS[(ptN+1)%PTS.length]),'pt'+(ptN+1)%2)}finally{S=k}}
  logoDraw()}
const PTZ=1.420;
