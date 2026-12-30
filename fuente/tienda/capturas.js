// Capturas para la tienda, con una partida de muestra (nada de datos de nadie).
// node tienda/capturas.js <idioma> <ancho css> <alto css> <escala> <carpeta> [n,n,...]
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
const [LOC='es-ES',w='432',h='768',k='2.5',out='pruebas/salida/cap',only='']=process.argv.slice(2);
const E=[
 ['taller',{ship:2,lv:[3,4,2,3],world:0,coins:4860,fl:31,pl:0,h:0,t:0}],
 ['globos',{ship:7,lv:[4,3,4,3],world:0,d:2500,fl:52,h:0,t:0,run:4.2}],
 ['turbo',{ship:24,lv:[5,5,4,4],world:0,d:9200,fl:70,h:1,t:0,run:2.6,tb:3}],
 ['jefe',{ship:3,lv:[4,4,5,4],world:0,d:6200,fl:80,h:1,t:0,boss:'dragon',run:3.6,atk:'aliento'}],
 ['cartas',{ship:2,lv:[5,4,2,3],world:0,coins:4860,fl:31,h:2,t:0,cartas:0}],
 ['saturno',{ship:9,lv:[4,5,5,4],world:4,d:98000,fl:120,run:3.6}],
 ['abismo',{ship:16,lv:[5,5,5,5],world:11,d:150000,fl:190,boss:'abismo',run:3.4,atk:'rocas'}],
 ['pilotos',{ship:8,lv:[4,4,4,4],world:0,coins:15200,fl:90,h:0,t:0,hoja:'pbtn'}]];
(async()=>{fs.mkdirSync(out,{recursive:true});const b=await chromium.launch({channel:'chrome',args:['--no-sandbox']});const x=await b.newContext({locale:LOC,viewport:{width:+w,height:+h},deviceScaleFactor:+k});
for(const[i,[n,o]]of E.entries()){if(only&&!only.split(',').includes(String(i)))continue;const p=await x.newPage();p.on('pageerror',e=>console.log('ERR',n,e.message));await p.goto('file://'+path.resolve(__dirname,process.env.JUEGO||'../test.html'));await p.addStyleTag({content:'#toast,#mnote{display:none!important}'});await p.waitForTimeout(900);
 await p.evaluate(o=>{const {G}=T_;E_('maxD=3;lvQ=0;RS=1;Q=2;gOff=1;size();sleighDraw=()=>{}');document.getElementById('title').hidden=true;const S=T_.S;Object.assign(S,{ship:o.ship,world:o.world,flights:o.fl,coins:o.coins||2300,mj:[['tb',1.4,0,6,1],['mag',.25,1,1,0]]});S.lv={motor:o.lv[0],tank:o.lv[1],hull:o.lv[2],mag:o.lv[3]};S.rgd=E_('dkey()');S.ww=S.ww.map((v,i)=>i<o.world?1:0);S.wb=S.wb.map((v,i)=>i<o.world?T_.WORLDS[i].goal:i===o.world?(o.d||7400)*1.12:0);S.bs=S.bs.map((v,i)=>i<4?2:0);S.co=1;
  if(o.cartas!==undefined)S.mq=[0,0,0,0];T_.WX={h:o.h||0,t:0,s:0,w:0,hue:0};G.mode='hangar';T_.hangar();T_.WX={h:o.h||0,t:0,s:0,w:0,hue:0}},o);
 await p.waitForTimeout(700);
 if(o.d){await p.evaluate(o=>{const {G}=T_;T_.launch();T_.WX={h:o.h||0,t:0,s:0,w:0,hue:0};G.tb=0;G.d=G.top=o.d;G.v=E_('vmax()')*.9;G.sv=E_('scr(G.v)');G.t=20;G.ents=[];G.nSec=o.d+260;G.nCan=o.d+900;G.nTb=9e9;G.nPu=9e9;G.nSu=9e9;G.plT=9e9;G.evq=[];G.coins=1240;G.hp=E_('hpMax()');G.fuel=E_('tankS()')*.72;if(o.boss)G.evq=[{d:o.d+5,k:o.boss}];if(o.tb)setTimeout(()=>G.tb=o.tb,900);
   // un piloto automático sencillo para que la captura sea una jugada real
   window.__b=setInterval(()=>{let best=-1e9,bx=G.x;for(let x=30;x<=360;x+=10){let s=-Math.abs(x-G.x)*.08;if(T_.evDanger(x))s-=500;for(const e of G.ents){const dd=e.d-G.d;if(dd<-50||dd>430)continue;const q=Math.abs(e.x-x),n=1-Math.max(0,dd)/430;if(e.k==='coin'||e.k==='big'){if(q<26)s+=9*n}else if(T_.T[e.k]&&q<78)s-=230*n}if(s>best){best=s;bx=x}}G.tx=bx;G.inv=0;G.hp=E_('hpMax()')},120)},o);
  if(o.atk){await p.waitForTimeout(1500);await p.evaluate(a=>{const e=T_.G.ev;if(!e)return;e.bm=[];e.wl=[];e.tm=[];e.q=a;e.last=a;T_.ATK[a](e,1)},o.atk)}
  await p.waitForTimeout(o.run*1000)}
 if(o.cartas!==undefined){await p.click('#up-motor');await p.waitForTimeout(700);await p.click('#askl .op:nth-child(1)');await p.waitForTimeout(400)}
 if(o.hoja){await p.click('#'+o.hoja);await p.waitForTimeout(900)}
 await p.screenshot({path:`${out}/${i+1}-${n}.png`});await p.close()}
await b.close()})()
