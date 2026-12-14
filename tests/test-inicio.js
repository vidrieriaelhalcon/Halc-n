/**
 * 01 — El inicio: catálogo, surtimiento, categorías y navegación.
 */
const fs = require("fs");
const path = require("path");
const { ROOT, ok, mal, fin, montar } = require("./ayuda");

console.log("\n=== INICIO ===");

const { w, d, errores } = montar("index.html");
errores.length ? errores.forEach((e) => mal("error de script: " + e)) : ok("sin errores de script");

const D = w.EL_HALCON_DATA || (w.Halcon && w.Halcon.products ? null : null);
const H = w.Halcon;

/* ── datos ── */
const datos = w.EL_HALCON_DATA;
datos.products.length === 18 ? ok("18 productos en el catálogo") : mal("productos: " + datos.products.length);

const nombres = datos.products.map((p) => p.name);
new Set(nombres).size === nombres.length ? ok("ningún nombre repetido") : mal("nombres repetidos");

const fotos = datos.products.flatMap((p) => [p.cover || p.image].concat((p.extra || []).map((e) => e.src)));
new Set(fotos).size === fotos.length ? ok("ninguna foto se usa en dos tarjetas") : mal("fotos repetidas");

const sinArchivo = fotos.filter((f) => !fs.existsSync(path.join(ROOT, f)));
sinArchivo.length ? mal("faltan fotos: " + sinArchivo.join(", ")) : ok("las " + fotos.length + " fotos existen en assets/");

const etiquetaMal = datos.products.filter((p) => {
  const c = datos.collections.find((x) => x.id === p.category);
  return c && c.name !== p.categoryLabel;
});
etiquetaMal.length === 0
  ? ok("cada producto lleva la etiqueta de su colección")
  : mal("etiquetas que no coinciden: " + etiquetaMal.map((p) => p.id + " → " + p.categoryLabel).join(", "));

/* ── reparto en dos bloques ── */
const arriba = d.querySelectorAll("#grid .card").length;
const abajo = d.querySelectorAll("#gridSurtido .card").length;
arriba === 15 ? ok("15 tarjetas en el portafolio") : mal("portafolio: " + arriba);
abajo === 3 ? ok("3 tarjetas en Surtimiento a su taller") : mal("surtimiento: " + abajo);

const idsAbajo = [...d.querySelectorAll("#gridSurtido .card")].map((c) => c.dataset.id);
const orden = ["aluminio-mayor-menor", "baquelitas", "felpa"];
JSON.stringify(idsAbajo) === JSON.stringify(orden)
  ? ok("orden del surtimiento: aluminio → baquelitas → felpa")
  : mal("orden: " + idsAbajo.join(" → "));

const idsArriba = [...d.querySelectorAll("#grid .card")].map((c) => c.dataset.id);
!idsArriba.some((id) => orden.includes(id)) ? ok("ninguno se repite arriba") : mal("hay repetidos entre los dos bloques");

/* ── aviso de vacío: nunca visible si hay tarjetas ── */
const vacio = d.getElementById("empty");
vacio.classList.contains("hidden") ? ok("el aviso de vacío no estorba") : mal("el aviso de vacío está visible con el catálogo lleno");
!/data-empty-msg>\s*No encontramos/.test(fs.readFileSync(path.join(ROOT, "index.html"), "utf8"))
  ? ok("el aviso no viene escrito en el HTML (no aparece antes de tiempo)")
  : mal("el aviso sigue escrito a mano en el HTML");

/* ── categorías ── */
const cats = [...d.querySelectorAll("#catRail .cat")].map((b) => b.dataset.cat);
JSON.stringify(cats) === JSON.stringify(["todos", "ventanas", "puertas", "vitrinas", "vidrio", "felpa", "metal"])
  ? ok("seis colecciones en la barra")
  : mal("categorías: " + cats.join(", "));

