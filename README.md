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

Genera una página estática por producto en `p/<id>/`.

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
- **Cuidado con la foto del local:** el letrero de la fachada anuncia servicios que
  ya no se venden (*"selocia - cielo falso"*). Por eso el hero usa `hero-local.jpg`,
  que es un recorte de esa misma foto donde el letrero no se ve. No volver a poner
  `local-halcon.jpg` en el hero.
- `aluminio-mayor-menor` está marcado con `photoPending: true`: muestra un recuadro
  con el nombre en lugar de foto hasta que llegue una foto de perfiles. Al recibirla,
  se pone en `cover` y se quita la marca.

### Si la vista previa no se actualiza

WhatsApp y Facebook **guardan la imagen en caché**. Para forzar la actualización:

- Facebook: [Sharing Debugger](https://developers.facebook.com/tools/debug/) → pega el enlace → *Scrape Again*
- WhatsApp: espera unos minutos; si persiste, comparte el enlace con `?v=2` al final
