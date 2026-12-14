/**
 * 03 — Ficha de producto y galería.
 * Cada producto: su nombre, su foto, sus miniaturas, el visor, sus enlaces
 * y la cotización (con foto si es uno solo, solo texto si son varios).
 */
const fs = require("fs");
const path = require("path");
const { ROOT, ok, mal, fin, montar } = require("./ayuda");

console.log("\n=== FICHAS ===");

const datos = (() => {
  const { w } = montar("index.html");
  return w.EL_HALCON_DATA;
})();

function ficha(id) {
  return montar("producto.html", { url: "http://localhost:8000/producto.html?p=" + encodeURIComponent(id) });
}

const ids = datos.products.map((p) => p.id);
let conProblema = [];

/* ── todas las fichas ── */
for (const id of ids) {
  const p = datos.products.find((x) => x.id === id);
  const { d, errores } = ficha(id);
  const titulo = (d.querySelector(".pdp__title") || {}).textContent || "";
  const principal = (d.querySelector("#mainImg") || {}).getAttribute;
  const src = principal ? d.querySelector("#mainImg").getAttribute("src") : "";
  const thumbs = d.querySelectorAll("#thumbs .pdp__thumb").length;
  /* la tira de miniaturas solo aparece cuando hay más de una foto */
  const esperadas = 1 + ((p.extra || []).length) > 1 ? 1 + ((p.extra || []).length) : 0;
  const wa = [...d.querySelectorAll("a[href*='wa.me']")];
  const volver = d.querySelector(".pdp__topbar a, a[href*='index.html#portafolio'], a[href*='#portafolio']");

  const problemas = [];
  if (titulo.trim() !== p.name) problemas.push("título distinto");
  if (!src.startsWith(p.cover || p.image)) problemas.push("foto principal distinta: " + src);
  if (thumbs !== esperadas) problemas.push(`miniaturas ${thumbs} ≠ ${esperadas}`);
  if (!wa.length) problemas.push("sin botón de WhatsApp");
  if (!volver) problemas.push("sin regreso al catálogo");
  if (errores.length) problemas.push("errores: " + errores[0]);
  if (problemas.length) conProblema.push(id + ": " + problemas.join(", "));
}
conProblema.length === 0
  ? ok(ids.length + " fichas: nombre, foto, miniaturas, WhatsApp y regreso correctos")
  : mal("fichas con problemas → " + conProblema.join(" | "));

/* ── cambiar de foto actualiza lo que se cotiza ── */
{
  const { d, w } = ficha("felpa");
  const antes = d.getElementById("pdpWa").getAttribute("href");
  const seg = d.querySelectorAll("#thumbs .pdp__thumb")[1];
  seg.click();
  const despues = d.getElementById("pdpWa").getAttribute("href");
  const fotoSegunda = datos.products.find((p) => p.id === "felpa").extra[0].src;
  const nombre = fotoSegunda.split("/").pop().replace(/\.\w+$/, "");
  despues !== antes && decodeURIComponent(despues).includes("/p/felpa/" + nombre + "/")
    ? ok("al elegir la 2.ª foto, el mensaje manda ESA foto")
    : mal("el mensaje no cambió a la foto vista: " + decodeURIComponent(despues));
  d.querySelectorAll("#thumbs .pdp__thumb").length === 2 ? ok("la felpa muestra sus 2 fotos") : mal("miniaturas de felpa");
}

/* ── el visor: la foto grande que se ve es la que se comparte ── */
{
  const { d, w } = ficha("vitrina-de-vidrio");
  d.getElementById("zoomBtn").click();
  const lb = d.getElementById("lightbox");
  lb.classList.contains("is-open") ? ok("el visor abre la foto en grande") : mal("el visor no abre");
  w.UI.stepLb(1);
  const grande = d.getElementById("lbImg").getAttribute("src");
  const wa = decodeURIComponent(d.getElementById("pdpWa").getAttribute("href"));
  wa.includes(grande.split("?")[0].split("/").pop().replace(/\.\w+$/, ""))
    ? ok("lo que se ve en el visor es lo que se cotiza")
    : mal("visor y cotización no coinciden");
}

