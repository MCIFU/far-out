/* ==================== nave 21: la primera de todas, una caja de cartón con botellas de refresco agitado ==================== */
MT.card=['#f2d0a0','#cf9c62','#8f6234'];PAL.sp=['#ffffff80','#fff6e6e0','#ffffff'];COLD.sp='no';
/* botella boca abajo: el cuello mira al suelo */
const soda=(g,x,y,w,h,k,lab,met)=>{const r=w/2,b=y+h;pa(g,`M${x-r} ${y+3}Q${x-r} ${y} ${x-r+3} ${y}H${x+r-3}Q${x+r} ${y} ${x+r} ${y+3}V${b-h*.42}Q${x+r} ${b-h*.24} ${x+r*.42} ${b-h*.14}V${b}H${x-r*.42}V${b-h*.14}Q${x-r} ${b-h*.24} ${x-r} ${b-h*.42}Z`,TN(g,x,r,k));
  rr(g,x-r,y+h*.2,w,h*.3,0,lab);rr(g,x-r,y+h*.32,w,h*.05,0,'#ffffffc0');rr(g,x-r*.62,y+2.500,w*.13,h*.52,w*.06,'#ffffff90');for(let i=0;i<4;i++)el(g,x+(i%2?.4:-.1)*r,y+h*(.56+i*.055),.9,.9,'#ffffffa0');
  if(met){rr(g,x-r*.62,b-3.500,r*1.240,4.500,1.200,TN(g,x,r*.6,'gold'));pa(g,`M${x-r*.5} ${b+1}H${x+r*.5}L${x+r*.8} ${b+5}H${x-r*.8}Z`,TN(g,x,r*.8,'cop'))}else rr(g,x-r*.5,b-2.500,r,2.800,.8,lab)};
