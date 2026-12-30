/* ==================== cada vuelo, distinto: hora, tiempo y suceso ==================== */
const HOUR=['Amanecer','Mediodía','Atardecer','Noche'], WEA=[['','con viento','con lluvia','con nieve','con niebla'],['','con viento solar','','','']];
/* w: probabilidad · ok: cuándo puede salir. Los efectos se miran con su(i) donde toca */
const SUC=[{n:'Cielo tranquilo',s:'Un vuelo como los de siempre',w:.5},
  {n:'Lluvia de monedas',s:'Caen sueltas por todas partes',w:1},{n:'Monedas gigantes',s:'Salen muchas más de las grandes',w:1},
  {n:'Turbos a pares',s:'Aparecen el doble de turbos',w:1,ok:()=>tier()>2},{n:'Reparto de bidones',s:'Combustible por todo el camino',w:.9,ok:()=>tier()>0},
  {n:'Todo a lo grande',s:'Obstáculos enormes, pero menos',w:1},{n:'Todo en miniatura',s:'Obstáculos pequeños, pero más',w:1},
  {n:'Fiesta de globos',s:'Globos y cometas por todas partes',w:1.2,ok:()=>tier()<5&&!S.world},{n:'Hora punta',s:'Hoy todo el mundo cruza por aquí',w:1,ok:()=>tier()>0},
  {n:'Gran migración',s:'Pasan bandadas enteras',w:1.2,ok:()=>tier()<5&&!S.world},{n:'Monedas bailonas',s:'Las filas no se están quietas',w:1},
  {n:'Mano ligera',s:'La nave responde el doble de rápido',w:.8},{n:'Todo o nada',s:'Monedas dobles, la mitad de golpes',w:.7,ok:()=>hpMax()>1},
  {n:'Racha de salida',s:'Empiezas con la racha en ×3',w:.8},{n:'Viento de cola',s:'Subes un 15 % más rápido',w:.9}];
let WX={h:0,t:0,s:0,w:1,hue:0};
const su=i=>G.mode!=='hangar'&&!G.ch&&WX.s===i;
const warmLoc=()=>S.mp?S.mp===5:LOC[S.ship]===3||LOC[S.ship]===4;   // ni en el desierto ni en las islas nieva
function newWx(){const p=WX,draw=(n,not,w)=>{const L=[...Array(n)].map((_,i)=>i===not?0:w(i));let r=Math.random()*L.reduce((a,b)=>a+b,0);for(let i=0;i<n;i++)if((r-=L[i])<0)return i;return 0};
  WX=S.flights<1?{h:0,t:0,s:0,w:1,hue:0}:{h:draw(4,p.h,()=>1),t:S.world?draw(2,-1,()=>1):draw(5,p.t||-1,i=>i?[0,1,1,warmLoc()?0:XMAS?1.2:.5,.8][i]:1.6),s:draw(SUC.length,p.s,i=>!SUC[i].ok||SUC[i].ok()?SUC[i].w:0),w:Math.random()<.5?-1:1,hue:Math.floor(Math.random()*6)}}
const wxTxt=()=>{const t=WEA[Math.min(1,S.world)][WX.t],a=S.world?(t?t[0].toUpperCase()+t.slice(1):''):HOUR[WX.h]+(t?' '+t:'');return[a,SUC[WX.s].n].filter(Boolean).join('. ')+'.'};
/* paletas del cielo bajo para cada hora; la del amanecer es la original */
const SKYH=[null,[[0,'#2a74c8','#5fb0ea','#a8dcf6','#dcf2fa'],[1500,'#2468bc','#56a8e4','#9ad4f2','#d4eef8'],[3000,'#1855a4','#4598da','#8fd0ee','#d4f0f8'],[7000,'#0a2766','#1d5bab','#4a97d4','#8cc9ec']],
  [[0,'#2c2064','#7e3c84','#e8705a','#ffb44e'],[1500,'#261e62','#6e3c8a','#dc6c7a','#ffbc78'],[3000,'#1e1e60','#503c8c','#b05c94','#f4a488'],[7000,'#0e1648','#302e76','#64468c','#b4709a'],[13000,'#040924','#101a56','#2e3078','#645098']],
  [[0,'#060c2c','#0f2054','#22407a','#43629a'],[1500,'#060c2c','#0e1e50','#1e3a72','#38568e'],[3000,'#050a26','#0b1846','#183264','#2e4c80'],[7000,'#040720','#091338','#122654','#20406c'],[13000,'#02040f','#060c2a','#0c1a42','#162c56']]]
  .map(p=>p&&[...p.map(k=>[k[0],...k.slice(1).map(hex)]),...SKY[0].filter(k=>k[0]>p[p.length-1][0])]);
