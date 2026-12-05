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
