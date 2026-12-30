/* ==================== naves 3 de 3: las que ya no vuelven a casa a cenar ==================== */
/* aro macizo que rodea la nave: media vuelta detrás y media delante, con contorno */
function tubo(g,y,rx,ry,w,front,C){const a0=front?0:Math.PI,a1=front?Math.PI:TAU,P=(q,c1)=>{g.strokeStyle=c1;g.lineWidth=q;g.beginPath();g.ellipse(0,y,rx,ry,0,a0,a1);g.stroke()};g.lineCap='butt';P(w+2.600,'#101538');P(w,lg(g,-rx,0,rx,0,[0,C[2]],[.22,C[0]],[.5,C[1]],[1,C[2]]));g.strokeStyle='#ffffffb0';g.lineWidth=w*.16;g.beginPath();g.ellipse(0,y-w*.26,rx,ry,0,a0+.5,a1-.9);g.stroke();g.lineCap='round'}
const truss=(g,x,y0,y1,w,k='steel')=>{rr(g,x-w,y0,w*2,y1-y0,2,'#1d2544');for(let y=y0;y<y1-4;y+=9){const e=Math.min(y1,y+9);ln(g,`M${x-w+1} ${y}L${x+w-1} ${e}M${x+w-1} ${y}L${x-w+1} ${e}`,'#8794b8',1.700)}for(const s of[-1,1])rr(g,x+s*w-1.600,y0,3.200,y1-y0,1.200,TN(g,x+s*w,1.600,k))};

/* ---------- 5 · nave interplanetaria ---------- */
DRAW[5]=(g,{motor:m,tank:t,hull:h,mag:a})=>{const kC=h>=4?'gold':'wht';
  if(t>=3)for(const s of[-1,1]){const w=t>=4?48:36,z=t>=4?18:14;ln(g,`M${s*6} 24H${s*22}`,'#aab4cc',2.600);panel(g,s<0?-20-w:20,24-z/2,w,z,5)}
  truss(g,0,-24,46,6);tub(g,0,-2,19,20,5,'wht');rr(g,-9.500,5,19,3,0,'#e0382c');for(const x of[-5,0,5])el(g,x,13,1.500,1.500,'#ffc93c');
  if(t>=1)for(const s of[-1,1])ball(g,s*(t>=2?13:11),31,t>=2?9.500:7,'#fff','#8fd4f0','#1d4f8f');
  if(t>=5){rr(g,-9,24,18,16,5,steel(g,0,9));rr(g,-6.500,27,13,10,3.500,'#5a1450')}
  const nz=(x,w,y=46)=>{rr(g,x-w*.8,y-7,w*1.600,8,2.500,steel(g,x,w*.8));bell(g,x,y,w,12,m>=3?'blk':'drk')};if(m>=1){ln(g,'M0 40L-17 42','#7d8cb4',4);nz(-17,7,44)}if(m>=2){ln(g,'M0 40L17 42','#7d8cb4',4);nz(17,7,44)}nz(0,m>=4?11:8);
  /* puente de mando */
  rr(g,-11,-31,22,9,3,TN(g,0,11,'red'));rr(g,-11,-28,22,2,0,'#fff');
  const B='M0 -73C12 -71 19 -61 19 -49C19 -39 14 -31 9 -29H-9C-14 -31 -19 -39 -19 -49C-19 -61 -12 -71 0 -73Z';pa(g,B,TN(g,0,19,kC));clip(g,B,()=>{if(h>=4)for(let i=0;i<8;i++)ln(g,`M-20 ${-72+i*7}L20 ${-66+i*7}M-20 ${-68+i*7}L20 ${-74+i*7}`,'#ffffff58',.9);else{ln(g,'M-20 -62Q0 -58 20 -62M-20 -36Q0 -32 20 -36','#8c9cc0',1.200);bolts(g,[[-13,-37],[13,-37],[-12,-63],[12,-63]])}});
  if(h>=1){pa(g,'M-23 -56Q-19 -82 0 -83Q19 -82 23 -56Q14 -70 0 -70Q-14 -70 -23 -56Z',lg(g,-20,-80,20,-56,'#ffffff','#a8e4ff','#3a8ac8'));ln(g,'M-17 -66Q-11 -78 0 -79','#fff',2)}
  win(g,0,-49,10.600,'steel',.78);
  const ec=a>=4?'#ffd968':undefined;if(a>=1){ln(g,`M0 ${h>=1?-82:-72}V-90`,'#dfe7f3',2);dot(g,0,-90,a>=3?3.200:2.400,ec)}if(a>=2)for(const s of[-1,1]){ln(g,`M${s*17} -40L${s*25} -48`,'#dfe7f3',2.400);dot(g,s*26,-49,a>=3?4.200:3,ec)}};
const habi=(g,y,rx,sp,front,k)=>{tubo(g,y,rx,rx*.28,10,front,MT[k]);for(let i=0;i<12;i++){const a=clock*sp+i*TAU/12;if(Math.sin(a)>0===!!front){const x=Math.cos(a)*rx;el(g,x,y+Math.sin(a)*rx*.28,2.500*Math.max(.35,Math.abs(Math.sin(a))),2.300,i%3?'#ffe9a0':'#2f7ad8')}}if(front){for(const s of[-1,1]){ln(g,`M${s*7} ${y-1}L${s*(rx-4)} ${y+4}`,'#101538',4);ln(g,`M${s*7} ${y-1}L${s*(rx-4)} ${y+4}`,'#c3cfe4',2.200)}}};
MOV[5]={n:({motor:m})=>{const c1=m>=5?'mg':'io',o=[[0,58,m>=4?10:7,m>=4?62:42,c1]];if(m>=1)o.push([-17,56,6,34,c1]);if(m>=2)o.push([17,56,6,34,c1]);return o},
  b:(g,{hull:h})=>habi(g,-13,h>=3?50:46,.9,0,h>=4?'gold':h>=2?'red':'wht'),
  f:(g,{tank:t,hull:h,mag:a})=>{habi(g,-13,h>=3?50:46,.9,1,h>=4?'gold':h>=2?'red':'wht');if(t>=5)li(g,.9,()=>gblob(g,'glowR',0,32,13+3*pulse(7)));if(a>=2)li(g,.8,()=>{for(const s of[-1,1])gblob(g,'glowC',s*26,-49,8+3*pulse(6,s))});
    if(a>=5)ondas(g,0,-88,12,'#c8a8ff',22);if(h>=5)shield(g,-10,72,'#ffa0e0')}};

