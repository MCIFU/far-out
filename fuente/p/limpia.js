/* ==================== naves aligeradas: cada mejora cambia una sola parte de la nave, en vez de colgarle cosas ==================== */
/* un imán por nave, que crece y cambia de color: rojo, dorado y al final eléctrico */
const iman=(g,x,y,a,rot=0)=>{if(!a)return;const z=[0,.66,.82,.96,1.040,1.120][a],C=a>=5?['#d8f8ff','#3ab8f0','#10508a']:a>=4?MT.gold:MT.red;g.save();g.translate(x,y);g.rotate(rot);g.scale(z,z);pa(g,'M-9 7V-1A9 9 0 0 1 9 -1V7H4V-1A4 4 0 0 0 -4 -1V7Z',lg(g,-9,0,9,0,...C));rr(g,-9,4,5,4.500,.6,'#ffffff');rr(g,4,4,5,4.500,.6,'#ffffff');ln(g,'M-7 -1.500A7 7 0 0 1 -1 -7.300','#ffffffc0',1.300);if(a>=3)rr(g,-2,-11.500,4,4,1,'#8794b8');g.restore()};
const colg=(g,x,y0,y,a)=>{if(!a)return;ln(g,`M${x} ${y0}V${y-6}`,'#1d2544',2.600);ln(g,`M${x} ${y0}V${y-4}`,'#dfe7f3',1.200);iman(g,x,y,a)};
const elec=(x,y)=>(g,{mag:a})=>{if(a>=5)ondas(g,x,y,8,'#8ff5e6',18)};

/* ---------- 2 · cohete casero ---------- */
const bbL=t=>[0,12,12,24,24,30][t]||0;
DRAW[2]=(g,{motor:m,tank:t,hull:h,mag:a})=>{const ex=bbL(t),top=-25-ex/2,bot=23+ex/2;g.save();g.scale(1.100,1.100);
  /* aletas: tablones, y luego tablas de surf a juego */
  for(const s of[-1,1]){g.save();g.translate(s*13,bot-9);g.rotate(s*-.5);if(h>=2){el(g,s*8,7,7.500,21,'#1a3a6a',s*.12);el(g,s*8,7,6.200,19.400,lg(g,0,-14,0,24,'#8ae8ff','#2a8ad0'),s*.12);ln(g,`M${s*8} -9V24`,'#fff',1.700)}else{wood(g,s<0?-12:0,-10,12,30);bolts(g,[[s*6,-6],[s*6,0]],1.100)}g.restore()}
  if(m>=3)for(const s of[-1,1]){const x=s*(m>=4?20.500:19.500),w=m>=4?12:10,L=m>=4?32:27,y=bot-L+2;tub(g,x,y,w,L,4.500,m>=5?'steel':'red');rr(g,x-2.200,y-5,4.400,6,1,'#1d2544');rr(g,x-w*.42,y+L*.38,w*.84,8,1,m>=5?'#e0382c':'#fff4dc')}
  if(m>=1)bell(g,0,bot,m>=2?13:10,m>=2?15:10,m>=5?'steel':'cop');else pa(g,`M-9.500 ${bot}H9.500L7.500 ${bot+9}H-7.500Z`,TN(g,0,9.500,'drk'));
  /* cuerpo de bidones: más largo con cada uno, y todos del mismo juego de colores */
  const drum=(y,hh,k)=>{rr(g,-14.500,y,29,hh,2.500,TN(g,0,14.500,k));for(const q of[.04,.96]){ln(g,`M-14.500 ${y+hh*q}H14.500`,'#0006',1.700);ln(g,`M-14 ${y+hh*q+1.400}H14`,'#ffffff40',.8)}rr(g,-10,y+3,3,hh-6,1.500,'#ffffff60')},cr=t>=5,k1=cr?'steel':'rust',n=t>=3?3:t>=1?2:1,p=(bot-top-34)/n;drum(top,34,k1);
  for(let i=0;i<n;i++)drum(top+34+i*p,p,cr?(i===n-1?'red':'steel'):t>=2?['blu','yel','blu'][i]:['grn','blu'][i]);if(t>=4&&!cr)rr(g,-14.500,bot-7,29,3,0,'#fff4dc');
  if(h>=1&&h<3){g.save();g.translate(-3,bot-8);for(const r of[.7,-.7]){g.save();g.rotate(r);rr(g,-9,-2,18,4,.6,'#dfe7f3');g.restore()}g.restore()}if(h>=3)for(const y of[top+4,top+30])bolts(g,[[-11,y],[-5.500,y],[0,y],[5.500,y],[11,y]],1.200,'#2b3454');
  const wy=top+17;if(h>=5){win(g,0,wy,9.600,'steel',.74)}else{el(g,0,wy,9.800,9.800,h>=3?'#48527a':'#3a1c0c');el(g,0,wy,8.200,8.200,'#10244f');clip(g,disc(0,wy,8.200),()=>{pilot(g,0,wy+1.800,6.300);el(g,-3.400,wy-4.400,3.800,1.700,'#ffffff70',-.5)})}
  if(h>=4){pa(g,`M-16 ${top+1}V${top-9}Q-16 ${top-16} -8 ${top-16}H8Q16 ${top-16} 16 ${top-9}V${top+1}Z`,steel(g,0,16));rr(g,-18,top-2,36,4,1.800,TN(g,0,18,'drk'));rr(g,-3.500,top-20,7,5,1.800,'#e0382c');rr(g,-11,top-12,3,8,1.500,'#fff')}
  else{pa(g,`M-11.500 ${top}L-2 ${top-24}Q0 ${top-26} 2 ${top-24}L11.500 ${top}Z`,TN(g,0,11.500,'org'));pa(g,`M-8.300 ${top-8}L-5.700 ${top-14.500}H5.700L8.300 ${top-8}Z`,'#fff');rr(g,-16,top-2,32,4,1.200,TN(g,0,16,'org'))}
  iman(g,0,top+41,a);g.restore()};
