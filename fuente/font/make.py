# «Rumbo»: tipografía propia del juego. Trazo único, esquinas de escotilla y la A con forma de morro de cohete.
import math,sys
FW=float(sys.argv[1]) if len(sys.argv)>1 else 1.;TX=FW<1
from shapely.geometry import LineString,Point,Polygon
from shapely.ops import unary_union
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
T,B,M=630,72,352; L,R=102,432; X=462; WC,WL=136,122
def rp(pts,r=60,closed=False,n=9):
    P=[tuple(map(float,p[:2])) for p in pts];rad=[(p[2] if len(p)>2 else r) for p in pts];out=[];N=len(P)
    for i,p in enumerate(P):
        if not closed and i in(0,N-1): out.append(p);continue
        a,b=P[i-1],P[(i+1)%N];va=(a[0]-p[0],a[1]-p[1]);vb=(b[0]-p[0],b[1]-p[1]);la,lb=math.hypot(*va),math.hypot(*vb)
        ua=(va[0]/la,va[1]/la);ub=(vb[0]/lb,vb[1]/lb);cs=max(-1,min(1,ua[0]*ub[0]+ua[1]*ub[1]));th=math.acos(cs)
        if th>3.1: out.append(p);continue
        fa=la if(not closed and i-1==0)else la/2;fb=lb if(not closed and i+1==N-1)else lb/2
        t=min(rad[i]/math.tan(th/2),fa*.999,fb*.999);q0=(p[0]+ua[0]*t,p[1]+ua[1]*t);q1=(p[0]+ub[0]*t,p[1]+ub[1]*t);k=min(1.,(4/3)*math.tan((math.pi-th)/4)*math.tan(th/2))
        c0=(q0[0]+(p[0]-q0[0])*k,q0[1]+(p[1]-q0[1])*k);c1=(q1[0]+(p[0]-q1[0])*k,q1[1]+(p[1]-q1[1])*k)
        for j in range(n+1):
            u=j/n;v=1-u;out.append((v**3*q0[0]+3*v*v*u*c0[0]+3*v*u*u*c1[0]+u**3*q1[0],v**3*q0[1]+3*v*v*u*c0[1]+3*v*u*u*c1[1]+u**3*q1[1]))
    if closed: out.append(out[0])
    return out
def st(line,w,closed=False):
    g=LineString(line).buffer(w*FW/2,cap_style='round',join_style='round',quad_segs=8)
    # remates casi rectos con esquina suave: se recorta el extremo redondo
    return g
