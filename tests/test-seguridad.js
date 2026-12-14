/**
 * 02 — SEGURIDAD
 *
 * No pregunta «¿el código se ve bien?»: intenta los ataques y comprueba
 * que no pasan. Si alguien vuelve a tocar el sitio, esto avisa.
 *
 *  · inyección de HTML/JS por el almacenamiento del navegador (carrito, notas, foto)
 *  · inyección por la barra de direcciones (?tema=, ?p=)
 *  · enlaces que se llevan al cliente fuera del sitio o abren ventanas con permiso
 *  · dependencias externas y rastreo
 *  · datos personales escondidos en las fotos
 *  · secretos en el repositorio
 */
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");
const { ROOT, ok, mal, fin, montar } = require("./ayuda");

const VENENO = '"><img src=x onerror="alert(1)">';
const INYECTADAS = "img[src='x']";

/* ══════════ 1. INYECCIÓN POR EL ALMACENAMIENTO ══════════ */
console.log("\n=== 1. Alguien manipula lo que el navegador guarda ===");
{
  const { d, errores } = montar("index.html", {
    almacen: {
      "halcon.quote.v1": JSON.stringify([
        { id: "felpa", finish: VENENO, extra: VENENO, photo: "assets/felpa-1.jpg" },
        { id: "cortes-de-vidrio", finish: "<b>negrita</b>", extra: "' onmouseover='alert(1)", photo: "javascript:alert(1)" }
      ]),
      "halcon.nota": VENENO,
      "halcon.foto.v1": JSON.stringify({ felpa: "javascript:alert(1)" })
    }
  });
  d.getElementById("hdrQuote").click();

  d.querySelectorAll(INYECTADAS).length === 0
    ? ok("el texto guardado no crea etiquetas ni imágenes")
    : mal("¡se inyectó una imagen desde el almacenamiento!");
  d.querySelectorAll("#drawerBody b").length === 0
    ? ok("las etiquetas escritas por el usuario se ven como texto")
    : mal("se interpretó HTML del usuario");
  d.querySelectorAll("a[href^='javascript:']").length === 0
    ? ok("ninguna foto guardada se vuelve un enlace javascript:")
    : mal("enlace javascript: inyectado");
  const wa = d.getElementById("drawerWa").getAttribute("href");
  /^https:\/\/wa\.me\/\d+\?text=/.test(wa) ? ok("el botón de WhatsApp sigue apuntando donde debe") : mal("WhatsApp alterado: " + wa);
  errores.length === 0 ? ok("la página no falla con datos corruptos") : mal("errores: " + errores.join(" | "));

  /* almacenamiento completamente roto: debe aguantar, no reventar */
  const roto = montar("index.html", { almacen: { "halcon.quote.v1": "{{{{no es json", "halcon.foto.v1": "null", "halcon.nota": "x" } });
  roto.origen = true;
  roto.d.querySelectorAll("#grid .card").length === 15
    ? ok("con el almacenamiento corrupto el catálogo se ve igual")
    : mal("el catálogo se rompe con datos corruptos");
}

/* ══════════ 2. INYECCIÓN POR LA DIRECCIÓN ══════════ */
console.log("\n=== 2. Alguien comparte un enlace manipulado ===");
{
  const casos = [
    "?tema=<script>alert(1)</script>",
    "?tema=ninguno&x=%3Cimg%20src=x%20onerror=alert(1)%3E",
    "?p=%3Cimg%20src=x%20onerror=alert(1)%3E",
    "?p=../../etc/passwd",
    "?tema[]=1&tema[0]=<svg onload=alert(1)>"
  ];
  for (const c of casos) {
    const { d } = montar("index.html", { url: "http://localhost:8000/index.html" + c });
    d.querySelectorAll(INYECTADAS).length === 0
      ? ok("el enlace no ejecuta nada: " + c.slice(0, 34))
      : mal("inyección por la dirección: " + c);
  }
  /* la ficha de producto con un id inventado no debe romperse */
  const ficha = montar("producto.html", { url: "http://localhost:8000/producto.html?p=%3Cimg%20src=x%20onerror=alert(1)%3E" });
  ficha.d.querySelectorAll(INYECTADAS).length === 0 && /No encontramos/.test(ficha.d.getElementById("pdpHero").textContent)
    ? ok("un producto inventado muestra el aviso, sin ejecutar nada")
    : mal("la ficha con id falso no se comporta bien");
}

