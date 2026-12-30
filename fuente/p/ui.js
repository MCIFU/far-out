/* ==================== pantallas ==================== */
const hideT={};
function show(id,on){const e=$(id),c1=id==='hud'?'off':'out';clearTimeout(hideT[id]);if(on){e.hidden=false;void e.offsetWidth;e.classList.remove(c1)}else{e.classList.add(c1);hideT[id]=setTimeout(()=>e.hidden=true,430)}}
/* las hojas entran y salen deslizándose; tocar fuera también las cierra */
const byeT={};
function bye(id){const e=$(id);if(e.hidden)return;e.classList.add('bye');clearTimeout(byeT[id]);byeT[id]=setTimeout(()=>{e.hidden=true;e.classList.remove('bye')},210)}
const fade=on=>$('fade').classList.toggle('on',!!on);
$('ups').innerHTML=CATS.map(k=>`<button class="up" id="up-${k}"><canvas></canvas><span><strong></strong><span class="pips"></span></span><small></small><em></em><span class="price"></span></button>`).join('');
$('evo').innerHTML='<span><canvas></canvas></span>'.repeat(NS);
const al=n=>({n,toString:()=>n.startsWith('el ')?'al '+n.slice(3):'a '+n}), sinArt=n=>Cap(n.replace(ART,'')), Cap=t=>t[0].toUpperCase()+t.slice(1);
const NOLV={motor:0,tank:0,hull:0,mag:0}, SHOWLV={motor:5,tank:5,hull:5,mag:2}, stOf=id=>({ship:id,lv:id===S.ship?S.lv:pos(id)<pos()||real?SHOWLV:NOLV}), own=id=>pos(id)<=pos()||!!real;
/* qué ganas con la siguiente pieza, en números */
const withLv=(k,l,f)=>{const o=S.lv;S.lv={...o,[k]:l};const v=f();S.lv=o;return v};
function gain(k){const n=S.lv[k]+1;if(k==='motor')return`+${dec((withLv(k,n,vmax)/vmax()-1)*100,1)} % de velocidad`;if(k==='tank')return`+${dec(withLv(k,n,tankS)-tankS(),1)} s de vuelo`;
  if(k==='hull'){const d=withLv(k,n,hpMax)-hpMax();return d>0?d===1?'Un golpe más':`${d} golpes más`:`+${S.lv[k]>=5?dec(.05,2):dec(.3,1)} s intocable`}return`+${Math.max(1,Math.round((withLv(k,n,magR)/magR()-1)*100))} % de alcance`}
let countT=0,evoKey='',crewK=-1,bookNew=0,patNew=0;
function shop(from){fxCalc();
  clearInterval(countT);if(from>0&&!calm){let i=0;const a=S.coins-from,n=20;$('coins').textContent=fmt(a);countT=setInterval(()=>{i++;$('coins').textContent=fmt(lerp(a,S.coins,i/n));if(i%2===0)Snd.count(i);if(i>=n)clearInterval(countT)},34)}else $('coins').textContent=fmt(S.coins);
  misFix();const w=S.world,b=bestD(),won=S.ww[w],nx=W().marks.find(m=>m.d>b+1),sh=SH(),n=pieces(),last=S.ship===LAST,nid=nextId();
  $('dest').hidden=!S.ww[0]||!!real;$('lab').hidden=!real;$('rec').hidden=!!real;
  if(!$('dest').hidden){const m=$('mapb'),f=$('flob'),fresh=!won&&!b;m.classList.toggle('new',fresh&&w>0);if(mapK!==w){mapK=w;bodyPic(m.firstChild,w,42)}m.querySelector('b').textContent=w===11?'Centro galáctico':sinArt(W().n);f.querySelector('b').textContent=`${pos()+1}/${NS}`;thumb(f.firstChild,{ship:S.ship,lv:S.lv},[0,-9,VIEW[S.ship]],0,[42,42])}
  $('ship').textContent=sh.n;$('pz').textContent=n<20?`${n} de 20 piezas`:last&&CATS.some(k=>S.lv[k]>5)?`Afinada: nivel ${CATS.reduce((a,k)=>a+S.lv[k],0)}`:'Completa';
  $('best').textContent=b?kmTxt(b):'Sin récord';$('next').textContent=won?`Mejor tiempo ${secs(S.wt[w])||''}`:'Siguiente: '+(nx?nx.n:W().n);
  {const P=real?[]:mjPend(),B=$('mjb');const solo=n<20&&!P.includes(4);B.hidden=!P.length||solo;$('shop').classList.toggle('cj',!B.hidden);if(P.length){const j=P.includes(4);B.querySelector('b').textContent=P.length>1?`${P.length} mejoras por elegir`:j?'Botín de jefe por abrir':'Mejora por elegir';B.querySelector('small').textContent=P.length>1?j?'De apartados completos y de jefes':'De apartados completos':j?'Se la has ganado a un jefe':'Por completar un apartado de la nave'}}
  const done=n>=20;$('ups').hidden=done&&!last;$('next5').hidden=!done||last;
  if(!done||last)for(const k of CATS){const e=$('up-'+k),l=S.lv[k],full=l>=maxL(),p=cost(k,l),can=!full&&S.coins>=p,mp=l>=5&&!real&&mjPend().includes(CATS.indexOf(k));e.classList.toggle('mjp',mp);e.classList.toggle('can',can);e.classList.toggle('full',full);e.setAttribute('aria-disabled',!can&&!mp);e.title=sh.up[k][1];
    e.querySelector('strong').textContent=sh.up[k][0];e.querySelector('small').textContent=l<5?sh.up[k][2][l]:'Las cinco piezas montadas';e.querySelector('em').textContent=full?sh.up[k][1]:gain(k);e.querySelector('.pips').innerHTML=[...Array(MAXL)].map((_,i)=>`<i${i<(last&&l>5?Math.ceil((l-5)/4):l)?' class="on"':''}></i>`).join('');
    e.querySelector('.price').innerHTML=mp?'Elegir mejora':full?'Al completo':`<span class="c"></span>${fmt(p)}`;const lv={...S.lv,[k]:Math.min(MAXL,l+1)};thumb(e.querySelector('canvas'),{ship:S.ship,lv},sh.focus[k],0,[42,42])}
  else{const N=SHIPS[nid],lock=locked(nid),cn=$('next5').querySelector('canvas');
    $('next5').querySelector('h2').textContent=N.n;$('next5').querySelector('p').textContent=lock?LOCK[nid]?`Se construye con lo que hay en ${WORLDS[LOCK[nid]].n}. Llega allí con esta.`:'Se construye en la Luna. Llega allí con esta.':NEXT[nid];
    thumb(cn,{ship:nid,lv:NOLV},[0,-10,Math.max(80,VIEW[nid])],lock?'#17306b':0,[112,132]);const B=$('build');B.hidden=lock;const can=S.coins>=N.P;B.className=can?'can':'';B.innerHTML=`Construir <span class="c"></span>${fmt(N.P)}`}
  if(crewK!==S.pl){crewK=S.pl;face($('pbtn').firstChild,S.pl,44)}$('mbtn').hidden=!!real;$('gorow').style.gridTemplateColumns=real?'1fr 50px 50px':'';$('mdot').hidden=!!real||S.flights<1||dayS().m>0&&!hayRegalo();[...$('mpips').children].forEach((e,i)=>e.className=S.ms.dn[i]?'on':'');$('bdot').hidden=!bookNew;$('pdot').hidden=!patNew;
  const key=[S.ship,n,real?1:0,S.pl].join();if(key!==evoKey){evoKey=key;const E=$('evo');[...E.children].forEach((e,j)=>{const id=ORDER[j];e.className=id===S.ship?'now':'';e.style.setProperty('--p',n*5+'%');thumb(e.firstChild,stOf(id),[0,-9,VIEW[id]],own(id)?0:'#2a4d9d',[42,46])});const e=E.children[pos()];E.scrollLeft=e.offsetLeft-E.clientWidth/2+e.offsetWidth/2}
}
let mapK=-1;
let flown=1;
function hangar(res){ponMapa();
  for(let w=1;w<14;w++)if(w!==S.world&&SP['nw'+w])delete SP['nw'+w];   // los fondos de otros viajes no se quedan ocupando memoria
  if(res||flown){newWx();flown=0}crewT=clock;if(!real&&S.ver===3)S.cz?premios():setTimeout(reembolso,900);
  Object.assign(G,{mode:'hangar',d:0,v:0,x:PW/2,tx:PW/2,tilt:0,ents:[],inv:0,shake:0,fall:0,tb:0,flash:0,mach:0,cause:'',evo:0,pop:0});parts=[];texts=[];rings=[];flies=[];G.tr=[];G.sl=null;G.ev=null;G.belt=null;G.combo=0;G.zap=0;Snd.engine(false);Snd.mood='hangar';Snd.muffle(9000);
  show('hangar',1);const sp=$('shop');sp.classList.remove('in');void sp.offsetWidth;sp.classList.add('in');$('hud').classList.add('off');$('hud').hidden=true;$('win').hidden=true;$('paused').hidden=true;fade(0);
  $('ttl').classList.toggle('n',!!(res&&(res.c!==undefined||res.ch!==undefined)));$('ttl').classList.toggle('s',S.coins>=1e4);$('ttl').classList.toggle('m',!!res&&String(res.t).length>9);$('chips').innerHTML=res&&res.p?`<i><span class="c"></span>+${fmt(res.p)}</i>${res.rec?'<i class="r">Nuevo récord</i>':''}${res.c?`<i>Racha ×${res.c}</i>`:''}${res.mi?`<i class="m">${res.mi>1?res.mi+' encargos':'Encargo cumplido'}</i>`:''}${res.ch?`<i class="r">${MED[res.ch]}</i>`:''}${res.st?`<i class="r">+${res.st} ${ESTR}</i>`:''}`:'';if(!real&&G.q&&G.q.place)bookNew=1;
  if(res){$('ttl').textContent=res.t;$('sub').textContent=res.s}
  else if(real){$('ttl').textContent='Pruebas';$('sub').textContent='Toca una nave para usarla. Tócala otra vez para desmontarla.'}
  else{$('ttl').textContent=`Rumbo ${al(W().n)}`;$('sub').textContent=S.flights?TIPS[tipN++%TIPS.length]:'Una caja de cartón, refresco bien agitado y un plan: llegar a la Luna.'}
  mapaChip();avisos();$('migra').hidden=S.ver!==2;shop(res&&res.p);place();setTimeout(place,460);warm();if(!SP.o_plof||SP.o_plof.src!==SP.plof?.o)bakeQ.push(obBake());if(remote)adopt();setTimeout(pend,res?1100:500);
}
/* mejoras que se gastan con los vuelos, con lo que les queda */
const mjPills=()=>{const L=S.mj.filter(q=>q[2]===0);return L.length||S.bo?`<span class="hr">${boPills()}${L.slice(-3).map(q=>`<i class="r${q[4]}">${MJ[q[0]].n} <b>${mjDur(q)}</b></i>`).join('')}</span>`:''};
/* elegir mejora: tres cartas boca arriba. Tocar una solo la señala; hasta que no confirmas abajo, no pasa nada */
let mjSel=-1;
function elige(i){const L=cartas(i);if(!L.length){if(i>3)S.bq=0;else S.mq[i]=1;save();shop();return}
  const jefe=i>3,n=mjPend().length;mjSel=-1;clearTimeout(byeT.ask);$('ask').classList.remove('bye');$('ask').hidden=false;const q=$('ask').firstElementChild;q.querySelector('h2').textContent=jefe?'Botín de jefe':SH().up[CATS[i]][0]+' al completo';q.querySelector('p').textContent=jefe?'Has vencido a un jefe: llévate una mejora.':'Has montado las cinco piezas: llévate una mejora.';
  $('askl').innerHTML=L.map((q,j)=>`<button class="op mj r${q[4]}" data-i="${j}" aria-pressed="false"><i>${RAR[q[4]]}</i><b>${MJ[q[0]].n}</b><span>${mjTx(q)}</span><em class="d${q[2]}">${DICO[q[2]]}${mjDur(q)}</em></button>`).join('');
  const go=$('asko');go.disabled=true;go.textContent='Toca una carta';$('askr').textContent='Decidir más tarde';$('askr').onclick=()=>{Snd.tap();bye('ask')};
  const abre=performance.now()+450;$('askl').onclick=e=>{const b=e.target.closest('button');if(!b||performance.now()<abre)return;mjSel=+b.dataset.i;for(const x of $('askl').children){const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)}go.disabled=false;go.textContent='Quedármela';Snd.tap();buzz('tap')};
  go.onclick=()=>{if(mjSel<0||performance.now()<abre)return;const q=L[mjSel];mjSel=-1;bye('ask');mjTake(i,q);save();Snd.mission();buzz('mission');G.pop=1;say(MJ[q[0]].n,G.x,G.ry-74,['#fff','#8ad4ff','#ffd968'][q[4]],24);confetti(G.x,G.ry-20,20+q[4]*20,300);shop();avisos();place();if(n>1)setTimeout(()=>{if(G.mode==='hangar'&&shut('ask'))elige(mjPend()[0])},420)};Snd.page()}
