#!/usr/bin/env node
/**
 * versionar.js — mata el problema de la caché de GitHub Pages
 * ═══════════════════════════════════════════════════════════════════
 * GitHub Pages responde SIEMPRE con `Cache-Control: max-age=600` y no
 * se puede cambiar (GitHub lo confirmó). Eso significa que un navegador
 * que ya visitó el sitio puede tardar hasta 10 minutos en ver archivos
 * nuevos, y por eso tocaba borrar la caché a mano.
 *
 * La solución: cada archivo se pide con su propia huella digital.
 *     styles.css  →  styles.css?v=8f3ac1de
 *
 * Cuando el archivo cambia, cambia la huella, cambia la URL y el
 * navegador lo descarga como si fuera nuevo. El cliente nunca ve una
 * versión vieja, sin tocar nada.
 *
 * USO
 *   node versionar.js          # calcula y actualiza las huellas
 *   node versionar.js --ver    # solo muestra las huellas actuales
 *
 * Hay que correrlo cada vez que se publiquen cambios en los
 * archivos de la lista. Es idempotente: si nada cambió, no toca nada.
 * ═══════════════════════════════════════════════════════════════════
 */
"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const RAIZ = __dirname;

/* archivos que se versionan, en orden de dependencia */
const ARCHIVOS = [
  "styles.css",
  "decoracion.css",
  "mensaje.css",
  "config.js",
  "foto-paginas.js",
  "data.js",
  "works.js",
  "quote.js",
  "shared.js",
  "app.js",
  "producto.js",
  "decoracion.js",
  "mensaje.js"
];

/* páginas HTML donde vive la referencia a esos archivos */
const PAGINAS = ["index.html", "producto.html"];

function huella(archivo) {
  const datos = fs.readFileSync(path.join(RAIZ, archivo));
  return crypto.createHash("md5").update(datos).digest("hex").slice(0, 8);
}

function main() {
  const huellas = {};
  for (const a of ARCHIVOS) {
    if (!fs.existsSync(path.join(RAIZ, a))) continue;
    huellas[a] = huella(a);
  }

  if (process.argv.includes("--ver")) {
    for (const [a, h] of Object.entries(huellas)) console.log(a, "→", h);
    return;
  }

  let cambios = 0;
  for (const pagina of PAGINAS) {
    const ruta = path.join(RAIZ, pagina);
    if (!fs.existsSync(ruta)) continue;
    let html = fs.readFileSync(ruta, "utf8");
    const antes = html;

    for (const [archivo, h] of Object.entries(huellas)) {
      const esc = archivo.replace(/\./g, "\\.");
      /* href="styles.css?v=cualquiera"  ·  src='app.js'  ·  src="app.js" */
      const re = new RegExp(
        "((?:href|src)\\s*=\\s*[\"'])" + esc + "(?:\\?[^\"']*)?([\"'])",
        "g"
      );
      html = html.replace(re, `$1${archivo}?v=${h}$2`);
    }

    if (html !== antes) {
      fs.writeFileSync(ruta, html);
      cambios++;
    }
  }

  console.log("══════════════════════════════════════");
  for (const [a, h] of Object.entries(huellas)) {
    const n = fs.readFileSync(path.join(RAIZ, a));
    console.log("  " + a.padEnd(16) + " v=" + h + "  (" + n.length + " bytes)");
  }
  console.log("══════════════════════════════════════");
  console.log(
    cambios
      ? "✅ " + cambios + " página(s) actualizada(s) con huellas nuevas"
      : "✅ Ya estaba todo al día"
  );
}

main();
