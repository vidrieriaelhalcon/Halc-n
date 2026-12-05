/**
 * Vidriería El Halcón — UI compartida entre index y página de producto
 * Header, drawer de cotización, lightbox y avisos.
 */
window.UI = (function () {
  "use strict";

  var H = window.Halcon;

  /* ══════════ AUTOACTUALIZACIÓN ══════════
     GitHub Pages fuerza Cache-Control: max-age=600 en todo y no se
     puede cambiar. Si el cliente ya tiene la página en caché y hay una
     versión nueva en el servidor, se recarga sola una vez para que vea
     siempre lo último, sin borrar caché a mano.
     - no hace nada sin conexión
     - respeta a quien tenga ahorro de datos
     - nunca entra en bucle: una sola recarga por sesión de página  */
  (function autoActualizar() {
    try {
      var clave = "halcon.version";
      var guardado = localStorage.getItem(clave);
      /* sonda con marca de tiempo: jamás sale de la caché */
      fetch("index.html?actualizar=" + Date.now(), { cache: "no-store" })
        .then(function (r) { return r.ok ? r.text() : null; })
        .then(function (html) {
          if (!html) return;
          /* la huella de styles.css es el marcador de versión del sitio */
          var m = html.match(/styles\.css\?v=([a-f0-9]{6,})/);
          if (!m) return;
          var ahora = m[1];
          if (!guardado) { localStorage.setItem(clave, ahora); return; }
          if (guardado === ahora) {
            localStorage.setItem(clave, ahora);
            return;
          }
          /* cambiaron los estilos o los scripts: recargar una vez */
          if (sessionStorage.getItem("halcon.recargado") === ahora) {
            localStorage.setItem(clave, ahora);
            return;
          }
          sessionStorage.setItem("halcon.recargado", ahora);
          localStorage.setItem(clave, ahora);
          location.reload();
        })
        .catch(function () { /* sin red: se queda como está */ });
    } catch (e) { /* navegador muy viejo o modo privado: no pasa nada */ }
  })();

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  };

  /* ══════════ HEADER ══════════ */
  var burger = $("#burger"), mobileNav = $("#mobileNav");
  if (burger && mobileNav) {
    burger.addEventListener("click", function () {
      var open = mobileNav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    $$("a", mobileNav).forEach(function (a) {
      a.addEventListener("click", function () {
        mobileNav.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  var yr = $("#yr");
  if (yr) yr.textContent = new Date().getFullYear();

  /* collage del pie: ir a una colección del portafolio (funciona desde producto.html) */
  $$("[data-goto]").forEach(function (a) {
    a.addEventListener("click", function () {
      try { sessionStorage.setItem("halcon.cat", a.dataset.goto); } catch (e) {}
    });
  });

  var ftrWa = $("#ftrWa");
  if (ftrWa) {
    ftrWa.href = H.waUrl("Hola Vidriería El Halcón, vi su portafolio en línea y quisiera una cotización.");
  }

  /* ══════════ TOAST ══════════ */
  var toastEl = $("#toast"), toastTimer = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-on"); }, 2300);
  }

  /* ══════════ LIGHTBOX ══════════ */
  var lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
  var lbList = [], lbIdx = 0;

  function paintLb() {
    var it = lbList[lbIdx];
    if (!it) return;
    lbImg.src = vFoto(it.src);
    lbImg.alt = it.caption || "";
    if (it.caption) {
      lbCap.textContent = it.caption;
      lbCap.style.display = "block";
    } else {
      lbCap.textContent = "";
      lbCap.style.display = "none";
    }
    var single = lbList.length < 2;
    $$(".lb__nav").forEach(function (b) { b.style.display = single ? "none" : "grid"; });
    /* la foto que se está viendo en grande es la que se comparte al cotizar */
    document.dispatchEvent(new CustomEvent("halcon:photo", { detail: it.src }));
  }

  function openLb(list, idx) {
    if (!lb) return;
    lbList = list || [];
    lbIdx = idx || 0;
    paintLb();
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function stepLb(d) {
    if (!lbList.length) return;
    lbIdx = (lbIdx + d + lbList.length) % lbList.length;
    paintLb();
  }

  function closeLb() {
    if (!lb) return;
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    if (!drawer.classList.contains("is-open")) document.body.style.overflow = "";
  }

  if (lb) {
    lb.addEventListener("click", function (e) {
      if (e.target.dataset.lbClose) { closeLb(); return; }
      var st = e.target.closest("[data-lb-step]");
      if (st) { stepLb(parseInt(st.dataset.lbStep, 10)); return; }
      if (e.target === lb) closeLb();
    });
    if (lbImg) lbImg.addEventListener("click", function () { stepLb(1); });
  }

  document.addEventListener("keydown", function (e) {
    if (lb && lb.classList.contains("is-open")) {
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowRight") stepLb(1);
      if (e.key === "ArrowLeft") stepLb(-1);
      return;
    }
    if (drawer && drawer.classList.contains("is-open") && e.key === "Escape") closeDrawer();
  });

  /* ══════════ DRAWER DE COTIZACIÓN ══════════ */
  var drawer = $("#drawer");
  var drawerBody = $("#drawerBody"), drawerSub = $("#drawerSub"),
      drawerFoot = $("#drawerFoot"), drawerWa = $("#drawerWa"),
      drawerClear = $("#drawerClear"), generalNote = $("#generalNote");

  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    paintDrawer();
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    if (!lb.classList.contains("is-open")) document.body.style.overflow = "";
  }

  function paintDrawer() {
    if (!drawer) return;
    var items = H.items();
    /* la miniatura del panel es la foto que se está viendo en la ficha */
    if (typeof H.syncViewed === "function") H.syncViewed();

    drawerSub.textContent = items.length
      ? items.length + (items.length === 1 ? " producto seleccionado" : " productos seleccionados")
      : "Todavía no has agregado productos";

    /* el enlace siempre refleja la selección actual */
    if (drawerWa) drawerWa.href = H.waUrl(H.quoteMessage());
    if (generalNote) generalNote.value = H.getNote();

    if (!items.length) {
      drawerBody.innerHTML =
        '<div class="drawer__empty">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>' +
          '<p>Marca el botón <strong>+</strong> en los productos que te interesan y aparecerán aquí para armar una sola cotización.</p>' +
          '<a href="index.html#portafolio" class="btn btn--outline btn--sm">Ir al portafolio</a>' +
        '</div>';
      drawerFoot.style.display = "none";
      return;
    }

    drawerFoot.style.display = "";
    drawerBody.innerHTML = items.map(function (it) {
      var p = H.product(it.id);
      if (!p) return "";
      var finishes = p.finishes || [];
      var sel = finishes.length
        ? '<select class="qi__sel" data-finish="' + esc(p.id) + '" aria-label="Acabado de ' + esc(p.name) + '">' +
            finishes.map(function (f) {
              return '<option value="' + esc(f) + '"' + (f === it.finish ? " selected" : "") + '>' + esc(f) + '</option>';
            }).join("") +
          '</select>'
        : "";
      return '<div class="qi" data-id="' + esc(p.id) + '">' +
        '<img class="qi__img" src="' + esc(it.photo || p.cover || p.image) + '" alt="" />' +
        '<div class="qi__main">' +
          '<p class="qi__name">' + esc(p.name) + '</p>' +
          (sel ? '<div class="qi__opts">' + sel + '</div>' : "") +
          '<input class="qi__inp" type="text" placeholder="Medidas o notas (opcional)" ' +
            'data-note-for="' + esc(p.id) + '" value="' + esc(it.extra || "") + '" />' +
        '</div>' +
        '<button class="qi__rm" data-rm="' + esc(p.id) + '" aria-label="Quitar ' + esc(p.name) + '">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>' +
        '</button>' +
      '</div>';
    }).join("");

  }

  if (drawer) {
    drawer.addEventListener("click", function (e) {
      if (e.target.dataset.close) { closeDrawer(); return; }
      var rm = e.target.closest("[data-rm]");
      if (rm) {
        H.remove(rm.dataset.rm);
        paintDrawer();
        syncPicks();
        toast("Producto quitado de la lista");
        return;
      }
    });

    drawerBody.addEventListener("change", function (e) {
      var sel = e.target.closest("[data-finish]");
      if (sel) {
        H.setFinish(sel.dataset.finish, sel.value);
        drawerWa.href = H.waUrl(H.quoteMessage());
        return;
      }
      var inp = e.target.closest("[data-note-for]");
      if (inp) {
        H.setExtra(inp.dataset.noteFor, inp.value);
        drawerWa.href = H.waUrl(H.quoteMessage());
      }
    });

    drawerBody.addEventListener("input", function (e) {
      var inp = e.target.closest("[data-note-for]");
      if (inp) {
        H.setExtra(inp.dataset.noteFor, inp.value);
        drawerWa.href = H.waUrl(H.quoteMessage());
      }
    });
  }

  if (generalNote) {
    generalNote.addEventListener("input", function () {
      H.setNote(generalNote.value);
      if (drawerWa) drawerWa.href = H.waUrl(H.quoteMessage());
    });
  }

  if (drawerWa) {
    drawerWa.addEventListener("click", function () {
      if (typeof H.syncViewed === "function") H.syncViewed();
      drawerWa.href = H.waUrl(H.quoteMessage());
    });
  }

  if (drawerClear) {
    drawerClear.addEventListener("click", function () {
      H.clear();
      paintDrawer();
      syncPicks();
      toast("Lista vaciada");
    });
  }

  /* ══════════ CONTADORES / FAB ══════════ */
  var fab = $("#fab"), fabCount = $("#fabCount"),
      hdrCount = $("#hdrCount"), hdrQuote = $("#hdrQuote"),
      ftrQuote = $("#ftrQuote");

  function bump() {
    if (!hdrCount) return;
    hdrCount.classList.remove("is-pop");
    void hdrCount.offsetWidth;
    hdrCount.classList.add("is-pop");
  }

  /* Actualiza cualquier botón con [data-pick] y las tarjetas */
  function syncPicks() {
    $$("[data-pick]").forEach(function (btn) {
      var id = btn.dataset.pick;
      var on = H.has(id);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.title = on ? "Quitar de mi cotización" : "Agregar a mi cotización";
      btn.setAttribute("aria-label", btn.title);
      var card = btn.closest(".card");
      if (card) card.classList.toggle("is-picked", on);
    });
    document.dispatchEvent(new CustomEvent("halcon:picks"));
  }

  function bindPick(btn, label) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var id = btn.dataset.pick;
      if (!id) return;
      var added = H.toggle(id);
      syncPicks();
      bump();
      if (typeof label === "function") label(added);
      toast(added ? "Agregado a tu cotización" : "Quitado de tu cotización");
    });
  }

  H.onChange(function (items) {
    var n = items.length;
    if (hdrCount) {
      hdrCount.textContent = n;
      hdrCount.dataset.empty = n ? "false" : "true";
    }
    if (fabCount) fabCount.textContent = n;
    if (fab) fab.classList.toggle("hidden", n === 0);
    if (drawer && drawer.classList.contains("is-open")) paintDrawer();
    document.dispatchEvent(new CustomEvent("halcon:count", { detail: n }));
  });

  [hdrQuote, fab, ftrQuote].forEach(function (b) {
    if (b) b.addEventListener("click", openDrawer);
  });

  /* ══════════ FOTOS SIN CACHÉ VIEJA ══════════
     Las fotos pesan y conviene que el navegador se las guarde. Se les
     pone la fecha de la última publicación: si la foto cambia, cambia
     la URL y se descarga; si no, se sirve del caché y carga rápido. */
  var vFotos = (function () {
    try {
      var m = (document.documentElement.getAttribute("data-version") || "");
      if (m) return m;
      var l = document.querySelector('link[rel="stylesheet"][href*="styles.css?v="]');
      if (l) {
        var h = l.getAttribute("href").match(/v=([a-f0-9]{6,})/);
        if (h) return h[1];
      }
    } catch (e) {}
    return "";
  })();

  function vFoto(src) {
    if (!src || !vFotos) return src;
    if (/^(data:|blob:|https?:)/.test(src)) return src;
    if (src.indexOf("?") > -1) return src;
    return src + "?v=" + vFotos;
  }

  return {
    $: $, $$: $$, esc: esc, vFoto: vFoto,
    lbPhoto: function () { var it = lbList[lbIdx]; return it ? it.src : ""; },
    toast: toast, bump: bump,
    openLb: openLb, closeLb: closeLb, stepLb: stepLb,
    openDrawer: openDrawer, closeDrawer: closeDrawer, paintDrawer: paintDrawer,
    syncPicks: syncPicks, bindPick: bindPick,
    isLbOpen: function () { return lb && lb.classList.contains("is-open"); },
    lbIndex: function () { return lbIdx; }
  };
})();
