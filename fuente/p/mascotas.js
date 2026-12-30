/* ==================== lo que hace cada mascota mientras vuelas. En el reto del día, descansan ==================== */
const petOn=k=>S.co===k&&!G.ch&&G.mode==='fly'&&!!G.cp;
/* 1 Tuerca arregla · 2 Laika trae monedas · 3 Arabella pesca premios · 6 Félicette ve venir los golpes */
const PETS={
  1(p,dt){if(p.u||S.st.hits===p.h0||G.hp>=hpMax())return;p.w=(p.w||0)+dt;if(!calm&&Math.random()<dt*16)P('spark',G.x+rnd(-14,14),G.ry+rnd(-20,24),{vx:rnd(-70,70),vy:rnd(-50,50),r0:3,r1:1,m:.3,add:1});if(p.w<3.200)return;p.u=1;p.w=0;G.hp++;G.hpM=Math.max(G.hpM,G.hp);p.pop=1;Snd.ready();Snd.pet(1);buzz('fuel');say('Tuerca lo ha arreglado',G.x,G.ry-84,'#8ff5b8',21);burst(G.x,G.ry,12,140,{s:'glowC',r0:9,r1:2,m:.5,add:1})},
  2(p){const e=p.tg;if(e){if(e.gone||e.pull||!G.ents.includes(e)||sy(e.d)>H-14){p.tg=null;p.cd=.2}else if(Math.hypot(e.x-p.x,sy(e.d)-p.y)<24){e.cg=1;p.tg=null;p.cd=.55;p.pop=1;if(clock-(p.lw||0)>9){p.lw=clock;Snd.pet(2)}}return}
    if(p.cd>0||p.sus>0)return;let b=1e9;const R=magR()+6;for(const q of G.ents){if(q.k!=='coin'||q.pull||q.wt>0||q.ap<.2)continue;const y=sy(q.d);if(y<G.ry-24||y>H-64||Math.hypot(q.x-G.x,y-G.ry)<R)continue;const v=Math.hypot(q.x-p.x,y-p.y);if(v<b){b=v;p.tg=q}}},
  3(p,dt){const e=p.tg;if(e){if(e.gone||!G.ents.includes(e)||sy(e.d)>H-20){p.tg=null;return}const dx=e.x-G.x,dy=G.d-e.d,q=Math.hypot(dx,dy)||1,s=Math.min(1,(250+G.sv*1.100)*dt/q);e.x-=dx*s;e.d+=dy*s;e.wave=0;e.vx=0;return}
    if(p.cd>0)return;for(const q of G.ents){if(!(PUP[q.k]||q.k==='can'||q.k==='tb'||q.k==='mu')||q.ap<=.1)continue;const y=sy(q.d);if(y<90||y>G.ry+10||Math.abs(q.x-G.x)<40)continue;p.tg=q;p.cd=6;p.pop=1;Snd.pet(3);break}},
  6(p){if(p.cd>0||G.tk||G.tb>0||G.inv>0||G.sh)return;const r=shipR()*.8;for(const e of G.ents){if(!T[e.k]||e.gone||e.inm||e.nm||e.k==='agu')continue;const y=sy(e.d),v=G.sv-(e.vd||0);if(y<G.ry-300||y>G.ry-6||v<40)continue;const t=(G.ry-y)/v;if(t>.46)continue;if(Math.abs(e.x+(e.vx||0)*t-G.x)<r+(T[e.k].r||20)*(e.z||1)*.75){G.fe=1.300;p.cd=18;p.pop=1;Snd.pet(6);buzz('near');rings.push({x:G.x,y:G.ry,l:.15});if(!p.av){p.av=1;say('¡Reflejos de gata!',G.x,G.ry-84,'#ffd8f0',22)}break}}}};
function petStep(p,dt){p.cd=Math.max(0,(p.cd||0)-dt);p.bl=Math.max(0,(p.bl||0)-dt);if(G.fe>0)G.fe-=dt;if(p.h0===undefined)p.h0=S.st.hits;const f=PETS[S.co];if(f&&!G.ch)f(p,dt)}
/* cámara lenta de Félicette: entra de golpe y se va poco a poco */
const gata=()=>G.fe>0?1-.62*clamp(Math.min((1.300-G.fe)*9,G.fe*2.600),0,1):1;
/* Tardi se cruza y se lleva el golpe */
function tardiPara(){if(!petOn(4)||G.cp.cd>0)return false;const p=G.cp;p.cd=40;p.bl=.8;p.pop=1;G.inv=1;Snd.pet(4);Snd.shield();buzz('hit');rings.push({x:G.x,y:G.ry-20,l:.1});burst(G.x,G.ry-26,14,220,{s:'glowR',r0:9,r1:2,m:.45,add:1});say('Tardi ha parado el golpe',G.x,G.ry-92,'#ffd0dc',21);return true}
/* Burbuja: el último soplido */
function burbujaSopla(){if(!petOn(5)||G.cp.u)return false;const p=G.cp;p.u=1;p.pop=1;G.fuel=3;G.fp=1;Snd.pet(5);Snd.fuel();buzz('fuel');say('¡Burbuja sopla!',G.x,G.ry-84,'#a8d8ff',25);for(let i=0;i<18;i++)P('glowB',G.x+rnd(-26,26),G.ry+foot()+rnd(-6,24),{vx:rnd(-50,50),vy:rnd(20,130),r0:rnd(4,9),r1:rnd(8,18),m:rnd(.5,1.100),a:.6});return true}
/* el hilo de Arabella: del casco a ella, y de ella a lo que pesca */
function hilo(p){if(S.co!==3)return;const e=p.tg;c.strokeStyle='#ffffffb0';c.lineWidth=1.100;c.beginPath();c.moveTo(G.x+p.sd*shipR()*.5,G.ry-8);c.quadraticCurveTo((G.x+p.x)/2,Math.min(G.ry,p.y)-4,p.x,p.y-6);if(e&&!e.gone){const y=sy(e.d);c.moveTo(p.x,p.y-4);c.quadraticCurveTo((p.x+e.x)/2,(p.y+y)/2+14,e.x,y)}c.stroke()}
