/* ==================== estado del vuelo ==================== */
const G={mode:'hangar',d:0,v:0,x:PW/2,tx:PW/2,tilt:0,fuel:0,hp:1,inv:0,coins:0,t:0,top:0,ents:[],nSec:0,nCan:0,nTb:0,tb:0,ry:300,sub:100,shake:0,dead:0,cause:'',mt:0,slow:0,paused:false,fall:0,flash:0,mach:0,rec:0,evo:0,evoOld:null,pop:0,purse:0,last:'',combo:0,tr:[],sl:null,slD:0,zap:0};
let parts=[],texts=[],rings=[],flies=[],W2=0,H=700,K=1,D=1,clock=0,seen='',run=0,runT=0,alarmT=0,keys=0,rowId=0,rows={};
const T={                                        // obstáculos: círculos de choque [dx,dy,r] algo menores que el dibujo; r = radio para colocar monedas
  bird:{h:[[0,0,10]],r:14,a:'un pájaro',soft:1},kite:{h:[[0,-2,13]],r:18,a:'una cometa',soft:1},drone:{h:[[0,0,10],[-15,-3,6],[15,-3,6]],r:22,a:'un dron',soft:1},storm:{h:[[-24,2,14],[0,-4,19],[24,2,14]],r:40,a:'una nube de tormenta'},
  globe:{h:[[0,-17,25],[0,35,5]],r:32,a:'otro globo'},plane:{h:[[-32,3,8],[-8,3,10],[16,3,10],[36,3,7]],r:46,a:'un avión'},
  sonda:{h:[[0,-18,16],[0,36,5]],r:26,a:'un globo sonda'},spy:{h:[[-34,0,7],[-10,1,8],[14,1,8],[36,1,6]],r:46,a:'un avión espía'},
  meteor:{h:[[0,0,14]],r:18,a:'un meteorito',soft:1},sat:{h:[[-32,0,10],[0,0,12],[32,0,10]],r:42,a:'un satélite'},junk:{h:[[0,0,11]],r:16,a:'basura espacial',soft:1},
  station:{h:[[-62,0,20],[-30,0,11],[0,0,17],[30,0,11],[62,0,20]],r:72,a:'una estación espacial'},
  ast0:{h:[[0,0,14]],r:18,a:'un asteroide',soft:1},ast1:{h:[[0,0,25]],r:30,a:'un asteroide'},ast2:{h:[[0,0,38]],r:44,a:'un asteroide'},
  orb:{h:[[0,0,9]],r:12,a:'un disparo del ovni',soft:1},granizo:{h:[[0,0,10]],r:14,a:'un granizo',soft:1},plof:{h:[[0,4,8]],r:12,a:'un regalito de gaviota',soft:1},misil:{h:[[0,2,8],[0,14,5]],r:15,a:'un misil',soft:1},plasma:{h:[[0,0,13]],r:18,a:'una bola de plasma',soft:1},tinta:{h:[[0,0,20]],r:28,a:'una nube de tinta',soft:1},burbuja:{h:[[0,0,17]],r:24,a:'una burbuja',soft:1},gas:{h:[[-14,2,17],[14,0,18],[0,-10,17]],r:44,a:'una nube de gas',soft:1},cristal:{h:[[0,-8,9],[0,9,9]],r:22,a:'un cristal',soft:1},agu:{h:[[0,0,15]],r:40,a:'un agujero negro'},comet:{h:[[0,0,15]],r:20,a:'un cometa',soft:1},ice:{h:[[0,0,14]],r:18,a:'un bloque de hielo',soft:1},ufo:{h:[[-20,3,9],[0,0,14],[20,3,9]],r:32,a:'un ovni'}};
const FAST={plane:1,spy:1,meteor:1,comet:1};
/* del centro de la nave a su punto más bajo, con las piezas que lleve: se mide sobre el dibujo y se guarda */
const FOOT_={};let ftC=null;
const foot=(st=curShip())=>{const l=st.lv,m=Math.min,k=((((st.ship*6+m(5,l.motor))*6+m(5,l.tank))*6+m(5,l.hull))*6+m(5,l.mag));if(FOOT_[k])return FOOT_[k];ftC=cnv(ftC,150,190);const g=ftC.getContext('2d',{willReadFrequently:true}),pm=PM;PM=null;g.translate(75,95);g.lineJoin=g.lineCap='round';DRAW[st.ship](g,l);PM=pm;const D=g.getImageData(0,0,150,190).data;let y=189;for(;y>100;y--){let n=0;for(let x=20;x<130;x++)if(D[(y*150+x)*4+3]>150)n++;if(n>2)break}return FOOT_[k]=y-93.500};
const S1=()=>RNG()<.5?-1:1, pick=a=>a[Math.floor(RNG()*a.length)], shipR=()=>[21,34,16,17,25,17,19,25,17,21,24,24,23,20,21,22,28,25,20,14,29,19,28,28,27,24][S.ship];

/* --- movimiento propio de cada cosa --- */
const DEF={bird:()=>({vx:S1()*rnd(24,58),bounce:1}),kite:()=>({wave:rnd(12,28)}),drone:()=>({wave:rnd(18,40)}),storm:()=>({vx:S1()*rnd(3,10)}),globe:()=>({vx:S1()*rnd(4,14)}),sonda:()=>({vx:S1()*rnd(6,20)}),
  sat:()=>({vx:S1()*rnd(6,18),va:rnd(-.5,.5),a:rnd(-.5,.5)}),junk:()=>({va:rnd(-3,3),vx:S1()*rnd(8,28)}),station:()=>({a:rnd(-.25,.25)}),ast0:()=>({va:rnd(-2,2),vx:S1()*rnd(6,26)}),ast1:()=>({va:rnd(-1,1),vx:S1()*rnd(4,18)}),ast2:()=>({va:rnd(-.6,.6),vx:S1()*rnd(0,8)}),
  plasma:()=>({va:rnd(-3,3),vx:S1()*rnd(8,36)}),gas:()=>({vx:S1()*rnd(3,12)}),cristal:()=>({va:rnd(-1.2,1.2),vx:S1()*rnd(4,24)}),agu:()=>({wave:rnd(8,20)}),
  ice:()=>({va:rnd(-2,2),vx:S1()*rnd(8,28)}),ufo:()=>({wave:rnd(26,52)})};