MOV[2]={n:({motor:m,tank:t})=>{const k=1.100,b=(23+bbL(t)/2)*k,o=[[0,b+(m>=2?15:m>=1?10:9)*k,m>=2?9.500:m>=1?8:6.500,28+m*5,'or']];if(m>=3)for(const s of[-1,1])o.push([s*(m>=4?20.500:19.500)*k,b+3,m>=4?4:3,15+(m-3)*4,m>=5?'or':'wh']);return o},f:(g,l)=>elec(0,(-25-bbL(l.tank)/2+41)*1.100)(g,l)};

/* ---------- 21 · caja de cartón: una caja, una botella y un imán. Nada más ---------- */
const CJ=t=>({w:[19,20.500,21.500,23,24.500,26][t],b:[27,29,31,34,36,38][t]}), CBO=[[13,25],[15,28],[17,30],[17,30],[19.500,32],[21.500,33]];
DRAW[21]=(g,{motor:m,tank:t,hull:h,mag:a})=>{const B=garb(),{w,b}=CJ(t),red=h>=3,fin=h>=5,C=fin?['#ffffff','#b9c6dc','#5a6890']:red?MT.red:MT.card,[bw,bl]=CBO[m];
  soda(g,0,b-4,bw,bl,'rust',m>=5?'#2f68dc':'#e0382c',m>=3);
  pa(g,`M${1-w} -7L-15 -12H15L${w-1} -7V8H${1-w}Z`,'#5e3c1c');rr(g,-9,-12,18,16,5,lg(g,-9,0,9,0,...B.t));pilot(g,0,-22,10.500);
  if(h>=2){pa(g,'M-12.500 -26Q-12.500 -39.500 0 -39.500Q12.500 -39.500 12.500 -26Q0 -30.500 -12.500 -26Z',lg(g,-10,-39,10,-26,'#ffffff','#b8c6de','#5a6a94'));for(const[x,y]of[[-7,-32],[-2.500,-35.500],[-2.500,-31.500],[2.500,-35.500],[2.500,-31.500],[7,-32]])el(g,x,y,1.050,1.050,'#1d2544');ln(g,'M-13 -26Q0 -31 13 -26','#64759b',2.200)}
  mir(g,()=>{pa(g,`M${w} -7L${w+10} -14L${w+12} -7.500L${w} 1Z`,lg(g,w,-10,w+13,-8,C[1],C[0]));ln(g,`M${w+10} -14L${w+12} -7.500`,'#ffffffa0',1.200)});
  rr(g,-w,-7,w*2,b+7,2.500,tone(g,0,w,...C));clip(g,`M${-w} -7H${w}V${b}H${-w}Z`,()=>{rr(g,-w,b-4,w*2,5,0,'#2a10102e');
    if(fin)for(const[x,y,q]of[[-.7,.1,.3],[-.2,.62,.34],[.55,.2,.26],[.3,.8,.3],[-.75,.75,.2]])pa(g,`M${w*x} ${b*y}l${w*q} ${-5}l${w*.1} 9Z`,'#ffffff70');
    if(t>=3)ln(g,`M${-w} ${(b-7)/2+4}H${w}`,'#00000038',1.600);
    if(h>=1&&!red)rr(g,-w,b-13,w*2,5.500,0,'#e9c98cc0');if(h>=4)rr(g,-w,b-12,w*2,6,0,fin?'#e0382c':'#fff4dc');ln(g,`M${-w} -4.500H${w}`,'#ffffff80',1.200)});
  if(!a&&!red)ln(g,'M-5 17V6M-9 10L-5 5.500L-1 10M6 17V6M2 10L6 5.500L10 10','#7a3a1c',2);
  if(a){if(red)el(g,0,8,13.500,13.500,'#22306a');g.save();g.translate(0,8);g.scale(1.250,1.250);iman(g,0,0,a);g.restore()}
  for(const s of[-1,1]){el(g,s*14,-7.500,3.600,3,B.h);el(g,s*14-1,-8.500,1.200,.8,'#ffffff90')}};
