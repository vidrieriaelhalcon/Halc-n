/**
 * Vidriería El Halcón — Catálogo
 *
 * REGLAS DE ESTE ARCHIVO
 *  · Cada tarjeta usa UNA fotografía propia, sin repetir imagen ni nombre.
 *  · `cover` es siempre una de las fotos originales del negocio (carpeta assets).
 *  · `gallery` solo lleva fotos EXTRA (renders de apoyo); el `cover` se agrega
 *    automáticamente al inicio de la galería.
 *  · Los productos están pendientes de confirmar: aquí solo van los nombres
 *    que ya existen en el material del negocio.
 */
window.EL_HALCON_DATA = {

  /* ══════════ COLECCIONES ══════════ */
  collections: [
    {
      id: "ventanas",
      name: "Ventanas",
      tagline: "Luz natural, controlada y hermética",
      blurb: "Perfilería de aluminio y PVC con sellado contra polvo y lluvia, fabricada a la medida exacta de tu vano.",
      image: "assets/ventana-francesa.jpg"
    },
    {
      id: "puertas",
      name: "Puertas",
      tagline: "Accesos que ordenan el espacio",
      blurb: "Corredizas, abatibles y embisagradas con vidrio templado, brazo hidráulico y herrajes de acero.",
      image: "assets/puertas-corredizas.jpg"
    },
    {
      id: "vitrinas",
      name: "Vitrinas",
      tagline: "Tu mercadería, siempre a la vista",
      blurb: "Módulos exhibidores en aluminio y vidrio con entrepaños de canto pulido y puertas con llave.",
      image: "assets/vitrina-vidrio.jpg"
    },
    {
      id: "vidrio",
      name: "Espejos y cortes",
      tagline: "Corte de precisión a la medida",
      blurb: "Espejos en formas clásicas y especiales, y cubiertas para mesas o escritorios con canto pulido o biselado.",
      image: "assets/espejos.jpg"
    },
    {
      id: "felpa",
      name: "Felpa y accesorios",
      tagline: "Para ventaneros y proyectos",
      blurb: "Felpa para el sello de ventanas corredizas y baquelitas negras o blancas para las ventanas francesas. Disponible por mayor para talleres, vidrierías e instaladores.",
      image: "assets/felpa-1.jpg"
    },
    {
      id: "metal",
      name: "Aluminio y metal",
      tagline: "Estructura, seguridad y acabado",
      blurb: "Puertas metálicas reforzadas con pintura anticorrosiva y perfilería de aluminio por mayor y menor.",
      image: "assets/puerta-metalica.jpg"
    }
  ],

  /* ══════════ GRUPOS DEL CATÁLOGO ══════════
     Dos bloques en la página de inicio:
       · portafolio   → lo que el cliente manda a hacer a su medida
       · surtimiento  → lo que el taller vende suelto a otros talleres
     El orden de `lineas` es el orden en que salen las tarjetas. */
  grupos: [
    {
      id: "portafolio",
      eyebrow: "01 — Catálogo",
      title: "Todo lo que podemos fabricar para ti",
      lede: "Abre la ficha de cada producto para ver sus detalles. Marca con el + los que te interesan y arma una sola cotización al final.",
      /* todo lo que no esté listado abajo entra aquí, en el orden del archivo */
      resto: true
    },
    {
      id: "surtimiento",
      eyebrow: "02 — Para talleres",
      title: "Surtimiento a su taller",
      lede: "Material que tenemos en existencia para vidrierías, ventaneros e instaladores. Se vende suelto, sin pedido mínimo: llega, lo escoge y se lo lleva.",
      /* primero el aluminio y la felpa, después lo que se agregue */
      lineas: ["aluminio-mayor-menor", "baquelitas", "felpa"]
    }
  ],

  /* ══════════ PRODUCTOS (1 foto original por tarjeta) ══════════ */
  products: [

    /* ─────────── VENTANAS (4 fotos originales) ─────────── */
    {
      id: "ventanas-francesas",
      name: "Ventanas Francesas",
      category: "ventanas",
      categoryLabel: "Ventanas",
      badge: "Clásico & Elegante",
      cover: "assets/ventana-francesa.jpg",
      shortDesc: "Cuadrícula tradicional con perfilería resistente, corrediza, que aporta luz natural y un estilo atemporal a tu hogar.",
      details:
        "Nuestras ventanas francesas son corredizas y combinan perfilería de aluminio de alta resistencia con divisiones simétricas tipo cuadrícula. Ideales para fachadas, salas y estudios que buscan elegancia y durabilidad.",
      highlights: [
        { title: "Cuadrícula a tu gusto", text: "Divisiones de 2×3, 3×4 o el diseño que pida tu fachada." },
        { title: "Cierre hermético", text: "Sellado perimetral contra polvo, viento y lluvia." },
        { title: "Acabado duradero", text: "Pintura electrostática en blanco, negro, bronce o natural." }
      ],
      extra: [
        { src: "assets/ventana-francesa-2.jpg", caption: "Corrediza de dos hojas en perfil oscuro" }
      ],
      specs: [
        "Perfilería de aluminio en tonos blanco, negro, bronce o natural",
        "Vidrio claro, bronce, gris o templado",
        "Sellado hermético contra polvo y lluvia",
        "Fabricación exacta a la medida de tu espacio"
      ],
      finishes: ["Blanco", "Negro"],
      applications: ["Fachadas", "Salas", "Estudios", "Comercios"]
    },
    {
      id: "ventanas-pvc",
      name: "Ventanas PVC",
      category: "ventanas",
      categoryLabel: "Ventanas",
      badge: "Aislamiento Térmico y Acústico",
      cover: "assets/ventana-pvc.jpg",
      shortDesc: "Ventanas corredizas de perfiles multicámara, con alta resistencia a la corrosión, que reducen el ruido exterior y mantienen tus espacios frescos.",
      details:
        "Las ventanas de PVC son corredizas y ofrecen un aislamiento superior frente al calor, frío y ruido urbano. Sus uniones están pensadas para mantener el cierre hermético y una larga vida útil, con alta resistencia a la corrosión y a la deformación.",
      highlights: [
        { title: "Multicámara", text: "Perfiles con refuerzo interno que frenan el calor." },
        { title: "Silencio real", text: "Reduce el ruido de calle y vecindario." },
        { title: "Alta resistencia", text: "No requiere pintura y resiste la corrosión." }
      ],
      extra: [
        { src: "assets/ventana-pvc-3.jpg", caption: "Línea oscura con apertura corrediza" }
      ],
      specs: [
        "Perfiles multicámara con refuerzo interno",
        "Excelente aislamiento acústico y térmico",
        "Compatible con vidrio simple, doble o de seguridad",
        "Alta resistencia a la corrosión y de mínimo mantenimiento"
      ],
      finishes: ["Blanco", "Negro", "Color madera"],
      applications: ["Recámaras", "Oficinas", "Zonas ruidosas", "Clima cálido"]
    },
    {
      /* la foto que estaba guardada en la ficha de Ventanas PVC es esta:
         la ventana embisagrada del taller. Tiene su tarjeta propia. */
      id: "ventana-embisagrada",
      name: "Ventana Embisagrada",
      category: "ventanas",
      categoryLabel: "Ventanas",
      badge: "Abre hacia afuera",
      cover: "assets/ventana-embisagrada.jpg",
      shortDesc: "Ventana de dos hojas que abren hacia afuera, con bisagras a la vista y cierre central.",
      details:
        "Ventana embisagrada de dos hojas abatibles, con bisagras a la vista y cierre central. La fabricamos a la medida de su vano, en perfilería de aluminio o PVC, con el vidrio que pida el proyecto.",
      highlights: [
        { title: "Dos hojas abatibles", text: "Abren hacia afuera y dejan el vano libre." },
        { title: "Bisagras a la vista", text: "Herraje firme, fácil de ajustar con el tiempo." },
        { title: "A la medida", text: "Perfilería cortada para su espacio exacto." }
      ],
      extra: [],
      specs: [
        "Dos hojas abatibles con bisagras a la vista",
        "Perfilería de aluminio o PVC a la medida del vano",
        "Cierre central y sellado perimetral",
        "Vidrio claro, bronce, gris o templado"
      ],
      finishes: ["Blanco", "Negro", "Natural"],
      applications: ["Fachadas", "Salas", "Recámaras", "Terrazas"]
    },
    {
      id: "ventanas-tipo-europeo",
      name: "Ventanas Tipo Europeo",
      category: "ventanas",
      categoryLabel: "Ventanas",
      badge: "Alta Hermeticidad",
      cover: "assets/ventana-europeo.jpg",
      shortDesc: "Ventanas corredizas de líneas modernas, cierre firme y opción de cedazo integrado para mayor comodidad y seguridad.",
      details:
        "Inspiradas en la carpintería arquitectónica europea, destacan por sus perfiles robustos, estética limpia, desplazamiento corredizo suave y cierres seguros contra filtraciones.",
      highlights: [
        { title: "Estética limpia", text: "Líneas delgadas que maximizan el vidrio visible." },
        { title: "Cedazo integrado", text: "Protección contra insectos sin marco adicional." },
        { title: "Deslizamiento suave", text: "Rodamientos silenciosos de alta duración." }
      ],
      extra: [],
      specs: [
        "Perfilería robusta y acabado arquitectónico limpio",
        "Deslizamiento suave y cierre hermético",
        "Opción de cedazo integrado contra insectos",
        "Acabados en negro, bronce, blanco y natural"
      ],
      finishes: ["Negro", "Blanco"],
      applications: ["Terrazas", "Salas familiares", "Apartamentos", "Locales"]
    },

    {
      id: "ventanas-solaire",
      name: "Ventanas Solaire",
      category: "ventanas",
      categoryLabel: "Ventanas",
      badge: "Ventilación Regulable",
      cover: "assets/ventana-solaire.jpg",
      shortDesc: "Paletas de vidrio orientables para regular el aire fresco y la luz natural en cocinas, baños y pasillos.",
      details:
        "Las ventanas Solaire son la solución práctica para áreas que requieren ventilación constante y controlada con privacidad. Funcionan muy bien en bodegas, donde el aire debe circular sin dejar entrar polvo ni lluvia.",
      highlights: [
        { title: "Aire a tu medida", text: "Gira las paletas y regula la entrada de aire." },
        { title: "Privacidad", text: "Vidrio bronce o polarizado que filtra la vista." },
        { title: "Ideal en húmedos", text: "Funciona muy bien en baños y cocinas." }
      ],
      extra: [
        { src: "assets/ventana-solaire-2.jpg", caption: "Paletas de vidrio vistas de cerca" }
      ],
      specs: [
        "Paletas de vidrio graduables con mecanismo resistente",
        "Vidrio claro, bronce o polarizado",
        "Fácil limpieza y mantenimiento",
        "Opción de cedazo integrado"
      ],
      finishes: ["Negro", "Natural"],
      applications: ["Baños", "Cocinas", "Pasillos", "Lavanderías"]
    },
    {
      id: "ventanas-primavera",
      name: "Ventanas Primavera",
      category: "ventanas",
      categoryLabel: "Ventanas",
      badge: "Estilo Clásico",
      cover: "assets/ventana-primavera.jpg",
      shortDesc: "Perfilería oscura con divisiones en cruz y vidrio bronce: privacidad con carácter clásico.",
      details:
        "La línea Primavera rescata el diseño tradicional de divisiones rectangulares sobre perfiles oscuros. El vidrio bronce filtra la vista desde afuera sin oscurecer el interior.",
      highlights: [
        { title: "División en cruz", text: "Cuatro paños definidos por perfiles vistos." },
        { title: "Vidrio bronce", text: "Privacidad hacia el exterior sin perder luz." },
        { title: "Perfil oscuro", text: "Contraste marcado que no se despinta." }
      ],
      extra: [],
      specs: [
        "Perfilería de aluminio en negro o bronce",
        "Vidrio bronce, gris o claro",
        "Divisiones rectangulares a la medida del vano",
        "Cierre hermético contra polvo y lluvia"
      ],
      finishes: ["Negro"],
      applications: ["Fachadas", "Terrazas", "Pasillos", "Comercios"]
    },
    /* ─────────── PUERTAS (4 fotos originales) ─────────── */
    {
      id: "puertas-corredizas",
      name: "Puertas Corredizas",
      category: "puertas",
      categoryLabel: "Puertas",
      badge: "Ahorro de Espacio",
      cover: "assets/puertas-corredizas.jpg",
      shortDesc: "Deslizamiento suave y vista amplia para conectar oficinas, terrazas o interiores sin ocupar espacio al abrir.",
      details:
        "Fabricadas con rieles reforzados y rodamientos silenciosos, nuestras puertas corredizas de aluminio y vidrio brindan amplitud visual y un tránsito cómodo.",
      highlights: [
        { title: "Riel reforzado", text: "Rodamientos silenciosos de alto tránsito." },
        { title: "Vidrio de seguridad", text: "Templado o laminado según el uso." },
        { title: "A la medida", text: "De 2 a 4 hojas según tu espacio." }
      ],
      extra: [],
      specs: [
        "Rieles de aluminio reforzado con rodamientos silenciosos",
        "Vidrio templado o laminado de seguridad",
        "Cerradura con llave para mayor protección",
        "Diseños de 2, 3 o 4 hojas a la medida"
      ],
      finishes: ["Negro", "Blanco"],
      applications: ["Terrazas", "Oficinas", "Divisiones", "Balcones"]
    },
    {
      /* la puerta de cuadrícula, con su propia tarjeta y su foto */
      id: "puerta-embisagrada-cuadricula",
      name: "Puerta Embisagrada de Cuadrícula",
      category: "puertas",
      categoryLabel: "Puertas",
      badge: "Cuadrícula Clásica",
      cover: "assets/puerta-cuadricula-clasica.jpg",
      shortDesc: "Puerta de una hoja con divisiones en cuadrícula y vidrio claro, para patios, terrazas y accesos interiores.",
      details:
        "Puerta embisagrada de una hoja con divisiones en cuadrícula que dan carácter clásico y refuerzan el vidrio. Se fabrica a la medida, con perfil blanco, negro o natural, y chapa de seguridad.",
      highlights: [
        { title: "Cuadrícula clásica", text: "Divisiones que dan estilo y refuerzan el vidrio." },
        { title: "Una hoja", text: "Apertura amplia para patios y terrazas." },
        { title: "Chapa de seguridad", text: "Cierre firme y sellado perimetral limpio." }
      ],
      extra: [],
      specs: [
        "Hoja única con divisiones en cuadrícula",
        "Bisagras reforzadas para uso diario",
        "Chapa de seguridad y sellado perimetral",
        "Perfil blanco, negro o natural a la medida"
      ],
      finishes: ["Blanco", "Negro", "Natural"],
      applications: ["Patios", "Terrazas", "Cocinas", "Divisiones"]
    },
    {
      id: "puerta-embisagrada-vidrio-hielo",
      name: "Puerta Embisagrada de Vidrio Hielo",
      category: "puertas",
      categoryLabel: "Puertas",
      badge: "Privacidad Luminosa",
      cover: "assets/puerta-vidrio-hielo.jpg",
      shortDesc: "Vidrio hielo que deja pasar la luz pero no la mirada, con bisagras reforzadas y cierre hidráulico.",
      details:
        "Puerta abatible con bisagras reforzadas para entradas principales, cocinas, patios o divisiones interiores. El vidrio hielo da privacidad sin oscurecer el ambiente.",
      highlights: [
        { title: "Luz sin miradas", text: "El vidrio hielo ilumina y reserva la intimidad." },
        { title: "Cierre hidráulico", text: "Brazo cierrapuertas opcional para alto tránsito." },
        { title: "Bisagras firmes", text: "Reforzadas para uso diario continuo." }
      ],
      extra: [],
      specs: [
        "Bisagras reforzadas para uso diario continuo",
        "Vidrio hielo: privacidad con luz natural",
        "Opción de brazo hidráulico cierrapuertas",
        "Chapa de seguridad y sellado perimetral limpio"
      ],
      finishes: ["Blanco", "Negro", "Natural"],
      applications: ["Entradas", "Cocinas", "Baños", "Divisiones"]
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
      extra: [],
      specs: [
        "Configuración de 1 o 2 hojas con apertura interior/exterior",
        "Compatible con brazo hidráulico y haladeras de acero",
        "Vidrio templado, claro o polarizado",
        "Fabricación sobre medida para tu local u hogar"
      ],
      finishes: ["Negro", "Blanco", "Natural"],
      applications: ["Comercios", "Oficinas", "Clínicas", "Restaurantes"]
    },

    /* ─────────── VITRINAS (2 fotos originales) ─────────── */
    {
      id: "vitrina-de-vidrio",
      name: "Vitrina de Vidrio",
      category: "vitrinas",
      categoryLabel: "Vitrinas",
      badge: "Exhibición Comercial",
      cover: "assets/vitrina-vidrio.jpg",
      extra: [
        { src: "assets/vitrina-vidrio-2.jpg", caption: "Vitrina doble de aluminio y vidrio, entrepaños regulables" },
        { src: "assets/vitrina-vidrio-3.jpg", caption: "Vitrina exhibidora con puertas corredizas y entrepaños de vidrio" },
        { src: "assets/vitrina-vidrio-4.jpg", caption: "Vitrina de esquina en aluminio y vidrio, lista para entregar" }
      ],
      shortDesc: "Vitrinas resistentes de aluminio y vidrio con entrepaños pulidos para destacar tus productos con claridad.",
      details:
        "Fabricamos vitrinas exhibidoras funcionales con excelente visibilidad, entrepaños de vidrio de canto pulido y puertas con cerradura para proteger tu mercadería.",
      highlights: [
        { title: "Entrepaños pulidos", text: "Vidrio de canto brillante, seguro al manipular." },
        { title: "Con cerradura", text: "Puertas traseras que protegen tu producto." },
        { title: "Niveles a medida", text: "Ajustamos alturas y cantidad de repisas." }
      ],
      specs: [
        "Estructura en aluminio natural, negro o champagne",
        "Entrepaños de vidrio con cantos pulidos",
        "Puertas traseras corredizas o abatibles con llave",
        "Medidas y niveles personalizados para tu negocio"
      ],
      finishes: ["Gris"],
      applications: ["Tiendas", "Joyerías", "Panaderías", "Farmacias"]
    },
    {
      id: "taquilleras",
      name: "Taquilleras de Aluminio y Vidrio",
      category: "vitrinas",
      categoryLabel: "Vitrinas",
      badge: "Módulos & Gavetas",
      cover: "assets/taquilleras.jpg",
      shortDesc: "Módulos de aluminio y vidrio con gavetas seguras para atención al público y comercio.",
      details:
        "Soluciones prácticas y duraderas en aluminio y vidrio con compartimentos y gavetas con llave, ideales para mostradores, ventas y puntos de atención.",
      highlights: [
        { title: "Gavetas con llave", text: "Dinero y documentos siempre resguardados." },
        { title: "Ventanilla de atención", text: "Vidrio protector en el punto de cobro." },
        { title: "Módulo adaptable", text: "Se ajusta a la forma de tu recepción." }
      ],
      extra: [],
      specs: [
        "Estructura firme en perfilería de aluminio comercial",
        "Gavetas inferiores con haladeras y cerradura",
        "Vidrio protector claro o templado",
        "Diseño adaptable al espacio de tu negocio"
      ],
      finishes: ["Natural"],
      applications: ["Bancos", "Clínicas", "Recepción", "Puntos de venta"]
    },

    /* ─────────── ESPEJOS Y CORTES (2 fotos originales) ─────────── */
    {
      id: "espejos",
      name: "Espejos a la Medida",
      category: "vidrio",
      categoryLabel: "Espejos y cortes",
      badge: "Formas Especiales",
      cover: "assets/espejos.jpg",
      shortDesc: "Espejos redondos, de arco, hexagonales o con marco: la forma que pida tu pared, cortada en el taller.",
      details:
        "Cortamos y pulimos espejos en cualquier forma: redondos, ovalados, de arco o geométricos, con o sin marco. Se entregan listos para instalar en baños, salas, salones de belleza o comercios.",
      highlights: [
        { title: "Cualquier forma", text: "Redondo, arco, hexagonal, geométrico o rectangular." },
        { title: "Canto pulido", text: "Borde biselado que no corta ni se desportilla." },
        { title: "Con o sin marco", text: "Aluminio, madera o vidrio flotado al aire." }
      ],
      extra: [],
      specs: [
        "Espejo flotado de 3 mm a 6 mm",
        "Corte en formas curvas, geométricas o rectas",
        "Canto pulido, biselado o con marco de aluminio",
        "Perforaciones y herrajes para instalación"
      ],
      finishes: ["A la medida"],
      applications: ["Baños", "Salas", "Salones de belleza", "Comercios"]
    },
    {
      id: "cortes-de-vidrio",
      name: "Cortes de Vidrio a la Medida",
      category: "vidrio",
      categoryLabel: "Espejos y cortes",
      badge: "Corte de Precisión",
      cover: "assets/espejos-cortes.jpg",
      extra: [
        { src: "assets/espejo-arco.jpg", caption: "Espejo de arco cortado a la medida y empacado para entrega" }
      ],
      shortDesc: "Cortes exactos rectos o redondos con canto pulido para cubiertas de mesas, escritorios y muebles.",
      details:
        "Realizamos cortes de precisión a la medida exacta de tus muebles, mesas de comedor o escritorios, con canto pulido o biselado.",
      highlights: [
        { title: "Corte de precisión", text: "Rectos, redondos y formas especiales." },
        { title: "3 mm a 10 mm", text: "El espesor correcto para cada uso." },
        { title: "Canto biselado", text: "Acabado brillante que realza el borde." }
      ],
      specs: [
        "Cortes rectos, redondos y formas especiales",
        "Espesores desde 3 mm hasta 10 mm",
        "Canto pulido brillante o biselado",
        "Cubiertas para mesas, escritorios y muebles"
      ],
      finishes: ["Claro"],
      applications: ["Mesas", "Escritorios", "Muebles", "Cubiertas"]
    },

    /* ─────────── ALUMINIO Y METAL (2 fotos originales) ─────────── */
    {
      id: "puertas-metalicas",
      name: "Puertas Metálicas",
      category: "metal",
      categoryLabel: "Aluminio y metal",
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
      extra: [],
      specs: [
        "Estructura metálica reforzada de alta seguridad",
        "Base anticorrosiva y acabado duradero",
        "Preparación para cerraduras de seguridad",
        "Diseños personalizados y fabricación a la medida"
      ],
      finishes: ["Diferentes estilos"],
      applications: ["Accesos", "Portones", "Bodegas", "Exteriores"]
    },

    {
      /* las baquelitas: van en su propia tarjeta, y esa tarjeta va
         ARRIBA de la felpa dentro de la sección de surtimiento */
      id: "baquelitas",
      name: "Baquelitas para Ventana Francesa",
      category: "felpa",
      categoryLabel: "Felpa y accesorios",
      badge: "Negra o blanca",
      cover: "assets/baquelita-negra.jpg",
      extra: [
        { src: "assets/baquelita-blanca.jpg", caption: "Baquelita blanca para ventanas francesas" }
      ],
      shortDesc: "Baquelitas en negro o blanco para las ventanas francesas: el remate y el mango que se montan en el perfil.",
      details:
        "Tenemos baquelitas disponibles en negro y en blanco para nuestras ventanas francesas. Es la pieza que remata el perfil y sirve de mango para abrir la hoja; se pide del color que combine con el aluminio. Se vende suelta, por unidad o por lote, para talleres y para quien esté armando su ventana.",
      highlights: [
        { title: "Negra o blanca", text: "Para combinar con el color del perfil." },
        { title: "Para ventanas francesas", text: "La medida que ya usamos en el taller." },
        { title: "Suelta o por lote", text: "La cantidad que necesite, sin pedido mínimo." }
      ],
      specs: [
        "Baquelita negra y blanca en existencia",
        "Para ventanas francesas",
        "Se vende por unidad, por juego o por lote",
        "Disponible para talleres y proyectos propios"
      ],
      finishes: ["Negro", "Blanco"],
      applications: ["Ventanas francesas", "Talleres de aluminio", "Vidrierías", "Reparaciones"]
    },
    {
      id: "aluminio-mayor-menor",
      name: "Aluminio por Mayor y Menor",
      category: "metal",
      categoryLabel: "Aluminio y metal",
      badge: "Venta Directa",
      /* llegó la foto real de perfiles del taller (ronda 18) */
      cover: "assets/aluminio-perfiles.jpg",
      shortDesc: "Perfiles, tubos, ángulos y accesorios de aluminio por mayor y menor para instaladores y proyectos propios.",
      details:
        "Contamos con amplio surtido en perfilería de aluminio arquitectónico para ventanas, puertas y vitrinas, con atención tanto a contratistas como a clientes particulares.",
      highlights: [
        { title: "Surtido amplio", text: "Perfiles para ventana, puerta y vitrina." },
        { title: "Por barra o lote", text: "Compra la cantidad exacta que necesitas." },
        { title: "Asesoría técnica", text: "Más de 25 años eligiendo el perfil correcto." }
      ],
      extra: [],
      specs: [
        "Perfiles para ventanas, puertas y vitrinas",
        "Acabados natural, blanco, negro y bronce",
        "Venta por barra, lote o proyecto completo",
        "Asesoría con más de 25 años de experiencia"
      ],
      finishes: ["Negro", "Blanco"],
      applications: ["Instaladores", "Contratistas", "Talleres", "Proyectos"]
    },
    {
      id: "felpa",
      name: "Felpa",
      category: "felpa",
      categoryLabel: "Felpa y accesorios",
      badge: "Disponible por Mayor",
      cover: "assets/felpa-1.jpg",
      extra: [
        { src: "assets/felpa-2.jpg", caption: "Rollos de felpa listos para entregar, venta por unidad o por lote" }
      ],
      shortDesc: "Rollo de felpa para el sello de ventanas y puertas corredizas. Disponible por mayor para nuestros amigos ventaneros y para todo el que la necesite en su proyecto.",
      details:
        "Tenemos felpa disponible para nuestros amigos ventaneros y demás personas que la necesiten en sus proyectos. Se vende por rollo o por lote, para talleres de aluminio, vidrierías, instaladores y trabajos propios. Es la cinta que va en el marco de la ventana corrediza para que cierre parejo, ayude a que no entre polvo ni agua y la hoja deslice con menos ruido.",
      highlights: [
        { title: "Para ventaneros", text: "El mismo material que usamos en el taller, disponible para su negocio." },
        { title: "Por rollo o por lote", text: "Compra la cantidad exacta que necesita su proyecto." },
        { title: "Sella la hoja", text: "Va en el marco para que la ventana cierre parejo." }
      ],
      specs: [
        "Felpa para marcos de ventanas y puertas corredizas",
        "Ayuda a sellar contra polvo, agua y ruido",
        "Venta por rollo, por lote o para proyectos completos",
        "Disponible para ventaneros, vidrierías e instaladores"
      ],
      finishes: ["Negro"],
      applications: ["Ventanas corredizas", "Puertas corredizas", "Talleres de aluminio", "Vidrierías"]
    },

  ]
};