/* ---------- 9 · vela solar ---------- */
const velaZ=m=>m>=2?1:m>=1?.82:.66;
DRAW[9]=(g,{motor:m,tank:t,hull:h,mag:a})=>{const z=velaZ(m),X=71*z,Y=83*z,gold=m>=3,C=gold?['#fff6c8','#f7bb2c','#a86208']:['#ffffff','#c3d0e6','#6a7aa8'];
  if(m>=4)for(const s of[-1,1]){pa(g,`M${s*8} -58Q${s*30} -62 ${s*50} -90Q${s*52} -62 ${s*27} -39Q${s*22} -52 ${s*8} -58Z`,lg(g,s*8,-60,s*50,-60,C[1],C[0],C[2]));ln(g,`M${s*17} -49L${s*50} -89`,'#8a5a08',1.400)}
  for(const[u,v]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const q=.33,P=`M0 ${v*Y}Q${u*X*q} ${v*Y*q} ${u*X} 0L${u*5} 0L0 ${v*5}Z`,top=v<0;pa(g,P,lg(g,u*X*.1,v*Y*.7,u*X*.5,0,...(u*v<0?[C[0],C[1],C[1]]:[C[1],C[1],C[2]])));
    clip(g,P,()=>{for(let i=1;i<7;i++){const e=i/7;ln(g,`M${u*4} ${v*4}L${u*X*e} ${v*Y*(1-e)}`,i&1?'#ffffff70':C[2]+'70',1.300)}for(const e of[.3,.55,.8])ln(g,`M0 ${v*Y*e}Q${u*X*e*.4} ${v*Y*e*.4} ${u*X*e} 0`,C[2]+'60',1)})}
  const M1=h>=1?'#1d2544':'#8794b8';ln(g,`M0 ${-Y-5}V${Y+5}M${-X-3} 0H${X+3}`,M1,h>=1?4:3);ln(g,`M-.7 ${-Y-4}V${Y+4}M${-X-2} -.7H${X+2}`,h>=1?'#8794b8':'#ffffff',1.200);for(const[x,y]of[[0,-Y-5],[0,Y+5],[-X-3,0],[X+3,0]])dot(g,x,y,a>=1?3.200:2,a>=1?'#35d0bd':'#dfe7f3');
  /* cápsula */
  if(t>=3)for(const s of[-1,1])panel(g,s<0?-49:19,16,30,12,4);if(t>=1)tub(g,-19,-6,8,22,4,'teal');if(t>=2)tub(g,19,-6,8,22,4,'teal');
  if(h>=2){g.strokeStyle='#101538';g.lineWidth=6.500;g.beginPath();g.arc(0,2,24,Math.PI*1.170,Math.PI*1.830);g.stroke();g.strokeStyle=lg(g,-20,0,20,0,'#fff','#c3cfe4','#7484ac');g.lineWidth=4;g.stroke()}
  if(h>=4){g.strokeStyle='#8a5a08';g.lineWidth=4.500;g.beginPath();g.arc(0,1,30,0,TAU);g.stroke();g.strokeStyle='#ffd04a';g.lineWidth=2.400;g.stroke()}
  if(t>=4){tub(g,0,24,13,16,4,'org');rr(g,-6.500,29,13,2.600,0,'#fff')}
  pa(g,'M0 -17C11 -17 16 -9 16 1C16 14 9 24 0 24C-9 24 -16 14 -16 1C-16 -9 -11 -17 0 -17Z',TN(g,0,16,h>=3?'gold':'wht'));if(h>=3)bolts(g,[[-11,-8],[11,-8],[-10,13],[10,13]],1.100,'#8a5a08');rr(g,-9,17,18,2.600,1,'#e0382c');win(g,0,0,9.400,h>=3?'steel':'gold',.8);
  if(t>=5){el(g,0,44,7,7,steel(g,0,7));el(g,0,44,4.800,4.800,'#0c4a48')}bell(g,0,t>=5?49:t>=4?40:24,4.500,6);
  if(a>=2){ln(g,'M0 -17V-32','#dfe7f3',2);dot(g,0,-33,2.200,'#ff5b4a')}};
MOV[9]={n:({tank:t})=>[[0,t>=5?56:t>=4?47:31,4,20,'io']],
  b:(g,{motor:m},on)=>{if(on>0||m>=2)li(g,.3,()=>gblob(g,m>=3?'sun':'glowB',0,0,92*velaZ(m)));if(m>=5){g.fillStyle=lg(g,0,30,0,130,'#8fe4ff90','#8fe4ff00');g.beginPath();g.moveTo(-5,30);g.lineTo(-26,130);g.lineTo(26,130);g.lineTo(5,30);g.fill()}},
  f:(g,{motor:m,tank:t,hull:h,mag:a})=>{const z=velaZ(m),q=(clock*.5)%1.600;if(q<1){const x=lerp(-60,60,q)*z;li(g,.55*Math.sin(q*Math.PI),()=>gblob(g,'sunS',x*.6,-x*.55-6,20))}if(a>=1)li(g,.8,()=>{for(const[x,y]of[[0,-83*z-5],[0,83*z+5],[-72*z-3,0],[72*z+3,0]])gblob(g,'glowC',x,y,(a>=3?13:8)+3*pulse(5,x+y))});if(t>=5)li(g,.9,()=>gblob(g,'glowC',0,44,11+2*pulse(8)));if(a>=4)aro(g,1,40,11,1);if(a>=5)ondas(g,0,0,44,'#ffe9a0',26);if(h>=5)shield(g,0,82,'#ffe9a0')}};