/* ── surtimiento ── */
console.log("\n=== Material de taller ===");
{
  for (const id of ["aluminio-mayor-menor", "baquelitas", "felpa"]) {
    const { d } = ficha(id);
    const aviso = d.querySelector(".pdp__surtido");
    aviso && /surtimiento/i.test(aviso.textContent) ? ok(id + ": la ficha avisa que es de taller") : mal(id + ": sin aviso de surtimiento");
  }
  const { d } = ficha("ventanas-francesas");
  !d.querySelector(".pdp__surtido") ? ok("una ventana no lleva el aviso de taller") : mal("aviso de taller en un producto de catálogo");
}

/* ── la ventana embisagrada y su foto verdadera ── */
console.log("\n=== Fotos que se movieron de producto ===");
{
  const p = datos.products.find((x) => x.id === "ventana-embisagrada");
  const pc = datos.products.find((x) => x.id === "puerta-embisagrada-cuadricula");
  const ph = datos.products.find((x) => x.id === "puerta-embisagrada-vidrio-hielo");
  p.cover === "assets/ventana-embisagrada.jpg" ? ok("la ventana embisagrada usa su propia foto") : mal("foto: " + p.cover);
  (p.extra || []).length === 0 ? ok("y ya no carga las baquelitas") : mal("la ventana sigue con fotos extra");
  pc && /puerta-cuadricula/.test(pc.cover) ? ok("la puerta de cuadrícula tiene su foto") : mal("falta la puerta de cuadrícula");
  ph && /vidrio-hielo/.test(ph.cover) ? ok("la de vidrio hielo conserva la suya") : mal("se mezclaron las puertas");
  pc && ph && pc.cover !== ph.cover ? ok("cada puerta con foto distinta") : mal("fotos repetidas entre puertas");
  const bq = datos.products.find((x) => x.id === "baquelitas");
  bq.extra.length === 1 && /baquelita-blanca/.test(bq.extra[0].src) ? ok("las baquelitas traen negra y blanca") : mal("faltan las 2 baquelitas");
  /francesa/i.test(JSON.stringify(bq)) ? ok("dicen para qué ventanas son") : mal("no lo dicen");
}

/* ── páginas estáticas por foto ── */
console.log("\n=== Enlaces para compartir ===");
{
  const faltan = [];
  for (const p of datos.products) {
    if (!fs.existsSync(path.join(ROOT, "p", p.id, "index.html"))) faltan.push("p/" + p.id + "/");
    for (const e of p.extra || []) {
      const n = e.src.split("/").pop().replace(/\.\w+$/, "");
      const pagina = path.join(ROOT, "p", p.id, n, "index.html");
      if (!fs.existsSync(pagina)) faltan.push("p/" + p.id + "/" + n + "/");
    }
  }
  faltan.length === 0 ? ok("cada producto y cada foto extra tienen su página") : mal("faltan páginas: " + faltan.join(", "));

  /* una página por foto, sin sobras de fotos que se movieron */
  const sobras = [];
  for (const p of datos.products) {
    const dir = path.join(ROOT, "p", p.id);
    if (!fs.existsSync(dir)) continue;
    const nombres = [p.cover || p.image].concat((p.extra || []).map((e) => e.src))
      .map((s) => s.split("/").pop().replace(/\.\w+$/, ""));
    for (const sub of fs.readdirSync(dir)) {
      if (sub === "index.html") continue;
      if (!nombres.includes(sub)) sobras.push("p/" + p.id + "/" + sub + "/");
    }
  }
  sobras.length === 0 ? ok("no quedan páginas de fotos que ya no son de ese producto") : mal("sobras: " + sobras.join(", "));
}

fin("LAS FICHAS SE COMPORTAN COMO SE PIDIÓ");
