/* ==================== la flota completa ==================== */
/* id = dibujo y nombre en la partida guardada (no se toca). ORDER = en qué orden se construyen */
const ORDER=[21,18,12,0,6,2,19,1,7,22,23,24,13,25,8,3,14,4,5,9,15,10,16,20,11,17], LAST=17, POS=[];ORDER.forEach((id,i)=>POS[id]=i);
const NS=ORDER.length, pos=(id=S.ship)=>POS[id], nextId=(id=S.ship)=>ORDER[POS[id]+1], LIGHT=[1,1,0,0,0,0,1,1,0,0,0,0,1,0,0,0,0,0,1,0,0,0,1,1,1,0], light=()=>!!LIGHT[S.ship], tier=()=>pos()*11/(NS-1);   // tier: en qué punto de la flota vas, de 0 a 11
SHIPS.push(
 {n:'Autogiro',v:[208,8],t:[33,2.6],hp:[2,3,3,4,4,5],foot:55,B:290,P:1300,hit:[[0,-46,8],[0,8,16],[0,34,14]],focus:{motor:[0,-30,48],tank:[0,14,34],hull:[0,16,40],mag:[0,40,38]},up:{
   motor:['Rotor','Subes más rápido',['Segunda pala','Tapa roja','Motor de moto','Rotor doble','Palas de carbono']],
   tank:['Gasolina','Vuelas más tiempo',['Latas pequeñas','Latas grandes','Latas rojas','Bidones','Bidones de acero']],
   hull:['Chasis','Aguantas más golpes',['Parabrisas','Tubos de acero','Flotadores','Morro de chapa','Pintura blanca']],
   mag:['Imán','Atrae las monedas',['Imán con cuerda','Imán más grande','Imán de grúa','Imán dorado','Electroimán']]}},
 {n:'Biplano',v:[236,9],t:[36,2.7],hp:[2,3,4,4,5,5],foot:54,B:340,P:1900,hit:[[0,-44,10],[0,0,13],[0,38,8],[-32,-10,9],[32,-10,9]],focus:{motor:[0,-42,28],tank:[0,-2,38],hull:[0,0,64],mag:[0,52,40]},up:{
   motor:['Motor','Subes más rápido',['Hélice barnizada','Escapes directos','Motor de estrella','Hélice de tres palas','Hélice de cuatro palas']],
   tank:['Depósitos','Vuelas más tiempo',['Depósitos en el ala','Depósitos medianos','Fuselaje más largo','Depósitos grandes','Depósitos de acero']],
   hull:['Alas','Aguantas más golpes',['Tela nueva','Montantes dobles','Cables de acero','Bordes de metal','Chapa entera']],
   mag:['Imán','Atrae las monedas',['Imán de cola','Imán más grande','Imán de grúa','Imán dorado','Electroimán']]}},
 {n:'Avión cohete',v:[300,10],t:[46,3],hp:[3,3,4,5,5,6],foot:53,B:820,P:5600,hit:[[0,-46,7],[0,-14,10],[0,20,13],[-24,22,8],[24,22,8]],focus:{motor:[0,30,38],tank:[0,6,34],hull:[0,-4,60],mag:[0,-22,62]},up:{
   motor:['Cohete','Subes más rápido',['Tobera larga','Dos toberas','Aceleradores','Tres toberas','Estatorreactor']],
   tank:['Oxígeno','Vuelas más tiempo',['Tanque de oxígeno','Depósito izquierdo','Depósito derecho','Fuselaje largo','Hidrógeno líquido']],
   hull:['Fuselaje','Aguantas más golpes',['Morro de titanio','Alas en delta','Losetas','Derivas gemelas','Pintura térmica']],
   mag:['Imán','Atrae las monedas',['Sonda en el morro','Bobinas en las alas','Bobina en el lomo','Arcos eléctricos','Ondas magnéticas']]}},
 {n:'Vela solar',v:[478,10],t:[62,5.4],hp:[7,8,9,10,11,13],foot:60,B:45000,P:230000,hit:[[0,-30,13],[0,2,20],[0,34,12]],focus:{motor:[0,-4,88],tank:[0,14,50],hull:[0,2,44],mag:[0,-10,86]},up:{
   motor:['Vela','Subes más rápido',['Mástiles más largos','Vela completa','Vela dorada','Velas de proa','Láser de empuje']],
   tank:['Energía','Vuelas más tiempo',['Batería','Segunda batería','Paneles','Célula de combustible','Reactor compacto']],
   hull:['Estructura','Aguantas más golpes',['Mástiles de carbono','Escudo de polvo','Cápsula blindada','Aro protector','Burbuja de luz']],
   mag:['Campo','Atrae las monedas',['Puntas magnéticas','Antena','Destellos','Anillo de campo','Ondas de gravedad']]}},
 {n:'Crucero de fusión',v:[500,11],t:[72,6],hp:[9,10,12,13,15,17],foot:64,B:170000,P:860000,hit:[[0,-58,13],[-30,-59,9],[30,-59,9],[0,-12,17],[0,22,20]],focus:{motor:[0,34,56],tank:[0,8,46],hull:[0,-22,64],mag:[0,-60,52]},up:{
   motor:['Fusión','Subes más rápido',['Tercer anillo','Cuarto anillo','Motores laterales','Campana gigante','Plasma rosa']],
   tank:['Deuterio','Vuelas más tiempo',['Tanques laterales','Tanques grandes','Casco más largo','Reactor auxiliar','Tanques dorados']],
   hull:['Blindaje','Aguantas más golpes',['Proa de grafeno','Aletas pesadas','Placas de cerámica','Casco dorado','Casco de platino']],
   mag:['Gravedad','Atrae las monedas',['Emisor de proa','Emisores laterales','Arco de proa','Emisores dorados','Ondas de gravedad']]}},
 {n:'Nave de curvatura',v:[522,12],t:[88,6.6],hp:[14,16,19,22,26,30],foot:56,B:380000,P:2100000,hit:[[0,-50,8],[0,-12,13],[0,26,14],[-34,4,10],[34,4,10]],focus:{motor:[0,12,66],tank:[0,14,40],hull:[0,-14,68],mag:[0,-20,72]},up:{
   motor:['Curvatura','Subes más rápido',['Anillos gruesos','Toberas gemelas','Góndolas','Anillos mayores','Anillos de oro']],
   tank:['Antimateria','Vuelas más tiempo',['Célula izquierda','Célula derecha','Casco más largo','Espina de energía','Núcleo doble']],
   hull:['Casco','Aguantas más golpes',['Proa oscura','Bordes de energía','Nervaduras','Casco dorado','Escudo cuántico']],
   mag:['Singularidad','Atrae las monedas',['Punto de proa','Puntos de ala','Aro de luz','Segundo aro','Ondas de gravedad']]}});
