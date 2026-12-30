/* --- cielo --- */
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const SKY=[[[0,'#1b4793','#4c8fcc','#f2c49a','#ff9a68'],[1500,'#1f60b0','#55a6de','#b4dbee','#f6e3c2'],[3000,'#1855a4','#4598da','#8fd0ee','#d4f0f8'],[7000,'#0a2766','#1d5bab','#4a97d4','#8cc9ec'],[13000,'#040924','#0b1c56','#1d4694','#4584cc'],[21000,'#02041280','#060c2e','#0c194e','#152c66'],[30000,'#02030e','#04071c','#081032','#0c1743']],
  [[0,'#02030e','#04071c','#080f30','#0d1840'],[15000,'#020a14','#041a28','#08303e','#0d4650'],[34000,'#050612','#140c22','#2a1428','#40202a'],[52000,'#0a0508','#241012','#4c201a','#7a3a24']]].map(w=>w.map(k=>[k[0],...k.slice(1).map(hex)]));
function sky(d){const Y=!S.world&&SKYH[hour()]||SKY[S.world];let i=1;while(i<Y.length-1&&d>Y[i][0])i++;const a=Y[i-1],b=Y[i],t=clamp((d-a[0])/(b[0]-a[0]),0,1);
  const g=c.createLinearGradient(0,0,0,H);[0,.42,.78,1].forEach((p,j)=>g.addColorStop(p,`rgb(${a[j+1].map((v,n)=>Math.round(lerp(v,b[j+1][n],t)))})`));c.fillStyle=g;c.fillRect(-W2-30,-60,PW+W2*2+60,H+120)}
const STARS=[...Array(120)].map((_,i)=>({x:seed(i),y:seed(i+200),r:.6+seed(i+400)*1.4,p:.02+seed(i+600)*.09,c:['#ffffff','#cfe2ff','#ffe6c4'][i%3],b:i<9}));
const CLOUDS=[...Array(66)].map((_,i)=>{const bank=i>39&&i<60,ci=i>=60;return{p:bank?4080+seed(i+31)*520:ci?4900+seed(i)*1500:240+i*98+seed(i)*70,x:seed(i+50),k:i%3,s:bank?1+seed(i+9)*.6:ci?1.5:(.42+seed(i+9)*.62)*(i<8?.75:1),a:ci?.35:.96}}).sort((a,b)=>a.s-b.s);
const span=()=>PW+W2*2;
function stars(a,d){if(a<=0)return;const sw=(G.x-PW/2)*-.03;
  for(const s of STARS){const y=((s.y*H*1.2+d*s.p)%(H*1.2))-H*.1,x=-W2+s.x*span()+sw,tw=.5+.5*Math.sin(clock*1.3+s.x*60);c.globalAlpha=a*(.4+.6*tw);if(s.b){add_(1);blob('star0',x,y,4+tw*3);add_(0)}else{c.fillStyle=s.c;c.fillRect(x,y,s.r,s.r)}}
  const n0=Math.floor(clock*.21),q=(clock*.21)%1;if(a>.5&&q<.1){const u=q/.1,x=-W2+seed(n0+7)*span(),y=seed(n0+17)*H*.5,L=60+seed(n0)*50,X=x+u*190,Y=y+u*92;add_(1);c.globalAlpha=a*Math.sin(u*Math.PI);c.strokeStyle=lg(c,X-L,Y-L*.48,X,Y,'#9fc8ff00','#ffffff');c.lineWidth=1.8;c.beginPath();c.moveTo(X-L,Y-L*.48);c.lineTo(X,Y);c.stroke();blob('star0',X,Y,6);add_(0)}c.globalAlpha=1}
const L0=()=>-W2-14,R0=()=>PW+W2+14;
function hill(y,amp,f,ph,col,bot=700,n=.35){c.fillStyle=col;c.beginPath();c.moveTo(L0(),y+bot);for(let x=L0();x<=R0()+13;x+=13)c.lineTo(x,y+Math.sin(x*f+ph)*amp+Math.sin(x*f*2.3+ph*2)*amp*n);c.lineTo(R0(),y+bot);c.fill()}
function pad(gy,cx){c.fillStyle=lg(c,cx-92,0,cx+92,0,'#eaf0fa','#c3cfe4','#8494b6');c.beginPath();c.moveTo(cx-92,gy);c.lineTo(cx+92,gy);c.lineTo(cx+118,gy+26);c.lineTo(cx-118,gy+26);c.fill();ln(c,`M${cx-92} ${gy}H${cx+92}`,'#ffffffc0',1.5);
  c.fillStyle=lg(c,cx-118,0,cx+118,0,'#7d8cb4','#48527a');c.fillRect(cx-118,gy+26,236,12);rr(c,cx-28,gy-2,56,7,2,lg(c,cx-28,0,cx+28,0,'#2b3f7a','#0c1b47'));for(let i=0;i<8;i++){c.fillStyle=i%2?'#ffc93c':'#17306b';c.fillRect(cx-116+i*29,gy+28,29,5)}}
function tower(gy,cx,col=['#ff7a5a','#8e1a14']){const tx=cx-78,th=G.tower,n=Math.max(2,Math.round(th/23)),h=th/n;ln(c,`M${tx-13} ${gy}V${gy-th}M${tx+13} ${gy}V${gy-th}`,lg(c,tx-15,0,tx+15,0,...col),5);
  let s='';for(let i=0;i<n;i++){const y=gy-i*h;s+=`M${tx-13} ${y}L${tx+13} ${y-h}M${tx+13} ${y}L${tx-13} ${y-h}M${tx-13} ${y-h}H${tx+13}`}ln(c,s,lg(c,tx-15,0,tx+15,0,...col),2.6);
  c.fillStyle=col[0];c.fillRect(tx-18,gy-th-8,36,9);c.fillStyle=col[1];c.fillRect(tx-18,gy-th-2,36,3);c.fillRect(tx-1.5,gy-th-30,3,24);const on=Math.sin(clock*4)>0;el(c,tx,gy-th-31,3,3,'#8e1a14');if(on){add_(1);blob('glowR',tx,gy-th-31,16);add_(0)}
  const arm=G.mode==='hangar'?1:clamp(1-G.t*1.5,0,1);if(arm>0){c.fillStyle=col[1];c.fillRect(tx+13,gy-Math.min(92,th-14),38*arm,6);c.fillStyle=col[0];c.fillRect(tx+13,gy-Math.min(92,th-14),38*arm,2)}}