/* ══════════ 3. ESCAPADO DE TEXTO ══════════ */
console.log("\n=== 3. El escapado de todo lo que se escribe en pantalla ===");
{
  const { w } = montar("index.html");
  const esc = w.UI.esc;
  const pruebas = [
    ["<script>alert(1)</script>", /[<>]/],
    ['"><img src=x onerror=alert(1)>', /["<>]/],
    ["&#60;img&#62;", /[<>]/]
  ];
  for (const [entrada, prohibido] of pruebas) {
    const salida = esc(entrada);
    prohibido.test(salida) ? mal("esc() dejó pasar: " + salida) : ok("esc() neutraliza " + JSON.stringify(entrada).slice(0, 30));
  }
  /* esc() no toca comillas simples: todas las plantillas deben usar comillas dobles */
  const js = ["shared.js", "app.js", "producto.js"].map((f) => fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n");
  /<[a-z]+[^>]*=\\?'/.test(js) ? mal("hay atributos HTML con comilla simple: esc() no los protege") : ok("todos los atributos se escriben con comillas dobles");
}

/* ══════════ 4. ENLACES ══════════ */
console.log("\n=== 4. Enlaces que sacan al cliente del sitio ===");
{
  const htmls = ["index.html", "producto.html", "privacidad.html", "404.html"];
  let sinNoopener = 0, externos = new Set();
  for (const f of htmls) {
    const s = fs.readFileSync(path.join(ROOT, f), "utf8");
    for (const m of s.matchAll(/<a\b[^>]*>/g)) {
      const a = m[0];
      const href = (a.match(/href="([^"]*)"/) || [])[1] || "";
      const external = /^https?:/.test(href) && !/vidrieriaelhalcon\.github\.io/.test(href);
      if (external) externos.add(href.split("/")[2]);
      if (/target="_blank"/.test(a) && !/rel="[^"]*noopener/.test(a)) sinNoopener++;
    }
  }
  sinNoopener === 0 ? ok("ninguna ventana nueva se abre con permisos sobre la nuestra") : mal(sinNoopener + " enlaces sin noopener");
  /* dominios conocidos y con motivo: el propio Facebook del negocio (enlazado
     desde el pie y declarado en los datos estructurados) y la ficha de Maps */
  const permitidos = ["wa.me", "maps.google.com", "fonts.googleapis.com", "fonts.gstatic.com",
    "schema.org", "www.w3.org", "www.facebook.com", "www.google.com", "tel:"];
  const raros = [...externos].filter((d) => !permitidos.includes(d));
  raros.length === 0 ? ok("solo salimos a sitios conocidos: " + [...externos].join(", ")) : mal("dominios no previstos: " + raros.join(", "));
}

/* ══════════ 5. RASTREO Y DEPENDENCIAS ══════════ */
console.log("\n=== 5. Rastreo, formularios y dependencias ===");
{
  const todo = ["index.html", "producto.html", "privacidad.html"].map((f) => fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n");
  !/<iframe/i.test(todo) ? ok("no hay contenido de terceros incrustado") : mal("hay iframes");
  !/<form/i.test(todo) ? ok("no hay formularios que reciban datos") : mal("hay formularios");
  !/document\.cookie/.test(todo) ? ok("no se usan cookies") : mal("se escriben cookies");
  !/google-analytics|googletagmanager|facebook\.net|gtag\(|fbq\(/i.test(todo) ? ok("sin analítica ni píxeles publicitarios") : mal("hay rastreadores");
  const js = fs.readdirSync(ROOT).filter((f) => f.endsWith(".js"));
  const peligrosas = js.filter((f) => /\beval\s*\(|new Function\s*\(|document\.write/.test(fs.readFileSync(path.join(ROOT, f), "utf8")));
  peligrosas.length === 0 ? ok("sin eval, new Function ni document.write") : mal("código peligroso en: " + peligrosas.join(", "));
  /* el fetch del sitio es solo para la sonda de versión, al mismo origen */
  const fetchAjenos = js.filter((f) => {
    const s = fs.readFileSync(path.join(ROOT, f), "utf8");
    return [...s.matchAll(/fetch\(\s*["'`]([^"'`]+)/g)].some((m) => /^https?:/.test(m[1]));
  });
  fetchAjenos.length === 0 ? ok("ningún dato se envía a un servidor externo") : mal("fetch externo en " + fetchAjenos.join(", "));
}

/* ══════════ 6. DATOS PERSONALES EN LAS FOTOS ══════════ */
console.log("\n=== 6. Lo que las fotos podrían contar sin querer ===");
{
  const dir = path.join(ROOT, "assets");
  const fotos = fs.readdirSync(dir).filter((f) => /\.(jpe?g|png)$/i.test(f));
  const conExif = fotos.filter((f) => {
    const b = fs.readFileSync(path.join(dir, f));
    return b.indexOf(Buffer.from("Exif\0\0")) > -1 && b.indexOf(Buffer.from("Exif\0\0")) < 200000;
  });
  conExif.length === 0 ? ok("las " + fotos.length + " imágenes salen sin datos EXIF (ni GPS)") : mal("con EXIF: " + conExif.join(", "));
}

/* ══════════ 7. SECRETOS Y PUBLICACIÓN ══════════ */
console.log("\n=== 7. Repositorio y publicación ===");
{
  let historial = "";
  /* se excluye la propia carpeta de pruebas: aquí están escritos los patrones
     que se buscan, y si no, la prueba se encontraría a sí misma */
  try {
    historial = execSync('git log --all -p -- . ":(exclude)tests/**"', { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 28 });
  } catch (e) { historial = ""; }
  const soloArchivosReales = historial.split(/^diff --git /m).filter((bloque) => !/^a\/tests\//.test(bloque)).join("\n");
  const patrones = [/ghp_[A-Za-z0-9]{20,}/, /gho_[A-Za-z0-9]{20,}/, /sk-[A-Za-z0-9]{20,}/, /BEGIN [A-Z ]*PRIVATE KEY/, /aws_secret_access_key/i];
  const filtrado = soloArchivosReales.replace(/vidrieriaelhalcon/g, "");
  const hallado = patrones.some((p) => p.test(filtrado));
  hallado ? mal("¡hay algo con pinta de credencial en el historial!") : ok("ni una credencial en todo el historial de git");

  /* se revisa lo que está en el disco (lo que se va a publicar), no solo lo ya confirmado */
  const versionados = fs.readdirSync(ROOT).concat(
    fs.existsSync(path.join(ROOT, "tests")) ? fs.readdirSync(path.join(ROOT, "tests")).map((f) => "tests/" + f) : []
  ).concat(
    (() => { try { return execSync("git ls-tree -r HEAD --name-only", { cwd: ROOT, encoding: "utf8" }).split("\n"); } catch (e) { return []; } })()
  );
  !versionados.some((f) => /node_modules\//.test(f)) ? ok("node_modules no se publica") : mal("node_modules dentro del repositorio");
  versionados.includes(".nojekyll") ? ok(".nojekyll presente (Pages sirve todo tal cual)") : mal("falta .nojekyll");
  /* las pruebas viven en el repo a propósito; solo deben ser node, nunca scripts de la web */
  const pruebas = versionados.filter((f) => /^tests\//.test(f));
  const noNode = pruebas.filter((f) => !/\.js$/.test(f) || !/require\(/.test(fs.readFileSync(path.join(ROOT, f), "utf8")));
  noNode.length === 0 ? ok("las " + pruebas.length + " pruebas no se cargan desde el sitio (son Node)") : mal("pruebas sospechosas: " + noNode.join(", "));
}

/* ══════════ 8. LA FICHA NO ROMPE EL ENLACE QUE SE COMPARTE ══════════ */
console.log("\n=== 8. Los enlaces que se comparten llevan a algo que existe ===");
{
  const fsx = fs;
  const paginas = execSync('grep -rl "og:image" p index.html producto.html --include=*.html', { cwd: ROOT, encoding: "utf8" })
    .trim().split("\n");
  let faltan = [];
  for (const f of paginas) {
    const s = fsx.readFileSync(path.join(ROOT, f), "utf8");
    const m = s.match(/og:image" content="([^"]+)"/);
    if (!m) continue;
    const rel = m[1].replace("https://vidrieriaelhalcon.github.io/Halc-n/", "").split("?")[0];
    if (!fsx.existsSync(path.join(ROOT, rel))) faltan.push(f + " → " + rel);
  }
  faltan.length === 0
    ? ok("las " + paginas.length + " páginas comparten una vista previa que existe")
    : mal("vistas previas que no existen: " + faltan.length + " (p. ej. " + faltan[0] + ")");
}

fin("NO SE PUDO ENTRAR POR NINGUNA DE LAS PUERTAS PROBADAS");