SHIPS.push(
 {n:'Paramotor',v:[154,9],t:[24,2.5],hp:[1,2,2,3,3,4],foot:57,B:135,P:520,hit:[[0,-72,12],[0,20,14]],focus:{motor:[0,20,40],tank:[0,30,40],hull:[0,24,36],mag:[0,56,40]},up:{
   motor:['Hélice','Subes más rápido',['Hélice más grande','Motor afinado','Hélice de tres palas','Motor rojo','Hélice de carbono']],
   tank:['Gasolina','Vuelas más tiempo',['Depósito pequeño','Depósito mediano','Vela más ancha','Depósito de acero','Puntas de vela']],
   hull:['Arnés','Aguantas más golpes',['Casco','Silla acolchada','Cuerdas dobles','Aro blanco','Aro dorado']],
   mag:['Recogida','Atrae las monedas',['Imán con cuerda','Imán más grande','Imán de altavoz','Imán dorado','Electroimán']]}},
 {n:'Reactor',v:[262,10],t:[38,2.8],hp:[2,3,4,4,5,5],foot:53,B:510,P:2900,hit:[[0,-50,7],[0,-14,10],[0,20,13],[-28,22,8],[28,22,8]],focus:{motor:[0,34,30],tank:[0,14,56],hull:[0,-18,52],mag:[0,-64,34]},up:{
   motor:['Turbina','Subes más rápido',['Tobera larga','Tomas de aire','Segunda turbina','Posquemador','Llama azul']],
   tank:['Queroseno','Vuelas más tiempo',['Depósitos pequeños','Depósitos medianos','Depósitos grandes','Depósitos de acero','Depósitos de punta']],
   hull:['Fuselaje','Aguantas más golpes',['Morro reforzado','Bordes de titanio','Alerones delanteros','Remaches nuevos','Pintura negra']],
   mag:['Imán','Atrae las monedas',['Sonda en el morro','Sonda grande','Sonda potente','Sonda dorada','Ondas magnéticas']]}},
 {n:'Transbordador',v:[334,11],t:[52,3.4],hp:[3,4,4,5,5,6],foot:56,B:1300,P:8500,hit:[[0,-42,11],[0,-8,14],[0,26,15],[-28,32,9],[28,32,9]],focus:{motor:[0,26,52],tank:[0,-24,62],hull:[0,-6,54],mag:[6,-30,44]},up:{
   motor:['Motores','Subes más rápido',['Tres motores','Acelerador izquierdo','Acelerador derecho','Motores de maniobra','Llama azul']],
   tank:['Tanque','Vuelas más tiempo',['Tanque naranja','Tanque entero','Costillas','Punta aislada','Pilas de reserva']],
   hull:['Losetas','Aguantas más golpes',['Morro negro','Bordes de carbono','Timón de cola','Compuertas nuevas','Lámina dorada']],
   mag:['Brazo','Atrae las monedas',['Brazo robótico','Imán en el brazo','Antena de plato','Arco eléctrico','Ondas magnéticas']]}},
 {n:'Remolcador nuclear',v:[490,10],t:[67,5.8],hp:[8,9,11,12,14,16],foot:65,B:86000,P:450000,hit:[[0,-48,17],[0,-12,14],[0,26,16],[-28,14,8],[28,14,8]],focus:{motor:[0,28,56],tank:[0,-8,58],hull:[0,-46,36],mag:[0,-66,46]},up:{
   motor:['Reactor','Subes más rápido',['Radiadores largos','Campana ancha','Más radiadores','Propulsores laterales','Plasma rosa']],
   tank:['Xenón','Vuelas más tiempo',['Esferas pequeñas','Esferas medianas','Esferas grandes','Tanque central','Tanque dorado']],
   hull:['Cabina','Aguantas más golpes',['Bandas de aviso','Marco reforzado','Techo blindado','Reactor blindado','Cabina dorada']],
   mag:['Pinzas','Atrae las monedas',['Pinzas','Pinzas grandes','Arco entre las pinzas','Brazos dorados','Ondas de gravedad']]}},
 {n:'Medusa',v:[508,11],t:[78,6.2],hp:[11,12,14,15,17,19],foot:57,B:245000,P:1500000,hit:[[0,-50,18],[-22,-28,14],[22,-28,14],[0,14,10]],focus:{motor:[0,36,60],tank:[0,-10,54],hull:[0,-44,54],mag:[0,-80,40]},up:{
   motor:['Latido','Subes más rápido',['Seis tentáculos','Ocho tentáculos','Cintas de luz','Doble latido','Latido rosa']],
   tank:['Luz','Vuelas más tiempo',['Dos luces','Cuatro luces','Seis luces','Luces grandes','Luces doradas']],
   hull:['Campana','Aguantas más golpes',['Doble campana','Nervios de cristal','Borde reforzado','Campana de nácar','Borde dorado']],
   mag:['Gravedad','Atrae las monedas',['Antena','Dos antenas','Antenas brillantes','Antenas doradas','Ondas de gravedad']]}},
 {n:'Fénix',v:[540,12],t:[94,7],hp:[16,19,22,26,30,35],foot:66,B:560000,P:2600000,hit:[[0,-54,9],[0,-10,14],[0,24,11],[-34,-22,10],[34,-22,10]],focus:{motor:[0,-14,72],tank:[0,20,56],hull:[0,-36,42],mag:[0,-44,62]},up:{
   motor:['Alas','Subes más rápido',['Segunda fila de plumas','Timones de luz','Corazón de estrella','Plumas de oro','Fuego blanco']],
   tank:['Energía','Vuelas más tiempo',['Vena de luz','Colas gemelas','Cristales de plasma','Colas largas','Corazón doble']],
   hull:['Casco','Aguantas más golpes',['Cresta de oro','Filigrana','Escamas de nácar','Bordes de diamante','Escudo de aurora']],
   mag:['Halo','Atrae las monedas',['Pico magnético','Puntas de ala','Halo solar','Segundo halo','Ondas de gravedad']]}});