const TINT=[null,['multiply','#eef8ff'],['multiply','#ffc4ac'],['multiply','#5a6cae']], HUES=['#3a1a6a','#0a4a5a','#5a1a3a','#1a4a2a','#5a3a10','#12307a'];
const hour=()=>G.ch?G.ch.h||0:WX.h;
/* luz de la hora sobre el paisaje: lo que se dibuja después (monedas, obstáculos y nave) no se oscurece */
/* si llueve, el gris de la lluvia va en la misma pasada que la luz de la hora */
const rainA=d=>!G.ch&&S.flights&&WX.t===2&&!S.world?clamp((13000-zo(d))/2200,0,1):0;
const rainTint=(q,a)=>{const m=hex(q),f=u=>`rgb(${m.map((v,i)=>Math.round(v*(1-clamp(u*a,0,.9)*[.8,.84,.7][i])))})`;return lg(c,0,-20,0,H,[0,f(.5)],[.5,f(.26)],[1,f(.16)])};
function hourTint(d){if(S.world)return;const k=TINT[hour()],a=clamp((17000-zo(d))/6000,0,1);if(!k||a<=0||hour()===1&&WX.t===3&&!G.ch&&S.flights)return;c.globalCompositeOperation=k[0];c.globalAlpha=a;const rn=rainA(d);c.fillStyle=rn?rainTint(k[1],rn/a):k[1];c.fillRect(-W2-20,-20,W2*2+PW+40,H+40);c.globalAlpha=1;c.globalCompositeOperation='source-over';
  if(hour()===3&&d<6500){const y0=G.ry+foot()+d*.05,cx=PW/2,sw=(G.x-PW/2)*-.04,b=clamp((6500-d)/900,0,1);c.globalAlpha=b;moonN(...moonAt(y0,d));
    if(lnd()){c.globalAlpha=1;return}const fx=cx+87+sw,fy=y0-17,q=Math.sin(clock*.8),L=230*Math.abs(q)+16,s=Math.sign(q);add_(1);c.globalAlpha=b*.42;for(const k of[s,-s]){c.fillStyle=lg(c,fx,0,fx+k*L,0,'#fff2b8','#fff2b800');c.beginPath();c.moveTo(fx,fy-1.5);c.lineTo(fx+k*L,fy-10-L*.05);c.lineTo(fx+k*L,fy+8+L*.03);c.lineTo(fx,fy+1.5);c.fill()}c.globalAlpha=b;blob('sun',fx,fy,15+9*(1-Math.abs(q)));
    if(d>240)for(let i=0;i<6;i++){const x=cx-150+i*21+seed(i+7)*8+sw,y=y0+30+seed(i+9)*9;for(const[o,w]of[[2.5,2.5],[7.4,2.5]]){c.fillStyle='#ffd070';c.fillRect(x+o,y-5,w,2.5)}c.globalAlpha=b*.5;blob('sun',x+6,y-4,11);c.globalAlpha=b}c.globalAlpha=1;add_(0)}
  if(hour()===3&&d<2600&&G.mode!=='dead'){add_(1);for(let i=0;i<16;i++){const x=-W2+((seed(i+950)*span()+Math.sin(clock*.6+i)*26)%span()+span())%span(),y=((seed(i+970)*900+G.d*.9+Math.sin(clock*.8+i*2)*14)%(H+40))-20,z=Math.max(0,Math.sin(clock*(1.4+seed(i)*1.2)+i*3));if(G.mode==='hangar'&&y<G.sub+60)continue;c.globalAlpha=z*.9*clamp((2600-d)/900,0,1);blob('sun',x,y,3.5+5*z)}c.globalAlpha=1;add_(0)}}
