/**
 * Vidriería El Halcón — Sistema de cotización
 * Lista persistente de productos seleccionados, compartida entre
 * index.html y las páginas de producto (localStorage).
 */
window.Halcon = (function () {
  "use strict";

  var DATA = window.EL_HALCON_DATA || { products: [], collections: [] };
  var CFG = window.EL_HALCON_CONFIG || {};
  var KEY = "halcon.quote.v1";
  var NOTE_KEY = "halcon.note.v1";
  var PHOTO_KEY = "halcon.photo.v1";   /* foto que se está viendo, por producto */

  /* ───────── estado ───────── */
  var items = load();          // [{ id, finish }]
  var note = "";
  var subs = [];

  try { note = localStorage.getItem(NOTE_KEY) || ""; } catch (e) { note = ""; }

  /* ───────── foto que el cliente está viendo ───────── */
  /* ══════════ PÁGINAS DE CADA FOTO ══════════
     build-compartir.js deja aquí la lista de páginas que existen
     (p/<producto>/<foto>/), una por cada foto de galería. Con eso
     el enlace de WhatsApp nunca apunta a una página inexistente. */
  function paginasDeFoto(id, nombre) {
    try {
      var lista = window.HALCON_FOTO_PAGINAS || {};
      return !!(lista[id] && lista[id][nombre]);
    } catch (e) { return true; }
  }

  var viewed = {};
  try { viewed = JSON.parse(localStorage.getItem(PHOTO_KEY) || "{}") || {}; } catch (e) { viewed = {}; }

  function photoFor(p) {
    var it = find(p.id);
    return (it && it.photo) || viewed[p.id] || p.cover || p.image;
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return [];
      var arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return [];
      return arr.filter(function (it) {
        return it && typeof it.id === "string" && DATA.products.some(function (p) { return p.id === it.id; });
      });
    } catch (e) { return []; }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
      localStorage.setItem(NOTE_KEY, note);
    } catch (e) { /* modo privado */ }
  }

  function emit() {
    save();
    subs.forEach(function (fn) { try { fn(items.slice()); } catch (e) {} });
  }

  /* ───────── helpers ───────── */
  function product(id) {
    return DATA.products.find(function (p) { return p.id === id; }) || null;
  }
  /** galería = foto de portada del producto + fotos extra (si las hay) */
  function galleryOf(p) {
    var seen = {};
    var list = [];
    function push(src, caption) {
      if (!src || seen[src]) return;
      seen[src] = 1;
      list.push({ src: src, caption: caption || "" });
    }
    push(p.cover || p.image, p.name);
    (p.extra || p.gallery || []).forEach(function (g) {
      if (g && g.src) push(g.src, g.caption);
    });
    return list;
  }

  function collection(id) {
    return DATA.collections.find(function (c) { return c.id === id; }) || null;
  }
  function has(id) { return items.some(function (i) { return i.id === id; }); }
  function find(id) { return items.find(function (i) { return i.id === id; }); }

  function add(id, finish, photo) {
    var p = product(id);
    if (!p) return false;
    if (has(id)) return false;
    items.push({
      id: id,
      finish: finish || (p.finishes && p.finishes[0]) || "",
      extra: "",
      photo: photo || viewed[id] || ""   /* la foto que el cliente estaba viendo */
    });
    emit();
    return true;
  }

  /** guarda la foto que el cliente está mirando; es la que se comparte */
  function setPhoto(id, photo) {
    if (!id || !photo) return false;
    var it = find(id);
    var changed = viewed[id] !== photo || (it && it.photo !== photo);
    if (!changed) return false;
    viewed[id] = photo;
    if (it) it.photo = photo;
    try {
      localStorage.setItem(PHOTO_KEY, JSON.stringify(viewed));
      if (it) save();
    } catch (e) { /* modo privado */ }
    return true;
  }

  function remove(id) {
    var i = items.findIndex(function (it) { return it.id === id; });
    if (i < 0) return false;
    items.splice(i, 1);
    emit();
    return true;
  }

  function toggle(id) {
    if (has(id)) { remove(id); return false; }
    add(id); return true;
  }

  function setFinish(id, finish) {
    var it = find(id);
    if (!it) return;
    it.finish = finish;
    emit();
  }

  function setExtra(id, text) {
    var it = find(id);
    if (!it) return;
    it.extra = String(text || "");
    save();
  }

  /** pasa la foto que se está viendo a los productos que ya están en la lista */
  function syncViewed() {
    var touched = false;
    items.forEach(function (it) {
      if (viewed[it.id] && it.photo !== viewed[it.id]) { it.photo = viewed[it.id]; touched = true; }
    });
    if (touched) save();
    return touched;
  }

  function clear() {
    items = [];
    note = "";
    emit();
  }

  function count() { return items.length; }

  function onChange(fn) {
    subs.push(fn);
    fn(items.slice());
    return function () { subs = subs.filter(function (f) { return f !== fn; }); };
  }

  /* ───────── WhatsApp ───────── */
  function waUrl(msg) {
    var num = String(CFG.whatsappNumber || "").replace(/\D/g, "");
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(msg);
  }

  /* Enlace público de la ficha: al pegarlo en WhatsApp se muestra la foto
     del producto junto al mensaje. */
  function shareUrl(p, photo) {
    /* Las redes sociales no ejecutan JavaScript: solo leen las etiquetas que
       ya vienen escritas en el HTML. Por eso se comparte la página estática
       p/<id>/, que trae la foto del producto en og:image. */
    var SITE = "https://vidrieriaelhalcon.github.io/Halc-n/";
    var base = SITE + "p/" + encodeURIComponent(p.id) + "/";
    /* Cada foto de la galería tiene su propia página (p/<id>/<foto>/), con ESA
       foto ya escrita en og:image. Así la red social muestra exactamente la
       foto que el cliente estaba viendo. */
    var nombre = photo && String(photo).split("/").pop().replace(/\.\w+$/, "");
    if (!nombre || photo === (p.cover || p.image)) return base;
    /* ¿existe la página de ESA foto? Si por lo que sea no existe, se manda la
       portada: el enlace NUNCA debe llevar a una página que no está. */
    if (!paginasDeFoto(p.id, nombre)) return base;
    return base + encodeURIComponent(nombre) + "/";
  }

  /* ══════════ MENSAJES CORTOS ══════════
     Antes cada producto metía su enlace completo (58 caracteres de
     "https://vidrieriaelhalcon.github.io/Halc-n/p/...") y con 5 productos
     el mensaje quedaba lleno de letras azules ilegibles.
     Ahora va UN SOLO enlace: la portada del sitio, que ya trae la vista
     previa con la foto y el nombre. Los productos se leen como lista.
     El enlace de la foto exacta se sigue ofreciendo aparte, con un botón
     (producto.js), para quien lo quiera mandar solo. */
  function urlSitio() {
    return "https://vidrieriaelhalcon.github.io/Halc-n/";
  }

  /* UN producto: se manda el enlace de la ficha, para que WhatsApp
     muestre la foto del producto junto al mensaje. Si el cliente está
     viendo una foto concreta de la galería, se manda esa. */
  function singleMessage(p) {
    return "Hola " + (CFG.companyName || "Vidriería El Halcón") +
      ", me interesa cotizar: *" + p.name + "*." +
      "\n¿Me pueden dar precio y disponibilidad?" +
      "\n\n" + shareUrl(p, photoFor(p));
  }

  function quoteMessage() {
    /* UN solo producto: mismo mensaje que la ficha, para que WhatsApp muestre
       la foto de la ficha (antes salía como lista y se perdía la vista previa) */
    if (items.length === 1) {
      var solo = items[0];
      var pr = product(solo.id);
      if (pr) {
        var uno = "Hola " + (CFG.companyName || "Vidriería El Halcón") +
          ", me interesa cotizar: *" + pr.name + "*.";
        if (solo.finish) uno += "\nAcabado: " + solo.finish + ".";
        if (solo.extra && solo.extra.trim()) uno += "\nMedidas/detalles: " + solo.extra.trim();
        if (note && note.trim()) uno += "\nNota: " + note.trim();
        uno += "\n¿Me pueden dar precio y disponibilidad?";
        uno += "\n\n" + shareUrl(pr, photoFor(pr));
        return uno;
      }
    }

    if (!items.length) {
      return "Hola " + (CFG.companyName || "Vidriería El Halcón") +
        ", vi su portafolio en línea y me gustaría una cotización.";
    }

    var lines = [];
    lines.push("Hola " + (CFG.companyName || "Vidriería El Halcón") + ", quiero cotizar estos productos de su portafolio:");

    items.forEach(function (it, i) {
      var p = product(it.id);
      if (!p) return;
      var line = (i + 1) + ". " + p.name;
      if (it.finish) line += " — acabado: " + it.finish;
      lines.push(line);
      if (it.extra && it.extra.trim()) lines.push("   Medidas/detalles: " + it.extra.trim());
    });

    lines.push("");
    lines.push("Total: " + items.length + (items.length === 1 ? " producto" : " productos") + ".");

    if (note && note.trim()) {
      lines.push("");
      lines.push("Nota: " + note.trim());
    }

    lines.push("");
    lines.push("Los vio en el portafolio: " + urlSitio());
    lines.push("");
    lines.push("¿Me pueden enviar precio, disponibilidad y tiempo de entrega?");
    return lines.join("\n");
  }

  /* grupo del catálogo al que pertenece un producto ("surtimiento" o "portafolio") */
  function project(grupo) {
    var grupos = DATA.grupos || [];
    for (var i = 0; i < grupos.length; i++) {
      if (grupos[i].id === grupo) return grupos[i];
    }
    return null;
  }

  return {
    products: DATA.products,
    grupos: DATA.grupos || [],
    project: project,
    collections: DATA.collections,
    product: product,
    galleryOf: galleryOf,
    collection: collection,
    items: function () { return items.slice(); },
    has: has,
    add: add,
    remove: remove,
    toggle: toggle,
    setFinish: setFinish,
    setExtra: setExtra,
    setPhoto: setPhoto,
    photoFor: photoFor,
    shareUrl: shareUrl,
    urlSitio: urlSitio,
    syncViewed: syncViewed,
    clear: clear,
    count: count,
    onChange: onChange,
    getNote: function () { return note; },
    setNote: function (v) { note = v; save(); },
    waUrl: waUrl,
    singleMessage: singleMessage,
    quoteMessage: quoteMessage
  };
})();
