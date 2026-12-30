import re,subprocess,sys,gzip
import os
ES=os.path.join('node_modules','.bin','esbuild'+('.cmd' if os.name=='nt' else ''))
def es(code,loader,*x):
    r=subprocess.run([ES,*x,'--minify','--target=chrome100','--charset=utf8','--legal-comments=none','--loader='+loader],input=code.encode(),capture_output=True)
    if r.returncode: raise SystemExit(r.stderr.decode()[:2000])
    return r.stdout.decode().strip()
def minify(s):
    keep=[]
    def hold(t): keep.append(t); return f'\x00{len(keep)-1}\x00'
    def js(m):
        c=m[1].strip()
        if c.startswith('{') and c.endswith('}'): return hold('<script>'+es(c[1:-1],'js','--bundle','--format=iife','--tree-shaking=true')+'</script>')
        return hold('<script>'+es(c,'js')+'</script>')
    s=re.sub(r'<script>(.*?)</script>',js,s,flags=re.S)
    css=[]
    def st(m): css.append(m[1]); return '' 
    s=re.sub(r'<style>(.*?)</style>',st,s,flags=re.S)
    s=s.replace('<title>',hold('<style>'+es('\n'.join(css),'css')+'</style>')+'<title>',1) if '<title>' in s else s
    s=re.sub(r'<!--.*?-->','',s,flags=re.S)
    s=re.sub(r'\s*\n\s*','\n',s);s=re.sub(r'>\n<','><',s)
    for _ in range(2): s=re.sub('\x00(\\d+)\x00',lambda m:keep[int(m[1])],s)
    return s.strip()+'\n'
if __name__=='__main__':
    a=open(sys.argv[1]).read();b=minify(a);open(sys.argv[2],'w',newline='\n').write(b)
    print(sys.argv[2],len(a.encode()),'->',len(b.encode()),'gzip',len(gzip.compress(a.encode())),'->',len(gzip.compress(b.encode())))
