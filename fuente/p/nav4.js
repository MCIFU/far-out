/* ==================== naves 22 a 25: avioneta, hidroavión, caza de hélice y supersónico. Y el dirigible, ahora tumbado como los de verdad ==================== */
/* ala vista desde arriba: contorno, luz de proa a popa, costillas y filo */
const ala=(g,p,y0,y1,C,f)=>{pa(g,p,lg(g,0,y0,0,y1,[0,C[0]],[.34,C[1]],[1,C[2]]));if(f)clip(g,p,f)};
const oru=(g,x,y,r,a='#2450c8',b='#ffc21f')=>{el(g,x,y,r,r,'#fff');el(g,x,y,r*.68,r*.68,a);el(g,x,y,r*.3,r*.3,b)};
/* piloto visto a través del cristal de la cabina */
const cab=(g,p,x,y,r,k=['#2a5a9a','#10244f'])=>{pa(g,p,'#1d2544');const q=new Path2D(p);clip(g,q,()=>{g.fillStyle=lg(g,0,y-r*1.6,0,y+r*1.6,...k);g.fillRect(x-30,y-40,60,80);pilot(g,x,y+r*.12,r)})};

/* ---------- 1 · dirigible ---------- */
DRAW[1]=(g,{motor:m,tank:t,hull:h,mag:a})=>{const w=t>=3?68:62,ry=t>=3?30:25,cy=-24,sil=t>=5,E=new Path2D();E.moveTo(w,cy);E.bezierCurveTo(w-4,cy-ry*.95,w*.42,cy-ry,-2,cy-ry);E.bezierCurveTo(-w*.6,cy-ry,-w*.92,cy-ry*.42,-w,cy);E.bezierCurveTo(-w*.92,cy+ry*.42,-w*.6,cy+ry,-2,cy+ry);E.bezierCurveTo(w*.42,cy+ry,w-4,cy+ry*.95,w,cy);const f=h>=4?1.160:.98,X=-w+19;
  /* aletas de cola */
  for(const s of[-1,1])pa(g,`M${X+16} ${cy+s*11}L${X-5*f} ${cy+s*30*f}L${X-18*f} ${cy+s*30*f}L${X-14} ${cy+s*4}Z`,slab(g,X-20,cy+s*30,X+10,cy,s<0?'gold':'gold'));for(const s of[-1,1])ln(g,`M${X-9*f} ${cy+s*28*f}L${X-6} ${cy+s*9}`,'#8a5a08',1.300);
  g.fillStyle=lg(g,0,cy-ry,0,cy+ry,...(sil?[[0,'#ffffff'],[.4,'#d8e2f0'],[.72,'#93a5c6'],[1,'#4a5a84']]:[[0,'#a8f6e6'],[.36,'#2fbfae'],[.74,'#12807a'],[1,'#07403f']]));g.fill(E);
  clip(g,E,()=>{for(const q of[-.62,-.24,.2,.58]){g.strokeStyle=sil?'#48527a50':'#063a3a58';g.lineWidth=1.200;g.beginPath();g.ellipse(0,cy,w,Math.abs(q)*ry,0,q<0?Math.PI:0,q<0?TAU:Math.PI);g.stroke()}
    if(sil)for(const x of[-34,-2,30])pa(g,`M${x} -70H${x+11}V20H${x}Z`,lg(g,0,cy-ry,0,cy+ry,'#8ff0dc','#22b0a0','#0a4c4a'));
    if(h>=3)for(let i=-6;i<=6;i++)ln(g,`M${i*10} -70Q${i*10+(i>0?5:-5)} ${cy} ${i*10} 20`,'#ffffff70',1.400);
    if(h>=2)for(const x of[-20,18]){ln(g,`M${x} -70V20`,'#6a3a18',5);ln(g,`M${x-1} -70V20`,'#c98a4a',1.400)}
    pa(g,`M${w-(h>=1?20:12)} -70Q${w-(h>=1?12:6)} ${cy} ${w-(h>=1?20:12)} 20H${w+10}V-70Z`,h>=1?lg(g,0,cy-ry,0,cy+ry,'#ffffff','#c3cfe4','#6a7aa8'):lg(g,0,cy-ry,0,cy+ry,...MT.gold));if(h>=1)bolts(g,[-16,-9,-2,5,12].map(y=>[w-16+Math.abs(y+2)*-.14,cy+2+y]));
    pa(g,`M${-w} ${cy-ry*.62}Q0 ${cy-ry*1.050} ${w} ${cy-ry*.5}L${w} ${cy-ry*.72}Q0 ${cy-ry*1.300} ${-w} ${cy-ry*.86}Z`,'#ffffff60')});
  /* pala del timón y estrella */
  pa(g,`M${X-2} ${cy-3}H${X-22*f}V${cy+5}H${X-2}Z`,slab(g,X-26,cy-3,X,cy+5,'red'));g.save();g.translate(sil?14:-2,cy-1);g.scale(.72,.72);pa(g,STAR5(12),sil?'#e0382c':'#fff4dc');g.restore();
  if(t>=4)for(const[W1,q]of[[4.400,'#6a3a08'],[2.600,'#ffd04a']])ln(g,`M-26 ${cy+ry-3}Q0 ${cy+ry+9} 26 ${cy+ry-3}`,q,W1);
  /* cables y góndola */
  for(const x of[-22,-9,9,22])ln(g,`M${x} ${cy+ry-3}L${x*.72} 16`,'#1d2544',1.300);
  if(m>=1)for(const s of m>=2?[-1,1]:[-1]){ln(g,`M${s*16} 22L${s*43} 16`,'#1d2544',4.600);ln(g,`M${s*16} 22L${s*43} 16`,'#c89030',2.400);rr(g,s*46-5.500,10,11,18,5,TN(g,s*46,5.500,m>=4?'red':'gold'));rr(g,s*46-5.500,18,11,2.600,0,'#fff')}
  const kG=h>=5?'steel':'cop';pa(g,'M-27 14H27Q31 14 30 19L26 34Q24 38 19 38H-19Q-24 38 -26 34L-30 19Q-31 14 -27 14Z',TN(g,0,29,kG));rr(g,-29,24,58,2.800,0,h>=5?'#22b0a0':'#8a4a18');win(g,0,23,9,'gold',.8);for(const x of[-19,19]){el(g,x,21,4.400,4.400,'#6a3410');el(g,x,21,3.200,3.200,'#ffe9a0');el(g,x-1,20,1,1,'#fff')}if(h>=5)bolts(g,[[-26,17],[26,17],[-22,34],[22,34],[-11,34],[11,34]],1.100,'#48527a');
  if(t>=1){const z=t>=2?1.150:.85;for(const s of[-1,1])bottle(g,s*(31+3*z),30-8*(z-1),8.500*z,19*z,t>=4?'gold':'wht')}
  colg(g,0,37,54,a)};
