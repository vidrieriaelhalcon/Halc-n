/**
 * Vidriería El Halcón — Mensaje de temporada
 * ═══════════════════════════════════════════════════════════
 *  Una tarjeta de felicitación para los clientes y los vidrieros.
 *
 *  QUITARLO CUANDO PASEN LAS FIESTAS
 *    1 · Lo más rápido, sin tocar archivos:
 *         agregar ?tema=ninguno al enlace del sitio
 *    2 · Una línea:  poner enabled: false aquí abajo
 *    3 · Limpio:  borrar mensaje.js, mensaje.css y las 4 líneas que
 *       los llaman (2 en index.html y 2 en producto.html)
 *
 *  El resto del sitio no sabe que existe: todo se encierra en
 *  clases `hl-mensaje*` y no toca nada más.
 * ═══════════════════════════════════════════════════════════
 */
(function () {
  "use strict";

  var opciones = {
    enabled: true,          // ← false y desaparece
    /* aparece UNA sola vez por persona: si la cierra, no vuelve nunca.
       (antes volvía en cada sesión, y eso era lo molesto) */
    unaVez: true,
    /* el mismo apagador que la decoración: ?tema=ninguno lo quita todo */
    respetarTema: true
  };

  var texto = {
    titulo: "Felices fiestas",
    parrafo:
      "Gracias por un año más. A los clientes que nos abrieron la puerta de su casa " +
      "y a los vidrieros y colegas del rubro con quienes compartimos taller: " +
      "que tengan una Navidad tranquila y un año nuevo con trabajo y salud.",
    firma: "Vidriería El Halcón · desde 1999"
  };

  /* ── apagadores ── */
  try {
    var q = new URLSearchParams(window.location.search).get("tema");
    if (opciones.respetarTema && (q === "ninguno" || q === "off" || q === "no")) return;
    /* fuera de temporada se apaga solo: diciembre y la primera semana de enero */
    var hoy = new Date();
    var mes = hoy.getMonth(); /* 11 = diciembre, 0 = enero */
    var enTemporada = mes === 11 || (mes === 0 && hoy.getDate() <= 7);
    if (opciones.dias && !enTemporada) return;
  } catch (e) {}

  if (!opciones.enabled) return;

  /* no repetir la tarjeta si el cliente ya la cerró, ni esta visita ni
     las siguientes: se guarda en el navegador del cliente, no en un servidor */
  try {
    if (localStorage.getItem("halcon.mensaje.visto") === "1") return;
  } catch (e) {}

  var $ = function (s, r) { return (r || document).querySelector(s); };

  /* ── se arma la tarjeta ── */
  function crear(tag, clase, padre) {
    var n = document.createElement(tag);
    if (clase) n.className = clase;
    if (padre) padre.appendChild(n);
    return n;
  }

  var caja = crear("aside", "hl-mensaje");
  caja.setAttribute("role", "note");
  caja.setAttribute("aria-label", texto.titulo);

  /* la estrella dibujada con CSS */
  crear("span", "hl-mensaje__estrella", caja).setAttribute("aria-hidden", "true");

  var cuerpo = crear("div", "hl-mensaje__cuerpo", caja);
  var h = crear("p", "hl-mensaje__titulo", cuerpo);
  h.textContent = texto.titulo;
  var p = crear("p", "hl-mensaje__texto", cuerpo);
  p.textContent = texto.parrafo;
  var f = crear("p", "hl-mensaje__firma", cuerpo);
  f.textContent = texto.firma;

  var cerrar = crear("button", "hl-mensaje__cerrar", caja);
  cerrar.type = "button";
  cerrar.setAttribute("aria-label", "Cerrar el mensaje");
  cerrar.title = "Cerrar";
  cerrar.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  cerrar.addEventListener("click", function () {
    caja.classList.add("is-cerrado");
    try { localStorage.setItem("halcon.mensaje.visto", "1"); } catch (e) {}
    setTimeout(function () { if (caja.parentNode) caja.parentNode.removeChild(caja); }, 400);
  });

  /* se coloca dentro del hero, debajo del contenido: nunca encima de un producto */
  var hero = $(".hero");
  if (hero) {
    hero.appendChild(caja);
  } else {
    /* en la ficha, al final del contenido */
    var principal = $("main") || document.body;
    principal.appendChild(caja);
  }

  document.documentElement.classList.add("hl-mensaje-on");
})();
