/**
 * Vidriería El Halcón — Decoración de temporada
 *
 * ═══════════════════════════════════════════════════════════
 *  PRINCIPIO: no tapa nada.
 *  Cada adorno ocupa su propio espacio:
 *     · cinta  → entra ANTES del header y lo empuja hacia abajo
 *     · copos  → solo dentro del hero, que ya es una foto con velo
 *     · rincón → rama en la esquina del hero, sin texto debajo
 *     · cierre → franja después del footer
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
    cinta: true,          // banda superior con luces
    copos: true,          // nieve dentro del hero
    rincon: true,         // rama con esferas en el hero
    cierre: true,         // franja de cierre tras el pie
    frase: "Felices fiestas · Vidriería El Halcón"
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
  if (opciones.cinta) {
    var cabecera = document.querySelector("header.hdr") || document.querySelector("header");
    if (cabecera && cabecera.parentNode) {
      var cinta = crear("div", "hl-deco__cinta");
      var focos = 28;
      for (var i = 0; i < focos; i++) {
        var f = crear("i", "", cinta);
        f.style.left = (i * (100 / (focos - 1))).toFixed(2) + "%";
        f.style.animationDelay = (i * 0.13).toFixed(2) + "s";
        f.dataset.color = String(i % 3);
      }
      cabecera.parentNode.insertBefore(cinta, cabecera);
    }
  }

  /* ══════════ 2 y 3. COPOS Y RAMA ══════════
     Solo dentro del hero. Ahí el fondo ya es una foto con velo oscuro
     y el texto lleva sombra propia, así que no se tapa nada legible. */
  var hero = document.querySelector(".hero");

  if (hero && opciones.copos && !quieto) {
    var nieve = crear("div", "hl-deco__copos", hero);
    var cuantos = 16;
    /* menos copos en celular */
    try { if (window.matchMedia("(max-width:640px)").matches) cuantos = 10; } catch (e) {}
    for (var j = 0; j < cuantos; j++) {
      var copo = crear("b", "", nieve);
      var tam = 3 + Math.random() * 4;
      copo.style.left = (Math.random() * 100).toFixed(2) + "%";
      copo.style.setProperty("--tam", tam.toFixed(1) + "px");
      copo.style.setProperty("--alto", (70 + Math.random() * 40).toFixed(0) + "%");
      copo.style.animationDuration = (14 + Math.random() * 14).toFixed(1) + "s";
      copo.style.animationDelay = (-Math.random() * 24).toFixed(1) + "s";
      copo.style.opacity = (0.25 + Math.random() * 0.45).toFixed(2);
    }
  }

  if (hero && opciones.rincon) {
    var rincon = crear("div", "hl-deco__rincon", hero);
    crear("i", "", rincon);
    crear("i", "", rincon);
    crear("i", "", rincon);
  }

  /* ══════════ 4. FRANJA DE CIERRE ══════════
     Va después del footer: cierra la página, no se superpone. */
  if (opciones.cierre) {
    var pie = document.querySelector("footer.ftr") || document.querySelector("footer");
    var fin = crear("div", "hl-deco__cierre");
    var txt = document.createElement("span");
    txt.textContent = opciones.frase;
    fin.appendChild(crear("b"));
    fin.appendChild(txt);
    fin.appendChild(crear("b"));
    fin.setAttribute("aria-hidden", "false");
    if (pie && pie.parentNode) pie.parentNode.insertBefore(fin, pie.nextSibling);
    else document.body.appendChild(fin);
  }
})();
