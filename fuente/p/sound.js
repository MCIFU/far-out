/* ==================== sonido: todo sintetizado, sin archivos ==================== */
/* carácter del motor de cada nave: r rugido, h soplido, s zumbido */
const ENG=[{g:.42,r:.35,rf:320,h:1.4,hf:700,s:0,sf:40,sl:200},{g:.62,r:.12,rf:160,h:.15,hf:900,s:1.25,sf:74,sl:520},{g:1.05,r:.8,rf:220,h:1.2,hf:1000,s:.7,sf:50,sl:420},{g:1,r:.75,rf:230,h:1,hf:900,s:.35,sf:40,sl:230},{g:.95,r:.6,rf:200,h:.7,hf:1500,s:.5,sf:58,sl:380},{g:.75,r:.2,rf:160,h:.8,hf:2800,s:.75,sf:96,sl:760},{g:.72,r:.3,rf:180,h:.3,hf:700,s:1.2,sf:62,sl:640},{g:.8,r:.35,rf:200,h:.35,hf:800,s:1.15,sf:84,sl:560},{g:1,r:.8,rf:260,h:1.1,hf:1300,s:.3,sf:46,sl:260},{g:.5,r:.05,rf:140,h:.5,hf:3600,s:.6,sf:130,sl:900},{g:.85,r:.4,rf:150,h:.6,hf:1900,s:.9,sf:48,sl:420},{g:.7,r:.15,rf:130,h:.7,hf:3200,s:.95,sf:72,sl:980},{g:.72,r:.25,rf:190,h:.35,hf:900,s:1.25,sf:98,sl:720},{g:.95,r:.6,rf:320,h:1.5,hf:2400,s:.35,sf:210,sl:1200},{g:1.05,r:.95,rf:200,h:1.1,hf:1200,s:.3,sf:38,sl:240},{g:.85,r:.45,rf:120,h:.5,hf:1500,s:.9,sf:42,sl:360},{g:.62,r:.06,rf:150,h:.45,hf:2600,s:1.050,sf:84,sl:760},{g:.6,r:.12,rf:240,h:.6,hf:2600,s:.5,sf:110,sl:900},{g:.36,r:.12,rf:210,h:.55,hf:1100,s:.35,sf:118,sl:520},{g:.95,r:.6,rf:430,h:1.6,hf:2100,s:.25,sf:170,sl:1100},{g:.6,r:.04,rf:140,h:.35,hf:2700,s:1.15,sf:148,sl:1150},{g:.6,r:.12,rf:240,h:2.100,hf:3600,s:.05,sf:60,sl:200},{g:.74,r:.3,rf:190,h:.35,hf:900,s:1.200,sf:88,sl:600},{g:.8,r:.34,rf:170,h:.3,hf:800,s:1.250,sf:74,sl:540},{g:.95,r:.42,rf:230,h:.45,hf:1200,s:1.250,sf:108,sl:760},{g:1,r:.75,rf:280,h:1.300,hf:1900,s:.35,sf:120,sl:620}];
const Snd=(()=>{
  const MV=.8;let x=null,fx,mu,muF,rv,dl,dlT,duck,cho,nb,en,wd,next=0,st=0,mood='hangar',cur='',inten=.3,I={},lad=[72,76,79,84,88,91,96,100,103],ambT=0,rainT=0,first=1;
  const hz=m=>440*2**((m-69)/12), gain=v=>{const g=x.createGain();g.gain.value=v;return g}, flt=(t,q,f)=>{const b=x.createBiquadFilter();b.type=t;b.Q.value=q;b.frequency.value=f;return b};
  /* --- instrumentos: se calculan una vez y se tocan a cualquier altura --- */
  function bake(){
    const R=x.sampleRate,buf=(s,f)=>{const n=Math.floor(R*s),b=x.createBuffer(1,n,R),a=b.getChannelData(0);f(a,n);let p=0;for(let i=0;i<n;i++)p=Math.max(p,Math.abs(a[i]));for(let i=0;i<n;i++)a[i]*=.95/p*Math.min(1,(n-i)/(R*.02));return b},add=(a,n,f,v,d,ph=0)=>{const w=TAU*f/R,k=Math.exp(-1/(R*d));let e=v;for(let i=0;i<n;i++){a[i]+=Math.sin(w*i+ph)*e;e*=k}},C4=261.626;
    I.gtr=[buf(1.9,(a,n)=>{const N=Math.round(R/C4),r=new Float32Array(N);let l=0;for(let i=0;i<N;i++){l=.55*l+.45*(Math.random()*2-1);r[i]=l}let p=0,z=0;for(let i=0;i<n;i++){const q=(p+1)%N,v=r[p];r[p]=(.5*r[p]+.5*r[q])*.9965;p=q;z+=.42*(v-z);a[i]=v*.45+z}add(a,Math.floor(R*.12),190,.12,.03)}),60];
    I.bell=[buf(2.2,(a,n)=>{for(const[r,v,d]of[[1,1,.75],[2.756,.42,.28],[5.404,.22,.11],[8.93,.1,.05],[2.01,.2,.5]])add(a,n,C4*4*r,v,d)}),84];
    I.ep=[buf(2,(a,n)=>{for(let i=0;i<n;i++){const t=i/R;a[i]=Math.sin(TAU*C4*t+1.5*Math.exp(-t*4.5)*Math.sin(TAU*C4*t)+.55*Math.exp(-t*16)*Math.sin(TAU*C4*14*t))*Math.exp(-t*2)}}),60];
    I.bass=[buf(.95,(a,n)=>{for(let h=1;h<16;h++)add(a,n,65.406*h,1/h,.5/(1+h*.32));for(let i=0;i<n;i++)a[i]=Math.tanh(a[i]*1.5)}),36];
    I.brass=[buf(1.5,(a,n)=>{let l=0,l2=0;for(let i=0;i<n;i++){const t=i/R;let v=0;for(const d of[-.004,0,.005]){const q=(t*C4*(1+d))%1;v+=q*2-1}const c1=Math.min(1,.03+.2*(1-Math.exp(-t*24))*Math.exp(-t*.9));l+=c1*(v-l);l2+=c1*(l-l2);a[i]=l2*Math.min(1,t*28)*Math.exp(-t*.9)}}),60];
    I.kick=[buf(.34,(a,n)=>{let p=0;for(let i=0;i<n;i++){const t=i/R;p+=TAU*(46+150*Math.exp(-t*36))/R;a[i]=Math.tanh(1.7*Math.sin(p)*Math.exp(-t*10))+(Math.random()*2-1)*.35*Math.exp(-t*320)}}),0];
    I.snr=[buf(.3,(a,n)=>{let h=0;for(let i=0;i<n;i++){const t=i/R,w=Math.random()*2-1,o=w-h;h=w;a[i]=o*.62*Math.exp(-t*19)+Math.sin(TAU*(185+70*Math.exp(-t*50))*t)*.6*Math.exp(-t*26)}}),0];
    I.clap=[buf(.3,(a,n)=>{let b=0,c2=0;for(let i=0;i<n;i++){const t=i/R,w=Math.random()*2-1;b+=.32*(w-b);c2+=.07*(b-c2);let e=Math.exp(-Math.max(0,t-.03)*20);if(t<.03)e=Math.exp(-(t%.01)*280);a[i]=(b-c2)*e}}),0];
    I.hat=[buf(.09,(a,n)=>{let p=0,q=0;for(let i=0;i<n;i++){const w=Math.random()*2-1,o=w-p,o2=o-q;p=w;q=o;a[i]=o2*Math.exp(-i/R*62)}}),0];
    I.shk=[buf(.12,(a,n)=>{let p=0;for(let i=0;i<n;i++){const t=i/R,w=Math.random()*2-1,o=w-p;p=w;a[i]=o*Math.min(1,t*50)*Math.exp(-t*34)}}),0];
    I.tom=[buf(.6,(a,n)=>{let p=0;for(let i=0;i<n;i++){const t=i/R;p+=TAU*(98+60*Math.exp(-t*20))/R;a[i]=Math.sin(p)*Math.exp(-t*6.5)+(Math.random()*2-1)*.12*Math.exp(-t*70)}}),43];
  }
  function init(ctx){
    x=ctx;const out=gain(.85),cp=x.createDynamicsCompressor();cp.threshold.value=-16;cp.ratio.value=5;cp.attack.value=.004;cp.release.value=.16;
    const ws=x.createWaveShaper(),cu=new Float32Array(2049);for(let i=0;i<2049;i++){const v=i/1024-1;cu[i]=Math.abs(v)<.6?v:Math.sign(v)*(.6+.36*Math.tanh((Math.abs(v)-.6)/.36))}ws.curve=cu;out.connect(cp).connect(ws).connect(x.destination);
    fx=gain(1);fx.connect(out);mu=gain(S.mus?MV:0);muF=flt('lowpass',.5,12000);mu.connect(muF).connect(out);
    const n=Math.floor(x.sampleRate*2.6),ir=x.createBuffer(2,n,x.sampleRate);for(let ch=0;ch<2;ch++){const a=ir.getChannelData(ch);let l=0;for(let i=0;i<n;i++){const k=.9-.75*i/n;l+=k*((Math.random()*2-1)-l);a[i]=l*(1-i/n)**3}}
    const cv=x.createConvolver();cv.buffer=ir;rv=gain(1);rv.connect(cv).connect(gain(.6)).connect(out);
    dl=gain(1);dlT=x.createDelay(1);const fb=gain(.36);dlT.delayTime.value=.4;const lp=flt('lowpass',.7,2900);dl.connect(dlT).connect(lp).connect(fb).connect(dlT);lp.connect(gain(.45)).connect(mu);
    /* colchón ancho: dos retardos que se mueven, y se aparta con cada bombo */
    duck=gain(1);duck.connect(mu);cho=gain(1);cho.connect(duck);for(const s of[-1,1]){const d=x.createDelay(.05),o=x.createOscillator(),a=gain(.0032);d.delayTime.value=.015+.004*s;o.frequency.value=.55+.17*s;o.connect(a).connect(d.delayTime);o.start();cho.connect(d);if(x.createStereoPanner){const p=x.createStereoPanner();p.pan.value=s*.8;d.connect(p).connect(duck)}else d.connect(duck)}
    nb=x.createBuffer(1,x.sampleRate*2,x.sampleRate);const a=nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
    const src=()=>{const s=x.createBufferSource();s.buffer=nb;s.loop=true;s.start(0,Math.random());return s};
    en={g:gain(0),r:flt('lowpass',.8,240),rg:gain(.75),h:flt('bandpass',.7,1500),hg:gain(.1),o:x.createOscillator(),ol:flt('lowpass',1,230),og:gain(.35)};
    src().connect(en.r).connect(en.rg).connect(en.g);src().connect(en.h).connect(en.hg).connect(en.g);en.o.type='sawtooth';en.o.frequency.value=46;en.o.connect(en.ol).connect(en.og).connect(en.g);en.o.start();en.g.connect(fx);
    wd={g:gain(0),f:flt('bandpass',.9,500)};src().connect(wd.f).connect(wd.g).connect(fx);const lo=x.createOscillator(),la=gain(170);lo.frequency.value=.23;lo.connect(la).connect(wd.f.frequency);lo.start();
    bake();
  }
  const live=()=>x&&S.sfx;
  function route(n,o){let z=n;if(o.lp){const f=flt('lowpass',.7,o.lp);z.connect(f);z=f}
    if(o.pan&&x.createStereoPanner){const p=x.createStereoPanner();p.pan.value=clamp(o.pan,-1,1);z.connect(p);z=p}
    z.connect(o.bus||fx);if(o.rv){const g=gain(o.rv);z.connect(g);g.connect(rv)}if(o.dl){const g=gain(o.dl);z.connect(g);g.connect(dl)}}
  function env(g,t,len,v,at){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+at);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(len,at+.01))}
  function osc(f,t,len,v,o={}){const a=x.createOscillator(),g=x.createGain();a.type=o.w||'sine';a.frequency.setValueAtTime(f,t);if(o.to)a.frequency.exponentialRampToValueAtTime(o.to,t+(o.tl||len));if(o.det)a.detune.value=o.det;
    if(o.vib){const l=x.createOscillator(),q=gain(o.vib);l.frequency.value=5.4;l.connect(q).connect(a.detune);l.start(t);l.stop(t+len+.05)}
    env(g,t,len,v,o.at||.004);a.connect(g);route(g,o);a.start(t);a.stop(t+len+.05)}
  function noise(t,len,v,o={}){const s=x.createBufferSource(),f=flt(o.ft||'lowpass',o.q||.7,1),g=x.createGain();s.buffer=nb;s.loop=true;f.frequency.setValueAtTime(o.f||1000,t);if(o.to)f.frequency.exponentialRampToValueAtTime(o.to,t+(o.tl||len));
    env(g,t,len,v,o.at||.003);s.connect(f).connect(g);route(g,o);s.start(t,Math.random()*1.5);s.stop(t+len+.05)}
  function smp(k,m,t,v,o={}){const b=I[k],s=x.createBufferSource(),g=gain(v);s.buffer=b[0];s.playbackRate.value=b[1]?2**((m-b[1])/12):(o.r||1);if(o.len){g.gain.setValueAtTime(v,t+o.len);g.gain.exponentialRampToValueAtTime(.0001,t+o.len+.12)}s.connect(g);route(g,o);s.start(t);if(o.len)s.stop(t+o.len+.15)}

  /* --- música: un solo tema (A y B, 8 compases cada uno) que cada zona toca a su manera --- */
  const _=0, kC=[48,64,67,72], kGb=[47,62,67,71], kAm=[45,64,69,72], kF=[41,65,69,72], kG=[43,62,67,71], kDm=[38,65,69,74];
  const HA=[kC,kGb,kAm,kF,kC,kG,kF,kC], HB=[kAm,kF,kC,kG,kAm,kF,kDm,kG];
  const TA=[67,_,72,_,74,_,76,79, 79,_,_,76,74,_,_,_, 72,_,76,_,81,_,79,76, 77,_,_,76,72,_,_,_, 67,_,72,_,74,_,76,79, 83,_,_,81,79,_,_,74, 81,_,79,77,76,_,74,_, 72,_,_,_,_,_,_,_];
  const TB=[76,_,_,77,76,_,72,_, 69,_,_,72,77,_,_,_, 76,_,_,74,72,_,67,_, 74,_,_,_,71,_,_,_, 76,_,_,77,79,_,84,_, 81,_,_,79,77,_,_,_, 74,_,77,_,81,_,79,77, 79,_,_,_,83,_,_,_];
  const minor=m=>{const p=m%12;return p===4||p===9||p===11?m-1:m};       // el mismo tema, en modo menor, para Marte
  const MO={
    hangar:{bpm:88,tr:0,sec:'AB',pad:.028,cut:1500,lead:['bell',12,.10],lo:1,arp:['gtr',0,.24,[1,_,2,_,3,_,2,_,1,_,3,_,2,_,3,_]],bass:[.24,[1,_,_,_,_,_,_,_,1,_,_,_,_,_,_,_]],dr:'suave'},
    campo:{bpm:112,tr:-5,sec:'AB',pad:.02,cut:1600,lead:['silbido',12,.12],arp:['gtr',12,.2,'rasgueo'],bass:[.34,[1,_,_,_,_,_,2,_,1,_,_,_,2,_,_,_]],dr:'folk'},
    sky:{bpm:120,tr:2,sec:'AB',pad:.055,cut:2600,lead:['brass',0,.30],arp:['ep',12,.10,[1,_,3,2,_,3,1,_,3,_,2,3,_,1,3,2]],bass:[.38,[1,_,1,_,_,1,_,_,1,_,1,_,_,1,2,_]],dr:'pop'},
    space:{bpm:92,tr:-3,sec:'BA',pad:.075,cut:1500,lead:['bell',0,.13],lo:1,arp:['ep',12,.10,[1,_,_,2,_,_,3,_,_,2,_,_,3,_,_,1]],bass:[.30,[1,_,_,_,_,_,_,_,_,_,_,_,_,_,_,_]],dr:'latido',choir:1},
    deep:{bpm:104,tr:-2,sec:'BA',pad:.06,cut:1700,lead:['brass',0,.24],arp:['ep',12,.085,[1,2,3,2,1,2,3,2,1,2,3,2,1,3,2,3]],bass:[.30,[1,_,1,1,_,1,1,_,1,_,1,1,_,1,1,_]],dr:'pulso',choir:1},
    mars:{bpm:126,tr:2,sec:'AB',pad:.06,cut:2100,min:1,lead:['brass',0,.30],arp:['gtr',12,.16,[1,_,2,3,_,2,1,_,1,_,2,3,_,3,2,_]],bass:[.40,[1,_,1,_,1,1,_,1,1,_,1,_,1,1,2,_]],dr:'tribal'},
    boss:{bpm:138,tr:-1,sec:'BA',pad:.05,cut:2400,min:1,lead:['brass',0,.28],arp:['ep',12,.10,[1,1,3,1,2,1,3,1,1,1,3,1,2,1,3,2]],bass:[.42,[1,_,1,1,_,1,1,_,1,_,1,1,2,_,1,1]],dr:'jefe'},
    cosmos:{bpm:84,tr:3,sec:'BA',pad:.08,cut:1500,lead:['bell',12,.11],lo:1,arp:['ep',12,.095,[1,_,3,_,2,_,3,_,1,_,2,_,3,_,2,_]],bass:[.30,[1,_,_,_,_,_,_,_,2,_,_,_,_,_,_,_]],dr:'latido',choir:1},
    hielo:{bpm:96,tr:-4,sec:'AB',pad:.07,cut:1900,min:1,lead:['bell',12,.11],lo:1,arp:['gtr',12,.15,[1,_,_,3,_,_,2,_,3,_,_,2,_,_,3,_]],bass:[.30,[1,_,_,_,_,_,1,_,_,_,_,_,2,_,_,_]],dr:'suave',choir:1},
    warp:{bpm:132,tr:-3,sec:'BA',pad:.055,cut:2700,lead:['brass',0,.26],arp:['ep',12,.10,[1,2,3,1,2,3,1,2,1,2,3,1,2,3,2,3]],bass:[.38,[1,_,1,1,_,1,_,1,1,_,1,1,_,1,2,_]],dr:'pulso'},
    win:{bpm:100,tr:5,sec:'A',pad:.075,cut:3000,lead:['brass',0,.32],dbl:1,arp:['bell',0,.07,[1,_,2,_,3,_,2,_,1,_,2,_,3,_,2,_]],bass:[.36,[1,_,_,_,_,_,_,_,1,_,_,_,1,_,_,_]],dr:'triunfo'}};
  function drums(k,s,bar,t){
    const B={bus:mu},fill=bar%8===7&&s>=8,K=v=>{smp('kick',0,t,v*.74,B);duck.gain.setValueAtTime(.5,t);duck.gain.linearRampToValueAtTime(1,t+.24)},Sn=(v,r)=>smp('snr',0,t,v,{...B,rv:.12,r}),Cl=v=>smp('clap',0,t,v,{...B,rv:.18}),Ht=(v,p=.2)=>smp('hat',0,t,v*1.9,{...B,pan:p}),Sh=v=>smp('shk',0,t,v*1.7,{...B,pan:-.3}),To=(m,v,p=0)=>smp('tom',m,t,v,{...B,rv:.15,pan:p}),hi=inten>.55;
    if(k==='suave'){if(s%4===2)Sh(.07);if(s===0&&bar%2===0)smp('kick',0,t,.22,B)}
    else if(k==='folk'){if(s===0||s===10)K(.42);if(s===4||s===12)Cl(.26);if(s%2===0)Sh(s%4===2?.16:.08);if(hi&&s%4===3)Sh(.07);if(fill&&s%2===0)To(43+(s-8),.3,(s-12)/10)}
    else if(k==='pop'){if(s===0||s===8||s===6&&bar%2)K(.6);if(s===4||s===12){Sn(.34);Cl(.16)}if(s%2===0||hi)Ht(s%4===2?.2:s%2?.07:.12);if(fill)Sn(.1+.03*(s-8),1+(s-8)*.03)}
    else if(k==='latido'){if(s===0){K(.36)}if(s===3)smp('kick',0,t,.18,B);if(hi&&s%4===2)Ht(.07);if(s===8&&bar%2)To(36,.2,.4)}
    else if(k==='pulso'){if(s%4===0)K(.46);if(s===4||s===12)Cl(.2);if(s%4===2)Ht(.16);if(hi&&s%2)Ht(.06,-.3);if(fill&&s%2===0)To(48-(s-8),.28,.3)}
    else if(k==='tribal'){if(s===0||s===8)K(.6);const m=[43,_,_,43,_,_,48,_,43,_,46,_,_,43,_,50][s];if(m)To(m,s%8===0?.36:.26,s%3?.35:-.35);if(s===4||s===12)Sn(.26,.86);if(s%2===0)Sh(.13);if(hi)Ht(.07);if(fill)To(40+(s%4)*3,.32,(s-12)/8)}
    else if(k==='jefe'){if(s%4===0||s===14)K(.58);if(s===4||s===12){Sn(.32,.8);Cl(.14)}const m=[_,_,41,_,_,41,_,46,_,_,41,_,_,48,_,46][s];if(m)To(m,.26,s%3?.4:-.4);if(s%2===0)Sh(.12);if(hi)Ht(s%2?.05:.1);if(fill)Sn(.12+.03*(s-8),.8+(s-8)*.05)}
    else if(k==='triunfo'){if(s===0)K(.55);if(s===0||s===12&&bar%2)To(36,.4);if(s===4||s===12)Sn(.22);if(s%4===2)Ht(.1)}
  }
  function voice(k,m,t,len,v,B){
    if(k==='silbido')osc(hz(m),t,len,v,{...B,at:.05,vib:16,dl:.3,rv:.3}),noise(t,len*.6,v*.12,{ft:'bandpass',q:6,f:hz(m),...B});
    else if(k==='bell')smp('bell',m,t,v,{...B,dl:.5,rv:.4});
    else{smp('brass',m,t,v,{...B,len:Math.max(.1,len-.12),dl:.28,rv:.28});osc(hz(m),t,len,v*.22,{...B,w:'triangle',at:.03,vib:9,rv:.2})}}
  function sixteenth(t){
    if(st%16===0&&cur!==mood){cur=mood;st=0;const q=60/MO[cur].bpm/4;dlT.delayTime.setTargetAtTime(q*3,t,.05);if(!first)smp('hat',0,t,.2,{bus:mu,r:.35,rv:.5});first=0}
    const M=MO[cur],Q=60/M.bpm/4,s=st%16,B={bus:mu},LB=M.lo?2:1,bar=Math.floor(st/16),sc=M.sec[Math.floor(bar/(8*LB))%M.sec.length],b8=Math.floor(bar/LB)%8,sub=(bar%LB)*8+s/2,ch=(sc==='A'?HA:HB)[b8].map(n=>(M.min?minor(n):n)+M.tr);
    if(s===0){lad=[];for(let o=0;o<4;o++)for(const n of ch.slice(1))lad.push(((n%12)+12)%12+72+o*12);lad=[...new Set(lad)].sort((a,b)=>a-b);
      const len=Q*16,f=flt('lowpass',.6,M.cut*.55),g=x.createGain(),v=M.pad;f.frequency.setValueAtTime(M.cut*.55,t);f.frequency.linearRampToValueAtTime(M.cut*(1+inten*.5),t+len*.6);
      g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.35);g.gain.setValueAtTime(v,t+len*.8);g.gain.linearRampToValueAtTime(.0001,t+len+.4);f.connect(g);g.connect(cho);const r=gain(.7);g.connect(r);r.connect(rv);
      const form=M.choir?[flt('bandpass',5,680),flt('bandpass',6,1150)]:null,fg=M.choir?gain(1.5):null;if(form){for(const q of form)q.connect(fg);fg.connect(g)}
      for(const n of[...ch.slice(1),ch[1]-12])for(const d of[-9,7]){const o=x.createOscillator();o.type='sawtooth';o.frequency.value=hz(n);o.detune.value=d;o.connect(f);if(form)for(const q of form)o.connect(q);o.start(t);o.stop(t+len+.45)}}
    const[ak,ao,av,ap]=M.arp;
    if(ap==='rasgueo'){const u=[1,_,_,_,.8,_,.5,_,_,_,.6,_,.9,_,.5,_][s];if(u){const up=s%4===2,no=ch.slice(1);(up?[...no].reverse():no).forEach((n,i)=>smp(ak,n+ao-(n>74?12:0),t+i*.014,av*1.35*u*(up?.75:1),{...B,pan:(i-1)*.25,rv:.12}))}}
    else{const i=ap[s];if(i&&ch[i])smp(ak,ch[i]+ao,t,av*(s%4?.78:1)*(1+inten*.5),{...B,pan:s%8<4?-.35:.35,dl:.32,rv:.22})}
    const[bv,bp]=M.bass,bi=bp[s];if(bi)smp('bass',ch[0]+(bi===2?12:0)+(ch[0]>45?-12:0),t,bv*.66,{...B,len:Q*(M.bass[1].filter(Boolean).length<4?7:1.7)});
    drums(M.dr,s,bar,t);
    if(M.lead&&(M.lo?s%2===0&&sub%2===0:s%2===0)){const th=sc==='A'?TA:TB,i=b8*8+(M.lo?sub/2:s/2);let n=th[i];if(n){let l=1;while(i+l<64&&!th[i+l]&&l<6)l++;if(M.min)n=minor(n);const m=n+M.lead[1]+M.tr,len=l*Q*2*LB;voice(M.lead[0],m,t+(M.lead[0]==='silbido'?0:.004),len,M.lead[2]*1.15,B);if(M.dbl||inten>.75&&M.lead[0]==='brass')smp('bell',m+12,t,.07,{...B,dl:.3,rv:.4})}}
    st++;return Q}
  /* --- ambiente: pájaros en el prado, viento, y pitidos de radio en órbita --- */
  function ambience(now){
    if(!S.sfx)return;const fly=G.mode==='fly',hg=G.mode==='hangar',air=S.world?0:clamp(1-vz(G.d)/7500,0,1);
    wd.g.gain.setTargetAtTime(fly?air*(.03+.06*clamp(G.v/400,0,1)+(WX.t===1||G.on===1?.05+.04*Math.sin(now*.9):0)):hg&&!S.world?.012+(WX.t===1?.03:0):0,now,.4);wd.f.frequency.setTargetAtTime(380+G.v*1.1,now,.4);
    if(!S.world&&WX.t===2&&S.flights&&G.mode!=='goal'&&(hg||zo(G.d)<13000)&&now>rainT){rainT=now+.5;noise(now,.75,hg?.05:.075,{ft:'highpass',f:2600,at:.2,q:.3});for(let i=0;i<3;i++)osc(rnd(1500,2900),now+rnd(0,.5),.03,.018,{to:900,pan:rnd(-.8,.8)})}
    if(now<ambT)return;ambT=now+rnd(1.6,4.2);
    if(!S.world&&hour()===3&&(hg||G.d<2600)&&G.mode!=='goal'){const p=rnd(-.8,.8),b=rnd(3900,4600);for(let j=0;j<3;j++)for(let i=0;i<4;i++)osc(b,now+.05+j*.34+i*.034,.024,.022,{pan:p,w:'triangle'});if(Math.random()<.2){osc(410,now+.7,.24,.05,{to:392,at:.05,pan:-p,rv:.6});osc(405,now+1.15,.5,.05,{to:372,at:.08,pan:-p,rv:.6})}return}
    if(!S.world&&(hg||G.d<2600)&&G.mode!=='goal'){const p=rnd(-.8,.8),b=rnd(2300,3600),n=2+Math.floor(rnd(0,4));for(let i=0;i<n;i++)osc(b*rnd(.92,1.1),now+.05+i*.11,.07,.028,{to:b*rnd(1.1,1.4),pan:p,rv:.4});if(hg&&S.ship===0&&Math.random()<.16){osc(158,now+.5,1.15,.085,{w:'sawtooth',to:112,lp:620,at:.16,pan:.4,rv:.25});osc(316,now+.5,1.05,.03,{w:'sawtooth',to:222,lp:900,at:.16,pan:.4})}}
    else if(fly&&!S.world&&zo(G.d)>26000&&G.d<43500&&Math.random()<.5){const p=rnd(-.7,.7);for(let i=0;i<3;i++)osc(1980,now+.05+i*.3,.16,.024,{pan:p,rv:.5})}
    else if(fly&&(S.world||G.d>43500)&&Math.random()<.5)osc(rnd(180,320),now+.05,2.4,.035,{to:rnd(90,170),at:.9,rv:.9,pan:rnd(-.6,.6)})}
  return{
    get ctx(){return x},init,set mood(m){mood=m},set intensity(v){inten=v},
    open(){if(x){if(x.state==='suspended')x.resume().catch(()=>{});return}try{const A=window.AudioContext||window.webkitAudioContext;if(A)init(new A({latencyHint:'interactive'}))}catch(e){x=null}},
    tick(until){if(!x)return;const now=x.currentTime;ambience(now);if(!S.mus)return;if(next<now-.05)next=now+.05;while(next<(until||now+.22))next+=sixteenth(next)},
    level(){if(!x)return;mu.gain.setTargetAtTime(S.mus?MV:0,x.currentTime,.05);if(!S.sfx){en.g.gain.setTargetAtTime(0,x.currentTime,.03);wd.g.gain.setTargetAtTime(0,x.currentTime,.03)}},
    muffle(f){if(x)muF.frequency.setTargetAtTime(f>8000?12000:f,x.currentTime,.18)},
    engine(on,p=0,air=1,turbo=0){if(!x)return;const t=x.currentTime,T=.12,E=ENG[S.ship]||ENG[5],set=(a,v)=>a.setTargetAtTime(v,t,T);
      set(en.g.gain,on&&S.sfx?(.07+.05*air+turbo*.07)*E.g*(1+1.5*Math.exp(-G.t*.7)):0);set(en.rg.gain,E.r);set(en.r.frequency,E.rf+330*air*E.r+260*p+turbo*500);set(en.hg.gain,(.02+.12*air)*E.h+turbo*.14);set(en.h.frequency,E.hf+1500*p);set(en.og.gain,E.s);set(en.ol.frequency,E.sl);set(en.o.frequency,E.sf*(1+.5*p)+turbo*24)},
    burner(){if(!live())return;const t=x.currentTime;noise(t,.95,.34,{ft:'bandpass',q:.5,f:700,to:1500,at:.12,rv:.15})},
    warn(pan){if(!live())return;const t=x.currentTime;for(const o of[0,.1])osc(1320,t+o,.07,.16,{w:'square',lp:3000,pan})},
    thunder(pan){if(!live())return;const t=x.currentTime;noise(t,.07,.6,{ft:'highpass',f:2200,pan});noise(t+.03,1.3,.75,{f:1700,to:120,pan,rv:.6});for(let i=0;i<4;i++)noise(t+.2+i*.17,.3,.16,{f:500,to:110,pan,rv:.5})},
    launch(k){if(!live())return;const t=x.currentTime;
      if(k===3){for(let i=0;i<7;i++)noise(t+i*.055,.045,.4,{ft:'bandpass',f:700+i%2*260,q:3});noise(t+.42,.08,.9,{ft:'bandpass',f:1300,q:.8});osc(190,t+.42,.12,.4,{to:70});noise(t+.46,1.6,.5,{ft:'highpass',f:2600,at:.04,rv:.15});return}
      if(k===0){noise(t,1.5,.5,{ft:'bandpass',q:.5,f:600,to:1700,at:.2,rv:.2});for(const o of[.02,.16])smp('tom',50,t+o,.4,{rv:.1});[0,1,2,3].forEach(i=>smp('gtr',lad[i],t+.18+i*.07,.4,{rv:.3}));return}
      if(k===1){for(let i=0;i<9;i++)noise(t+i*(.16-i*.011),.07,.5,{ft:'bandpass',f:500+i*60,q:1.5});osc(60,t+.4,1.1,.24,{w:'sawtooth',to:96,lp:900,at:.3});[0,2,4].forEach((n,i)=>smp('bell',lad[n],t+.35+i*.09,.12,{rv:.4}));return}
      noise(t,2,.42,{f:260,to:1900,tl:.5,at:.1,rv:.25});noise(t+.05,1.7,.55,{ft:'bandpass',q:.5,f:600,to:1500,at:.22});osc(52,t,1.4,.28,{to:84,at:.12});osc(104,t,1.2,.12,{w:'sawtooth',to:190,at:.2,lp:900});for(let i=0;i<14;i++)noise(t+.05+i*.075+Math.random()*.05,.045,.24,{ft:'bandpass',f:900+Math.random()*2200});smp('kick',0,t+.02,.6,{rv:.3})},
    coin(n,pan){if(!live())return;const t=x.currentTime,m=lad[Math.min(n,lad.length-1)];smp('bell',m,t,.3,{pan,rv:.18,len:.3});osc(hz(m),t,.12,.12,{w:'triangle',pan});osc(hz(m)*2,t+.03,.07,.05,{pan})},
    run(n){if(!live())return;const t=x.currentTime;for(let i=0;i<3;i++)smp('bell',lad[Math.min(lad.length-1,2+n+i*2)],t+.05+i*.045,.2,{rv:.5})},
    wing(){if(!live())return;const t=x.currentTime;for(let i=0;i<6;i++)noise(t+i*.08,.05,.3,{ft:'bandpass',f:900+i%2*500,q:1.2});[4,5,7].forEach((m,i)=>smp('bell',lad[Math.min(m,lad.length-1)],t+i*.09,.18,{rv:.5}))},
    fizz(){if(!live())return;const t=x.currentTime;noise(t,.9,.35,{ft:'bandpass',q:1.500,f:900,to:3600,at:.05});osc(420,t,.9,.09,{to:1500,w:'sine'})},
    boomS(){if(!live())return;const t=x.currentTime;noise(t,.6,.55,{f:2600,to:140,rv:.5});smp('kick',0,t,.6,{r:.8,rv:.3});for(let i=0;i<12;i++)noise(t+.12+Math.random()*.5,.03,.16,{ft:'highpass',f:3500+Math.random()*3000,rv:.4});for(let i=0;i<4;i++)smp('bell',lad[Math.min(i*2,lad.length-1)],t+.05+i*.05,.2,{rv:.6})},
    big(){if(!live())return;const t=x.currentTime;for(let i=0;i<5;i++)smp('bell',lad[Math.min(i+2,lad.length-1)],t+i*.05,.3,{rv:.45});smp('gtr',lad[0],t,.4,{rv:.3});noise(t,.35,.12,{ft:'highpass',f:6000,at:.02,rv:.4})},
    row(n=1){if(!live())return;const t=x.currentTime,k=Math.min(4,n);for(let i=0;i<4;i++)smp('bell',lad[Math.min(k+i,lad.length-1)],t+i*.055,.3,{rv:.4,pan:(i-1.5)*.3});smp('ep',lad[0],t,.22,{rv:.3});smp('ep',lad[2],t,.18,{rv:.3})},
    lose(){if(!live())return;const t=x.currentTime;smp('gtr',lad[1]-12,t,.22);smp('gtr',lad[0]-13,t+.09,.22)},
    fuel(){if(!live())return;const t=x.currentTime;for(let i=0;i<5;i++)osc(280+i*120,t+i*.05,.11,.28,{to:420+i*170});noise(t,.35,.1,{ft:'bandpass',f:700,to:2600});smp('ep',lad[2],t+.24,.3,{rv:.3})},
    near(side){if(!live())return;const t=x.currentTime;noise(t,.38,1.1,{ft:'bandpass',q:1.3,f:3000,to:380,at:.08,pan:side*.8});smp('gtr',lad[3],t+.06,.34,{rv:.3});smp('gtr',lad[5],t+.12,.34,{rv:.3})},
    hit(k){if(!live())return;const t=x.currentTime;smp('snr',0,t,.6,{r:.7,rv:.2});smp('tom',38,t,.8);
      if(k==='bird')for(const o of[0,.11])osc(1500,t+o,.1,.16,{w:'sawtooth',to:800,lp:3200});
      else if(/kite|globe|sonda/.test(k))noise(t,.28,.5,{ft:'bandpass',f:1800,to:500,q:.8});
      else if(/ast|meteor/.test(k)){noise(t,.4,.6,{f:1100,to:140});for(let i=0;i<4;i++)noise(t+.06+i*.06,.05,.3,{ft:'bandpass',f:500+Math.random()*900,q:2})}
      else if(/ice|comet/.test(k))for(let i=0;i<7;i++)osc(1800+Math.random()*3200,t+i*.035,.14,.07,{rv:.4});
      else if(k==='storm'){noise(t,.5,.5,{ft:'highpass',f:1800,rv:.3});osc(70,t,.5,.3,{w:'square',lp:1400})}
      else for(const[f,v]of[[311,.2],[487,.18],[733,.16],[1187,.12],[1720,.08]])osc(f,t,.55,v,{w:'triangle',rv:.3})},
    boom(){if(!live())return;const t=x.currentTime;noise(t,2.1,.62,{f:5600,to:120,tl:1.3,rv:.65});noise(t,1,.5,{ft:'bandpass',q:.5,f:1500,to:320});noise(t,.12,.6,{ft:'highpass',f:1500});osc(150,t,1.2,.45,{to:32,tl:.9});smp('kick',0,t,.9,{r:.6});for(let i=0;i<14;i++)noise(t+.12+Math.random()*1.1,.05,.18,{ft:'bandpass',f:800+Math.random()*3200,rv:.3});for(let i=0;i<5;i++)osc(400+Math.random()*900,t+.3+Math.random()*.7,.3,.04,{w:'triangle',rv:.5,pan:rnd(-1,1)});
      if(S.mus){mu.gain.cancelScheduledValues(t);mu.gain.setValueAtTime(.12,t);mu.gain.linearRampToValueAtTime(MV,t+2)}},
    smash(pan){if(!live())return;const t=x.currentTime;noise(t,.36,.55,{f:5000,to:350,pan,rv:.2});smp('tom',45,t,.7,{pan});smp('bell',lad[4],t+.03,.22,{rv:.3})},
    brake(){if(!live())return;const t=x.currentTime;noise(t,.7,.2,{ft:'bandpass',f:2600,to:240,at:.03});osc(420,t,.5,.07,{w:'triangle',to:120,lp:1200,rv:.2})},
    turbo(){if(!live())return;const t=x.currentTime;osc(110,t,.8,.2,{w:'sawtooth',to:880,lp:3200,rv:.3});noise(t,1,.4,{ft:'bandpass',f:300,to:5200,at:.28});for(let i=0;i<6;i++)smp('brass',lad[Math.min(i,lad.length-1)],t+i*.06,.26,{len:.12,rv:.3});smp('kick',0,t+.36,.8,{rv:.3})},
    start(){if(!live())return;const t=x.currentTime;noise(t,.9,.4,{ft:'bandpass',f:300,to:5200,at:.4,rv:.3});osc(80,t,.6,.2,{w:'sawtooth',to:420,lp:2200});[60,67,72,76].forEach((m,i)=>{smp('brass',m,t+i*.1,.26,{len:i===3?.9:.09,rv:.4});smp('bell',m+12,t+i*.1,.14,{rv:.5})});smp('kick',0,t+.3,.8,{rv:.4})},
    alarm(){if(!live())return;const t=x.currentTime;for(const o of[0,.13])osc(988,t+o,.09,.17,{w:'square',lp:2400})},
    /* la voz de cada acompañante: al elegirlo y cuando usa su habilidad */
    pet(k){if(!live())return;const t=x.currentTime;if(k===1){osc(620,t,.07,.24,{w:'square',lp:2200});osc(930,t+.09,.07,.24,{w:'square',lp:2200});osc(780,t+.18,.1,.22,{w:'square',lp:2200})}else if(k===2){for(const o of[0,.17]){osc(360,t+o,.1,.46,{w:'sawtooth',to:200,lp:1500});noise(t+o,.07,.45,{ft:'bandpass',f:1000,to:560,q:1.5})}}else if(k===3){for(let i=0;i<3;i++){smp('bell',lad[Math.min(lad.length-1,3+i*2)],t+i*.055,.15,{rv:.4})}}else if(k===4){osc(210,t,.2,.34,{to:520,lp:1600,at:.01});osc(430,t+.13,.18,.2,{to:250,lp:1800})}else if(k===5){osc(190,t,.75,.2,{to:330,at:.2,rv:.6});osc(285,t+.12,.65,.09,{to:480,at:.2,rv:.6})}else if(k===6){osc(640,t,.13,.2,{w:'sawtooth',to:980,at:.03,lp:2400});osc(980,t+.12,.26,.2,{w:'sawtooth',to:560,lp:2000,rv:.3})}},
    click(){if(!live())return;const t=x.currentTime;noise(t,.03,.9,{ft:'bandpass',f:3200,q:2});noise(t+.07,.05,.7,{ft:'bandpass',f:1700,q:2});osc(2400,t+.1,.5,.05,{to:3600,rv:.4})},
    dry(k){if(!live())return;const t=x.currentTime;if(k===0){noise(t,1.5,.35,{ft:'bandpass',q:2,f:1500,to:380,at:.05});osc(700,t,1.4,.1,{to:210,w:'triangle'});return}
      for(let i=0;i<5;i++)noise(t+i*.11,.08,.7-.1*i,{ft:'bandpass',f:900-i*110});osc(520,t+.35,1.1,.16,{to:120,w:'triangle',rv:.3})},
    mach(){if(!live())return;const t=x.currentTime;noise(t,.09,.6,{ft:'bandpass',f:1400,q:.5});noise(t+.01,.8,.5,{f:1600,to:120,rv:.5});osc(110,t,.4,.3,{to:42});noise(t+.1,.09,.45,{ft:'bandpass',f:1100,q:.5});noise(t+.11,.5,.3,{f:1200,to:120,rv:.4})},
    zone(){if(!live())return;const t=x.currentTime;for(let i=0;i<4;i++)smp('bell',lad[Math.min(i*2,lad.length-1)],t+i*.1,.2,{rv:.7});noise(t,1.2,.12,{ft:'bandpass',f:500,to:4200,at:.8,rv:.5})},
    best(){if(!live())return;const t=x.currentTime;[0,2,3,5].forEach((n,i)=>{smp('brass',lad[n],t+i*.09,.3,{len:i===3?.5:.09,rv:.35});smp('bell',lad[n]+12,t+i*.09,.14,{rv:.4})})},
    buy(){if(!live())return;const t=x.currentTime;for(let i=0;i<5;i++)noise(t+i*.034,.022,.8,{ft:'bandpass',f:2500+i*330,q:3});smp('snr',0,t+.16,.22,{r:1.7});[0,1,2,3].forEach((n,i)=>smp('gtr',lad[n],t+.17+i*.045,.36,{rv:.3}));smp('bell',lad[4],t+.34,.24,{rv:.45})},
    evolve(){if(!live())return;const t=x.currentTime;osc(90,t,1.1,.2,{w:'sawtooth',to:720,lp:2600,rv:.3});noise(t,1.1,.4,{ft:'bandpass',f:300,to:5000,at:.9});for(let i=0;i<12;i++)smp('tom',40+i,t+i*.09,.16+i*.03,{pan:i%2?.4:-.4});for(let i=0;i<10;i++)noise(t+i*.1,.03,.7,{ft:'bandpass',f:1800+Math.random()*1800,q:4});
      const u=t+1.08;noise(u,1.4,.45,{f:7000,to:400,rv:.6});smp('kick',0,u,.9,{rv:.4});[[60,64,67],[65,69,72],[67,71,74],[72,76,79,84]].forEach((ch,i)=>ch.forEach(m=>{smp('brass',m,u+.05+i*.17,.2,{len:i===3?1.1:.13,rv:.4});smp('bell',m+12,u+.05+i*.17,.09,{rv:.5})}))},
    no(){if(!live())return;const t=x.currentTime;smp('gtr',52,t,.4,{len:.08});smp('gtr',49,t+.1,.4,{len:.1})},
    tap(){if(!live())return;const t=x.currentTime;osc(620,t,.06,.2,{to:380});noise(t,.02,.1,{ft:'highpass',f:3000})},
    count(i){if(!live())return;osc(900+i*34,x.currentTime,.035,.07,{w:'triangle'})},
    chute(){if(!live())return;const t=x.currentTime;noise(t+.25,.35,.4,{ft:'bandpass',f:500,to:1500,at:.08,rv:.2});smp('tom',40,t+.4,.6)},
    gust(q,up){if(!live())return;const t=x.currentTime;noise(t,1.500,.42,{ft:'bandpass',q:.8,f:up?380:300,to:up?1500:950,at:.45,rv:.3,pan:-(q||0)*.7});noise(t+.25,1.200,.2,{ft:'bandpass',q:2.400,f:900,to:up?2300:640,at:.4,pan:(q||0)*.7})},
    shed(){if(!live())return;const t=x.currentTime;for(const[o,f]of[[.05,620],[.17,930],[.31,540]]){osc(f,t+o,.16,.12,{w:'triangle',to:f*.8,rv:.3});noise(t+o,.05,.4,{ft:'bandpass',f:f*3,q:3})}noise(t,.3,.3,{ft:'bandpass',f:1700,to:400,q:1.500})},
    thunder(o){if(!live())return;const t=x.currentTime+o;noise(t,2.800,.34,{f:420,to:70,at:.12,tl:2,rv:.6});noise(t+.35,1.900,.24,{f:260,to:60,at:.2,rv:.6})},
    trick(k){if(!live())return;const t=x.currentTime;noise(t,.42,.55,{ft:'bandpass',q:1.1,f:500,to:3600,at:.12});if(k===2){noise(t,.12,.7,{f:3000,to:300});for(let i=0;i<4;i++)noise(t+.05+i*.05,.04,.35,{ft:'bandpass',f:1800+i*500,q:2})}else if(k===3)osc(260,t,.5,.12,{w:'sawtooth',to:700,lp:1800});else if(k===4){osc(180,t,.9,.14,{w:'sawtooth',to:880,tl:.45,lp:2400});noise(t+.4,.5,.3,{ft:'bandpass',f:3200,to:600,at:.1})}else if(k===6)for(let i=0;i<15;i++){noise(t+i*.07,.05,.5,{ft:'bandpass',f:1500+(i%2)*500,q:1.200,to:500});osc(210,t+i*.07,.05,.1,{w:'square',to:80,lp:900})}else if(k===7){for(const i of[0,.09])noise(t+i,.07,.5,{ft:'bandpass',f:700,to:260,q:2});noise(t+.12,1.100,.42,{ft:'bandpass',q:1.600,f:300,to:2600,at:.5});osc(150,t+.1,1,.08,{w:'triangle',to:420})}else if(k===8){noise(t,1.150,.85,{f:3800,to:500,at:.04});osc(70,t,1.100,.32,{w:'sawtooth',to:150,lp:500})}else if(k===9)for(const i of[0,.24]){noise(t+i,.42,.75,{ft:'bandpass',q:.8,f:260,to:1100,at:.12});osc(90,t+i,.4,.16,{to:46})}else if(k===10){noise(t,.12,1,{f:5000,to:400});noise(t+.02,.9,.8,{f:900,to:80});osc(95,t,.7,.45,{to:32});noise(t+.12,.65,.35,{ft:'bandpass',q:.9,f:500,to:4200,at:.3})}else if(k===11){osc(620,t,.7,.14,{w:'sawtooth',to:110,lp:1500});noise(t,.8,.5,{ft:'bandpass',q:.9,f:2400,to:260,at:.05});osc(88,t+.3,1.200,.12,{to:70})}else if(k===12)for(let i=0;i<4;i++){noise(t+.1+i*.5,.38,.5,{ft:'bandpass',q:1.400,f:380,to:900,at:.16});if(i<3)osc(1250-i*90,t+i*.09,.06,.12,{w:'square',to:700,lp:2600})}else if(k===13){noise(t,.5,.7,{ft:'bandpass',q:.7,f:900,to:3200,at:.02});osc(320,t,.22,.2,{to:760});noise(t+.12,.45,.25,{ft:'highpass',f:3000})}else if(k===14){for(let i=0;i<3;i++)osc(1400+i*160,t+i*.09,.05,.1,{w:'square',lp:3000});for(let i=0;i<8;i++)osc(1700,t+.3+i*.075,.13,.13,{w:'sawtooth',to:240,lp:3400})}else osc(1800,t,.3,.16,{to:120,rv:.4})},
    blink(){if(!live())return;const t=x.currentTime;osc(140,t,.3,.2,{to:2200,rv:.5});noise(t,.35,.4,{ft:'bandpass',f:5200,to:900,rv:.4});smp('bell',lad[5],t+.05,.24,{rv:.6})},
    ready(){if(!live())return;const t=x.currentTime;osc(880,t,.07,.09,{w:'triangle'});osc(1320,t+.07,.1,.09,{w:'triangle',rv:.3})},
    shield(){if(!live())return;const t=x.currentTime;for(let i=0;i<4;i++)osc(1500-i*260,t+i*.03,.3,.12,{to:300,rv:.5});noise(t,.4,.4,{ft:'highpass',f:3000,rv:.4});smp('kick',0,t,.7,{r:.8})},
    lock(){if(!live())return;const t=x.currentTime;for(const o of[0,.07,.14])osc(1760,t+o,.045,.13,{w:'square',lp:4000})},
    dive(pan){if(!live())return;const t=x.currentTime;noise(t,.7,.7,{ft:'bandpass',q:1,f:3400,to:500,at:.16,pan});osc(1250,t,.42,.13,{w:'sawtooth',to:640,lp:3000,vib:50,pan})},
    gull(){if(!live())return;const t=x.currentTime;for(let i=0;i<4;i++){const o=i*.24;osc(980,t+o,.2,.15,{w:'sawtooth',to:1420,tl:.07,lp:3400,at:.02,rv:.3});osc(1420,t+o+.08,.14,.12,{w:'sawtooth',to:820,lp:3000,rv:.3})}},
    plof(){if(!live())return;const t=x.currentTime;osc(420,t,.12,.2,{to:130});noise(t+.02,.08,.25,{ft:'bandpass',f:700,q:2})},
    chest(){if(!live())return;const t=x.currentTime;for(let i=0;i<6;i++)noise(t+i*.07,.04,.5,{ft:'bandpass',f:900+i*160,q:4});noise(t+.42,.3,.5,{ft:'bandpass',f:500,to:2200,at:.04});[0,2,4,6,7].forEach((n,i)=>{const m=lad[Math.min(n,lad.length-1)];smp('brass',m-12,t+.55+i*.06,.24,{len:i===4?.7:.1,rv:.4});smp('bell',m,t+.55+i*.06,.26,{rv:.6,pan:(i-2)*.25})});for(let i=0;i<12;i++)smp('bell',lad[Math.floor(Math.random()*lad.length)],t+.8+i*.06,.12,{rv:.4,pan:rnd(-.6,.6)})},
    mission(){if(!live())return;const t=x.currentTime;[0,2,4,6].forEach((n,i)=>{smp('gtr',lad[Math.min(n,lad.length-1)],t+i*.07,.34,{rv:.3});smp('bell',lad[Math.min(n+1,lad.length-1)],t+i*.07+.02,.2,{rv:.5,pan:(i-1.5)*.3})});smp('ep',lad[0],t+.3,.3,{rv:.4});noise(t+.28,.4,.08,{ft:'highpass',f:7000,at:.02,rv:.4})},
    page(){if(!live())return;const t=x.currentTime;noise(t,.16,.5,{ft:'bandpass',q:.8,f:1800,to:5200,at:.03});noise(t+.13,.09,.4,{ft:'bandpass',q:1,f:4200,to:1500});smp('bell',lad[3],t+.16,.2,{rv:.5});smp('bell',lad[5],t+.26,.18,{rv:.5})},
    bossIn(){if(!live())return;const t=x.currentTime;for(let i=0;i<3;i++){osc(196,t+i*.42,.34,.2,{w:'sawtooth',to:277,tl:.3,lp:1500,at:.03,rv:.35});osc(98,t+i*.42,.36,.24,{w:'square',lp:500})}smp('kick',0,t,.8,{r:.6,rv:.4});noise(t,1.4,.22,{f:300,to:1800,at:.9,rv:.4})},
    beamWarn(sun){if(!live())return;const t=x.currentTime;if(sun)for(let i=0;i<5;i++)osc(620+i*90,t+i*.17,.07,.1,{w:'square',lp:2600});else for(let i=0;i<9;i++)noise(t+i*.1+Math.random()*.05,.03,.2,{ft:'highpass',f:4000+Math.random()*3000,pan:rnd(-.6,.6)})},
    beam(){if(!live())return;const t=x.currentTime;noise(t,.7,.6,{ft:'bandpass',q:.6,f:400,to:2600,at:.04,rv:.3});osc(70,t,.6,.34,{w:'sawtooth',to:190,lp:900});osc(1400,t,.5,.06,{w:'sawtooth',to:500,lp:3000,vib:60})},
    laser(pan){if(!live())return;const t=x.currentTime;osc(1500,t,.17,.18,{w:'square',to:260,lp:4200,pan});osc(760,t,.2,.14,{w:'triangle',to:150,pan})},
    shot(){if(!live())return;const t=x.currentTime;osc(300,t,.34,.26,{w:'sawtooth',to:2400,lp:5200,rv:.2});noise(t,.3,.3,{ft:'bandpass',f:900,to:6000,at:.02});smp('bell',lad[4],t+.03,.28,{rv:.4})},
    bossHit(k){if(!live())return;const t=x.currentTime;if(k==='gaviota'){this.gull();smp('snr',0,t,.4,{r:.8});return}if(k==='nube')this.thunder(0);noise(t,.7,.6,{f:4200,to:160,rv:.4});smp('kick',0,t,.9,{r:.7});for(let i=0;i<5;i++)osc(900-i*130,t+i*.05,.12,.12,{w:'square',to:300,lp:2600,pan:i%2?.4:-.4});smp('tom',43,t+.05,.7,{rv:.3})},
    fuse(){if(!live())return;noise(x.currentTime,.7,.13,{ft:'highpass',f:5200,at:.05})},
    crack(pan){if(!live())return;const t=x.currentTime;noise(t,.05,.8,{ft:'highpass',f:1400,pan});noise(t+.01,.4,.5,{f:1500,to:140,rv:.4,pan});for(let i=0;i<5;i++)noise(t+.06+Math.random()*.3,.02,.3,{ft:'bandpass',f:3000+Math.random()*3000,q:3,pan:rnd(-.6,.6)})},
    cannon(pan){if(!live())return;const t=x.currentTime;osc(150,t,.35,.4,{to:38,pan});noise(t,.45,.6,{f:900,to:90,rv:.4,pan})},
    web(){if(!live())return;const t=x.currentTime;for(let i=0;i<5;i++)osc(300+i*170,t+i*.05,.22,.08,{w:'sawtooth',to:200+i*150,lp:2600,vib:40,rv:.3})},
    glass(v=1){if(!live())return;const t=x.currentTime;for(let i=0;i<7*v+2;i++)osc(2200+Math.random()*3600,t+Math.random()*.16,.16+Math.random()*.2,.05,{w:'triangle',rv:.5,pan:rnd(-.7,.7)});noise(t,.08,.3*v,{ft:'highpass',f:5000})},
    /* una caída por jefe. Los tiempos van a la par con la animación; o descuenta la cámara lenta del golpe final */
    bossDie(k){if(!live())return;const o=calm?0:.33,t0=x.currentTime,t=t0+o,L=n=>lad[Math.min(n,lad.length-1)],N=noise,O=osc,M=smp;N(t0,.6,.55,{f:3600,to:140,rv:.4});M('kick',0,t0,1,{r:.6});({
      gaviota(){for(let i=0;i<6;i++)O(150+i*26,t+i*.16,.2,.16,{w:'triangle',to:190+i*30});O(180,t+1.050,.55,.34,{w:'sawtooth',to:62,lp:700,vib:26,rv:.3});N(t+1.050,.45,.25,{f:500,to:120});O(1500,t+1.550,1,.13,{to:240,rv:.2});for(let i=0;i<8;i++)N(t+1.550+i*.09,.05,.2,{ft:'bandpass',f:900,q:1});O(95,t+2.550,.4,.4,{to:40});N(t+2.550,.4,.4,{f:500,to:80})},
      nube(){N(t+.1,1.900,.2,{ft:'bandpass',q:.6,f:3600,to:2400,at:.3,rv:.4});for(let i=0;i<16;i++)O(1500+Math.random()*1700,t+.3+Math.random()*1.500,.07,.04,{rv:.5,pan:rnd(-.7,.7)});N(t,1.600,.3,{f:300,to:60,at:.1,rv:.5});for(let i=0;i<8;i++)M('bell',L(i),t+1.150+i*.11,.2,{rv:.6,pan:(i-3.500)*.2});for(const n of[0,2,4])M('ep',L(n),t+2.050,.24,{len:1,rv:.6})},
      ovni(){for(let i=0;i<4;i++)O(880,t+i*.2,.17,.12,{w:'square',to:560,lp:2600});N(t+.8,.3,.5,{ft:'bandpass',f:2400,to:600});for(let i=0;i<3;i++)O(700+i*140,t+.85+i*.12,.3,.1,{to:1250+i*90,vib:30,rv:.3,pan:i-1});O(1300,t+.9,1.100,.13,{w:'sawtooth',to:120,lp:2200,vib:70});O(70,t+2,.9,.5,{to:28});N(t+2,1.300,.7,{f:2200,to:60,rv:.5});for(let i=0;i<8;i++)O(600+Math.random()*1200,t+2.100+i*.08,.12,.05,{w:'square',lp:3000,pan:rnd(-.7,.7)})},
      guarda(){for(let i=0;i<9;i++){N(t+i*.15,.12,.3+i*.05,{f:900-i*40,to:120,pan:rnd(-.5,.5)});O(70+i*5,t+i*.15,.2,.12+i*.02,{to:50})}O(110,t,1.350,.2,{w:'sawtooth',to:420,lp:900,at:1});O(60,t+1.350,1.100,.6,{to:26});N(t+1.350,1.500,.8,{f:1500,to:50,rv:.5});for(let i=0;i<10;i++)N(t+1.600+i*.11,.09,.4-.03*i,{f:700,to:90,pan:rnd(-.7,.7)});O(500,t+2.200,.32,.12,{to:1600});for(const n of[0,2,4,6])M('bell',L(n),t+2.520,.18,{rv:.7})},
      helio(){N(t,1.500,.5,{f:900,to:160,at:.4,rv:.5});O(160,t+.45,1,.26,{to:70,rv:.4});N(t+1.050,.35,.2,{ft:'bandpass',f:3200,to:900});O(900,t+1.400,.09,.2,{to:420});M('snr',0,t+1.420,.35,{r:1.500});M('bell',L(7),t+1.550,.3,{rv:.6});M('bell',L(9),t+1.640,.26,{rv:.6});[0,2,4,2,5].forEach((n,i)=>M('gtr',L(n),t+1.950+i*.15,.36,{rv:.3}))},
      mancha(){for(let i=0;i<18;i++){const u=i/18;N(t+1.800*(1-(1-u)**1.800),.16,.2+u*.3,{ft:'bandpass',q:1.500,f:300+u*2600,to:500+u*3400,pan:i%2?.6:-.6})}O(120,t,1.800,.2,{w:'sawtooth',to:1500,lp:1800,at:1.400});O(420,t+1.850,.12,.4,{to:60});N(t+1.860,1.200,.5,{f:3000,to:200,rv:.6})},
      kraken(){for(let i=0;i<20;i++)O(1800+i*120+Math.random()*300,t+i*.052,.12,.05,{w:'triangle',rv:.5,pan:rnd(-.6,.6)});N(t,1.100,.25,{ft:'highpass',f:4200,at:.6});M('bell',L(9),t+1.150,.35,{rv:.7});O(2600,t+1.150,.5,.1,{rv:.7});for(let i=0;i<4;i++)N(t+1.360+i*.08,.05,.6,{ft:'bandpass',f:2400,q:2});N(t+1.650,.4,.5,{ft:'bandpass',f:1700,to:500});O(720,t+1.700,1.150,.13,{to:120,rv:.2});for(let i=0;i<8;i++)O(2400+Math.random()*2600,t+1.700+i*.07,.14,.05,{w:'triangle',rv:.5})},
      ballena(){O(210,t,1.100,.24,{to:430,tl:.6,at:.2,vib:9,rv:.8});O(430,t+1,1.300,.2,{to:170,at:.2,vib:7,rv:.8});for(let i=0;i<14;i++)M('bell',L([0,2,4,5,7,9,7,5,4,7,9,11,9,12][i]),t+.45+i*.115,.17,{rv:.8,pan:(i%5-2)*.3});for(const n of[0,4,7])M('ep',L(n),t+2.350,.26,{len:1.200,rv:.8})},
      abismo(){O(60,t,1.500,.34,{w:'sawtooth',to:420,lp:700,at:1.200});N(t,1.500,.55,{ft:'bandpass',q:.8,f:200,to:5200,at:1.400});O(48,t+1.720,1.700,.7,{to:22});N(t+1.720,1.900,.9,{f:6500,to:80,rv:.7});for(let i=0;i<4;i++)for(const n of[0,2,4])M('brass',L(n)+(i>1?12:0),t+1.900+i*.2,.17,{len:i===3?1:.16,rv:.6});for(let i=0;i<12;i++)M('bell',L(i%9),t+2.100+i*.09,.14,{rv:.8,pan:rnd(-.8,.8)})},
      dragon(){for(let i=0;i<11;i++){const q=t+.25+i*.15;N(q,.045,.7,{ft:'highpass',f:1600,pan:rnd(-.6,.6)});N(q+.01,.3,.34,{f:1700,to:160,rv:.3,pan:rnd(-.6,.6)});O(900+i*90,q,.1,.05,{to:300})}for(let i=0;i<4;i++){const q=t+1.950+i*.17;O(600,q-.16,.16,.06,{to:2200});N(q,.7,.5,{f:2600,to:110,rv:.6,pan:(i-1.500)*.4});for(let j=0;j<7;j++)N(q+.15+Math.random()*.45,.02,.22,{ft:'bandpass',f:3500+Math.random()*3000,q:3,pan:rnd(-.7,.7)})}O(1100,t+2.350,.7,.06,{w:'triangle',to:380})},
      zepelin(){N(t+.27,.06,.9,{ft:'highpass',f:900});for(let i=0;i<13;i++)O(330-i*13+30*Math.sin(i*1.700),t+.36+i*.17,.17,.17,{w:'sawtooth',to:270-i*13,lp:1300,vib:52});N(t+.35,2.300,.34,{ft:'bandpass',q:.9,f:2600,to:700,at:.05});O(140,t+2.620,.35,.22,{w:'sawtooth',to:58,lp:500,vib:30})},
      arana(){for(let i=0;i<8;i++){const q=t+.27+i*.17;N(q,.05,.6,{ft:'bandpass',f:2200+i*90,q:3,pan:i%2?.5:-.5});O(1300-i*110,q,.3,.12,{w:'square',to:900-i*90,lp:3200,rv:.4,pan:i%2?.5:-.5})}O(900,t+1.500,.6,.16,{w:'sawtooth',to:55,lp:1600});O(2400,t+2,.25,.14,{to:300});N(t+2,.1,.6,{ft:'highpass',f:2200});O(500,t+2.050,.9,.13,{to:70});N(t+2.750,.6,.5,{f:900,to:70,rv:.4});for(let i=0;i<6;i++)O(700+Math.random()*900,t+2.780+i*.07,.14,.07,{w:'square',lp:2600})},
      reina(){O(1400,t,1.350,.09,{to:2800,at:.9,rv:.7});O(1409,t,1.350,.09,{to:2826,at:.9,rv:.7});for(let i=0;i<9;i++)O(3000+Math.random()*2600,t+.1+i*.13,.09,.07,{w:'triangle',rv:.5,pan:rnd(-.6,.6)});N(t+1.350,.9,.9,{ft:'highpass',f:2600,rv:.6});O(90,t+1.350,.5,.4,{to:40});for(let i=0;i<30;i++)O(1900+Math.random()*4600,t+1.360+Math.random()**2*1.500,.12+Math.random()*.3,.055,{w:'triangle',rv:.7,pan:rnd(-.9,.9)})},
      coloso(){for(let i=0;i<4;i++){const q=t+[.25,.65,1,1.350][i];N(q,.09,.6,{ft:'bandpass',f:1500,q:2});O(420-i*40,q,.35,.2,{w:'square',to:200,lp:1800,rv:.3})}for(let i=0;i<7;i++)O(190,t+1.360+i*.13,.16,.2-i*.02,{w:'triangle',to:620-i*50,vib:24});for(let i=0;i<14;i++)M('bell',L([4,2,0,2,4,4,4][i%7]),t+1.500+i*(.075+i*.0035),.1*(1-i*.04),{rv:.3});O(66,t+2.850,1,.55,{to:28});N(t+2.850,1.100,.7,{f:2400,to:70,rv:.4});for(let i=0;i<9;i++)O(900+Math.random()*1600,t+2.920+i*.07,.12,.06,{w:'square',lp:3600,pan:rnd(-.7,.7)})},
      cabezudo(){for(let i=0;i<9;i++)N(t+i*.19,.16,.3,{ft:'bandpass',q:1.200,f:700+i*30,to:300,pan:i%2?.4:-.4});O(300,t+.1,1.700,.2,{w:'sawtooth',to:90,lp:900,vib:20});N(t+1.700,.8,.6,{ft:'bandpass',q:.8,f:1600,to:200});for(let i=0;i<5;i++)M('bell',L([4,5,7,4,2][i]),t+2.100+i*.13,.16,{rv:.4})},
      gargola(){M('bell',L(0),t,.9,{rv:.8,r:.5});M('bell',L(4),t+.35,.6,{rv:.8,r:.5});for(let i=0;i<7;i++){N(t+.1+i*.19,.1,.35,{f:1000-i*60,to:140,pan:rnd(-.4,.4)})}N(t+1.500,1.100,.75,{f:1700,to:60,rv:.5});O(70,t+1.500,.9,.5,{to:28});for(let i=0;i<22;i++)N(t+1.560+i*.06,.05,.2,{ft:'bandpass',q:2,f:1200+Math.random()*900,pan:rnd(-.8,.8)})},
      tornado(){N(t,2.300,.8,{ft:'bandpass',q:.7,f:900,to:160,at:.05,rv:.3});O(260,t,2.200,.14,{w:'sawtooth',to:60,lp:700,vib:14});for(let i=0;i<4;i++)O(260-i*12,t+.6+i*.42,.5,.13,{w:'sawtooth',to:190-i*8,lp:900,vib:8,pan:i%2?.5:-.5});N(t+2.250,.12,.6,{ft:'bandpass',f:900,to:300})},
      escarabajo(){O(120,t,1.400,.24,{w:'sawtooth',to:720,lp:1500,at:1.100});for(const n of[0,2,4,7])M('brass',L(n),t+1.400,.24,{len:.9,rv:.6});N(t+1.400,.5,.6,{f:5200,to:400,rv:.4});N(t+1.500,1.500,.4,{ft:'bandpass',q:.5,f:4200,to:1100,at:.2});for(let i=0;i<10;i++)M('bell',L(9-i%7),t+1.600+i*.11,.09,{rv:.6})},
      pinguino(){for(let i=0;i<3;i++)O(520,t+i*.16,.12,.2,{w:'square',to:300,lp:1600});N(t+.85,.14,.6,{ft:'bandpass',f:900,to:300});O(150,t+1,.5,.2,{w:'triangle',to:210});N(t+1.300,.4,.5,{ft:'highpass',f:2600,rv:.4});for(let i=0;i<3;i++){O(110,t+1.500+i*.62,.34,.17,{w:'sawtooth',to:92,lp:420,at:.12});N(t+1.850+i*.62,.24,.12,{ft:'bandpass',q:2,f:1400,to:900})}}})[k]()},
    comet(pan){if(!live())return;const t=x.currentTime;noise(t,1.3,.7,{ft:'bandpass',q:.5,f:2600,to:180,at:.35,pan,rv:.4});osc(120,t,1.2,.3,{to:38,at:.3});for(let i=0;i<8;i++)osc(3000+Math.random()*2500,t+.1+i*.1,.2,.03,{pan,rv:.6})},
    sleigh(){if(!live())return;const t=x.currentTime;for(let i=0;i<16;i++)for(const f of[5200,6900])osc(f,t+i*.16+(i%2?.02:0),.14,.085*(i<3||i>12?.6:1),{w:'triangle',pan:-.8+i*.1,rv:.3});},
    land(){if(!live())return;const t=x.currentTime;noise(t+.6,2.3,.3,{f:600,to:260,at:.6});noise(t+2.85,.4,.35,{f:400,to:80});smp('tom',36,t+2.9,.8,{rv:.3});[60,64,67,72,76,79,84].forEach((m,i)=>{smp('brass',m,t+3.1+i*.08,.2,{len:.6,rv:.5});smp('bell',m+12,t+3.1+i*.08,.1,{rv:.6})})}
  }})();