MOV[1]={f:(g,{motor:m,tank:t,mag:a},on)=>{const sp=on>0?26:3,c1=m>=3?'#eef2fa':'#c08040',r=m>=3?17:14;if(!m){prop(g,-34,16,9,2,sp,c1);prop(g,34,16,9,2,-sp,c1)}else for(const q of m>=2?[-1,1]:[-1]){prop(g,q*46,8,r,m>=5?4:2,sp*q,c1);if(m>=5)prop(g,q*46,30,r*.86,4,-sp*q,c1)}elec(0,55)(g,{mag:a})}};

/* ---------- 22 · avioneta de monte ---------- */
DRAW[22]=(g,{motor:m,tank:t,hull:h,mag:a})=>{const C=h>=5?['#ffffff','#dfe7f3','#7a8ab4']:MT.yel,K=h>=5?'#e0382c':'#1d2544',W=t>=5?66:60;
  /* ruedas gordas, por delante del ala */
  for(const s of[-1,1]){const r=h>=2?8:5;ln(g,`M${s*7} -14L${s*17} -25`,K,4);ln(g,`M${s*7} -14L${s*17} -25`,'#c3cfe4',2);rr(g,s*18-r*.62,-26-r,r*1.240,r*2,r*.6,'#1d2544');rr(g,s*18-r*.3,-26-r*.5,r*.6,r,1.500,'#8794b8')}
  /* cola */
  mir(g,()=>ala(g,'M0 40Q14 37 25 41Q28 46 24 51Q12 54 0 52Z',38,53,C,()=>{ln(g,'M2 47L25 47.500','#0004',1.100);if(h>=4)ln(g,'M0 40Q14 37 25 41','#ffffff',2.400)}));
  colg(g,0,50,66,a);
  const F='M-9 -34Q-11 -10 -9 10L-3 50H3L9 10Q11 -10 9 -34Z';pa(g,F,tone(g,0,10,...C));clip(g,F,()=>{pa(g,'M-12 4L12 20V27L-12 11Z',K);for(const y of[32,40])ln(g,`M-9 ${y}H9`,'#0003',.9)});
  /* ala alta */
  if(h>=1)mir(g,()=>{ln(g,'M8 6L36 -8',K,3.600);ln(g,'M8 6L36 -8','#dfe7f3',1.800)});
  const w=`M0 -21H${W-8}Q${W} -20 ${W} -11Q${W} -2 ${W-9} 0L0 1Z`;pa(g,`M${-W+8} 1Q0 8 ${W-8} 1V6Q0 13 ${-W+8} 6Z`,'#0a103430');
  mir(g,s=>ala(g,w,-22,2,C,()=>{for(let i=1;i<8;i++)ln(g,`M${i*8} -23V4`,'#0000002a',1);ln(g,`M${W*.42} -4.500H${W-7}`,'#0004',1.100);pa(g,`M${W-20} -24L${W-10} -24L${W-16} -10H${W-9}L${W-24} 4L${W-19} -8H${W-26}Z`,K);if(t>=5)pa(g,`M${W-7} -24H${W+4}V6H${W-7}Z`,'#e0382c');if(h>=4)ln(g,`M0 -20H${W-8}Q${W-1} -19 ${W-1} -11`,'#ffffff',2.600)}));
  if(t>=1){const z=[0,.8,.95,1.080,1.200,1.200][t];for(const s of[-1,1]){rr(g,s*24-8*z,-12-6*z,16*z,12*z,4*z,TN(g,s*24,8*z,t>=3?'steel':'cop'));rr(g,s*24-1.800,-13.500-6*z,3.600,3,1,'#dfe7f3')}}
  /* cabina: el techo es de cristal */
  cab(g,h>=3?'M-10 -20Q0 -27 10 -20L9 2Q0 6 -9 2Z':'M-8.500 -18Q0 -23 8.500 -18L7.500 0Q0 3 -7.500 0Z',0,-9,7.200);ln(g,h>=3?'M-10 -20Q0 -27 10 -20L9 2Q0 6 -9 2Z':'M-8.500 -18Q0 -23 8.500 -18L7.500 0Q0 3 -7.500 0Z',h>=3?'#dfe7f3':'#8a5a08',1.700);ln(g,'M-6 -17Q-2 -20 2 -20','#ffffffd0',1.600);
  /* morro */
  if(m>=2)for(const s of[-1,1]){ln(g,`M${s*8} -34L${s*13} -27V-22`,'#1d2544',4);ln(g,`M${s*8} -34L${s*13} -27V-22`,'#d0803a',2.200)}
  pa(g,'M-10 -30Q-11 -46 -5 -49H5Q11 -46 10 -30Z',TN(g,0,10,m>=3?'red':h>=5?'wht':'yel'));for(const x of[-4.600,4.600]){el(g,x,-42,2.600,3.200,'#0c1024');el(g,x,-42.500,1.500,1.200,'#48527a')}ln(g,'M-10 -33H10',K,1.600)};