/* nebulosa de otro color cada vez */
function spaceTint(d){const a=S.world?S.world>1?.1:.3:clamp((zo(d)-20000)/9000,0,.5);if(a<=0||!S.flights)return;c.globalCompositeOperation='lighter';c.globalAlpha=a*.5;const q=HUES[WX.hue];c.fillStyle=lg(c,-W2,0,PW+W2,H,q,'#00000000',HUES[(WX.hue+2)%6]);c.fillRect(-W2-20,-20,W2*2+PW+40,H+40);c.globalAlpha=1;c.globalCompositeOperation='source-over'}
/* encuentros: qué sorpresas hay en este vuelo y a qué altura */
const ganas=k=>S.bs[BK.indexOf(k)]||0;
/* ¿toca jefe? Nunca antes de tres vuelos de descanso; después, cada vez es más fácil. Si un encargo lo pide, viene antes */
const tocaJefe=()=>{const pide=[0,1,2].some(i=>{const s=slot(i);return!s.done&&/^(boss|ray|nube|ovni)$/.test(s.m.k)});return S.flights>3&&S.ju>2&&Math.random()<(pide?.65:Math.min(.75,.28+.1*(S.ju-3)))};
/* de los que tu nave alcanza de sobra, manda el que menos veces has vencido, y nunca el mismo dos veces seguidas */
function eligeJefe(L){L=L.filter(q=>L.length<2||BK.indexOf(q[2])+1!==S.jl);if(!L.length)return null;let r=Math.random()*L.reduce((a,q)=>a+q[3]/(1+ganas(q[2])*1.500),0);for(const q of L)if((r-=q[3]/(1+ganas(q[2])*1.500))<=0)return q;return L[0]}
function encounters(){
  const L=[],roll=(a,b,p,...k)=>{if(Math.random()<p){L.push([rnd(a,b),pick(k)]);return 1}return 0},f=S.flights,w=W(),AZ=['belt','cometa','solar','estrellas','carga','chorro'];
  if(!S.world){
    const C0=CEIL[S.ship]||1e5,JM=JMAP[S.mp]||'dragon',J=[];
    if(tocaJefe()){if(C0<16000)J.push([2300,3300,'gaviota',ganas('gaviota')>2?.35:1]);if(C0>7000)J.push([5200,6900,JM,1.300]);if(C0>17000)J.push([12800,14900,'nube',1.200]);if(C0>28000)J.push([20500,23400,'zepelin',1.300]);if(C0>38000)J.push([29000,33000,'ovni',1.300]);if(C0>44000)J.push([36500,40500,'arana',1.300])}
    const q=eligeJefe(J);if(q)L.push([rnd(q[0],q[1]),q[2]]);const lejosDe=(a,b)=>!q||b<q[0]-900||a>q[1]+900;
    for(const[a,b,p,m,...k]of[[1300,2300,.25,3300,'carga'],[4600,8600,.35,7000,'carga','chorro'],[10300,12000,.35,14000,'chorro','carga','estrellas'],[16300,18200,.45,21000,'chorro','carga','estrellas'],[25000,27200,.4,32000,'estrellas','chorro'],[33800,35600,.35,40000,'estrellas','solar'],[42500,44500,.4,48000,'cometa','estrellas'],[47500,51000,.7,54000,'belt','cometa','solar']])if(f>1&&C0>m&&lejosDe(a,b))roll(a,b,p,...k)}
  else if(w.inf){const B=['helio','mancha','kraken','ballena','abismo','guarda','ovni','arana','reina','coloso'];let d=8000,n=0,last='';while(d<6e5){let k;do k=pick(n%3===2?B:AZ);while(k===last);last=k;L.push([d,k]);d+=rnd(15000,21000);n++}}
  else{
    /* de camino a otros mundos: su jefe espera cerca del final; los demás, solo de vez en cuando */
    const E=S.world===1?[[.06,.1,'estrellas','carga','chorro'],[.18,.22,'solar'],[.36,.4,'belt'],[.54,.58,'ovni','arana'],[.8,.84,'guarda']]:w.ev,n=E.length,mitad=tocaJefe();let ya=0;
    E.forEach(([a,b,...k],i)=>{const J=k.filter(isBoss),at=rnd(a,b)*w.goal;if(!J.length){L.push([at,pick(k)]);return}
      if(i===n-1){const q=pick(J.filter(x=>!ganas(x)).concat(J));if(!ganas(q)||Math.random()<.5){L.push([at,q]);return}}
      else if(mitad&&!ya){const q=eligeJefe(J.map(x=>[0,0,x,1]));if(q){ya=1;L.push([at,q[2]]);return}}
      L.push([at,pick(AZ)])})}
  for(const e of L)if(e[1]==='nubeJ')e[1]='mancha';
  return L.sort((a,b)=>a[0]-b[0])}