SHIPS.push(
 {n:'Silla con globos',v:[137,9],t:[19.5,2.4],hp:[1,2,2,3,3,4],foot:55,B:84,P:210,hit:[[0,-50,20],[0,28,14]],focus:{motor:[0,-46,50],tank:[0,-46,54],hull:[0,28,36],mag:[0,46,36]},up:{
   motor:['Globos','Subes más rápido',['Globo azul','Globo verde','Globo naranja','Globo morado','Globo gigante']],
   tank:['Helio','Vuelas más tiempo',['Un poco más de helio','Globos hinchados','Globos bien llenos','Globos enormes','Globos plateados']],
   hull:['Asiento','Aguantas más golpes',['Cojín','Casco de bici','Sillón azul','Ribete dorado','Sillón blanco']],
   mag:['Recogida','Atrae las monedas',['Imán con cuerda','Imán más grande','Imán de altavoz','Imán dorado','Electroimán']]}},
 {n:'Mochila a reacción',v:[182,10],t:[17.5,2.2],hp:[1,2,3,3,4,5],foot:46,B:118,P:330,hit:[[0,-26,9],[0,0,11],[0,26,8]],focus:{motor:[0,10,30],tank:[0,-12,32],hull:[0,0,50],mag:[2,-22,36]},up:{
   motor:['Toberas','Subes más rápido',['Toberas anchas','Alerones de empuje','Cuatro toberas','Turbinas cromadas','Llama azul']],
   tank:['Combustible','Vuelas más tiempo',['Cilindro izquierdo','Cilindro derecho','Cilindros de reserva','Depósito de pecho','Mezcla de carreras']],
   hull:['Traje','Aguantas más golpes',['Casco','Rodilleras','Peto de acero','Botas de astronauta','Alas plegables']],
   mag:['Imán','Atrae las monedas',['Guante magnético','Segundo guante','Antena','Bobina en la mochila','Ondas magnéticas']]}},
 {n:'Platillo',v:[515,11],t:[81,6.3],hp:[11,13,15,17,19,22],foot:44,B:300000,P:1800000,hit:[[0,-12,14],[-34,8,10],[0,10,14],[34,8,10]],focus:{motor:[0,14,66],tank:[0,4,62],hull:[0,-2,70],mag:[0,0,66]},up:{
   motor:['Impulso','Subes más rápido',['Luces de empuje','Aro giratorio','Tres propulsores','Segundo aro','Plasma verde']],
   tank:['Antimateria','Vuelas más tiempo',['Células verdes','Más células','Disco más ancho','Baterías gemelas','Núcleo doble']],
   hull:['Casco','Aguantas más golpes',['Cúpula reforzada','Borde de cromo','Placas de escama','Patas plegables','Casco de nácar']],
   mag:['Haz','Atrae las monedas',['Foco','Haz de arrastre','Antenas','Aro de luz','Ondas de gravedad']]}});