def S(w,*lines): return unary_union([st(l,w) for l in lines])
dot=lambda x,y,r=80:Point(x,y).buffer(r*(FW if FW==1 else FW+.08),quad_segs=10)
G={}
def g(ch,adv,shape): G[ch]=(adv,shape)
c=lambda *l:S(WC,*l); l_=lambda *l:S(WL,*l)
A0=[(L,B),(L,330,130),(267,T+34,54),(R,330,130),(R,B)]
g('A',534,c(rp(A0),[(L,214),(R,214)]))
g('B',530,c(rp([(L,M),(L,T,40),(R-26,T,125),(R-26,M+4,125),(L,M+4)]),rp([(L,M+4),(R,M+4,135),(R,B,135),(L,B,40),(L,M)])))
g('C',520,c(rp([(R,T-122),(R,T,185),(L,T,185),(L,B,185),(R,B,185),(R,B+122)])))
g('D',534,c(rp([(L,B,40),(L,T,40),(R,T,215),(R,B,215)],closed=True)))
g('E',482,c(rp([(R-36,T),(L,T,78),(L,B,78),(R-36,B)]),[(L,M),(R-62,M)]))
g('F',468,c(rp([(R-36,T),(L,T,78),(L,B)]),[(L,M-14),(R-66,M-14)]))
g('G',534,c(rp([(R,T-122),(R,T,185),(L,T,185),(L,B,185),(R,B,185),(R,M-22,30),(296,M-22)])))
g('H',534,c([(L,B),(L,T)],[(R,B),(R,T)],[(L,M),(R,M)]))
g('I',204,c([(L,B),(L,T)]))
g('J',480,c(rp([(R-48,T),(R-48,B,170),(L-14,B,170),(L-14,B+138)])))
g('K',520,c([(L,B),(L,T)],rp([(R-6,T),(L+58,M),(R+4,B)],22)))
g('L',458,c(rp([(L,T),(L,B,78),(R-48,B)])))
g('M',656,c(rp([(L,B),(L,T,30),(328,262,40),(554,T,30),(554,B)])))
g('N',540,c(rp([(L,B),(L,T,30),(R+6,B,30),(R+6,T)])))
g('O',538,c(rp([(L,B),(L,T),(R+4,T),(R+4,B)],188,True)))
g('P',516,c(rp([(L,B),(L,T,40),(R-6,T,150),(R-6,M-58,150),(L,M-58)])))
g('Q',538,unary_union([G['O'][1],c([(318,186),(R+22,B-26)])]))
g('R',526,unary_union([c(rp([(L,B),(L,T,40),(R-6,T,150),(R-6,M-32,150),(L,M-32)])),c([(276,M-40),(R+4,B)])]))
g('S',508,c(rp([(R-14,T-96),(R-14,T,150),(L-4,T,150),(L-4,M,132),(R-8,M,132),(R-8,B,150),(L-8,B,150),(L-8,B+96)])))
g('T',500,c([(L-20,T),(R-34,T)],[(250,B),(250,T)]))
g('U',534,c(rp([(L,T),(L,B,188),(R,B,188),(R,T)])))
g('V',528,c(rp([(L-8,T),(264,B-14),(R+2,T)],46)))
g('W',742,c(rp([(L-8,T),(224,B-10),(371,472),(518,B-10),(650,T)],34)))
g('X',516,c([(L-2,T),(R-14,B)],[(R-14,T),(L-2,B)]))
g('Y',516,c(rp([(L-8,T),(258,306),(R-6,T)],40),[(258,B),(258,306)]))
g('Z',498,c(rp([(L-8,T),(R-28,T,40),(L-8,B,40),(R-28,B)])))
# cifras: todas del mismo ancho para que el altímetro no baile
D=520;l0,r0=104,416
g('0',D,c(rp([(l0,B),(l0,T),(r0,T),(r0,B)],160,True)))
g('1',D,c(rp([(150,T-104),(276,T,30),(276,B)]),[(164,B),(392,B)]))
g('2',D,c(rp([(l0,T-104),(l0,T,150),(r0,T,150),(r0,M+34,120),(l0,B,36),(r0,B)])))
g('3',D,c(rp([(l0,T),(r0-6,T,132),(r0-6,M,132),(212,M)]),rp([(212,M),(r0,M,140),(r0,B,140),(l0-2,B)])))
g('4',D,c(rp([(r0-66,B),(r0-66,T,20),(l0-10,214,40),(r0+22,214)])))
g('5',D,c(rp([(r0-10,T),(l0+6,T,40),(l0+6,M+30,30),(r0,M+30,150),(r0,B,150),(l0-4,B)])))
g('6',D,c(rp([(r0-22,T),(l0,T,185),(l0,B,160),(r0,B,150),(r0,M+20,150),(l0,M+20)])))
g('7',D,c(rp([(l0-6,T),(r0+4,T,40),(214,B)])))
g('8',D,c(rp([(l0+16,M+6),(l0+16,T),(r0-16,T),(r0-16,M+6)],118,True),rp([(l0,B),(l0,M+6),(r0,M+6),(r0,B)],128,True)))
g('9',D,c(rp([(l0+22,B),(r0,B,185),(r0,T,160),(l0,T,150),(l0,M-20,150),(r0,M-20)])))
# minúsculas
Lx,Rx=98,372
g('a',466,l_(rp([(Lx+10,X),(Rx,X,130),(Rx,B)]),rp([(Rx,B),(Lx,B,92),(Lx,268,92),(Rx,268)])))
g('b',470,l_([(Lx,T+16),(Lx,B)],rp([(Lx,B,40),(Rx,B),(Rx,X),(Lx,X,40)],138,True)))
g('c',444,l_(rp([(Rx-6,X-84),(Rx-6,X),(Lx,X),(Lx,B),(Rx-6,B),(Rx-6,B+84)],142)))
g('d',470,l_([(Rx,T+16),(Rx,B)],rp([(Rx,B,40),(Lx,B),(Lx,X),(Rx,X,40)],138,True)))
g('e',466,l_(rp([(Lx,262),(Rx,262,20),(Rx,X),(Lx,X),(Lx,B),(Rx-22,B)],142)))
g('f',336,l_(rp([(296,T+12),(166,T+12,104),(166,B)]),[(82,X-14),(280,X-14)]))
g('g',470,l_(rp([(Rx,B,40),(Lx,B),(Lx,X),(Rx,X,40)],138,True),rp([(Rx,X),(Rx,-112,120),(Lx+14,-112)])))
g('h',468,l_([(Lx,T+16),(Lx,B)],rp([(Lx,X),(Rx,X,138),(Rx,B)])))
g('i',196,unary_union([l_([(Lx,X),(Lx,B)]),dot(Lx,T+18,76)]))
g('j',204,unary_union([l_(rp([(Lx+6,X),(Lx+6,-112,86),(Lx-60,-112)])),dot(Lx+6,T+18,76)]))
g('k',452,l_([(Lx,T+16),(Lx,B)],rp([(Rx-10,X),(Lx+62,262),(Rx+2,B)],18)))
g('l',246,l_(rp([(Lx,T+16),(Lx,B,72),(Lx+62,B)])))
g('m',700,l_([(Lx,X),(Lx,B)],rp([(Lx,X),(350,X,118),(350,B)]),rp([(350,X),(602,X,118),(602,B)])))
g('n',468,l_([(Lx,X),(Lx,B)],rp([(Lx,X),(Rx,X,138),(Rx,B)])))
g('o',472,l_(rp([(Lx,B),(Lx,X),(Rx+2,X),(Rx+2,B)],142,True)))
g('p',470,l_([(Lx,X),(Lx,-120)],rp([(Lx,B,40),(Rx,B),(Rx,X),(Lx,X,40)],138,True)))
g('q',470,l_([(Rx,X),(Rx,-120)],rp([(Rx,B,40),(Lx,B),(Lx,X),(Rx,X,40)],138,True)))
g('r',354,l_(rp([(Lx,B),(Lx,X,118),(Rx-76,X)])))
g('s',434,l_(rp([(Rx-34,X),(Lx+4,X,98),(Lx+4,267,98),(Rx-24,267,98),(Rx-24,B,98),(Lx-10,B)])))
g('t',350,l_(rp([(166,T-26),(166,B,82),(290,B)]),[(80,X-14),(288,X-14)]))
g('u',468,l_(rp([(Lx,X),(Lx,B,138),(Rx,B,138)]),[(Rx,X),(Rx,B)]))
g('v',444,l_(rp([(Lx-16,X),(222,B-12),(Rx-10,X)],40)))
g('w',640,l_(rp([(Lx-16,X),(196,B-8),(320,372),(444,B-8),(558,X)],28)))
g('x',436,l_([(Lx-10,X),(Rx-22,B)],[(Rx-22,X),(Lx-10,B)]))
g('y',450,l_(rp([(Lx-14,X),(226,B+8)],20),rp([(Rx-6,X),(190,-116,30),(110,-116)])))
g('z',428,l_(rp([(Lx-14,X),(Rx-34,X,34),(Lx-14,B,34),(Rx-34,B)])))
# signos
cm=lambda x:unary_union([dot(x,B+6),S(92,[(x+22,B-10),(x-26,-78)])])
g('.',196,dot(98,B+6));g(',',200,cm(104));g(':',204,unary_union([dot(102,B+30),dot(102,410)]));g(';',204,unary_union([cm(106),dot(106,410)]))
g('!',208,unary_union([(S(130,[(104,T),(104,262)]) if TX else Polygon([(38,T+66),(170,T+66),(148,252),(60,252)]).buffer(16)),dot(104,B+4,82)]));g('¡',208,unary_union([(S(130,[(104,370),(104,2)]) if TX else Polygon([(60,380),(148,380),(170,-34),(38,-34)]).buffer(16)),dot(104,X+100,82)]))
q=rp([(92,T-90),(92,T,140),(378,T,140),(378,M+20,110),(234,M-14,70),(234,238)])
g('?',470,unary_union([c(q),dot(234,B+4,82)]));from shapely.affinity import rotate,translate
g('¿',470,rotate(G['?'][1],180,origin=(235,318)))
g('+',470,S(124,[(98,M-10),(372,M-10)],[(235,M-147),(235,M+127)]));g('-',360,S(124,[(98,M-20),(262,M-20)]));g('–',470,S(124,[(98,M-20),(372,M-20)]));g('—',700,S(124,[(98,M-20),(602,M-20)]))
g('×',430,S(118,[(100,M-124),(330,M+106)],[(330,M-124),(100,M+106)]));g('/',400,S(116,[(84,B-30),(316,T+30)]))
g('%',760,unary_union([S(104,[(230,B-6),(530,T+6)]),S(100,rp([(86,410),(86,T+6),(262,T+6),(262,410)],84,True)),S(100,rp([(498,B-6),(498,292),(674,292),(674,B-6)],84,True))]))
g('(',280,S(118,rp([(204,T+66),(92,T-60,150),(92,B+10,150),(204,B-116)])));g(')',280,S(118,rp([(76,T+66),(188,T-60,150),(188,B+10,150),(76,B-116)])))
g("'",180,S(104,[(90,T+22),(90,T-96)]));g('"',330,S(104,[(90,T+22),(90,T-96)],[(240,T+22),(240,T-96)]));g('·',196,dot(98,M-20));g('…',560,unary_union([dot(98,B+6),dot(280,B+6),dot(462,B+6)]))
g('«',520,S(108,rp([(240,430),(92,M-88),(240,100)],16),rp([(430,430),(282,M-88),(430,100)],16)));g('»',520,S(108,rp([(90,430),(238,M-88),(90,100)],16),rp([(280,430),(428,M-88),(280,100)],16)))
def acc(ch,base,cx,top,kind):
    a,s=G[base]
    if base=='i': s=l_([(Lx,X),(Lx,B)])
    if base in 'iI' and kind in 'cu': a+=76;s=translate(s,38,0);cx+=38
    m={'a':S(104,[(cx-26,top+104),(cx+44,top+196)]),'g':S(104,[(cx+26,top+104),(cx-44,top+196)]),'u':unary_union([dot(cx-88,top+142,64),dot(cx+88,top+142,64)]),'c':S(92,rp([(cx-92,top+98),(cx,top+192,20),(cx+92,top+98)])),'n':S(92,rp([(cx-128,top+104),(cx-66,top+196,50),(cx+66,top+104,50),(cx+128,top+196)]))}[kind]
    G[ch]=(a,unary_union([s,m]))
