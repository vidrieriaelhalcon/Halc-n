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
- **El mensaje de WhatsApp** incluye el enlace de la ficha, así que llega con la foto del producto

### Si la vista previa no se actualiza

WhatsApp y Facebook **guardan la imagen en caché**. Para forzar la actualización:

- Facebook: [Sharing Debugger](https://developers.facebook.com/tools/debug/) → pega el enlace → *Scrape Again*
- WhatsApp: espera unos minutos; si persiste, comparte el enlace con `?v=2` al final
