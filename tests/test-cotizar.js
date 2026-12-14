/**
 * 04 — La cotización: marcar productos, el panel, el mensaje de WhatsApp.
 *
 * Reglas del negocio que no se pueden romper:
 *  · un producto → el mensaje lleva LA FOTO de la ficha
 *  · varios productos → solo texto, con un único enlace al sitio
 *  · la lista se recuerda entre páginas
 *  · el mensaje no se manda solo: lo manda el cliente
 */
const fs = require("fs");
const path = require("path");
const { ROOT, ok, mal, fin, montar } = require("./ayuda");

/** abre el panel de la cotización (el enlace se rellena al abrirlo) */
const abrirPanel = (d) => d.getElementById("hdrQuote").click();

console.log("\n=== COTIZAR ===");

/* ── uno solo ── */
{
  const { d, w } = montar("index.html");
  d.querySelector('#grid [data-pick="ventanas-francesas"]').click();
  abrirPanel(d);
  const href = d.getElementById("drawerWa").getAttribute("href");
  const texto = decodeURIComponent(href.split("text=")[1] || "");
  /^https:\/\/wa\.me\/\d+\?text=/.test(href) ? ok("el botón apunta al WhatsApp del negocio") : mal("enlace: " + href);
  /me interesa cotizar: \*Ventanas Francesas\*/.test(texto) ? ok("el mensaje ofrece cotizar ese producto") : mal("mensaje: " + texto.slice(0, 120));
  /Ventanas Francesas/.test(texto) ? ok("nombra el producto exacto") : mal("no nombra el producto");
  /\/p\/ventanas-francesas\//.test(texto) ? ok("lleva el enlace de la ficha (con su vista previa)") : mal("sin enlace de ficha: " + texto);
  !/Total: 1 producto/.test(texto) ? ok("con uno solo no sale como lista numerada") : mal("sigue saliendo como lista");
}

/* ── varios ── */
{
  const { d } = montar("index.html");
  ["ventanas-francesas", "felpa", "baquelitas", "espejos"].forEach((id) => {
    const b = d.querySelector(`[data-pick="${id}"]`);
    b.click();
  });
  abrirPanel(d);
  const texto = decodeURIComponent(d.getElementById("drawerWa").getAttribute("href").split("text=")[1] || "");
  texto.includes("1.") && texto.includes("4.") ? ok("numera los productos") : mal("sin numeración: " + texto);
  /Total: 4 productos/.test(texto) ? ok("dice cuántos son") : mal("sin total");
  const enlaces = texto.split(/\s+/).filter((t) => /^https?:\/\//.test(t));
  enlaces.length === 1 && enlaces[0] === "https://vidrieriaelhalcon.github.io/Halc-n/"
    ? ok("un solo enlace (el del sitio): el mensaje se lee limpio")
    : mal("enlaces en el mensaje: " + enlaces.join(" | "));
  !/\/p\//.test(texto) ? ok("con varios no manda enlaces por producto") : mal("manda enlaces /p/ con varios");
}

/* ── medidas y notas escritas por el cliente ── */
{
  const { d } = montar("index.html");
  d.querySelector('#grid [data-pick="ventanas-francesas"]').click();
  abrirPanel(d);
  const nota = d.querySelector("#drawerBody [data-note-for]");
  nota.value = "1.20 x 1.50 m, vidrio claro";
  nota.dispatchEvent(new d.defaultView.Event("input", { bubbles: true }));
  const texto = decodeURIComponent(d.getElementById("drawerWa").getAttribute("href").split("text=")[1] || "");
  /1\.20 x 1\.50 m/.test(texto) ? ok("lo que escribe el cliente viaja en el mensaje") : mal("se pierde la nota");
}

/* ── la lista se conserva entre páginas ── */
{
  const guardado = "halcon.quote.v1";
  const primero = montar("index.html");
  primero.d.querySelector('#gridSurtido [data-pick="felpa"]').click();
  const almacen = primero.w.localStorage.getItem(guardado);
  almacen && /felpa/.test(almacen) ? ok("la selección se guarda en el navegador") : mal("no se guarda la selección");
  const ficha = montar("producto.html", { url: "http://localhost:8000/producto.html?p=felpa", almacen: { [guardado]: almacen } });
  const marcado = ficha.d.querySelector('[data-pick="felpa"]');
  marcado && marcado.getAttribute("aria-pressed") === "true" ? ok("la ficha recuerda que ya estaba marcado") : mal("la ficha no recuerda la selección");
  ficha.d.getElementById("hdrCount").textContent === "1" ? ok("el contador del encabezado dice 1") : mal("contador: " + ficha.d.getElementById("hdrCount").textContent);
}

/* ── los cinco productos de taller también se cotizan ── */
{
  const { d, w } = montar("index.html");
  const ids = [...d.querySelectorAll("#gridSurtido .card")].map((c) => c.dataset.id);
  ids.forEach((id) => d.querySelector(`#gridSurtido [data-pick="${id}"]`).click());
  abrirPanel(d);
  const texto = decodeURIComponent(d.getElementById("drawerWa").getAttribute("href").split("text=")[1] || "");
  /Total: 3 productos/.test(texto) ? ok("los 3 de taller entran en la misma cotización") : mal("no entran los de taller");
  /baquelitas|Baquelitas/.test(texto) ? ok("las baquelitas se cotizan por su nombre") : mal("falta baquelitas");
}

/* ── nada se manda solo ── */
{
  const js = fs.readFileSync(path.join(ROOT, "quote.js"), "utf8") + fs.readFileSync(path.join(ROOT, "shared.js"), "utf8");
  !/window\.open|location\.href\s*=\s*[^;]*wa\.me/i.test(js)
    ? ok("nada se envía por su cuenta: el cliente pulsa y decide")
    : mal("el sitio abre WhatsApp solo");
  const index = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const waSueltos = (index.match(/href="https:\/\/wa\.me/g) || []).length;
  waSueltos <= 2 ? ok("WhatsApp no está en cada tarjeta (" + waSueltos + " enlaces fijos)") : mal("WhatsApp repetido " + waSueltos + " veces");
}

fin("COTIZAR FUNCIONA EN TODOS LOS PRODUCTOS");
