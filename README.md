# Vidriería El Halcón — Portafolio

Sitio estático publicado con GitHub Pages:
**https://vidrieriaelhalcon.github.io/Halc-n/**

## Estructura

| Archivo | Qué contiene |
|---|---|
| `index.html` | Portada: hero, catálogo, obras reales, cómo cotizar, nosotros |
| `producto.html` | Ficha de producto (`?p=<id>` y `?f=<foto>` para abrir en una foto) |
| `data.js` | Catálogo: 5 colecciones y 14 productos |
| `works.js` | Fotos de obras reales |
| `quote.js` | Lista de cotización, mensajes de WhatsApp y enlaces para compartir |
| `shared.js` | Header, panel de cotización, visor y avisos |
| `app.js` / `producto.js` | Portada y ficha |
| `build-compartir.js` | Genera `p/` y las vistas previas de `assets/share/` |

Sin frameworks ni dependencias en el sitio: solo HTML, CSS y JS planos.

## ⚠️ Al cambiar el catálogo

Después de editar `data.js`, ejecuta:

```bash
npm install sharp      # solo la primera vez
node build-compartir.js
```

Genera **una página por cada foto** de cada producto: `p/<id>/` (portada) y
`p/<id>/<foto>/` (cada foto de la galería). También arma en `assets/share/` las
vistas previas en **1200x630**, con la foto completa sobre un fondo desenfocado de
la misma foto: así las redes no recortan las fotos verticales.

**¿Por qué?** WhatsApp, Facebook, Telegram y X **no ejecutan JavaScript**: leen el
HTML tal como está en el servidor. Por eso cada foto que el cliente puede ver en la
galería tiene su propia URL, con su `og:image` ya escrito. El sitio comparte justo
esa URL, así que la vista previa es la foto que el cliente estaba mirando.

Las páginas de `p/` no duplican el sitio: redirigen a `producto.html?p=<id>&f=<foto>`.
Los visitantes ven la ficha real (siempre al día) y las redes leen la vista previa.

## Imágenes

- `assets/*.jpg` → fotos completas. Las usa la ficha, el visor y las obras.
- `assets/thumbs/*.jpg` → 340px, para las tarjetas y miniaturas. `H.thumb()` arma
  la ruta; las fotos grandes no se descargan para mostrar una tarjeta pequeña.
- `assets/share/*.jpg` → vistas previas 1200x630 (generadas, no editar a mano).

Al agregar una foto nueva hay que crear también su miniatura en `assets/thumbs/`
y volver a correr `node build-compartir.js`.

## Reglas del contenido

- Solo se usan fotografías del negocio. **No se usan imágenes generadas por IA.**
- **El hero usa `local-halcon.jpg` completa, sin recortar.**
- **La foto del local con el logo** (`compartir-halcon.jpg`) es la vista previa del
  enlace del sitio, y va en la sección *Nosotros* (`promo-halcon.jpg`).
- `aluminio-mayor-menor` está marcado con `photoPending: true`: muestra un recuadro
  con el nombre en lugar de foto hasta que llegue una foto de perfiles. Al recibirla,
  se pone en `cover` y se quita la marca.

## Si la vista previa no se actualiza

WhatsApp y Facebook **guardan la imagen en caché**. Para forzar la actualización:

- Facebook: [Sharing Debugger](https://developers.facebook.com/tools/debug/) → pega el enlace → *Scrape Again*
- WhatsApp: espera unos minutos; si persiste, comparte el enlace con `?v=2` al final