MOV[21]={n:({motor:m,tank:t})=>[[0,CJ(t).b-4+CBO[m][1]+(m>=3?5:0),CBO[m][0]*.3+(m>=3?.8:0),18+m*5,'sp']],f:(g,l,on)=>{if(on>0&&!calm)for(let i=0;i<6;i++){const q=(clock*2.200+i/6)%1,s=i%2?1:-1;g.globalAlpha=(1-q)*.7;el(g,s*(3+i*1.200+q*11),62+l.tank*2+q*26,1+q*2.200,1+q*2.200,'#fff6e4')}g.globalAlpha=1;elec(0,8)(g,l)}};

/* ---------- 18 · silla con globos: el motor son cuántos globos lleva, y el helio, lo hinchados que van ---------- */
const RAC=[[0,-65,'yel',0],[-19,-56,'blu',1],[19,-56,'teal',2],[-29,-37,'org',3],[29,-37,'vio',4],[-11,-41,'red',0],[11,-43,'wht',0]];
DRAW[18]=(g,{motor:m,tank:t,hull:h,mag:a})=>{const B=garb(),L=RAC.filter((q,i)=>m>=q[3]&&!(m>=5&&i>4)),r=12.400+t*.7,big=h>=3,K=h>=5?'wht':'blu',D=MT[K];
  for(const[x,y]of L)ln(g,`M${x} ${y+r}Q${x*.5} ${lerp(y+r,8,.6)} ${x<0?-9:x>0?9:0} 9`,'#eef2fac0',1);
  L.forEach(([x,y,k],i)=>globito(g,x,y,r,t>=5&&i%2?'sil':k));if(m>=5){ln(g,'M0 -20V6','#eef2fac0',1);globito(g,0,-43,r*1.300,'red');g.save();g.translate(0,-44);pa(g,STAR5(r*.62),'#fff4dc');g.restore()}
  if(big){for(const s of[-1,1])rr(g,s*13-2,49,4,6.500,1.200,'#6a3f14');rr(g,-17,8,34,36,11,TN(g,0,17,K));rr(g,-13,12,26,25,8,lg(g,-12,13,12,37,D[0],D[1]));if(h>=4){g.strokeStyle='#ffc93c';g.lineWidth=1.700;g.beginPath();g.roundRect(-16,9,32,34,10);g.stroke()}rr(g,-17,39,34,12,4.500,lg(g,0,39,0,51,D[0],D[2]))}
  else{for(const s of[-1,1]){rr(g,s*11.500-1.700,8,3.400,47,1.500,TN(g,s*11.500,1.700,'wood'));}for(const y of[10,17,24])rr(g,-11,y,22,3.600,1.600,TN(g,0,11,'wood'));rr(g,-14,37,28,5,2,TN(g,0,14,'wood'));if(h>=1)rr(g,-13,34.500,26,4.500,2.200,'#e0382c')}
  /* piloto, con una mano en cada cuerda */
  pa(g,'M-7.500 23Q0 20.500 7.500 23L8.600 38H-8.600Z',lg(g,-8,22,8,38,...B.t));for(const s of[-1,1]){rr(g,s*4.200-3.600,35,7.200,8,3.200,lg(g,0,35,0,43,...B.l));rr(g,s*4.600-2.700,41,5.400,11,2.200,lg(g,-6,0,6,0,...B.l));rr(g,s*4.600+(s<0?-4.600:-2.800),50.500,7.400,4.400,2.100,B.s);ln(g,`M${s*7} 25Q${s*14} 21 ${s*9.500} 9`,B.t[1]||B.t[0],4.400);el(g,s*9.300,8,2.700,2.700,B.h)}
  pilot(g,0,15,7);if(h>=2){pa(g,'M-8 11Q-8 3.500 0 3.500Q8 3.500 8 11Q0 7.800 -8 11Z',lg(g,-7,4,7,12,'#fff','#c3cfe4','#6a7aa8'));for(const x of[-4,0,4])ln(g,`M${x} 4.600V8`,'#1d2f7a',1.500)}
  colg(g,0,big?51:42,63,a)};