/* ---------- 15 · remolcador nuclear ---------- */
DRAW[15]=(g,{motor:m,tank:t,hull:h,mag:a})=>{const kC=h>=5?'gold':'yel';
  /* radiadores al rojo */
  const R=m>=1?50:38;for(const s of[-1,1])for(let i=0;i<(m>=3?4:3);i++){const y=-2+i*9.500,w=R-i*3.500;pa(g,`M${s*8} ${y}L${s*w} ${y+5}V${y+12}L${s*8} ${y+8}Z`,lg(g,s*8,0,s*w,0,'#ffe08a','#ff6a2a','#7a1a10'));for(let j=1;j<5;j++)ln(g,`M${s*lerp(8,w,j/5)} ${y+j}V${y+8+j*.8}`,'#5a101070',1);ln(g,`M${s*8} ${y+.6}L${s*w} ${y+5.600}`,'#ffd8a0',1.100)}
  truss(g,0,-30,30,9,h>=5?'gold':'steel');if(t>=4){tub(g,0,-26,21,40,7,t>=5?'gold':'teal');rr(g,-10.500,-12,21,4,0,'#fff')}
  if(t>=1)for(const s of[-1,1])ball(g,s*18,-14,[0,8,10,12.500,12.500,12.500][t],'#fff','#9adcf4','#1d4f8f');
  /* reactor */
  if(m>=4)for(const s of[-1,1]){ln(g,`M${s*12} 34L${s*27} 36`,'#48527a',5);tub(g,s*28,24,12,20,4,'yel');bell(g,s*28,43,7,8)}
  rr(g,-17,20,34,24,6,TN(g,0,17,h>=4?'steel':'blk'));rr(g,-17,20,34,4,2,TN(g,0,17,kC));for(let i=0;i<4;i++){rr(g,-13+i*7,27,4.800,11,2,'#0c3a1a');rr(g,-12+i*7,28,2.800,9,1.400,'#8aff7a')}if(h>=4)bolts(g,[[-14.500,41],[14.500,41],[-14.500,26],[14.500,26]],1.100);
  const w=m>=1?14:10;bell(g,0,43,w,15,'drk');
  /* brazos */
  if(a>=1)for(const s of[-1,1]){const z=a>=2?1:.8,au=a>=4;g.save();g.translate(s*18,-56);g.scale(s*z,z);ln(g,'M0 0L16 -6L8 -22','#1d2544',8);ln(g,'M0 0L16 -6L8 -22',au?'#ffd04a':'#f4f7fd',5);dot(g,16,-6,3.600,'#ffc21f');for(const q of[-1,1]){ln(g,`M8 -22Q${8+q*9} -25 ${8+q*4.500} -32`,'#7a120e',5);ln(g,`M8 -22Q${8+q*9} -25 ${8+q*4.500} -32`,'#ff5a48',3)}g.restore()}
  /* cabina */
  if(h>=3)rr(g,-15,-71,30,7,3.500,TN(g,0,15,'blk'));
  rr(g,-22,-66,44,38,13,TN(g,0,22,kC));rr(g,-22,-66,44,38,13,rg(g,-8,-58,50,[0,'#ffffff50'],[.4,'#fff0'],[1,'#5a2a0068']));
  if(h>=1)clip(g,(()=>{const p=new Path2D();p.roundRect(-22,-66,44,38,13);return p})(),()=>{rr(g,-24,-37,48,10,0,'#1d2544');for(let i=-5;i<6;i++)pa(g,`M${i*9} -27L${i*9+5} -37H${i*9+9.500}L${i*9+4.500} -27Z`,'#ffc21f')});
  const V='M-15 -57Q0 -62 15 -57L17 -43Q0 -38 -17 -43Z';pa(g,'M-17.500 -59.500Q0 -65 17.500 -59.500L20 -41.500Q0 -35 -20 -41.500Z',h>=2?steel(g,0,19):'#1d2544');glass(g,V,()=>{pilot(g,0,-47,8.600);pa(g,'M-16 -44L-8 -62H-2L-11 -40Z','#ffffff58')},['','#2f7ad8']);if(h>=2)bolts(g,[[-16.500,-43],[16.500,-43],[-15.500,-58],[15.500,-58]],1);
  for(const s of[-1,1])dot(g,s*14,-64,2.400,'#ff5b4a')};
MOV[15]={n:({motor:m})=>{const c1=m>=5?'mg':'pl',o=[[0,60,m>=1?12:8.500,44+m*4,c1]];if(m>=4)for(const s of[-1,1])o.push([s*28,52,5.600,26,c1]);return o},
  f:(g,{motor:m,mag:a})=>{li(g,.35+.35*pulse(4),()=>gblob(g,'glowC',0,33,17));li(g,.5*pulse(3),()=>{for(const s of[-1,1])gblob(g,'glowR',s*14,-64,9)});if(a>=3&&Math.sin(clock*2)>-.45)spark(g,-24,-87,24,-87,'#a8f4ff',5);if(a>=5)ondas(g,0,-88,30,'#8ff5e6',26)}};

