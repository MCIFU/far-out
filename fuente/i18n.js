// cambia cada texto del juego por su número en la lista de la lengua elegida, y mete las listas en la página. node i18n.js < src.html > salida
const fs=require('fs'),acorn=require('acorn');let h=fs.readFileSync('src.html','utf8');const ES=JSON.parse(fs.readFileSync('i18n/es.json','utf8')),ID=new Map(ES.map((x,i)=>[x,i]));
const i0=h.lastIndexOf('<script>')+8,j0=h.lastIndexOf('</script>'),S=h.slice(i0,j0),T=acorn.parse(S,{ecmaVersion:2023});
const src=fs.readFileSync('i18n_cat.js','utf8'),pick=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b));
const {es,EX,NO,FULL}=new Function(pick('const EX=','const L=[]')+pick('const FULL=','const walk=')+';return{es,EX,NO,FULL}')();
const miss=new Set,id=x=>{const n=ID.get(x);if(n===undefined){miss.add(x);return null}return n};
const segRe=/(?:>|^|\})([^<>{}]*[A-Za-zÁ-ú]{2,}[^<>{}]*)(?=<|$|\{)/g;
const esc=s=>s.replace(/\\/g,'\\\\').replace(/`/g,'\\`').replace(/\$\{/g,'\\${');
// trozos entre etiquetas: se marcan y se cambian
const segs=x=>{const R=[];for(const m of x.matchAll(segRe)){const v=m[1].trim();if(v.length>1&&!/^["=]|=/.test(v)){const n=id(v);if(n!==null)R.push([m.index+m[0].length-m[1].length+m[1].indexOf(v),v.length,n])}}return R};
function gen(node){const R=[];find(node,null,'',R,node);R.sort((a,b)=>a[0]-b[0]);let o='',k=node.start;for(const[a,b,t]of R){o+=S.slice(k,a)+t;k=b}return o+S.slice(k,node.end)}
function find(n,p,k0,R,root){if(!n||typeof n.type!=='string')return;
 if(n.type==='Literal'&&typeof n.value==='string'&&!(p&&p.type==='Property'&&k0==='key'&&!p.computed)&&/[A-Za-zÁ-ú]{2,}/.test(n.value)){const v=n.value;
  if(/^<div><b>Sin acro|^<i class="r">/.test(v)){const G=segs(v);if(G.length){let o='`',k=0;for(const[a,l,t]of G){o+=esc(v.slice(k,a))+'${$L['+t+']}';k=a+l}R.push([n.start,n.end,o+esc(v.slice(k))+'`'])}}
  else if(es(v)){const t=id(v);if(t!==null)R.push([n.start,n.end,(/\w/.test(S[n.start-1]||'')?' ':'')+'$L['+t+']'])}return}
 if(n.type==='TemplateLiteral'){if(p&&p.type==='TaggedTemplateExpression')return;let x='';n.quasis.forEach((q,i)=>x+=q.value.cooked+(i<n.expressions.length?`{${i}}`:''));
  if(/[A-Za-zÁ-ú]{2,}/.test(x.replace(/<[^>]*>/g,''))||x==='{0} a {1}'||EX.has(x)){
   if(!FULL.test(x)&&/<(label|h3|h4|button|div|svg|i>|b class|span)/.test(x)&&!/^\{/.test(x)){const y=x.replace(/"[^"]*"/g,m=>'"'+'\u0001'.repeat(m.length-2)+'"'),G=segs2(y);if(G.length){let o='`',k=0;const put=s=>{o+=s.replace(/\{(\d+)\}|([^{]+|\{)/g,(m,a)=>a!==undefined?'${'+gen(n.expressions[+a])+'}':esc(m))};for(const[a,l,t]of G){put(x.slice(k,a));o+='${$L['+t+']}';k=a+l}put(x.slice(k));R.push([n.start,n.end,o+'`']);return}}
   else if(EX.has(x)||es(x)||/^\{0\}|^ |^\+/.test(x)&&!NO(x)&&/[a-z]{2,}|^\{0\} a/.test(x.replace(/<[^>]*>/g,''))){const t=id(x);if(t!==null){R.push([n.start,n.end,(/\w/.test(S[n.start-1]||'')?' ':'')+(n.expressions.length?`tx(${t},${n.expressions.map(gen).join(',')})`:`$L[${t}]`)]);return}}}}
 for(const k in n){const v=n[k];if(Array.isArray(v))v.forEach(x=>x&&find(x,n,k,R));else if(v&&typeof v==='object')find(v,n,k,R)}}
function segs2(y){const R=[];for(const m of y.matchAll(segRe)){const v=m[1].trim();if(v.length>1&&!/^["=]|=/.test(v)&&!v.includes('\u0001')){const n=id(v);if(n!==null)R.push([m.index+m[0].length-m[1].length+m[1].indexOf(v),v.length,n])}}return R}
let js=gen(T);
// las listas
const LGS=['en','pt','fr','de','it'],TR={};for(const l of LGS)TR[l]=ES.slice();const done=new Set;
for(const f of fs.readdirSync('i18n').filter(f=>/^b\d+\.txt$/.test(f)).sort())for(const ln of fs.readFileSync('i18n/'+f,'utf8').split('\n')){if(!ln.trim())continue;const a=ln.split('|');const n=+a[0];if(!Number.isInteger(n)||a.length!==6){console.error('MAL '+f+': '+ln.slice(0,90)+' ('+a.length+')');continue}done.add(n);LGS.forEach((l,i)=>{let t=a[i+1]==='='?ES[n]:a[i+1];if(l==='fr')t=t.replace(/ (?=[!?:;%»])/g,'\u202f').replace(/« /g,'«\u202f');if(l==='de')t=t.replace(/(\d|\}) %/g,'$1\u202f%');TR[l][n]=t})}
const used=new Set([...js.matchAll(/\$L\[(\d+)\]|\btx\((\d+),/g)].map(m=>+(m[1]??m[2]))),HT=JSON.parse(fs.readFileSync('i18n/html.json','utf8')).map(x=>ID.get(x)).filter(x=>x!==undefined);HT.forEach(n=>used.add(n));
// se renumeran solo los que se usan
const ord=[...used].sort((a,b)=>a-b),nu=new Map(ord.map((n,i)=>[n,i]));js=js.replace(/\$L\[(\d+)\]/g,(m,n)=>`$L[${nu.get(+n)}]`).replace(/\btx\((\d+),/g,(m,n)=>`tx(${nu.get(+n)},`);
const tag=(l,A)=>`<script type="text/plain" id="l-${l}">${ord.map(n=>A[n].replace(/\n/g,'⏎').replace(/^ +| +$/g,m=>'¬'.repeat(m.length))).join('\n')}</script>`;
const boot=`
/* lengua: la que hayas elegido, la del móvil o, si no la hay, inglés */
const LGN={es:'Español',en:'English',pt:'Português',fr:'Français',de:'Deutsch',it:'Italiano'},LG=(()=>{const A=Object.keys(LGN);try{const q=localStorage.getItem('rumbo-idioma');if(A.includes(q))return q}catch(e){const m=/[#&]l=(\\w\\w)/.exec(location.hash);if(m&&A.includes(m[1]))return m[1]}for(const q of navigator.languages||[navigator.language||'']){const l=String(q).slice(0,2).toLowerCase();if(A.includes(l))return l;if(['ca','gl','eu'].includes(l))return'es'}return'en'})();
const $lee=l=>document.getElementById('l-'+l).textContent.split('\\n').map(s=>s.replace(/⏎/g,'\\n').replace(/¬/g,' ')),$L=$lee(LG);
/* {0} el valor · {0n} el nombre sin preposición · {0s} sin artículo · {0?uno:varios} según el número */
const tx=(n,...a)=>$L[n].replace(/\\{(\\d)([ns])?(?:\\?([^:}]*):([^}]*))?\\}/g,(m,i,k,x,y)=>{const v=a[+i];return x!==undefined?(+String(v).replace(/\\D/g,'')===1?x:y):k==='n'?(v&&v.n!==undefined?v.n:v):k==='s'?String(v&&v.n!==undefined?v.n:v).replace(ART,''):v});
if(LG!=='es'){document.documentElement.lang=LG;const E=$lee('es'),M=new Map([${HT.map(n=>nu.get(n)).join()}].map(i=>[E[i],$L[i]])),W=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),L=[];while(W.nextNode())L.push(W.currentNode);for(const t of L){if(/SCRIPT|STYLE/.test(t.parentNode.nodeName))continue;const s=t.data.trim();if(M.has(s))t.data=t.data.replace(s,M.get(s))}for(const e of document.querySelectorAll('[aria-label],[placeholder],[title]'))for(const k of['aria-label','placeholder','title']){const v=e.getAttribute(k);if(v&&M.has(v.trim()))e.setAttribute(k,M.get(v.trim()))}}
`;
const b0=js.indexOf('{')+1;js=js.slice(0,b0)+boot+js.slice(b0);
h=h.slice(0,i0-8)+tag('es',ES)+'\n'+LGS.map(l=>tag(l,TR[l])).join('\n')+'\n<script>'+js+h.slice(j0);
fs.writeFileSync('src.html',h);const falta=ord.filter(n=>!done.has(n));console.log('textos en uso',ord.length,'· sin traducir',falta.length,'· sin número',miss.size,[...miss].slice(0,12));fs.writeFileSync('falta.json',JSON.stringify(falta));if(miss.size)process.exitCode=0;