SHIPS.push(
 {n:'Caja de cartón',v:[94,5],t:[8,1.300],hp:[1,1,2,2,2,3],foot:52,B:9,P:0,hit:[[0,-22,11],[0,10,18]],focus:{motor:[0,42,36],tank:[0,8,46],hull:[0,0,46],mag:[0,8,34]},up:{
   motor:['Refresco','Subes más rápido',['Botella de litro','Botella de dos litros','Boquilla de latón','Garrafa de refresco','Garrafa azul']],
   tank:['Caja','Vuelas más tiempo',['Caja mediana','Caja grande','Dos cajas unidas','Caja de mudanza','Caja de lavadora']],
   hull:['Cartón','Aguantas más golpes',['Cinta de embalar','Colador de casco','Pintura roja','Franja blanca','Papel de plata']],
   mag:['Recogida','Atrae las monedas',['Imán de nevera','Imán más grande','Imán de altavoz','Imán dorado','Electroimán']]}});
SHIPS.push(
 {n:'Avioneta',v:[232,9],t:[37,2.700],hp:[2,3,3,4,5,5],foot:54,B:400,P:2100,hit:[[0,-40,9],[0,-8,13],[0,34,8],[-36,-10,10],[36,-10,10]],focus:{motor:[0,-42,28],tank:[0,4,44],hull:[0,-4,64],mag:[0,52,42]},up:{
   motor:['Motor','Subes más rápido',['Hélice pulida','Escape doble','Capó rojo','Hélice de tres palas','Hélice de cuatro palas']],
   tank:['Depósitos','Vuelas más tiempo',['Depósitos en el ala','Depósitos medianos','Depósitos de acero','Depósitos grandes','Puntas de ala']],
   hull:['Estructura','Aguantas más golpes',['Montantes','Ruedas gordas','Techo de cristal','Bordes de chapa','Pintura de carreras']],
   mag:['Recogida','Atrae las monedas',['Imán de cola','Imán más grande','Imán de grúa','Imán dorado','Electroimán']]}},
 {n:'Hidroavión',v:[242,9],t:[41,2.800],hp:[2,3,4,4,5,6],foot:55,B:470,P:2600,hit:[[0,-44,11],[0,-8,14],[0,32,9],[-34,-6,11],[34,-6,11]],focus:{motor:[0,-16,36],tank:[0,-4,64],hull:[0,-6,64],mag:[0,54,42]},up:{
   motor:['Motores','Subes más rápido',['Hélices de tres palas','Góndolas largas','Góndolas de acero','Franja roja','Turbohélices']],
   tank:['Depósitos','Vuelas más tiempo',['Depósitos en el ala','Depósitos medianos','Depósitos grandes','Depósitos de acero','Flotadores llenos']],
   hull:['Casco','Aguantas más golpes',['Proa de acero','Flotadores grandes','Quilla','Remaches','Casco rojo']],
   mag:['Aparejos','Atrae las monedas',['Imán de cola','Imán más grande','Ancla imantada','Imán dorado','Electroimán']]}},
 {n:'Caza de hélice',v:[272,10],t:[40,2.700],hp:[2,3,4,5,5,6],foot:53,B:560,P:3200,hit:[[0,-44,9],[0,-8,13],[0,34,8],[-34,-2,11],[34,-2,11]],focus:{motor:[0,-44,28],tank:[0,6,52],hull:[0,-10,62],mag:[0,54,42]},up:{
   motor:['Motor','Subes más rápido',['Hélice de cuatro palas','Escapes','Escapes de acero','Escapes largos','Hélice doble']],
   tank:['Depósitos','Vuelas más tiempo',['Depósitos en el ala','Depósitos medianos','Depósitos grandes','Cola más larga','Depósitos de acero']],
   hull:['Fuselaje','Aguantas más golpes',['Cabina de burbuja','Blindaje','Dientes de tiburón','Bordes de acero','Aluminio pulido']],
   mag:['Imán','Atrae las monedas',['Imán de cola','Imán más grande','Imán de grúa','Imán dorado','Electroimán']]}},
 {n:'Supersónico',v:[318,10],t:[48,3],hp:[3,3,4,5,5,6],foot:55,B:900,P:6200,hit:[[0,-56,6],[0,-26,9],[0,16,14],[-30,28,10],[30,28,10]],focus:{motor:[0,38,42],tank:[0,8,46],hull:[0,-18,60],mag:[0,-28,64]},up:{
   motor:['Reactores','Subes más rápido',['Tomas de aire','Tercer motor','Cuarto motor','Posquemadores','Llama azul']],
   tank:['Queroseno','Vuelas más tiempo',['Depósito de cola','Depósitos en el ala','Fuselaje más largo','Tanques de equilibrio','Queroseno frío']],
   hull:['Fuselaje','Aguantas más golpes',['Morro abatible','Visera','Bordes de titanio','Doble timón','Pintura térmica']],
   mag:['Imán','Atrae las monedas',['Sonda en el morro','Bobinas en las alas','Antena','Arcos eléctricos','Ondas magnéticas']]}});