const DICO=['<svg viewBox="0 0 20 20"><path d="M5 2.500H15M5 17.500H15M6 3C6 8 14 12 14 17M14 3C14 8 6 12 6 17"/></svg>','<svg viewBox="0 0 20 20"><path d="M10 2Q14 6 14 12H6Q6 6 10 2ZM7 15V18M13 15V18M10 15V18"/></svg>','<svg viewBox="0 0 20 20"><path d="M10 10C7 5 2 6 2 10S7 15 10 10S18 6 18 10S13 15 10 10Z"/></svg>'];
const avisos=()=>{$('wx').innerHTML=(S.flights?`<b>Próximo vuelo</b> ${wxTxt()}`:'')+(real?'':mjPills())};
const shut=id=>$(id).hidden||$(id).classList.contains('bye');
/* lo que espera al volver al taller: el cofre de encargos o el regalo del día. Las mejoras no saltan solas: esperan en su botón */
function pend(){if(G.mode!=='hangar'||G.evo||!shut('ask')||!shut('chest')||S.ver===2)return;if(S.ms.ch)chest();else regalo()}
function place(){if(G.mode==='hangar'){const y=(innerHeight-$('shop').offsetHeight*Zu)/K;G.ry=y-foot()-35;G.sub=Math.max(...['chips','wx','sub'].map(k=>$(k).offsetTop+$(k).offsetHeight))*Zu/K;G.tower=clamp(y-35-G.sub-42,46,138)}}
function buy(k){const l=S.lv[k],p=cost(k,l);Snd.open();if(G.evo||l>=maxL()||S.coins<p){Snd.no();buzz('no');return}
  S.coins-=p;S.lv[k]++;misBuy();save();const name=l<5?SH().up[k][2][l]:'Nivel '+(l+1);G.pop=1;shop();place();Snd.buy();buzz('buy');nuts(G.x,G.ry);crewH=1;const e=$('up-'+k);e.classList.remove('got');void e.offsetWidth;e.classList.add('got');
  say(name,G.x,G.ry-74,'#ffd968',24);for(let i=0;i<10;i++)P('puff',G.x+rnd(-20,20),G.ry+rnd(-30,34),{vx:rnd(-50,50),vy:rnd(-40,10),r0:6,r1:rnd(14,26),m:.7,a:.6});burst(G.x,G.ry,16,190,{r0:6,r1:1,m:.7,add:1});
  if(l===4&&!real){Snd.mission();toast('Mejora ganada','Elígela cuando quieras en el botón dorado',1)}if(l===4&&pieces()===20)setTimeout(()=>{if(G.mode==='hangar'){Snd.best();buzz('best');confetti(G.x,G.ry-20,46,330);say('¡Nave completa!',G.x,G.ry-60,'#fff',28)}},650)}