function add(k,d,xt,o={}){
  o={...(DEF[k]?DEF[k]():{}),...o};if(G.z&&k!=='orb')o.z=G.z;const vx=o.vx||0,vd=o.vd||0,t=(d-G.d)/Math.max(110,(G.sv||G.v)-vd),x=xt-vx*t;
  G.ents.push({k,d:d-vd*0,x,cx:xt,vx,vd,a:o.a||0,va:o.va||0,s:rnd(0,9),bounce:!!o.bounce,wave:o.wave||0,near:99,ap:0,z:o.z||0});
}
const still={vx:0,wave:0,bounce:0}, rad=k=>T[k].r*(G.z||1);
function group(list,pt){const g=++rowId,fat=su(2),dance=su(10),en=pt?4:5;let pv=null,ix=0,mx=0,md=0;for(const q of list){md+=q[0]/list.length;mx+=clamp(q[1],24,PW-24)/list.length}rows[g]={n:0,of:list.length};for(let[d,x,b]of list){if(!b&&RNG()<(fat?.11:0)+fx('big'))b=1;const v=W().zones[zoneAt(d)].coin;G.ents.push({k:b?'big':'coin',d,x:clamp(x,24,PW-24),cx:clamp(x,24,PW-24),wave:dance?24:0,vx:0,vd:0,a:0,va:0,s:d*.02,val:b?v*8:v,row:g,ap:0,pt:pt?1:0,en,i:ix++,pv,o5:pt?0:[mx,md]});pv=G.ents[G.ents.length-1]}}
function path(d0,len,fx,step=44,big){step*=1.12;const l=[[d0,fx(0),0]];let X=fx(0),Y=0,s=0;for(let y=4;y<=len;y+=4){const x=fx(y/len);s+=Math.hypot(x-X,y-Y);X=x;Y=y;if(s>=step){s-=step;l.push([d0+y,x,0])}}if(big)l[l.length-1][2]=1;group(l,1)}
/* repaso de lo que se acaba de colocar: que empiece cerca de donde acabó lo anterior, que la nave llegue a las curvas y que ninguna moneda caiga dentro de un obstáculo */
/* lo que corre la pantalla: hasta 280 igual que la nave; de ahí en adelante crece mucho más despacio, para que siempre dé tiempo a ver y a esquivar. El fondo sí va a toda velocidad */
/* y los sitios por los que pasas se quedan unos cinco segundos a la vista, vayas a lo que vayas */
const kp=()=>Math.min(1,150/Math.max(1,vmax()));
const scr=v=>v<=280?v:280+150*(1-Math.exp(-(v-280)/450)), rapido=()=>clamp((vmax()-240)/200,0,1);
const slopeM=()=>clamp(HND[S.ship].v*.56/Math.max(140,scr(vmax())),.45,1.450);
function clearAt(e,O,pad=21){let hit=0;for(const o of O){const R=T[o.k].r*(o.z||1)+pad+(o.wave?o.wave*.35:0),dy=e.d-o.d;if(Math.abs(dy)>=R)continue;const w=Math.sqrt(R*R-dy*dy),dx=e.x-o.cx;if(Math.abs(dx)>=w)continue;const q=dx<0?-1:1;let X=o.cx+q*w;if(X<26||X>PW-26)X=o.cx-q*w;X=clamp(X,26,PW-26);if(Math.abs(X-e.x)>.5)hit=1;e.x=e.cx=X}return hit}
function lay(n0,d0,L){const E=G.ents.slice(n0),C=E.filter(e=>e.k==='coin'||e.k==='big');if(!C.length)return;const lx=G.lx,ld=G.ld,sl=slopeM(),low=C.reduce((a,b)=>b.d<a.d?b:a);
  if(Math.abs(PW-low.x-lx)<Math.abs(low.x-lx)-18)for(const e of E){e.x=PW-e.x;e.cx=PW-e.cx;e.vx=-(e.vx||0)}
  const O=G.ents.filter(e=>T[e.k]&&e.d>d0-160),R={};for(const e of C)(R[e.row]=R[e.row]||[]).push(e);
  for(const k in R){const l=R[k];if(!l[0].pt)continue;let m=0,av=0;for(let i=0;i<l.length;i++){av+=l[i].x/l.length;if(i){const dd=l[i].d-l[i-1].d;if(dd>6)m=Math.max(m,Math.abs(l[i].x-l[i-1].x)/dd)}}if(m>sl)for(const e of l)e.x=e.cx=av+(e.x-av)*sl/m;
    for(let it=0;it<4;it++){let hit=0;for(const e of l)if(clearAt(e,O))hit=1;if(!hit)break;const x=l.map(e=>e.x);for(let i=1;i<l.length-1;i++)l[i].x=l[i].cx=(x[i-1]+x[i]*2+x[i+1])/4}}
  for(const e of C)clearAt(e,O);
  /* migas: unas pocas sueltas que llevan de un tramo al siguiente */
  const gap=low.d-ld;if(gap>170&&gap<950){const n=Math.min(4,Math.floor((gap-80)/74)),v=W().zones[zoneAt(d0)].coin;for(let i=1;i<=n;i++){const u=i/(n+1),e={k:'coin',d:ld+gap*u,x:lerp(lx,low.x,u*u*(3-2*u)),vx:0,vd:0,a:0,va:0,s:u*3,val:v,row:0,ap:0};e.cx=e.x;clearAt(e,O);G.ents.push(e)}}
  const top=C.reduce((a,b)=>b.d>a.d?b:a);G.lx=top.x;G.ld=top.d}

/* --- qué hay en cada zona: suelto, grande, que cruza y que cae --- */
const POOL=[[{st:['kite','drone','bird'],bg:['kite','drone'],cr:['bird'],flock:1},{st:['globe','storm','bird'],bg:['storm','globe'],cr:['plane'],flock:1},{st:['sonda'],bg:['sonda'],cr:['spy']},{st:['junk','sat'],bg:['sat'],cr:['sat'],fl:['meteor']},{st:['junk','sat'],bg:['station','sat'],cr:['junk','sat']},{st:['ast0','ast1'],bg:['ast2','ast1'],cr:['ast1']}],
  [{st:['ast0','junk','ast1'],bg:['ast1','sat'],cr:['ast1']},{st:['ast0','ast1'],bg:['ast2'],fl:['comet']},{st:['ice','ufo'],bg:['ufo','ast1'],cr:['ice'],fl:['comet']},{st:['ice','ast1','ufo'],bg:['ast2'],cr:['ast1'],fl:['comet']},{st:['ufo','ast0','ice'],bg:['ast2'],cr:['ice'],fl:['comet']},{st:['ast1','ast0','ufo'],bg:['ast2'],fl:['meteor']}]];