MOV[18]={f:elec(0,64)};

/* ---------- 12 · paramotor: la hélice gira de verdad, y cada motor la hace girar más deprisa ---------- */
const sailP=t=>{const n=t>=3?11:9,rx=t>=3?70:62,A=i=>Math.PI*(1.110+.78*i/n);return[n,(i,q)=>[Math.cos(A(i))*rx*q,-26+Math.sin(A(i))*60*(q>1?1.020:q)]]}, FR=m=>m>=1?37:33;
/* el ángulo se va sumando, para que no dé saltos cuando cambia la velocidad */
let fanA=0,fanT=0;const fanV=(m,on)=>(6+m*4.200)*(on>0?1:.5);
function fan(g,x,y,m,on){const r=FR(m)-2.500,d=clock-fanT,w=fanV(m,on),n=m>=3?3:2,col=m>=5?['#2a3252','#0c1024','#ff5b4a']:['#e0a060','#8a4c1c','#ffd968'],a0=g.globalAlpha;fanT=clock;if(d>0&&d<.2)fanA=(fanA+d*w)%(TAU*60);
  g.save();g.translate(x,y);g.globalAlpha=a0*(.12+m*.03);el(g,0,0,r,r,'#eaf4ff');for(let k=calm?0:3;k>=0;k--){g.save();g.rotate(fanA-k*w*.0125);g.globalAlpha=a0*[1,.36,.2,.1][k];for(let i=0;i<n;i++){g.rotate(TAU/n);if(!k)pa(g,`M-3.400 0Q-9.600 ${-r*.6} -4 ${-r}H3Q8 ${-r*.55} 3.400 0Z`,'#101538');pa(g,`M-2.300 0Q-8.200 ${-r*.6} -3.100 ${-r+1.100}H2.200Q6.600 ${-r*.55} 2.300 0Z`,k?col[0]:lg(g,-5,0,4,0,col[0],col[1]));pa(g,`M-5 ${-r+8}L-3.100 ${-r+1.100}H2.200L4.200 ${-r+8}Z`,col[2])}g.restore()}g.globalAlpha=a0;g.restore()}
