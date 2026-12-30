# Diseño del juego

## La idea

Un vuelo dura entre 10 segundos y unos 4 minutos. Subes solo; tú mueves la nave a los lados, coges monedas y esquivas. Cuando se acaba el combustible o los golpes, vuelves al taller y gastas lo ganado. Cada vuelo empieza de cero, pero la nave no.

Reglas que mandan sobre todo lo demás:

- Se juega con un dedo y se entiende sin leer.
- Cada pieza se nota y se ve en el dibujo de la nave.
- Cambiar de nave no puede dejarte por detrás.
- Lo que hace daño se ve venir.
- La personalización y los mapas son solo estéticos. Las mascotas sí ayudan.
- Sin historia, sin anuncios y sin compras.

## Un vuelo

| Elemento | Qué hace |
|---|---|
| Impulso de salida | Cada pieza de motor te lanza 0,24 s más antes de gastar combustible |
| Combustible | Se gasta con el tiempo. Los bidones dan 2,65 s; a partir del quinto, un poco menos cada uno |
| Turbo | 3 s a 1,55 veces la velocidad, sin gastar y rompiendo lo que tocas |
| Filas de monedas | Cogerlas enteras sube la racha hasta ×5 |
| Golpes | Quitan una pieza de casco, que se ve caer. Después hay un momento a salvo |
| Suceso | Cada vuelo sale uno al azar: lluvia de monedas, hora punta, todo en miniatura… |
| Tiempo y viento | Sol, lluvia, nieve, niebla y corrientes que empujan |

Las naves no tienen techo ni frenan al llegar arriba: el límite es el combustible. Una nave recién comprada sube cerca del 85 % de lo que subía la anterior completa, y la supera con unas pocas piezas.

La dificultad se ajusta sola, poco a poco: si chocas mucho afloja, y si vas sobrado aprieta.

## Piezas

Cuatro apartados con cinco piezas cada uno: propulsión (velocidad e impulso), bidones (tiempo de vuelo), casco (golpes) e imán (alcance). Al cambiar de nave se empieza de nuevo con las de la siguiente. La última nave admite 25 niveles por apartado.

## Mejoras por cartas

Al completar las cinco piezas de un apartado ganas una mejora. No salta sola: aparece un botón dorado y la eliges cuando quieras. Son tres cartas boca arriba. Tocar una solo la señala; hasta que no pulsas «Quedármela» no pasa nada.

- **Rareza:** común, rara o ultra. Cuanto más rara, más fuerte.
- **Duración:** unos vuelos (la más fuerte), mientras lleves esa nave, o para siempre (vale la mitad y se acumula hasta un tope).
- De las tres, al menos una es rara a partir de la segunda nave.

Antes había además una elección al completar los cuatro apartados. Se quitó porque repetía lo mismo.

## Jefes

Descansan al menos tres vuelos entre uno y otro, y sale antes el que menos veces has vencido. Nunca el mismo dos veces seguidas. Cada uno tiene sus propios ataques, su forma de moverse y su muerte.

Se vencen cogiendo el objeto que sueltan después de cada ataque. Premio: monedas, combustible, dos golpes reparados y una carta rara o ultra. Cada jefe distinto vencido deja además un 2 % más de monedas para siempre, y la primera vez regala una pintura.

## Acrobacias

Desde el Biplano, cada nave tiene la suya. Doble toque o botón. Mientras dura no te hace daño nada, ni durante el segundo siguiente: se ve como una burbuja con una cuenta atrás.

## Después de la Luna

Cada destino tiene un peligro propio que se repite durante el viaje y siempre avisa: tormentas de polvo en Marte, llamaradas en el Sol, rayos en Júpiter, hielo en Saturno, diamantes en Urano, viento en Neptuno, oscuridad en Plutón… Las distancias crecen alrededor de un 15 % por destino y cada dos hace falta una nave nueva.

## Lo que da ganas de volver

- **Encargos:** tres a la vez. Cada tanda da un cofre y sube de rango.
- **Reto del día:** una prueba distinta cada día, igual para todo el mundo, con estrellas.
- **Regalo diario.**
- **Álbum de fotos:** se hacen al pasar por los sitios y se completan por páginas.
- **Vestuario:** pilotos, pinturas y estelas. Solo estético.
- **Mascotas:** seis, cada una con una ayuda pequeña.
- **Mapas de salida:** España, Europa, América, Asia, desierto y Antártida, con sus monumentos, obstáculos y jefe.

## Ritmo medido

Partida entera simulada con un jugador medio automático (`fuente/pruebas/sim7.js`):

| Momento | Vuelo | Tiempo en el aire |
|---|---|---|
| Llegar a la Luna | 95 | 1 h 53 min |
| Marte | 124 | 2 h 50 min |
| Neptuno | 158 | 4 h 8 min |
| Andrómeda | 191 | 5 h 47 min |

Son de un piloto automático, no de personas, y anteriores al último retoque de los destinos finales, que los alarga. Una persona tarda más: hay que sumar el taller y los menús.
