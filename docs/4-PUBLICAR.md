# Publicar

## 1. GitHub

El repositorio es https://github.com/MCIFU/far-out. Esta carpeta ya tiene la misma estructura. Para subir cambios desde el PC, la primera vez:

```
git clone https://github.com/MCIFU/far-out.git
```

Copia encima los archivos que hayas cambiado y:

```
git add -A
git commit -m "Lo que has cambiado"
git push
```

`.gitignore` ya deja fuera las claves de firma y los paquetes de Android. No los añadas nunca a mano.

## 2. Vercel

Está conectado a GitHub: cada `git push` a `main` publica en https://far-out-zeta.vercel.app en menos de un minuto.

## 3. Paquete para Android con PWABuilder

1. Entra en https://www.pwabuilder.com y pega `https://far-out-zeta.vercel.app`.
2. Pulsa **Package for stores** y elige **Android**.
3. Rellena:

| Campo | Valor |
|---|---|
| Package ID | `com.mcifu.farout` (no se puede cambiar después de publicar) |
| App name | `Far Out: Cardboard to Cosmos` |
| Launcher name | `Far Out` |
| App version / code | `1.0.0` / `1` |
| Display mode | Fullscreen |
| Status bar / splash color | `#0a1550` |
| Signing key | **New** la primera vez. En las siguientes, **Use mine** con la misma clave |

4. Descarga el ZIP. Lleva el `.aab` (para la tienda), un `.apk` (para probar en tu móvil), `signing.keystore`, `signing-key-info.txt` y `assetlinks.json`.
5. **Guarda `signing.keystore` y `signing-key-info.txt` en dos sitios.** Sin ellos no podrás actualizar el juego con normalidad. No van a GitHub.

### Quitar la barra del navegador

Para que se abra a pantalla completa de verdad, la web tiene que reconocer a la aplicación:

1. Crea la carpeta `.well-known` en la raíz del proyecto y mete dentro el `assetlinks.json` del ZIP.
2. Súbelo a GitHub y comprueba que se ve en https://far-out-zeta.vercel.app/.well-known/assetlinks.json.
3. Google vuelve a firmar la aplicación al publicarla. En Play Console, en **Integridad de la aplicación**, copia la huella **SHA-256 del certificado de firma de aplicaciones** y añádela a la lista `sha256_cert_fingerprints` del archivo, junto a la que ya hay.

Si se ve una barra con la dirección, es que falta una de las dos huellas.

## 4. Google Play

Todo está en `tienda/google-play/`:

| Qué pide | Archivo |
|---|---|
| Icono 512×512 | `icono-512.png` |
| Gráfico de cabecera 1024×500 | `cabecera-1024x500.png` |
| Capturas de móvil 1080×1920 | `telefono/<idioma>/`, ocho en cada uno de los seis idiomas |
| Capturas de tablet de 7" | `tablet-7/es` y `en`, cuatro |
| Capturas de tablet de 10" | `tablet-10/es` y `en`, cuatro |
| Nombre y descripciones | `textos/<idioma>.md` |

Las capturas salen de una partida de muestra. No llevan datos de nadie.

### Respuestas para los formularios

| Apartado | Respuesta |
|---|---|
| Tipo y categoría | Juego, Arcade |
| Política de privacidad | `https://far-out-zeta.vercel.app/privacidad.html` |
| Acceso a la aplicación | Todo disponible sin iniciar sesión |
| Anuncios | No |
| Compras | No |
| Clasificación de contenido | Violencia de dibujos animados sin sangre, contra personajes no humanos. No a todo lo demás |
| Público objetivo | 13 años o más. Si marcas edades menores entras en la política de familias, con más requisitos |
| Seguridad de los datos | Recoge «Actividad en la aplicación: otras acciones» (el progreso), opcional, para que funcione la aplicación. Cifrado en tránsito: sí. Se puede pedir el borrado: sí. No se comparte |

Revisa las respuestas antes de enviarlas: quien publica responde de ellas.

### Lo que tienes que hacer tú

1. Cuenta de desarrollador: 25 dólares, una vez, y verificar la identidad.
2. Si la cuenta es personal y nueva: prueba cerrada con **12 personas durante 14 días seguidos** antes de poder publicar.
3. Correo de contacto para la ficha. Es público.
4. Declarar si eres comerciante. Sin anuncios ni ventas, lo normal es que no.
5. El nombre: ya existe «FarOut», una aplicación de senderismo. Por eso la ficha usa «Far Out: Cardboard to Cosmos».

Los requisitos de Google cambian. Comprueba los de ese día en Play Console.

## 5. Antes de cada versión

- [ ] `python construir.py` termina con `LISTO`
- [ ] `a6.js`, `fin.js`, `enl.js` y `atr.js` sin errores
- [ ] La web abre y tu partida sigue ahí
- [ ] Solo si cambias iconos, nombre o el paquete: nuevo `.aab` con la misma clave y un número de versión mayor. Los cambios del juego llegan solos por la web, sin subir nada a la tienda