/* construir la siguiente nave: la vieja tiembla, se vuelve luz y aparece la nueva */
function build(){const nid=nextId(),N=SHIPS[nid];Snd.open();if(!N||G.evo||pieces()<20||S.coins<N.P||locked(nid)){Snd.no();return}
  G.evoOld={ship:S.ship,lv:{...S.lv}};S.coins-=N.P;S.ship=nid;S.lv={...NOLV};S.mq=[0,0,0,0];S.df*=.5;if(!real)mjUse(1);save();G.evo=.001;Snd.evolve();buzz('evolve');$('coins').textContent=fmt(S.coins);$('ttl').textContent=N.n;$('sub').textContent=HND[S.ship].t+(TRK[S.ship]?` Y sabe hacer una acrobacia: ${lc(TRK[S.ship].n)}.`:'');show('hangar',1);$('shop').style.transform='translateY(105%)'}
function evolveStep(dt){const a=G.evo;G.evo+=dt/(a<1?1.08:.9);
  if(G.evo<1&&Math.random()<dt*40){const q=rnd(0,TAU),r=rnd(90,150);P('spark',G.x+Math.cos(q)*r,G.ry+Math.sin(q)*r,{vx:-Math.cos(q)*r*2.4,vy:-Math.sin(q)*r*2.4,r0:5,r1:2,m:.45,add:1})}
  if(a<1&&G.evo>=1){G.ry+=foot(G.evoOld)-foot({ship:S.ship,lv:S.lv});G.flash=calm?.3:.9;G.shake=calm?0:10;rings.push({x:G.x,y:G.ry,l:0});burst(G.x,G.ry,40,330,{r0:7,r1:1,m:1,add:1});confetti(G.x,G.ry-10,54,380);burst(G.x,G.ry,16,150,{s:'puff',r0:14,r1:46,m:1,a:.7});say(`¡${SH().n}!`,G.x,G.ry-86,'#ffd968',36)}
  if(G.evo>=2){G.evo=0;G.evoOld=null;$('shop').style.transform='';shop();place();const sp=$('shop');sp.classList.remove('in');void sp.offsetWidth;sp.classList.add('in');setTimeout(pend,700)}}
const MOOD=[['campo','sky','sky','space','space','deep'],['space','deep','deep','mars','mars','mars'],['space','deep','deep','mars','mars','mars'],['deep','mars','space','space','cosmos','cosmos'],['cosmos','deep','space','hielo','cosmos','cosmos'],['cosmos','hielo','deep','hielo','hielo','cosmos'],['hielo','deep','hielo','space','hielo','hielo'],['hielo','space','deep','hielo','cosmos','hielo'],['space','cosmos','deep','space','cosmos','space'],['warp','deep','warp','cosmos','warp','mars'],['warp','cosmos','warp','cosmos','cosmos','cosmos'],['warp','cosmos','warp','mars','warp','mars'],['cosmos','warp','deep','warp','cosmos','warp'],['warp','cosmos','warp','deep','warp','cosmos']];
let nxT=0,nxS='';
let hudT=0,hudA='',hudC=-1,hudH='',hudF='',hudP='';
function hud(){
  trkBtn();
  if(G.t<hudT)hudT=0;const slow_=G.t-hudT>=.048;if(slow_||!seen){hudT=G.t;const a=G.ch?chalNum():kmTxt(G.d);if(a!==hudA||!seen){hudA=a;$('alt').textContent=a;$('alt').classList.toggle('l',a.length>11)}if(G.coins!==hudC||!seen){hudC=G.coins;$('gotn').textContent=fmt(G.coins);$('got').classList.toggle('l',G.coins>=1e5)}
    const f=(G.fuel/tankS()).toFixed(3);if(f!==hudF){hudF=f;$('fuelbar').style.transform=`scaleX(${f})`;$('fuel').classList.toggle('low',f<.22)}}
  const n=hpMax(),k=G.hp+'/'+n;if(k!==hudH||!seen){hudH=k;seen='1';$('hp').innerHTML=n>8?`<i></i><b class="hn${G.hp<4?' lo':''}">${G.hp}</b><small>de ${n}</small>`:[...Array(n)].map((_,i)=>`<i class="${i<G.hp?'':'off'}"></i>`).join('')}
  const pz_=G.purse>.02?`scale(${(1+G.purse*.28).toFixed(2)})`:'';if(pz_!==hudP){hudP=pz_;$('got').style.transform=pz_}
  const z=zoneAt(Math.max(0,G.d));if(z!==G.zone){const f=G.zone<0,i=S.world*6+z;G.zone=z;if(!evHold())Snd.mood=MOOD[S.world][z];if(!f){if(S.zv[i]<2&&!G.ch&&!evHold()){S.zv[i]++;toast(W().zones[z].n,ZT[S.world][z])}Snd.zone();buzz('zone')}}   // el nombre de cada zona sale dos veces; después ya la conoces
  if(G.ch){const s=chalHud();if(s!==G.chs){G.chs=s;$('chh').textContent=s}}
  const cb=Math.min(5+fx('cmb'),G.combo);if(cb!==G.cbs){G.cbs=cb;$('combo').hidden=cb<2;$('combon').textContent='×'+cb;const e=$('combo');e.style.animation='none';void e.offsetWidth;e.style.animation='got .4s'}
  if(!G.ch&&clock-nxT>.25){nxT=clock;const w=W(),m=w.marks.find(m=>m.d>G.d+1),d=m?m.d:w.inf?0:w.goal,t=d&&!(G.ev&&isBoss(G.ev.k))?`${m?Cap(m.n):sinArt(w.n)} a ${dist(km(d)-km(G.d)).replace(DS+'0 ',' ')}`:'';if(t!==nxS){nxS=t;$('nxt').textContent=t}}
  if(G.fp>0){G.fp=Math.max(0,G.fp-.04);$('fuel').style.boxShadow=`0 0 ${G.fp*18}px ${G.fp*5}px #8ff5e6`}
  if(G.t>5&&!$('hint').hidden)$('hint').hidden=true;
}
function pause(on){if(G.mode!=='fly')on=false;if(on){misList($('pmis'));$('pmis').hidden=!!real;$('quit').textContent=G.ch?'Dejar el reto':'Terminar el vuelo y cobrar'}G.paused=on;if(on){clearTimeout(byeT.paused);$('paused').classList.remove('bye');$('paused').hidden=false}else bye('paused');Snd.muffle(on?600:9000);if(on)Snd.engine(false)}

/* ==================== pantalla completa ==================== */
const DE=document.documentElement,canFull=!!(document.fullscreenEnabled||document.webkitFullscreenEnabled),isFull=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);let leftFull=false;
async function goFull(){try{await(DE.requestFullscreen?DE.requestFullscreen({navigationUI:'hide'}):DE.webkitRequestFullscreen());try{await screen.orientation.lock('portrait')}catch(e){}return true}catch(e){return false}}
document.addEventListener('fullscreenchange',()=>{if(!isFull())leftFull=true;setTimeout(size,60)});

/* ==================== mandos ==================== */
let drag=null;const down={};
/* un dedo lleva la nave; dos toques seguidos, u otro dedo, hacen la acrobacia */
let tapT=0,tapX=0,tapY=0,downT=0;
cv.addEventListener('pointerdown',e=>{if(G.mode!=='fly'||G.paused)return;const n=performance.now();if(drag&&drag.id!==e.pointerId){trick();return}if(n-tapT<300&&Math.hypot(e.clientX-tapX,e.clientY-tapY)<70){tapT=0;trick()}downT=n;tapX=e.clientX;tapY=e.clientY;drag={id:e.pointerId,x:e.clientX,cx:e.clientX,t:G.tx};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;drag.cx=e.clientX;if(G.tk&&!libre())return;const m=shipR()+4,raw=drag.t+(e.clientX-drag.x)/K*HND[S.ship].g*(rm(3)?-1:1);G.tx=clamp(raw,m,PW-m);if(raw!==G.tx){drag.x=e.clientX;drag.t=G.tx}});
for(const t of['pointerup','pointercancel'])cv.addEventListener(t,e=>{if(drag&&drag.id===e.pointerId){const n=performance.now();if(n-downT<230&&Math.abs(e.clientX-tapX)<26)tapT=n;drag=null}});
$('trk').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();trick()});
for(const t of['touchstart','touchmove'])cv.addEventListener(t,e=>e.preventDefault(),{passive:false});
for(const t of['pointerup','click','keydown'])addEventListener(t,()=>Snd.open(),true);
addEventListener('contextmenu',e=>{if(!/TEXTAREA|INPUT/.test(e.target.tagName))e.preventDefault()});
const kset=()=>keys=((down.ArrowRight||down.d?1:0)-(down.ArrowLeft||down.a?1:0))*(rm(3)?-1:1);
/* botón «atrás» del móvil: cierra la hoja abierta o para el vuelo; solo sale del juego a la segunda */
if(self===top){addEventListener('pointerdown',()=>{if(!history.state||!history.state.fo)try{history.pushState({fo:1},'')}catch(e){}},true);
 addEventListener('popstate',()=>{const b=[...document.querySelectorAll('.sheet:not([hidden]):not(.bye)')].map(x=>x.id==='ask'?$('askr'):x.querySelector('.big')).filter(Boolean).pop();if(G.mode==='fly'&&!G.paused)pause(true);else if(b&&!G.paused)b.click();else note('Pulsa atrás otra vez para salir')})}
