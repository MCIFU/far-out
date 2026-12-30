# Une las partes, traduce, comprime y deja el juego listo en la carpeta de arriba.   npm install   y luego   python construir.py
import os,subprocess,sys,shutil
os.chdir(os.path.dirname(os.path.abspath(__file__)));E={**os.environ,'PYTHONUTF8':'1','SALIDA':'..'}
def paso(*a):
    r=subprocess.run(a,env=E)
    if r.returncode:sys.exit('Falló: '+' '.join(a))
if not os.path.isdir('node_modules'):sys.exit('Falta instalar las herramientas: npm install')
os.makedirs('out',exist_ok=True);py=sys.executable
paso(py,'mk3.py');shutil.copy('src.html','src_es.html');paso('node','i18n_cat.js','guardar');paso('node','i18n.js');paso(py,'build.py')
s=open('test.html',encoding='utf-8').read();open('out/x.js','w',encoding='utf-8').write(s[s.rindex('<script>')+8:s.rindex('</script>')]);paso('node','--check','out/x.js')
paso(py,'web.py');print('LISTO')