const PARTY={st:['globe','kite','kite'],bg:['globe'],cr:['bird','globe']};
for(const w of WORLDS.slice(2))POOL.push(w.pool);
const VX={plasma:85,cristal:70,globe:45,bird:85,plane:115,spy:155,sat:60,junk:85,ast1:65,ice:75};
const FIG=[['.##.##.','#######','#######','.#####.','..###..','...#...'],['...#...','..###..','.#####.','#######','...#...','...#...','...#...'],['..###.','.##...','##....','##....','.##...','..###.'],['...#...','..#.#..','.#...#.','#..O..#','.#...#.','..#.#..','...#...'],['...#...','..###..','..#.#..','..###..','.#####.','.#.#.#.','...#...'],['#.....#','.#...#.','..#.#..','...O...','..#.#..','.#...#.','#.....#'],['.#####.','#.....#','#.#.#.#','#.....#','#.###.#','#.....#','.#####.']];
/* --- tramos: cada uno coloca obstáculos y el camino de monedas que los rodea; devuelve lo que ocupa --- */
const SEC={
  slalom(d,s,P){const n=3+(RNG()<.5?1:0),q=S1(),m=rnd(46,84),k=n-.3;for(let i=0;i<n;i++)add(pick(P.st),d+s*(i+.5),PW/2+q*(i%2?-1:1)*m);path(d+s*.15,s*k,u=>PW/2-q*76*Math.cos(Math.PI*(u*k+.15-.5)),46);return s*n},
  gate(d,s,P){const k=pick(P.st),w=rad(k)+shipR()+25,cx=rnd(w+20,PW-w-20);add(k,d+s*.75,cx-w,still);add(k,d+s*.75,cx+w,still);path(d+s*.2,s*1.05,()=>cx,42,1);return s*1.45},
  arc(d,s,P){const k=pick(P.bg),r=rad(k)+shipR()+18,q=S1(),cx=PW/2-q*rnd(10,Math.min(60,Math.max(12,PW/2-r-30))),dc=d+s*.5+r,l=[];add(k,dc,cx,{vx:0,wave:0});const n=Math.max(7,Math.round(r*2.7/40));for(let i=0;i<n;i++){const a=lerp(-1.4,1.4,i/(n-1));l.push([dc+Math.sin(a)*r,cx+q*Math.cos(a)*r])}group(l);return s*.8+r*2},
  cross(d,s,P){const n=2+(RNG()<.5?1:0),q=S1(),L=s*(n*.85+.3),x0=rnd(90,150);for(let i=0;i<n;i++){const k=pick(P.cr);add(k,d+s*(.55+i*.85),rnd(80,PW-80),{vx:q*(i%2?-1:1)*VX[k]*rnd(.8,1.15)*(1+.16*dfc()),bounce:0})}path(d+s*.1,L,u=>lerp(x0,PW-x0,q>0?u:1-u),50,1);return L+s*.2},
  zigzag(d,s,P){const n=3,q=S1(),L=s*n,tri=u=>{const t=(u*n)%2;return PW/2+q*(t<1?lerp(-105,105,t):lerp(105,-105,t-1))};path(d,L,tri,46);for(let i=0;i<n;i++)add(pick(P.st),d+s*(i+.5)+s*.12,PW/2+(i%2?-1:1)*q*-96);return L+s*.2},
  flock(d,s){const vx=S1()*rnd(40,72),xt=rnd(110,PW-110);for(let j=-2;j<=2;j++)add('bird',d+s*.95+Math.abs(j)*24,xt+j*30,{vx,bounce:0});path(d,s*.55,()=>xt<PW/2?xt+130:xt-130,40);path(d+s*1.4,s*.5,()=>xt,40,1);return s*2},
  rain(d,s,P){const rp=rapido(),n=4+(RNG()<.5?1:0)-Math.round(rp),q=S1(),lane=rnd(80,PW-80),L=s*n*.6;for(let i=0;i<n;i++){let x;do x=rnd(24,PW-24);while(Math.abs(x-lane)<shipR()+46);add(pick(P.fl),d+s*(.4+i*.6),x,{vx:q*rnd(20,80)*(1-.4*rp),vd:-rnd(60,140)*(1-.45*rp)})}path(d,L,u=>lane+Math.sin(u*6)*12,46,1);return L+s*.3},
  figure(d,s){const f=pick(FIG),w=f[0].length,cx=rnd(w*15+20,PW-w*15-20),l=[];f.forEach((r,i)=>[...r].forEach((ch,j)=>{if(ch!=='.')l.push([d+(f.length-1-i)*31,cx+(j-(w-1)/2)*31,ch==='O'])}));group(l);return f.length*31+s*.25},
  /* dos caminos: un muro en medio, un lado lleno de monedas y otro con una grande */
  fork(d,s,P){const q=S1(),L=s*2.1,n=4;for(let i=0;i<n;i++)add(pick(P.st),d+s*.5+i*L/n,PW/2+rnd(-7,7),still);const a=PW/2+q*112,b=PW/2-q*112;path(d+s*.2,L,u=>lerp(PW/2+q*46,a,Math.min(1,u*4)),42);add(pick(P.st),d+s*.5+L*.62,a+q*rnd(34,46),still);group([[d+s*.5+L*.5,b,1]]);return L+s*.55},
  /* dos hilos de monedas que se cruzan, con algo dentro de cada ojo */
  helix(d,s,P){const L=s*2.6,q=S1(),n=Math.round(L/50),f=y=>Math.sin(y/L*Math.PI*3)*86,A=[],B=[];for(let i=0;i<=n;i++){const y=i*L/n;A.push([d+y,PW/2+q*f(y)]);if(i%2)B.push([d+y,PW/2-q*f(y)])}group(A);group(B);for(let i=0;i<3;i++)add(pick(P.st),d+L*(i+.5)/3,PW/2,still);return L+s*.25},
  /* una fila que se balancea entera; hay que pasar a compás */
  swing(d,s,P){const n=3,L=s*n;for(let i=0;i<n;i++){const k=pick(P.st),w=rad(k)+shipR()+30;for(const q of[-1,1])add(k,d+s*(i+.6),PW/2+q*w*1.15,{vx:0,bounce:0,wave:44,a:0});for(let j=1;j<=2;j++){const e=G.ents[G.ents.length-j];if(e)e.s=i*1.9}}path(d+s*.2,L-s*.2,()=>PW/2,48,1);return L+s*.2},
  treasure(d,s,P){const k=pick(P.st),w=rad(k)+shipR()+9,cx=rnd(w+24,PW-w-24),dc=d+s*.8;add(k,dc,cx-w,still);add(k,dc+26,cx+w,still);group([[d+s*.12,cx],[d+s*.12-20,cx-24],[d+s*.12-20,cx+24],[d+s*.3,cx],[d+s*.3-20,cx-24],[d+s*.3-20,cx+24],[dc+12,cx,1]]);return s*1.4}};
