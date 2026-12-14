#!/usr/bin/env node
/**
 * Genera una página estática por CADA FOTO de cada producto.
 *
 * ¿Por qué? WhatsApp, Facebook, Telegram y X NO ejecutan JavaScript: leen el
 * HTML tal como está en el servidor. Por eso la foto que el cliente está
 * viendo en la galería tiene que tener una URL propia, con su og:image ya
 * escrito en el HTML. El sitio (producto.js / quote.js) comparte justo esa URL.
 *
 *   p/<producto>/                  → portada del producto
 *   p/<producto>/<foto>/           → esa foto de la galería
 *
 * Uso:  node build-compartir.js
 * Se debe volver a ejecutar cada vez que cambie data.js.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = __dirname;
const SITE = "https://vidrieriaelhalcon.github.io/Halc-n/";

/* ── datos del sitio ── */
const ctx = { window: {} };
vm.createContext(ctx);
["config.js", "data.js"].forEach((f) => {
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx);
});
const DATA = ctx.window.EL_HALCON_DATA;

const esc = (s) =>
  String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const slug = (src) => String(src).split("/").pop().replace(/\.\w+$/, "");

/* ── galería: portada + fotos extra (mismo orden que en el sitio) ── */
function galeria(p) {
  const seen = {};
  const out = [];
  const push = (src, caption) => {
    if (!src || seen[src]) return;
    seen[src] = 1;
    out.push({ src, caption: caption || "" });
  };
  push(p.cover || p.image, p.name);
  (p.extra || p.gallery || []).forEach((g) => g && g.src && push(g.src, g.caption));
  return out;
}

/* ══════════ plantilla de la página ══════════ */
function pagina({ titulo, desc, img, url, foto, nivel }) {
  /* nivel: cuántas carpetas hay que subir para llegar a la raíz del sitio */
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(titulo)}</title>
  <meta name="description" content="${esc(desc)}" />
  <link rel="canonical" href="${esc(url)}" />
  <link rel="icon" href="${esc("../".repeat(nivel))}assets/logo-halcon.png" />

  <!-- Si alguien abre esta página: va a la ficha en esa foto (los visitantes sí
       ejecutan JS; las redes sociales lo ignoran y leen las etiquetas de abajo). -->
  <meta http-equiv="refresh" content="0; url=${esc("../".repeat(nivel))}producto.html?p=${esc(foto.id)}${foto.src ? "&amp;f=" + esc(slug(foto.src)) : ""}" />
  <script>location.replace(${JSON.stringify("../".repeat(nivel) + "producto.html?p=" + foto.id + (foto.src ? "&f=" + slug(foto.src) : ""))});</script>

  <!-- Vista previa del enlace: ya escrita en el HTML, sin JavaScript -->
  <meta property="og:type" content="product" />
  <meta property="og:site_name" content="Vidriería El Halcón" />
  <meta property="og:title" content="${esc(titulo)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:image" content="${esc(img)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${esc(foto.nombre)}" />
  <meta property="og:url" content="${esc(url)}" />
  <meta property="og:locale" content="es_SV" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(titulo)}" />
  <meta name="twitter:description" content="${esc(desc)}" />
  <meta name="twitter:image" content="${esc(img)}" />
</head>
<body>
  <p><a href="${esc("../".repeat(nivel))}producto.html?p=${esc(foto.id)}${foto.src ? "&amp;f=" + esc(slug(foto.src)) : ""}">Ver ${esc(foto.nombre)}</a></p>
</body>
</html>
`;
}

/* ══════════ vistas previas en 1200x630 ══════════
   Las redes recortan a 1.91:1. Si se les da la foto tal cual (verticales de
   776x1280), la vista previa sale recortada o diminuta. Aquí se arma un lienzo
   1200x630 con la foto completa encima y el mismo fondo de la foto detrás,
   desenfocado y oscurecido. La foto nunca se recorta. */
let sharp = null;
try { sharp = require("sharp"); } catch (e) { /* opcional */ }

/* sin sharp no se puede dejar la ficha apuntando a una vista previa que no
   existe: la red social mostraría un enlace sin foto. Se corta en seco. */
if (!sharp) {
  console.error("Falta sharp: sin él no se generan las vistas previas 1200x630.");
  console.error("Instálalo antes de publicar:  npm install sharp");
  console.error("(no se tocó ningún archivo)");
  process.exit(1);
}

const CACHE = path.join(ROOT, "assets", "share");

async function vista(src, destino) {
  const out = path.join(CACHE, destino + ".jpg");
  fs.mkdirSync(CACHE, { recursive: true });
  if (fs.existsSync(out)) return out;
  const buf = fs.readFileSync(path.join(ROOT, src));
  const bg = await sharp(buf).resize(1200, 630, { fit: "cover" }).blur(26).modulate({ brightness: 0.55 }).toBuffer();
  const fg = await sharp(buf).resize(1120, 590, { fit: "inside", withoutEnlargement: true }).toBuffer();
  await sharp(bg)
    .composite([{ input: fg, gravity: "center" }])
    .jpeg({ quality: 86, progressive: true })
    .toFile(out);
  return out;
}

/* ══════════ generar ══════════ */
(async () => {
  const previews = [];   // [{ producto, foto, archivo }]

  for (const p of DATA.products) {
    const fotos = galeria(p);
    for (let i = 0; i < fotos.length; i++) {
      const f = fotos[i];
      try {
        const arch = await vista(f.src, p.id + "-" + slug(f.src));
        if (arch) previews.push({ p, foto: f, archivo: path.relative(ROOT, arch).split(path.sep).join("/") });
      } catch (e) {
        console.warn("  ! vista previa de " + f.src + ": " + e.message);
      }
    }
  }

  /* lista de páginas por foto, para que quote.js nunca invente un enlace */
  const paginasFoto = {};
  previews.forEach(({ p, foto }) => {
    if (foto.src && foto.src !== (p.cover || p.image)) {
      paginasFoto[p.id] = paginasFoto[p.id] || {};
      paginasFoto[p.id][slug(foto.src)] = 1;
    }
  });

  let n = 0;
  for (const { p, foto, archivo } of previews) {
    const portada = foto.src === (p.cover || p.image);
    const url = SITE + "p/" + p.id + "/" + (portada ? "" : slug(foto.src) + "/");
    const nivel = portada ? 2 : 3;
    const html = pagina({
      titulo: p.name + " | Vidriería El Halcón",
      desc: p.shortDesc + " Fabricación a la medida en El Salvador.",
      img: SITE + encodeURI(archivo),
      url,
      foto: { id: p.id, src: portada ? "" : foto.src, nombre: p.name },
      nivel
    });
    const dir = portada
      ? path.join(ROOT, "p", p.id)
      : path.join(ROOT, "p", p.id, slug(foto.src));
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), html);
    n++;
  }

  /* index.html lee esta lista antes que quote.js */
  const lista = "window.HALCON_FOTO_PAGINAS = " + JSON.stringify(paginasFoto) + ";\n";
  fs.writeFileSync(path.join(ROOT, "foto-paginas.js"), lista);

  console.log("✅ " + n + " páginas generadas (una por foto) en p/<producto>/" +
    "  vistas previas 1200x630 en assets/share/");
})();