MOV[22]={f:(g,{motor:m,mag:a},on)=>{prop(g,0,-51,m>=4?25:21,m>=5?4:m>=4?3:2,on>0?26:3,m>=1?'#eef2fa':'#a8541c');elec(0,67)(g,{mag:a})}};

/* ---------- 23 · hidroavión ---------- */
DRAW[23]=(g,{motor:m,tank:t,hull:h,mag:a})=>{const R=h>=5,C=R?MT.red:['#ffffff','#e2eaf5','#8a9ac0'],K='#1d2544';
  /* cola doble */
  mir(g,()=>{ala(g,'M0 41Q16 38 29 42Q31 47 28 52Q14 55 0 52Z',39,54,C,()=>ln(g,'M2 48L29 48.500','#0003',1.100));rr(g,25,36,5,20,2.400,TN(g,27.500,2.500,R?'wht':'red'))});
  /* flotadores de las puntas */
  mir(g,()=>{const z=h>=2?1.250:1;ln(g,'M50 -8V6',K,3.400);pa(g,`M50 ${-22*z}Q${50+7*z} ${-10*z} ${50+5.500*z} ${12*z}H${50-5.500*z}Q${50-7*z} ${-10*z} 50 ${-22*z}Z`,TN(g,50,6.500*z,t>=5?'yel':'org'));ln(g,`M${50-3*z} ${6*z}H${50+3*z}`,'#fff',1.800);if(t>=5)rr(g,47.500,-10,5,7,1.500,'#dfe7f3')});
  /* casco de barco */
  const F='M0 -58Q12 -50 14 -30L13 12L4.500 52H-4.500L-13 12L-14 -30Q-12 -50 0 -58Z';pa(g,F,tone(g,0,14,...C));clip(g,F,()=>{pa(g,'M-16 -60H16V-38Q0 -46 -16 -38Z',h>=1?steel(g,0,14):R?'#fff':'#e0382c');ln(g,'M-14 -30Q0 -38 14 -30',R?'#ffc21f':'#2f68dc',3);if(h>=3){ln(g,'M0 -58V50','#48527a',4.400);ln(g,'M-.8 -58V50','#dfe7f3',1.800)}for(const y of[22,31,40])ln(g,`M-12 ${y}H12`,'#0003',.9);if(h>=4)for(const y of[-24,16,26,35])bolts(g,[[-9,y],[-4,y],[4,y],[9,y]],.8,'#48527a')});
  /* ala y góndolas */
  pa(g,'M-58 6Q0 14 58 6V10Q0 18 -58 10Z','#0a103428');mir(g,()=>ala(g,'M0 -15H52Q60 -14 60 -5Q60 4 51 6L0 7Z',-16,8,C,()=>{for(let i=1;i<8;i++)ln(g,`M${i*8} -17V9`,'#00000022',1);ln(g,'M26 2H54','#0004',1.100);pa(g,'M43 -17H49V9H43Z',R?'#fff':'#e0382c');pa(g,'M52 -17H55V9H52Z',R?'#fff':'#e0382c')}));mir(g,()=>oru(g,34,-4,5.400));
  if(t>=1){const z=[0,.8,.95,1.080,1.200,1.300][t];for(const s of[-1,1]){tub(g,s*42,-12,6.500*z,17*z,3,t>=4?'steel':'org');rr(g,s*42-1.500,-14.500,3,3.500,1,'#dfe7f3')}}
  cab(g,'M-8 -26Q0 -34 8 -26L7.500 -14Q0 -11 -7.500 -14Z',0,-20,6.400);ln(g,'M-8 -26Q0 -34 8 -26L7.500 -14Q0 -11 -7.500 -14Z','#dfe7f3',1.700);
  for(const s of[-1,1]){const x=s*23,k=m>=5?'blk':m>=3?'steel':'org';pa(g,`M${x-6.500} -24H${x+6.500}L${x+5} ${m>=2?14:8}Q${x} ${m>=2?21:15} ${x-5} ${m>=2?14:8}Z`,TN(g,x,6.500,k));if(m>=4)rr(g,x-6.300,-11,12.600,3,0,'#e0382c');el(g,x,-25,m>=5?4.600:6.200,4.400,m>=5?steel(g,x,5):'#48527a');ln(g,`M${x-6} -16H${x+6}`,'#ffc21f',2)}
  colg(g,0,52,66,a)};
