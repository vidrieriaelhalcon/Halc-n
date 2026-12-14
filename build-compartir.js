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

/* ══════════ PÁGINA DE PRODUCTO (la que lee Google) ══════════
   Antes p/<producto>/ era solo un salto a producto.html?p=… creado con
   JavaScript. Google no ejecuta ese salto: para él la página estaba vacía y
   no la indexaba. Ahora lleva el contenido escrito de verdad: título, foto,
   descripción, características, acabados y un botón de cotizar. Sirve igual
   con JavaScript apagado. */
function paginaProducto({ p, url, img, version }) {
  const COLL = (DATA.collections || []).find((c) => c.id === p.category) || {};
  const otras = DATA.products.filter((x) => x.id !== p.id).slice(0, 6);
  const wa = "https://wa.me/" + String((ctx.window.EL_HALCON_CONFIG || {}).whatsappNumber || "").replace(/\D/g, "") +
    "?text=" + encodeURIComponent(
      "Hola Vidriería El Halcón, me interesa cotizar: *" + p.name + "*." +
      "\n¿Me pueden dar precio y disponibilidad?" +
      "\n\n" + url
    );
  const migas = [];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.shortDesc,
    image: [img],
    url,
    brand: { "@type": "Brand", name: "Vidriería El Halcón" },
    category: COLL.name || p.categoryLabel || "",
    material: (p.finishes || []).join(", "),
    additionalProperty: (p.specs || []).map((t) => ({ "@type": "PropertyValue", name: "Característica", value: t }))
  };

  const fila = (t, c) => `<li><b>${esc(t)}</b> ${esc(c)}</li>`;

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(p.name)} | Vidriería El Halcón</title>
  <meta name="description" content="${esc(p.shortDesc + " Fabricación a la medida en San Salvador, El Salvador.")}" />
  <link rel="canonical" href="${esc(url)}" />
  <meta name="robots" content="index,follow,max-image-preview:large" />
  <link rel="icon" href="../../assets/logo-halcon.png" />

  <meta property="og:type" content="product" />
  <meta property="og:site_name" content="Vidriería El Halcón" />
  <meta property="og:title" content="${esc(p.name + " — Vidriería El Halcón")}" />
  <meta property="og:description" content="${esc(p.shortDesc)}" />
  <meta property="og:image" content="${esc(img)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${esc(p.name)}" />
  <meta property="og:url" content="${esc(url)}" />
  <meta property="og:locale" content="es_SV" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(p.name + " — Vidriería El Halcón")}" />
  <meta name="twitter:description" content="${esc(p.shortDesc)}" />
  <meta name="twitter:image" content="${esc(img)}" />

  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>

  <style>
    :root{--ink:#141210;--tx:#2a2622;--tx2:#6a6259;--line:#e2dcd2;--bone:#f7f4ee;--gold:#b9985a;--gold2:#d8bb7d}
    *{box-sizing:border-box}
    body{margin:0;background:var(--bone);color:var(--tx);font-family:Outfit,system-ui,-apple-system,"Segoe UI",sans-serif;line-height:1.6}
    a{color:inherit}
    .bar{background:#000;padding:14px 20px;display:flex;align-items:center;justify-content:space-between;gap:16px}
    .bar img{height:34px;width:auto}
    .bar a{color:#f7f4ee;text-decoration:none;font-size:.95rem}
    .bar .tel{color:var(--gold2);font-weight:600}
    .wrap{max-width:1080px;margin:0 auto;padding:0 20px}
    .migas{font-size:.82rem;color:var(--tx2);padding:16px 0 0}
    .migas a{text-decoration:none;border-bottom:1px solid var(--line)}
    .hero{display:grid;grid-template-columns:1.1fr .9fr;gap:clamp(20px,4vw,48px);align-items:start;padding:18px 0 40px}
    @media (max-width:820px){.hero{grid-template-columns:1fr}}
    .foto{margin:0;background:#fff;border:1px solid var(--line);border-radius:14px;overflow:hidden}
    .foto img{display:block;width:100%;height:auto}
    h1{font-family:Georgia,"Times New Roman",serif;font-weight:400;font-size:clamp(1.7rem,3.6vw,2.6rem);line-height:1.15;margin:0 0 10px}
    .badge{display:inline-block;font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;color:var(--gold);border:1px solid var(--gold);border-radius:999px;padding:4px 12px;margin-bottom:14px}
    .desc{color:var(--tx2);margin:0 0 20px}
    .btns{display:flex;flex-wrap:wrap;gap:12px;margin:22px 0}
    .btn{display:inline-flex;align-items:center;gap:8px;padding:13px 22px;border-radius:10px;text-decoration:none;font-weight:600;font-size:.95rem;border:1px solid transparent}
    .btn--wa{background:#1f8f4e;color:#fff}
    .btn--dark{background:var(--ink);color:#f7f4ee}
    .btn--ghost{border-color:var(--line);color:var(--tx)}
    h2{font-family:Georgia,serif;font-weight:400;font-size:1.3rem;margin:0 0 12px}
    .bloque{background:#fff;border:1px solid var(--line);border-radius:14px;padding:clamp(18px,3vw,28px);margin:0 0 20px}
    ul.limpia{list-style:none;margin:0;padding:0;display:grid;gap:10px}
    ul.limpia li{padding-left:22px;position:relative;font-size:.95rem}
    ul.limpia li::before{content:"";position:absolute;left:0;top:.55em;width:8px;height:8px;border-radius:50%;background:var(--gold)}
    ul.limpia b{display:block;font-weight:600}
    .tags{display:flex;flex-wrap:wrap;gap:8px;padding:0;margin:0;list-style:none}
    .tags li{background:var(--bone);border:1px solid var(--line);border-radius:999px;padding:5px 14px;font-size:.85rem}
    .otras{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;padding-bottom:40px}
    .otras a{background:#fff;border:1px solid var(--line);border-radius:12px;overflow:hidden;text-decoration:none;display:block}
    .otras img{display:block;width:100%;height:110px;object-fit:cover}
    .otras span{display:block;padding:10px 12px;font-size:.86rem;font-weight:600;line-height:1.3}
    footer{background:#000;color:rgba(247,244,238,.62);font-size:.85rem;padding:26px 20px;text-align:center}
    footer a{color:rgba(247,244,238,.85)}
  </style>
</head>
<body>
  <header class="bar">
    <a href="../../index.html"><img src="../../assets/logo-halcon.png" alt="Vidriería El Halcón" /></a>
    <a class="tel" href="tel:22815247">2281-5247</a>
  </header>

  <main class="wrap">
    <nav class="migas"><a href="../../index.html">Portafolio</a> › ${esc(COLL.name || p.categoryLabel || "Productos")} › ${esc(p.name)}</nav>

    <div class="hero">
      <figure class="foto">
        <img src="../../${esc(p.cover || p.image)}${version ? "?v=" + esc(version) : ""}" width="1200" height="900" alt="${esc(p.name)} fabricado por Vidriería El Halcón" />
      </figure>
      <div>
        <span class="badge">${esc(p.badge || COLL.name || "A la medida")}</span>
        <h1>${esc(p.name)}</h1>
        <p class="desc">${esc(p.shortDesc)}</p>
        <p class="desc">${esc(p.details || "")}</p>
        <div class="btns">
          <a class="btn btn--wa" href="${esc(wa)}" target="_blank" rel="noopener">Cotizar por WhatsApp</a>
          <a class="btn btn--ghost" href="../../producto.html?p=${esc(p.id)}">Ver la galería completa</a>
        </div>
      </div>
    </div>

    ${(p.highlights || []).length ? `<section class="bloque">
      <h2>Por qué elegirlo</h2>
      <ul class="limpia">${p.highlights.map((h) => fila(h.title, h.text)).join("")}</ul>
    </section>` : ""}

    ${(p.finishes || []).length ? `<section class="bloque">
      <h2>Acabados disponibles</h2>
      <ul class="tags">${p.finishes.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
    </section>` : ""}

    ${(p.specs || []).length ? `<section class="bloque">
      <h2>Cómo lo fabricamos</h2>
      <ul class="limpia">${p.specs.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    </section>` : ""}

    <section class="bloque">
      <h2>Hecho a la medida en San Salvador</h2>
      <p>Fabricamos e instalamos en nuestro taller de la <b>Avenida Monseñor Romero, Edificio Molina Local No. 3, San Salvador</b>.
      Atendemos hogares, comercios y proyectos de construcción, y vendemos perfilería de aluminio por mayor y menor a otros talleres.</p>
      <p>Escríbanos al <a href="tel:22815247">2281-5247</a> o por WhatsApp al <a href="${esc(wa)}" target="_blank" rel="noopener">7306-0376</a>.</p>
    </section>

    <section>
      <h2>Otros productos</h2>
      <div class="otras">
        ${otras.map((o) => `<a href="../${esc(o.id)}/"><img src="../../${esc(o.cover || o.image)}${version ? "?v=" + esc(version) : ""}" alt="${esc(o.name)}" loading="lazy" width="300" height="110" /><span>${esc(o.name)}</span></a>`).join("")}
      </div>
    </section>
  </main>

  <footer>
    Vidriería El Halcón · <a href="../../index.html">Ver todo el portafolio</a> · <a href="../../privacidad.html">Privacidad</a>
  </footer>
</body>
</html>
`;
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
  <meta name="robots" content="noindex,follow" />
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

  /* huella de versión para que las fotos no se sirvan del caché viejo */
  const version = (fs.readFileSync(path.join(ROOT, "index.html"), "utf8").match(/styles\.css\?v=([a-f0-9]+)/) || [])[1] || "";

  let n = 0;
  for (const { p, foto, archivo } of previews) {
    const portada = foto.src === (p.cover || p.image);
    const url = SITE + "p/" + p.id + "/" + (portada ? "" : slug(foto.src) + "/");
    const nivel = portada ? 2 : 3;
    if (portada) {
      /* la portada es la página que Google indexa: contenido real, no un salto */
      const dirP = path.join(ROOT, "p", p.id);
      fs.mkdirSync(dirP, { recursive: true });
      fs.writeFileSync(path.join(dirP, "index.html"), paginaProducto({ p, url, img: SITE + encodeURI(archivo), version }));
      n++;
      continue;
    }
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

  /* ══════════ sitemap.xml ══════════
     La lista que se le entrega a Google Search Console. Solo las páginas que
     deben indexarse: el inicio, la ficha de cada producto y el aviso legal.
     Las páginas por foto quedan fuera a propósito (son para compartir). */
  const hoy = new Date().toISOString().slice(0, 10);
  const entradas = [{ u: SITE, pri: "1.0", frec: "weekly" }]
    .concat(DATA.products.map((p) => ({ u: SITE + "p/" + p.id + "/", pri: "0.8", frec: "monthly", img: p.cover || p.image, titulo: p.name })))
    .concat([{ u: SITE + "privacidad.html", pri: "0.3", frec: "yearly" }]);
  const NS_IMG = "http://www.google.com/schemas/sitemap-image/1.1";
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="${NS_IMG}">
` + entradas.map((e) => `  <url>
    <loc>${e.u}</loc>
    <lastmod>${hoy}</lastmod>
    <changefreq>${e.frec}</changefreq>
    <priority>${e.pri}</priority>` + (e.img ? `
    <image:image>
      <image:loc>${SITE}${e.img}</image:loc>
      <image:title>${esc(e.titulo)}</image:title>
    </image:image>` : "") + `
  </url>`).join("\n") + `
</urlset>
`;
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), xml);

  /* robots.txt: dice qué puede recorrer y dónde está el mapa del sitio */
  fs.writeFileSync(path.join(ROOT, "robots.txt"),
    "User-agent: *\n" +
    "Allow: /\n" +
    "Disallow: /p/*/*/\n" +          /* las páginas por foto son solo para compartir */
    "\n" +
    "Sitemap: " + SITE + "sitemap.xml\n");

  console.log("✅ sitemap.xml y robots.txt al día (" + entradas.length + " direcciones)");
  console.log("✅ " + n + " páginas generadas (una por foto) en p/<producto>/" +
    "  vistas previas 1200x630 en assets/share/");
})();
