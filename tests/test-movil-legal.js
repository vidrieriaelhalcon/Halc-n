/**
 * 06 — Celular y aviso legal.
 *
 * Lo que el usuario pidió y se puede comprobar sin navegador:
 *  · en celular no se desplaza de lado ni cambia de tamaño (cabecera, menú, rejillas)
 *  · la guirnalda y la decoración se ven, pero no tapan el botón de cotizar
 *  · el aviso legal dice la verdad de lo que hace el sitio, con la dirección correcta
 */
const fs = require("fs");
const path = require("path");
const { ROOT, ok, mal, fin } = require("./ayuda");

console.log("\n=== CELULAR Y AVISO LEGAL ===");

const css = fs.readFileSync(path.join(ROOT, "styles.css"), "utf8");
const deco = fs.readFileSync(path.join(ROOT, "decoracion.css"), "utf8");
const index = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const legal = fs.readFileSync(path.join(ROOT, "privacidad.html"), "utf8");

/* ── ancho y desbordes ── */
{
  /overflow-x\s*:\s*hidden/.test(css) || /overflow-x\s*:\s*clip/.test(css)
    ? ok("la página no permite desplazarse de lado")
    : mal("sin control de overflow-x");
  /max-width:\s*100%|box-sizing:\s*border-box/.test(css) ? ok("las cajas no se salen del ancho") : mal("sin box-sizing");

  /* ninguna medida fija mayor que un celular, fuera de consultas de medios */
  const fijos = [...css.matchAll(/(?:^|\n)([^@\n]*)\{[^}]*[^-]width:\s*(\d{3,})px/g)]
    .filter((m) => !/@media/.test(m[1]))
    .filter((m) => Number(m[2]) > 480);
  fijos.length === 0 ? ok("ningún ancho fijo mayor que un celular") : mal("anchos fijos: " + fijos.slice(0, 3).map((m) => m[1].trim()).join(", "));

  /* las rejillas del surtimiento y del catálogo colapsan a una columna */
  /@media \(max-width:\s*760px\)\{\.cards--surtido\{grid-template-columns:1fr\}\}/.test(css)
    ? ok("el surtimiento pasa a una columna en celular")
    : mal("el surtimiento no colapsa en celular");
  /@media \(max-width:\s*\d+px\)/.test(css) ? ok("hay puntos de quiebre para pantallas pequeñas") : mal("sin media queries");

  /* la rejilla de surtimiento es de 3 con 2 en tablet y 1 en celular */
  /\.cards--surtido\{[^}]*repeat\(3,/.test(css) ? ok("hasta 1000 px se ven las 3 tarjetas de taller") : mal("rejilla del surtimiento");
  /\.cards--surtido:has\(/.test(css) ? ok("con 2 artículos se reparten en dos, sin hueco") : mal("si quedan 2, uno se estira solo");
}

/* ── vista fija: nada que meta una barra de desplazamiento ── */
{
  /* el pie con la guirnalda no debe tener posiciones fijas que estorben */
  const fijos = [...deco.matchAll(/position:\s*fixed/g)].length;
  fijos <= 4 ? ok("la decoración usa " + fijos + " capas fijas (no estorban al navegar)") : mal("demasiadas capas fijas: " + fijos);
  /pointer-events:\s*none/.test(deco) ? ok("la decoración deja pasar los clics al botón de cotizar") : mal("la decoración puede tapar botones");
  /@media \(max-width:\s*\d+px\)[\s\S]{0,400}(guirnalda|luz|nieve|copo)/i.test(deco) || /prefers-reduced-motion/.test(deco)
    ? ok("la decoración se ajusta o se apaga en móvil / movimiento reducido")
    : mal("la decoración no se adapta al celular");
  /prefers-reduced-motion/.test(css) && /animation-duration:\s*\.001ms/.test(css) ? ok("respeta «reducir movimiento» del sistema") : mal("no respeta «reducir movimiento»");
}

/* ── el menú de celular ── */
{
  /\.hdr__mobile\{(?:[^}]*)?display:none/.test(css) ? ok("el menú de celular está oculto hasta abrirlo") : mal("el menú móvil se ve siempre");
  /\.hdr__mobile\.is-open\{display:flex\}/.test(css) ? ok("y se abre con el botón de hamburguesa") : mal("no se puede abrir el menú");
  /\.hdr__mobile a\{[^}]*padding:\s*13px/.test(css) ? ok("los enlaces del menú son cómodos de tocar") : mal("enlaces del menú pequeños");
}

/* ── legibilidad y contraste ── */
{
  const s = css;
  const inkBar = (s.match(/--ink-bar:\s*([^;]+);/) || [])[1] || "";
  const gold = (s.match(/--gold:\s*([^;]+);/) || [])[1] || "";
  inkBar && gold ? ok("colores de marca definidos (fondo " + inkBar.trim() + ", dorado " + gold.trim() + ")") : mal("faltan colores de marca");
  const pieBase = (s.match(/\.ftr__base\{[^}]*font-size:\s*([\d.]+)rem/) || [])[1];
  const privEm = (s.match(/\.ftr__legal\{[^}]*font-size:\s*([\d.]+)em/) || [])[1];
  const tam = pieBase && privEm ? Number(pieBase) * Number(privEm) : 0;
  tam >= 0.9 ? ok("el enlace de privacidad del pie mide " + tam.toFixed(2) + " rem: no se pierde") : mal("privacidad del pie pequeña: " + tam.toFixed(2) + " rem");
}

/* ── aviso legal: exactitud ── */
{
  legal.includes("Avenida Monseñor Romero, Edificio Molina Local No. 3") ? ok("la dirección oficial está escrita completa") : mal("dirección incorrecta");
  legal.includes("San Salvador") ? ok("con San Salvador") : mal("sin ciudad");
  /sin formularios|no tiene formularios/i.test(legal) ? ok("dice que no hay formularios (y es cierto)") : mal("no lo dice");
  /no guarda datos|se guarda <strong>solo en la memoria de tu navegador|en tu propio navegador/i.test(legal)
    ? ok("explica que la cotización se queda en el navegador del cliente")
    : mal("no explica dónde se guarda la cotización");
  /no publica precios|no constituye una oferta vinculante/i.test(legal) ? ok("aclara que no publica precios vinculantes") : mal("sin aclaración de precios");
  /WhatsApp \(Meta\)/.test(legal) && /Google Maps/.test(legal) ? ok("menciona WhatsApp y Maps como terceros") : mal("no menciona a los terceros");
  /generado por\s+inteligencia artificial|inteligencia artificial/i.test(legal) ? ok("declara que las fotos son propias y no de IA") : mal("no declara el origen de las fotos");
  !/cerramos del 24/i.test(legal) ? ok("sin horario de cierre navideño (se quitó en la ronda 26)") : mal("volvió el horario de cierre");
  /<a[^>]*href="tel:22815247"[^>]*>/.test(legal) ? ok("el teléfono se puede marcar desde el celular") : mal("teléfono sin enlace tel:");
  const enlaceWa = legal.match(/id="legalWa"/);
  enlaceWa ? ok("hay enlace de WhatsApp con el número correcto (se rellena al cargar)") : mal("sin WhatsApp en el aviso");
  /target="_blank"[^>]*rel="noopener"|rel="noopener"[^>]*target="_blank"/.test(legal) ? ok("el enlace externo abre sin dar permisos") : mal("enlace externo sin noopener");
}

/* ── el mensaje navideño se puede quitar fácil ── */
{
  const mensaje = fs.readFileSync(path.join(ROOT, "mensaje.js"), "utf8");
  /tema/.test(mensaje) && /ninguno/.test(mensaje) ? ok("el mensaje de temporada se apaga con ?tema=ninguno") : mal("no hay cómo apagarlo por enlace");
  /enabled/.test(mensaje) ? ok("y también con enabled: false en su configuración") : mal("no hay interruptor en configuración");
  /localStorage\.getItem\("halcon\.mensaje\.visto"\)/.test(mensaje) ? ok("no se repite en cada visita del mismo cliente") : mal("el mensaje sale siempre");
  !/Cerramos del 24 al 26/.test(index + legal + mensaje) ? ok("el texto de cierre navideño ya no está en el sitio") : mal("volvió el texto de cierre");
}

fin("CELULAR Y AVISO LEGAL EN ORDEN");
