/* ==================== cómo se conduce cada nave, y sus acrobacias ==================== */
/* w: nervio · z: freno (menos de 1 = se pasa de largo) · v: tope de lado · g: cuánto anda por centímetro de dedo · b, lim, r: cuánto y cómo se inclina · a: cuánto le afecta el aire · p: cuánto se balancea · s: cómo se define en una palabra */
const HND=[
  {w:6.2,z:.62,v:320,g:1.250,b:1500,lim:.26,r:5,a:1,p:.7,s:'Flotante',t:'Flota. Tarda en arrancar y se pasa un poco de largo.'},
  {w:4.9,z:1.080,v:250,g:1.150,b:1800,lim:.14,r:3,a:.75,p:0,s:'Pesado',t:'Pesa. Va despacio de lado, pero para justo donde quieres.'},
  {w:13.5,z:.46,v:640,g:1.500,b:900,lim:.42,r:16,a:.2,p:0,s:'Nervioso',t:'Nervioso. Responde de golpe y se menea al frenar.'},
  {w:18,z:.98,v:780,g:1.350,b:1000,lim:.34,r:13,a:.12,p:0,s:'Preciso',t:'Preciso. Va donde va el dedo y se queda ahí.'},
  {w:14.5,z:.82,v:1150,g:1.650,b:950,lim:.62,r:9,a:.2,p:0,s:'Planea',t:'Nada. Se tumba en las curvas y cruza la pantalla de una aletada.'},
  {w:12.5,z:.6,v:1000,g:1.450,b:1700,lim:.24,r:5,a:.1,p:0,s:'Patina',t:'Sin gravedad. Patina como sobre hielo: frena antes de llegar.'},
  {w:10,z:.8,v:460,g:1.300,b:1000,lim:.36,r:8,a:.7,p:.25,s:'Se bambolea',t:'Se bambolea con el rotor, pero gira en un palmo.'},
  {w:9,z:.66,v:660,g:1.450,b:560,lim:.8,r:7,a:.55,p:0,s:'Con inercia',t:'Se inclina mucho en las curvas. Coge impulso y luego no hay quien lo pare.'},
  {w:19,z:1.250,v:560,g:1.200,b:900,lim:.26,r:14,a:.12,p:0,s:'Sobre raíles',t:'Duro. Traza líneas rectas y no perdona un cambio de idea.'},
  {w:8.4,z:.56,v:980,g:1.550,b:1700,lim:.34,r:4,a:.9,p:0,s:'A vela',t:'La empuja la luz: coge velocidad de lado y le cuesta soltarla.'},
  {w:10,z:1.080,v:760,g:1.300,b:2400,lim:.13,r:3,a:.05,p:0,s:'Enorme',t:'Enorme. Se mueve con calma, pero nada la aparta de su sitio.'},
  {w:36,z:1.050,v:2400,g:1.700,b:5000,lim:.12,r:18,a:0,p:0,s:'Instantánea',t:'Instantánea. Casi se teletransporta debajo del dedo.'},
  {w:8.8,z:.62,v:440,g:1.350,b:640,lim:.66,r:6,a:1.150,p:1,s:'Péndulo',t:'Se balancea como un péndulo. Hay que girar con todo el cuerpo.'},
  {w:16.5,z:.9,v:900,g:1.450,b:760,lim:.66,r:12,a:.3,p:0,s:'Afilado',t:'Afilado. Cuanto más corre, mejor gira.'},
  {w:9.4,z:1.050,v:560,g:1.250,b:1500,lim:.22,r:6,a:.25,p:0,s:'Camión con alas',t:'Un camión con alas. Anticípate y no hará falta frenar.'},
  {w:12.500,z:1.150,v:640,g:1.300,b:2600,lim:.12,r:5,a:.06,p:0,s:'Tozudo',t:'Tozudo. Fue hecho para tirar de cosas mucho más grandes.'},
  {w:10.5,z:.72,v:900,g:1.450,b:1500,lim:.34,r:5,a:.08,p:.55,s:'A latidos',t:'Nada a latidos: un empujón y se deja llevar. Los tentáculos van detrás, a su aire.'},
  {w:23,z:.84,v:1500,g:1.550,b:1300,lim:.42,r:10,a:.05,p:0,s:'Vuela sola',t:'Está viva. Piensas en un sitio y ya está girando hacia él.'},
  {w:6.8,z:.48,v:380,g:1.300,b:1000,lim:.44,r:4.500,a:1.300,p:1.150,s:'Se columpia',t:'Se columpia. Un toque suave basta; un volantazo te deja colgando.'},
  {w:22,z:.72,v:880,g:1.550,b:800,lim:.56,r:15,a:.6,p:0,s:'Eléctrica',t:'Eléctrica. Pequeña y rapidísima: se cuela por donde no cabe nadie.'},
  {w:27,z:1.350,v:1700,g:1.600,b:-2600,lim:.2,r:14,a:0,p:0,s:'Sin inercia',t:'Sin inercia. Se para en seco y se inclina al revés que las demás.'},
  {w:11,z:.7,v:400,g:1.350,b:900,lim:.34,r:9,a:.9,p:.2,s:'Tiembla',t:'Tiembla entera. Ligera y fácil de llevar mientras dure la espuma.'},
  {w:9.6,z:.86,v:560,g:1.400,b:640,lim:.7,r:8,a:.7,p:.1,s:'Dócil',t:'Dócil. Se inclina con ganas y perdona casi todo, pero el viento la zarandea.'},
  {w:7.8,z:.92,v:520,g:1.350,b:820,lim:.5,r:6,a:.45,p:0,s:'Marinero',t:'Marinero. Con tanto casco le cuesta girar, y a cambio no se bambolea.'},
  {w:14,z:.74,v:860,g:1.500,b:520,lim:.95,r:11,a:.35,p:0,s:'Acrobático',t:'Acrobático. Se tumba del todo en las curvas y sale disparado.'},
  {w:12,z:1.100,v:760,g:1.300,b:1300,lim:.34,r:8,a:.18,p:0,s:'Elegante',t:'Elegante. Traza curvas largas y se queda donde lo dejas.'}];
