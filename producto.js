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
  /* páginas estáticas generadas en p/<id>/ : el producto viene fijado */
  var params = new URLSearchParams(window.location.search);
  var id = window.__PRODUCTO_FIJO__ || params.get("p");
  if (!id) {
    var m = window.location.pathname.match(/\/productos\/([^\/]+)\/?$/);
    if (m) id = decodeURIComponent(m[1]);
    if (!id) {
      /* p/<id>/ y también p/<id>/<foto>/ */
      m = window.location.pathname.match(/\/p\/([^\/]+)\/?(?:[^\/]+\/?)?$/);
      if (m) id = decodeURIComponent(m[1]);
    }
  }
  var prod = id ? H.product(id) : null;

  if (!prod) {
    wrap$("pdpHero").innerHTML =
      '<div class="empty" style="margin:40px 0">' +
        '<p>No encontramos ese producto.</p>' +
        '<a class="btn btn--dark" href="index.html#portafolio">Ver el portafolio completo</a>' +
      '</div>';
    wrap$("pdpBlocks").innerHTML = "";
    return;
  }

  var coll = H.collection(prod.category);
  var gallery = H.galleryOf(prod);

  /* ¿es material de surtimiento para talleres? (lo define data.js → grupos) */
  function esSurtimiento() {
    var g = H.project && H.project("surtimiento");
    return !!(g && g.lineas && g.lineas.indexOf(prod.id) !== -1);
  }
  /* producto que todavía espera su fotografía (aún no hay imagen que mostrar) */
  var sinFoto = gallery.length === 0;

  document.title = prod.name + " | Vidriería El Halcón";

  /* metadatos sociales (rutas relativas: funcionan en local y en GitHub Pages) */
  try {
    var og = [
      ["og:title", prod.name + " — Vidriería El Halcón"],
      ["og:description", prod.shortDesc],
      ["og:image", new URL(prod.cover || prod.image || "assets/compartir-halcon.jpg", window.location.href).href],
      ["og:type", "product"]
    ];
    og.forEach(function (pair) {
      var m = document.createElement("meta");
      m.setAttribute("property", pair[0]);
      m.setAttribute("content", pair[1]);
      document.head.appendChild(m);
      if (pair[0] === "og:image") {
        var tw = document.createElement("meta");
        tw.setAttribute("name", "twitter:image");
        tw.setAttribute("content", pair[1]);
        document.head.appendChild(tw);
      }
    });
    /* La dirección oficial de este producto es su página estática p/<id>/,
       que es la que Google indexa. Así no competimos con ella como duplicado. */
    var link = document.createElement("link");
    link.rel = "canonical";
    link.href = "https://vidrieriaelhalcon.github.io/Halc-n/p/" + encodeURIComponent(prod.id) + "/";
    document.head.appendChild(link);
  } catch (e) { /* file:// */ }

  var md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute("content", prod.shortDesc + " Vidriería El Halcón, fabricación a la medida.");

  /* ══════════ HERO ══════════ */
  var picked = H.has(prod.id);
  wrap$("pdpHero").innerHTML =
    '<div class="pdp__hero">' +
      '<div class="pdp__stage">' +
        '<div class="pdp__main' + (sinFoto ? " pdp__main--sinfoto" : "") + '">' +
          (sinFoto
            ? '<div class="pdp__noimg"><b>' + esc(prod.name) + '</b><small>Foto en camino</small></div>'
            : '<img id="mainImg" src="' + esc(UI.vFoto(gallery[0].src)) + '" alt="' + esc(prod.name) + '" />') +
          '<button class="pdp__zoom" id="zoomBtn" type="button" aria-label="Ampliar imagen">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/></svg>' +
          '</button>' +
        '</div>' +
        (gallery.length > 1
          ? '<div class="pdp__thumbs" id="thumbs" aria-label="Más fotos de este producto">' +
              gallery.map(function (g, i) {
                return '<button class="pdp__thumb' + (i === 0 ? " is-active" : "") + '" type="button" data-thumb="' + i + '" aria-label="Ver foto ' + (i + 1) + ' de ' + gallery.length + '">' +
                  '<img src="' + esc(UI.vFoto(g.src)) + '" alt="" loading="lazy" /></button>';
              }).join("") +
            '</div>'
          : "") +
      '</div>' +

      '<aside class="pdp__side">' +
        '<span class="pdp__badge">' + esc(prod.badge) + '</span>' +
        '<h1 class="pdp__title">' + esc(prod.name) + '</h1>' +
        '<p class="pdp__desc">' + esc(prod.details) + '</p>' +

        (esSurtimiento()
          ? '<p class="pdp__surtido"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-6 9 6v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M9 21V12h6v9"/></svg>' +
            'Material de surtimiento para talleres: se vende suelto, sin pedido mínimo.</p>'
          : "") +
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
          '<button class="btn btn--outline btn--block" type="button" id="pdpShare">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>' +
            'Compartir esta foto' +
          '</button>' +
          '<p class="pdp__hint">Agrégalo a tu lista para cotizar varios productos en un solo mensaje. El botón de compartir copia el enlace de <b>la foto que estás viendo</b>, para que al pegarlo en WhatsApp salga esa imagen.</p>' +
        '</div>' +
      '</aside>' +
    '</div>';

  /* ── galería principal ── */
  var mainImg = $("#mainImg"), thumbs = $("#thumbs");
  var current = 0;

  /* la foto que el cliente está viendo es la que se comparte al cotizar */
  /* devuelve la foto que el cliente tiene en pantalla: la del visor si está abierto */
  function fotoVisible() {
    var enVisor = UI.lbPhoto && UI.lbPhoto();
    if (UI.isLbOpen() && enVisor) {
      var i = gallery.findIndex(function (g) { return g.src === enVisor; });
      if (i >= 0) return gallery[i];
    }
    return gallery[current];
  }

  function syncPhoto() {
    var g = fotoVisible();
    if (!g) return;
    if (H.setPhoto(prod.id, g.src) && pdpWa) {
      pdpWa.href = H.waUrl(H.singleMessage(prod));
    }
  }

  function show(i) {
    current = i;
    var g = gallery[i];
    syncPhoto();
    mainImg.style.opacity = "0";
    setTimeout(function () {
      mainImg.src = UI.vFoto(g.src);
      mainImg.alt = g.caption || prod.name;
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

  /* Si el cliente avanza fotos DENTRO del visor, esa es la foto que está viendo:
     la ficha, el botón de WhatsApp y la cotización se sincronizan con ella. */
  document.addEventListener("halcon:photo", function (e) {
    var src = e.detail;
    var i = gallery.findIndex(function (g) { return g.src === src; });
    if (i < 0) return;
    if (i !== current) {
      current = i;
      mainImg.src = UI.vFoto(gallery[i].src);
      mainImg.alt = gallery[i].caption || prod.name;
      UI.$$("[data-thumb]", thumbs).forEach(function (b) {
        b.classList.toggle("is-active", parseInt(b.dataset.thumb, 10) === i);
      });
    }
    syncPhoto();
  });
  /* la barra de regreso gana borde inferior al despegarse del header */
  var topbar = document.querySelector(".pdp__topbar");
  if (topbar) {
    var onScroll = function () {
      topbar.classList.toggle("is-stuck", window.pageYOffset > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  var zoomBtn = $("#zoomBtn");
  if (zoomBtn) {
    zoomBtn.addEventListener("click", function () { UI.openLb(gallery, current); });
  }

  /* ── WhatsApp de este producto ── */
  /* Si la página es la de una foto concreta, o el enlace trae ?f=<foto>
     (se compartió esa foto), se abre en ella. */
  var fParam = window.__FOTO_FIJA__ || params.get("f");
  if (fParam) {
    var k = gallery.findIndex(function (g) {
      return g.src.split("/").pop().replace(/\.\w+$/, "") === String(fParam).split("/").pop().replace(/\.\w+$/, "");
    });
    if (k > 0) show(k);
  }
  syncPhoto();

  var pdpWa = $("#pdpWa");
  if (pdpWa) {
    pdpWa.href = H.waUrl(H.singleMessage(prod));
    pdpWa.setAttribute("target", "_blank");
    pdpWa.setAttribute("rel", "noopener");
    /* se recalcula al hacer clic: así nunca se queda con una foto anterior */
    pdpWa.addEventListener("click", function () {
      var g = fotoVisible();
      if (g) H.setPhoto(prod.id, g.src);
      pdpWa.href = H.waUrl(H.singleMessage(prod));
    });
  }

  /* ── compartir la foto que se está viendo ──
     El mensaje de cotización va corto (un solo enlace al portafolio),
     para que no se llene de letras azules. Quien quiera mandar la foto
     exacta de un producto tiene este botón: copia el enlace de esa foto,
     que al pegarlo en WhatsApp muestra la imagen. */
  var pdpShare = $("#pdpShare");
  if (pdpShare) {
    pdpShare.addEventListener("click", function () {
      var g = fotoVisible();
      var url = H.shareUrl(prod, g ? g.src : H.photoFor(prod));
      function hecho() { UI.toast("Enlace de la foto copiado. Pégalo en WhatsApp."); }
      function respaldo() {
        var t = document.createElement("textarea");
        t.value = url; t.style.position = "fixed"; t.style.opacity = "0";
        document.body.appendChild(t); t.select();
        try { document.execCommand("copy"); hecho(); }
        catch (e) { UI.toast("Copia este enlace: " + url); }
        document.body.removeChild(t);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(hecho, respaldo);
      } else respaldo();
    });
  }

  /* ── botón seleccionar ── */
  var pickBtn = wrap$("pdpHero").querySelector("[data-pick]");
  if (pickBtn) {
    UI.bindPick(pickBtn, function (added) {
      var lbl = pickBtn.querySelector("[data-pick-label]");
      if (lbl) lbl.textContent = added ? "En tu cotización" : "Agregar a mi cotización";
      if (added) {
        var g = fotoVisible();
        if (g) { H.setPhoto(prod.id, g.src); pdpWa.href = H.waUrl(H.singleMessage(prod)); }
      }
    });
    document.addEventListener("halcon:picks", function () {
      var lbl = pickBtn.querySelector("[data-pick-label]");
      if (lbl) lbl.textContent = H.has(prod.id) ? "En tu cotización" : "Agregar a mi cotización";
    });
  }

  /* ══════════ BLOQUE: por qué elegirlo ══════════ */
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

  wrap$("pdpBlocks").innerHTML = blocks.join("");



})();
