# Vidriería El Halcón — Sitio web

Portafolio en línea de **Vidriería El Halcón**: ventanas, puertas, vitrinas, espejos,
puertas metálicas y venta de aluminio por mayor y menor.

**Sitio publicado:** <https://vidrieriaelhalcon.github.io/Halc-n/>

---

## Cómo está armado

Sitio estático puro (HTML + CSS + JavaScript, sin build ni dependencias). Se publica
automáticamente con **GitHub Pages** desde la rama `main`.

| Archivo | Para qué sirve |
|---|---|
| `index.html` | Página principal: hero, colecciones, portafolio, obras reales, proceso y nosotros |
| `producto.html` | Ficha de producto con galería completa, especificaciones y relacionados |
| `styles.css` | Sistema de diseño completo (tokens, componentes, responsive) |
| `data.js` | **Contenido editable:** colecciones y los 11 productos |
| `works.js` | **Fotos de obras reales** (lista a llenar) |
| `config.js` | **Datos de contacto:** WhatsApp, teléfono y nombre del negocio |
| `quote.js` | Sistema de cotización (lista persistente en `localStorage`) |
| `shared.js` | Componentes comunes: header, panel de cotización, lightbox, avisos |
| `app.js` | Lógica de la página principal (filtros, búsqueda, tarjetas) |
| `producto.js` | Lógica de la ficha de producto |
| `404.html` | Redirección de respaldo para GitHub Pages |
| `assets/` | **Fotografías originales del negocio** + `logo-halcon.png` |
| `assets/referencia/` | Renders de apoyo (no son fotos del taller) |

### Cómo navega el visitante

```
Inicio  →  Colección (Ventanas, Puertas…)  →  Ficha del producto + galería
                                              ↓
                            "+ Agregar a mi cotización"
                                              ↓
                    Panel "Mi cotización" → un solo mensaje de WhatsApp
```

La selección de productos **se conserva al pasar de una página a otra** gracias a
`localStorage`, y el mensaje de WhatsApp se genera con todos los productos,
sus acabados y las medidas que el cliente haya escrito.

---

## Cómo editar el contenido

### Cambiar el número de WhatsApp o el teléfono

En `config.js`:

```js
window.EL_HALCON_CONFIG = {
  whatsappNumber: "50373060376",   // solo dígitos, con código de país
  whatsappDisplay: "7306-0376",    // como se muestra en pantalla
  phoneDisplay: "2281-5247"
};
```

> Si cambias el número, actualiza también el texto visible en `index.html` y
> `producto.html` (aparece como `7306-0376` en el pie de página).

### Regla de imágenes

- **`assets/`** → solo fotografías originales del negocio. Cada tarjeta, cada
  mosaico de colección y las secciones principales usan **una foto distinta**,
  sin repetir imagen ni nombre entre tarjetas.
- **`assets/referencia/`** → renders de apoyo. Solo aparecen *después* de la foto
  original en la galería de la ficha, nunca como portada.

### Agregar fotos de obras reales

Edita `works.js`:

```js
window.EL_HALCON_WORKS = [
  { src: "assets/obra-01.jpg", caption: "Ventanal para casa en Soyapango" },
  { src: "assets/obra-02.jpg", caption: "Vitrina para panadería", size: "tall" },
];
```

Mientras la lista esté vacía, la sección muestra un aviso de espacio reservado
con un botón para pedir fotos por WhatsApp.

### Agregar, quitar o editar un producto

Todo vive en `data.js`, arreglo `products`. La estructura de un producto:

```js
{
  id: "ventanas-francesas",           // único, sin espacios ni acentos
  name: "Ventanas Francesas",
  category: "ventanas",               // ventanas | puertas | vitrinas | vidrio | metal
  categoryLabel: "Ventanas",
  badge: "Clásico & Elegante",
  cover: "assets/ventana-francesa.jpg",   // SIEMPRE foto original del negocio
  shortDesc: "…",                     // aparece en la tarjeta
  details: "…",                       // aparece en la ficha
  highlights: [                       // exactamente 3 bloques "Por qué elegirlo"
    { title: "…", text: "…" }
  ],
  extra: [                            // fotos de apoyo; la portada se agrega sola
    { src: "assets/referencia/…jpg", caption: "Descripción de la foto" }
  ],
  specs: ["…"],                       // lista de especificaciones
  finishes: ["Blanco", "Negro"],      // opciones del selector de acabado
  applications: ["Fachadas", "Salas"] // etiquetas "Ideal para"
}
```

Para agregar fotos: cópialas a `assets/`, redimensiónalas a 1600 px de ancho máximo
y agrégalas al arreglo `gallery`.

---

## Ver el sitio en tu computadora

**Opción rápida (Python):**

```bash
python3 -m http.server 8000
```

**Windows (PowerShell):**

```powershell
./serve.ps1
```

Luego abre <http://localhost:8000>.

---

## Publicar cambios

1. Edita los archivos.
2. Confirma y sube a `main`:

```bash
git add .
git commit -m "Descripción del cambio"
git push origin main
```

3. GitHub Pages republica el sitio en 1–2 minutos.
   El progreso se ve en la pestaña **Actions** del repositorio.

---

## Notas de diseño

- **Tipografías:** Fraunces (títulos, serif editorial), Outfit (interfaz) y DM Sans (texto).
- **Paleta:** obsidiana `#0d0c0b`, hueso `#f7f4ee`, rojo Halcón `#c0131b`, oro `#b9985a`.
  El encabezado y el pie usan **negro puro** (`#000000`) para que el logo
  transparente se integre sin que se note el borde.
- **Responsive:** puntos de quiebre en 1080 px, 820 px y 640 px.
- **Accesibilidad:** foco visible, `alt` en todas las imágenes, navegación por teclado
  en galerías (← → Esc) y respeto a `prefers-reduced-motion`.
- **Rendimiento:** imágenes optimizadas (de 8.2 MB a 4.1 MB sin pérdida visible),
  `loading="lazy"` en todo lo que está fuera de pantalla.

---

## Pendientes sugeridos

- Reemplazar los renders de `assets/referencia/` por fotografías de trabajos
  reales cuando estén disponibles.
- Confirmar nombres, descripciones y acabados de cada producto.
- Agregar precios si se decide publicarlos.
- Dominio propio (`vidrieriaelhalcon.com`) apuntando a GitHub Pages.