addEventListener('keydown',e=>{if(e.key===' '&&G.mode==='fly'){e.preventDefault();if(!e.repeat)trick()}down[e.key]=1;kset();if(e.key==='Escape'||e.key==='p')G.mode==='fly'&&pause(!G.paused)});addEventListener('keyup',e=>{down[e.key]=0;kset()});
$('go').onclick=()=>{if(canFull&&!isFull()&&!leftFull&&matchMedia('(pointer:coarse)').matches)goFull();launch()};
$('pause').onclick=()=>{Snd.tap();pause(true)};$('resume').onclick=()=>{Snd.tap();pause(false)};$('quit').onclick=()=>{Snd.tap();pause(false);G.cause='stop';G.mode='dead';finish()};$('back').onclick=()=>{Snd.tap();hangar()};$('build').onclick=()=>{const P=real?[]:mjPend().filter(i=>i<4);P.length&&S.coins>=SHIPS[nextId()].P&&!locked(nextId())?elige(P[0]):build()};$('mjb').onclick=()=>{Snd.open();const P=mjPend();if(P.length)elige(P[0])};
CATS.forEach((k,i)=>$('up-'+k).onclick=()=>S.lv[k]>=5&&!real&&mjPend().includes(i)?elige(i):buy(k));
/* mapa de la ruta */
function mapSheet(){const top=S.ww.findIndex(v=>!v),T1=top<0?NW-1:top;$('maplst').innerHTML=WORLDS.map((w,i)=>{const ok=S.ww[i]>0,open=i<=T1,b=S.wb[i];return`<button class="ds${i===S.world?' on':''}${ok?' ok':open?'':' no'}" data-i="${i}"${open?'':' disabled'}><canvas></canvas><div><b>${open?w.T:i===T1+1?w.T:'Sin descubrir'}</b><span>${ok?`Llegaste en el vuelo ${fmt(S.ww[i])}. Mejor tiempo ${secs(S.wt[i])}`:open?w.inf?(b?'Récord: '+kmTxt(b,w):'No se acaba nunca'):b?`${kmTxt(b,w)} de ${kmTxt(w.goal,w)}`:'Sin explorar':i===T1+1?`Se abre al llegar ${al(WORLDS[i-1].n)}`:''}</span>${open&&!ok&&!w.inf?`<i style="--w:${(b/w.goal*100).toFixed(1)}%"></i>`:''}</div></button>`}).join('');[...$('maplst').children].forEach((e,i)=>bodyPic(e.firstChild,i,58,i<=T1?0:'#2a4d9d'));const e=$('maplst').children[S.world];$('maplst').scrollTop=e.offsetTop-$('maplst').offsetTop-90}
$('mapb').onclick=()=>{if(G.evo)return;sheet('map',1);mapSheet()};$('mapok').onclick=()=>sheet('map',0);
$('maplst').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const i=+b.dataset.i;bye('map');Snd.open();Snd.zone();buzz('zone');if(i===S.world)return;S.world=i;save();flown=1;hangar()};
$('flob').onclick=()=>{if(!G.evo)ficha(S.ship)};
/* misiones y reto del día */
const misTxt=(s,n)=>s.done?'':s.m.x||s.goal===1&&!s.m.km?'Sin cumplir':s.m.km?`${kmTxt(n,WORLDS[0])} de ${kmTxt(s.goal,WORLDS[0])}`:`${fmt(n)} de ${fmt(s.goal)}`;
/* full: tarjeta con quién lo pide y qué dice; sin full, la lista corta del vuelo y de la pausa */
function misList(e,full){e.innerHTML=[0,1,2].map(i=>{const s=slot(i),n=misNow(i),w=WHO[s.m.k]||[0,''],T=misTxt(s,n);if(!full)return`<div class="ms${s.done?' ok':''}"><canvas></canvas><span>${s.m.t(s.goal)}</span><small>${s.done?'Hecho':T}</small></div>`;
    return`<div class="mi q${i}${s.done?' ok':''}"><canvas></canvas><div><span>${s.m.t(s.goal)}</span><q>${w[1]}</q></div><b>${s.done?'Hecho':`<span class="c"></span>${fmt(s.rew)}`}</b><u style="--w:${(n/s.goal*100).toFixed(1)}%"></u><small><em>${QN[i]}</em>${T}</small>${S.ms.r||s.done?'':`<button data-i="${i}">Cambiar</button>`}</div>`}).join('');[...e.querySelectorAll('canvas')].forEach((cn,i)=>face(cn,(WHO[slot(i).m.k]||[0])[0],full?58:34))}
let misTab=0;function misSheet(t=misTab){misTab=t;$('tme').setAttribute('aria-pressed',!t);$('tmr').setAttribute('aria-pressed',!!t);$('penc').hidden=!!t;$('pret').hidden=!t;$('tmrd').hidden=dayS().m>0&&!hayRegalo();if(t){$('mset').textContent=daily().dom?'Domingo doble':'Reto del día';retoSheet();return}misList($('mlst'),1);const r=rank(),nx=RANK[r+1],k=S.ms.dn.filter(Boolean).length;$('mset').textContent=`Encargos, tanda ${S.ms.set+1}`;$('mch').innerHTML=`<svg viewBox="0 0 60 48" width="46" height="37">${CHEST}</svg><span>${k?`${k} de 3. `:''}Cumple los tres y se abre el cofre.</span>`;
  $('mrank').innerHTML=`<div class="bar"><span>Rango: <b>${RANK[r][1]}</b></span><b>${nx?`${S.ms.set} de ${nx[0]} tandas`:'El más alto'}</b><i style="--w:${nx?((S.ms.set-RANK[r][0])/(nx[0]-RANK[r][0])*100).toFixed(1):100}%"></i></div><ul>${RANK.slice(1).map((q,i)=>`<li class="${r>i?'on':''}"><b>${q[1]}:</b> ${q[2]}</li>`).join('')}</ul>`;}