DRAW[12]=(g,{motor:m,tank:t,hull:h,mag:a})=>{const B=garb(),[n,P]=sailP(t),R=FR(m),kc=h>=5?['#8a5a08','#ffd04a']:h>=4?['#2a3252','#ffffff']:['#2a3252','#9aabcc'];
  for(let i=0;i<n;i++){const o0=P(i,1),o1=P(i+1,1),oc=P(i+.5,1.100),i0=P(i,.7),i1=P(i+1,.7),ic=P(i+.5,.74),k=i%3===1?'cream':i%3===2?'org':'red',C=MT[k];
    pa(g,`M${o0[0]} ${o0[1]}Q${oc[0]} ${oc[1]} ${o1[0]} ${o1[1]}L${i1[0]} ${i1[1]}Q${ic[0]} ${ic[1]} ${i0[0]} ${i0[1]}Z`,lg(g,oc[0],oc[1],ic[0],ic[1],[0,C[0]],[.45,C[1]],[1,C[2]]));const h0=P(i+.24,.99),h1=P(i+.7,1),hc=P(i+.45,1.040);ln(g,`M${h0[0]} ${h0[1]}Q${hc[0]} ${hc[1]} ${h1[0]} ${h1[1]}`,'#ffffffa0',1.700)}
  if(t>=5)for(const s of[-1,1]){const[x,y]=P(s<0?0:n,.92);pa(g,`M${x-s*3} ${y-9}Q${x+s*5} ${y} ${x+s*3} ${y+15}L${x-s*4} ${y+8}Z`,slab(g,x-6,y-8,x+6,y+14,'blu'))}
  /* aro y motor: el hueco queda libre para que se vea girar la hélice */
  for(const[w,q]of[[5.400,kc[0]],[3,kc[1]]]){g.strokeStyle=q;g.lineWidth=w;g.beginPath();g.arc(0,20,R,0,TAU);g.stroke()}
  rr(g,-9.500,9,19,21,5,TN(g,0,9.500,m>=4?'red':'drk'));
  if(t){const w=[0,17,21,21,26,26][t],q=[0,7.500,9,9,11,11][t];rr(g,-w/2,37,w,q,q*.42,TN(g,0,w/2,t>=4?'steel':'org'));rr(g,-2.500,35.500,5,3,1,'#1d2544')}
  if(h>=2)rr(g,-11,14,22,25,7,TN(g,0,11,'blu'));
  pa(g,'M-7.600 15Q0 12.500 7.600 15L8.400 33H-8.400Z',lg(g,-8,14,8,33,...B.t));for(const s of[-1,1]){ln(g,`M${s*4.500} 33Q${s*7} 40 ${s*5.500} 47`,B.l[1]||B.l[0],6.200);rr(g,s*6+(s<0?-4.800:-2.600),45.500,7.600,4.600,2.200,B.s);ln(g,`M${s*7.500} 6V19`,'#1d2544',2);ln(g,`M${s*7} 18Q${s*14} 13 ${s*10.500} 5`,B.t[1]||B.t[0],4.800);el(g,s*10.300,4.500,2.600,2.600,B.h);ln(g,`M${s*6} 16L${s*5} 32`,'#ffc21f',2.200)}
  pilot(g,0,6,8);if(h>=1){pa(g,'M-9.400 1.500Q-9.400 -7.500 0 -7.500Q9.400 -7.500 9.400 1.500Q0 -2.500 -9.400 1.500Z',lg(g,-8,-7,8,2,'#ffec8a','#ffc21f','#a86a04'));ln(g,'M-1.500 -7V-2M1.500 -7V-2','#1d2544',1.300)}
  colg(g,0,20+R,20+R+13,a)};
MOV[12]={b:(g,{motor:m,tank:t,hull:h},on)=>{const[n,P]=sailP(t);for(let i=0;i<=n;i+=h>=3?1:2)for(const q of[.95,.74]){const[x,y]=P(i,q);ln(g,`M${x} ${y}L${x<0?-9:9} 8`,h>=3?'#fff4dc':'#e8f0fa',h>=3?1:.8)}fan(g,0,20,m,on);const R=FR(m);for(const e of[.52,2.620,3.660,5.760])ln(g,`M0 20L${Math.cos(e)*R} ${20+Math.sin(e)*R}`,h>=5?'#ffd04a':'#c3cfe4',1)},f:(g,l)=>elec(0,21+FR(l.motor)+13)(g,l)};