/* bidón o turbo en el centro de un anillo, con un camino que lleva hasta él */
function prize(k,d,s){const cx=rnd(90,PW-90),dc=d+s*.35+130,l=[];for(let i=0;i<4;i++)l.push([d+i*32,cx]);const n=9;for(let i=0;i<n;i++){const a=i/n*TAU+.35;l.push([dc+Math.sin(a)*56,cx+Math.cos(a)*56])}group(l);G.ents.push({k,d:dc,x:cx,vx:0,vd:0,a:0,va:0,s:0,ap:0});return dc-d+70}
function section(d){const n0=G.ents.length,go=()=>{const L=section_(d);lay(n0,d,L);return L};if(!G.ch)return go();const o=RNG;RNG=G.rng;try{return go()}finally{RNG=o}}   // en el reto, el azar sale de la fecha
function section_(d){
  const z=zoneAt(d),P0=su(7)&&z<3?PARTY:POOL[S.world][z],P=rm(4)&&!P0.fl?{...P0,fl:[S.world?'comet':'meteor']}:P0,rp=rapido(),s=Math.max(190,scr(vmax())*(1.02+.26*rp))*lerp(1.05,lerp(.76,.94,rp),Math.min(1,d/Math.min(130000,W().goal)*1.25))*(1-(dfc()<0?.2:.13)*dfc())*(1-.18*reto_());
  if(d>=G.nCan){G.nCan=rm(9)?d+vmax()*Math.min(5.200,3.300+.030*G.t):d+rnd(2850,3350)*(su(4)?.6:1)*(1-fx('cann'))*Math.max(.75,vmax()/260)*(S.world>1?1.12:1);return prize('can',d,s)+s*.35}
  if(d>=G.nTb){G.nTb=rm(12)?d+vmax()*7.500:d+rnd(9500,13500)*(su(3)?.42:1)*(1-fx('tbn'))*Math.max(1,vmax()/330)*(S.world>1?1.1:1);return prize('tb',d,s)+s*.35}
  if(d>=G.nPu){G.nPu=d+rnd(8500,13500)*Math.max(1,vmax()/330);const k=pick(G.sh?['im','x2']:['im','x2','es']);G.nx=k==='es'?'':pick(['helix','figure']);return prize(k,d,s)+s*.3}
  if(G.muN&&d>G.nMu){G.nMu=d+rnd(900,1700)*Math.max(1,vmax()/330);const x=G.lx<PW/2?rnd(PW-86,PW-44):rnd(44,86);G.ents.push({k:'mu',d:d+s*rnd(.3,.9),x,cx:x,vx:0,vd:0,a:0,va:0,s:rnd(0,9),ap:0,wave:rnd(6,14)})}
  const w={slalom:2.6,gate:1.8,arc:1.8,zigzag:1.6,treasure:1.5,figure:1.3,fork:1.7,helix:1.6,swing:1.3,...SECW};if(P.cr)w.cross=su(8)?11:2.2;if(P.flock)w.flock=su(9)?11:1.4;if(su(1)){w.figure=3.4;w.treasure=3}if(P.fl)w.rain=rm(4)?40:2.6;if(!rm(4))delete w[G.last];
  let r=RNG()*Object.values(w).reduce((a,b)=>a+b),k;for(k in w)if((r-=w[k])<0)break;if(G.nx){k=G.nx;G.nx=''}G.last=k;const L=SEC[k](d,s,P)*(rm(4)?.74-.3*aprieta():1);
  /* a más altura, más cosas sueltas entre tramo y tramo */
  const n=k==='figure'?1:0;let ex=clamp(.25+z*.16+Math.min(2,S.world)*.5+Math.max(0,S.world-2)*.05,0,2.1)+dfc()*(dfc()<0?.7:.45)+(rm(5)?1.6:0)+aprieta()*2.4+(su(6)?1.3:0)-(su(5)?.8:0)+reto_()*1.9;ex*=1-(G.ch?.35:.6)*rp;
  /* a gran velocidad, lo que va suelto nunca cae en el camino por el que sales del tramo */
  let ux=PW/2;if(rp>0)for(let i=G.ents.length-1,m=-1e9;i>=0&&i>G.ents.length-60;i--){const e=G.ents[i];if((e.k==='coin'||e.k==='big')&&e.d>m){m=e.d;ux=e.x}}
  for(let q=ex;q>0;q--)if(RNG()<q){const kk=pick(P.fl&&RNG()<.45-.25*rp?P.fl:P.st);let x=rnd(40,PW-40);if(rp>0){const w=shipR()+rad(kk)+26;for(let t=0;t<7&&Math.abs(x-ux)<w;t++)x=rnd(34,PW-34)}add(kk,d+L*(n?1.02:rnd(.94,1.06))+s*(.28+.2*rp)*(ex-q+1),x)}
  /* cada pocos tramos, un respiro */
  if(rp>0&&++G.rs2>4){G.rs2=0;G.nx=G.nx||'figure';return L+s*(.8+.5*rp)}
  return L+s*rnd(.5,.8);
}
function launch(){ponMapa();
  if(G.evo||S.ver===2)return;fxCalc();Snd.open();Snd.launch(S.ship===18?0:S.ship===21?3:light()&&S.ship?1:2);
  Object.assign(G,{mode:'fly',d:0,v:0,x:PW/2,tx:PW/2,tilt:0,fuel:tankS(),hp:hpMax(),inv:0,coins:0,t:0,top:0,ents:[],nSec:G.first=S.ship===21?190:330,nCan:rnd(1700,2100),nTb:rnd(4600,7600),tb:0,shake:calm||light()?0:7,dead:0,cause:'',paused:false,fall:0,flash:0,slow:0,mach:0,rec:0,zone:-1,last:'',pop:0,combo:0,maxC:0,tr:[],sl:null,slDone:0,slD:rnd(500,3600),zap:0});
  G.z=su(5)?1.45:su(6)?.62:0;if(su(3))G.nTb*=.5;if(su(4))G.nCan*=.6;if(su(12))G.hp=Math.max(1,Math.ceil(G.hp/2));if(su(13))G.combo=2;G.cv=su(12)?2:1;G.dz=0;G.cv0=G.cv;G.im=G.x2=0;G.nSu=S.ship===21?rnd(3.500,6):rnd(7,14);G.lSu='';G.sN=G.sum=G.sB=G.glow=G.gulp=0;G.sT=9;G.sF=null;luego_.length=0;G.nPu=rnd(2300,5200);G.nMu=0;G.nx='';G.lx=PW/2;G.ld=S.ship===21?110:250;G.pol=null;
  G.tb=G.ch?0:impulso();if(G.tb>.05){G.tb0=0}if(fx('tbn'))G.nTb*=.5;G.rs=G.fg=G.v7=G.bh=0;G.rp=fx('fix');G.shT=0;G.wT=fx('whip');G.latT=0;
  G.hpM=G.hp;G.aires=[];G.nAir=S.flights<2?9e9:rnd(700,1500);G.af=G.lift=G.pn=G.pv=G.airN=0;chunks.length=0;G.vx=0;G.tc=0;G.tk=null;G.az=0;G.cp=null;G.fe=0;G.sh=!G.ch&&(perk(2)||fx('sh'))?1:0;
  usaRegalo();G.q=Q0();errands();G.mw=[0,0,0];G.mdn=0;G.mp=[];G.lt0=S.lt;G.hits0=S.st.hits;G.b0=bestD();G.lvl=0;
  if(G.ch){G.rng=mulb(G.ch.seed);G.nCan=G.nPu=9e9;G.nTb=G.ch.d+(rm(12)?vmax()*4:9000);G.hp=rm(0)?1:Math.min(G.hp,G.ch.T?5:3);if(rm(9))G.nCan=G.ch.d+vmax()*3}
  if(real){const z=G.ch?{d:G.ch.d}:LAB[labI];if(z.d){G.d=G.top=z.d;G.nSec=G.first=z.d+440;if(!G.ch){G.nCan+=z.d;G.nTb+=z.d;G.nPu+=z.d}G.ld=z.d+300;G.slD=0;G.slDone=1;G.mach=S.world||z.d>12000?1:0;G.v=vmax()*.7}}
  evPlan();pelIni();
  G.bz=G.bon=G.kick=G.bp=G.tb0=0;$('hud').classList.remove('tb');parts=[];texts=[];rings=[];flies=[];rows={};run=0;show('hud',1);show('hangar',0);$('win').hidden=true;seen='';
  $('hint').hidden=S.flights>2||!!real;$('hint').textContent=HINTS[S.flights]||'';misList($('mlist'));$('mlist').hidden=S.flights<3||!!real;$('chh').hidden=!G.ch;
  const f=G.ry+foot();if(!calm){if(S.world)salidaM(f);else if(!light())for(let i=0;i<46;i++){const s=i%2?1:-1;P('puff',PW/2+s*rnd(4,20),f-rnd(0,8),{vx:s*rnd(60,330),vy:-rnd(0,46),r0:rnd(12,22),r1:rnd(46,88),m:rnd(1.2,2.5),a:S.world?.36:.75,w:1,dl:rnd(0,.5)})}
    else for(let i=0;i<14;i++)P('puff',PW/2+rnd(-34,34),f,{vx:rnd(-70,70),vy:-rnd(0,18),r0:4,r1:rnd(12,24),m:1.2,a:.45,w:1})}
  if(TRK[S.ship]&&(S.st.acr<3||S.tv!==S.ship)&&!G.ch){$('hint').textContent=`Toca dos veces, o el botón: ${lc(TRK[S.ship].n)}`;$('hint').hidden=false;$('mlist').hidden=true}
  buzz('launch'+(light()?Math.min(S.ship,1):2));if(!G.ch&&PEL[S.world]&&S.wb[S.world]<W().goal*.3)toast(PEL[S.world][1],PEL[S.world][2]);else if(!G.ch&&WX.s&&S.flights)toast(SUC[WX.s].n,SUC[WX.s].s);
}
const bonus=()=>Math.floor(G.top/130*TIPB[S.ship]);
/* partícula: sprite, radio inicial y final, vida, w=1 si se queda atrás con el suelo, add=luz */
function P(s,x,y,o){if(parts.length<230)parts.push({s,x,y,vx:0,vy:0,r0:6,r1:2,m:.6,a:1,w:0,l:-(o.dl||0),rot:0,vr:0,g:0,...o})}
function burst(x,y,n,sp,o){if(calm)n=Math.ceil(n/3);for(let i=0;i<n;i++){const a=rnd(0,TAU),q=rnd(.25,1)*sp;P(o.s||'spark',x,y,{...o,vx:Math.cos(a)*q,vy:Math.sin(a)*q,m:(o.m||.6)*rnd(.6,1.2),r0:(o.r0||6)*rnd(.6,1.2),r1:(o.r1??1)*rnd(.6,1.2)})}}
/* un letrero nuevo empuja hacia arriba a los que ya estaban, uno tras otro, para que ninguno se pise */
const say=(t,x,y,col='#fff',sz=22)=>{const n={t,x:clamp(x,24+t.length*sz*.27,PW-24-t.length*sz*.27),y,col,sz,l:0};let u=n;for(let i=texts.length-1;i>=0;i--){const q=texts[i];if(Math.abs(q.x-n.x)>190)continue;const g=(q.sz+u.sz)*.56;if(q.y>u.y-g&&q.y<u.y+g){q.y=u.y-g;u=q}}texts.push(n);if(texts.length>6)texts.shift()};
const sy=d=>G.ry-(d-G.d);

