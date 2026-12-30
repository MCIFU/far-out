/* ==================== el peligro propio de cada destino: se repite durante todo el viaje, avisa siempre y solo toca a ese sitio ==================== */
/* [qué hace, nombre, consejo] · viento: empuja de lado · franja: marca un carril y lo quema · lluvia: filas con un hueco · oscuro: solo ves lo que tienes cerca */
const PEL=[null,[['viento'],'Tormentas de polvo','Cuando sople, compensa hacia el otro lado'],[['franja','sol'],'Llamaradas','Sal de la franja antes de que arda'],[['franja','rayo'],'Rayos de Júpiter','Donde chispea, cae'],[['lluvia','ice'],'Lluvia de hielo','Busca el hueco de cada fila'],[['lluvia','cristal'],'Lluvia de diamantes','Busca el hueco de cada fila'],[['viento','lluvia','ice'],'Viento supersónico','Te empuja y trae hielo'],[['oscuro'],'Noche cerrada','Solo ves lo que tienes cerca'],[['franja','gamma'],'Rayos cósmicos','Sal de la franja antes de que ardan'],[['viento','franja','sol'],'Estrella con mal genio','Sopla y suelta llamaradas'],[['oscuro','lluvia','plasma'],'Polvo de nebulosa','Tapa la vista y trae plasma'],[['viento','franja','gamma'],'Tirones de gravedad','Todo quiere caer al centro'],[['franja','lluvia','oscuro','gamma','cristal'],'Entre galaxias','Aquí puede pasar de todo'],[['viento','franja','lluvia','oscuro','gamma','cristal'],'Territorio sin mapa','Aquí puede pasar de todo']];
const PK={viento:1,franja:1,lluvia:1,oscuro:1};
/* cuánto aprieta el viaje: 0 en la Tierra y un poco más en cada destino */
const reto_=()=>S.world?clamp(.35+.06*S.world,0,1):0;
function pelIni(){G.plg=null;G.plT=S.world&&!G.ch?rnd(7,11):9e9}
function pelStep(dt){const e=G.plg;
  if(!e){if(evHold()||G.belt||G.tb>.5||G.d>W().goal-1800)return;if((G.plT-=dt)>0)return;const P=PEL[S.world];if(!P)return;const T1=P[0].filter(k=>PK[k]),k=pick(T1.length>1?T1.filter(k=>k!==G.plL):T1),sk=P[0].find(k=>SKIN[k])||'sol',ob=P[0].find(k=>T[k])||'ice',r=reto_();G.plL=k;
    const q=G.plg={k:'pel',m:k,sk,bm:[],wl:[],tm:[],t:0,T:0};
    if(k==='viento'){q.T=2.800;q.wd={v:S1()*(90+70*r),t:q.T,T:q.T};Snd.gust(Math.sign(q.wd.v));note('Viento: compensa');}
    else if(k==='franja'){const n=1+(Math.random()<r?1:0);beam(q,lane(myLane()),1.500,{f:.5});if(n>1)beam(q,lane(clamp(myLane()+S1()*2,0,LN-1)),1.500,{dl:.55,f:.5});q.T=3.400}
    else if(k==='lluvia'){let g=clamp(G.x+S1()*rnd(40,110),60,PW-60);const n=2+(r>.45?1:0),gw=52+shipR();for(let i=0;i<n;i++){const g0=g;q.tm.push({t:.5+i*1.150,f(){for(let j=0;j<7;j++){const x=j*62+9;if(Math.abs(x-g0)<gw)continue;drop(ob,x,-26-Math.abs(x-g0)*.2,0,190+50*r,{nm:0,va:rnd(-2,2)})}}});g=clamp(g+S1()*rnd(60,110),60,PW-60)}q.T=.6+n*1.150+1;Snd.warn(0)}
    else{q.T=5.200;Snd.beamWarn(0);note('A oscuras')}
    return}
  e.t+=dt;if(e.wd)wdStep(e,dt);if(e.bm.length)beamsStep(e,dt);for(const q of e.tm)q.t-=dt;for(const q of e.tm)if(q.t<=0)q.f();e.tm=e.tm.filter(q=>q.t>0);
  if(e.t>=e.T&&!e.bm.length&&!e.tm.length&&!e.wd){G.plg=null;G.plT=rnd(8.500,13)*(1.150-.4*reto_())}}
function pelDraw(){const e=G.plg;if(!e||G.mode!=='fly')return;for(const b of e.bm)beamDraw(e,b);if(e.wd)windDraw(e);
  if(e.m==='oscuro'){const a=clamp(Math.min(e.t*1.400,(e.T-e.t)*1.600),0,1);if(a<=0)return;const y=G.ry-120,R=330;c.globalAlpha=a;c.fillStyle=rg(c,G.x,y,R,[0,'#01030e00'],[.5,'#01030e00'],[.8,'#01030ec0'],[1,'#01030ef0']);c.fillRect(L0(),-20,R0()-L0(),H+40);c.globalAlpha=1}}