d.querySelector('#catRail [data-cat="ventanas"]').click();
d.querySelectorAll("#grid .card").length === 6 ? ok("Ventanas: 6") : mal("ventanas: " + d.querySelectorAll("#grid .card").length);
d.querySelector('#catRail [data-cat="puertas"]').click();
d.querySelectorAll("#grid .card").length === 4 ? ok("Puertas: 4") : mal("puertas: " + d.querySelectorAll("#grid .card").length);

/* categoría que solo vive en el surtimiento */
d.querySelector('#catRail [data-cat="felpa"]').click();
const hayArriba = d.querySelectorAll("#grid .card").length;
const hayAbajo = d.querySelectorAll("#gridSurtido .card").length;
!vacio.classList.contains("hidden") ? ok("Felpa avisa en vez de quedar en blanco") : mal("sin aviso en Felpa");
/está en Surtimiento|en Surtimiento a su taller/i.test(vacio.textContent) ? ok("dice dónde está lo que busca") : mal("texto: " + vacio.textContent.trim());
d.querySelector("#empty [data-empty-gosurtido]").classList.contains("hidden") ? mal("falta el botón al surtimiento") : ok("ofrece «Ver el surtimiento»");
hayAbajo === 2 && hayArriba === 0 ? ok("y abajo están las 2 de felpa") : mal(`arriba ${hayArriba} / abajo ${hayAbajo}`);

/* volver a todo */
d.querySelector("#catRail .cat--all").click();
d.querySelectorAll("#grid .card").length === 15 && d.querySelectorAll("#gridSurtido .card").length === 3
  ? ok("«Todo» reconstruye los dos bloques")
  : mal("Todo roto");
vacio.classList.contains("hidden") ? ok("el aviso vuelve a esconderse") : mal("aviso pegado");

/* búsqueda */
const buscador = d.getElementById("searchInput");
buscador.value = "helicóptero";
buscador.dispatchEvent(new w.Event("input"));
!vacio.classList.contains("hidden") && /No encontramos/.test(vacio.textContent)
  ? ok("una búsqueda sin resultados sí avisa")
  : mal("búsqueda: " + vacio.textContent.trim());
buscador.value = "";
buscador.dispatchEvent(new w.Event("input"));

/* ── secciones y menú ── */
const ids = [...d.querySelectorAll("section[id], main [id]")].map((s) => s.id);
["portafolio", "surtimiento", "obras", "proceso", "nosotros"].every((x) => ids.includes(x))
  ? ok("las cinco secciones del inicio existen")
  : mal("faltan secciones");

const enlacesMenu = [...d.querySelectorAll("a[href^='#']")].map((a) => a.getAttribute("href"));
enlacesMenu.includes("#surtimiento") ? ok("Surtimiento está en el menú") : mal("Surtimiento no está en el menú");
const rotos = enlacesMenu.filter((h) => h !== "#" && h.length > 1 && !ids.includes(h.slice(1)));
rotos.length ? mal("enlaces del menú que no llevan a nada: " + rotos.join(", ")) : ok("todos los enlaces del menú apuntan a una sección real");

/* ── cifras del hero ── */
/18/.test(d.querySelector(".hero__stats").textContent) ? ok("el hero dice 18 líneas") : mal("el hero no dice 18");

/* ── logo y colores ── */
const logos = [...d.querySelectorAll("img[src*='logo-halcon']")];
logos.length === 2 ? ok("logo en encabezado y pie") : mal("logos: " + logos.length);
logos.every((l) => /logo-halcon\.png$/.test(l.getAttribute("src"))) ? ok("logo transparente en ambos") : mal("logo no transparente");

/* ── no hay piezas que puedan inyectar código ── */
const htmlIndex = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
!/\son[a-z]+="/i.test(htmlIndex) ? ok("sin manejadores onclick/onerror en el HTML") : mal("hay manejadores inline on*=");
!/javascript:/i.test(htmlIndex) ? ok("sin enlaces javascript:") : mal("hay enlaces javascript:");

fin("EL INICIO ESTÁ SANO");