/* ---------- 0 · globo ---------- */
const GQ=[-1,-.93,-.72,-.4,0,.4,.72,.93,1], ENV='M0 -52C24 -52 37 -37 37 -19C37 -1 22 12 9 27L-9 27C-22 12 -37 -1 -37 -19C-37 -37 -24 -52 0 -52Z', gK=t=>.92+t*.045;
const gore=(a,b)=>`M0 -52C${24*b} -52 ${37*b} -37 ${37*b} -19C${37*b} -1 ${22*b} 12 ${9*b} 27L${9*a} 27C${22*a} 12 ${37*a} -1 ${37*a} -19C${37*a} -37 ${24*a} -52 0 -52Z`;
const TELA=[['cream','lin'],['cream','lin'],['cream','lin'],['red','cream'],['red','cream'],['ros','org','yel','cream']];MT.lin=['#f6dcae','#e3b97a','#94683a'];MT.ros=['#ff7a8a','#d8264a','#6e0a2a'];
DRAW[0]=(g,{motor:m,tank:t,hull:h,mag:a})=>{const k=gK(t),ty=10-27*k,L=TELA[h],au=h>=4,bw=h>=2?14:12;
  for(const x of[-1,-.36,.36,1])ln(g,`M${x*8.600*k} 12L${x*bw*.92} 32`,au?'#d89a2a':'#5a3a20',1.400);
  g.save();g.translate(0,ty);g.scale(k,k);
  /* cada gajo va hinchado: claro en el centro y oscuro en la costura */
  for(let i=0;i<8;i++){const q=i<4?i:7-i,C=MT[L.length>2?L[q]:L[i%2]],a0=GQ[i],b0=GQ[i+1];pa(g,gore(a0,b0),lg(g,37*a0,0,37*b0,0,[0,C[1]],[.42,C[0]],[1,C[1]]))}
  clip(g,ENV,()=>{
    pa(g,'M-40 -60H40V-39Q0 -31 -40 -39Z',h>=5?'#1f2f7a':h>=3?'#fff4dc':'#e07a34');pa(g,'M-40 -39Q0 -31 40 -39V-36.500Q0 -28.500 -40 -36.500Z',au?'#ffc93c':'#7a3a1430');
    if(h>=1){const y=-14,c0=h>=5?'#1f2f7a':h>=3?'#2f68dc':'#e07a34';pa(g,`M-40 ${y-8}Q0 ${y+1} 40 ${y-8}V${y+6}Q0 ${y+15} -40 ${y+6}Z`,c0);for(let i=-5;i<=5;i++){const x=Math.sin(i*.3)*37,w=6.200*Math.cos(i*.3)+.6,yy=y+4-7.500*(x/37)**2*.9;pa(g,`M${x} ${yy-4}L${x+w*.62} ${yy}L${x} ${yy+4}L${x-w*.62} ${yy}Z`,h>=5?'#ffc93c':'#fff4dc')}for(const d of[-8,5.200])ln(g,`M-40 ${y+d}Q0 ${y+d+9} 40 ${y+d}`,au?'#ffc93c':'#fff4dc',1.500)}
    pa(g,'M-40 9Q0 17 40 9V30H-40Z',h>=5?'#1f2f7a':h>=3?'#e0382c':'#e07a34');
    for(let i=1;i<8;i++){const q=GQ[i];ln(g,`M0 -52C${24*q} -52 ${37*q} -37 ${37*q} -19C${37*q} -1 ${22*q} 12 ${9*q} 27`,au?'#ffd968b0':'#4a200c50',au?1:.9);ln(g,`M1.200 -52C${24*q+1.200} -52 ${37*q+1.200} -37 ${37*q+1.200} -19C${37*q+1.200} -1 ${22*q+1.200} 12 ${9*q+1.200} 27`,'#ffffff38',.8)}
    g.fillStyle=rg(g,-13,-34,70,[0,'#ffffff80'],[.2,'#ffffff20'],[.5,'#2a0a4000'],[1,'#2a0a40a8']);g.fillRect(-42,-58,84,90);el(g,-17,-38,5,10.500,'#ffffff90',.46);el(g,-24.500,-24,2,4,'#ffffff80',.2)});
  el(g,0,-51.500,6,1.900,au?'#ffc93c':'#8a4a1c');g.restore();
  /* faldón, quemador y cesta */
  pa(g,`M${-9*k} 9H${9*k}L${11.500*k} 16Q${8.600*k} 13.500 ${5.700*k} 16Q${2.900*k} 13.500 0 16Q${-2.900*k} 13.500 ${-5.700*k} 16Q${-8.600*k} 13.500 ${-11.500*k} 16Z`,TN(g,0,11,h>=5?'blu':h>=3?'red':'org'));
  if(!m)rr(g,-2.600,20,5.200,6,1.400,'#dfe7f3');else{const xs=m<2?[0]:m<4?[-4.500,4.500]:[-6.500,0,6.500];for(const x of xs)tub(g,x,18.500,5,7.500,1.600,m>=3?'cop':'steel');rr(g,-10,25,20,2.200,1,'#1d2544')}
  pilot(g,0,29,6.300);basket(g,bw,33.500,h>=2?16:14,h>=5?'gold':'wood');colg(g,0,h>=2?48:46,h>=2?60:58,a)};
