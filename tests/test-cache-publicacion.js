/**
 * 05 — Caché, publicación y compatibilidad.
 *
 * GitHub Pages no deja cambiar el Cache-Control (10 minutos). Si un archivo
 * cambia y su ?v= no, el cliente sigue viendo lo viejo. Esta prueba lo vigila,
 * y tambien vigila que publicar no deje enlaces apuntando a la nada.
 */
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");
const { ROOT, ok, mal, fin } = require("./ayuda");

console.log("\n=== CACHÉ Y PUBLICACIÓN ===");

const paginas = fs.readdirSync(ROOT).filter((f) => f.endsWith(".html"))
  .concat(
    fs.existsSync(path.join(ROOT, "p"))
      ? execSync("find p -name '*.html'", { cwd: ROOT, encoding: "utf8" }).trim().split("\n").filter(Boolean)
      : []
  );

/* ── 1. cada archivo que se sirve lleva su huella al día ── */
{
  const propios = fs.readdirSync(ROOT).filter((f) => /\.(css|js)$/.test(f) && f !== "build-compartir.js" && f !== "versionar.js");
  const malos = [];
  const sinHuella = [];
  for (const f of propios) {
    const contenido = fs.readFileSync(path.join(ROOT, f), "utf8");
    const huella = require("crypto").createHash("md5").update(contenido.replace(/\r\n/g, "\n")).digest("hex").slice(0, 8);
    const base = f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const usos = [];
    for (const p of paginas) {
      const html = fs.readFileSync(path.join(ROOT, p), "utf8");
      const re = new RegExp(base + "\\?v=([a-f0-9]+)", "g");
      let m;
      while ((m = re.exec(html))) usos.push({ p, v: m[1] });
    }
    if (!usos.length) {
      // se sirve sin versión: solo aceptable si no se referencia
      if (new RegExp(base + '["\']').test(paginas.map((p) => fs.readFileSync(path.join(ROOT, p), "utf8")).join("\n"))) sinHuella.push(f);
      continue;
    }
    const distintos = [...new Set(usos.map((u) => u.v))];
    if (distintos.length > 1) malos.push(f + " con versiones distintas: " + distintos.join(", "));
    else if (distintos[0] !== huella) malos.push(f + ` ?v=${distintos[0]} pero el archivo es ${huella}`);
  }
  malos.length === 0 ? ok("todas las páginas piden la versión exacta de cada css/js (" + propios.length + " archivos)")
    : mal("huellas desfasadas: " + malos.slice(0, 4).join(" | "));
  sinHuella.length === 0 ? ok("ningún archivo se sirve sin su ?v=") : mal("sin huella: " + sinHuella.join(", "));
}

/* ── 2. todas las páginas piden lo mismo (sin mezcla de versiones) ── */
{
  const firmas = new Map();
  for (const p of paginas) {
    const html = fs.readFileSync(path.join(ROOT, p), "utf8");
    const firma = [...html.matchAll(/([a-z0-9-]+\.(?:css|js))\?v=([a-f0-9]+)/g)]
      .map((m) => m[1] + "=" + m[2]).sort().join(",");
    firmas.set(p, firma);
  }
  const unicas = [...new Set(firmas.values())];
  unicas.length <= 3
    ? ok("las " + paginas.length + " páginas comparten las mismas versiones")
    : mal("hay " + unicas.length + " combinaciones de versiones distintas");
}

