/**
 * Vidriería El Halcón — Página de producto (ficha + galería)
 */
(function () {
  "use strict";

  var H = window.Halcon, UI = window.UI;
  if (!H || !UI) return;

  var $ = UI.$, esc = UI.esc;
  var wrap$ = function (id) { return document.getElementById(id); };

  /* ── resolver producto ── */
  /* acepta /productos/<id>, producto.html?p=<id> y ?p=<id> */
  var params = new URLSearchParams(window.location.search);
  var id = params.get("p");
  if (!id) {
    var m = window.location.pathname.match(/\/productos\/([^\/]+)\/?$/);
    if (m) id = decodeURIComponent(m[1]);
  }
  var prod = id ? H.product(id) : null;

  if (!prod) {
    wrap$("pdpHero").innerHTML =
      '<div class="empty" style="margin:40px 0">' +
        '<p>No encontramos ese producto.</p>' +
        '<a class="btn btn--dark" href="index.html#portafolio">Ver el portafolio completo</a>' +
      '</div>';
    wrap$("pdpBlocks").innerHTML = "";
    wrap$("pdpRelated").innerHTML = "";
    wrap$("pdpCta").innerHTML = "";
    wrap$("crumb").innerHTML = '<a href="index.html">Inicio</a>';
    return;
  }

  var coll = H.collection(prod.category);
  var gallery = H.galleryOf(prod);

  document.title = prod.name + " | Vidriería El Halcón";

  /* metadatos sociales (rutas relativas: funcionan en local y en GitHub Pages) */
  try {
    var og = [
      ["og:title", prod.name + " — Vidriería El Halcón"],
      ["og:description", prod.shortDesc],
      ["og:image", new URL(prod.cover || prod.image, window.location.href).href],
      ["og:type", "product"]
    ];
    og.forEach(function (pair) {
      var m = document.createElement("meta");
      m.setAttribute("property", pair[0]);
      m.setAttribute("content", pair[1]);
      document.head.appendChild(m);
    });
    var link = document.createElement("link");
    link.rel = "canonical";
    link.href = window.location.href;
    document.head.appendChild(link);
  } catch (e) { /* file:// */ }

  var md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute("content", prod.shortDesc + " Vidriería El Halcón, fabricación a la medida.");

  /* ══════════ BREADCRUMB ══════════ */
  wrap$("crumb").innerHTML =
    '<a href="index.html">Inicio</a>' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
    '<a href="index.html#portafolio">' + esc(coll ? coll.name : prod.categoryLabel) + '</a>' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
    '<b>' + esc(prod.name) + '</b>';

  /* ══════════ HERO ══════════ */
  var picked = H.has(prod.id);
  wrap$("pdpHero").innerHTML =
    '<div class="pdp__hero">' +
      '<div class="pdp__stage">' +
        '<div class="pdp__main">' +
          '<img id="mainImg" src="' + esc(gallery[0].src) + '" alt="' + esc(prod.name) + '" />' +
          '<button class="pdp__zoom" id="zoomBtn" type="button" aria-label="Ampliar imagen">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/></svg>' +
          '</button>' +
          '<span class="pdp__main-cap" id="mainCap">' + esc(gallery[0].caption || "") + '</span>' +
        '</div>' +
        (gallery.length > 1
          ? '<div class="pdp__thumbs" id="thumbs">' +
              gallery.map(function (g, i) {
                return '<button class="pdp__thumb' + (i === 0 ? " is-active" : "") + '" type="button" data-thumb="' + i + '" aria-label="Foto ' + (i + 1) + '">' +
                  '<img src="' + esc(g.src) + '" alt="" loading="lazy" /></button>';
              }).join("") +
            '</div>'
          : "") +
      '</div>' +

      '<aside class="pdp__side">' +
        '<span class="pdp__badge">' + esc(prod.badge) + '</span>' +
        '<h1 class="pdp__title">' + esc(prod.name) + '</h1>' +
        '<p class="pdp__desc">' + esc(prod.details) + '</p>' +

        '<div class="pdp__meta">' +
          (prod.finishes && prod.finishes.length
            ? '<div class="pdp__meta-row"><span class="pdp__meta-label">Acabados disponibles</span>' +
                '<div class="tags">' + prod.finishes.map(function (f) { return '<span class="tag">' + esc(f) + '</span>'; }).join("") + '</div>' +
              '</div>'
            : "") +
          (prod.applications && prod.applications.length
            ? '<div class="pdp__meta-row"><span class="pdp__meta-label">Ideal para</span>' +
                '<div class="tags">' + prod.applications.map(function (a) { return '<span class="tag">' + esc(a) + '</span>'; }).join("") + '</div>' +
              '</div>'
            : "") +
          (gallery.length > 1
            ? '<div class="pdp__meta-row"><span class="pdp__meta-label">Galería</span>' +
                '<div class="tags"><span class="tag">' + gallery.length + ' fotos</span></div>' +
              '</div>'
            : "") +
        '</div>' +

        '<div class="pdp__actions">' +
          '<button class="btn btn--dark btn--lg btn--block" type="button" data-pick="' + esc(prod.id) + '" aria-pressed="' + (picked ? "true" : "false") + '">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>' +
            '<span data-pick-label>' + (picked ? "En tu cotización" : "Agregar a mi cotización") + '</span>' +
          '</button>' +
          '<a class="btn btn--wa btn--lg btn--block" id="pdpWa" href="#" target="_blank" rel="noopener">' +
            '<span class="wa-icon"></span> Cotizar solo este producto' +
          '</a>' +
          '<p class="pdp__hint">Agrégalo a tu lista para cotizar varios productos en un solo mensaje, o escríbenos directo por este producto.</p>' +
        '</div>' +
      '</aside>' +
    '</div>';

  /* ── galería principal ── */
  var mainImg = $("#mainImg"), mainCap = $("#mainCap"), thumbs = $("#thumbs");
  var current = 0;

  function show(i) {
    current = i;
    var g = gallery[i];
    mainImg.style.opacity = "0";
    setTimeout(function () {
      mainImg.src = g.src;
      mainImg.alt = g.caption || prod.name;
      mainCap.textContent = g.caption || "";
      mainImg.style.opacity = "1";
    }, 110);
    UI.$$("[data-thumb]", thumbs).forEach(function (b) {
      b.classList.toggle("is-active", parseInt(b.dataset.thumb, 10) === i);
    });
  }

  if (thumbs) {
    thumbs.addEventListener("click", function (e) {
      var b = e.target.closest("[data-thumb]");
      if (!b) return;
      show(parseInt(b.dataset.thumb, 10));
    });
  }
  if (mainImg) {
    mainImg.addEventListener("click", function () {
      UI.openLb(gallery, current);
    });
  }
  var zoomBtn = $("#zoomBtn");
  if (zoomBtn) {
    zoomBtn.addEventListener("click", function () { UI.openLb(gallery, current); });
  }

  /* ── WhatsApp de este producto ── */
  var pdpWa = $("#pdpWa");
  if (pdpWa) {
    pdpWa.href = H.waUrl(H.singleMessage(prod));
    pdpWa.setAttribute("target", "_blank");
    pdpWa.setAttribute("rel", "noopener");
  }

  /* ── botón seleccionar ── */
  var pickBtn = wrap$("pdpHero").querySelector("[data-pick]");
  if (pickBtn) {
    UI.bindPick(pickBtn, function (added) {
      var lbl = pickBtn.querySelector("[data-pick-label]");
      if (lbl) lbl.textContent = added ? "En tu cotización" : "Agregar a mi cotización";
    });
    document.addEventListener("halcon:picks", function () {
      var lbl = pickBtn.querySelector("[data-pick-label]");
      if (lbl) lbl.textContent = H.has(prod.id) ? "En tu cotización" : "Agregar a mi cotización";
    });
  }

  /* ══════════ BLOQUES: highlights / specs / galería ══════════ */
  var blocks = [];

  if (prod.highlights && prod.highlights.length) {
    blocks.push(
      '<section class="pdp__block">' +
        '<div class="pdp__block-head"><h2>Por qué elegirlo</h2></div>' +
        '<div class="hl-grid">' +
          prod.highlights.map(function (h, i) {
            return '<div class="hl">' +
              '<span class="hl__num">' + (i + 1) + '</span>' +
              '<h3>' + esc(h.title) + '</h3>' +
              '<p>' + esc(h.text) + '</p>' +
            '</div>';
          }).join("") +
        '</div>' +
      '</section>'
    );
  }

  if (prod.specs && prod.specs.length) {
    blocks.push(
      '<section class="pdp__block">' +
        '<div class="pdp__block-head"><h2>Especificaciones</h2></div>' +
        '<ul class="spec-list">' +
          prod.specs.map(function (s) {
            return '<li>' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>' +
              esc(s) + '</li>';
          }).join("") +
        '</ul>' +
      '</section>'
    );
  }

  if (gallery.length > 1) blocks.push(
    '<section class="pdp__block">' +
      '<div class="pdp__block-head"><h2>Galería completa</h2></div>' +
      '<div class="pdp__gallery" id="galTiles">' +
        gallery.map(function (g, i) {
          return '<button class="pdp__gtile" type="button" data-gal="' + i + '">' +
            '<img src="' + esc(g.src) + '" alt="' + esc(g.caption || prod.name) + '" loading="lazy" />' +
            (g.caption ? '<span>' + esc(g.caption) + '</span>' : "") +
          '</button>';
        }).join("") +
      '</div>' +
    '</section>'
  );

  wrap$("pdpBlocks").innerHTML = blocks.join("");

  var galTiles = $("#galTiles");
  if (galTiles) {
    galTiles.addEventListener("click", function (e) {
      var t = e.target.closest("[data-gal]");
      if (!t) return;
      UI.openLb(gallery, parseInt(t.dataset.gal, 10));
    });
  }

  /* ══════════ RELACIONADOS ══════════ */
  var related = H.products
    .filter(function (p) { return p.id !== prod.id && p.category === prod.category; })
    .concat(H.products.filter(function (p) { return p.id !== prod.id && p.category !== prod.category; }))
    .slice(0, 3);

  wrap$("pdpRelated").innerHTML =
    '<section class="pdp__block">' +
      '<div class="pdp__block-head"><h2>También te puede interesar</h2></div>' +
      '<div class="pdp__related">' +
        related.map(function (p) {
          return '<a class="rel" href="producto.html?p=' + encodeURIComponent(p.id) + '">' +
            '<span class="rel__img"><img src="' + esc(p.cover || p.image) + '" alt="' + esc(p.name) + '" loading="lazy" /></span>' +
            '<span class="rel__body">' +
              '<span class="rel__cat">' + esc(p.categoryLabel) + '</span>' +
              '<span class="rel__name">' + esc(p.name) + '</span>' +
            '</span>' +
          '</a>';
        }).join("") +
      '</div>' +
    '</section>';

  /* ══════════ CTA FINAL ══════════ */
  wrap$("pdpCta").innerHTML =
    '<section class="pdp__cta">' +
      '<div>' +
        '<h2>¿Lo hacemos a la medida de tu espacio?</h2>' +
        '<p>Envíanos las medidas y te respondemos con precio, acabados y tiempo de entrega.</p>' +
      '</div>' +
      '<div class="hero__cta">' +
        '<button class="btn btn--gold btn--lg" type="button" id="ctaQuote">Abrir mi cotización</button>' +
        '<a class="btn btn--ghost btn--lg" href="tel:22815247">Llamar 2281-5247</a>' +
      '</div>' +
    '</section>';

  var ctaQuote = $("#ctaQuote");
  if (ctaQuote) ctaQuote.addEventListener("click", UI.openDrawer);
})();