const tree=(x,y,r)=>{el(c,x+r*.4,y+2,r*1.4,2.4,'#0c3a3450');c.fillStyle='#5a3a1c';c.fillRect(x-1.2,y-r*.5,2.4,r*.7);el(c,x,y-r*1.1,r,r*1.15,lg(c,x-r,0,x+r,0,'#1f5a50','#5aa884'))};
const house=(x,y,s,a='#fff4dc',b='#d8452f')=>{c.fillStyle=lg(c,x,0,x+20*s,0,'#c9b89a',a);c.fillRect(x,y-11*s,20*s,11*s);pa(c,`M${x-2*s} ${y-11*s}L${x+10*s} ${y-19*s}L${x+22*s} ${y-11*s}Z`,b);c.fillStyle='#ffd98a';c.fillRect(x+4*s,y-8*s,4*s,4*s);c.fillRect(x+12*s,y-8*s,4*s,4*s);if(XMAS){pa(c,`M${x-2.4*s} ${y-10.6*s}L${x+10*s} ${y-19.6*s}L${x+22.4*s} ${y-10.6*s}L${x+19*s} ${y-12*s}L${x+10*s} ${y-17*s}L${x+1*s} ${y-12*s}Z`,'#fff');if(s>1)for(let i=0;i<8;i++){const q=i/7,X=x+q*20*s,Y=y-10*s+Math.sin(q*Math.PI)*2.4*s,on=Math.sin(clock*5+i*2)>-.2;el(c,X,Y,1.7,2,['#ff5a48','#ffc93c','#35d0bd','#6ab4f0'][i%4]);if(on){add_(1);c.globalAlpha=.6;blob(['glowR','sun','glowC','glowB'][i%4],X,Y,7);c.globalAlpha=1;add_(0)}}}};
/* paisaje lejano: se hunde despacio mientras subes, así un globo tiene algo que mirar. Lo quieto va en una imagen guardada; aquí solo se anima lo que se mueve */
/* la luna de noche: al despegar se aparta al hueco entre la torre y el rascacielos. tapL: lo que esta vez le pasa por delante */
let tapL=[];const moonAt=(y0,d)=>{const q=G.mode==='hangar'||G.mode==='title'?0:G.mode==='fly'?clamp(G.t/2.600,0,1):1,e=q*q*(3-2*q);const k=clamp((d-3200)/2400,0,1),u=k*k*(3-2*k),y=y0-150-lerp(0,H*.27+d*.04,e);return[lerp(PW/2+lerp(118,54,e)+(G.x-PW/2)*-.04,300,u),lerp(y,210,u)]};
const tapa=(o,x,y,w,h,a=1,q=1)=>{if(hour()===3&&!S.world)tapL.push([o,x,y,w,h,a,q])};
function sunBack(y0,d){tapL.length=0;if(y0-130>H+200||d>6500)return;if(hour()===3){const[x,y]=moonAt(y0,d);add_(1);c.globalAlpha=.7;blob('glowB',x,y,120);c.globalAlpha=1;add_(0)}}
/* el halo del sol ya sumado en una imagen */
function solG(x,y){const k='sol'+(hour()===2?1:0);if(!SP[k])mk(k,540,540,g=>{const r=hour()===2?270:230;g.imageSmoothingQuality='high';g.drawImage(SP.sun.o,-r,-r,r*2,r*2);g.drawImage(SP.sun.o,-100,-100,200,200)},.6);blob(k,x,y,270)}
function farland(y0,d){
  if(y0-130>H||d>6500)return;const L=L0(),w=R0()-L,cx=PW/2,sw=(G.x-PW/2)*-.04,l=lnd();c.save();c.translate(sw,0);
  const nt=hour()===3;
  for(let i=0;i<5;i++){const t=(clock*9+seed(i)*30)%(w+160),x=L-60+t+Math.abs(i-2)*-9,y=y0-168+Math.abs(i-2)*6+Math.sin(clock*.4)*6,f=Math.sin(clock*7+i)*3;ln(c,`M${x-6} ${y-f}Q${x-2} ${y-3+f*.3} ${x} ${y}Q${x+2} ${y-3+f*.3} ${x+6} ${y-f}`,'#2b345490',1.4)}
  const s=landSprite(l);c.drawImage(s.o,-W2-50,y0-190,s.w,s.h);
  if(l===0){for(let i=0;i<15;i++){const q=i/20,x=cx+118+Math.sin(clock*1.6+i*1.9)*(5+q*20);c.globalAlpha=.75-q*.4;c.fillStyle='#ffe6b8';c.fillRect(x-(9+q*19),y0-33+i*2.4,18+q*38,1.2)}c.globalAlpha=1;
    if(Math.sin(clock*2)>.2){add_(1);blob('sun',cx+87,y0-18,20);add_(0)}
    c.save();c.translate(cx-64,y0+7);c.rotate(clock*.9);for(let i=0;i<4;i++){c.rotate(Math.PI/2);c.fillStyle='#fff8e8';c.fillRect(-1.6,2,3.2,15);ln(c,'M0 0V17','#7a5a34',.8)}c.restore()}
  if(l>5)vivo(l-5,y0,L,w,nt);
  if(l===0||l===2||l===4)for(let i=0;i<(l===4?6:3);i++){const x=L+((seed(i+61)*w+clock*(2+i%3))%w),y=l===2?y0+34+i*8:l===4?y0-6+i*i*7+i*9:y0-24+i*9,z=l===4?1+i*.16:1;c.save();c.translate(x,y);c.scale(z,z);pa(c,'M-6 0H6L4 3H-4Z','#7a3a2a');pa(c,'M0 -1V-11L6 -2Z','#fff');c.restore()}
  if(l===3)for(let i=0;i<2;i++){const t=(clock*.03+i*.5)%1,x=L-30+t*(w+60),y=y0+70+i*46;for(let k=0;k<4;k++){const X=x-k*17,Y=y+Math.sin(clock*5+k)*.8;ln(c,`M${X-4} ${Y}v7M${X+4} ${Y}v7`,'#7a4a24',1.4);el(c,X,Y-2,6,3.4,'#8a5628');el(c,X-1,Y-5,2.6,2.4,'#8a5628');ln(c,`M${X+5} ${Y-3}Q${X+9} ${Y-3} ${X+9} ${Y-8}`,'#8a5628',1.8);el(c,X+10,Y-9,2.2,1.4,'#8a5628')}}
  if(l===5||l===1)for(let i=0;i<2;i++){const x=L+((seed(i+80)*w+clock*(3+i*2))%w),y=y0-112-i*26;ln(c,`M${x-9} ${y-Math.sin(clock*3+i)*3}Q${x} ${y+3} ${x+9} ${y-Math.sin(clock*3+i)*3}`,'#1d2544b0',2)}
  for(let i=0;i<(l<2?3:1);i++){const x=L+((seed(i+80)*w+clock*(1.5+i*.6))%w),y=y0-104-i*34+Math.sin(clock*.5+i)*5;c.globalAlpha=.85;put('globe',x,y,0,.2+i*.05);c.globalAlpha=1}
  c.restore();
  if(!nt&&d<3600)rayA=[cx+118+sw,y0-[92,190,74][hour()],(hour()===1?.4:.85)*clamp((3600-d)/2400,0,1)];
}
/* humo de chimenea */
const smoke=(x,y,s=1)=>{for(let i=0;i<5;i++){const t=(clock*.26+i/5)%1;c.globalAlpha=.55*(1-t)*Math.min(1,t*6);blob('puff',x+t*16*s+Math.sin(clock+i)*2,y-t*38*s,(3+t*9)*s)}c.globalAlpha=1};
/* la base crece con cada nave: prado, aeródromo, patio de chatarra, rampa y centro espacial */
/* qué instalaciones tiene cada nave: 0 prado · 1 aeródromo · 2 patio de chatarra · 3 rampa · 4 centro espacial */
const PADK=[0,1,2,3,4,4,1,1,3,4,4,4,1,1,3,4,4,4,0,2,4,0,1,1,1,4];
function ground(gy){
  const L=L0(),w=R0()-L,cx=PW/2,s0=curShip().ship,s=PADK[s0],l=loc(),q0=GR[l],gs=groundSprite(l);
  if(gy+GH-6<H){c.fillStyle=SOILB[l];c.fillRect(L,gy+GH-8,w,H-gy-GH+30)}c.drawImage(gs.o,-W2-50,gy-60,gs.w,gs.h);snowGround(gy);
  if(q0.gr){let q='';for(let i=0;i<54;i++){const x=L+seed(i+600)*w,h=7+seed(i+640)*9,y=gy+16+seed(i+660)*26;q+=`M${x} ${y}q1 ${-h*.6} ${Math.sin(clock*1.6+x*.03)*4+2} ${-h}`}ln(c,q,q0.gr,1.5)}
  if(s===0){smoke(cx-150,gy-24);
    for(let i=-6;i<=6;i++){const x=cx+i*30+16;if(Math.abs(x-cx)<46)continue;c.fillStyle='#8a5a30';c.fillRect(x-2,gy-11,4,17)}for(const q of[-1,1])for(const o of[-7,-1]){c.fillStyle='#b07a44';c.fillRect(q<0?cx-196:cx+48,gy+o,148,3)}
    house(cx-172,gy+6,1.75,...[['#fff4dc','#a8482c'],['#ffffff','#c86a3c'],['#fff4dc','#8a4a2c'],['#e8c8a0','#3a6a9a'],['#f0dcb8','#2a3a4a'],['#f4e0b4','#d8b47c'],['#ff7a4a','#b8302c']][S.mp]);if(S.mp)vecino(S.mp,cx+118+Math.sin(clock*.3)*8,gy+22);else{const vx=cx+118+Math.sin(clock*.3)*8,vy=gy+22;rr(c,vx-13,vy-15,25,12,5,'#fff');el(c,vx-6,vy-11,4.5,3.4,'#2b2430');el(c,vx+5,vy-8,3.4,2.6,'#2b2430');for(const o of[-10,-6,5,9]){c.fillStyle='#e8dcd0';c.fillRect(vx+o,vy-5,2.4,7)}rr(c,vx+10,vy-18+Math.max(0,Math.sin(clock*.8))*7,9,8,3,'#fff');el(c,vx+18,vy-13+Math.max(0,Math.sin(clock*.8))*7,2.4,2,'#ffb0a8');}
    wood(c,cx-34,gy,68,7);for(const o of[-28,24])wood(c,cx+o,gy+6,6,10);const k=G.mode==='hangar'?1:clamp(1-G.t*3,0,1);if(k)for(const q of[-1,1]){ln(c,`M${cx+q*11} ${gy-14}L${cx+q*44} ${gy+8}`,'#e8d0a0',1.4);el(c,cx+q*44,gy+9,2.4,2.4,'#5a3414')}
  }else if(s===1){
    const x=cx+116,y=gy+4;pa(c,`M${x-46} ${y}V${y-26}A46 34 0 0 1 ${x+46} ${y-26}V${y}Z`,lg(c,x-46,0,x+46,0,'#b9c8de','#fff','#7d8cb4'));pa(c,`M${x-32} ${y}V${y-20}A32 24 0 0 1 ${x+32} ${y-20}V${y}Z`,'#22345e');for(let i=-3;i<=3;i++)ln(c,`M${x+i*12} ${y-28-14*Math.cos(i*.42)}V${y-24-10*Math.cos(i*.42)}`,'#48527a80',1);
    const tx=cx-70,th=Math.min(118,G.tower);ln(c,`M${tx-9} ${gy+4}L${tx-2} ${gy-th}M${tx+9} ${gy+4}L${tx+2} ${gy-th}`,'#7d8cb4',3);for(let i=1;i<6;i++)ln(c,`M${tx-9+i*1.2} ${gy+4-i*th/6}L${tx+9-i*1.2} ${gy+4-(i+1)*th/6}M${tx+9-i*1.2} ${gy+4-i*th/6}L${tx-9+i*1.2} ${gy+4-(i+1)*th/6}`,'#7d8cb4',1.2);
    const wx=tx,wy=gy-th-4,fl=Math.sin(clock*3)*2;pa(c,`M${wx} ${wy-8}L${wx-24} ${wy-5+fl}L${wx-24} ${wy+1+fl}L${wx} ${wy+2}Z`,'#ff8a3d');pa(c,`M${wx-9} ${wy-7}L${wx-15} ${wy-6+fl*.6}V${wy+1+fl*.6}L${wx-9} ${wy+2}Z`,'#fff');
    const k=s0!==1?0:G.mode==='hangar'?1:clamp(1-G.t*3,0,1);if(k)ln(c,`M${tx+2} ${gy-th+6}Q${tx+30} ${gy-60} ${cx-8} ${gy-50}`,'#e8d0a0',1.4);
    c.fillStyle=lg(c,0,gy,0,gy+12,'#c8b890','#8a7a58');c.fillRect(cx-52,gy,104,9);for(let i=0;i<5;i++){c.fillStyle='#fff';c.fillRect(cx-44+i*20,gy+3,10,2)}
  }else if(s===2){
    const bx=cx+122;for(const[x,y,a,b,q]of[[-34,0,26,16,'#a8623c'],[-6,0,24,20,'#6a8450'],[20,0,22,14,'#8794b8'],[-20,-16,24,14,'#e0a020'],[6,-20,22,14,'#2f6fc0'],[-8,-33,20,12,'#c92c21']]){rr(c,bx+x,gy+6+y-b,a,b,3,q);rr(c,bx+x,gy+6+y-b,a,b,3,lg(c,bx+x,0,bx+x+a,0,'#0003','#ffffff70','#0000','#0005'));for(const o of[.3,.7])ln(c,`M${bx+x} ${gy+6+y-b*o}h${a}`,'#0004',1)}for(const x of[-26,30]){el(c,bx+x,gy+3,9,9,'#1d2544');el(c,bx+x,gy+3,4,4,'#8794b8')}
    house(cx-178,gy+6,1.7,'#d8c8a8','#7d8cb4');smoke(cx-154,gy-22);const tx=cx-62,th=Math.min(112,G.tower);for(const o of[-10,10])wood(c,tx+o-2.5,gy-th,5,th+4);for(let i=0;i<4;i++){wood(c,tx-14,gy-th+8+i*(th/4),28,4);ln(c,`M${tx-9} ${gy-th+10+(i+1)*(th/4)-8}L${tx+9} ${gy-th+14+i*(th/4)}`,'#8a5426',2.6)}
    wood(c,cx-46,gy,92,8);for(const o of[-40,-14,10,34])wood(c,cx+o,gy+7,6,11);
    for(let i=0;i<9;i++){const x=cx-96+i*30,y=gy-th*.72+Math.sin(i/8*Math.PI)*16;if(i<8)ln(c,`M${x} ${y}Q${x+15} ${y+8} ${x+30} ${gy-th*.72+Math.sin((i+1)/8*Math.PI)*16}`,'#1d2544',.9);el(c,x,y+3,2.6,3,['#ffe27a','#ff8a72','#8ff5e6'][i%3])}
  }else{
    if(s===4){const x=cx+130;pa(c,`M${x-40} ${gy+4}V${gy-34}H${x-10}V${gy-52}H${x+22}V${gy-26}H${x+46}V${gy+4}Z`,lg(c,x-40,0,x+46,0,'#fff','#b9c8de','#7d8cb4'));for(let i=0;i<10;i++){c.fillStyle=seed(i+5)>.35?'#ffe9a0':'#6cc4ff';c.fillRect(x-34+(i%5)*14,gy-26+Math.floor(i/5)*12,8,6)}ln(c,`M${x+10} ${gy-52}V${gy-70}`,'#7d8cb4',2);pa(c,`M${x+2} ${gy-74}A10 10 0 0 0 ${x+18} ${gy-66}Z`,'#fff');
      for(const q of[-1,1]){add_(1);c.fillStyle=lg(c,cx+q*150,gy,cx+q*20,gy-130,'#fff6d060','#fff6d000');c.beginPath();c.moveTo(cx+q*112,gy);c.lineTo(cx+q*30,gy-150);c.lineTo(cx-q*30,gy-150);c.fill();add_(0)}}
    else{const hx=cx-176;c.fillStyle=lg(c,hx,0,hx+38,0,'#c9b89a','#fff4dc');c.fillRect(hx,gy-22,38,30);c.fillStyle=lg(c,hx,0,hx+46,0,'#8e1a14','#ff6a4a');c.fillRect(hx-4,gy-28,46,7);for(const o of[6,21]){c.fillStyle='#ffd98a';c.fillRect(hx+o,gy-15,10,9)}
      for(const o of[128,162]){const bx=cx+o;c.fillStyle='#48527a';c.fillRect(bx-9,gy-4,4,14);c.fillRect(bx+5,gy-4,4,14);el(c,bx,gy-14,15,15,rg(c,bx+5,gy-20,24,'#fff6e8','#d5deee','#6f81a6'))}}
    tower(gy,cx,s===4?['#ffffff','#6f81a6']:undefined);pad(gy,cx)}
}
function earthView(d){                           // el horizonte se curva y la Tierra se aleja
  const t=clamp((d-6200)/23800,0,1),R=2600*(46/2600)**t,ty=H+34-240*Math.min(1,t*1.5),x=lerp(PW/2,70,t*t)-(G.x-PW/2)*.05,y=ty+R,q=clamp((900-R)/330,0,1);
  if(q<1){c.globalAlpha=1-q;c.fillStyle=rg(c,x,y,R+70,[0,'#5ab0f0'],[R/(R+70),'#a8e0ff'],[Math.min(.9999,(R+9)/(R+70)),'#6cc0ff90'],[Math.min(.99995,(R+30)/(R+70)),'#3a86e840'],[1,'#3a86e800']);c.beginPath();c.arc(x,y,R+70,0,TAU);c.fill();
    c.save();c.beginPath();c.arc(x,y,R,0,TAU);c.clip();c.fillStyle=lg(c,0,ty,0,ty+260,'#8fd4f8','#2f80cc','#134a94');c.fillRect(L0(),ty-10,R0()-L0(),420);for(let i=0;i<10;i++){const s=SP['cloud'+i%3],w=150+seed(i+80)*130;c.globalAlpha=(1-q)*.6;c.drawImage(s.o,-W2-60+((seed(i+70)*(span()+120)+clock*2)%(span()+120))-w/2,ty+4+i*17,w,24+i*4)}c.restore()}
  if(q>0){c.globalAlpha=q;put('earth',x,y,-.12,R/300)}c.globalAlpha=1;
  const au=clamp((d-8200)/1800,0,1)*clamp((15500-d)/2500,0,1);if(au>0){add_(1);c.globalAlpha=au*(.5+.2*Math.sin(clock*.8));const s=SP.aur;c.drawImage(s.o,-W2-20+Math.sin(clock*.3)*14,ty-96,span()+40,130);c.globalAlpha=1;add_(0)}
}
const FN='Rumbo,"Arial Rounded MT Bold",system-ui,sans-serif',FT=FN;
function mark(d,t,s,col,R,k=kp()){const y=G.ry-(d-G.d)*k;if(y<56||y>H+20)return;const al=clamp((y-64)/60,0,1)*(WX.s&&!G.ch&&G.d<2500?clamp((G.t-2.3)*2,0,1):1);c.globalAlpha=.8*al;c.strokeStyle=col;c.lineWidth=1.6;c.setLineDash([9,7]);c.beginPath();c.moveTo(-W2,y);c.lineTo(PW+W2,y);c.stroke();c.setLineDash([]);c.globalAlpha=al;c.textAlign='left';c.fillStyle='#0812359c';c.font='700 16.5px '+FN;const w=Math.max(c.measureText(t).width,s?s.length*7.2:0);const X=R?PW-28-w:10;c.beginPath();c.roundRect(X,y-(s?46:28),w+18,s?42:24,8);c.fill();c.fillStyle=col;c.fillText(t,X+9,y-(s?27:10));if(s){c.font='400 14px '+FT;c.fillStyle='#dcebfa';c.fillText(s,X+9,y-11)}c.globalAlpha=1}
const back=t=>{t=clamp(t,0,1);return 1+2.7*(t-1)**3+1.7*(t-1)**2};
function warnIcon(e,y){const x=clamp(e.x,20,PW-20),q=.5+.5*Math.sin(clock*22),s=.9+q*.18;c.save();c.translate(x,x<96?112:98);c.scale(s,s);c.globalAlpha=.75+.25*q;pa(c,'M0 -15L16 12H-16Z','#ff4a38');pa(c,'M0 -10L11.500 9.500H-11.500Z','#ffd968');c.fillStyle='#0f1f4d';c.fillRect(-1.6,-4,3.2,7);c.fillRect(-1.6,5,3.2,3);c.restore();c.globalAlpha=1}
function ent(e,y){
  const k=e.k;if(e.sp){suDraw(e,y);return}
  if(k==='coin'&&e.star){add_(1);c.globalAlpha=.5;c.strokeStyle=lg(c,e.x-e.vx*.3,y-90,e.x,y,'#ffe08a00','#fff0b8');c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(e.x-e.vx*.22,y-80);c.lineTo(e.x,y);c.stroke();blob('sun',e.x,y,24);c.globalAlpha=1;add_(0);put('estr',e.x,y,clock*3+e.s,.95)}
  else if(k==='coin')coinDraw(e,y);
  else if(k==='big'){if(e.ap<=0)return;const b=back(e.ap/.45),q=Math.cos(clock*2.4+e.s);if(e.en===5&&e.o5&&!e.pull){const[a,b2]=coinIn(e,y);e.bx=a;e.by=b2}add_(1);c.globalAlpha=.4;blob('sun',e.x,y,46*b);c.globalAlpha=.42;put('rayos',e.x,y,clock*.7+e.s,b*(1+Math.sin(clock*3)*.05));c.globalAlpha=1;add_(0);put('gorda',e.x,y,0,Math.max(.3,Math.abs(q))*.8*b,.8*b)}
  else if(k==='can'||k==='tb'){const b=back((e.ap+.02)/.4);if(e.ap<=0)return;add_(1);c.globalAlpha=.35+.2*Math.sin(clock*5);blob(k==='can'?'glowC':'fire',e.x,y,48*b);c.globalAlpha=1;add_(0);put(k,e.x,y+Math.sin(clock*2.6)*3,Math.sin(clock*3)*.1,(1+Math.sin(clock*5)*.06)*b)}
  else if(PUP[k]||k==='mu'){if(e.ap<=0)return;const b=back((e.ap+.02)/.4);add_(1);c.globalAlpha=.35+.2*Math.sin(clock*5+e.s);blob(k==='mu'?'glowC':PUP[k].g,e.x,y,50*b);c.globalAlpha=1;add_(0);put(k,e.x,y+Math.sin(clock*2.6+e.s)*3,Math.sin(clock*2.2+e.s)*.16,(1+Math.sin(clock*5)*.05)*b)}
  else if(k==='ft')camDraw(e,y)
  else if(e.it){const b=back((e.ap+.02)/.4);add_(1);c.globalAlpha=.4+.25*Math.sin(clock*8);blob(k==='pila'?'glowC':k==='chispa'?'glowB':k==='nucleo'?'fire':'sun',e.x,y,56*b);c.globalAlpha=1;add_(0);put(k,e.x,y,Math.sin(clock*4)*.14,(1+Math.sin(clock*7)*.07)*b)}
  else if(k==='granizo')put(obs(k),e.x,y,clock*5+e.s);
  else if(k==='plasma'){add_(1);c.globalAlpha=.7;blob('fire',e.x,y,34+3*Math.sin(clock*13+e.s));c.globalAlpha=1;add_(0);put(k,e.x,y,e.a,1+Math.sin(clock*11+e.s)*.07)}
  else if(k==='gas'){c.globalAlpha=.92;put(k,e.x,y,Math.sin(clock*.5+e.s)*.3,1+Math.sin(clock*1.3+e.s)*.06);c.globalAlpha=1}
  else if(k==='agu'){if(!SP.bh&&!bakeQ.length)bakeQ.push(bakeHole());hole(e.x,y,17,clock+e.s,-.22+Math.sin(e.s*9)*.2);if(!calm){add_(1);for(let i=0;i<7;i++){const t=(clock*.34+i/7+e.s)%1,a=i*2.4+e.s*5+t*t*7,q=lerp(96,20,t**1.500);c.globalAlpha=Math.sin(t*Math.PI)*.8;blob('spark',e.x+Math.cos(a)*q,y+Math.sin(a)*q*.62,2.600*(1-t*.5))}c.globalAlpha=1;add_(0)}}
  else if(k==='burbuja'){put(k,e.x+Math.sin(clock*2+e.s)*4,y,0,1+Math.sin(clock*5+e.s)*.05)}
  else if(k==='misil'){add_(1);blob('fire',e.x,y-22,13+Math.random()*5);add_(0);put(obs(k),e.x,y,e.a)}
  else if(SHOT2[k])shotDraw(e,y);
  else if(k==='orb'){put(k,e.x,y,0,1+Math.sin(clock*16+e.s)*.1)}
  else if(k==='bird')gull(e,y);
  else if(k==='kite'&&pielK(k)!==k)put(piel(k),e.x,y,e.a*1.300+Math.sin(clock*1.600+e.s)*.14,1,1+Math.sin(clock*3+e.s)*.03);
  else if(k==='kite'){const t=clock*4+e.s;let s=`M${e.x} ${y+17}`;for(let i=1;i<7;i++)s+=`L${e.x+Math.sin(t-i*.9)*i*1.7} ${y+17+i*7}`;ln(c,s,'#ffffffd0',1.2);for(let i=2;i<7;i+=2){const x=e.x+Math.sin(t-i*.9)*i*1.7,q=y+17+i*7;pa(c,`M${x-5} ${q-2}L${x} ${q}L${x-5} ${q+3}ZM${x+5} ${q-2}L${x} ${q}L${x+5} ${q+3}Z`,i%4?'#ffc93c':'#ff5a48')}put(piel(k),e.x,y,e.a*1.6+Math.sin(t*.4)*.12)}
  else if(k==='drone'){put(piel(k),e.x,y,e.a);if(mapaV()==='asi'&&!S.world){add_(1);c.globalAlpha=.5+.2*Math.sin(clock*9+e.s);blob('fire',e.x,y+2,26);c.globalAlpha=1;add_(0)}else for(const q of[-17,17]){c.globalAlpha=.55;el(c,e.x+q*1.150,y-14+e.a*q,13*Math.abs(Math.cos(clock*40+q))+3,1.6,'#eef3fb');c.globalAlpha=1}if(Math.sin(clock*8+e.s)>0){add_(1);blob('glowR',e.x,y+5,9);add_(0)}}
  else if(k==='storm'){const z=Math.sin(clock*1.9+e.s*3)>.82;put(piel(k),e.x,y+Math.sin(clock+e.s)*1.5);if(z&&pielK(k)===k){add_(1);c.globalAlpha=.7;blob('glowB',e.x,y+4,54);c.globalAlpha=1;add_(0);ln(c,`M${e.x+4} ${y+12}L${e.x-6} ${y+25}L${e.x+3} ${y+25}L${e.x-7} ${y+41}`,'#fff6c0',2.6);if(!e.th){e.th=1;Snd.thunder((e.x-195)/200)}}else e.th=0}
  else if(k==='meteor'||k==='comet'){const a=Math.atan2(-e.vx,-e.vd),o=k==='meteor'?35:54;add_(1);c.globalAlpha=.6;blob(k==='meteor'?'fire':'glowB',e.x,y,42+Math.sin(clock*20+e.s)*4);c.globalAlpha=1;add_(0);put(k,e.x+Math.sin(a)*o,y-Math.cos(a)*o,a,1,1+Math.sin(clock*18+e.s)*.04)}
  else if(k==='plane'||k==='spy'){const f=e.vx<0?-1:1;c.save();c.translate(e.x,y);c.scale(f,1);c.fillStyle=lg(c,-250,0,-50,0,'#ffffff00','#ffffff90');c.fillRect(-250,0,200,3.4);c.fillRect(-240,6,190,2.4);c.restore();put(piel(k),e.x,y,0,f,1);if(Math.sin(clock*7+e.s)>.4){add_(1);blob('glowR',e.x-14*f,y+(k==='plane'?25:20),11);add_(0)}}
  else{put(k==='globe'?piel(k):obs(k),e.x,y+(k==='globe'||k==='sonda'?Math.sin(clock*2+e.s)*2:0),e.a);
    if((k==='sat'||k==='station')&&Math.sin(clock*5+e.s)>.3){add_(1);blob('glowR',e.x+Math.sin(e.a)*30,y-Math.cos(e.a)*(k==='sat'?29:0),12);add_(0)}
    if(k==='ufo'){add_(1);c.globalAlpha=.5+.25*Math.sin(clock*9);blob('glowC',e.x,y+14,34);c.globalAlpha=1;add_(0)}}
}