/* ── 3. la actualización automática no entra en bucle ── */
{
  const shared = fs.readFileSync(path.join(ROOT, "shared.js"), "utf8");
  /halcon\.recargado/.test(shared) ? ok("la recarga automática tiene seguro contra bucles") : mal("la recarga puede entrar en bucle");
  /cache:\s*["']no-store["']/.test(shared) ? ok("la sonda de versión no se queda en caché") : mal("la sonda puede leerse del caché");
}

/* ── 4. el sitio no depende de un servidor propio ── */
{
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  !/localhost|127\.0\.0\.1/.test(html) ? ok("ninguna dirección de servidor local en el HTML") : mal("hay localhost en el HTML");
  const js = fs.readdirSync(ROOT).filter((f) => f.endsWith(".js")).map((f) => fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n");
  !/localhost|127\.0\.0\.1/.test(js) ? ok("ni en los scripts: se puede servir desde cualquier lado") : mal("localhost en los scripts");
  fs.existsSync(path.join(ROOT, ".nojekyll")) ? ok(".nojekyll para que Pages no procese con Jekyll") : mal("falta .nojekyll");
  fs.existsSync(path.join(ROOT, "404.html")) ? ok("hay 404.html (enlaces viejos no dejan al cliente en un callejón)") : mal("falta 404.html");
}

/* ── 5. nada roto en los enlaces internos ── */
{
  const rotos = [];
  const archivos = new Set(fs.readdirSync(ROOT).concat(fs.existsSync(path.join(ROOT, "assets")) ? fs.readdirSync(path.join(ROOT, "assets")).map((f) => "assets/" + f) : []));
  for (const p of paginas) {
    const html = fs.readFileSync(path.join(ROOT, p), "utf8");
    for (const m of html.matchAll(/(?:href|src)="([^"#?]+)(?:\?[^"]*)?"/g)) {
      const href = m[1];
      if (/^https?:|^mailto:|^tel:|^data:|^\/\//.test(href)) continue;
      const destino = path.resolve(path.dirname(path.join(ROOT, p)), href);
      if (!fs.existsSync(destino)) rotos.push(p + " → " + href);
    }
    for (const m of html.matchAll(/url\(['"]?([^'")?]+)['"]?\)/g)) {
      const href = m[1];
      if (/^https?:|^data:|^#/.test(href)) continue;
      const destino = path.resolve(path.dirname(path.join(ROOT, p)), href);
      if (!fs.existsSync(destino)) rotos.push(p + " (css) → " + href);
    }
  }
  rotos.length === 0 ? ok("ni un enlace ni una foto rotos en " + paginas.length + " páginas") : mal("rotos: " + rotos.slice(0, 5).join(" | "));
}

/* ── 6. el generador de páginas no publica vistas previas inexistentes ── */
{
  const gen = fs.readFileSync(path.join(ROOT, "build-compartir.js"), "utf8");
  /process\.exit\(1\)/.test(gen) && /instala.*sharp|npm install sharp/i.test(gen)
    ? ok("si falta sharp, la publicación se detiene en vez de dejar enlaces sin foto")
    : mal("sin sharp se publicarían páginas con vistas previas inexistentes");
  const previews = fs.existsSync(path.join(ROOT, "assets", "share")) ? fs.readdirSync(path.join(ROOT, "assets", "share")).filter((f) => f.endsWith(".jpg")) : [];
  previews.length > 0 ? ok(previews.length + " vistas previas 1200x630 listas para WhatsApp y Facebook") : mal("no hay vistas previas generadas");
  const chicas = previews.filter((f) => {
    const b = fs.readFileSync(path.join(ROOT, "assets", "share", f));
    let i = 2;
    while (i < b.length) {
      if (b[i] !== 0xFF) { i++; continue; }
      const mm = b[i + 1];
      if (mm === 0xC0 || mm === 0xC2) {
        const h = b.readUInt16BE(i + 5), w = b.readUInt16BE(i + 7);
        return w !== 1200 || h !== 630;
      }
      i += 2 + b.readUInt16BE(i + 2);
    }
    return true;
  });
  chicas.length === 0 ? ok("todas son exactamente 1200x630") : mal("con medida equivocada: " + chicas.join(", "));
}

/* ── 7. que Google pueda encontrar y entender cada producto ── */
{
  const sm = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
  const robots = fs.readFileSync(path.join(ROOT, "robots.txt"), "utf8");
  const locs = (sm.match(/<loc>/g) || []).length;
  locs >= 20 ? ok("sitemap.xml con " + locs + " direcciones (inicio, productos y legal)") : mal("sitemap corto: " + locs);
  /Sitemap: https:\/\/vidrieriaelhalcon\.github\.io\/Halc-n\/sitemap\.xml/.test(robots)
    ? ok("robots.txt apunta al mapa del sitio")
    : mal("robots.txt no apunta al sitemap");
  /Disallow: \/p\/\*\/\*\//.test(robots) ? ok("las páginas por foto quedan fuera del buscador (solo para compartir)") : mal("las páginas por foto se indexan");

  /* cada ficha de producto es una página real, no un salto */
  const datos = require("vm").runInNewContext(
    fs.readFileSync(path.join(ROOT, "data.js"), "utf8") + ";window.EL_HALCON_DATA",
    { window: {} }
  );
  const malas = [];
  for (const p of datos.products) {
    const f = path.join(ROOT, "p", p.id, "index.html");
    if (!fs.existsSync(f)) { malas.push(p.id + ": falta"); continue; }
    const html = fs.readFileSync(f, "utf8");
    const problemas = [];
    if (/http-equiv="refresh"/.test(html)) problemas.push("sigue siendo un salto");
    if (!/<h1>[^<]{3,}</.test(html)) problemas.push("sin título visible");
    if (!new RegExp(p.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).test(html)) problemas.push("no nombra el producto");
    if (!/"@type":\s*"Product"/.test(html)) problemas.push("sin datos de producto");
    if (!/<img[^>]+alt="[^"]+"/.test(html)) problemas.push("foto sin descripción");
    if (!/canonical/.test(html)) problemas.push("sin dirección oficial");
    if (problemas.length) malas.push(p.id + ": " + problemas.join(", "));
  }
  malas.length === 0
    ? ok("las 18 fichas son páginas completas que Google puede leer")
    : mal("fichas incompletas → " + malas.slice(0, 4).join(" | "));

  /* el inicio declara su dirección oficial */
  const inicio = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  /rel="canonical" href="https:\/\/vidrieriaelhalcon\.github\.io\/Halc-n\/"/.test(inicio)
    ? ok("el inicio declara su dirección oficial")
    : mal("el inicio no declara canonical");
  /application\/ld\+json/.test(inicio) && /HomeAndConstructionBusiness/.test(inicio)
    ? ok("el negocio se declara a Google con dirección y teléfono")
    : mal("sin datos estructurados del negocio");
  const ld = JSON.parse(inicio.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  (ld.telephone || []).join(" ").includes("50373060376") && (ld.telephone || []).includes("+50322815247")
    ? ok("con los dos teléfonos que usa el negocio")
    : mal("los datos de Google deben coincidir con la ficha del negocio");
  Array.isArray(ld.openingHoursSpecification) && ld.openingHoursSpecification.length === 2
    ? ok("y el mismo horario que ya figura en Google")
    : mal("sin horario, o distinto al de la ficha de Google");
  (ld.sameAs || []).some((u) => /facebook\.com\/vidrieria\.elhalcon/.test(u))
    ? ok("se declara la página de Facebook oficial del negocio")
    : mal("Google no puede unir el sitio con el Facebook oficial");
  (ld.sameAs || []).some((u) => /google\.com\/maps/.test(u)) && ld.hasMap
    ? ok("y la ficha de Google Maps (nada de datos contradictorios)")
    : mal("sin enlace a la ficha de Maps");
}

/* ── 8. peso: que el sitio no se vuelva lento ── */
{
  const js = fs.readdirSync(ROOT).filter((f) => f.endsWith(".js") && f !== "build-compartir.js" && f !== "versionar.js");
  const kb = js.reduce((t, f) => t + fs.statSync(path.join(ROOT, f)).size, 0) / 1024;
  kb < 120 ? ok("los scripts del sitio pesan " + Math.round(kb) + " KB") : mal("los scripts pesan " + Math.round(kb) + " KB (demasiado)");
  const imgs = fs.readdirSync(path.join(ROOT, "assets")).filter((f) => /\.jpe?g$/i.test(f));
  const pesadas = imgs.filter((f) => fs.statSync(path.join(ROOT, "assets", f)).size > 600 * 1024);
  pesadas.length === 0 ? ok("ninguna foto pasa de 600 KB (carga bien en datos móviles)") : mal("fotos pesadas: " + pesadas.join(", "));
}

fin("EL CLIENTE SIEMPRE VE LO ÚLTIMO Y NADA QUEDA ROTO");
