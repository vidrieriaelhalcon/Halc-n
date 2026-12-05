/**
 * Vidriería El Halcón — Decoración de temporada
 * ═══════════════════════════════════════════════════════════
 *  QUÉ HACE
 *    1 · guirnalda de pino con luces, sobre el header
 *    2 · nieve cayendo por toda la página
 *    3 · orlas doradas entre secciones (las dibuja el CSS)
 *    4 · rama con esferas en el hero
 *    5 · luces en el pie (las dibuja el CSS)
 *
 *  La guirnalda y la rama se dibujan con SVG: la curva y las hojas se
 *  recalculan solas con el ancho de la pantalla, así que no se deforman
 *  ni se salen en celular.
 *
 *  CÓMO QUITARLO
 *    1 · Rápido, sin tocar archivos:  agregar ?tema=ninguno al enlace
 *    2 · Una línea:  poner enabled: false aquí abajo
 *    3 · Limpio:  borrar decoracion.js, decoracion.css y las 4 líneas
 *       que los llaman en index.html y producto.html
 * ═══════════════════════════════════════════════════════════
 */
(function () {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";

  var opciones = {
    enabled: true,        // ← false y desaparece todo
    theme: "navidad",     // "navidad" | "luces" | "nieve"
    guirnalda: true,      // pino con luces sobre el header
    nieve: true,          // copos por toda la página
    rincon: true,         // rama con esferas en el hero
    orlas: true,          // filo dorado entre secciones
    copos: 26,            // cuántos copos (18 en celular)
    luces: 22             // cuántos foquitos tiene la guirnalda
  };

  /* el enlace puede mandar: ?tema=nieve · ?tema=luces · ?tema=ninguno */
  try {
    var q = new URLSearchParams(window.location.search).get("tema");
    if (q === "ninguno" || q === "off" || q === "no") return;
    if (q) opciones.theme = q;
  } catch (e) {}

  if (!opciones.enabled) return;

  var quieto = false;
  /* navegadores viejos o pruebas sin DOM completo: se asume escritorio */
  function coincide(consulta) {
    try { return window.matchMedia(consulta).matches; } catch (e) { return false; }
  }
  quieto = coincide("(prefers-reduced-motion: reduce)");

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
  function svg(tag, attrs, padre) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) if (Object.prototype.hasOwnProperty.call(attrs, k)) n.setAttribute(k, attrs[k]);
    if (padre) padre.appendChild(n);
    return n;
  }

  /* ══════════ 1. GUIRNALDA ══════════
     Va ANTES del header, en el flujo del documento: ocupa su franja y
     empuja el contenido. Fondo negro igual al header, así se lee como
     una sola pieza y no como algo pegado encima.
     La curva se calcula en un viewBox que siempre mide 100 de ancho:
     las hojas se reparten por porcentaje, no por píxeles, y no se
     rompen al achicarse la pantalla. */
  if (opciones.guirnalda) {
    var cabecera = document.querySelector("header.hdr") || document.querySelector("header");
    if (cabecera && cabecera.parentNode) {
      var g = crear("div", "hl-deco__guirnalda");
      cabecera.parentNode.insertBefore(g, cabecera);

      /* el alto real de la franja: 60px escritorio / 44px celular */
      var altoFranja = coincide("(max-width:640px)") ? 44 : 60;

      var lienzo = svg("svg", {
        viewBox: "0 0 100 " + altoFranja,
        preserveAspectRatio: "none",
        focusable: "false"
      }, g);

      /* defs: el degradado de la cuerda y las agujas */
      var defs = svg("defs", {}, lienzo);
      var pino = svg("linearGradient", { id: "hl-pino", x1: "0", y1: "0", x2: "0", y2: "1" }, defs);
      svg("stop", { offset: "0", "stop-color": "#3f8a5b" }, pino);
      svg("stop", { offset: "1", "stop-color": "#1d4630" }, pino);

      /* la curva: baja en el centro y vuelve a subir a los lados */
      var cuerpo = Math.round(altoFranja * 0.36);
      var hondo = Math.round(altoFranja * 0.52);
      var d = "M0 " + cuerpo +
              " Q50 " + hondo + " 100 " + cuerpo;
      svg("path", {
        d: d, fill: "none", stroke: "#14361f",
        "stroke-width": 2.4, "stroke-linecap": "round", opacity: ".85"
      }, lienzo);
      svg("path", {
        d: d, fill: "none", stroke: "url(#hl-pino)",
        "stroke-width": 1.5, "stroke-linecap": "round"
      }, lienzo);

      /* agujas de pino: pequeños óvalos a lo largo de la curva */
      var agujas = 46;
      for (var a = 0; a < agujas; a++) {
        var t = a / (agujas - 1);
        /* punto sobre la curva cuadrática de Bézier */
        var y = Math.pow(1 - t, 2) * cuerpo + 2 * (1 - t) * t * hondo + t * t * cuerpo;
        var x = t * 100;
        var giro = (a % 2 ? 1 : -1) * (18 + (a % 5) * 6);
        svg("ellipse", {
          cx: x.toFixed(2), cy: (y + (a % 2 ? 1.6 : -1.4)).toFixed(2),
          rx: (1.5 + (a % 3) * 0.5).toFixed(2), ry: (0.7 + (a % 2) * 0.35).toFixed(2),
          fill: a % 3 === 0 ? "#4f9c6a" : "url(#hl-pino)",
          transform: "rotate(" + giro + " " + x.toFixed(2) + " " + y.toFixed(2) + ")",
          opacity: (0.55 + (a % 4) * 0.1).toFixed(2)
        }, lienzo);
      }

      /* los foquitos, colgando de la curva. Van en HTML para poder
         animarlos con CSS; su posición sale de la misma curva. */
      var n = opciones.luces;
      for (var i = 0; i < n; i++) {
        var ti = i / (n - 1);
        var yi = Math.pow(1 - ti, 2) * cuerpo + 2 * (1 - ti) * ti * hondo + ti * ti * cuerpo;
        var f = crear("i", "", g);
        /* de 1.6% a 98.4%: el primero y el último quedan completos dentro,
           sin que el borde de la pantalla les corte la mitad */
        f.style.left = (1.6 + ti * 96.8).toFixed(3) + "%";
        f.style.top = (yi + 4).toFixed(2) + "px";
        f.dataset.color = String(i % 4);
      }
    }
  }

  /* ══════════ 2. NIEVE EN TODA LA PÁGINA ══════════
     Capa fija, sin capturar clics (`pointer-events:none`), con copos
     lentos y pequeños: se ve caer por encima de todo sin estorbar. */
  if (opciones.nieve && !quieto) {
    var capaNieve = crear("div", "hl-deco__nieve");
    document.body.appendChild(capaNieve);
    var cuantos = opciones.copos;
    if (coincide("(max-width:640px)")) cuantos = 18;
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

  /* ══════════ 3. RAMA CON ESFERAS EN EL HERO ══════════
     Dos ramas de pino dibujadas con SVG (se ven como hojas de verdad,
     no como manchas borrosas) y esferas doradas apoyadas encima. */
  var hero = document.querySelector(".hero");
  if (hero && opciones.rincon) {
    var rincon = crear("div", "hl-deco__rincon", hero);

    var rama = svg("svg", { viewBox: "0 0 200 150", focusable: "false" }, rincon);
    function hoja(x, y, largo, ancho, giro, op) {
      svg("ellipse", {
        cx: x, cy: y, rx: largo, ry: ancho,
        fill: "url(#hl-rama)",
        transform: "rotate(" + giro + " " + x + " " + y + ")",
        opacity: op
      }, rama);
    }
    var defsR = svg("defs", {}, rama);
    var grad = svg("linearGradient", { id: "hl-rama", x1: "0", y1: "0", x2: "1", y2: "1" }, defsR);
    svg("stop", { offset: "0", "stop-color": "#4f9c6a" }, grad);
    svg("stop", { offset: "1", "stop-color": "#16371f" }, grad);

    /* tres ramas que salen de la esquina inferior derecha */
    var ramasDatos = [
      { x: 196, y: 142, largo: 74, giro: -28, hojas: 9 },
      { x: 198, y: 118, largo: 52, giro: -52, hojas: 7 },
      { x: 176, y: 148, largo: 46, giro: -8, hojas: 6 }
    ];
    ramasDatos.forEach(function (r, idx) {
      var rad = (r.giro * Math.PI) / 180;
      var x2 = r.x + Math.cos(rad) * r.largo;
      var y2 = r.y + Math.sin(rad) * r.largo;
      svg("line", {
        x1: r.x, y1: r.y, x2: x2, y2: y2,
        stroke: "#2a5637", "stroke-width": 1.6, "stroke-linecap": "round"
      }, rama);
      for (var h = 0; h < r.hojas; h++) {
        var p = h / (r.hojas - 1);
        var hx = r.x + (x2 - r.x) * p;
        var hy = r.y + (y2 - r.y) * p;
        var lado = h % 2 ? 1 : -1;
        hoja(hx, hy, 11 - p * 4, 3.6 - p * 1.2, r.giro + lado * 34, 0.85 - p * 0.25);
        hoja(hx, hy + 1.5, 9 - p * 3.5, 3 - p, r.giro - lado * 30, 0.7 - p * 0.2);
      }
    });

    /* esferas doradas apoyadas en las ramas */
    for (var k = 0; k < 4; k++) crear("i", "", rincon);
  }

  /* ══════════ 4. ORLAS ENTRE SECCIONES ══════════
     Las dibuja el CSS (`.hl-deco .section::before/::after`); aquí solo
     se deja la opción de apagarlas. */
  if (!opciones.orlas) root.classList.add("hl-deco--sin-orlas");
})();