MOV[0]={f:(g,l,on,o)=>{const{motor:m,tank:t}=l,q=on>0?on*(.75+.25*Math.sin(clock*9)):.28,xs=m<2?[0]:m<4?[-4.500,4.500]:[-6.500,0,6.500];g.save();g.translate(0,19);g.scale(1,-1);for(const x of xs)flame(g,x,0,m?2.700+m*.13:1.700,(7+m*2)*q,m>=5?'bl':'or');g.restore();
  li(g,q*.7,()=>gblob(g,m>=5?'glowB':'fire',0,10,16+m*2));if(!o.mini)li(g,q*.3,()=>gblob(g,'sun',0,-22,46*gK(t)));elec(0,l.hull>=2?61:59)(g,l)}};

/* ---------- 16 · medusa: no lleva motores, nada a latidos ---------- */
const CAMP='M-41 -13C-47 -52 -27 -80 0 -80C27 -80 47 -52 41 -13Q34.500 -3 27.500 -11Q20.500 0 13.700 -9.500Q6.800 1 0 -9.500Q-6.800 1 -13.700 -9.500Q-20.500 0 -27.500 -11Q-34.500 -3 -41 -13Z', FEST=[-34.500,-20.500,-6.800,6.800,20.500,34.500];
MT.med=['#ffd2f6','#d565e6','#5a1f9a'];MT.nac=['#ffffff','#f2c8ee','#8a6ac0'];
/* una cinta ondulada que cuelga */
const cinta=(g,x,y,w,L,s,c0,c1)=>{const n=5,pt=(i,d)=>{const q=i/n;return[x+Math.sin(q*6+s)*w*.55+d*w*(1-q*.72)*(1+.25*Math.sin(i*2.600+s)),y+L*q]},A=[],Z=[];for(let i=0;i<=n;i++){A.push(pt(i,-.5));Z.unshift(pt(i,.5))}const S_=Q=>Q.map((p,i)=>i?`Q${Q[i-1][0].toFixed(1)} ${((Q[i-1][1]+p[1])/2).toFixed(1)} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`:'').join('');pa(g,`M${A[0]}${S_(A)}L${Z[0]}${S_(Z)}Z`,lg(g,0,y,0,y+L,c0,c1));ln(g,`M${A[0]}${S_(A)}`,'#ffffff90',1.100)};
DRAW[16]=(g,{motor:m,tank:t,hull:h,mag:a})=>{const C=h>=4?MT.nac:MT.med,au=h>=5,r=m>=5;
  /* cintas del centro */
  const K0=r?'#ffb0e0':'#e8b0ff',K1=r?'#ff4a9a':'#7a5aff';if(m>=3)for(const s of[-1,1])cinta(g,s*18,-10,6.500,52,s>0?.6:3.800,K0,K1);for(const s of[-1,1])cinta(g,s*8,-10,12,56,s>0?0:3.200,K0,K1);cinta(g,0,-10,11,64,1.500,'#ffe6ff',r?'#ff7ab8':'#a07aff');
  /* campana */
  pa(g,CAMP,rg(g,-9,-52,66,C[0],C[1],C[2]));clip(g,CAMP,()=>{
    pa(g,'M-33 -14C-36 -46 -20 -68 0 -68C20 -68 36 -46 33 -14Q0 -4 -33 -14Z',rg(g,0,-30,44,[0,'#ffffff70'],[.55,'#ffffff26'],[1,'#ffffff08']));
    for(const q of[-1,-.62,-.24,.24,.62,1])ln(g,`M${q*5} -80C${q*34} -72 ${q*40} -40 ${q*35} -8`,h>=2?'#ffffffa0':'#ffffff48',h>=2?1.800:1.200);
    if(h>=3){ln(g,'M-46 -20Q0 -8 46 -20',au?'#a86a04':'#5a1f9a90',5.600);ln(g,'M-46 -21Q0 -9 46 -21',au?'#ffd04a':'#ffffff',3.200)}
    g.fillStyle=lg(g,-44,0,44,0,[0,'#ffffff40'],[.3,'#ffffff00'],[.72,'#3a0a7000'],[1,'#3a0a7088']);g.fillRect(-48,-84,96,84);el(g,-22,-60,5,13,'#ffffffb0',.62);el(g,-32,-42,2.400,5.500,'#ffffff90',.24)});
  if(h>=1)ln(g,'M-34 -52C-27 -70 -13 -76.500 0 -76.500C13 -76.500 27 -70 34 -52',au?'#ffe08a':'#ffffffd0',2.200);
  /* luces del borde */
  const N=[[],[2,3],[1,2,3,4],[0,1,2,3,4,5],[0,1,2,3,4,5],[0,1,2,3,4,5]][t],z=t>=4?4:3.200;for(const i of N)dot(g,FEST[i],-8,z,t>=5?'#ffd968':'#8ff5e6');
  win(g,0,-40,12.500,au?'gold':'steel',.78);
  if(a>=1){const q=a>=3?3.600:2.600,cc=a>=4?'#ffd968':undefined;if(a>=2)for(const s of[-1,1]){ln(g,`M${s*10} -76Q${s*13} -87 ${s*21} -86`,'#ffd2f6',2.400);dot(g,s*22,-86,q,cc)}else{ln(g,'M0 -79V-86','#ffd2f6',2.400);dot(g,0,-87,q,cc)}}};
