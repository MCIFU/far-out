# reparte precios: n vuelos por nave x monedas de un vuelo normal. python3 eco.py
import re,json
N=[3.5,6,7,8.5,9,9,9,9,9,9,9,9,9,9,9,9.5,10, 12,20,21,21,22,22,18,20,24]
A=json.load(open('eco.json'))
def r(x):
    for q in (1,5,10,50,100,500,1000,5000,10000):
        if x<q*40:return round(x/q)*q
    return round(x/50000)*50000
B=[r(.85*n*a/35.6) if i>2 else max(1,round(.85*n*a/35.6)) for i,(n,a) in enumerate(zip(N,A))]
P=[0]+[r(.15*n*a) for n,a in zip(N,A)][:25]
p='p/fleet.js';s=open(p).read()
line="/* precios: sale de los vuelos que debe durar cada nave por lo que se gana en uno normal (eco.py) */\n[%s].forEach((v,i)=>SHIPS[ORDER[i]].B=v);[%s].forEach((v,i)=>SHIPS[ORDER[i]].P=v);SHIPS[LAST].B=%d;\n"%(','.join(map(str,B)),','.join(map(str,P)),r(26*A[25]/35.6*.8))
if '/* precios: sale' in s:
    i=s.index('/* precios: sale');j=s.index('SHIPS[LAST].B=',i);j=s.index('\n',j)+1;s=s[:i]+line+s[j:]
else:
    a="SHIPS[1].hit=[[-35";s=s.replace(a,line+a,1)
open(p,'w',newline='\n').write(s)
p='p/life.js';s=open(p).read()
s=re.sub(r"const AVG=\[\];\[[\d,]+\]","const AVG=[];[%s]"%','.join(str(r(a)) for a in A),s,1);open(p,'w',newline='\n').write(s)
print(line)