/* ---------- 10 · crucero de fusión ---------- */
DRAW[10]=(g,{motor:m,tank:t,hull:h,mag:a})=>{const X=t>=3?6:0,C=h>=5?['#ffffff','#dfe6f4','#6a78a8']:h>=4?MT.gold:['#dbe3f0','#7f8cab','#2a3250'],D=h>=4?['#e8c060','#9a6a10','#4a3004']:['#8b97b6','#454f6e','#171d34'];
  if(m>=3)for(const s of[-1,1]){pa(g,`M${s*18} 12L${s*38} 20V30L${s*18} 28Z`,slab(g,s*18,12,s*38,30,'blk'));tub(g,s*41,4+X,14,34,6,'red');rr(g,s*41-7,12+X,14,3,0,'#fff4dc');bell(g,s*41,37+X,7,9)}
  if(h>=2&&m<3)mir(g,()=>{pa(g,`M20 ${4}L44 ${32+X}L43 ${44+X}L20 ${34+X}Z`,slab(g,20,6,46,44,'red'));ln(g,`M22 8L42 ${32+X}`,'#ffc4b8',1.800)});
  if(t>=1)for(const s of[-1,1]){const w=t>=2?12:9.500,L=(t>=2?40:32)+X;tub(g,s*(21+w/2),-14,w,L,w/2,t>=5?'gold':'teal');rr(g,s*(21+w/2)-w/2,-14+L*.4,w,4,0,'#fff')}
  bell(g,0,40+X,m>=4?19:13,m>=4?17:13,'drk');
  /* cuello y casco */
  pa(g,'M-10 -46H10L12 -18H-12Z',tone(g,0,12,...D));for(let i=0;i<3;i++)ln(g,`M-11 ${-38+i*7}H11`,'#0008',1.500);
  const B=`M-13 -28L-22 -8L-25 ${22+X}L-15 ${42+X}H15L25 ${22+X}L22 -8L13 -28Z`;pa(g,B,tone(g,0,24,...C));
  clip(g,B,()=>{pa(g,'M-4 -30H4V60H-4Z',RED(g,0,5));for(const s of[-1,1]){ln(g,`M${s*13} -26V${44+X}`,'#0a103450',1.300);if(h>=3)for(let i=0;i<6;i++){rr(g,s*17.500-4,-14+i*9,8,7,1.200,lg(g,s*17-4,0,s*17+4,0,'#ffffff','#b8c4da'));}for(let i=0;i<5;i++)rr(g,s*8.500-2,-18+i*4,4,2.200,.7,i%2?'#ffe08a':'#ffb84a')}
    /* anillos de fusión */
    const n=m>=2?4:m>=1?3:2;for(let i=0;i<n;i++){const y=6+i*(28+X)/n;rr(g,-26,y,52,5.600,1,'#1a0a28');rr(g,-26,y+1,52,3.600,1,lg(g,-24,0,24,0,'#a83aff','#ffb0f4','#a83aff'))}});
  if(t>=4){rr(g,-9,-14,18,13,3.500,steel(g,0,9));rr(g,-6.500,-11.500,13,8,2,'#0c4a48');rr(g,-5,-10,10,5,1.500,'#8ff5e6')}
  /* proa en martillo */
  const P='M-46 -66Q-49 -57 -44 -50L-30 -50L-12 -41H12L30 -50L44 -50Q49 -57 46 -66Q42 -72 34 -70Q0 -86 -34 -70Q-42 -72 -46 -66Z';pa(g,P,tone(g,0,46,...C));clip(g,P,()=>{pa(g,'M-34 -88H34V-69Q0 -81 -34 -69Z',h>=1?TN(g,0,34,'blk'):tone(g,0,34,...D));pa(g,'M-50 -56L-14 -52V-40H-50ZM50 -56L14 -52V-40H50Z','#0a103440');for(const s of[-1,1]){rr(g,s*43-4,-63,8,9,2,'#1a0a28');rr(g,s*43-2.600,-61.600,5.200,6.200,1.400,'#ff9af0')};for(const s of[-1,1]){pa(g,`M${s*21} -76L${s*28} -72L${s*23} -40H${s*16}Z`,'#e0382c');for(let i=0;i<2;i++)rr(g,s*(28+i*0)-2.500,-62+i*5,5,2.600,.8,'#ffe08a')}});
  if(h>=1)ln(g,'M-34 -70Q0 -86 34 -70',h>=4?'#fff0b0':'#aab8d4',2.400);win(g,0,-58,10,h>=4?'gold':'steel',.8);
  if(a>=1){ln(g,'M0 -76V-86','#dfe7f3',2);dot(g,0,-87,2.600)}if(a>=2)for(const s of[-1,1])dot(g,s*47,-64,a>=4?4.600:3.400,a>=4?'#ffd968':undefined)};
MOV[10]={n:({motor:m,tank:t})=>{const X=t>=3?6:0,c1=m>=5?'mg':'pl',o=[[0,(m>=4?57:53)+X,m>=4?17:11.500,46+m*5,c1]];if(m>=3)for(const s of[-1,1])o.push([s*41,46+X,6,32,c1]);return o},
  f:(g,{motor:m,tank:t,mag:a})=>{const X=t>=3?6:0;li(g,.35+.3*pulse(7),()=>{g.save();g.scale(1.500,1);gblob(g,'glowR',0,20+X/2,20);g.restore()});if(t>=4)li(g,.7,()=>gblob(g,'glowC',0,-7,13));if(a>=2)li(g,.8,()=>{for(const s of[-1,1])gblob(g,'glowC',s*47,-64,9+3*pulse(6,s))});if(a>=3&&Math.sin(clock*2.200)>-.4){spark(g,-46,-66,0,-88,'#a8f4ff',5);spark(g,46,-66,0,-88,'#a8f4ff',5)}if(a>=5)ondas(g,0,-62,40,'#c8a8ff',26)}};