/* ==================== vibración ==================== */
/* cada cosa vibra a su manera; las pequeñas no se pisan con las grandes */
const HAP={trick:[14,20,20,20,28,20,40],mission:[18,50,18,50,18,50,60],coin:8,big:[18,30,34],row:[12,40,12,40,28],near:14,hit:[70,30,45],die:[90,40,60,40,220],turbo:[60,20,25,30,25,30,25,30,25,30,25,30,25,30,25,30,25,30,25,30,25,30,25,30],smash:38,low:[18,80,18],zone:[14,70,14],thunder:[8,24,30],buy:[16,50,28],evolve:[15,95,20,85,25,75,30,65,40,50,60,40,300],tap:9,best:[20,40,20,40,70],land:[30,90,30,70,130],fuel:[10,30,20],lose:[24,40,10],no:[20,50,20],
  x_gaviota:[70,330,10,140,14,130,18,120,22,110,26,170,150,40,60,480,24,30,24,30,24,30,24,420,110],
  x_nube:[70,360,8,70,8,60,8,70,8,60,8,70,8,60,8,70,8,60,8,70,8,60,8,70,8,60,8,120,30,60,30,60,60],
  x_ovni:[70,300,30,170,30,170,30,170,30,100,18,70,18,70,18,500,40,40,40,40,60,60,320],
  x_guarda:[70,300,14,130,18,120,24,110,30,95,36,80,44,65,54,50,66,40,300,80,70,60,50,60,40,60,30,420,120],
  x_helio:[70,300,200,60,140,60,90,60,50,330,60,160,16,50,16],
  x_mancha:[70,320,16,130,16,115,16,100,16,85,16,70,16,58,16,46,16,36,16,28,16,22,16,16,16,12,16,10,180],
  x_kraken:[70,330,7,60,7,55,7,50,7,45,7,40,7,38,7,36,7,34,7,32,7,30,7,28,7,120,45,170,30,40,30,40,30,60,140],
  x_ballena:[70,330,120,160,160,180,200,220,14,100,14,100,14,100,14,100,14,100,14,300,60],
  x_abismo:[70,300,20,110,26,95,34,80,44,65,56,50,70,36,88,24,110,14,140,240,450,60,90,60,60,60,40],
  x_dragon:[70,270,36,114,36,114,36,114,36,114,36,114,36,114,36,114,36,114,36,114,36,114,36,150,90,80,90,80,90,80,120],
  x_cabezudo:[60,60,20,150,22,150,24,150,26,150,28,150,30,150,34,300,150],x_gargola:[120,200,90,120,20,120,24,120,28,120,34,120,40,120,200,40,30,30,30,30,30,30,30],x_tornado:[26,30,26,28,26,26,26,24,26,22,26,20,26,18,26,16,26,14,26,12,26,10,26,8,26,300,60],x_escarabajo:[12,90,16,80,20,70,26,60,34,50,44,40,60,30,300,60,20,20,18,20,16,20,14,20,12],x_pinguino:[30,60,30,60,30,400,90,300,40,500,40,500,40],
  x_zepelin:[70,500,60,18,14,18,14,18,14,18,14,18,14,18,14,18,14,18,14,18,14,18,14,22,12,24,12,26,12,28,12,30,11,34,11,38,11,42,10,48,10,56,10,66,9,78,9,92,8,110,8,130,60],
  x_arana:[70,290,42,128,42,128,42,128,42,128,42,128,42,128,42,128,42,340,25,40,25,560,160],
  x_reina:[70,310,6,100,6,88,6,76,6,66,6,56,6,48,6,40,6,34,6,30,6,220,240,50,20,60,16,70,12,80,8,90,6],
  x_coloso:[70,310,55,320,55,290,55,290,70,60,40,70,30,80,22,90,16,700,260,50,60,40,40],
  launch0:[14,80,18],launch1:[10,60,10,50,10,40,12,30,14],launch2:[25,20,30,18,35,15,45,12,60,10,110]};
let hapT=0,hapP=0;
function buzz(k){if(!S.vib)return;const n=performance.now(),small=k==='coin'||k==='near'||k==='tap',P=HAP[k];if(small?n<hapT+(k==='coin'?85:0)||n<hapP:0)return;const L=Array.isArray(P)?P.reduce((a,b)=>a+b,0):P;if(small)hapT=n;else hapP=n+L*(k==='turbo'?.2:.8);try{navigator.vibrate&&navigator.vibrate(P)}catch(e){}}
