/**
 * Vidriería El Halcón — Página principal
 */
(function () {
  "use strict";

  var H = window.Halcon, UI = window.UI;
  if (!H || !UI) return;

  var $ = UI.$, esc = UI.esc;

  /* ══════════ VISTA PREVIA DEL ENLACE ══════════
     WhatsApp y las redes piden URLs absolutas. Las etiquetas se declaran
     relativas (funcionan en local y en GitHub Pages) y aquí se completan. */
  (function () {
    try {
      var base = window.location.href.replace(/[^\/]*$/, "");
      document.querySelectorAll('meta[property="og:image"],meta[name="twitter:image"]')
        .forEach(function (m) {
          var v = m.getAttribute("content");
          if (v && !/^https?:/i.test(v)) m.setAttribute("content", new URL(v, base).href);
        });
      var ogUrl = document.createElement("meta");
      ogUrl.setAttribute("property", "og:url");
      ogUrl.setAttribute("content", window.location.href.split("?")[0]);
      document.head.appendChild(ogUrl);
    } catch (e) {}
  })();

  /* ══════════ BARRA DE CATEGORÍAS ══════════ */
  var rail = $("#catRail");
  if (rail) {
    var todos = '<button class="cat cat--all" type="button" data-cat="todos">' +
      '<span class="cat__shot cat__shot--all">' +
        '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>' +
      '</span>' +
      '<span class="cat__txt">' +
        '<span class="cat__name">Todo</span>' +
        '<span class="cat__n">' + H.products.length + ' productos</span>' +
      '</span>' +
    '</button>';

    /* las categorías que solo son de surtimiento no dan tarjetas en el catálogo:
       al elegirlas, se salta a la sección de abajo */
    rail.innerHTML = todos + H.collections.map(function (c) {
      var n = H.products.filter(function (p) { return p.category === c.id; }).length;
      return '<button class="cat" type="button" data-cat="' + esc(c.id) + '">' +
        '<span class="cat__shot"><img src="' + esc(UI.vFoto(c.image)) + '" alt="" loading="lazy" /></span>' +
        '<span class="cat__txt">' +
          '<span class="cat__name">' + esc(c.name) + '</span>' +
          '<span class="cat__n">' + n + (n === 1 ? " producto" : " productos") + '</span>' +
        '</span>' +
      '</button>';
    }).join("");
  }

  /* ══════════ FILTROS ══════════ */
  var activeCat = "todos", query = "";
  var grid = $("#grid"), gridSurtido = $("#gridSurtido"), empty = $("#empty"),
      search = $("#searchInput"), resetBtn = $("#resetBtn"),
      resultCount = $("#resultCount");

  /* ══════════ ¿ES UNA CATEGORÍA SOLO DE SURTIMIENTO? ══════════
     «Felpa y accesorios» y «Aluminio y metal» tienen artículos de taller:
     al elegirlas no hay nada que poner arriba, así que se baja a su sección. */
  function lineasSurtido() {
    var s = (H.project && H.project("surtimiento")) || {};
    return s.lineas || [];
  }
  function enSurtido(p) {
    return p && lineasSurtido().indexOf(p.id) !== -1;
  }
  function catSoloSurtido(cat) {
    if (!cat || cat === "todos") return false;
    var ps = H.products.filter(function (p) { return p.category === cat; });
    return ps.length > 0 && ps.every(enSurtido);
  }
  function irA(cat) {
    var el = document.getElementById(catSoloSurtido(cat) ? "surtimiento" : "grid");
    if (!el) return;
    var y = el.getBoundingClientRect().top + window.pageYOffset - 90;
    window.scrollTo({ top: y, behavior: "smooth" });
  }

  function setCat(cat) {
    activeCat = cat;
    document.querySelectorAll(".cat").forEach(function (b) {
      b.classList.toggle("is-active", b.dataset.cat === cat);
    });
    render();
  }

  /* ══════════ TARJETAS ══════════ */
  /* el aviso de «aquí no hay» se escribe desde aquí: el HTML no lleva texto fijo
     para que nunca aparezca antes de que el catálogo esté armado */
  function textoVacio(txt) {
    var msg = empty && empty.querySelector("[data-empty-msg]");
    if (msg) msg.textContent = txt;
  }

  function render() {
    var q = query.trim().toLowerCase();
    var list = H.products.filter(function (p) {
      if (activeCat !== "todos" && p.category !== activeCat) return false;
      if (!q) return true;
      var hay = [p.name, p.shortDesc, p.categoryLabel, p.badge,
                 (p.applications || []).join(" "), (p.finishes || []).join(" ")]
                 .join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    if (resultCount) {
      resultCount.textContent = list.length + (list.length === 1 ? " producto" : " productos");
    }

    /* ══════════ DOS BLOQUES ══════════
       · portafolio   → lo que se fabrica a la medida del cliente
       · surtimiento  → lo que el taller vende suelto a otros talleres
       Un producto de taller nunca se repite arriba; con una categoría elegida
       cada bloque muestra solo lo suyo (data.js → grupos → surtimiento). */
    var surtido = (H.project && H.project("surtimiento")) || {};
    var lineas = surtido.lineas || [];

    /* la búsqueda también filtra el surtimiento: `list` ya viene cribada */
    var vale = function (p) { return list.indexOf(p) !== -1; };
    var listaPortafolio = list.filter(function (p) { return !enSurtido(p); });
    var listaSurtido = (activeCat === "todos"
      ? lineas.map(function (id) { return H.product(id); }).filter(Boolean)
      : list.filter(enSurtido)).filter(vale);

    grid.innerHTML = listaPortafolio.map(tarjeta).join("");

    /* el aviso de «aquí no hay» solo habla del catálogo: el surtimiento
       sigue abajo con sus tarjetas y desde ahí se cotiza igual */
    if (empty) {
      if (listaPortafolio.length) {
        empty.classList.add("hidden");
        empty.hidden = true;
      } else {
        var soloTaller = catSoloSurtido(activeCat);
        textoVacio((q && !list.length)
          ? "No encontramos ese producto en el portafolio."
          : "De esta categoría no hay nada en el catálogo: todo lo tenemos en Surtimiento a su taller, justo abajo.");
        var bajar = empty.querySelector("[data-empty-gosurtido]");
        if (bajar) bajar.classList.toggle("hidden", !listaSurtido.length || !soloTaller);
        empty.classList.remove("hidden");
        empty.hidden = false;
      }
    }

    if (gridSurtido) {
      gridSurtido.innerHTML = listaSurtido.map(tarjeta).join("");
      UI.$$("[data-pick]", gridSurtido).forEach(function (btn) { UI.bindPick(btn); });
    }

    UI.$$("[data-pick]", grid).forEach(function (btn) {
      UI.bindPick(btn);
    });
  }

  /* ══════════ UNA TARJETA ══════════ */
  function tarjeta(p) {
      var picked = H.has(p.id);
      var nPhotos = H.galleryOf(p).length;
      var href = "producto.html?p=" + encodeURIComponent(p.id);
      return '<article class="card' + (picked ? " is-picked" : "") + '" data-id="' + esc(p.id) + '">' +
        '<a class="card__shot" href="' + href + '" aria-label="Ver ficha y galería de ' + esc(p.name) + '">' +
          (p.cover || p.image
            ? '<img src="' + esc(UI.vFoto(p.cover || p.image)) + '" alt="' + esc(p.name) + '" loading="lazy" />'
            : '<span class="card__noimg"><b>' + esc(p.name) + '</b>' +
                '<small>Foto en camino</small></span>') +
          (nPhotos > 1
            ? '<span class="card__count">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.4"/><path d="M21 16l-5-5-4 4-2-2-5 5" stroke-linecap="round"/></svg>' +
                nPhotos +
              '</span>'
            : "") +
          (nPhotos > 1
            ? '<span class="card__view">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>' +
                'Ver las ' + nPhotos + ' fotos' +
              '</span>'
            : "") +
        '</a>' +
        '<div class="card__body">' +
          '<span class="card__badge">' + esc(p.badge) + '</span>' +
          '<h3 class="card__name">' + esc(p.name) + '</h3>' +
          '<p class="card__desc">' + esc(p.shortDesc) + '</p>' +
          '<div class="card__foot">' +
            '<a class="card__open" href="' + href + '">' +
              (nPhotos > 1 ? "Ficha y galería" : "Ver ficha") +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M8 7h9v9"/></svg>' +
            '</a>' +
            '<button class="pick" type="button" data-pick="' + esc(p.id) + '" ' +
              'aria-pressed="' + (picked ? "true" : "false") + '" ' +
              'title="' + (picked ? "Quitar de mi cotización" : "Agregar a mi cotización") + '">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  if (search) {
    search.addEventListener("input", function (e) { query = e.target.value; render(); });
  }
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      query = ""; if (search) search.value = "";
      setCat("todos");
    });
  }

  /* ══════════ OBRAS REALES ══════════
     Las fotos viven en works.js (window.EL_HALCON_WORKS).
     Mientras la lista esté vacía se muestra el aviso de espacio reservado. */
  var worksEl = $("#works");
  var WORKS = window.EL_HALCON_WORKS || [];

  if (worksEl && WORKS.length) {
    worksEl.innerHTML = WORKS.map(function (w, i) {
      return '<button class="work' + (w.size === "tall" ? " work--tall" : w.size === "wide" ? " work--wide" : "") + '" ' +
        'type="button" data-work="' + i + '">' +
        '<img src="' + esc(UI.vFoto(w.src)) + '" alt="' + esc(w.caption || "Trabajo realizado") + '" loading="lazy" />' +
        (w.caption ? '<span class="work__cap">' + esc(w.caption) + '</span>' : "") +
      '</button>';
    }).join("");
    worksEl.addEventListener("click", function (e) {
      var b = e.target.closest("[data-work]");
      if (!b) return;
      var idx = parseInt(b.dataset.work, 10);
      UI.openLb(WORKS.map(function (w) { return { src: w.src, caption: w.caption }; }), idx);
    });
  }

  /* ══════════ FOOTER: filtro por colección ══════════ */
  if (rail) {
    rail.addEventListener("click", function (e) {
      var b = e.target.closest(".cat");
      if (!b) return;
      setCat(b.dataset.cat);
      irA(b.dataset.cat);
    });
  }

  UI.$$("[data-goto-cat]").forEach(function (a) {
    a.addEventListener("click", function () { setCat(a.dataset.gotoCat); irA(a.dataset.gotoCat); });
  });

  /* ══════════ INIT ══════════ */
  /* si venimos de otra página pidiendo una colección concreta */
  try {
    var wanted = sessionStorage.getItem("halcon.cat");
    if (wanted) {
      sessionStorage.removeItem("halcon.cat");
      if (document.querySelector('.cat[data-cat="' + wanted + '"]')) activeCat = wanted;
    }
  } catch (e) {}

  setCat(activeCat);
})();