/* ---------- 20 · platillo ---------- */
const pW=t=>t>=3?68:60;
DRAW[20]=(g,{motor:m,tank:t,hull:h,mag:a})=>{const W=pW(t),nac=h>=5,top=nac?lg(g,-W,0,W,0,'#8a6ae0','#ff9ae0','#fff4dc','#8ff0e0','#5a8af0'):lg(g,-W,0,W,0,[0,'#53638a'],[.25,'#ffffff'],[.55,'#b8c6de'],[1,'#48527a']);
  if(h>=4)for(const s of[-1,0,1]){ln(g,`M${s*26} 18L${s*38} 38`,'#1d2544',5);ln(g,`M${s*26} 18L${s*38} 38`,'#c3cfe4',2.800);rr(g,s*38-6,36,12,4,2,TN(g,s*38,6,'drk'))}
  if(m>=3)for(const s of[-1,0,1])bell(g,s*24,s?23:27,7,9,'cop');
  el(g,0,16,W*.72,14,lg(g,0,4,0,30,'#48527a','#2a3252','#0c1024'));el(g,0,24,17,5.500,'#0c1024');el(g,0,24,14,4.200,lg(g,-14,0,14,0,'#1a8a5a','#c8ffe0','#1a8a5a'));
  if(m>=1)for(let i=0;i<7;i++){const x=(i-3)*W*.19;el(g,x,20.500-Math.abs(i-3)*1.600,3,2.400,'#0c1024');el(g,x,20.200-Math.abs(i-3)*1.600,2.100,1.600,i&1?'#ffd04a':'#8affb8')}
  el(g,0,8,W,14.500,h>=2?steel(g,0,W):TN(g,0,W,'drk'));el(g,0,6,W-2.500,12.500,lg(g,-W,0,W,0,[0,'#0a4a44'],[.28,'#8ff0dc'],[.55,'#22b0a0'],[1,'#0a4a44']));el(g,0,3.500,W*.88,10.500,top);
  const TP=new Path2D();TP.ellipse(0,3.500,W*.88,10.500,0,0,TAU);clip(g,TP,()=>{for(let i=-6;i<=6;i++)ln(g,`M${i*5} -7L${i*W*.16} 15`,'#48527a70',1.100);if(h>=3)for(let j=0;j<4;j++)for(let i=-9;i<10;i++){g.strokeStyle='#48527a90';g.lineWidth=1;g.beginPath();g.arc(i*8+(j&1?4:0),-6+j*4.600,4,0,Math.PI);g.stroke()}el(g,-W*.42,0,14,2.200,'#ffffffa0',.08)});
  for(const[n,s]of[[1,-1],[2,1]])if(t>=n)for(let i=0;i<3;i++){const x=s*(27+i*(W*.13)),yy=5.500-i*.6;rr(g,x-3,yy-3.400,6,6.800,2.200,'#0c3a24');rr(g,x-2,yy-2.400,4,4.800,1.500,'#8affb8')}
  if(t>=4)for(const s of[-1,1]){tub(g,s*30,-13,9,14,4,'yel');rr(g,s*30-4.500,-6,9,2.400,0,'#1d2544')}
  /* cúpula */
  el(g,0,-1,25,7,TN(g,0,25,h>=1?'gold':'drk'));const Dm='M-21 -3C-22 -36 22 -36 21 -3Q0 4 -21 -3Z';pa(g,Dm,lg(g,0,-28,0,0,'#2a8a8a','#a8f4dc'));clip(g,Dm,()=>{rr(g,-11,-9,22,16,6,'#5a2a7a');pilot(g,0,-11,9.600);rr(g,-14,-3,28,8,3,'#1d2544');for(let i=0;i<5;i++)el(g,-9+i*4.500,-.6,1.200,1.200,['#ff5a48','#ffd04a','#8affb8','#6cc4ff','#ff9ae0'][i]);g.fillStyle=lg(g,-18,-30,14,0,[0,'#ffffffa0'],[.35,'#ffffff10'],[1,'#ffffff30']);g.fillRect(-24,-36,48,40)});ln(g,'M-15 -13Q-13 -23 -4 -26','#ffffffe0',2.600);
  if(h>=1)for(const[w1,k]of[[3.200,'#5a3a04'],[1.700,'#ffd04a']])ln(g,'M-21 -3C-22 -36 22 -36 21 -3M0 -28V-22',k,w1);
  if(a>=1){rr(g,-6,27,12,6,2.500,TN(g,0,6,'steel'));el(g,0,33,5,2,'#fffbe0')}if(a>=3)for(const s of[-1,1]){ln(g,`M${s*9} -26Q${s*13} -40 ${s*21} -44`,'#dfe7f3',2);dot(g,s*22,-45,3,'#8affb8')}
  if(t>=5){for(const s of[-1,1])dot(g,s*12,24,4,'#8affb8')}};