for b,cx in zip('AEIOU',(267,250,L,269,267)): acc('ÁÉÍÓÚ'['AEIOU'.index(b)],b,cx,T,'a')
for b,cx in zip('aeiou',(236,235,Lx,236,235)): acc('áéíóú'['aeiou'.index(b)],b,cx,X,'a')
acc('Ñ','N',270,T,'n');acc('ñ','n',235,X,'n');acc('Ü','U',267,T,'u');acc('ü','u',235,X,'u')
CU=dict(zip('AEIOU',(267,250,L,269,267)));CL=dict(zip('aeiou',(236,235,Lx,236,235)))
for k,row in {'g':'ÀÈÌÒÙàèìòù','c':'ÂÊÎÔÛâêîôû'}.items():
    for i,ch in enumerate(row): b='AEIOUaeiou'[i];acc(ch,b,(CU|CL)[b],T if i<5 else X,k)
for ch,b in zip('ÄËÏÖäëïö','AEIOaeio'): acc(ch,b,(CU|CL)[b],T if b<'a' else X,'u')
for ch,b in zip('ÃÕãõ','AOao'): acc(ch,b,(CU|CL)[b],T if b<'a' else X,'n')
ced=lambda x:S(80,rp([(x-8,30),(x-8,-36,10),(x+58,-36,40),(x+58,-122,40),(x-48,-122)]))
g('Ç',520,unary_union([G['C'][1],ced(272)]));g('ç',444,unary_union([G['c'][1],ced(238)]))
g('ß',500,l_(rp([(Lx,B),(Lx,T+10,132),(Rx-14,T+10,132),(Rx-14,M+34,104),(236,M+34)]),rp([(236,M+34),(Rx+22,M+34,138),(Rx+22,B,138),(222,B)])))
g('œ',760,unary_union([G['o'][1],translate(G['e'][1],290,0)]));g('Œ',800,unary_union([G['O'][1],translate(G['E'][1],330,0)]));g('æ',756,unary_union([G['a'][1],translate(G['e'][1],274,0)]))
g('°',300,S(84,rp([(82,T-150),(82,T+10),(218,T+10),(218,T-150)],68,True)));g('*',400,S(96,*[[(200-120*math.cos(t),T-110-120*math.sin(t)),(200+120*math.cos(t),T-110+120*math.sin(t))] for t in (math.pi/2,math.pi/6,-math.pi/6)]))
cu=lambda x,y:translate(cm(x),0,y);cd=lambda x,y:rotate(cu(x,y),180,origin=(x,T-60))
g('’',200,cu(104,T-150));g('‘',200,cd(100,T-150));g('”',360,unary_union([cu(104,T-150),cu(262,T-150)]));g('“',360,unary_union([cd(100,T-150),cd(258,T-150)]));g('„',360,unary_union([cm(104),cm(262)]))
g('&',560,c(rp([(R+30,B-8),(L+30,T-110,90),(L+30,T,90),(R-90,T,90),(R-90,T-130,90),(L-6,M-90,110),(L-6,B,110),(R-60,B,130),(R+34,M-60)])))
# --- montaje ---
if TX:
    from shapely.affinity import translate as _t
    k=(1-FW)*62
    G={c:(round(a-2*k),_t(s,-k,0)) for c,(a,s) in G.items()}