MOV[16]={b:(g,{motor:m},on,o)=>{const n=m>=2?8:m>=1?6:4,L=on>0?58+m*4:44,k=latido(),r=m>=5;g.lineCap='round';for(let i=0;i<n;i++){const u=n>1?i/(n-1)*2-1:0,x0=u*35,ph=i*1.700,A=on>0?5.500:3,Q=[];for(let j=0;j<=7;j++){const q=j/7;Q.push([x0*(1-q*.18*(1+k))+Math.sin(clock*2.600-q*5+ph)*A*q*1.500,-10+(L-Math.abs(u)*9)*q*(1+k*.07)])}
    let d=`M${Q[0]}`;for(let j=1;j<7;j++)d+=`Q${Q[j]} ${(Q[j][0]+Q[j+1][0])/2} ${(Q[j][1]+Q[j+1][1])/2}`;d+=`L${Q[7]}`;ln(g,d,'#2a1060b0',3.800);ln(g,d,lg(g,0,-10,0,L-10,'#ffd2f6',r?'#ff5aa8':'#7ae8ff'),2);if(!o.mini)li(g,.75,()=>gblob(g,r?'glowR':'glowC',Q[7][0],Q[7][1],6));el(g,Q[7][0],Q[7][1],1.900,1.900,'#ffffff')}},
  f:(g,l,on,o)=>{const{motor:m,tank:t,mag:a,hull:h}=l,r=m>=5;if(t)li(g,.4+.35*pulse(2.400),()=>{for(const x of t>=3?FEST:t>=2?FEST.slice(1,5):FEST.slice(2,4))gblob(g,t>=5?'sun':'glowC',x,-8,9+t)});if(!o.mini)li(g,.16+.12*Math.max(0,latido()),()=>gblob(g,'glowR',0,-40,46));
    /* cada latido suelta un aro de luz hacia abajo */
    if(on>0&&!calm){const a0=g.globalAlpha;g.lineWidth=2.400;for(let i=0;i<2;i++){const q=(clock*.95+i*.5)%1;if(i&&m<3)continue;g.globalAlpha=a0*on*(1-q)*.75;g.strokeStyle=r?'#ff9ad0':'#a8e8ff';g.beginPath();g.ellipse(0,lerp(0,84,q),lerp(34,16+m*2,q),lerp(9,4,q),0,0,TAU);g.stroke()}g.globalAlpha=a0}
    if(a>=5)ondas(g,0,-86,24,'#ffd2f6',18);if(h>=5)shield(g,-30,62,'#ffb0f0')}};