const ease=t=>t<.5?2*t*t:1-(2-2*t)**2/2;
const trickCd=()=>TRK[S.ship].cd*(1-.04*Math.min(5,S.lv.motor))*(perk(4)?.75:1)*(1-fx('cd'));
/* peligro de estar en x en el próximo medio segundo: lo usa el salto para elegir hueco */
function risk(x){let r=evDanger(x)?9:0;for(const e of G.ents){if(!T[e.k])continue;const dd=e.d-G.d;if(dd<-90||dd>260)continue;const t=Math.max(0,dd)/Math.max(120,(e.fr?G.v:G.sv||G.v)-e.vd),q=Math.abs(e.x+e.vx*t-x)-T[e.k].r*(e.z||1)-shipR();if(q<14)r+=2-Math.max(0,dd)/200}return r}
/* movimiento lateral. El aire (G.af) empuja con fuerza, y cada nave lo nota según su peso */
function steer(dt){const h=HND[S.ship],lt=su(11),w=h.w*(lt?1.400:1)*(1+fx('steer')),z=lt?Math.max(1,h.z):h.z,v=h.v*(lt?1.500:1)*(1+fx('steer')*.6),m=shipR()+4;if(G.tk&&!libre())return;const vx0=G.vx,af=G.af||0;
  for(let i=0;i<2;i++){const q=dt/2;G.vx+=(w*w*(G.tx-G.x)-2*z*w*G.vx+af*w*2)*q;G.vx=clamp(G.vx,-v,v);G.x+=G.vx*q}
  if(G.x<m){G.x=m;G.vx=Math.max(0,G.vx)}else if(G.x>PW-m){G.x=PW-m;G.vx=Math.min(0,G.vx)}
  /* lo que cuelga se balancea: un péndulo de verdad, empujado por los acelerones y por el viento */
  G.pn=G.pn||0;G.pv=G.pv||0;if(h.p){const hp_=h.p,ax=clamp((G.vx-vx0)/Math.max(dt,.004),-2600,2600);G.pv+=(-20*G.pn-2.200*G.pv+ax*.0042*hp_+af*.03*hp_)*dt;G.pn=clamp(G.pn+G.pv*dt,-.6,.6)}else G.pn=G.pv=0;
  const s=S.ship,sway=s===0?Math.sin(clock*1.7)*.04:s===1?Math.sin(clock*1.3)*.025:s===2?Math.sin(clock*27)*.014+Math.sin(clock*5)*.02:s===4?Math.sin(clock*2.1)*.03:s===5?Math.sin(clock*.9)*.03:s===6?Math.sin(clock*13)*.018+Math.sin(clock*2.3)*.03:s===7?Math.sin(clock*2)*.03:s===9?Math.sin(clock*1.1)*.05:s===12?Math.sin(clock*1.9)*.04:s===17?Math.sin(clock*1.3)*.03:s===18?Math.sin(clock*1.45)*.05:s===19?Math.sin(clock*19)*.012+Math.sin(clock*3.1)*.025:s===20?Math.sin(clock*2.6)*.03:s===16?Math.sin(clock*1.200)*.04:0;
  G.tilt=lerp(G.tilt,clamp(G.vx/h.b,-h.lim,h.lim)+sway+G.pn*.9+clamp(af*.0011,-.16,.16),1-Math.exp(-dt*h.r))}
let trkK='',trkQ='';
function trkBtn(){const b=$('trk'),k=TRK[S.ship];if(!k||G.mode!=='fly'){if(!b.hidden)b.hidden=true;return}if(b.hidden){b.hidden=false;trkQ=''}if(trkK!==S.ship){trkK=S.ship;$('trki').innerHTML=TICO[k.k];b.setAttribute('aria-label',k.n)}const f=G.tc>0?1-G.tc/(G.tc0||1):1;const q=f>=1&&!G.tk?'on':Math.floor(f*50)*2+'%';if(q!==trkQ){trkQ=q;b.style.setProperty('--f',q==='on'?'100%':q);b.classList.toggle('on',q==='on')};if(G.tno){G.tno=0;b.style.animation='none';void b.offsetWidth;b.style.animation='nope .3s'}}
