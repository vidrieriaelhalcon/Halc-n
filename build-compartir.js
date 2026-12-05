#!/usr/bin/env node
/**
 * Genera páginas estáticas por producto, con las etiquetas de vista previa
 * ya escritas en el HTML.
 *
 * ¿Por qué? WhatsApp, Facebook, Telegram y X NO ejecutan JavaScript: leen el
 * HTML tal como está en el servidor. Si las etiquetas og:image se crean por
 * código, esas redes nunca las ven y el enlace se comparte sin foto.
 *
 * Uso:  node build-compartir.js
 * Se debe volver a ejecutar cada vez que cambie data.js.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = __dirname;
const SITE = "https://vidrieriaelhalcon.github.io/Halc-n/";

/* ── cargar los datos del sitio ── */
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

/* ── plantilla: misma página de producto, con los metadatos ya puestos ── */
const base = fs.readFileSync(path.join(ROOT, "producto.html"), "utf8");

/* del HTML base se quitan los metadatos fijos y el script que los genera:
   aquí los escribimos de forma estática para cada producto */
function plantilla() {
  let html = base;
  // quitar el bloque fijo de vista previa de la ficha
  html = html.replace(/\n  <meta property="og:type"[\s\S]*?<meta name="twitter:card" content="summary_large_image" \/>/, "");
  return html;
}
const BASE = plantilla();

/* galería del producto: portada + fotos extra (igual que en el sitio) */
function galeria(p) {
  const seen = {};
  const out = [];
  const push = (src) => {
    if (!src || seen[src]) return;
    seen[src] = 1;
    out.push(src);
  };
  push(p.cover || p.image);
  (p.extra || p.gallery || []).forEach((g) => g && g.src && push(g.src));
  return out;
}

function escribir(p, foto, url, esPortada) {
  const img = SITE + encodeURI(foto.replace(/^\//, ""));
  const titulo = p.name + " | Vidriería El Halcón";
  const desc = p.shortDesc + " Fabricación a la medida en El Salvador.";

  const meta = [
    `<title>${esc(titulo)}</title>`,
    `<meta name="description" content="${esc(desc)}" />`,
    `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:type" content="product" />`,
    `<meta property="og:site_name" content="Vidriería El Halcón" />`,
    `<meta property="og:title" content="${esc(p.name + " — Vidriería El Halcón")}" />`,
    `<meta property="og:description" content="${esc(desc)}" />`,
    `<meta property="og:image" content="${esc(img)}" />`,
    `<meta property="og:image:alt" content="${esc(p.name)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:locale" content="es_SV" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(p.name + " — Vidriería El Halcón")}" />`,
    `<meta name="twitter:description" content="${esc(desc)}" />`,
    `<meta name="twitter:image" content="${esc(img)}" />`,
  ].join("\n  ");

  let html = BASE
    // el título y la descripción se sustituyen por los del producto
    .replace(/<title>[\s\S]*?<\/title>/, meta)
    .replace(/\n  <meta name="description"[^>]*>/g, "")
    .replace(/\n  <link rel="canonical"[^>]*>/g, "");

  /* Las rutas del HTML y las que arma producto.js son relativas a la raíz
     del sitio. Con <base> siguen apuntando bien desde /p/<id>/ sin tener
     que reescribir una por una (si no, las fotos de la galería se rompen). */
  /* desde p/<id>/ hay que subir 2 niveles; desde p/<id>/<foto>/ son 3 */
  html = html.replace(
    '<meta charset="UTF-8" />',
    '<meta charset="UTF-8" />\n  <base href="' + (esPortada ? "../../" : "../../../") + '" />'
  );

  // el producto se resuelve por la ruta p/<id>/
  html = html.replace(
    '<script src="producto.js"></script>',
    `<script>window.__PRODUCTO_FIJO__ = ${JSON.stringify(p.id)};</script>\n  ` +
    (esPortada ? "" : `<script>window.__FOTO_FIJA__ = ${JSON.stringify(foto)};</script>\n  `) +
    `<script src="producto.js"></script>`
  );

  const dir = path.join(ROOT, "p", p.id);
  fs.mkdirSync(dir, { recursive: true });
  /* la portada del producto vive en p/<id>/index.html; cada foto extra en su
     propia carpeta, para que al compartirla salga ESA foto */
  const file = esPortada ? path.join(dir, "index.html") : path.join(dir, slug(foto), "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  generados++;
}

function slug(src) {
  return String(src).split("/").pop().replace(/\.\w+$/, "");
}

let generados = 0;
DATA.products.forEach((p) => {
  const fotos = galeria(p);
  if (!fotos.length) return; // producto esperando su foto
  fotos.forEach((foto, i) => {
    const url = SITE + "p/" + p.id + "/" + (i === 0 ? "" : slug(foto) + "/");
    escribir(p, foto, url, i === 0);
  });
});

console.log(`✅ ${generados} páginas generadas en p/<producto>/`);