const chute=()=>G.cause==='fuel'&&!S.world&&!light()&&G.d<27500, sinks=()=>G.cause==='fuel'&&light();
function die(cause){
  G.mode='dead';G.dead=0;G.cause=cause;G.tb=0;Snd.engine(false);
  if(cause==='fuel'){Snd.dry(S.ship===18||S.ship===21?0:S.ship);if(chute())Snd.chute();return}
  Snd.boom();G.slow=calm?0:.45;G.flash=calm?.3:1;G.shake=calm?0:20;buzz('die');if(T[cause])debris(cause,G.x,G.ry-20,.8);rings.push({x:G.x,y:G.ry,l:0});
  burst(G.x,G.ry,26,330,{s:'fire',r0:30,r1:8,m:.7,add:1});burst(G.x,G.ry,22,460,{r0:5,r1:1,m:.9,add:1});burst(G.x,G.ry,16,130,{s:'smoke',r0:20,r1:64,m:1.5,a:.8});
  for(let i=0;i<13;i++)P('bit'+i%4,G.x+rnd(-10,10),G.ry+rnd(-30,30),{vx:rnd(-230,230),vy:rnd(-330,60),r0:rnd(7,13),r1:rnd(7,12),m:1.6,rot:rnd(0,6),vr:rnd(-12,12),g:420});
}
let misT=0;
/* siete vidas y contragolpe */
/* las que van por tiempo: escudo de repuesto y latigazo del imán */
function ventajas(dt){if(fx('shr')){if(G.q.cl<1)G.shT=0;G.shT+=dt;if(G.shT>=fx('shr')&&!G.sh){G.shT=0;G.sh=1;Snd.shield();say('Escudo listo',G.x,G.ry-80,'#8ff5e6',22);rings.push({x:G.x,y:G.ry,l:.2})}}
  if(fx('whip')&&(G.wT-=dt)<=0){G.wT=fx('whip');G.im=Math.max(G.im||0,1.2);G.im0=Math.max(G.im0||0,1.2);Snd.zone();buzz('zone');for(let i=0;i<3;i++)rings.push({x:G.x,y:G.ry,l:i*.1})}}
function lastLife(){if(!fx('life')||G.v7)return false;G.v7=1;G.hp=1;say('¡Por los pelos!',G.x,G.ry-92,'#ffd968',30);Snd.shield();confetti(G.x,G.ry-30,18,260);return true}
function counter(){if(!fx('cnt'))return;rings.push({x:G.x,y:G.ry,l:.1});const v=W().zones[zoneAt(G.d)].coin;G.q.cg=1;for(const e of G.ents)if(T[e.k]&&Math.hypot(e.x-G.x,G.d-e.d)<185){e.gone=1;debris(e.k,e.x,sy(e.d),1);G.coins+=v}Snd.smash(0)}
/* la dificultad se ajusta sola, poco a poco: si te estrellas pronto afloja; si llegas seco y entero, aprieta. De -1 a 1 */
const dfc=()=>G.ch||real?0:clamp(S.df-(S.ship===21?.5:0),-1,S.world?.9:.4);
function feel(){const f=G.fuel/tankS(),h=G.hp/G.hpM;S.df=clamp(S.df+(G.cause==='fuel'||G.mode==='goal'?(h>.7?.13:h>.4?.08:.03):G.cause==='stop'?0:f>.5?-.22:f>.25?-.13:-.05),-1,1)}
function finish(){
  if(G.ch){chalEnd();return}
  const w=S.world,b=bonus(),p=Math.round((G.coins+b)*(1+(perk(1)?.05:0)+fx('coin'))),rec=G.top>S.wb[w],goal=G.mode==='goal',first=goal&&!S.ww[w],had=S.wb[w]>0;
  S.coins+=p;S.flights++;S.pending=S.pt=S.pa=0;S.st.coins+=p;S.st.time+=G.t;S.st.streak=Math.max(S.st.streak,G.maxC);S.lt=G.top;if(rec)S.wb[w]=G.top;
  if(goal){const N=WORLDS[w],nx=WORLDS[w+1];if(first)S.ww[w]=S.flights;if(!S.wt[w]||G.t<S.wt[w])S.wt[w]=G.t;
    $('win0').textContent=w<2?`¡Estás en ${N.n}!`:`¡${N.end[0]}!`;
    $('win1').innerHTML=first?`<b>${N.end[1]}</b> en ${fmt(S.flights)} vuelos. Ganas ${fmt(p)} monedas.`:`Has tardado <b>${secs(G.t)}</b>. Tu mejor tiempo es ${secs(S.wt[w])}. Ganas ${fmt(p)} monedas.`;
    misEnd();$('win2').innerHTML=`${N.end[2]}${first&&nx?`<br><b>Siguiente parada: ${nx.n}.</b>`:''}`;
    $('back').textContent=first&&nx?`Preparar el viaje ${al(nx.n)}`:'Volver al taller';if(first&&nx)S.world=w+1;save();return}
  if(!real){mjUse(0);feel();S.ju++}misEnd();save();
  hangar({t:kmTxt(G.top),s:(rec&&had||G.cause==='stop'?'':missTxt(G.top,had&&!rec?S.wb[w]:0))||joke(G.cause),mi:G.mdn,p,rec:rec&&had,c:G.maxC>1?Math.min(5,G.maxC):0});
}
function toast(t,s,low){const e=$('toast');e.style.top=low?'39%':'';e.textContent=t;if(s){const m=document.createElement('small');m.textContent=s;e.append(m)}e.classList.remove('on');void e.offsetWidth;e.classList.add('on')}