MOV[23]={f:(g,{motor:m,mag:a},on)=>{for(const s of[-1,1])prop(g,s*23,-30,m>=1?17:14,m>=5?4:m>=1?3:2,(on>0?27:3)*s,m>=5?'#1d2544':m>=1?'#eef2fa':'#a8541c');elec(0,67)(g,{mag:a})}};

/* ---------- 24 · caza de hélice ---------- */
DRAW[24]=(g,{motor:m,tank:t,hull:h,mag:a})=>{const S5=h>=5,C=S5?['#ffffff','#c3cfe4','#5a6a94']:['#b8c88a','#6f8a4a','#2e4420'],K='#1d2544',L=t>=4?6:0;
  mir(g,()=>ala(g,`M0 ${37+L}Q13 ${34+L} 24 ${39+L}Q27 ${45+L} 21 ${50+L}Q10 ${53+L} 0 ${50+L}Z`,35+L,52+L,C,()=>{ln(g,`M2 ${46+L}L23 ${46+L}`,'#0004',1.100);if(h>=4)ln(g,`M0 ${37+L}Q13 ${34+L} 24 ${39+L}`,'#fff',2.200)}));
  colg(g,0,50+L,65+L,a);
  /* alas elípticas */
  pa(g,'M-52 6Q0 20 52 6L40 16Q0 28 -40 16Z','#0a103430');
  mir(g,()=>ala(g,'M0 -15C24 -18 46 -14 58 -1C60 3 57 7 51 9C36 14 18 16 0 16Z',-17,17,C,()=>{if(!S5){el(g,30,-6,16,7,'#4a6430',.2);el(g,48,6,12,6,'#4a6430',-.3)}pa(g,'M15 -20H20V20H15Z','#fff');pa(g,'M20 -20H25V20H20Z',K);pa(g,'M25 -20H30V20H25Z','#fff');ln(g,'M30 9L52 5','#0004',1.100);if(h>=4)ln(g,'M0 -14C24 -17 46 -13 57 0','#ffffff',2.600);if(h>=2)rr(g,34,-10,9,9,1.500,'#8794b8'),bolts(g,[[36,-8],[41,-8],[36,-3],[41,-3]],.8)}));
  mir(g,()=>oru(g,44,0,5.800,'#2450c8','#e0382c'));for(const s of[-1,1])for(const x of[36,40])rr(g,s*x-1,-23,2,10,.8,'#48527a');
  if(t>=1){const z=[0,.8,.95,1.080,1.080,1.220][t];for(const s of[-1,1]){const w=8.500*z;tub(g,s*33,-5,w,25*z,4,t>=5?'steel':'org');pa(g,`M${s*33-w/2} -2Q${s*33} -14 ${s*33+w/2} -2Z`,'#fff4dc')}}
  /* fuselaje */
  const F=`M-8 -48Q-11.500 -20 -10 6L-3 ${50+L}H3L10 6Q11.500 -20 8 -48Z`;pa(g,F,S5?steel(g,0,11):tone(g,0,11,...C));clip(g,F,()=>{for(const y of[20,29,38])ln(g,`M-10 ${y+L*.5}H10`,'#0004',.9);pa(g,`M-12 ${30+L}H12V${36+L}H-12Z`,S5?'#e0382c':'#fff')});
  pa(g,`M0 ${28+L}Q4.500 ${38+L} 2.400 ${54+L}H-2.400Q-4.500 ${38+L} 0 ${28+L}Z`,S5?'#e0382c':C[2]);
  if(m>=2)for(const s of[-1,1]){rr(g,s*10.500-2.200,-38,4.400,m>=4?17:12,2,TN(g,s*10.500,2.200,m>=3?'steel':'cop'))}
  const c1=h>=1?'M0 -20C6.500 -20 8.500 -11 8 -2C7.500 6 3 10 0 10C-3 10 -7.500 6 -8 -2C-8.500 -11 -6.500 -20 0 -20Z':'M-7 -14Q0 -19 7 -14V1Q0 6 -7 1Z';cab(g,c1,0,-5,7);ln(g,c1,h>=1?'#ffffffc0':'#c3cfe4',1.700);if(h<1)ln(g,'M-7 -7H7','#c3cfe4',1.300);ln(g,'M-4.500 -13Q-2 -16 1 -16.500','#ffffffe0',1.900);
  /* morro, con o sin dientes */
  pa(g,'M-8.500 -40Q-9 -53 0 -54Q9 -53 8.500 -40Z',TN(g,0,9,S5?'red':m>=1?'red':'yel'));
  if(h>=3){pa(g,'M-10 -42Q0 -33 10 -42L9 -32Q0 -22 -9 -32Z','#7a120e');pa(g,'M-10 -42L-7.500 -36L-5 -39.500L-2.500 -34.500L0 -38L2.500 -34.500L5 -39.500L7.500 -36L10 -42Q0 -34.500 -10 -42Z','#fff');pa(g,'M-9 -32L-6 -34L-3.500 -29.500L0 -32.500L3.500 -29.500L6 -34L9 -32Q0 -22.500 -9 -32Z','#fff');for(const s of[-1,1]){el(g,s*7,-46,2.500,2.700,'#fff');el(g,s*7.300,-46,1.300,1.500,'#101538')}}
};
MOV[24]={f:(g,{motor:m,mag:a,tank:t},on)=>{const n=m>=1?4:3;prop(g,0,-56,23,n,on>0?28:3,m>=1?'#1d2544':'#8a5426');if(m>=5)prop(g,0,-61,21,4,-28,'#e0382c');elec(0,t>=4?72:66)(g,{mag:a})}};