const sheet=(id,on)=>{Snd.open();Snd.tap();buzz('tap');if(!on){bye(id);return}clearTimeout(byeT[id]);$(id).classList.remove('bye');$(id).hidden=false;for(const e of $(id).querySelectorAll('.scr'))e.scrollTop=0};
for(const id of['opts','map','mis','mov','fic','crew','stats'])$(id).addEventListener('click',e=>{if(e.target===$(id)){if(id==='crew')repaintAll();sheet(id,0)}});
$('mbtn').onclick=()=>{if(G.evo||real)return;sheet('mis',1);misSheet(S.ms.dn.every(v=>!v)&&(hayRegalo()||dayS().m<1&&S.flights>4)?1:misTab)};$('misok').onclick=()=>sheet('mis',0);
$('mlst').onclick=e=>{const b=e.target.closest('button');if(!b||S.ms.r)return;const i=+b.dataset.i;newMis(i,slot(i).id);G.mp=[];S.ms.r=1;save();Snd.page();misSheet()};
$('daygo').onclick=()=>{bye('mis');chal()};$('tme').onclick=()=>{Snd.tap();misSheet(0);$('misc').scrollTop=0};$('tmr').onclick=()=>{Snd.tap();misSheet(1);$('misc').scrollTop=0};$('gifb').onclick=()=>{bye('mis');setTimeout(regalo,240)};
/* vestuario */
$('pbtn').onclick=()=>{if(G.evo)return;sheet('crew',1);pvR=[];pvK=null;prueba=null;crewT=clock;patNew=0;$('pdot').hidden=true;noteQ.length=0;$('mnote').hidden=true;crewSheet()};$('crewok').onclick=()=>{prueba=null;libQ=[];sheet('crew',0);repaintAll()};
[0,1,2,3].forEach(i=>$('ct'+i).onclick=()=>{Snd.tap();$('crs').scrollTop=0;pvR=[];crewSheet(i)});$('crs').onclick=e=>{const b=e.target.closest('button');if(b&&b.dataset.k)ponte(b.dataset.k,+b.dataset.i)};
/* cuaderno de viaje: lo alcanzado con su dato; lo demás, solo la altura */
function book(tab){['tabl','tabj','tabd','tabf'].forEach((k,i)=>$(k).setAttribute('aria-pressed',i===tab));$('salb').hidden=tab!==3;if(tab===3){$('slug').hidden=$('sjef').hidden=$('sbody').hidden=true;album();return}$('slug').hidden=tab!==0;$('sjef').hidden=tab!==1;$('sbody').hidden=tab!==2;if(tab>1)return;
  if(tab===1){$('sjef').innerHTML=BK.map((k,i)=>{const B=BOSS[k],n=S.bs[i];return`<div class="jf${n?' on':''}"><canvas></canvas><div><b>${n?B.n:'Sin vencer'}</b><span>${n?(n===1?'Una victoria':`${fmt(n)} victorias`):['Suele andar entre 1 y 3 km','Vive entre las nubes','Ronda la órbita, a más de 1000 km','Espera al final del viaje a Marte','Te espera donde más quema','No sale de Júpiter desde hace siglos','Bajo el hielo, más allá de Urano','Nada entre estrellas recién nacidas','En el centro de todo','Vuela sobre los pueblos, a unos 4 km','Patrulla la estratosfera, a más de 15 km','Teje entre los satélites','Donde llueven diamantes','Dormido cerca de los anillos de Saturno','Anda suelto por España, entre 1 y 5 km','Vigila los tejados de Europa','Da vueltas por las praderas de América','Vuela sobre el desierto a mediodía','Reina en la Antártida'][i]}</span>${n?`<p>${B.f}</p>`:''}</div></div>`}).join('');[...$('sjef').children].forEach((e,i)=>bossPic(e.firstChild,BK[i],S.bs[i]));return}
  $('slug').innerHTML=WORLDS.map((w,i)=>{const b=S.wb[i],open=!i||S.ww[i-1];if(!open)return i>1&&!S.ww[i-2]?'':`<h3>${`Camino ${al(w.n)}`}</h3><div class="lu"><i></i><b>${`Primero, llega ${al(WORLDS[i-1].n)}`}</b><span></span></div>`;return`<h3>${`Camino ${al(w.n)}`}</h3>`+[...w.marks,...(w.inf?[]:[{d:w.goal,t:w.end[0],s:w.end[1],f:w.end[2]}])].map(m=>{const on=b>=m.d;return`<div class="lu${on?' on':''}"><i></i><b>${on?m.t:'Sin descubrir'}</b><span>${m.s.split(':')[0]}</span>${on?`<p>${m.f}</p>`:''}</div>`}).join('')}).join('');
  const H3=$('slug').querySelectorAll('h3')[S.world];if(H3&&S.world)$('slug').scrollTop=H3.offsetTop-$('slug').offsetTop-6}
/* estadísticas */
const dura=t=>t<60?Math.floor(t)+' s':t<3600?Math.floor(t/60)+' min':Math.floor(t/3600)+' h '+Math.floor(t%3600/60)+' min';
$('tabl').onclick=()=>{Snd.tap();book(0)};$('tabj').onclick=()=>{Snd.tap();book(1)};$('tabd').onclick=()=>{Snd.tap();book(2)};$('tabf').onclick=()=>{Snd.tap();book(3)};
$('salb').onclick=e=>{const b=e.target.closest('.po');if(!b)return;const k=b.dataset.k,f=FOTO[k],s=b.closest('.alb').querySelector('.alf'),ig=s.dataset.k===k&&!s.hidden;for(const q of $('salb').querySelectorAll('.alf'))q.hidden=true;for(const q of $('salb').querySelectorAll('.po.sel'))q.classList.remove('sel');if(ig)return;Snd.tap();s.dataset.k=k;s.hidden=false;b.classList.add('sel');s.innerHTML=tengo(k)?`<b>${f.n}</b> ${f.f||(f.j?BOSS[f.j].f:f.mp?`Solo se deja ver en ${MAPA[f.mp].n}.`:'')}`:f.j?'La foto se hace sola al vencerlo.':f.mp?`Vuela suelto por ${MAPA[f.mp].n}. No sale en todos los vuelos.`:`Está a ${f.s}. Pasa por allí y coge la cámara.`};
$('mpb').onclick=()=>{if(G.evo)return;sheet('mapas',1);mapasHoja()};$('mpsok').onclick=()=>sheet('mapas',0);
$('mpl').onclick=e=>{const b=e.target.closest('.mpc');if(!b)return;const i=+b.dataset.i;if(!mapaOk(i)){Snd.no();buzz('no');b.classList.remove('nope');void b.offsetWidth;b.classList.add('nope');return}if(i===S.mp)return;S.mp=i;ponMapa();WX.k=-1;Snd.zone();buzz('zone');for(const q of $('mpl').children){const o=+q.dataset.i===i;q.classList.toggle('on',o);q.setAttribute('aria-pressed',o)}mapaChip();save();newSz=1;bakeQ.push(obBake())};
function stats(on){sheet('stats',on);if(!on)return;bookNew=0;$('bdot').hidden=true;book(albNew?3:0);const q=S.st,all=pos()*20+pieces(),seenM=WORLDS.reduce((a,w,i)=>a+w.marks.filter(m=>m.d<=S.wb[i]).length,0),totM=WORLDS.reduce((a,w)=>a+w.marks.length,0),nW=S.ww.filter(Boolean).length;
  [...$('sfleet').children].forEach((e,j)=>{const i=ORDER[j],has=j<=pos();e.className=has?'':'no';thumb(e.firstChild,stOf(i),[0,-9,VIEW[i]],has?0:'#2a4d9d',[52,58]);e.title=SHIPS[i].n+(has?'':', sin construir')});
  const bar=(n,v,a)=>`<div class="bar"><span>${n}</span><b>${v}</b><i style="--w:${(clamp(a,0,1)*100).toFixed(1)}%"></i></div>`;
  $('sbars').innerHTML=bar('Naves',`${pos()+1} de ${NS}`,(pos()+1)/NS)+bar('Piezas',`${all} de ${NS*20}`,all/NS/20)+bar('Destinos',`${nW} de ${NW-1}`,nW/(NW-1))+bar('Lugares alcanzados',`${seenM} de ${totM}`,seenM/totM);
  $('sgrid').innerHTML=[[`Récord hacia ${W().n}`,bestD()?kmTxt(bestD()):'Sin récord'],['Llegada a la Luna',S.ww[0]?`Vuelo ${fmt(S.ww[0])}`:'Aún no'],['Mejoras activas',fmt(S.mj.length)],['Rango',RANK[rank()][1]],['Vuelos',fmt(S.flights)],['Tiempo en el aire',dura(q.time)],['Monedas ganadas',fmt(q.coins)],['Filas completas',fmt(q.rows)],['Mejor racha',q.streak?fmt(q.streak)+(q.streak===1?' fila':' filas'):'Ninguna'],['Por los pelos',fmt(q.near)],['Golpes',fmt(q.hits)],['Encargos',fmt(S.ms.n)],['Tandas completas',fmt(S.ms.set)],['Jefes vencidos',fmt(q.boss)],['Acrobacias',fmt(q.acr)],['Peligros atravesados',fmt(q.dodge)],['Media por vuelo',S.flights>q.from?fmt(q.coins/(S.flights-q.from))+' monedas':'Sin datos']].map(([n,v])=>`<div><dt>${n}</dt><dd>${v}</dd></div>`).join('');
  $('snote').textContent=q.from?`Tiempo, monedas, filas, racha y golpes: contados desde el vuelo ${fmt(q.from+1)}.`:''}
