/* ==================== fluidez: el fondo en una sola copia, el resplandor en otra, y un regulador ==================== */
/* cielo, nebulosas y tinte se juntan en una imagen con un poco de margen que solo se desplaza. Cuando se acaba el margen se prepara otra,
   un trozo por fotograma, y se funden: así nunca hay un fotograma caro */
const BGX=12,BGY=44;let bgA=null,bgB=null,bgJ=null,bgF=1;
const bgV=()=>S.world>1?.02:S.world?.03:.006, scl=()=>K*D*RS;
function bgPaint(o,f){const k=c,z=scl(),g=o.o.getContext('2d',{alpha:false});c=g;try{g.setTransform(z,0,0,z,(W2+BGX)*z,BGY*z);g.globalAlpha=1;g.globalCompositeOperation='source-over';f()}finally{c=k}}
const solOn=D0=>!S.world&&hour()!==3&&D0<6500, SOLY=[92,190,74], yFar=D0=>G.ry+foot()+D0*.05;
function* bgMake(o,D0,key,yr){const z=scl(),w=Math.ceil((span()+BGX*2)*z),h=Math.ceil((H+BGY*2)*z),d=vz(D0),W3=S.world,a=W3?1:Math.max(hour()===3?.75:0,clamp((d-5200)/5000,0,1)),sol=solOn(D0);if(!o.o)o.o=document.createElement('canvas');if(o.o.width!==w||o.o.height!==h){o.o.width=w;o.o.height=h}o.ref=D0;o.yr=yr;o.key='';
  bgPaint(o,()=>sky(d));yield;if(a>0){bgPaint(o,()=>nebula(a,D0));yield}if(W3||D0>26000){bgPaint(o,()=>spaceTint(D0));yield}if(W3){bgPaint(o,()=>nebTile(D0));yield}if(sol&&yr-SOLY[hour()]<H+320){bgPaint(o,()=>solG(PW/2+118,yr-SOLY[hour()]));yield}o.key=key}
function backdrop(D0,d){const W3=S.world,hg=G.mode==='hangar',sol=solOn(D0),yf=yFar(D0);
  const key=[W3,hour(),WX.hue,S.flights?1:0,hg?1:0,sol?1:0,cv.width,cv.height,K,WORLDS[W3].inf&&D0>6e4?1:0].join(),v=bgV(),off=o=>sol?yf-o.yr:(D0-o.ref)*v,far=o=>Math.abs(off(o));if(!bgA){bgA={o:null,key:''};bgB={o:null,key:''}}
  if(bgA.key!==key||far(bgA)>BGY-2){bgJ=null;bgF=1;for(const _ of bgMake(bgA,D0,key,yf));}
  else if(bgF>=1){if(!bgJ&&(far(bgA)>BGY*.62||!W3&&Math.abs(D0-bgA.ref)>(D0<5000?260:600)))bgJ=bgMake(bgB,D0+G.v*.12,key,yf+G.v*.006);if(bgJ&&bgJ.next().done){bgJ=null;[bgA,bgB]=[bgB,bgA];bgF=0}}
  const z=scl(),main=c.canvas===cv,put_=o=>{const y=off(o),x=(G.x-PW/2)*(sol?-.04:-.03);if(main){c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(o.o,Math.round((x-BGX)*z),Math.round((y-BGY)*z));c.restore()}else c.drawImage(o.o,-W2-BGX+x,y-BGY,o.o.width/z,o.o.height/z)};
  if(bgF<1&&bgB.key===key&&far(bgB)<BGY){bgF=Math.min(1,bgF+dtR*2.700);put_(bgB);c.globalAlpha=bgF;put_(bgA);c.globalAlpha=1}else{bgF=1;put_(bgA)}}
/* textura de cada mundo; la de Marte va algo más deprisa */
function nebTile(D0){const nb=nebWorld(S.world);if(!nb)return;const w=W(),hg=G.mode==='hangar',px=scl(),h=Math.round(900*px)/px,y=Math.round(((D0*bgV())%h)*px)/px;c.globalAlpha=S.world===1?.85:hg?.8:.86+.14*Math.min(1,w.inf?D0/6e4:clamp(D0/w.goal,0,1)*1.200);for(const o of[-h,0,h])if(y+o<H+BGY&&y+o+h>-BGY)c.drawImage(nb.o,-W2-20,y+o,span()+40,h);c.globalAlpha=1}
function nebula(a,D0){c.globalAlpha=a*.9;const h=Math.max(H,900)*1.250;c.drawImage(SP.neb.o,-W2-30,-h*.14+(D0*bgV())%60,span()+60,h);c.globalAlpha=1}