/* ---------- 25 · supersónico ---------- */
DRAW[25]=(g,{motor:m,tank:t,hull:h,mag:a})=>{const L=t>=3?6:0,hot=h>=5,C=hot?['#5a668c','#2a3252','#0c1024']:['#ffffff','#e6ecf6','#93a3c6'],K='#1d2544',acc=hot?'#ff7a2a':'#2f68dc';
  /* motores */
  const nz=x=>{rr(g,x-5.400,18,10.800,28,2.600,TN(g,x,5.400,hot?'blk':'steel'));if(m>=1){rr(g,x-5.400,16,10.800,5,1,K);ln(g,`M${x-3.500} 18.500H${x+3.500}`,'#8794b8',1.200)}bell(g,x,44,m>=4?6.400:5.200,m>=4?11:7,m>=4?'cop':'drk')};
  for(const x of m>=3?[-31,-19,19,31]:m>=2?[-31,-19,19]:[-19,19])nz(x);
  /* ala ojival */
  const W='M0 -34C6 -22 10 -12 17 -2C28 13 45 22 52 35Q54 41 48 41L0 40Z';mir(g,()=>{pa(g,W,lg(g,0,-30,30,44,...C));clip(g,W,()=>{ln(g,'M8 33H50M20 41L22 12M34 41L34 22',hot?'#ffffff28':'#48527a50',1);if(t>=2){rr(g,22,20,16,10,3,acc+'70');ln(g,'M22 25H38','#ffffffa0',1)}pa(g,'M44 20L54 34V42H46Z',acc);if(h>=3)ln(g,'M0 -34C6 -22 10 -12 17 -2C28 13 45 22 52 35','#ffffff',3)});if(a>=2)coil(g,43,33,4.600,2,2.400)});
  /* derivas */
  if(h>=4)mir(g,()=>{pa(g,'M12 18L17 38V50L12 47Z',slab(g,12,18,18,50,hot?'org':'blu'));ln(g,'M14.500 26L15 46','#ffffff80',1.200)});
  /* fuselaje */
  const F=`M0 ${-70-L}C3.500 ${-58-L} 7 ${-46-L} 7.600 -30L8 40Q8 48 3 54H-3Q-8 48 -8 40L-7.600 -30C-7 ${-46-L} -3.500 ${-58-L} 0 ${-70-L}Z`;pa(g,F,tone(g,0,8,...C));clip(g,F,()=>{pa(g,`M-10 ${-80-L}H10V${-57-L}Q0 ${-54-L} -10 ${-57-L}Z`,h>=1?steel(g,0,5):acc);for(let i=0;i<11;i++)for(const s of[-1,1])rr(g,s*5.200-.9,-26+i*5,1.800,2.400,.7,hot?'#ffc86a':'#1d2f7a');pa(g,'M-1.200 -30H1.200V54H-1.200Z',acc)});
  if(h>=2){pa(g,`M-5.500 ${-46-L}Q0 ${-53-L} 5.500 ${-46-L}L4 ${-41-L}H-4Z`,'#dfe7f3');ln(g,`M-5.500 ${-46-L}Q0 ${-53-L} 5.500 ${-46-L}`,'#fff',1.400)}
  const cy=-37-L*.6;cab(g,`M-6.400 ${cy-5}Q0 ${cy-12} 6.400 ${cy-5}L6.800 ${cy+6}Q0 ${cy+9} -6.800 ${cy+6}Z`,0,cy,6.200);ln(g,`M-6.400 ${cy-5}Q0 ${cy-12} 6.400 ${cy-5}`,'#ffffffd0',1.500);
  pa(g,'M0 22Q4 32 2.400 58H-2.400Q-4 32 0 22Z',hot?'#ff7a2a':'#2f68dc');ln(g,'M0 26V56','#ffffffa0',1.200);
  if(t>=1)tub(g,0,44,7,15,3,'org');if(t>=4)for(const s of[-1,1])tub(g,s*10.500,-14,5.600,24,2.600,hot?'red':'teal');if(t>=5)for(const s of[-1,1]){ln(g,`M${s*10.500} -12V8`,'#c8f4ff',1.500);el(g,s*10.500,-15,2.200,2.200,'#e8fcff')}
  if(a>=1){ln(g,`M0 ${-69-L}V${-82-L}`,'#dfe7f3',1.800);dot(g,0,-83-L,2)}if(a>=3){rr(g,-3.500,-18,7,5,2,'#22b0a0');ln(g,'M0 -18V-25','#c8fff4',1.300)}};
MOV[25]={n:({motor:m})=>{const c1=m>=5?'bl':'or',l=m>=4?34:22+m*2,w=m>=4?5:3.800;return(m>=3?[-19,19,-31,31]:m>=2?[-19,19,-31]:[-19,19]).map(x=>[x,m>=4?54:50,w,l,c1])},
  f:(g,{mag:a,tank:t})=>{const L=t>=3?6:0;if(a>=1)li(g,pulse(7),()=>gblob(g,'glowC',0,-83-L,8));if(a>=4)for(const s of[-1,1])spark(g,s*43,30,s*8,-22,'#a8f4ff',4);if(a>=5)ondas(g,0,-4,34)}};