MOV[20]={n:({motor:m})=>{const c1=m>=5?'gr':'io';return m>=3?[[-24,32,5.600,24+m*3,c1],[24,32,5.600,24+m*3,c1],[0,36,6.400,30+m*3,c1]]:[[0,29,9,20+m*3,c1]]},
  b:(g,{motor:m,tank:t,mag:a},on)=>{const W=pW(t);if(a>=2){const q=.75+.25*Math.sin(clock*5);g.fillStyle=lg(g,0,30,0,104,'#b8ffd890','#8affb800');const a0=g.globalAlpha;g.globalAlpha=a0*q;g.beginPath();g.moveTo(-6,30);g.lineTo(-30,104);g.lineTo(30,104);g.lineTo(6,30);g.fill();g.globalAlpha=a0}li(g,.4,()=>{g.save();g.scale(1.900,.6);gblob(g,'glowC',0,30,34);g.restore()});if(m>=2)aro(g,14,W*.86,12,0,'#ffd04a',2.600,4,3,'spark');if(m>=4)aro(g,-2,W+9,16,0,'#c8a8ff',2.200,-3,2,'glowB')},
  f:(g,{motor:m,tank:t,mag:a})=>{const W=pW(t);for(let i=0;i<14;i++){const q=clock*1.400+i*TAU/14,z=Math.sin(q);if(z<-.1)continue;const x=Math.cos(q)*(W-3),y=8+z*12.500,k=['#ff5a7a','#ffd04a','#8affb8'][i%3];el(g,x,y,2.700*Math.max(.4,z),2.400,k)}li(g,.7,()=>{for(let i=0;i<14;i+=2){const q=clock*1.400+i*TAU/14,z=Math.sin(q);if(z>0)gblob(g,i%3?'glowC':'spark',Math.cos(q)*(W-3),8+z*12.500,6)}});if(m>=2)aro(g,14,W*.86,12,1,'#ffd04a',2.600,4,3,'spark');if(m>=4)aro(g,-2,W+9,16,1,'#c8a8ff',2.200,-3,2,'glowB');if(a>=3)li(g,.8,()=>{for(const s of[-1,1])gblob(g,'glowC',s*22,-45,8+3*pulse(6,s))});if(a>=4)aro(g,-15,28,7,1);if(a>=5)ondas(g,0,4,W-4,'#8affb8',28);if(t>=5)li(g,.8,()=>{for(const s of[-1,1])gblob(g,'glowC',s*12,24,10)})}};

/* ---------- 11 · nave de curvatura ---------- */
const cR=m=>m>=4?[56,67]:[46,57];
DRAW[11]=(g,{motor:m,tank:t,hull:h,mag:a})=>{const X=t>=3?6:0,[r1,r2]=cR(m),C=h>=4?MT.gold:['#ffffff','#cfc8f0','#5a4aa0'];
  mir(g,()=>{pa(g,`M8 -20L${r1} -15V-11L9 -6Z`,slab(g,8,-20,r1,-8,'vio'));pa(g,`M10 8L${r2} 19V24L10 28Z`,slab(g,10,8,r2,28,'vio'));pa(g,`M9 10L34 ${40+X}L30 ${50+X}L8 ${38+X}Z`,lg(g,8,10,34,46,...C));if(h>=2)ln(g,`M9 10L34 ${40+X}L30 ${50+X}`,'#a8f4ff',2.600);if(a>=2)dot(g,33,41+X,3)});
  if(m>=3)for(const s of[-1,1]){const x=s*(r2-4);tub(g,x,2,11,42,5,'vio');pa(g,`M${x-5.500} 5Q${x} -10 ${x+5.500} 5Z`,'#ff9af0');bell(g,x,43,5.500,7)}
  if(t>=1)tub(g,-15,2,8,26,4,'teal');if(t>=2)tub(g,15,2,8,26,4,'teal');
  if(m>=2){bell(g,-7,44+X,6,9);bell(g,7,44+X,6,9)}else bell(g,0,44+X,9,10);
  const F=`M0 -86C5 -66 11 -46 12 -20L15 ${20+X}L10 ${47+X}H-10L-15 ${20+X}L-12 -20C-11 -46 -5 -66 0 -86Z`;pa(g,F,tone(g,0,14,...C));
  clip(g,F,()=>{if(h>=1)pa(g,'M-14 -88H14V-58Q0 -52 -14 -58Z',TN(g,0,10,'blk'));for(const s of[-1,1])pa(g,`M${s*12} -30Q${s*4} 0 ${s*9} ${50+X}L${s*20} ${50+X}V-30Z`,'#5a3ad060');if(h>=3)for(let i=0;i<6;i++)ln(g,`M-15 ${-14+i*10}Q0 ${-8+i*10} 15 ${-14+i*10}`,'#3a2a8090',1.600);if(t>=4){rr(g,-3,-24,6,70+X,3,'#0c3a5a');rr(g,-1.800,-22,3.600,66+X,1.800,'#a8f4ff')}else pa(g,`M-2 -22H2L3 ${46+X}H-3Z`,'#8a5ae0')});
  if(t>=5)for(const y of[8,26]){el(g,0,y,8,8,steel(g,0,8));el(g,0,y,5.600,5.600,'#3a0a5a');el(g,0,y,3.200,3.200,'#ffb0f8')}
  const cb='M0 -58C6 -52 8.500 -42 8 -33Q0 -26 -8 -33C-8.500 -42 -6 -52 0 -58Z';pa(g,'M0 -62C8 -55 10.500 -42 9.800 -32Q0 -23.500 -9.800 -32C-10.500 -42 -8 -55 0 -62Z',h>=4?'#8a5a08':'#341a7a');glass(g,cb,()=>{pilot(g,0,-37,7);pa(g,'M-9 -42L0 -58L3 -55L-7 -30Z','#ffffff58')},['','#4a5ae8']);if(a>=1)dot(g,0,-86,2.800)};