/* resplandor: lo brillante del fotograma, en pequeño, y de paso los rayos de sol. Todo se suma encima de una vez */
let bA=null,bB=null,bC=null,bT=0,rayA=null;
function bloom(k){if(Q<2){if(rayA){const r=rayA;rayA=null;rays(...r)}return}const w=Math.ceil(cv.width/6),h=Math.ceil(cv.height/6),mkc=(o,a,b)=>{if(!o||o.width!==a||o.height!==b){o=document.createElement('canvas');o.width=a;o.height=b;bT=0}return o};bA=mkc(bA,w,h);bB=mkc(bB,w>>2,h>>2);bC=mkc(bC,w,h);
  if((bT-=dtR)<=0){bT=.03;const a=bA.getContext('2d'),b=bB.getContext('2d'),g=bC.getContext('2d');a.globalCompositeOperation='copy';a.drawImage(cv,0,0,w,h);a.globalCompositeOperation='multiply';a.drawImage(bA,0,0);a.drawImage(bA,0,0);a.fillStyle='#d0c8d8';a.fillRect(0,0,w,h);b.globalCompositeOperation='copy';b.drawImage(bA,0,0,bB.width,bB.height);
    g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.fillStyle='#000';g.fillRect(0,0,w,h);g.globalCompositeOperation='lighter';g.globalAlpha=k*.55;g.drawImage(bA,0,0);g.globalAlpha=k;g.drawImage(bB,0,0,w,h);if(rayA){const q=c,z=scl()/6;c=g;try{g.setTransform(z,0,0,z,W2*z,0);rays(...rayA)}finally{c=q}}}
  rayA=null;c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='lighter';c.globalAlpha=1;c.drawImage(bC,0,0,cv.width,cv.height);c.restore()}

/* ---------- regulador: mide el ritmo de verdad y, si el aparato no llega, baja un peldaño a mitad de vuelo sin parón ---------- */
/* peldaños: [resolución, resplandor, tope de imágenes por segundo en pantallas rápidas] · el 0 es todo al máximo */
const STEPS=[[1,2,0],[1,2,1],[.86,2,1],[.74,2,1],[.64,1,1],[.54,1,1]];let RS=1,lvQ=0,hz=16.7,dtR=.0167,gN=0,gS=0,gL=0,gH=[],gOk=0,skipF=0;
function setQ(n){n=clamp(n,0,STEPS.length-1);if(n===lvQ&&RS===STEPS[n][0])return;lvQ=n;RS=STEPS[n][0];Q=STEPS[n][1];fitCv();try{localStorage.setItem('far-out-q',lvQ+'.'+(devicePixelRatio||1))}catch(e){}}
function fitCv(){const w=innerWidth||390,h=innerHeight||700,a=Math.round(w*D*RS),b=Math.round(h*D*RS);if(cv.width!==a||cv.height!==b){cv.width=a;cv.height=b;newSz=1}}
/* t: lo que ha pasado desde el fotograma anterior, en ms */
function beat(t){if(t<4||t>60)return;gH.push(t);if(gH.length>=90){gH.sort((a,b)=>a-b);hz=clamp(gH[11],6.500,17.200);gH.length=0}}   // lo que tarda la pantalla: los intervalos más cortos que se repiten
function govern(t){if(t>250||document.hidden){gN=gS=gL=0;return}
  if(gOff||G.mode!=='fly'||G.paused||G.slow>0)return;gN++;gS+=t;const T0=STEPS[lvQ][2]&&hz<9.500?hz*2:hz;if(t>T0*1.550)gL++;
  if(gN<54)return;const m=gS/gN,bad=gL/gN;gN=gS=gL=0;if(!(bad>.14||m>T0*1.180)){skipF=gTry=0;if(bad<.02)gOk++;return}
  gOk=0;if(++skipF<2&&bad<.4)return;skipF=0;
  /* si bajar no acelera nada, el tope lo pone el móvil (ahorro de batería): se vuelve a la calidad buena y no se toca más */
  if(gTry&&m>gM*.94){if(++gTry>2){gOff=1;setQ(gTop);return}}else{gTry=1;gTop=lvQ}
  gM=m;if(gUp){gUp=0;gNeed=Math.min(2000,gNeed*3)}if(lvQ<STEPS.length-1)setQ(lvQ===0&&hz>=9.500?2:lvQ+1)}
/* si lleva un buen rato sobrado, en el taller se prueba a subir uno; si luego no aguanta, la próxima vez espera más */
let gOff=0,gTry=0,gTop=0,gM=0,gUp=0,gNeed=40;
function relax(){if(lvQ&&!gOff&&gOk>gNeed){gOk=0;gUp=1;setQ(lvQ===2&&hz>=9.500?0:lvQ-1)}}
try{const q=(localStorage.getItem('far-out-q')||'').split('.');if(q.length>1&&q.slice(1).join('.')===String(devicePixelRatio||1)){lvQ=clamp(+q[0]||0,0,STEPS.length-1);RS=STEPS[lvQ][0]}
  /* primera vez en un aparato modesto: se empieza dos peldaños abajo y se sube si va sobrado, en vez de dar tirones hasta averiguarlo */
  else if((navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4){lvQ=2;RS=STEPS[2][0]}}catch(e){}
