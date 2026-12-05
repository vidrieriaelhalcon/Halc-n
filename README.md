# Vidriería El Halcón — Portafolio

Sitio estático publicado con GitHub Pages:
**https://vidrieriaelhalcon.github.io/Halc-n/**

## Estructura

| Archivo | Qué contiene |
|---|---|
| `index.html` | Portada: hero, catálogo, obras reales, cómo cotizar, nosotros |
| `producto.html` | Ficha de producto (lee `?p=<id>`) |
| `data.js` | Catálogo: colecciones y productos |
| `works.js` | Fotos de obras reales |
| `quote.js` | Lista de cotización y mensajes de WhatsApp |
| `app.js` / `producto.js` | Portada y ficha |
| `build-compartir.js` | Genera `p/<producto>/` para las vistas previas |

## ⚠️ Al cambiar el catálogo

Después de editar `data.js`, ejecuta:

```bash
node build-compartir.js
```

Genera **una página por cada foto** de cada producto: `p/<id>/` (portada) y
`p/<id>/<foto>/` (cada foto de la galería). También arma en `assets/share/` las
vistas previas en **1200x630**, con la foto completa sobre un fondo desenfocado de
la misma foto: así las redes no recortan las fotos verticales.

Necesita `sharp`:

```bash
npm install sharp
```

**¿Por qué?** WhatsApp, Facebook, Telegram y X **no ejecutan JavaScript**: leen el HTML tal como está en el servidor. Si las etiquetas `og:image` se crean por código, esas redes nunca las ven y el enlace se comparte **sin foto**. Las páginas de `p/` llevan la foto ya escrita en el HTML, así que cada producto se comparte con su propia imagen.

## Cómo se comparte

- **La web completa** → `compartir-halcon.jpg` (la foto del local con el logo)
- **Un producto** → `p/<id>/` con la foto de su tarjeta
- **Una foto concreta de la galería** → `p/<id>/<foto>/`, una página por foto
- **El mensaje de WhatsApp** incluye el enlace de la ficha, así que llega con la foto
  que el cliente estaba viendo. Si cambió de foto en la galería, el enlace se
  comparte como `p/<id>/?f=<foto>` y las redes muestran esa foto.

## Reglas del contenido

- Solo se usan fotografías del negocio. **No se usan imágenes generadas por IA.**
- **El hero usa `local-halcon.jpg` completa, sin recortar.** El letrero de la fachada
  anuncia un servicio que ya no se vende (*"selocia - cielo falso"*), pero el negocio
  pidió dejar la foto tal como está. No recortarla.
- `aluminio-mayor-menor` está marcado con `photoPending: true`: muestra un recuadro
  con el nombre en lugar de foto hasta que llegue una foto de perfiles. Al recibirla,
  se pone en `cover` y se quita la marca.

### Si la vista previa no se actualiza

WhatsApp y Facebook **guardan la imagen en caché**. Para forzar la actualización:

- Facebook: [Sharing Debugger](https://developers.facebook.com/tools/debug/) → pega el enlace → *Scrape Again*
- WhatsApp: espera unos minutos; si persiste, comparte el enlace con `?v=2` al final

---

## Cómo se publican los cambios (importante)

GitHub Pages responde **siempre** con `Cache-Control: max-age=600` y no deja cambiarlo
(GitHub lo confirmó). Sin más, un cliente que ya visitó el sitio puede tardar hasta
10 minutos en ver archivos nuevos, y por eso había que borrar la caché a mano.

Eso está resuelto en dos partes:

### 1. Cada archivo se pide con su huella

`index.html` y `producto.html` piden `styles.css?v=8f3ac1de` y compañía. Cuando el
archivo cambia, cambia la huella, cambia la URL y el navegador lo descarga como nuevo.
**El cliente nunca ve una versión vieja.**

Después de cambiar cualquier `.css` o `.js`, correr:

```bash
node versionar.js
```

Es idempotente: si nada cambió, no toca nada. Las fotos hacen lo mismo solas
(`UI.vFoto` les añade la versión en el momento de pintarlas), así que reemplazar
una foto por otra con el mismo nombre también se ve al instante.

### 2. La página se actualiza sola

`shared.js` compara la versión que tiene el navegador con la del servidor usando una
sonda con marca de tiempo (`?actualizar=<ms>` y `cache: "no-store"`), que por diseño
nunca sale de la caché. Si hay algo nuevo, **recarga una sola vez** y el cliente ve
la última versión. Nunca entra en bucle, y sin conexión no hace nada.

### Si algún día se cambia de hosting

La causa de fondo es de GitHub Pages. En Cloudflare Pages, Netlify o Vercel se puede
declarar `Cache-Control: no-cache` para el HTML y `immutable` para lo versionado, y
esto deja de hacer falta. Mientras tanto, `node versionar.js` lo resuelve.
