/**
 * Utilidades para las pruebas del sitio.
 *
 * Montan una página real del repositorio en un DOM (jsdom) y cargan sus
 * scripts en el mismo orden que el navegador. Sirven para comprobar el
 * comportamiento de verdad, no el texto del código.
 */
const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

const ROOT = path.resolve(__dirname, "..");

let fallos = 0;
const ok = (m) => console.log("  ✓ " + m);
const mal = (m) => { fallos++; console.log("  ✗ " + m); };
const fin = (titulo) => {
  console.log(fallos ? `\n❌ ${fallos} fallo(s)` : `\n✅ ${titulo}`);
  process.exit(fallos ? 1 : 0);
};

/** Scripts que la página declara, en orden, sin el ?v= de caché */
function scriptsDe(html) {
  return [...html.matchAll(/<script src="([^"]+)"[^>]*>/g)].map((m) => m[1]);
}

/**
 * Monta un HTML del repo.
 * @param {string} archivo  p. ej. "index.html"
 * @param {object} opciones { url, almacen: {clave: valor}, antes(win) }
 */
function montar(archivo, opciones = {}) {
  const html = fs.readFileSync(path.join(ROOT, archivo), "utf8");
  const errores = [];
  const dom = new JSDOM(html, {
    url: opciones.url || "http://localhost:8000/" + archivo,
    runScripts: "dangerously",
    resources: undefined,
    pretendToBeVisual: true,
    beforeParse(w) {
      w.HTMLElement.prototype.scrollIntoView = function () {};
      w.scrollTo = function () {};
      // sin red: el sitio debe funcionar igual
      w.fetch = function () { return Promise.reject(new Error("sin red")); };
      w.console.error = function () { errores.push([].join.call(arguments, " ")); };
      if (opciones.almacen) {
        for (const k of Object.keys(opciones.almacen)) w.localStorage.setItem(k, opciones.almacen[k]);
      }
      if (opciones.antes) opciones.antes(w);
    }
  });
  const w = dom.window;
  for (const s of scriptsDe(html)) {
    const p = path.join(ROOT, s.split("?")[0]);
    if (!fs.existsSync(p)) continue;
    try {
      w.eval(fs.readFileSync(p, "utf8"));
    } catch (e) {
      errores.push("SCRIPT " + s + ": " + e.message);
    }
  }
  return { dom, w, d: w.document, errores, html };
}

module.exports = { ROOT, ok, mal, fin, montar, fallos: () => fallos };
