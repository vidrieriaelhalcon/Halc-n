/**
 * Vidriería El Halcón — Catálogo y contenido del sitio
 * Cada producto tiene una galería propia (gallery) con varias fotos,
 * para que el cliente vea lo que realmente se le ofrece.
 */
window.EL_HALCON_DATA = {

  /* ══════════ COLECCIONES ══════════ */
  collections: [
    {
      id: "ventanas",
      name: "Ventanas",
      tagline: "Luz natural, controlada y hermética",
      blurb: "Francesas, PVC, tipo europeo y Solaire. Perfilería de aluminio y PVC con sellado contra polvo y lluvia, fabricadas a la medida exacta de tu vano.",
      image: "assets/cat-ventanas.jpg",
      count: 4
    },
    {
      id: "puertas",
      name: "Puertas",
      tagline: "Accesos que ordenan el espacio",
      blurb: "Corredizas, abatibles y embisagradas con vidrio templado, brazo hidráulico y herrajes de acero para uso residencial y comercial intensivo.",
      image: "assets/cat-puertas.jpg",
      count: 3
    },
    {
      id: "vitrinas",
      name: "Vitrinas y Taquilleras",
      tagline: "Tu mercadería, siempre a la vista",
      blurb: "Módulos exhibidores en aluminio y vidrio con entrepaños de canto pulido, gavetas con llave y medidas adaptadas a tu punto de venta.",
      image: "assets/cat-vitrinas.jpg",
      count: 2
    },
    {
      id: "vidrio",
      name: "Vidrio y Espejos",
      tagline: "Corte de precisión a la medida",
      blurb: "Cubiertas para mesas y escritorios, espejos con canto biselado y cortes rectos, redondos o especiales desde 3 mm hasta 10 mm.",
      image: "assets/cat-espejos.jpg",
      count: 1
    },
    {
      id: "metal",
      name: "Aluminio y Metal",
      tagline: "Estructura, seguridad y acabado",
      blurb: "Puertas metálicas reforzadas con pintura anticorrosiva y venta de perfilería de aluminio por mayor y menor para instaladores y proyectos.",
      image: "assets/cat-aluminio.jpg",
      count: 2
    }
  ],

  /* ══════════ PRODUCTOS ══════════ */
  products: [
    {
      id: "ventanas-francesas",
      name: "Ventanas Francesas",
      category: "ventanas",
      categoryLabel: "Ventanas",
      badge: "Clásico & Elegante",
      cover: "assets/ventana-francesa-fachada.jpg",
      shortDesc: "Cuadrícula tradicional con perfilería resistente que aporta luz natural y un estilo atemporal a tu hogar.",
      details:
        "Nuestras ventanas francesas combinan perfilería de aluminio de alta resistencia con divisiones simétricas tipo cuadrícula. Ideales para fachadas, salas y estudios que buscan elegancia y durabilidad. Cada hoja se fabrica a la medida del vano para que el cierre quede parejo y hermético.",
      highlights: [
        { title: "Cuadrícula a tu gusto", text: "Divisiones de 2×3, 3×4 o el diseño que pida tu fachada." },
        { title: "Cierre hermético", text: "Sellado perimetral contra polvo, viento y lluvia." },
        { title: "Acabado duradero", text: "Pintura electrostática en blanco, negro, bronce o natural." }
      ],
      gallery: [
        { src: "assets/ventana-francesa-fachada.jpg", caption: "Fachada residencial con cuadrícula clásica en negro" },
        { src: "assets/ventana-francesa-interior.jpg", caption: "Vista desde sala: luz natural y divisiones simétricas" },
        { src: "assets/cat-ventanas.jpg", caption: "Detalle de perfilería y herrajes de cierre" },
        { src: "assets/ventana-francesa.jpg", caption: "Trabajo en taller: hoja fabricada a la medida" }
      ],
      specs: [
        "Perfilería de aluminio en tonos blanco, negro, bronce o natural",
        "Vidrio claro, bronce, gris o templado",
        "Sellado hermético contra polvo y lluvia",
        "Fabricación exacta a la medida de tu espacio"
      ],
      finishes: ["Blanco", "Negro", "Bronce", "Natural"],
      applications: ["Fachadas", "Salas", "Estudios", "Comercios"]
    },
    {
      id: "ventanas-pvc",
      name: "Ventanas PVC",
      category: "ventanas",
      categoryLabel: "Ventanas",
      badge: "Aislamiento Térmico y Acústico",
      cover: "assets/ventana-pvc-interior.jpg",
      shortDesc: "Perfiles multicámara libres de corrosión que reducen el ruido exterior y mantienen tus espacios frescos.",
      details:
        "Las ventanas de PVC ofrecen un aislamiento superior frente al calor, frío y ruido urbano. Sus uniones garantizan hermeticidad y una larga vida útil sin oxidarse ni deformarse, incluso en clima tropical.",
      highlights: [
        { title: "Multicámara", text: "Perfiles con refuerzo interno que frenan el calor." },
        { title: "Silencio real", text: "Reduce el ruido de calle y vecindario." },
        { title: "Cero corrosión", text: "No se oxida ni requiere pintura." }
      ],
      gallery: [
        { src: "assets/ventana-pvc-interior.jpg", caption: "Perfil multicámara con doble vidrio" },
        { src: "assets/ventana-pvc.jpg", caption: "Instalación terminada en muro de concreto" },
        { src: "assets/cat-ventanas.jpg", caption: "Comparativa de apertura y sello perimetral" }
      ],
      specs: [
        "Perfiles multicámara con refuerzo interno",
        "Excelente aislamiento acústico y térmico",
        "Compatible con vidrio simple, doble o de seguridad",
        "Libre de corrosión y de mínimo mantenimiento"
      ],
      finishes: ["Blanco", "Crema", "Gris antracita"],
      applications: ["Recámaras", "Oficinas", "Zonas ruidosas", "Clima cálido"]
    },
    {
      id: "ventanas-tipo-europeo",
      name: "Ventanas Tipo Europeo",
      category: "ventanas",
      categoryLabel: "Ventanas",
      badge: "Alta Hermeticidad",
      cover: "assets/ventana-europeo-sala.jpg",
      shortDesc: "Líneas modernas, cierre firme y opción de cedazo integrado para máxima comodidad y seguridad.",
      details:
        "Inspiradas en la carpintería arquitectónica europea, destacan por sus perfiles robustos, estética limpia, desplazamiento suave y cierres seguros contra filtraciones. El cedazo puede quedar integrado en el mismo marco.",
      highlights: [
        { title: "Estética limpia", text: "Líneas delgadas que maximizan el vidrio visible." },
        { title: "Cedazo integrado", text: "Protección contra insectos sin marco adicional." },
        { title: "Deslizamiento suave", text: "Rodamientos silenciosos de alta duración." }
      ],
      gallery: [
        { src: "assets/ventana-europeo-sala.jpg", caption: "Corrediza europea con cedazo integrado" },
        { src: "assets/ventana-europeo.jpg", caption: "Instalación real en vivienda" },
        { src: "assets/hero-architecture.jpg", caption: "Integración en arquitectura contemporánea" }
      ],
      specs: [
        "Perfilería robusta y acabado arquitectónico limpio",
        "Deslizamiento suave y cierre hermético",
        "Opción de cedazo integrado contra insectos",
        "Acabados en negro, bronce, blanco y natural"
      ],
      finishes: ["Negro", "Bronce", "Blanco", "Natural"],
      applications: ["Terrazas", "Salas familiares", "Apartamentos", "Locales"]
    },
    {
      id: "ventanas-solaire",
      name: "Ventanas Solaire",
      category: "ventanas",
      categoryLabel: "Ventanas",
      badge: "Ventilación Regulable",
      cover: "assets/ventana-solaire-detalle.jpg",
      shortDesc: "Paletas de vidrio orientables para regular el aire fresco y la luz natural en cocinas, baños y pasillos.",
      details:
        "Las ventanas Solaire son la solución práctica para áreas que requieren ventilación constante y controlada con privacidad. Cada paleta gira sobre un eje de aluminio y se ajusta con un mecanismo resistente.",
      highlights: [
        { title: "Aire a tu medida", text: "Gira las paletas y regula la entrada de aire." },
        { title: "Privacidad", text: "Vidrio bronce o polarizado que filtra la vista." },
        { title: "Ideal en húmedos", text: "Perfecta para baños y cocinas." }
      ],
      gallery: [
        { src: "assets/ventana-solaire-detalle.jpg", caption: "Paletas de vidrio orientables" },
        { src: "assets/cat-ventanas.jpg", caption: "Mecanismo de giro y marco de aluminio" },
        { src: "assets/ventana-pvc.jpg", caption: "Alternativa fija para el mismo vano" }
      ],
      specs: [
        "Paletas de vidrio graduables con mecanismo resistente",
        "Vidrio claro, bronce o polarizado",
        "Fácil limpieza y mantenimiento",
        "Opción de cedazo integrado"
      ],
      finishes: ["Natural", "Blanco", "Negro"],
      applications: ["Baños", "Cocinas", "Pasillos", "Lavanderías"]
    },
    {
      id: "puertas-corredizas",
      name: "Puertas Corredizas",
      category: "puertas",
      categoryLabel: "Puertas",
      badge: "Ahorro de Espacio",
      cover: "assets/puerta-corrediza-terraza.jpg",
      shortDesc: "Deslizamiento suave y vista amplia para conectar oficinas, terrazas o interiores sin ocupar espacio al abrir.",
      details:
        "Fabricadas con rieles reforzados y rodamientos silenciosos, nuestras puertas corredizas de aluminio y vidrio brindan amplitud visual y un tránsito cómodo. Disponibles en 2, 3 o 4 hojas según el claro a cubrir.",
      highlights: [
        { title: "Riel reforzado", text: "Rodamientos silenciosos de alto tránsito." },
        { title: "Vidrio de seguridad", text: "Templado o laminado según el uso." },
        { title: "A la medida", text: "De 2 a 4 hojas según tu espacio." }
      ],
      gallery: [
        { src: "assets/puerta-corrediza-terraza.jpg", caption: "Corrediza de piso a techo hacia terraza" },
        { src: "assets/puertas-corredizas.jpg", caption: "Instalación real con cerradura" },
        { src: "assets/cat-puertas.jpg", caption: "Comparativa corrediza vs. abatible" }
      ],
      specs: [
        "Rieles de aluminio reforzado con rodamientos silenciosos",
        "Vidrio templado o laminado de seguridad",
        "Cerradura con llave para mayor protección",
        "Diseños de 2, 3 o 4 hojas a la medida"
      ],
      finishes: ["Negro", "Natural", "Blanco"],
      applications: ["Terrazas", "Oficinas", "Divisiones", "Balcones"]
    },
    {
      id: "puerta-embisagrada-cuadricula-hielo",
      name: "Puerta Embisagrada con Cuadrícula o Vidrio Hielo",
      category: "puertas",
      categoryLabel: "Puertas",
      badge: "Privacidad & Estilo",
      cover: "assets/puerta-cuadricula-clasica.jpg",
      shortDesc: "Elige entre el encanto de la cuadrícula clásica o la privacidad luminosa del vidrio hielo con cierre hidráulico.",
      details:
        "Puerta abatible con bisagras reforzadas para entradas principales, cocinas, patios o divisiones interiores. Disponible con cuadrícula clásica tradicional o vidrio hielo esmerilado que deja pasar la luz sin mostrar el interior.",
      highlights: [
        { title: "Dos acabados", text: "Cuadrícula clásica o vidrio hielo esmerilado." },
        { title: "Cierre hidráulico", text: "Brazo cierrapuertas opcional para alto tránsito." },
        { title: "Bisagras firmes", text: "Reforzadas para uso diario continuo." }
      ],
      gallery: [
        { src: "assets/puerta-cuadricula-clasica.jpg", caption: "Cuadrícula clásica con marco de aluminio" },
        { src: "assets/puerta-vidrio-hielo.jpg", caption: "Variante en vidrio hielo esmerilado" },
        { src: "assets/cat-puertas.jpg", caption: "Detalle de bisagras y manija" }
      ],
      specs: [
        "Bisagras reforzadas para uso diario continuo",
        "Disponible en cuadrícula clásica o vidrio hielo",
        "Opción de brazo hidráulico cierrapuertas",
        "Chapa de seguridad y sellado perimetral limpio"
      ],
      finishes: ["Natural", "Blanco", "Negro", "Bronce"],
      applications: ["Entradas", "Cocinas", "Patios", "Divisiones"]
    },
    {
      id: "puertas-abatibles",
      name: "Puertas Abatibles",
      category: "puertas",
      categoryLabel: "Puertas",
      badge: "Alto Tráfico",
      cover: "assets/puertas-abatibles.jpg",
      shortDesc: "Puertas de una o dos hojas con haladeras y brazo hidráulico, ideales para comercios, oficinas y hogares.",
      details:
        "Diseñadas para soportar tráfico frecuente con apertura suave, cierre firme y presencia profesional en accesos comerciales y residenciales.",
      highlights: [
        { title: "1 o 2 hojas", text: "Apertura interior o exterior según el local." },
        { title: "Herrajes de acero", text: "Haladeras y brazos hidráulicos de alta resistencia." },
        { title: "Presencia profesional", text: "Vidrio claro o polarizado para tu fachada." }
      ],
      gallery: [
        { src: "assets/puertas-abatibles.jpg", caption: "Doble hoja con brazo hidráulico" },
        { src: "assets/cat-puertas.jpg", caption: "Acabado en marco negro y vidrio claro" },
        { src: "assets/puerta-corrediza-terraza.jpg", caption: "Alternativa corrediza para el mismo acceso" }
      ],
      specs: [
        "Configuración de 1 o 2 hojas con apertura interior/exterior",
        "Compatible con brazo hidráulico y haladeras de acero",
        "Vidrio templado, claro o polarizado",
        "Fabricación sobre medida para tu local u hogar"
      ],
      finishes: ["Natural", "Negro", "Bronce"],
      applications: ["Comercios", "Oficinas", "Clínicas", "Restaurantes"]
    },
    {
      id: "vitrina-de-vidrio",
      name: "Vitrina de Vidrio",
      category: "vitrinas",
      categoryLabel: "Vitrinas y Taquilleras",
      badge: "Exhibición Comercial",
      cover: "assets/vitrina-comercio.jpg",
      shortDesc: "Vitrinas resistentes de aluminio y vidrio con entrepaños pulidos para destacar tus productos con claridad.",
      details:
        "Fabricamos vitrinas exhibidoras funcionales con excelente visibilidad, entrepaños de vidrio de canto pulido y puertas con cerradura para proteger tu mercadería.",
      highlights: [
        { title: "Entrepaños pulidos", text: "Vidrio de canto brillante, seguro al manipular." },
        { title: "Con cerradura", text: "Puertas traseras que protegen tu producto." },
        { title: "Niveles a medida", text: "Ajustamos alturas y cantidad de repisas." }
      ],
      gallery: [
        { src: "assets/vitrina-comercio.jpg", caption: "Vitrina con iluminación en local comercial" },
        { src: "assets/vitrina-vidrio.jpg", caption: "Modelo de mostrador con tres niveles" },
        { src: "assets/cat-vitrinas.jpg", caption: "Estructura de aluminio y puertas con llave" }
      ],
      specs: [
        "Estructura en aluminio natural, negro o champagne",
        "Entrepaños de vidrio con cantos pulidos",
        "Puertas traseras corredizas o abatibles con llave",
        "Medidas y niveles personalizados para tu negocio"
      ],
      finishes: ["Natural", "Negro", "Champagne"],
      applications: ["Tiendas", "Joyerías", "Panaderías", "Farmacias"]
    },
    {
      id: "taquilleras-aluminio-vidrio",
      name: "Taquilleras de Aluminio y Vidrio",
      category: "vitrinas",
      categoryLabel: "Vitrinas y Taquilleras",
      badge: "Módulos & Gavetas",
      cover: "assets/taquillera-modulo.jpg",
      shortDesc: "Módulos y muebles exhibidores de aluminio y vidrio con gavetas seguras para atención al público y comercio.",
      details:
        "Soluciones prácticas y duraderas en aluminio y vidrio con compartimentos y gavetas con llave, ideales para mostradores, ventas y puntos de atención.",
      highlights: [
        { title: "Gavetas con llave", text: "Dinero y documentos siempre resguardados." },
        { title: "Ventanilla de atención", text: "Vidrio protector en el punto de cobro." },
        { title: "Módulo adaptable", text: "Se ajusta a la forma de tu recepción." }
      ],
      gallery: [
        { src: "assets/taquillera-modulo.jpg", caption: "Módulo de atención con ventanilla de vidrio" },
        { src: "assets/taquilleras.jpg", caption: "Taquilleras terminadas en taller" },
        { src: "assets/cat-vitrinas.jpg", caption: "Acabado de perfilería y gavetas" }
      ],
      specs: [
        "Estructura firme en perfilería de aluminio comercial",
        "Gavetas inferiores con haladeras y cerradura",
        "Vidrio protector claro o templado",
        "Diseño adaptable al espacio de tu negocio"
      ],
      finishes: ["Natural", "Blanco", "Negro"],
      applications: ["Bancos", "Clínicas", "Recepción", "Puntos de venta"]
    },
    {
      id: "espejos-cortes-vidrio",
      name: "Espejos y Cortes de Vidrio",
      category: "vidrio",
      categoryLabel: "Vidrio y Espejos",
      badge: "Para Muebles y Mesas",
      cover: "assets/cat-espejos.jpg",
      shortDesc: "Cortes exactos rectos o redondos con canto pulido para cubiertas de mesas, escritorios, muebles y espejos.",
      details:
        "Realizamos cortes de precisión a la medida exacta de tus muebles, mesas de comedor o escritorios, además de espejos nítidos con acabado de canto pulido o biselado.",
      highlights: [
        { title: "Corte de precisión", text: "Rectos, redondos y formas especiales." },
        { title: "3 mm a 10 mm", text: "El espesor correcto para cada uso." },
        { title: "Canto biselado", text: "Acabado brillante que realza el borde." }
      ],
      gallery: [
        { src: "assets/cat-espejos.jpg", caption: "Espejo biselado sobre consola de vidrio" },
        { src: "assets/espejo-bano.jpg", caption: "Espejo a medida en baño moderno" },
        { src: "assets/vidrio-mesa.jpg", caption: "Cubierta redonda de vidrio templado" },
        { src: "assets/espejos-cortes.jpg", caption: "Corte circular en taller, canto pulido" }
      ],
      specs: [
        "Cortes rectos, redondos y formas especiales",
        "Espesores desde 3 mm hasta 10 mm",
        "Canto pulido brillante o biselado",
        "Espejos para baños, salas, comercios y muebles"
      ],
      finishes: ["Claro", "Bronce", "Gris", "Espejo"],
      applications: ["Mesas", "Escritorios", "Baños", "Muebles"]
    },
    {
      id: "puertas-metalicas",
      name: "Puertas Metálicas",
      category: "metal",
      categoryLabel: "Aluminio y Metal",
      badge: "Máxima Seguridad",
      cover: "assets/puerta-metalica.jpg",
      shortDesc: "Puertas metálicas de diseño moderno y estructura reforzada para proteger accesos principales y exteriores.",
      details:
        "Construidas con estructura metálica resistente, soldadura limpia, pintura anticorrosiva y diseños decorativos que combinan seguridad y buena presencia.",
      highlights: [
        { title: "Estructura reforzada", text: "Soldadura limpia y perfil de alta seguridad." },
        { title: "Anticorrosivo", text: "Base y acabado pensados para exteriores." },
        { title: "Diseño a tu gusto", text: "Combinaciones con madera, lámina o vidrio." }
      ],
      gallery: [
        { src: "assets/puerta-metalica.jpg", caption: "Puerta de acceso con detalles decorativos" },
        { src: "assets/cat-aluminio.jpg", caption: "Acabado negro mate con herraje de acero" },
        { src: "assets/promo-halcon.jpg", caption: "Acceso protegido en vivienda" }
      ],
      specs: [
        "Estructura metálica reforzada de alta seguridad",
        "Base anticorrosiva y acabado duradero",
        "Preparación para cerraduras de seguridad",
        "Diseños personalizados y fabricación a la medida"
      ],
      finishes: ["Negro mate", "Anticorrosivo", "Madera"],
      applications: ["Accesos", "Portones", "Bodegas", "Exteriores"]
    },
    {
      id: "aluminio-mayor-menor",
      name: "Aluminio por Mayor y Menor",
      category: "metal",
      categoryLabel: "Aluminio y Metal",
      badge: "Venta Directa",
      cover: "assets/cat-aluminio.jpg",
      shortDesc: "Perfiles, tubos, ángulos y accesorios de aluminio por mayor y menor para instaladores y proyectos propios.",
      details:
        "Contamos con amplio surtido en perfilería de aluminio arquitectónico para ventanas, puertas y vitrinas, con atención tanto a contratistas como a clientes particulares.",
      highlights: [
        { title: "Surtido amplio", text: "Perfiles para ventana, puerta y vitrina." },
        { title: "Por barra o lote", text: "Compra la cantidad exacta que necesitas." },
        { title: "Asesoría técnica", text: "Más de 25 años eligiendo el perfil correcto." }
      ],
      gallery: [
        { src: "assets/cat-aluminio.jpg", caption: "Perfilería arquitectónica en tres acabados" },
        { src: "assets/hero-architecture.jpg", caption: "Aplicación en fachadas de aluminio y vidrio" },
        { src: "assets/showroom-halcon.jpg", caption: "Nuestro punto de venta de perfilería" }
      ],
      specs: [
        "Perfiles para ventanas, puertas y vitrinas",
        "Acabados natural, blanco, negro y bronce",
        "Venta por barra, lote o proyecto completo",
        "Asesoría con más de 25 años de experiencia"
      ],
      finishes: ["Natural", "Blanco", "Negro", "Bronce"],
      applications: ["Instaladores", "Contratistas", "Talleres", "Proyectos"]
    }
  ]
};
