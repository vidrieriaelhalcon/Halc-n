/**
 * Vidriería El Halcón — Decoración de temporada
 *
 * ═══════════════════════════════════════════════════════════
 *  QUÉ ES
 *  Un adorno que se agrega ENCIMA del sitio, sin tocarlo. No modifica
 *  tarjetas, fichas, cotización ni nada que funcione: solo añade su propia
 *  capa, con clases que empiezan en `hl-`, para que nunca choque con el CSS
 *  del sitio.
 *
 *  CÓMO QUITARLO
 *    Opción 1 · Rápido (sin tocar archivos):
 *        Pon `enabled: false` en la línea de abajo.
 *    Opción 2 · Limpio:
 *        Borra este archivo y las dos líneas <link> y <script>
 *        que lo llaman en index.html y producto.html.
 *
 *  CÓMO PONER OTRA DECORACIÓN (ej. Semana Santa, fin de año)
 *    Duplica este archivo, cámbiale los colores y figuras, y apunta
 *    `theme: "otra"` al nuevo. No hay que tocar el resto del sitio.
 *
 *  CAMBIAR EL TEMA SIN EDITAR NADA
 *    En el enlace:  ?tema=nieve   ·  ?tema=luces  ·  ?tema=ninguno
 * ═══════════════════════════════════════════════════════════
 */
(function () {
  "use strict";

  var opciones = {
    enabled: true,          // ← false y desaparece todo
    theme: "navidad",       // "navidad" | "luces" | "nieve"
    guirnalda: true,        // línea de foquitos arriba del header
    copos: true,            // copos de nieve cayendo
    ramas: true,            // ramas de pino en las esquinas
    intensidad: "suave"     // "suave" | "media"
  };

  /* ── el enlace puede sobreescribir el tema: ?tema=nieve ── */
  try {
    var q = new URLSearchParams(window.location.search).get("tema");
    if (q === "ninguno" || q === "off") return;
    if (q) opciones.theme = q;
  } catch (e) {}

  if (!opciones.enabled) return;

  /* ── a quién le gusta el movimiento apagado, no ve copos ── */
  var sinMovimiento = false;
  try {
    sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) {}

  /* ── 1. la clase que enciende los estilos ── */
  var root = document.documentElement;
  root.classList.add("hl-deco", "hl-deco--" + opciones.theme);
  if (opciones.intensidad === "media") root.classList.add("hl-deco--media");
  if (sinMovimiento) root.classList.add("hl-deco--quieto");

  function capa(nombre) {
    var d = document.createElement("div");
    d.className = "hl-deco__" + nombre;
    d.setAttribute("aria-hidden", "true");
    document.body.appendChild(d);
    return d;
  }

  /* ── 2. guirnalda de foquitos sobre la barra superior ── */
  if (opciones.guirnalda) {
    var g = capa("guirnalda");
    var luces = 26;
    for (var i = 0; i < luces; i++) {
      var foco = document.createElement("i");
      foco.style.left = (i * (100 / (luces - 1))) + "%";
      foco.style.animationDelay = (i * 0.16) + "s";
      /* tres colores que se repiten: rojo, oro y cálido */
      foco.dataset.color = String(i % 3);
      g.appendChild(foco);
    }
  }

  /* ── 3. copos de nieve ── */
  if (opciones.copos && !sinMovimiento) {
    var c = capa("copos");
    var cuantos = opciones.intensidad === "media" ? 34 : 18;
    for (var j = 0; j < cuantos; j++) {
      var copo = document.createElement("b");
      var tam = 3 + Math.random() * 5;
      copo.style.left = (Math.random() * 100) + "%";
      copo.style.width = copo.style.height = tam.toFixed(1) + "px";
      copo.style.animationDuration = (9 + Math.random() * 12).toFixed(1) + "s";
      copo.style.animationDelay = (-Math.random() * 20).toFixed(1) + "s";
      copo.style.opacity = (0.35 + Math.random() * 0.5).toFixed(2);
      c.appendChild(copo);
    }
  }

  /* ── 4. ramas de pino en las esquinas ── */
  if (opciones.ramas) {
    var r = capa("ramas");
    r.innerHTML =
      '<span class="hl-deco__rama hl-deco__rama--izq"></span>' +
      '<span class="hl-deco__rama hl-deco__rama--der"></span>';
  }
})();
