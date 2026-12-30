import subprocess,sys
subprocess.run([sys.executable,'p/shell.py'],check=True)
R=lambda f:open('p/'+f).read()
v2=open('src_v2.html').read()
util=v2[v2.index("const $=i=>"):v2.index("/* ==================== reglas del juego")]
assert util.count('const rnd=(a,b)=>a+Math.random()*(b-a)')==1
util=util.replace("cv=$('sky'), c=cv.getContext('2d',{alpha:false});","cv=$('sky');let c=cv.getContext('2d',{alpha:false});");assert "let c=cv" in util
util=util.replace('const rnd=(a,b)=>a+Math.random()*(b-a)','let RNG=Math.random;const rnd=(a,b)=>a+RNG()*(b-a)')
cloud=R('cloud.js')
rl=R('rules.js');k=rl.index("const CATS=");rl=rl[:k]+R('worlds.js')+R('fleet.js')+R('mejoras.js')+rl[k:]
js='\n'.join([util,rl,cloud,R('sound.js'),R('flight.js'),R('sprites.js'),v2[v2.index("const put=(k,x,y"):v2.index("/* --- cohete: se dibuja")],R('people.js'),R('ships.js'),R('nav1.js'),R('nav0.js'),R('nav2.js'),R('nav3.js'),R('nav4.js'),R('limpia.js'),R('golpes.js'),R('fondo.js'),R('fx.js'),R('comp.js'),R('paint.js'),R('ropero.js'),R('drive.js'),R('trucos.js'),R('mascotas.js'),R('texts.js'),R('life.js'),R('boss.js'),R('foes.js'),R('foes2.js'),R('jefes.js'),R('jefes2.js'),R('obs.js'),R('cosas.js'),R('scene.js'),R('scapes.js'),R('relief.js'),R('suelo.js'),R('hole.js'),R('boost.js'),R('logo.js'),R('portada.js'),R('cosmos.js'),R('mundos.js'),R('items.js'),R('mapas.js'),R('jefes3.js'),R('jefes4.js'),R('mundo.js'),R('monedas.js'),R('wx.js'),R('aire.js'),R('album.js'),R('reto.js'),R('ui.js')])
spr=R('sprites.js');spr=spr[:spr.index("const put=(k,x,y")]
js=js.replace(R('sprites.js'),spr)
open('src.html','w',newline='\n').write(R('head.html')+'<script>\n{\n'+js+'}\n</script>\n<!--FONTS-->\n</body>\n</html>\n')