MOV[11]={n:({motor:m,tank:t})=>{const X=t>=3?6:0,c1=m>=5?'mg':'pl',o=m>=2?[[-7,53+X,5.600,34+m*4,c1],[7,53+X,5.600,34+m*4,c1]]:[[0,54+X,8,36,c1]];if(m>=3)for(const s of[-1,1])o.push([s*(cR(m)[1]-4),50,5,26,'pl']);return o},
  ...(()=>{const W=(g,m,fr)=>{const[r1,r2]=cR(m),w=m>=1?8:5.500,C=m>=5?MT.gold:MT.vio;for(const[y,r,s]of[[-13,r1,1],[21,r2,-1]]){tubo(g,y,r,r*.27,w,fr,C);g.strokeStyle=m>=5?'#ff9af0':'#a8f4ff';g.lineWidth=w*.3;g.beginPath();g.ellipse(0,y+w*.1,r,r*.27,0,fr?0:Math.PI,fr?Math.PI:TAU);g.stroke();li(g,.95,()=>{for(let i=0;i<4;i++){const q=clock*3.200*s+i*TAU/4;if(Math.sin(q)>0===!!fr)gblob(g,m>=5?'glowR':'glowB',Math.cos(q)*r,y+Math.sin(q)*r*.27,w*1.900)}})}};
    return{b:(g,{motor:m})=>{li(g,.35,()=>gblob(g,'glowB',0,4,84));W(g,m,0)},f:(g,{motor:m,tank:t,hull:h,mag:a})=>{W(g,m,1);if(a>=1)li(g,.8,()=>gblob(g,'glowC',0,-86,9+3*pulse(6)));if(a>=2)li(g,.8,()=>{for(const s of[-1,1])gblob(g,'glowC',s*33,41+(t>=3?6:0),9)});if(a>=3)aro(g,-46,20,6,1);if(a>=4)aro(g,44,30,8,1);if(t>=5)li(g,.8,()=>{for(const y of[8,26])gblob(g,'glowR',0,y,11+2*pulse(8,y))});if(a>=5)ondas(g,0,0,40,'#c8a8ff',34);if(h>=5)shield(g,0,82,'#c8a8ff')}}})()};

/* ---------- 17 · fénix ---------- */
/* pluma: nace en (0,0) y crece hacia arriba. k elige el juego de colores */
const PLU=[['#fff6dc','#ffc27a','#ff6ab8','#8a5aff','#4ad8ff'],['#ffffff','#ffe0a0','#ff9ac8','#b88aff','#8af0ff'],['#fffbe8','#ffd860','#f0a020','#d07a10','#ffe9a0']];
function pluma(g,x,y,a,L,w,k,vein,bd=0){const b=-L*bd;g.save();g.translate(x,y);g.rotate(a);const P=`M0 4C${w*.95} ${-L*.18} ${w*1.150+b*.35} ${-L*.62} ${b} ${-L}C${-w*.75+b*.75} ${-L*.8} ${-w*.95+b*.15} ${-L*.3} 0 4Z`,C=PLU[k];pa(g,P,lg(g,0,2,0,-L,[0,C[0]],[.2,C[1]],[.46,C[2]],[.74,C[3]],[1,C[4]]));ln(g,`M0 0Q${w*.24+b*.1} ${-L*.5} ${b*.92} ${-L*.94}`,'#ffffffb0',vein?1.300:.9);ln(g,P,k===2?'#8a5208a0':'#3a1a7a90',.9);g.restore()}
const FEN=t=>t>=4?1.160:1;
DRAW[17]=(g,{motor:m,tank:t,hull:h,mag:a})=>{const z=FEN(t);
  /* cola: una pluma larga con ojo, y dos más a los lados */
  const cola=(x,r,L)=>{g.save();g.translate(x,30);g.rotate(Math.PI+r);pluma(g,0,0,0,L*z,6.500,0,1);const y=-L*z*.8;el(g,1.500,y,4.600,6.400,'#2a1060');el(g,1.500,y,3.200,4.700,'#4ad8ff');el(g,1.500,y+.6,1.700,2.400,'#fff6dc');g.restore()};
  if(t>=2)for(const s of[-1,1])cola(s*5,s*-.36,46);cola(0,0,52);
  if(m>=2)mir(g,()=>{pluma(g,6,25,2.500,34,6.500,1,0,-.2);pluma(g,6.500,21,2.150,31,6.500,1,0,-.2)});
  /* alas, de fuera adentro */
  mir(g,()=>{for(let i=6;i>=0;i--)pluma(g,9+i*.7,-12+i*4.400,.74+i*.2,[88,84,76,67,56,45,34][i],[8.500,9.500,9.500,9,8.500,7.500,6.500][i],0,1,.2);
    if(m>=1)for(let i=4;i>=0;i--)pluma(g,8,-11+i*5.500,.86+i*.23,[56,52,46,39,31][i],[8,8.500,8,7.500,6.500][i],1,0,.18);
    if(m>=4)for(let i=3;i>=0;i--)pluma(g,8,-9+i*6,.94+i*.26,[33,31,27,22][i],[7,7,6.500,6][i],2,0,.15);
    if(t>=3)for(let i=0;i<3;i++){const q=.8+i*.34,x=9+Math.sin(q)*(41-i*5),y=-8+i*6-Math.cos(q)*(41-i*5);pa(g,`M${x} ${y-5.500}L${x+3.600} ${y}L${x} ${y+5.500}L${x-3.600} ${y}Z`,lg(g,x-3,y-5,x+3,y+5,'#ffffff','#8af4ff','#2a9ae0'))}
    pa(g,'M6 -20C17 -21 22 -12 19 -2C16 8 12 16 7 24Z',slab(g,6,-20,20,20,h>=3?'wht':'gold'));ln(g,'M8 -18C16 -18 20 -11 17 -3C14.500 5 11.500 12 8 19',h>=3?'#f0ac1c':'#fff6c8',1.500);if(h>=4)ln(g,'M6 -21C18 -22 24 -12 20.500 -2C17 9 13 17 7.500 25','#d8fbff',2.200);if(a>=2)dot(g,54,-86,3.200,'#8af4ff')});
  for(const s of[-1,1])bell(g,s*6.500,32,3.800,8,'gold');
  /* cuerpo */
  const F='M0 -90C3.500 -76 8.500 -62 10 -46C12.500 -26 13 -4 9.500 16C7 28 3.500 36 0 42C-3.500 36 -7 28 -9.500 16C-13 -4 -12.500 -26 -10 -46C-8.500 -62 -3.500 -76 0 -90Z';pa(g,F,TN(g,0,12.500,'wht'));
  clip(g,F,()=>{g.fillStyle=lg(g,0,-30,0,44,[0,'#ffb0d800'],[1,'#c88aff80']);g.fillRect(-14,-30,28,76);pa(g,'M-14 -92H14V-70Q0 -62 -14 -70Z',TN(g,0,8,'gold'));if(h>=3)for(let j=0;j<5;j++)for(let i=-2;i<=2;i++){g.strokeStyle='#a88ac870';g.lineWidth=1;g.beginPath();g.arc(i*6+(j&1?3:0),16+j*5,3.400,0,Math.PI);g.stroke()}
    if(h>=2)for(const s of[-1,1])for(const[w1,q]of[[2.600,'#8a5208'],[1.500,'#ffd860']])ln(g,`M${s*11} -28C${s*3} -24 ${s*3} -16 ${s*9} -12M${s*10} 12C${s*3} 14 ${s*2} 24 ${s*3} 34M${s*7} -66C${s*6} -58 ${s*9} -52 ${s*10} -44`,q,w1);if(t>=1)rr(g,-1.300,10,2.600,28,1.300,'#8af4ff')});
  if(h>=1){for(const s of[-1,1]){g.save();g.scale(s,1);pluma(g,2.500,-83,2.420,29,4,2,0,.3);pluma(g,5,-73,2.540,24,3.600,2,0,.3);g.restore()}pa(g,'M0 -94C3 -86 6.500 -78 6 -68Q0 -61 -6 -68C-6.500 -78 -3 -86 0 -94Z',TN(g,0,6,'gold'));ln(g,'M-2 -82Q-3.500 -76 -3 -70','#ffffffd0',1.400);}
  const cb='M0 -61C5.500 -56 8 -47 7.500 -37C6.500 -29 3 -26 0 -25C-3 -26 -6.500 -29 -7.500 -37C-8 -47 -5.500 -56 0 -61Z';pa(g,'M0 -64.500C7.500 -58 10 -47 9.500 -36C8 -27 4 -23.500 0 -22C-4 -23.500 -8 -27 -9.500 -36C-10 -47 -7.500 -58 0 -64.500Z',TN(g,0,9.500,'gold'));glass(g,cb,()=>{pilot(g,0,-40,7);pa(g,'M-8 -45L0 -61L3 -58L-6 -30Z','#ffffff60')},['','#5a3ad8']);
  /* la estrella del pecho */
  const r=m>=3?9:7;el(g,0,-3,r+3,r+3,TN(g,0,r+3,'gold'));el(g,0,-3,r,r,rg(g,-1,-5,r*1.400,'#ffffff','#fff0b0','#ff9a5a'));if(t>=5){el(g,0,21,6.500,6.500,TN(g,0,6.500,'gold'));el(g,0,21,4.400,4.400,rg(g,-1,20,6,'#ffffff','#a8f4ff','#3a8ae0'))}if(a>=1)dot(g,0,-90,2.600,'#8af4ff')};
