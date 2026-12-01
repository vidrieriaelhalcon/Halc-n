/**
 * Vidriería El Halcón — Página principal
 */
(function () {
  "use strict";

  var H = window.Halcon, UI = window.UI;
  if (!H || !UI) return;

  var $ = UI.$, esc = UI.esc;

  /* ══════════ COLECCIONES ══════════ */
  var collsEl = $("#collections");

  function collMarkup() {
    return H.collections.map(function (c) {
      var n = H.products.filter(function (p) { return p.category === c.id; }).length;
      return '<button class="coll" data-cat="' + esc(c.id) + '" type="button">' +
        '<img src="' + esc(c.image) + '" alt="' + esc(c.name) + '" loading="lazy" />' +
        '<span class="coll__tag">' + n + ' productos</span>' +
        '<span class="coll__name">' + esc(c.name) + '</span>' +
        '<span class="coll__tagline">' + esc(c.tagline) + '</span>' +
        '<span class="coll__go">Explorar colección ' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>' +
        '</span>' +
      '</button>';
    }).join("");
  }

  if (collsEl) {
    collsEl.innerHTML = collMarkup();
    collsEl.addEventListener("click", function (e) {
      var b = e.target.closest(".coll");
      if (!b) return;
      setCat(b.dataset.cat);
      var target = document.getElementById("portafolio");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  /* ══════════ FILTROS ══════════ */
  var activeCat = "todos", query = "";
  var grid = $("#grid"), empty = $("#empty"),
      search = $("#searchInput"), resetBtn = $("#resetBtn"),
      filterBtns = UI.$$(".chip-filter");

  function setCounts() {
    var c = { todos: H.products.length };
    H.products.forEach(function (p) { c[p.category] = (c[p.category] || 0) + 1; });
    Object.keys(c).forEach(function (k) {
      var el = document.getElementById("n-" + k);
      if (el) el.textContent = c[k];
    });
  }

  function setCat(cat) {
    activeCat = cat;
    filterBtns.forEach(function (b) {
      var on = b.dataset.cat === cat;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    render();
  }

  /* ══════════ TARJETAS ══════════ */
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

    if (!list.length) {
      grid.innerHTML = "";
      empty.classList.remove("hidden");
      return;
    }
    empty.classList.add("hidden");

    grid.innerHTML = list.map(function (p) {
      var picked = H.has(p.id);
      var nPhotos = H.galleryOf(p).length;
      var href = "producto.html?p=" + encodeURIComponent(p.id);
      return '<article class="card' + (picked ? " is-picked" : "") + '" data-id="' + esc(p.id) + '">' +
        '<a class="card__shot" href="' + href + '" aria-label="Ver ficha y galería de ' + esc(p.name) + '">' +
          '<img src="' + esc(p.cover || p.image) + '" alt="' + esc(p.name) + '" loading="lazy" />' +
          '<span class="card__cat">' + esc(p.categoryLabel) + '</span>' +
          (nPhotos > 1
            ? '<span class="card__count">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.4"/><path d="M21 16l-5-5-4 4-2-2-5 5" stroke-linecap="round"/></svg>' +
                nPhotos +
              '</span>'
            : "") +
          '<span class="card__view">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>' +
            (nPhotos > 1 ? "Ver galería" : "Ver ficha") +
          '</span>' +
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
    }).join("");

    UI.$$("[data-pick]", grid).forEach(function (btn) {
      UI.bindPick(btn);
    });
  }

  if (search) {
    search.addEventListener("input", function (e) { query = e.target.value; render(); });
  }
  filterBtns.forEach(function (b) {
    b.addEventListener("click", function () { setCat(b.dataset.cat); });
  });
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      query = ""; if (search) search.value = "";
      setCat("todos");
    });
  }

  /* ══════════ OBRAS REALES ══════════
     Las fotos viven en works.js (window.EL_HALCON_WORKS).
     Mientras la lista esté vacía se muestra el aviso de espacio reservado. */
  var worksEl = $("#works"), worksSoon = $("#worksSoon");
  var WORKS = window.EL_HALCON_WORKS || [];

  if (worksEl && worksSoon) {
    if (WORKS.length) {
      worksSoon.hidden = true;
      worksEl.hidden = false;
      worksEl.innerHTML = WORKS.map(function (w, i) {
        return '<button class="work' + (w.size === "tall" ? " work--tall" : w.size === "wide" ? " work--wide" : "") + '" ' +
          'type="button" data-work="' + i + '">' +
          '<img src="' + esc(w.src) + '" alt="' + esc(w.caption || "Trabajo realizado") + '" loading="lazy" />' +
          (w.caption ? '<span class="work__cap">' + esc(w.caption) + '</span>' : "") +
        '</button>';
      }).join("");
      worksEl.addEventListener("click", function (e) {
        var b = e.target.closest("[data-work]");
        if (!b) return;
        var idx = parseInt(b.dataset.work, 10);
        UI.openLb(WORKS.map(function (w) { return { src: w.src, caption: w.caption }; }), idx);
      });
    } else {
      worksEl.hidden = true;
      worksSoon.hidden = false;
    }
  }

  /* WhatsApp para pedir fotos de referencia */
  var worksWa = $("#worksWa");
  if (worksWa) {
    worksWa.href = H.waUrl("Hola Vidriería El Halcón, me gustaría ver fotos de trabajos que hayan hecho. ¿Me pueden enviar algunas?");
  }

  /* ══════════ FOOTER: filtro por colección ══════════ */
  UI.$$("[data-goto-cat]").forEach(function (a) {
    a.addEventListener("click", function () { setCat(a.dataset.gotoCat); });
  });

  /* ══════════ INIT ══════════ */
  setCounts();

  /* si venimos de otra página pidiendo una colección concreta */
  try {
    var wanted = sessionStorage.getItem("halcon.cat");
    if (wanted) {
      sessionStorage.removeItem("halcon.cat");
      if (document.querySelector('.chip-filter[data-cat="' + wanted + '"]')) activeCat = wanted;
    }
  } catch (e) {}

  setCat(activeCat);
})();
