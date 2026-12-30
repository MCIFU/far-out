/* ==================== obstáculos que se ven de lejos: contorno oscuro, filo claro y un halo cálido, horneados una vez ====================
   el halo solo lo llevan las cosas que hacen daño: lo que se recoge brilla en dorado o turquesa. El número es cuánto se agranda el dibujo; el choque no cambia */
const OBK={kite:1.120,drone:1.150,storm:1.030,globe:1,plane:1.030,spy:1.030,sonda:1.040,ice:1.120,ufo:1.040,sat:1.040,junk:1.150,station:1,ast0:1.120,ast1:1.040,ast2:1,cristal:1.080,granizo:1.120,plof:1.150,misil:1};
let obT=null;const GF=8;
function obSprite(n,src,w,h,z=1){const q=src.width/w,M=11,W=Math.ceil((w+M*2)*q),H1=Math.ceil((h+M*2)*q),o=document.createElement('canvas');o.width=W;o.height=H1;const g=o.getContext('2d');obT=cnv(obT,W,H1);const m=obT.getContext('2d');
  const sil=col=>{m.setTransform(1,0,0,1,0,0);m.globalAlpha=1;m.globalCompositeOperation='copy';m.drawImage(src,M*q,M*q);m.globalCompositeOperation='source-in';m.fillStyle=col;m.fillRect(0,0,W,H1)}, ring=(r,a)=>{g.globalAlpha=a;for(let i=0;i<16;i++){const t=i*TAU/16;g.drawImage(obT,0,0,W,H1,Math.cos(t)*r*q,Math.sin(t)*r*q,W,H1)}g.globalAlpha=1};
  sil('#fff3e4');ring(2.700,1);g.globalCompositeOperation='source-in';g.fillStyle='#fff3e4b8';g.fillRect(0,0,W,H1);g.globalCompositeOperation='source-over';
  sil('#101538');ring(1.500,1);g.drawImage(src,M*q,M*q);
  /* el halo va por detrás de todo */
  g.globalCompositeOperation='destination-over';g.shadowColor='#ff5a34';g.shadowBlur=9*q;g.shadowOffsetX=W*2;for(let i=0;i<2;i++)g.drawImage(obT,-W*2,0);g.shadowColor='transparent';g.shadowBlur=0;g.shadowOffsetX=0;g.globalCompositeOperation='source-over';
  SP[n]={o,w:(w+M*2)*z,h:(h+M*2)*z,src};return n}
const obs=k=>{const z=OBK[k],a=SP[k];if(!z||!a||!a.o)return k;const n='o_'+k,s=SP[n];return s&&s.src===a.o?n:obSprite(n,a.o,a.w,a.h,z)};
/* las aves: ocho dibujos por aleteo, de la especie que toque en cada mapa */
const AVE=()=>{const m=mapaV();return AVES[m]&&!S.world?m:'gaviota'};
const gullK=(i,a=AVE())=>{const n='gl'+a+i;if(!SP[n]||SP[n].kd!==K*D){mk('gl_',92,80,g=>ave(g,Math.sin(i/GF*TAU)*9,AVES[a]));const q=SP.gl_;obSprite(n,q.o,q.w,q.h);SP[n].kd=K*D;delete SP.gl_}return n};
function gull(e,y){const i=Math.floor(((clock*(AVES[AVE()].de?7:11)+e.s)/TAU%1+1)%1*GF);put(gullK(i),e.x,y,0,e.vx<0?-1:1,1)}
/* se preparan en el taller, de una en una */
function* obBake(){for(const k in OBK){if(!SP[k])continue;obs(k);yield}const m=mapaV();if(PIEL[m])for(const k in PIEL[m]){piel(k);yield}for(let i=0;i<GF;i++){gullK(i);yield}}