/* las primeras, por puesto y no por nave: velocidad, segundos de vuelo, precio de las piezas, precio de la nave, golpes y hasta dónde suele subir completa (solo sirve para repartir jefes y sucesos: no frena a nadie).
   Recién estrenada, cada una sube casi lo mismo que la anterior completa: al cambiar de nave no se vuelve atrás */
const CEIL={};[[96,4,9.5,1,9,0,'112223',1750],[126,5,11.45,1.59,40,50,'223334',3400],[150,6,16.86,1.59,60,180,'233344',5300],[150,6,24.64,1.48,86,330,'334445',7400],[182,6,27.42,1.47,120,520,'334455',9800],[268,9,23.32,1.36,160,760,'334556',12400],[256,9,29.86,1.55,215,1050,'344556',15200],[226,8,41.42,1.74,270,1400,'445566',18200],[250,8,44.31,1.83,330,1800,'445566',21400],[262,8,49.12,1.93,400,2300,'445667',24800],[276,9,52.98,2.03,480,2900,'445667',28400],[310,9,54.9,2.03,570,3600,'455667',32200],[324,10,58.76,2.12,680,4400,'455667',36200],[340,10,62.61,2.22,820,5400,'556677',40400],[356,11,65.5,2.22,980,6600,'556677',44800],[376,11,69.35,2.31,1300,8500,'556778',49400],[392,12,73.2,2.41,2900,16000,'556778',0]].forEach(([v,dv,s,ds,B,P,h,C],i)=>{const id=ORDER[i];Object.assign(SHIPS[id],{v:[v,dv],t:[s,ds],B:i<3?B:Math.round(B*.64),P:i<4?P:Math.round(P*.07)*10,hp:[...h].map(Number)});if(C)CEIL[id]=C});
/* las del espacio: mucho más rápidas, y cada una cubre dos destinos. El primero a medio montar; el segundo, completa y con un buen vuelo */
[[430,11,76,3.2,'667889'],[522,14,71,4.4,'667889'],[620,16,73,5.4,'778899'],[725,19,80,5.8,'778999'],[840,22,87,6.8,'788999'],[955,25,98,7.6,[8,9,9,10,10,11]],[1018,26,118,5.2,[8,9,10,10,11,12]],[1106,29,123,5.8,[9,10,10,11,12,13]],[1220,32,128,6.6,[9,10,11,12,13,14]]].forEach(([v,dv,s,ds,h],i)=>Object.assign(SHIPS[ORDER[17+i]],{v:[v,dv],t:[s,ds],hp:[...h].map(Number)}));
/* precios: sale de los vuelos que debe durar cada nave por lo que se gana en uno normal (eco.py) */
[9,33,72,145,260,370,500,600,800,950,1200,1500,1900,2600,3200,3700,4500,12000,60000,115000,200000,370000,800000,1000000,1500000,2400000].forEach((v,i)=>SHIPS[ORDER[i]].B=v);[0,60,210,450,900,1600,2300,3100,3900,5000,6000,7500,9500,12000,16000,20000,24000,28000,75000,390000,700000,1250000,2300000,4950000,6200000,9300000].forEach((v,i)=>SHIPS[ORDER[i]].P=v);SHIPS[LAST].B=2450000;
SHIPS[1].hit=[[-35,-24,18],[0,-24,24],[35,-24,18],[0,24,14]];SHIPS[1].focus={motor:[0,16,60],tank:[0,-4,58],hull:[0,-14,72],mag:[4,18,46]};SHIPS[19].hit=[[0,-26,9],[0,0,11],[0,26,8]];
/* tamaño al dibujarlas en pequeño */
const VIEW=[72,76,72,76,78,82,72,74,76,96,80,86,80,72,84,86,84,80,80,60,76,74,76,78,74,78];
/* propina por altura y monedas de un vuelo normal con cada una */
const TIPB=[];[1,1.100,1.180,1.250,1.320,1.400,1.480,1.560,1.640,1.720,1.800,1.880,1.960,2.050,2.250,2.500,2.750,3,3.500,4.500,5,5.500,6,6.350,6.700,7.500].forEach((v,i)=>TIPB[ORDER[i]]=v);
/* qué destino hay que haber alcanzado para poder construirla */
const LOCK={5:0,9:2,15:4,10:6,16:8,11:10,17:11};
const locked=id=>LOCK[id]!==undefined&&!S.ww[LOCK[id]];
/* la última nave se puede seguir afinando: niveles 6 a 25 */
const maxL=()=>S.ship===LAST?25:MAXL, eff=l=>l<=5?l:5+(l-5)*.45, effV=l=>l<=5?l:5+(l-5)*.3;