order=['.notdef','space']+[f'uni{ord(k):04X}' for k in G];cmap={32:'space',0xA0:'space'}|{ord(k):f'uni{ord(k):04X}' for k in G};cmap[0x2009]=cmap[0x202F]='fino';order.insert(2,'fino')
def glyph(shape):
    p=TTGlyphPen(None)
    if shape is None: return p.glyph()
    shape=shape.simplify(.9);polys=list(shape.geoms) if shape.geom_type=='MultiPolygon' else [shape]
    for q in polys:
        for ring,ccw in [(q.exterior,False)]+[(i,True) for i in q.interiors]:
            pts=list(ring.coords)[:-1]
            if ring.is_ccw!=ccw: pts=pts[::-1]
            pts=[(round(x),round(y)) for x,y in pts];p.moveTo(pts[0]);[p.lineTo(z) for z in pts[1:]];p.closePath()
    return p.glyph()
fb=FontBuilder(1000,isTTF=True);fb.setupGlyphOrder(order);fb.setupCharacterMap(cmap)
gl={'.notdef':glyph(Polygon([(50,0),(450,0),(450,700),(50,700)])),'space':glyph(None),'fino':glyph(None)}|{f'uni{ord(k):04X}':glyph(v[1]) for k,v in G.items()}
fb.setupGlyf(gl);mt={'.notdef':(500,50),'space':(236,0),'fino':(118,0)}
for k,(a,s) in G.items(): mt[f'uni{ord(k):04X}']=(a,round(s.bounds[0]))
fb.setupHorizontalMetrics(mt);fb.setupHorizontalHeader(ascent=880,descent=-200);fb.setupNameTable({'familyName':'Rumbo','styleName':'Regular','fullName':'Rumbo','psName':'Rumbo-Regular','version':'1.0'})
fb.setupOS2(sTypoAscender=880,sTypoDescender=-200,usWinAscent=1000,usWinDescent=230,sCapHeight=700,sxHeight=524,usWeightClass=400 if TX else 700);fb.setupPost()
# ajuste entre pares
kern={('T','a'):-46,('T','e'):-46,('T','o'):-46,('T','r'):-30,('T','u'):-30,('L','T'):-60,('L','a'):0,('A','v'):-26,('A','t'):-20,('A','T'):-30,('P','a'):-22,('P','.'):-60,('r','a'):-14,('r','o'):-14,('r','e'):-14,('r','.'):-40,('V','a'):-34,('V','e'):-30,('V','u'):-20,('F','u'):-14,('v','a'):-12,('v','e'):-12,('k','m'):-10,('1',','):-26,('7',','):-70,('7','.'):-70,(',','1'):-20,('L','u'):-10,('y','.'):-30,('R','a'):-6}
n=lambda k:f'uni{ord(k):04X}'
fb.addOpenTypeFeatures('feature kern {\n'+'\n'.join(f'pos {n(a)} {n(b)} {v};' for (a,b),v in kern.items())+'\n} kern;')
import os
OUT=os.path.dirname(os.path.abspath(__file__))+'/'+('rumbo-texto' if TX else 'rumbo')+'.woff2'
fb.font.flavor='woff2';fb.save(OUT);import os;print(len(G),'signos',os.path.getsize(OUT),'bytes')
