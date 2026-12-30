# Código

## Cómo está hecho

Un solo HTML con todo dentro. Dibujo con Canvas 2D, menús con HTML y sonido generado con WebAudio. Sin librerías, sin imágenes sueltas y sin archivos de audio. La tipografía, «Rumbo», también es propia.

El código está partido en ficheros dentro de `fuente/p/`. La construcción los une en orden, cambia los textos por su traducción y lo comprime todo en `index.html`.

## Construir

Hace falta Python 3 y Node 18 o más.

```
cd fuente
npm install
python construir.py
```

Eso rehace `index.html`, `sw.js` y `manifest.webmanifest` en la carpeta principal. **No se edita `index.html` a mano**: se pisa en la siguiente construcción. Tampoco `fuente/p/head.html`, que sale de `shell.py`.

## Partes

| Fichero en `fuente/p/` | Qué lleva |
|---|---|
| `shell.py`, `hangar.html` | Página, estilos y pantallas |
| `rules.js` | Partida guardada, precios y fórmulas |
| `worlds.js` | Los 14 destinos |
| `fleet.js` | Las 26 naves: velocidad, combustible, golpes y precio |
| `mejoras.js` | Las cartas de mejora: valores, rarezas, duraciones y topes |
| `flight.js` | El vuelo: física, choques, obstáculos y dificultad |
| `drive.js`, `aire.js`, `wx.js` | Manejo, corrientes, tiempo y reparto de sucesos y jefes |
| `trucos.js` | Las 18 acrobacias |
| `monedas.js`, `items.js`, `cosas.js`, `obs.js` | Monedas, objetos y obstáculos |
| `boss.js`, `foes*.js`, `jefes*.js` | Jefes. En `jefes4.js` se decide qué ataques tiene cada uno |
| `mundo.js` | El peligro propio de cada destino |
| `scene.js`, `fondo.js`, `scapes.js`, `suelo.js`, `mundos.js`, `mapas.js` | Dibujo del vuelo, fondos y suelos |
| `ships.js`, `nav*.js`, `paint.js` | Dibujo de las naves, pieza a pieza |
| `people.js`, `ropero.js`, `mascotas.js` | Pilotos, vestuario y mascotas |
| `life.js`, `reto.js`, `album.js` | Encargos, rangos, reto del día y álbum |
| `sound.js` | Música y efectos |
| `cloud.js` | Guardado y partida compartida |
| `ui.js` | Menús, bucle principal y arranque |

Todo comparte un mismo ámbito: dos nombres iguales en ficheros distintos rompen la construcción.

## Cambios habituales

| Quiero… | Dónde |
|---|---|
| Que una nave suba más | `fleet.js`, tabla de arriba: velocidad, extra por pieza, segundos y extra por pieza |
| Cambiar precios | `eco.json` (monedas de un vuelo normal con cada nave) y `python eco.py` |
| Tocar una mejora | `mejoras.js`, tabla `MJ` (valores) y `TOPE` (límites) |
| Que salgan más o menos jefes | `wx.js`, `tocaJefe` y `eligeJefe` |
| Cambiar los ataques de un jefe | `jefes4.js`, tabla `ATQ` |
| Cambiar la distancia de un destino | `worlds.js`, `goal` |

Después de tocar números conviene pasar `node pruebas/sim7.js 1 330 500` y regenerar la tabla con `node datos.js ../docs/2-DATOS.md`.

## Textos e idiomas

Los textos se escriben en español dentro del código. La construcción los numera en `i18n/es.json` y busca su traducción en `i18n/b01.txt` a `b08.txt`, con el formato `número|inglés|portugués|francés|alemán|italiano` (`=` si es igual).

Si falta alguno, la construcción dice cuántos y los deja en `falta.json`. Para añadirlos: un fichero con líneas `español|en|pt|fr|de|it` y `python i18n_alta.py fichero`.

## Guardado

- En el aparato: `localStorage`, clave `rumbo-luna-1`. **No cambiar ese nombre**: se perderían las partidas.
- `fix()` en `rules.js` revisa cada partida al abrirla y pone al día las antiguas. Todo campo nuevo necesita su valor de partida en `FRESH()`.
- Compartida: el aparato tiene un código secreto de 12 letras. El servidor guarda la partida con su huella, y al juntarse dos versiones manda lo más avanzado de cada una.

## Servidor

Dos funciones en Vercel, con Upstash Redis detrás:

| Función | Qué hace |
|---|---|
| `api/partida.js` | Lee y guarda la partida compartida. Caduca a los 400 días sin uso |
| `api/pase.js` | Da un código corto de 6 letras y números que vale 15 minutos y apunta al secreto |

Las claves están en las variables de entorno de Vercel (`KV_REST_API_URL` y `KV_REST_API_TOKEN`). **No están en este repositorio ni deben estarlo.** Sin ellas el juego funciona igual, salvo compartir partida.

## Fluidez

`fondo.js` mide el ritmo de verdad y tiene seis niveles de calidad. Si el aparato no llega, baja resolución de dibujo a mitad de vuelo sin pararse; si va sobrado, vuelve a subir en el taller. En aparatos modestos empieza dos niveles abajo. En tablets y monitores grandes hay un tope de puntos dibujados.

## Pruebas

En `fuente/pruebas/`. Usan Chrome a través de Playwright. Se lanzan desde `fuente/`:

| Prueba | Qué comprueba |
|---|---|
| `a6.js 0 26` | Vuelos con las 26 naves, retos y sucesos. Bien: `REG [[],"hangar",0]` |
| `fin.js` | La versión final comprimida, con una partida antigua |
| `enl.js` | Código corto y partida compartida con dos navegadores |
| `atr.js` | Botón atrás del móvil |
| `idc.js` | Cambio de idioma sin perder la partida |
| `hu2.js` | Pantalla de mejoras en cuatro tamaños |
| `pir.js` | Tira de imágenes de cada acrobacia |
| `at.js` | Foto de ataques y peligros |
| `hb.js` | Zonas de choque dibujadas sobre cada obstáculo y nave |
| `cpu.js` | Coste por fotograma |
| `sim7.js` | Partida entera con un jugador automático |
| `tope.js`, `gol.js`, `desg.js` | Altura, golpes por minuto y de dónde sale la altura |