$('sfleet').innerHTML='<span><canvas></canvas></span>'.repeat(NS);
$('stat').onclick=()=>{if(!G.evo)stats(true)};$('statsok').onclick=()=>stats(false);
/* modo de pruebas: una partida aparte con todo; nada de lo que pase aquí se guarda */
const LAB=[],evName=k=>BOSS[k]?BOSS[k].n:EVN[k][0];
WORLDS.forEach((w,i)=>{w.zones.forEach((z,j)=>LAB.push({n:z.n,w:i,d:j?w.zones[j-1].d+60:0}));const E=i===0?[['gaviota',2600],['dragon',7200],['cabezudo',7200],['gargola',7200],['tornado',7200],['escarabajo',7200],['pinguino',7200],['nube',13800],['zepelin',22500],['ovni',30500],['arana',39500]]:i===1?[['solar',12000],['belt',24000],['ovni',37000],['cometa',52000],['guarda',56500]]:w.inf?['guarda','helio','mancha','coloso','reina','kraken','ballena','abismo'].map((k,j)=>[k,4000+j*9000]):w.ev.flatMap(([a,b,...k])=>k.map(q=>[q==='nubeJ'?'mancha':q,Math.round((a+b)/2*w.goal)]));for(const[k,d]of E)LAB.push({n:evName(k),w:i,d,ev:k});if(!w.inf)LAB.push({n:`Llegada ${al(w.n)}`,w:i,d:w.goal-1500})});let labI=0;
$('labz').innerHTML=WORLDS.map((w,k)=>`<optgroup label="${`Viaje ${al(w.n)}`}">${LAB.map((z,i)=>z.w===k?`<option value="${i}">${z.n}</option>`:'').join('')}</optgroup>`).join('');
const MJLAB=()=>[['tb',2,1,1,1],['can',.5,1,1,1],['cnt',1,1,1,1],['mag',.3,1,1,1]];
const FULL=()=>({motor:5,tank:5,hull:5,mag:5});
function sandbox(on){if(G.evo||on===!!real)return;Snd.open();Snd.tap();if(on){real=S;S=fix(JSON.parse(JSON.stringify(real)));Object.assign(S,{ship:LAST,lv:FULL(),mj:MJLAB(),coins:5e6,plo:131071,eso:1023,coo:127,flights:Math.max(9,S.flights),ww:S.ww.map(v=>v||1),world:0});labI=0;$('labz').value=0}else{const m=[S.mus,S.sfx,S.vib];S=real;real=null;[S.mus,S.sfx,S.vib]=m;save()}evoKey='';bye('opts');hangar()}
$('labgo').onclick=()=>sandbox(true);$('labx').onclick=()=>sandbox(false);
$('labz').onchange=e=>{labI=+e.target.value;S.world=LAB[labI].w;hangar()};
[...$('evo').children].forEach((e,j)=>e.onclick=()=>{const i=ORDER[j];if(G.evo)return;if(!real){ficha(i);return}Snd.open();Snd.buy();buzz('tap');if(S.ship===i&&pieces()){S.lv={...NOLV};S.mj=[]}else{S.ship=i;S.lv=FULL();S.mj=MJLAB()}S.coins=5e6;evoKey='';hangar();G.pop=1});
/* ficha de la nave: cómo se conduce, qué acrobacia hace y, si es la tuya, lo que llevas elegido */
function ficha(i){const s=SHIPS[i],k=TRK[i],has=own(i),h=HND[i],bar=(n,v,b='')=>`<div class="bar"><span>${n}</span><b>${b}</b><i style="--w:${(clamp(v,.05,1)*100).toFixed(0)}%"></i></div>`,R=$('ficr');if($('fic').hidden){sheet('fic',1);R.innerHTML='<button><canvas></canvas></button>'.repeat(NS);[...R.children].forEach((e,j)=>{const id=ORDER[j];thumb(e.firstChild,stOf(id),[0,-9,VIEW[id]],own(id)?0:'#2a4d9d',[46,54]);e.setAttribute('aria-label',SHIPS[id].n);e.onclick=()=>{Snd.tap();ficha(id)}})}
  [...R.children].forEach((e,j)=>e.className=ORDER[j]===i?'on':'');const e=R.children[pos(i)];R.scrollTo({left:e.offsetLeft-R.clientWidth/2+26,behavior:'smooth'});
  thumb($('ficc'),stOf(i),[0,-9,VIEW[i]+4],has?0:'#2a4d9d',[104,120]);$('fich').textContent=s.n;$('fict').textContent=h.t;$('ficb').innerHTML=bar('Velocidad',(s.v[0]+s.v[1]*5)/600)+bar('Agilidad',Math.min(h.v,1500)/1500*.45+h.w/30*.55,h.s)+bar('Autonomía',(s.t[0]+s.t[1]*5)/124,`${Math.round(s.t[0])} a ${Math.round(s.t[0]+s.t[1]*5)} s`)+bar('Aguante',s.hp[5]/35,`${s.hp[0]} a ${s.hp[5]} golpes`)+bar('Firmeza al viento',1-h.a/1.350);
  $('fick').innerHTML=k?`<svg width="34" height="34" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${TICO[k.k]}</svg><div><b>${k.n}</b><span>${k.s} Toca dos veces la pantalla, o el botón. Nada te hace daño mientras la haces, ni durante el segundo siguiente.</span></div>`:'<div><b>Sin acrobacias</b><span>Las hacen las nueve naves más avanzadas, de la manta orbital en adelante.</span></div>';
  const L=i===S.ship&&!real?[...S.mj].sort((a,b)=>b[2]-a[2]||b[4]-a[4]):[];$('ficn').innerHTML=(L.length?`<h3>Mejoras activas</h3><ul>${L.map(q=>`<li class="r${q[4]}"><b>${MJ[q[0]].n}</b><em>${mjDur(q)}</em><span>${mjTx(q)}</span></li>`).join('')}</ul>`:'')+(i===S.ship&&trofeos()?`<p>${trofeos()===1?'Un jefe vencido':`${trofeos()} jefes distintos vencidos`}: +${trofeos()*2} % de monedas para siempre.</p>`:'')+(!has?locked(i)?`Se construye cuando llegues ${al(WORLDS[LOCK[i]].n)}. Cuesta ${fmt(s.P)}.`:`Cuesta ${fmt(s.P)}.`:'')}
