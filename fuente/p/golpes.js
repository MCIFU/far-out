/* ==================== golpes que se ven: cada choque arranca piezas de resistencia y deja marca ==================== */
/* cuántas piezas de casco le quedan puestas: con los golpes intactos, todas; al último golpe, ninguna */
const hpRef=()=>Math.max(1,G.hpM||hpMax());
const hullVis=()=>{const h=Math.min(5,S.lv.hull);if(G.mode!=='fly'&&G.mode!=='dead')return h;const m=hpRef();return G.hp>=m||m<2?h:Math.floor(h*(Math.max(1,G.hp)-1)/(m-1))};
const scars=()=>G.mode!=='fly'&&G.mode!=='dead'?0:clamp(Math.ceil((hpRef()-G.hp)/hpRef()*4),0,3);
let csK='',csO=null;
const curShip=()=>{if(G.evo>0&&G.evo<1&&G.evoOld)return G.evoOld;const h=hullVis(),n=scars();if(!n&&h===Math.min(5,S.lv.hull))return{ship:S.ship,lv:S.lv};const l=S.lv,k=[S.ship,l.motor,l.tank,h,l.mag,n].join();if(k!==csK){csK=k;csO={ship:S.ship,lv:{...l,hull:h},dm:n}}return csO};
/* hollín, abolladuras y arañazos, siempre dentro de la silueta */
function scar(g,n,id){g.save();g.globalCompositeOperation='source-atop';const H0=SHIPS[id].hit;for(let i=0;i<n*3;i++){const[hx,hy,hr]=H0[(i*2+id)%H0.length],a=seed(i*7+id)*TAU,q=hr*(.35+.75*seed(i*5+id+3)),x=hx+Math.cos(a)*q,y=hy+Math.sin(a)*q,r=4+seed(i+id*3)*5;g.fillStyle=rg(g,x,y,r*1.500,[0,'#120c18c8'],[.45,'#120c1880'],[1,'#120c1800']);g.fillRect(x-r*2,y-r*2,r*4,r*4);
    if(i%3===0){ln(g,`M${x-r*.9} ${y-r*.3}L${x-r*.2} ${y+r*.1}L${x} ${y-r*.5}L${x+r*.9} ${y+r*.4}M${x} ${y-r*.5}L${x+r*.2} ${y-r}`,'#0a0814',1.300);ln(g,`M${x-r*.8} ${y-r*.1}L${x-r*.2} ${y+r*.3}`,'#ffffff70',.8)}else ln(g,`M${x-r*.7} ${y+r*.5}L${x+r*.6} ${y-r*.6}`,'#ffffff60',.9)}g.restore()}
/* la pieza que se cae es la diferencia entre la nave de antes y la de ahora: sale volando tal cual era */
const chunks=[];let shA=null,shB=null;
function shed(h0,hx,hy){const h1=hullVis();if(h1>=h0)return;const lv=S.lv,q=1.500,w=225,h=285,draw1=(o,hl)=>{o=cnv(o,w,h);const g=o.getContext('2d',{willReadFrequently:true});g.setTransform(q,0,0,q,w/2,h/2);hullTo(g,{ship:S.ship,lv:{...lv,hull:hl}},q);return o};
  shA=draw1(shA,h0);shB=draw1(shB,h1);const ga=shA.getContext('2d'),A=ga.getImageData(0,0,w,h),a=A.data,b=shB.getContext('2d').getImageData(0,0,w,h).data;
  for(const s of[-1,1]){const o=document.createElement('canvas');o.width=w;o.height=h;const g=o.getContext('2d'),I=g.createImageData(w,h),d=I.data;let n=0,sx=0,sy_=0;for(let y=0;y<h;y++)for(let x=s<0?0:w>>1;x<(s<0?w>>1:w);x++){const i=(y*w+x)*4;if(a[i+3]<60)continue;if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])+Math.abs(a[i+3]-b[i+3])<70)continue;d[i]=a[i];d[i+1]=a[i+1];d[i+2]=a[i+2];d[i+3]=a[i+3];n++;sx+=x;sy_+=y}
    if(n<60)continue;g.putImageData(I,0,0);const mx=sx/n,my=sy_/n;chunks.push({o,cx:mx,cy:my,x:G.x+(mx-w/2)/q,y:G.ry+(my-h/2)/q,vx:s*rnd(60,150)+G.vx*.3-hx*1.500,vy:-rnd(120,230),rot:0,vr:s*rnd(2.500,6),l:0,q})}
  while(chunks.length>6)chunks.shift();const N=SHIPS[S.ship].up.hull[2],L=h0-h1;say(L>1?`Pierdes ${L} piezas`:'Se ha soltado: '+lc(N[h0-1]),G.x,G.ry-100,'#ffb0a4',19);nuts(G.x,G.ry,8);Snd.shed()}
function chunkStep(dt){for(const p of chunks){p.l+=dt;p.vy+=620*dt;p.vx*=1-dt*.8;p.x+=(p.vx+(G.af||0)*.6)*dt;p.y+=(p.vy+G.v*.35)*dt;p.rot+=p.vr*dt;if(!calm&&Math.random()<dt*14)P('smoke',p.x,p.y,{vx:rnd(-12,12),vy:40,w:.4,r0:4,r1:15,m:.6,a:.45})}for(let i=chunks.length;i--;)if(chunks[i].l>2.600||chunks[i].y>H+130)chunks.splice(i,1)}
function chunkDraw(){for(const p of chunks){c.save();c.translate(p.x,p.y);c.rotate(p.rot);c.scale(1/p.q,1/p.q);c.drawImage(p.o,-p.cx,-p.cy);c.restore()}}
