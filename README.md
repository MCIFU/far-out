# Far Out

Juego de móvil para un dedo. Tu abuela Maruja se fue en globo hace treinta años y toca ir a buscarla: 18 naves, 13 destinos (de la Luna a Andrómeda), nueve jefes, encargos y una postal en cada parada.

Es una web estática, sin dependencias:

- `index.html`: el juego entero (dibujos, música y tipografía incluidos), comprimido para que pese menos
- `sw.js`: lo deja jugar sin conexión
- `manifest.webmanifest` e iconos: para instalarlo en la pantalla de inicio
- `fuente.html`: el mismo juego sin comprimir, para poder editarlo. No se sube a la web (está en `.vercelignore`)

La partida se guarda en el navegador de cada persona. Para llevarla a otro sitio: Ajustes → Llevar la partida a otro sitio.