$('ficok').onclick=()=>sheet('fic',0);
/* ajustes */
const CHEST='<path d="M7 13H53V24H7Z" fill="#ffe9a0"/><g id="clid"><path d="M4 20C4 8 12 4 30 4S56 8 56 20Z" fill="#c98a3a"/><path d="M4 20C4 8 12 4 30 4S56 8 56 20H48C48 12 42 9 30 9S12 12 12 20Z" fill="#e8b060"/><path d="M24 4.300H36V20H24Z" fill="#ffd23c"/></g><path d="M4 21H56V42Q56 46 52 46H8Q4 46 4 42Z" fill="#a8662a"/><path d="M4 21H56V27H4Z" fill="#7a4418"/><path d="M8 21H15V46H8ZM45 21H52V46H45Z" fill="#ffc93c"/><rect x="23" y="18" width="14" height="15" rx="4" fill="#ffd968" stroke="#b8720e" stroke-width="1.500"/><path d="M30 23.500V28" stroke="#7a4418" stroke-width="3" stroke-linecap="round"/>';
$('chsvg').innerHTML=CHEST;$('chbox').onclick=()=>giftOn?regaloAbre():chestOpen();$('chok').onclick=()=>{Snd.tap();$('chest').hidden=true;place();setTimeout(pend,300)};
/* en la aplicación de la tienda no se enseña el modo de pruebas */
const DEAPP=/^android-app:/.test(document.referrer);
const RST='Borrar partida y empezar de cero';
function opts(on){$('priv').hidden=!!window.claude||location.protocol!=='https:';$('reset').hidden=!!real;$('labgo').hidden=!!real||DEAPP;Snd.tap();buzz('tap');delete $('reset').dataset.ok;$('reset').textContent=RST;if(!on){bye('opts');return}$('opts').classList.remove('bye');clearTimeout(byeT.opts);$('opts').hidden=false;$('omus').checked=S.mus;$('osfx').checked=S.sfx;$('ovib').checked=S.vib;$('ofull').checked=isFull();$('ofull').disabled=!canFull;$('cst').textContent=enl?enlTxt():enlOk===1?'La misma partida en el móvil y en la tablet.':cloudSt===1?'Hay copia en tu cuenta de Claude.':localOK?'Guardada en este navegador.':'Este navegador no deja guardar. Llévate el código antes de cerrar.';$('movgo').hidden=!!real;$('fulln').textContent=canFull?'':'Aquí no se puede. Prueba abriéndolo en Chrome.';$('vibn').textContent=navigator.vibrate?'':'Este navegador no deja vibrar.'}
$('cfg').onclick=()=>{Snd.open();opts(true)};$('optsok').onclick=()=>opts(false);
$('olan').innerHTML=Object.keys(LGN).map(k=>`<option value="${k}">${LGN[k]}</option>`).join('');$('olan').value=LG;$('olan').onchange=e=>{const l=e.target.value;save();try{localStorage.setItem('rumbo-idioma',l)}catch(x){location.hash='l='+l}location.reload()};
$('omus').onchange=e=>{S.mus=e.target.checked;save();Snd.open();Snd.level()};$('osfx').onchange=e=>{S.sfx=e.target.checked;save();Snd.level();Snd.coin(2,0)};$('ovib').onchange=e=>{S.vib=e.target.checked;save();buzz('buy')};
$('ofull').onchange=async e=>{if(e.target.checked){leftFull=false;if(!await goFull())e.target.checked=false}else{leftFull=true;try{await(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch(_){}}};
/* llevar y traer la partida */
$('movgo').onclick=async()=>{bye('opts');sheet('mov',1);enlTx=0;enlPinta();if(enlOk!==1)enlHay().then(enlPinta);$('mvi').value='';delete $('mvt').dataset.ok;$('mvt').textContent='Traer esta partida';$('mvc').textContent='Copiar';$('enI').value='';enBt();const z=await codeOut();$('mvo').value=z;$('enWa').href=WEB+'#t='+encodeURIComponent(z)};$('movok').onclick=()=>sheet('mov',0);
$('mvc').onclick=async()=>{const t=$('mvo');t.focus();t.select();t.setSelectionRange(0,99999);let ok=false;try{await navigator.clipboard.writeText(t.value);ok=true}catch(e){try{ok=document.execCommand('copy')}catch(_){}}$('mvc').textContent=ok?'Copiado':'Mantén pulsado el texto y cópialo';if(ok){Snd.mission();buzz('mission')}};
$('mvi').oninput=()=>{delete $('mvt').dataset.ok;$('mvt').textContent='Traer esta partida'};
$('mvt').onclick=async()=>{const b=$('mvt');let o;try{o=await codeIn($('mvi').value)}catch(e){Snd.no();b.textContent=e===1?'Al texto le falta un trozo':'Eso no es una copia del juego';return}
  if(!b.dataset.ok){b.dataset.ok=1;b.textContent=`${SHIPS[o.ship].n}, vuelo ${fmt(o.flights)}. ${S.flights?'Se cambia por la de aquí. ':''}Toca otra vez`;return}
  delete b.dataset.ok;const m=[S.mus,S.sfx,S.vib];o.gen=Math.max(o.gen,S.gen+(S.flights?1:0));S=o;[S.mus,S.sfx,S.vib]=m;evoKey='';mapK=-1;crewK=-1;save();bye('mov');Snd.best();flown=1;hangar({t:'Partida traída',s:'Sigues donde lo dejaste.'})};
/* hoja de sincronizar */
let enlTx=0;const hace=t=>{const m=Math.floor((Date.now()-t)/60000);return m<1?'ahora mismo':m<60?`hace ${m} min`:m<1440?`hace ${Math.floor(m/60)} h`:`hace ${Math.floor(m/1440)} d`}, enlTxt=()=>enlE?'Sin conexión. Se sincroniza en cuanto vuelva.':enl.t?`Sincronizada ${hace(enl.t)}.`:'Sincronizando…';
const WEB='https://far-out-zeta.vercel.app/';let paT=0,paC='',paI=0;
function enlPinta(){if($('mov').hidden)return;const w=enlOk===1||!!enl,cl=!!window.claude&&!w,t=enlTx||!w&&!cl;$('enA').hidden=!w||!!enlTx;$('enB').hidden=!enl;$('enW').hidden=!cl||!!enlTx;$('mvB').hidden=!t;$('enT').hidden=!w&&!cl;$('enT').textContent=enlTx?'Volver':'Copia de seguridad en texto';$('movh').textContent=t?'Copia de seguridad':'Pasar la partida';if(enl)$('enS').textContent='Partida compartida. '+enlTxt();
  const q=Math.ceil((paT-Date.now())/1000),on=q>0;$('enC').hidden=!on;$('enC').textContent=on?paC.slice(0,3)+'-'+paC.slice(3):'';$('enCt').textContent=on?`Escríbelo en el otro aparato, en Ajustes, Pasar la partida. Vale ${q>60?Math.ceil(q/60)+' min':q+' s'} más.`:'Te doy un código corto para escribirlo en el otro aparato.';$('enN').textContent=on?'Dame otro código':'Dame un código'}
$('enT').onclick=()=>{Snd.tap();enlTx=enlTx?0:1;enlPinta()};
/* pedir un código corto: por debajo la partida queda enlazada con su código largo, y desde entonces los dos aparatos van a la par */
$('enN').onclick=async()=>{const b=$('enN');b.disabled=true;b.textContent='Un momento…';try{if(!enl){const r=crypto.getRandomValues(new Uint8Array(12));enl={c:[...r].map(v=>A32[v%32]).join(''),v:0,t:0};enlKeep()}await enlSube(1);if(enlE)throw 0;const[s,o]=await pasePide({c:enl.c});if(s!==200)throw s;paC=o.p;paT=Date.now()+o.dura*1000;clearInterval(paI);paI=setInterval(()=>{if($('mov').hidden||Date.now()>paT+1000)clearInterval(paI);enlPinta()},1000);b.disabled=false;enlPinta();Snd.mission();buzz('mission')}catch(e){b.disabled=false;enlPinta();b.textContent=e===429?'Demasiados intentos. Espera un minuto':'Sin conexión. Prueba otra vez';Snd.no()}};
const enBt=()=>{const n=limpio($('enI').value).length,b=$('enJ');delete b.dataset.ok;b.disabled=n!==6;b.classList.toggle('on',n===6);b.textContent=n===6?'Buscar la partida':'Escribe el código'};
$('enI').oninput=()=>{const e=$('enI'),v=limpio(e.value).slice(0,6);e.value=v.length>3?v.slice(0,3)+'-'+v.slice(3):v;enBt()};
let enlP=null;$('enJ').onclick=async()=>{const b=$('enJ');
  if(!b.dataset.ok){const p=limpio($('enI').value);b.textContent='Buscando…';try{const[s,o]=await pasePide({p});if(s!==200)throw s;enlP={c:o.c,...await enlUne(o.c)}}catch(e){Snd.no();b.textContent=e===404||e===400?'Ese código no existe o ha caducado':e===429?'Demasiados intentos. Espera un minuto':'Sin conexión. Prueba otra vez';return}b.dataset.ok=1;b.textContent=`${SHIPS[enlP.s.ship].n}, vuelo ${fmt(enlP.s.flights)}. Toca para seguirla aquí`;Snd.tap();return}
  enl={c:enlP.c,v:enlP.v,t:Date.now()};enlKeep();enlP.s.gen=Math.max(enlP.s.gen,S.gen);remote=enlP.s;$('enI').value='';enBt();adopt();enlD=1;enlSube(1);enlPinta();Snd.best();buzz('best');bye('mov');note('Partida traída: ya van juntas')};
$('enX').onclick=()=>{const b=$('enX');if(!b.dataset.ok){b.dataset.ok=1;b.textContent='Tu partida se queda aquí, pero deja de juntarse. Toca otra vez';return}delete b.dataset.ok;b.textContent='Dejar de compartir en este aparato';enl=null;paT=0;enlKeep();enlPinta()};
/* acceso directo del icono: mantener pulsado y «Reto del día» */
function atajo(){if(!/[?&]ir=reto\b/.test(location.search))return;const f=()=>{if(G.mode!=='hangar'||!$('title').hidden||!shut('chest')||!shut('ask')){setTimeout(f,500);return}if(!$('mbtn').hidden){sheet('mis',1);misSheet(1)}};f()}
/* partida que llega en la dirección, desde el juego de dentro de Claude: se enseña y se pide confirmación */
function enlLee(){const m=/#t=(FAROUT\.[0-9a-z]+\.[A-Za-z0-9+/=%]+)/.exec(location.hash);if(!m)return;history.replaceState(null,'',location.pathname+location.search);const f=()=>{if(G.mode!=='hangar'){setTimeout(f,400);return}sheet('mov',1);enlTx=1;enlPinta();$('mvi').value=decodeURIComponent(m[1]);$('mvt').click()};f()}
const wipe=()=>{const g=S.gen+1,m=[S.mus,S.sfx,S.vib];S=FRESH();S.gen=g;[S.mus,S.sfx,S.vib]=m;evoKey='';save()};
$('reset').onclick=e=>{const b=e.currentTarget;if(!b.dataset.ok){b.dataset.ok=1;b.textContent='¿Seguro? Se borra todo. Toca otra vez';return}delete b.dataset.ok;b.textContent=RST;wipe();bye('opts');hangar()};
$('mnew').onclick=()=>{Snd.tap();wipe();hangar()};$('mold').onclick=()=>{Snd.tap();carry();save();hangar()};
/* el vuelo en marcha se apunta cada 2 s y al salir: si el móvil cierra el navegador de golpe, no se pierde */
const IDLE=window.requestIdleCallback?f=>requestIdleCallback(f,{timeout:900}):f=>f();
let holdT=0;function hold(){if(G.mode!=='fly')return;S.pending=G.coins+bonus();S.pt=G.t;S.pa=G.top;keep()}
function away(){if(G.mode==='fly'){pause(true);hold()}if(enl&&enlD)enlSube(1);const x=Snd.ctx;if(x)x.suspend().catch(()=>{})}
document.addEventListener('visibilitychange',()=>{if(document.hidden)away();else{Snd.ctx&&Snd.open();enlBaja()}});addEventListener('pagehide',away);

/* ==================== arranque ==================== */
let newSz=0,maxD=2;Q=STEPS[lvQ][1];
/* tope de puntos que se pintan: en tablets y monitores grandes la nitidez de más no se ve y sí se paga en cada fotograma */
const PUNTOS=matchMedia('(pointer:coarse)').matches?2.9e6:(navigator.hardwareConcurrency||4)>=8?5.6e6:3.2e6;
function size(){lgB=null;const w=innerWidth||390,h=innerHeight||700;D=Math.min(maxD,devicePixelRatio||1,Math.sqrt(PUNTOS/(w*h)));K=Math.min(w/PW,h/700);Zu=clamp(Math.min(w,h*.75)/560,1,1.450);DE.style.setProperty('--z',Zu.toFixed(3));if(w>h&&h<480&&w>560&&G.mode==='fly'&&!G.paused)pause(true);H=h/K;W2=Math.max(0,(w/K-PW)/2);fitCv();newSz=1;sprites();place()}
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(size,120)});
let intro=null;if(S.pending>0){const p=S.pending;S.coins+=p;S.flights++;S.st.coins+=p;S.st.time+=S.pt;S.wb[S.world]=Math.max(S.wb[S.world],S.pa);S.pending=S.pt=S.pa=0;save();intro={t:'Vuelo cortado',s:'Se cerró el juego en pleno vuelo. Las monedas que llevabas son tuyas.',p}}
let SV=S,tS=null,tOut=0;
let lgO=0;
function titleOn(){G.mode='title';lgO=0;lgB=null;lgT=clock;ptA=[];ptN=0;tS=FRESH();Object.assign(tS,{pl:SV.pl,cA:SV.cA,cB:SV.cB,cP:SV.cP,cC:SV.cC});if(S.world)bakeQ.push(bakeReg(S.world));else for(const m of WORLDS[0].marks)if(PEAK[m.b])bakeQ.push(bakePeak(m.b));$('hangar').hidden=true;$('hud').hidden=true;$('title').hidden=false}
function begin(){if(G.mode!=='title'||tOut)return;tOut=1;lgO=clock;Snd.open();Snd.start();buzz('turbo');$('title').classList.add('go');if(canFull&&!isFull()&&!leftFull&&matchMedia('(pointer:coarse)').matches)goFull();setTimeout(()=>{$('title').hidden=true;tOut=0;ptSky=ptSun=lgR=lgS=null;ptL=[];ptA=[];ptK='';for(const k of['pt0','pt0W','pt1','pt1W']){delete SP[k];delete shipKeys[k]}hangar(intro||(fleetMsg?{t:'Flota nueva',s:fleetMsg}:null));fleetMsg='';G.flash=calm?0:.55},640)}
$('title').onclick=begin;$('title').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();begin()}};
size();titleOn();
let last=0,lastR=0,steamT=0,dtS=.0167,shN=0,shOn=0;
function frame(t){requestAnimationFrame(frame);beat(t-lastR);lastR=t;const fl=G.mode==='fly'||G.mode==='dead';if(!fl){if(t-last<10)return;if(!(shN++%12))shOn=!!document.querySelector('.sheet:not([hidden]),#chest:not([hidden])');if(shOn&&t-last<44&&!G.evo)return}else if(STEPS[lvQ][2]&&hz<9.500&&t-last<hz*1.500)return;   // en los menús, 60 imágenes por segundo bastan aunque la pantalla dé 120
    // lo primero: si algo fallase en un fotograma, el juego sigue en el siguiente
  dtR=Math.min(.1,(t-last)/1000||0);govern(t-last);if(G.mode==='hangar')relax();
  let dt=Math.min(.05,(t-last)/1000||0);last=t;if(Math.abs(dt-dtS)<.005){dtS+=(dt-dtS)*.12;dt=dtS}else dtS=dt;Snd.tick();
  if(bakeQ.length&&!G.evo)bakeTick(G.mode==='fly'?3:G.mode==='title'?4:7);
  if(G.mode==='title'){if(!dt)return;const k=SV=S;S=tS;try{titleStep(dt);titleDraw()}finally{S=k}return}
  if(G.mode==='fly'&&!G.paused&&t-holdT>3000){holdT=t;IDLE(hold)}
  if(!G.paused){if(G.slow>0){G.slow-=dt;dt*=.22}step(dt);if(G.mode==='fly'||G.mode==='dead')hud();
    if(G.mode==='hangar'&&!calm&&!S.world&&!light()&&!G.evo&&t-steamT>240){steamT=t;const s=Math.random()<.5?-1:1;P('puff',G.x+s*8,G.ry+foot()-4,{vx:s*rnd(16,46),vy:-rnd(2,12),r0:4,r1:rnd(16,26),m:1.8,a:.4})}}
  crewH=Math.max(0,crewH-dt*1.700);if(shut('crew')||newSz){if(nuevos.length)calienta(G.mode==='fly'?1:3);draw();newSz=0}preview(dt)}
requestAnimationFrame(frame);
if(document.fonts)document.fonts.ready.then(()=>place());
cloud();enlHay().then(()=>{enlBaja();enlLee();atajo()});
/*TEST*/