MOV[17]={n:({motor:m})=>[[-6.500,41,4.200,30+m*5,m>=5?'wf':'fx'],[6.500,41,4.200,30+m*5,m>=5?'wf':'fx']],
  b:(g,{tank:t,motor:m,mag:a})=>{li(g,.34+.08*pulse(2),()=>{gblob(g,'glowR',0,-14,74);gblob(g,'glowB',0,-20,94)});if(a>=3)haloSol(g,a)},
  f:(g,{motor:m,tank:t,hull:h,mag:a},on)=>{const q=pulse(3.200);li(g,.62+.25*q,()=>{gblob(g,'sunS',0,-3,(m>=3?17:13)+3*q);gblob(g,'glowR',0,-3,16+5*q)});
    /* destellos que recorren las plumas hacia la punta */
    li(g,.9,()=>{for(let i=0;i<8;i++){const u=(clock*.7+i*.37)%1,e=.74+(i*3%7)*.2-u*.16,L=8+u*(72-(i*3%7)*7),s=i&1?1:-1;gblob(g,i%3?'star0':'glowC',s*(9+Math.sin(e)*L),-8+(i*3%7)*4-Math.cos(e)*L,(3+3.500*Math.sin(u*Math.PI)))}});
    if(t>=5)li(g,.8,()=>gblob(g,'glowC',0,21,13+3*pulse(6)));if(a>=1)li(g,.8,()=>gblob(g,'glowC',0,-90,8+3*pulse(5)));if(a>=2)li(g,.9,()=>{for(const s of[-1,1])gblob(g,'glowC',s*54,-86,9+3*pulse(5,s))});if(a>=5)ondas(g,0,-3,40,'#ffd8f0',36);if(h>=5)shield(g,-6,84,'#ffb0f0')}};
/* halo de sol que gira detrás de la cabeza */
function haloSol(g,a){li(g,.75,()=>{g.save();g.translate(0,-40);for(let j=0;j<(a>=4?2:1);j++){const r=j?37:27,n=j?20:14;g.strokeStyle=j?'#ffb0e8':'#ffe08a';g.lineWidth=1.600;g.beginPath();g.arc(0,0,r,0,TAU);g.stroke();for(let i=0;i<n;i++){const q=clock*(j?-.35:.5)+i*TAU/n,l=i&1?4:8;g.beginPath();g.moveTo(Math.cos(q)*(r+2),Math.sin(q)*(r+2));g.lineTo(Math.cos(q)*(r+2+l),Math.sin(q)*(r+2+l));g.stroke()}}g.restore()})}
