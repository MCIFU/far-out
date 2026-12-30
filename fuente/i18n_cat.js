// saca el catálogo de textos en español, en orden de aparición: i18n/es.txt (uno por línea). Lo que ya estaba conserva su número
const fs=require('fs'),acorn=require('acorn');const h=fs.readFileSync('src.html','utf8');const i=h.lastIndexOf('<script>')+8,j=h.lastIndexOf('</script>'),S=h.slice(i,j),T=acorn.parse(S,{ecmaVersion:2023});
const EX=new Set(['<b>Especialidades:</b> {0}. ','Sincronizando…','Buscando…','{0} %','{0}: {1}','¡{0}!','<b>{0}</b> en {1} vuelos. Ganas {2} monedas.','1 vuelo','{0} vuelos','<b>Herencias:</b> {0}.','<i>Racha ×{0}</i>','{0} a {1} s','hace {0} min','hace {0} h','hace {0} d',' encargos',' fila',' filas',' monedas',' vuelos','GASOLINERA','ÚLTIMA','HOLA','izquierda','derecha','el Burj Khalifa','el Cangrejo','el Everest','el Grupo Local','el James Webb','el SOHO','el Sol','el Teide','la Cassini','la Luna','la New Horizons','la Torre Eiffel','un Concorde','Haz','{0} a {1}','camino {0}, ']);
const NO=x=>/#[0-9a-f]{3}|\dpx|rgba|<path|<svg|<rect|<g |^[MLHVQCAZmlhvqcaz0-9 .,-]+$|sans-serif|brightness|^layer |^hsl|linear-gradient|blur\(|^rgb|scale|^nope|^got |^ (class|hidden|disabled)|^Rumbo$|^no-|^\s*$|^FAROUT|^Arrow|^Escape$|^Enter$|^NaN|^Shift/.test(x);
const es=x=>EX.has(x)||(/^(A|a|el|la|los|las|un|una|monte|queda) [A-Za-záéíóúñ0-9]/.test(x)||/[áéíóúñ¡¿Á]/.test(x)||/^[A-ZÁÉÍÓÚÑ][a-záéíóúñü]{1,}([ ,.:×]|$)/.test(x)||/[a-záéíóúñ]{2,} [a-záéíóúñ]{2,}/.test(x)||/^(nivel|, nivel) /.test(x))&&!NO(x);
const L=[],K=new Set;const add=x=>{if(!K.has(x)){K.add(x);L.push(x)}};
const inSeg=x=>/class=|<label|<h[34]>|<button|<small>|<div|<svg/.test(x);
const segs=x=>{for(const m of x.matchAll(/(?:>|^|\})([^<>{}]*[A-Za-zÁ-ú]{2,}[^<>{}]*)(?=<|$|\{)/g)){const v=m[1].trim();if(v.length>1&&!/^["=]|=/.test(v))add(v)}};
const FULL=/^(<b>\{0\}<\/b> en|Has tardado|<br><b>Siguiente|<b>Próximo|<b>Especialidades|<b>Herencias|<i>Racha)/;
const walk=(n,p,k0)=>{if(!n||typeof n.type!=='string')return;
 if(n.type==='Literal'&&typeof n.value==='string'&&!(p&&p.type==='Property'&&k0==='key'&&!p.computed)&&/[A-Za-zÁ-ú]{2,}/.test(n.value)){const v=n.value;if(/^<div><b>Sin acro|^<i class="r">/.test(v))segs(v);else if(es(v))add(v)}
 if(n.type==='TemplateLiteral'){let x='';n.quasis.forEach((q,i)=>x+=q.value.cooked+(i<n.expressions.length?`{${i}}`:''));if(/[A-Za-zÁ-ú]{2,}/.test(x.replace(/<[^>]*>/g,''))||x==='{0} a {1}'||EX.has(x))if(!FULL.test(x)&&/<(label|h3|h4|button|div|svg|i>|b class|span)/.test(x)&&!/^\{/.test(x))segs(x.replace(/"[^"]*"/g,'""'));else if(EX.has(x)||es(x)||/^\{0\}|^ |^\+/.test(x)&&!NO(x)&&/[a-z]{2,}|^\{0\} a/.test(x.replace(/<[^>]*>/g,'')))add(x)}
 for(const k in n){const v=n[k];if(Array.isArray(v))v.forEach(x=>x&&walk(x,n,k));else if(v&&typeof v==='object')walk(v,n,k)}};walk(T);
// texto fijo de la página
const H=h.slice(h.indexOf('</style>'),i-8).replace(/<style[\s\S]*?<\/style>/g,'').replace(/<title>[^<]*<\/title>/g,'');const HS=[];const ha=x=>{x=x.trim();if(/[A-Za-zÁ-ú]{3,}/.test(x)&&x!=='Far Out'){HS.push(x);add(x)}};
for(const m of H.replace(/<!--[\s\S]*?-->/g,'').matchAll(/>([^<>]+)(?=<)/g))ha(m[1]);for(const m of H.matchAll(/(?:aria-label|placeholder|title)="([^"]+)"/g))ha(m[1]);
fs.writeFileSync('i18n/html.json',JSON.stringify([...new Set(HS)]));
let old=[];try{old=JSON.parse(fs.readFileSync('i18n/es.json','utf8'))}catch(e){}const oldS=new Set(old),out=[...old,...L.filter(x=>!oldS.has(x))];if(process.argv[2])fs.writeFileSync('i18n/es.json',JSON.stringify(out));console.log(L.length,'textos;',L.filter(x=>!oldS.has(x)).length,'nuevos;',old.filter(x=>!K.has(x)).length,'que ya no se usan');