function draw(){
  const Z0=K*D*RS;c.setTransform(Z0,0,0,Z0,W2*Z0,0);
  if(G.mode==='goal'){if(G.gw>1)arrive();else goalScene();return}
  const D0=G.d,d=vz(D0),w=S.world,low=blurOn();if(low)blurIn();backdrop(D0,d);
  if(G.shake>.3)c.translate(Math.sin(clock*71)*G.shake*.9,Math.cos(clock*59)*G.shake*.9);
  boostCam();
  stars(w?1:Math.max(hour()===3?.75:0,clamp((d-5200)/5000,0,1)),d);
  if(w>1)worldBack(D0);
  else if(w){const t=clamp(d/16000,0,1),r=46*(7/46)**t;put('earth',lerp(322,46,t),lerp(G.mode==='hangar'?Math.max(G.ry-116,G.sub+40):H*.74-124,H*.5,t),-.3,r/300);if(d>18000){const q=clamp((d-18000)/34000,0,1),m=7*(180/7)**q;put('mars',lerp(300,250,q),lerp(210,150,q),0,m/170)}
}
  else{
    if(d>9000){add_(1);c.globalAlpha=clamp((d-9000)/5000,0,.9);blob('sunS',-W2-6,150,210);c.globalAlpha=1;add_(0)}
    const nl=hour()===3;if(d>14000||nl&&D0>5600){const t=clamp((d-14000)/16000,0,1),r=Math.max(nl?34:0,9*(165/9)**t);if(nl)c.globalAlpha=clamp((D0-5600)/900,0,1);put('moon',lerp(300,250,t),lerp(210,150,t),nl?-.3*(1-t):0,r/170);c.globalAlpha=1}
    if(d>6200)earthView(d);
    const cd=D0*.36,sw=(G.x-PW/2)*-.08;const yf=G.ry+foot()+D0*.05;aurora(yf,D0);sunBack(yf,D0);peaks(D0);farland(yf,D0);places(D0,0);
    if(cd<7200)for(const k of CLOUDS){const y=G.ry-(k.p-cd);if(y>-120&&y<H+120){const X=sw*k.s-W2-60+((k.x*(span()+120)+clock*4*k.s)%(span()+120)),sx=k.s*(k.a<.5?1.5:1),sy2=(k.a<.5?k.s*.4:k.s)*(1+(G.bz||0)*.55),q=SP['cloud'+k.k];c.globalAlpha=k.a;put('cloud'+k.k,X,y,0,sx,sy2);tapa(q.o,X-q.w*sx/2,y-q.h*sy2/2,q.w*sx,q.h*sy2,k.a)}}c.globalAlpha=1;
    const Dz=zo(D0);if(Dz>14000&&Dz<22500){const y=H-150+(Dz-14000)*.036,s=SP.deck;c.globalAlpha=clamp((Dz-14000)/900,0,1);for(let i=0;i<3;i++){const ww=span()*1.5,yy=y+i*46;c.drawImage(s.o,-W2-ww*.18+sw*(1+i*.4)-i*60+Math.sin(clock*.05+i)*20,yy-60,ww,190)}c.fillStyle='#e8f1fb';c.fillRect(L0(),y+190,R0()-L0(),300);c.globalAlpha=1}
    const mist=clamp(1-Math.abs(Dz-13750)/700,0,1);if(mist>0){c.globalAlpha=mist*.3;c.fillStyle='#fff';c.fillRect(L0(),-20,R0()-L0(),H+40);c.globalAlpha=1}}
  if(w<2)places(D0,1);
  const gy=G.ry+foot()+D0;if(w)cieloM(gy,D0),limbo(D0);if(gy<H+270)w?sueloM(gy):ground(gy);hourTint(D0);towerLights(D0);boostBlur(low);
  if(G.mode!=='hangar'&&G.mode!=='title'){W().marks.forEach((m,i)=>mark(m.d,m.t,m.s,'#ffffff',m.b&&!(i%2),TALL[m.b]?1:kp()));const b=bestD();if(b>500&&b<W().goal)mark(b,'Tu récord','','#ffd968')}
  if(!w){glory(D0);flare(clamp((d-9500)/5000,0,1))}motes(D0,w);airDraw(D0);vientoDraw();weather(D0);
  boostBack();
  wakeDraw();trails();for(const p of parts)if(p.l>0&&!p.add&&!p.vr)part(p);sleighDraw();
  if(G.mode==='fly'||G.mode==='dead')evBack();
  const dk=!w&&hour()===3?.34*clamp((14500-zo(D0))/4000,0,1):0;   // de noche, un poco de luz de luna detrás de lo que hay que esquivar
  hiloDraw();
  for(const e of G.ents)if(e.k==='agu'){const y=sy(e.d);if(y>-150&&y<H+150)ent(e,y)}
  for(const e of G.ents){if(e.k==='agu')continue;const y=sy(e.d);if(FAST[e.k]&&y<-14&&y>-Math.max(120,G.v*.62))warnIcon(e,y);if(y>-150&&y<H+150){if(dk&&T[e.k]&&e.k!=='storm'){add_(1);c.globalAlpha=dk;blob('glowB',e.x,y,T[e.k].r*(e.z||1)*1.150+14);c.globalAlpha=1;add_(0)}if(e.z){c.save();c.translate(e.x,y);c.scale(e.z,e.z);c.translate(-e.x,-y);ent(e,y);c.restore()}else ent(e,y)}}
  if(G.mode==='fly'||G.mode==='dead'){evDraw();pelDraw()}
  const show=G.mode!=='dead'||G.cause==='fuel',vac=w?1:clamp((d-4000)/9000,0,1);
  if(show){if(G.ents.some(e=>e.pull&&(e.k==='coin'||e.k==='big'))||G.tb>0){c.globalAlpha=.22;c.strokeStyle='#8ff5e6';c.lineWidth=1.5;c.stroke(disc(G.x,G.ry,magR()*(.92+.08*Math.sin(clock*12))));c.globalAlpha=1}
    if(chute()&&G.mode==='dead'){const o=clamp((G.dead-.25)*3,0,1),x=G.x+Math.sin(G.tilt)*90,y=G.ry-60-60*o;if(o>0){ln(c,`M${G.x} ${G.ry-46}L${x-34*o} ${y}M${G.x} ${G.ry-46}L${x} ${y+4}M${G.x} ${G.ry-46}L${x+34*o} ${y}`,'#ffffffc0',1.1);const p=new Path2D(`M${x-38*o} ${y+2}C${x-36*o} ${y-42*o} ${x+36*o} ${y-42*o} ${x+38*o} ${y+2}Q${x+25*o} ${y-7} ${x+13*o} ${y+3}Q${x} ${y-7} ${x-13*o} ${y+3}Q${x-25*o} ${y-7} ${x-38*o} ${y+2}Z`);pa(c,p,lg(c,x-38,0,x+38,0,'#ff8a72','#e0382c','#8e1a14'));clip(c,p,()=>{c.fillStyle='#fff4dcd0';c.fillRect(x-13*o,y-50,26*o,60)})}}
    const ev=G.evo,idle=G.mode==='hangar',st=curShip(),wob=idle&&LIGHT[st.ship]?Math.sin(clock*1.5)*.022:0,evw=ev>0?ev<1?ev*ev:1-(ev-1)*1.4:0,pop=G.pop>0?Math.sin((1-G.pop)*Math.PI)*.13:0,sq=G.mode==='dead'&&sinks()?clamp(1-G.dead*.22,.6,1):1;
    if(ev>0){add_(1);c.globalAlpha=Math.min(1,ev<1?ev:2-ev);blob('sun',G.x,G.ry-6,130);c.globalAlpha=1;add_(0)}
    crewDraw();trickGhosts();glowDraw();boostShip();compDraw(0);drawShip(G.x+(ev>0&&ev<1?rnd(-1,1)*ev*4:0),G.ry+G.fall,G.tilt+wob,G.mode==='title'?1:G.mode==='fly'&&(G.fuel>0||G.tb>0)?Math.min(1,.4+G.t*2):0,{pose:trickPose(),blink:G.inv>0&&G.tb<=0&&!G.tk&&!(G.az>0)&&Math.floor(clock*14)%2,vac,tb:G.tb>0?1:0,white:Math.max(evw,G.pop*1.3-.3),sc:1+pop+(G.mode==='fly'?G.gulp*.055:0)+(ev>=1?Math.sin((ev-1)*Math.PI)*.18:0),sx:sq*(G.mode==='fly'&&G.t<.5?1-Math.sin(G.t*12.6)*.13*(1-G.t*2):1),sy:G.mode==='fly'&&G.t<.5?1+Math.sin(G.t*12.6)*.15*(1-G.t*2):1});if(G.mode==='hangar'||G.t<2.200)snowCap(G.x,G.ry,G.tilt+wob);chunkDraw();zap();shieldDraw();salvoDraw();trickFront();compDraw();buffDraw();
    if(G.mach>0&&G.mach<1){const m=G.mach;c.globalAlpha=(1-m)*.75;c.save();c.translate(G.x,G.ry-16+m*34);c.scale(1+m*1.5,.42+m*.3);blob('puff',0,0,44);c.restore();c.globalAlpha=1}}
  for(const p of parts)if(p.l>0&&p.vr)part(p);
  add_(1);for(const p of parts)if(p.l>0&&p.add)part(p);
  for(const r of rings){if(r.l<0)continue;const t=r.l/.8,q=(20+230*(1-(1-t)**3))*1.060;c.globalAlpha=(1-t)**1.300*.95;c.drawImage(SP.shk.o,r.x-q,r.y-q*.94,q*2,q*1.880)}c.globalAlpha=1;add_(0);
  foreground(D0);gotasDraw(D0);boostFront();bloom(w?S.world>1&&S.world!==2?.3:.34:lerp(.06,.3,clamp((d-4500)/9000,0,1)));
  flyDraw();sumDraw();
  dark();
  polDraw();c.textAlign='center';c.lineJoin='round';for(const t of texts){const q=Math.min(1,t.l*9);c.globalAlpha=clamp((1-t.l)*3,0,1);const z=t.sz*.84*(q<1?1.5-.5*back(q):1);c.font=`700 ${z}px ${FN}`;c.strokeStyle='#081235d0';c.lineWidth=z*.27;c.strokeText(t.t,t.x,t.y+z*.06);c.fillStyle=lg(c,0,t.y-z*.72,0,t.y+z*.06,[0,'#ffffff'],[.45,t.col],[1,t.col]);c.fillText(t.t,t.x,t.y)}c.globalAlpha=1;
  if(W2>0&&G.mode!=='hangar'&&G.mode!=='title'){c.fillStyle=lg(c,-W2,0,0,0,'#040a28a0','#040a2850');c.fillRect(-W2-20,-20,W2+20,H+40);c.fillStyle=lg(c,PW,0,PW+W2,0,'#040a2850','#040a28a0');c.fillRect(PW,-20,W2+20,H+40)}
  if(G.flash>.02){c.globalAlpha=Math.min(.85,G.flash);c.fillStyle='#fff4dc';c.fillRect(-W2-20,-20,span()+40,H+40);c.globalAlpha=1}
  if(G.mode==='hangar'&&S.world&&G.sub>0){const y=Math.min(176,G.sub+70);c.fillStyle=lg(c,0,0,0,y,[0,'#060b24b8'],[.4,'#060b248a'],[.7,'#060b2438'],[1,'#060b2400']);c.fillRect(-W2-20,-20,span()+40,y+20)}
}
function part(p){const t=p.l/p.m,r=lerp(p.r0,p.r1,p.s==='puff'||p.s==='smoke'?1-(1-t)**2:t);c.globalAlpha=p.a*(p.s==='puff'||p.s==='smoke'?Math.min(1,t*8)*(1-t):Math.min(1,(1-t)*2));if(p.vr){c.save();c.translate(p.x,p.y);c.rotate(p.rot);blob(p.s,0,0,r);c.restore()}else blob(p.s,p.x,p.y,r);c.globalAlpha=1}
function goalScene(){
  const t=G.mt,mars=G.gw===1,gy=H*.47;
  c.fillStyle=mars?lg(c,0,0,0,H*.6,'#2a1210','#8a4028','#e0905a','#f4c08a'):lg(c,0,0,0,H*.7,'#01020a','#050a24','#0d1840');c.fillRect(-W2,0,span(),H);
  if(!mars){stars(1,0);put('earth',98,104,-.12,.19)}
  else{for(const[x,y,r]of[[90,96,9],[300,150,5]])el(c,x,y,r,r*.85,lg(c,x-r,0,x+r,0,'#f4d8c0','#8a5a48'));add_(1);blob('sun',300,gy-90,90);add_(0)}
  worldFloor(gy+10,mars?3:1);
  const u=clamp(t/3,0,1),e=1-(1-u)**2.4,rest=gy+8-foot(),y=lerp(-140,rest,e),X=PW*.6;
  el(c,X+12,gy+9,lerp(6,40,e),lerp(1,7,e),mars?'#5a1d1490':'#2b345490');
  if(u<1&&u>.5&&Math.random()<.8)for(const s of[-1,1])P('puff',X+s*8,gy+4,{vx:s*rnd(60,260),vy:-rnd(4,34),r0:8,r1:rnd(26,46),m:1.1,a:mars?.4:.55});
  drawShip(X,y,0,u<.97?.95-u*.3:0,{vac:.6});for(const p of parts)if(p.l>0)part(p);
  if(t>3.5){const h=clamp((t-3.5)/.7,0,1),fx=X-112,fy=gy+22;c.fillStyle='#eef2fa';c.fillRect(fx,fy-70*h,3,70*h);if(h>.4){const w=Math.sin(clock*3)*2;c.beginPath();c.moveTo(fx+3,fy-70*h);c.quadraticCurveTo(fx+22,fy-74*h+w,fx+44,fy-68*h);c.lineTo(fx+44,fy-44*h);c.quadraticCurveTo(fx+22,fy-49*h+w,fx+3,fy-45*h);c.fillStyle=lg(c,fx,0,fx+44,0,'#ffe08a','#ffc02c','#e09a14');c.fill();pa(c,`M${fx+23} ${fy-68*h+w*.6}L${fx+30} ${fy-51*h+w*.6}L${fx+16} ${fy-51*h+w*.6}Z`,'#e0382c')}}
  if(t>4){const h=clamp((t-4)*1.6,0,1);crewAt(lerp(X-26,X-74,h),gy+24,1.550,h)}
  if(t<.7){c.globalAlpha=1-t/.7;c.fillStyle='#fff';c.fillRect(-W2,0,span(),H);c.globalAlpha=1}
  bloom(mars?.1:.24);if(t>3.1&&!G.cf){G.cf=1;confetti(X,gy-60,50,330)}
  if(t>5&&$('win').hidden)$('win').hidden=false;
}