/* quita en el sitio, sin crear listas nuevas en cada fotograma */
const sift=(a,f)=>{let j=0;for(let i=0;i<a.length;i++){const e=a[i];if(f(e))a[j++]=e}a.length=j;return a};
function step(dt){
  clock+=dt;if(G.bz&&G.mode!=='fly'&&G.mode!=='title'){G.bz=G.bon=G.kick=0;$('hud').classList.remove('tb')}
  for(const p of parts){p.l+=dt;if(p.l<0)continue;p.x+=p.vx*dt;p.y+=(p.vy+(p.w?G.v:0))*dt;p.vy+=p.g*dt;const q=1-dt*1.6;p.vx*=q;if(!p.g)p.vy*=q;p.rot+=p.vr*dt;if(p.fl){p.vy=Math.min(p.vy,72);p.vx+=Math.sin(p.l*6+p.r0*9)*110*dt}}
  sift(parts,p=>p.l<p.m);for(const t of texts){t.l+=dt;t.y-=46*dt}sift(texts,t=>t.l<1);for(const r of rings)r.l+=dt;sift(rings,r=>r.l<.8);
  for(const f of flies)f.l+=dt*2.3;if(flies.some(f=>f.l>=1)){flies=flies.filter(f=>f.l<1);G.purse=1}G.purse*=Math.exp(-dt*9);
  if(G.zap>0)G.zap-=dt;if(G.mode!=='hangar'){trailStep(dt);wakeStep(dt)}
  weatherStep(dt);if(chunks.length)chunkStep(dt);if(G.pol&&(G.pol.t+=dt)>2.600)G.pol=null;G.shake*=Math.exp(-dt*6);G.flash*=Math.exp(-dt*7);if(G.pop>0)G.pop=Math.max(0,G.pop-dt*2.2);
  if(G.mode==='hangar'){if(G.evo>0)evolveStep(dt);return}
  if(G.mode==='goal'){G.mt+=dt;return}
  if(G.mode==='dead'){G.dead+=dt;const T0=G.cause==='fuel'?1.8:1.45;
    if(G.cause==='fuel'){if(chute()){G.v=lerp(G.v,-95,1-Math.exp(-dt*3));G.d=Math.max(0,G.d+G.v*dt);G.tilt=lerp(G.tilt,Math.sin(clock*2.2)*.13,.1)}
      else if(sinks()){G.v=lerp(G.v,-150,1-Math.exp(-dt*1.6));G.fall-=G.v*dt*.8;G.tilt=lerp(G.tilt,Math.sin(clock*3)*.2,.06)}
      else{G.v=Math.max(G.v-240*dt,-420);G.fall-=G.v*dt;G.tilt+=dt*1.2}}
    else{G.v*=Math.exp(-dt*2.5);G.d+=G.v*dt}
    if(G.dead>T0-.26)fade(1);if(G.dead>T0){G.fall=0;finish()}return}
  if(G.mode!=='fly')return;
  airStep(dt);const w=W(),air=S.world?0:clamp(1-vz(G.d)/9000,0,1),vm=evVmax(vmax()*(1+aprieta()*.4)*(rm(1)?1.3:su(14)?1.15:1)*(1+(G.t<10?fx('start'):0))*(1+(G.lift||0))*(S.ship===16?1+.13*latido():1)),sh=SH(),TK=tankS(),R0_=shipR()+4;
  G.t+=dt;{const y=G.ry;G.ry=lerp(y,H*.74,1-Math.exp(-dt*(light()?.8:1.6)));const q=G.ry-y;if(q>.02){for(const p of parts)p.y+=q;for(const r of rings)r.y+=q;for(const p of G.tr)p.y+=q}}
  if(G.tb>0){G.tb-=dt;G.v=Math.min(vm*1.55,G.v+900*dt);if(G.tb<=0)G.inv=Math.max(G.inv,1)}
  else if(G.fuel>0){if((!G.ch||rm(9))&&!(G.ev&&isBoss(G.ev.k)))G.fuel=Math.max(0,G.fuel-dt*(evHold()&&G.ev.k==='chorro'?.6:1));G.q.cl+=dt;if(G.q.cl>G.q.clean)G.q.clean=Math.floor(G.q.cl);G.v=G.v<vm?Math.min(vm,G.v+(50+vm*.42)*dt):Math.max(vm,G.v-420*dt);if(!G.fuel){if(fx('rs')&&!G.rs){G.rs=1;G.fuel=TK*fx('rs');say('¡Reserva!',G.x,G.ry-80,'#8ff5e6',26);Snd.fuel();G.fp=1}else if(!burbujaSopla())Snd.muffle(420)}}
  else G.v-=(light()?90:150)*dt;
  if(tkOn('cohetazo'))G.v=Math.min(vm*1.65,G.v+1700*dt);
  const burn=G.fuel>0||G.tb>0;Snd.engine(burn,clamp(G.v/480,0,1),air,G.tb>0?1:0);
  if(burn&&G.fuel<TK*.22&&G.tb<=0){if(clock-alarmT>.9){alarmT=clock;Snd.alarm();buzz('low')}}
  G.d+=G.v*dt;G.top=Math.max(G.top,G.d);
  /* arrastre: lo que está delante sube contigo la parte de velocidad que la pantalla no corre. En turbo, casi todo pasa a velocidad real */
  G.fb=lerp(G.fb||0,tkOn('cohetazo')?.9:G.tb>.35?.75:0,1-Math.exp(-dt*5));const tl=lento();G.sv=Math.min(G.v,lerp(scr(G.v),G.v,G.fb)*(1+aprieta()*.5))*tl;const ar=Math.max(0,G.v-G.sv)*dt;if(ar){if(G.nSec<9e9)G.nSec+=ar;G.ld+=ar;if(G.belt){G.belt.a+=ar;G.belt.b+=ar}}
  if(G.d>=w.goal&&G.ch){finish();return}
  if(G.d>=w.goal){G.mode='goal';G.cf=0;G.tr=[];G.sl=null;G.gw=S.world;G.mt=0;G.top=w.goal;G.ents=[];parts=[];texts=[];flies=[];Snd.engine(false);Snd.muffle(9000);Snd.mood='win';Snd.land();buzz('land');show('hud',0);finish();return}
  if(G.v<-30){die('fuel');return}
  if(keys)G.tx=clamp(G.tx+keys*430*dt,R0_,PW-R0_);G.tx=clamp(G.tx,R0_,PW-R0_);
  steer(dt);trickStep(dt);
  if(G.inv>0)G.inv-=dt;
  if(!S.world&&!G.mach&&!light()&&G.d>12000&&vmax()>280){G.mach=.01;Snd.mach();say('¡Mach 1!',G.x,G.ry-80,'#fff',26);if(!calm)G.shake=6}
  if(G.mach&&G.mach<1)G.mach+=dt*1.5;
  ventajas(dt);if(fx('fix')&&(G.rp-=dt)<=0){G.rp=fx('fix');if(G.hp<hpMax()){G.hp++;G.hpM=Math.max(G.hpM,G.hp);say('Reparado',G.x,G.ry-80,'#8ff5b8',22);Snd.ready();burst(G.x,G.ry,12,140,{s:'glowC',r0:9,r1:2,m:.5,add:1})}}
  buffStep(dt);boostStep(dt);errandStep();if(su(1)&&!evHold()&&(G.dz-=dt)<=0){G.dz=rnd(.35,.75);drop('coin',rnd(26,PW-26),-24,0,G.v*.55+rnd(60,120),{val:w.zones[zoneAt(G.d)].coin,row:0})}
  if(G.ch){chalStep(dt);if(G.mode!=='fly')return}evStep(dt);if(G.mode!=='fly')return;pelStep(dt);if(G.mode!=='fly')return;misT-=dt;if(misT<=0){misT=.25;misStep();while(w.marks[G.lvl]&&w.marks[G.lvl].d<G.d){const m=w.marks[G.lvl++];if(!real&&m.d>G.b0){G.q.place++;note('Al cuaderno: '+m.n[0].toUpperCase()+m.n.slice(1));Snd.page()}}}
  const bd=bestD();if(!G.rec&&!G.ch&&bd>500&&bd<w.goal&&G.d>bd){G.rec=1;Snd.best();buzz('best');confetti(G.x,G.ry-20,40,340);say('¡Nuevo récord!',PW/2,G.ry-100,'#ffd968',30)}
  sleighStep(dt);Snd.intensity=clamp(.2+G.combo*.13+(G.tb>0?.45:0)+G.d/w.goal*.2,0,1);
  const ahead=G.ry+Math.max(120,G.v*.62);
  while(G.nSec<G.d+ahead+160){const lleg=G.d+(G.nSec-G.d)*Math.max(1,G.v/Math.max(1,G.sv));if(lleg>w.goal-900){G.nSec=9e9;break}if(G.belt&&G.nSec>=G.belt.a){if(G.nSec<G.belt.b){G.nSec+=beltSec(G.nSec);continue}}
    else if(evHold()||G.evq[0]&&lleg>G.evq[0].d-(G.evq[0].k==='belt'?300:100)){G.nSec=G.d+ahead+160;break}G.nSec+=section(G.nSec)}
  suStep(dt);sumStep(dt);compStep(dt);const KP=kp(),R=magR(),low=G.d-(H-G.ry)-140,val=w.zones[zoneAt(G.d)].coin,sl=Math.min(.5,.17+fx('slim')+.12*rapido()),HIT=sl?sh.hit.map(([x,y,r])=>[x*(1-sl*.6),y,r*(1-sl)]):sh.hit;
  G.ents=G.ents.filter(e=>{if(e.gone)return false;
    e.x+=e.vx*dt*tl;e.d+=e.fr&&tl<1?G.v*dt-(G.v-e.vd)*dt*tl:e.vd*dt*tl;if(e.k==='ft'&&e.d0)e.d=G.d+(e.d0-G.d)*(e.kp?1:KP);else if(ar&&!e.fr){e.d+=ar;if(e.orb)e.orb[1]+=ar;if(e.o5)e.o5[1]+=ar}e.a+=e.va*dt;if(e.wt>0&&(e.wt-=dt)<=0){e.vx=e.vd=0;e.pull=.12;e.far=1}if(e.orb&&!e.pull){const[ox,od,r,a,w]=e.orb,q=a+clock*w;e.x=ox+Math.cos(q)*r;e.d=od+Math.sin(q)*r}
    if(e.wave){const o=e.x;e.x=e.cx+Math.sin(clock*(e.hz||1.7)+e.s)*e.wave;if(e.k!=='coin')e.a=(e.x-o)/dt/900}
    if(e.bounce&&((e.x<18&&e.vx<0)||(e.x>PW-18&&e.vx>0)))e.vx*=-1;
    if(e.d<low){if(e.k==='coin')G.pe++;const r=rows[e.row];if(e.k==='coin'&&r&&r.of>4&&!r.miss&&!r.sf){r.miss=1;if(G.combo>1){Snd.lose();buzz('lose');say('Racha perdida',G.x,G.ry-74,'#ffb0a4',20)}G.combo=0}return false}const Y0=sy(e.d);if(Y0>12)e.ap+=dt;
    const dx=e.x-G.x,dy=G.d-e.d,pan=dx/200;if(e.sp)return suTick(e,dt,dx,dy);
    if(e.k==='agu'&&!G.tk&&Math.abs(dy)<190){const q=Math.hypot(dx,dy);if(q<190){const p=(1-q/190)*165*dt*Math.sign(dx);G.tx+=p;if(drag)drag.t+=p}}
    if(FAST[e.k]&&!e.w&&Y0>-G.sv*.62-80&&Y0<0){e.w=1;Snd.warn(pan)}
    if(e.k==='coin'||e.k==='big'){const q=Math.hypot(dx,dy),big=e.k==='big';
      if(e.ap>0&&!(e.wt>0)&&(q<R||G.tb>0&&q<130||G.im>0&&Y0>30))e.pull=(e.pull||0)+dt;
      if(e.pull){e.wave=0;const s=Math.min(1,(170+Math.min(1.600,e.pull*3.200)**2*(G.im>0||e.far?620:240)+G.v*1.3)*dt/(q||1)),o=Math.max(0,1-e.pull*2.400)*170*dt/(q||1)*(dx<0?-1:1);e.x-=dx*s+dy*o;e.d+=dy*s-dx*o}
      if(e.cg||!(e.wt>0)&&(q<(big?34:26)||coinHit(dx,dy,HIT,big?18:12))){const y=sy(e.d);e.ya=1;gain_(e.val*G.cv);if(clock-runT>.7)run=0;runT=clock;
        if(big){G.q.big++;Snd.big();buzz('big');if(e.gift)confetti(e.x,y,22,240);if(G.sN<4)say('+'+e.val*G.cv,e.x,y-16,'#ffd968',30);burst(e.x,y,14,200,{r0:6,r1:1,m:.5,add:1});for(let i=0;i<5;i++)flies.push({x:e.x+rnd(-14,14),y:y+rnd(-14,14),l:-i*.12})}else{G.q.cn++;Snd.coin(run++,(G.x-195)/260);if(run%10===0)Snd.run(run/10);buzz('coin');P('glint',e.x,y,{r0:22,r1:4,m:.28,add:1});for(let i=0;i<3;i++)P('spark',e.x,y,{vx:rnd(-90,90),vy:rnd(-110,30),r0:rnd(2,3.6),r1:.4,m:.4,g:240,add:1});if(flies.length<16)flies.push({x:e.x,y,l:0})}
        const r=rows[e.row];if(r&&++r.n===r.of&&r.of>4){G.combo++;S.st.rows++;G.q.rows++;G.maxC=Math.max(G.maxC||0,G.combo);if(fx('row')){G.fuel=Math.min(TK,G.fuel+fx('row'));G.fp=1}const m=Math.min(5,G.combo),v=Math.ceil(r.of*W().zones[zoneAt(G.d)].coin*.3)*m*G.cv;G.coins+=v;say((m>1?'¡Racha ×'+m+'! +':'¡Perfecto! +')+v,G.x,G.ry-74,'#ffd968',24+m*2);Snd.row(G.combo);buzz('row');if(m>2)confetti(G.x,G.ry-30,8+m*5,240)}return false}
      return true}
    if(PUP[e.k]||e.k==='mu'){if(S.lv.mag>=3){const q=Math.hypot(dx,dy);if(q<R*.9&&q>1){const s=Math.min(1,260*dt/q);e.x-=dx*s;e.d+=dy*s;e.wave=0}}if(Math.abs(dx)<36&&Math.abs(dy)<54){const y=sy(e.d);if(e.k==='mu'){G.q.mu++;say('Muestra guardada',e.x,y-14,'#c8ff9a',21);Snd.big();buzz('big');burst(e.x,y,12,170,{s:'glowC',r0:9,r1:2,m:.5,add:1})}else pickup(e.k,e.x,y);return false}return true}
    if(e.k==='ft'){if(!e.ok&&Math.abs(dy)<62&&Math.abs(dx)<56+R*.25){e.ok=1;snap(e)}else if(!e.ok&&dy>64&&!e.nm&&typeof e.id==='number'){e.nm=1;say('Se te ha escapado la foto',G.x,G.ry-70,'#ffb0a4',20)}return dy<200}
    if(e.it){if(Math.abs(dx)<36&&Math.abs(dy)<54){evItem(sy(e.d));return false}return true}
    if(e.k==='can'||e.k==='tb'){if(e.k==='can'&&fx('canm')&&G.fuel<TK*.3&&Y0>-20){const q=Math.hypot(dx,dy)||1,s=Math.min(1,(330+G.v)*dt/q);e.x-=dx*s;e.d+=dy*s}else if(S.lv.mag>=3){const q=Math.hypot(dx,dy);if(q<R*.9&&q>1){const s=Math.min(1,260*dt/q);e.x-=dx*s;e.d+=dy*s}}if(Math.abs(dx)<34&&Math.abs(dy)<54){const y=sy(e.d);
        if(e.k==='can'){G.q.can++;G.fuel=Math.min(TK,G.fuel+(rm(9)?4:2.65)*Math.max(.35,1-.05*Math.max(0,G.q.can-4))*(su(4)?.75:1)*(1+fx('can')));if(fx('cantb'))G.tb=Math.max(G.tb,1);if(fx('canhp')&&G.hp<hpMax()){G.hp++;G.hpM=Math.max(G.hpM,G.hp)}Snd.muffle(9000);Snd.fuel();burst(e.x,y,12,170,{s:'glowC',r0:12,r1:2,m:.5,add:1});buzz('fuel');G.fp=1}
        else{G.tb=(su(3)?2:3)+(perk(5)?1:0)+fx('tb');G.q.turbo++;G.hp=Math.min(hpMax(),G.hp+2);G.hpM=Math.max(G.hpM,G.hp);Snd.turbo();burst(e.x,y,20,260,{r0:7,r1:1,m:.7,add:1});G.flash=.35;say('¡Turbo!',G.x,G.ry-80,'#fff',30);buzz('turbo')}
        return false}return true}
    if(e.inm){if(e.x<-70||e.x>PW+70||dy<-H)return false;return true}
    if(Math.abs(dy)<170){
      const co=Math.cos(e.a),si=Math.sin(e.a),f=e.vx<0?-1:1;
      for(let[hx,hy,hr]of T[e.k].h){if(e.z){hx*=e.z;hy*=e.z;hr*=e.z}const X=dx+hx*f*co-hy*si,Y=dy+hx*f*si+hy*co;
        for(const[rx,ryy,rr]of HIT){const q=Math.hypot(X-rx,Y-ryy)-hr-rr;if(q<e.near)e.near=q;
          if(q<(G.tb>0?8:0)){
            if(G.tb>0){const y=sy(e.d);if(SHOTS.includes(e.k)&&(e.k!=='plasma'||G.ev)){Snd.smash(pan);return false}G.q.smash++;const pz=val*2;G.coins+=pz;say('+'+pz,e.x,y-10,'#ffd968');Snd.smash(pan);buzz('smash');debris(e.k,e.x,y,1.1);G.shake=calm?0:7;burst(e.x,y,10,260,{s:'fire',r0:18,r1:4,m:.45,add:1});burst(e.x,y,8,300,{r0:5,m:.6,add:1});return false}
            if(G.tk){e.near=99;dodge(e,val);if(ROMPE[tk()]){debris(e.k,e.x,sy(e.d),1);Snd.smash(pan);return false}return true}
            if(G.inv>0){e.near=99;return true}
            if(G.sh){shieldPop();e.near=99;return true}if(tardiPara()){e.near=99;debris(e.k,e.x,sy(e.d),.7);return SHOTS.includes(e.k)?false:!T[e.k].soft}
            const h0_=hullVis();G.hp--;shed(h0_,X,Y);parcelHit();S.st.hits++;G.q.cl=0;if(G.hp<=0&&!lastLife()){die(e.k);return false}
            if(!fx('norm'))G.v*=.5;G.inv=1.4+.3*soft()+fx('inv');counter();G.slow=calm?0:.07;G.shake=calm?0:12;G.flash=.25;Snd.hit(e.k);buzz('hit');debris(e.k,G.x+X*.7,G.ry+Y*.7,T[e.k].soft?1:.5);if(e.k==='storm')G.zap=.9;burst(G.x+X/2,G.ry+Y/2,16,300,{r0:6,r1:1,m:.5,add:1});burst(G.x+X/2,G.ry+Y/2,5,80,{s:'smoke',r0:10,r1:30,m:.8,a:.7});e.near=99;return !T[e.k].soft}}}}
    if(dy>84&&!e.nm){e.nm=1;if(e.near<16&&G.inv<=0&&G.tb<=0&&G.mode==='fly'){const q=Math.round(val*2);G.coins+=q;S.st.near++;G.q.near++;say(pick(CLOSE)+' +'+q,G.x,G.ry-70,'#fff',22);Snd.near(Math.sign(dx)||1);buzz('near')}}
    return true});
  if(G.mode!=='fly')return;
  const f=foot(),co=Math.cos(G.tilt),si=Math.sin(G.tilt),bx=G.x-si*f,by=G.ry+co*f,sp=[0,1,2,3,4,5,1,1,3,5,5,5,1,3,3,5,5,5,-1,3,5,-1,1,1,1,3][S.ship];
  if(burn&&sp>0&&Math.random()<dt*(calm?10:sp===1?5:40)){const dirty=sp<3;if(air>.05)P(sp===2&&Math.random()<.5?'smoke':'puff',bx+rnd(-4,4),by+(sp===1?0:12),{vx:rnd(-16,16),vy:60,w:.6,r0:sp===1?3:rnd(6,10),r1:(sp===1?12:rnd(20,34))*(1.2-air*.3),m:.5+air*.7,a:(dirty?.4:.62)*air+.05});
    if(sp>1&&(air<.7||sp===2))P(sp>=4?(sp===5&&S.lv.motor>=5?'glowR':'glowB'):'spark',bx+rnd(-5,5),by+6,{vx:rnd(-40,40),vy:260,r0:sp>=4?rnd(4,8):rnd(2,4),r1:.5,m:.4,add:1})}
  if(sp===0&&burn&&clock-(G.puf||0)>2.4){G.puf=clock;Snd.burner()}
  if(G.hp===1&&hpMax()>1&&Math.random()<dt*16)P('smoke',G.x+rnd(-6,6),G.ry+rnd(-4,16),{vx:rnd(-14,14),vy:90,w:.5,r0:6,r1:24,m:.9,a:.6});
}
