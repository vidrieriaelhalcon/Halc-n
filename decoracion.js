/**
 * Vidriería El Halcón — Decoración de temporada
 *
 * ═══════════════════════════════════════════════════════════
 *  PRINCIPIO: no tapa nada.
 *  Cada adorno ocupa su propio espacio:
 *     · guirnalda → franja curva con luces sobre el header
 *     · nieve     → copos lentos por toda la ventana
 *     · rincón    → rama con esferas en el hero
 *     · orlas     → filo dorado entre secciones
 *  La decoración no se coloca encima de ninguna foto de producto.
 *
 *  CÓMO QUITARLO
 *    1 · Rápido, sin tocar archivos:  agregar ?tema=ninguno al enlace
 *    2 · Una línea:  poner enabled: false aquí abajo
 *    3 · Limpio:  borrar decoracion.js, decoracion.css y las 4 líneas
 *       que los llaman en index.html y producto.html
 *
 *  OTRA DECORACIÓN (Semana Santa, fin de año)
 *    Duplicar este archivo con otras figuras y colores. El sitio no
 *    se entera: nada fuera de decoracion.* lo menciona.
 * ═══════════════════════════════════════════════════════════
 */
(function () {
  "use strict";

  var opciones = {
    enabled: true,        // ← false y desaparece todo
    theme: "navidad",     // "navidad" | "luces" | "nieve"
    guirnalda: true,      // franja curva con luces sobre el header
    nieve: true,          // copos cayendo por toda la página
    rincon: true,         // rama con esferas en el hero
    orlas: true,          // filo dorado entre secciones
    copos: 26             // cuántos copos (18 en celular)
  };

  /* el enlace puede mandar: ?tema=nieve · ?tema=luces · ?tema=ninguno */
  try {
    var q = new URLSearchParams(window.location.search).get("tema");
    if (q === "ninguno" || q === "off" || q === "no") return;
    if (q) opciones.theme = q;
  } catch (e) {}

  if (!opciones.enabled) return;

  var quieto = false;
  try { quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  var root = document.documentElement;
  root.classList.add("hl-deco", "hl-deco--" + opciones.theme);
  if (quieto) root.classList.add("hl-deco--quieto");

  /* ── utilidades ── */
  function crear(tag, clase, padre) {
    var n = document.createElement(tag);
    if (clase) n.className = clase;
    n.setAttribute("aria-hidden", "true");
    if (padre) padre.appendChild(n);
    return n;
  }

  /* ══════════ 1. CINTA SUPERIOR ══════════
     Se inserta ANTES del header en el flujo normal del documento:
     ocupa su propia franja y empuja el contenido, no lo tapa. */
  if (opciones.guirnalda) {
    var cabecera = document.querySelector("header.hdr") || document.querySelector("header");
    if (cabecera && cabecera.parentNode) {
      var g = crear("div", "hl-deco__guirnalda");
      var focos = 30;
      for (var i = 0; i < focos; i++) {
        var f = crear("i", "", g);
        var t = i / (focos - 1);              /* de 0 a 1 a lo ancho */
        var curva = Math.sin(t * Math.PI);    /* la curva que se hunde */
        f.style.left = (t * 100).toFixed(2) + "%";
        f.style.top = (15 + curva * 24).toFixed(1) + "px";
        f.style.animationDelay = (i * 0.11).toFixed(2) + "s";
        f.dataset.color = String(i % 4);
      }
      cabecera.parentNode.insertBefore(g, cabecera);
    }
  }

  /* ══════════ 2 y 3. COPOS Y RAMA ══════════
     Solo dentro del hero. Ahí el fondo ya es una foto con velo oscuro
     y el texto lleva sombra propia, así que no se tapa nada legible. */
  var hero = document.querySelector(".hero");

  if (opciones.nieve && !quieto) {
    var capaNieve = crear("div", "hl-deco__nieve");
    document.body.appendChild(capaNieve);
    var cuantos = opciones.copos;
    try { if (window.matchMedia("(max-width:640px)").matches) cuantos = 18; } catch (e) {}
    for (var j = 0; j < cuantos; j++) {
      var copo = crear("b", "", capaNieve);
      var tam = 2.5 + Math.random() * 4.5;
      copo.style.left = (Math.random() * 100).toFixed(2) + "%";
      copo.style.setProperty("--tam", tam.toFixed(1) + "px");
      copo.style.setProperty("--deriva", (Math.random() * 60 - 30).toFixed(0) + "px");
      copo.style.animationDuration = (16 + Math.random() * 16).toFixed(1) + "s";
      copo.style.animationDelay = (-Math.random() * 30).toFixed(1) + "s";
      copo.style.opacity = (0.22 + Math.random() * 0.42).toFixed(2);
    }
  }

  if (hero && opciones.rincon) {
    var rincon = crear("div", "hl-deco__rincon", hero);
    for (var k = 0; k < 4; k++) crear("i", "", rincon);
  }

  /* ══════════ 4. FRANJA DE CIERRE ══════════
     Va después del footer: cierra la página, no se superpone. */
  /* las orlas viven en el CSS; aquí solo se deja la opción de apagarlas */
  if (!opciones.orlas) root.classList.add("hl-deco--sin-orlas");
})();
