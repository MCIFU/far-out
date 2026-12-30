# da de alta traducciones escritas como «español|en|pt|fr|de|it»: python3 i18n_alta.py fichero
import json,sys
es=json.load(open('i18n/es.json'));fa=set(map(str,json.load(open('falta.json'))))
it=es.items() if isinstance(es,dict) else ((str(i),t) for i,t in enumerate(es))
ix={t:i for i,t in it if i in fa};out=[];no=[]
for l in open(sys.argv[1]).read().split('\n'):
    if not l:continue
    k,*v=l.split('|');assert len(v)==5,l
    i=ix.pop(k,None)
    if i is None:no.append(k)
    else:out.append(i+'|'+'|'.join(v))
open('i18n/b08.txt','a').write('\n'+'\n'.join(out));print(len(out),'altas · no encontradas',no,'· siguen sin traducir',list(ix.items()))
