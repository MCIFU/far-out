# Far Out

Juego para móvil, tablet y PC que se maneja con un dedo. Empiezas metido en una caja de cartón y, vuelo a vuelo, montas naves mejores hasta salir de la galaxia.

**Jugar:** https://far-out-zeta.vercel.app

| | |
|---|---|
| Naves | 26, cada una con 20 piezas que cambian su dibujo |
| Destinos | 14, de la Luna a más allá de Andrómeda |
| Jefes | 19, con ataques propios |
| Acrobacias | 18, una por nave desde el Biplano |
| Mejoras por cartas | 30, en tres rarezas y tres duraciones |
| Idiomas | Español, inglés, portugués de Brasil, francés, alemán e italiano |
| Peso | 1,2 MB, todo incluido. Funciona sin conexión |

## Abrirlo en el ordenador

En Windows, doble clic en **`iniciar.bat`**. Usa Python o Node si los tienes; si no, abre el archivo sin más.

En Mac o Linux: `python3 -m http.server 8123` y abre http://localhost:8123.

Se mueve con el ratón o con las flechas. La acrobacia es doble clic, el botón redondo o la barra espaciadora.

## Qué hay en cada carpeta

| Carpeta o archivo | Para qué |
|---|---|
| `index.html` | El juego entero, comprimido. Es lo que se publica |
| `manifest.webmanifest`, `sw.js`, `iconos/`, `capturas/` | Lo que hace falta para instalarlo como aplicación |
| `privacidad.html` | Política de privacidad, en español e inglés |
| `api/` | Las dos funciones del servidor: compartir partida y código corto |
| `fuente/` | El código de verdad, por partes, y las pruebas |
| `tienda/google-play/` | Icono, cabecera, capturas y textos para la ficha |
| `docs/` | Toda la documentación |

## Documentación

1. [Diseño del juego](docs/1-DISENO.md): cómo funciona cada cosa y por qué
2. [Datos](docs/2-DATOS.md): naves, precios, jefes, mejoras y destinos, con números
3. [Código](docs/3-CODIGO.md): cómo está hecho, cómo se cambia y cómo se prueba
4. [Publicar](docs/4-PUBLICAR.md): GitHub, Vercel, PWABuilder y Google Play, paso a paso
5. [Historial](docs/5-HISTORIAL.md): qué cambió y cuándo

## Derechos

Código, dibujos, música y tipografía hechos para este juego. Sin licencia abierta: todos los derechos reservados.
