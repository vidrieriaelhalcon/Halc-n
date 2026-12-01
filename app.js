(function () {
  "use strict";

  var C = window.EL_HALCON_CONFIG || {};
  var P = window.EL_HALCON_PRODUCTS || [];

  /* ── DOM refs ── */
  var grid      = document.getElementById("grid");
  var empty     = document.getElementById("empty");
  var search    = document.getElementById("searchInput");
  var pills     = document.querySelectorAll(".pill");
  var resetBtn  = document.getElementById("resetBtn");

  var modal     = document.getElementById("modal");
  var modalX    = document.getElementById("modalX");
  var mImg      = document.getElementById("mImg");
  var mCat      = document.getElementById("mCat");
  var mVars     = document.getElementById("mVars");
  var mBadge    = document.getElementById("mBadge");
  var mTitle    = document.getElementById("mTitle");
  var mDesc     = document.getElementById("mDesc");
  var mSpecs    = document.getElementById("mSpecs");
  var qDim      = document.getElementById("qDim");
  var qNote     = document.getElementById("qNote");
  var mWa       = document.getElementById("mWa");

  var activeCat = "todos";
  var query     = "";
  var activeProd = null;

  /* ── helpers ── */
  function waUrl(msg) {
    var num = String(C.whatsappNumber || "").replace(/\D/g, "");
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(msg);
  }

  function quoteMsg(p, dim, note) {
    var m = "Hola " + (C.companyName || "Vidriería El Halcón") +
            ", me interesa cotizar: *" + p.name + "*.";
    if (dim && dim.trim()) m += "\n• Medidas: " + dim.trim();
    if (note && note.trim()) m += "\n• Detalles: " + note.trim();
    m += "\n¿Me pueden dar precio y disponibilidad?";
    return m;
  }

  /* ── static WA links ── */
  function initLinks() {
    var gen = waUrl("Hola " + (C.companyName || "Vidriería El Halcón") +
                    ", vi su catálogo en línea y me gustaría una cotización.");
    var aboutWa = document.getElementById("aboutWa");
    if (aboutWa) aboutWa.href = gen;
    var yr = document.getElementById("yr");
    if (yr) yr.textContent = new Date().getFullYear();
  }

  /* ── category counts ── */
  function setCounts() {
    var c = { todos: P.length, ventanas: 0, puertas: 0, vitrinas: 0, vidrio: 0, metal: 0 };
    P.forEach(function (p) { if (c[p.category] !== undefined) c[p.category]++; });
    Object.keys(c).forEach(function (k) {
      var el = document.getElementById("n-" + k);
      if (el) el.textContent = c[k];
    });
  }

  /* ── render grid ── */
  function render() {
    var q = query.trim().toLowerCase();
    var list = P.filter(function (p) {
      if (activeCat !== "todos" && p.category !== activeCat) return false;
      if (!q) return true;
      return (p.name + " " + p.shortDesc + " " + p.categoryLabel + " " + p.badge)
        .toLowerCase().indexOf(q) !== -1;
    });

    grid.innerHTML = "";
    if (!list.length) { empty.classList.remove("hidden"); return; }
    empty.classList.add("hidden");

    var frag = document.createDocumentFragment();
    list.forEach(function (p) {
      var card = document.createElement("article");
      card.className = "card";
      var href = waUrl(quoteMsg(p));
      var vars = p.variants
        ? '<div class="card__variants">' +
          p.variants.map(function (v, i) {
            return '<button class="card__var' + (i === 0 ? ' active' : '') +
                   '" data-vimg="' + v.image + '">' + v.label + '</button>';
          }).join("") + '</div>'
        : "";

      card.innerHTML =
        '<div class="card__img js-open" data-id="' + p.id + '">' +
          '<img src="' + p.image + '" alt="' + p.name + '" loading="lazy"/>' +
          '<span class="card__tag">' + p.categoryLabel + '</span>' +
          vars +
        '</div>' +
        '<div class="card__body">' +
          '<h3 class="card__name">' + p.name + '</h3>' +
          '<p class="card__desc">' + p.shortDesc + '</p>' +
          '<div class="card__btns">' +
            '<button class="btn btn--outline btn--sm js-open" data-id="' + p.id + '">Detalles</button>' +
            '<a href="' + href + '" target="_blank" rel="noopener" class="btn btn--wa btn--sm">' +
              '<span class="wa-icon"></span> Cotizar por WhatsApp</a>' +
          '</div>' +
        '</div>';

      frag.appendChild(card);
    });
    grid.appendChild(frag);
  }

  /* ── modal ── */
  function updateMWa() {
    if (!activeProd) return;
    mWa.href = waUrl(quoteMsg(activeProd, qDim.value, qNote.value));
  }

  function openModal(id) {
    var p = P.find(function (x) { return x.id === id; });
    if (!p) return;
    activeProd = p;
    mImg.src = p.image; mImg.alt = p.name;
    mCat.textContent = p.categoryLabel;
    mBadge.textContent = p.badge;
    mTitle.textContent = p.name;
    mDesc.textContent = p.details;
    mSpecs.innerHTML = (p.specs || []).map(function (s) { return "<li>" + s + "</li>"; }).join("");

    if (p.variants && p.variants.length) {
      mVars.innerHTML = p.variants.map(function (v, i) {
        return '<button class="card__var' + (i === 0 ? ' active' : '') +
               '" data-vimg="' + v.image + '">' + v.label + '</button>';
      }).join("");
      mVars.classList.remove("hidden");
    } else {
      mVars.innerHTML = ""; mVars.classList.add("hidden");
    }

    qDim.value = ""; qNote.value = "";
    updateMWa();
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.add("hidden");
    document.body.style.overflow = "";
    activeProd = null;
  }

  function setCat(cat) {
    activeCat = cat;
    pills.forEach(function (p) {
      var on = p.dataset.cat === cat;
      p.classList.toggle("active", on);
      p.setAttribute("aria-selected", on ? "true" : "false");
    });
    render();
  }

  /* ── events ── */
  pills.forEach(function (p) {
    p.addEventListener("click", function () { setCat(p.dataset.cat); });
  });

  search.addEventListener("input", function (e) { query = e.target.value; render(); });
  resetBtn.addEventListener("click", function () { query = ""; search.value = ""; setCat("todos"); });

  grid.addEventListener("click", function (e) {
    var vb = e.target.closest(".card__var");
    if (vb) {
      e.stopPropagation();
      var wrap = vb.closest(".card__img");
      wrap.querySelector("img").src = vb.dataset.vimg;
      wrap.querySelectorAll(".card__var").forEach(function (b) { b.classList.remove("active"); });
      vb.classList.add("active");
      return;
    }
    var t = e.target.closest(".js-open");
    if (t) openModal(t.dataset.id);
  });

  mVars.addEventListener("click", function (e) {
    var vb = e.target.closest(".card__var");
    if (!vb) return;
    mImg.src = vb.dataset.vimg;
    mVars.querySelectorAll(".card__var").forEach(function (b) { b.classList.remove("active"); });
    vb.classList.add("active");
  });

  [qDim, qNote].forEach(function (inp) { inp.addEventListener("input", updateMWa); });
  modalX.addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) closeModal();
  });

  /* ── init ── */
  initLinks();
  setCounts();
  render();
})();
