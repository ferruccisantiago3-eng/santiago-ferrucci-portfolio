export interface ProjectAsset {
  id: string
  src: string
  title: string
  caption: string
  category: 'identidad' | 'aplicacion' | 'packaging' | 'editorial' | 'sistema'
  aspect: string // CSS aspect-ratio hint e.g. '4/3', '3/4', '16/10'
  naturalW: number
  naturalH: number
  alpha?: boolean
  darkCanvas?: boolean
}

export interface ColorSwatch {
  name: string
  hex: string
  textLight: boolean
}

export interface ChapterAtmosphere {
  theme: 'dark' | 'light'
  colors: [string, string, string, string, string] // 5 shader stops
  accent: string
  halftoneOpacity: number
  grainOpacity: number
}

export interface ProjectData {
  id: string
  number: string
  name: string
  category: string
  discipline: string
  year: string
  tagline: string
  concept: string
  details: { label: string; value: string }[]
  swatches: ColorSwatch[]
  logoLight: string
  logoDark: string
  logoAspect: string
  atmosphere: ChapterAtmosphere
  featuredNote: string
  assets: ProjectAsset[]
}

export const CHAPTER_ATMOSPHERES: Record<string, ChapterAtmosphere> = {
  hero: {
    theme: 'dark',
    // Inspired by FORM's liquid mesh gradient + soft iridescent echoes of the portfolio
    colors: ['#161618', '#2a2a2d', '#483b4a', '#243554', '#7a756c'],
    accent: '#eae7df',
    halftoneOpacity: 0.085,
    grainOpacity: 0.085,
  },
  revo: {
    theme: 'dark',
    // Directly sampled from REVO/base.jpg
    colors: ['#1c2142', '#2b376b', '#453761', '#8f3045', '#dc392a'],
    accent: '#dc392a',
    halftoneOpacity: 0.11,
    grainOpacity: 0.09,
  },
  zorzal: {
    theme: 'light',
    // Luminous warm cream paper base so the authentic #866449 brown logo pops cleanly
    colors: ['#fbf6e9', '#f6efdb', '#efe3c8', '#e3cfa9', '#cfa982'],
    accent: '#866449',
    halftoneOpacity: 0.04,
    grainOpacity: 0.055,
  },
  sundae: {
    theme: 'light',
    // Pure glacial white-ice atmosphere so the authentic #456FC7 blue logo pops crisply
    colors: ['#fcfdff', '#f2f7ff', '#e1ecfd', '#c7dbf9', '#9ab8ec'],
    accent: '#456fc7',
    halftoneOpacity: 0.035,
    grainOpacity: 0.04,
  },
  form: {
    theme: 'light',
    // Luminous metallic stone & pearl (exact FORM hues with effortless dark-ink readability)
    colors: ['#f8f7f3', '#f0eee7', '#e2dfd6', '#cecbc0', '#afa99d'],
    accent: '#242522',
    halftoneOpacity: 0.05,
    grainOpacity: 0.07,
  },
  atlas: {
    theme: 'dark',
    // Exact sampled palette from ATLAS/colores.jpg (#171717, #858585, #F1EEE7)
    colors: ['#121211', '#171717', '#383836', '#696966', '#9e9b93'],
    accent: '#f1eee7',
    halftoneOpacity: 0.06,
    grainOpacity: 0.075,
  },
  about: {
    theme: 'dark',
    colors: ['#181715', '#242320', '#383430', '#4f4a43', '#2d3546'],
    accent: '#eae7df',
    halftoneOpacity: 0.055,
    grainOpacity: 0.08,
  },
  contact: {
    theme: 'dark',
    colors: ['#111113', '#1d1c22', '#3c2939', '#233252', '#5c2d30'],
    accent: '#f1eee7',
    halftoneOpacity: 0.07,
    grainOpacity: 0.085,
  },
}

export const PROJECTS: ProjectData[] = [
  {
    id: 'revo',
    number: '01',
    name: 'REVO',
    category: 'Identidad Deportiva · Pádel',
    discipline: 'Branding / Packaging / Campaña',
    year: '2026',
    tagline: 'Energía en movimiento para la cultura contemporánea del pádel.',
    concept:
      'Una identidad deportiva de alto impacto construida sobre diagonales velozmente inclinadas, un gradiente rojo-violeta eléctrico y un sistema versátil capaz de saltar desde la pelota en cancha hasta la indumentaria, el packaging y la vía pública.',
    details: [
      { label: 'Disciplinas', value: 'Branding, sistema gráfico, packaging y aplicaciones' },
      { label: 'Tono visual', value: 'Dinámico, contrastado, urbano y deportivo' },
      { label: 'Piezas reales', value: '18 archivos originales del sistema' },
    ],
    swatches: [
      { name: 'Rojo Pulso', hex: '#DC392A', textLight: true },
      { name: 'Ciruela', hex: '#623856', textLight: true },
      { name: 'Violeta', hex: '#453761', textLight: true },
      { name: 'Índigo', hex: '#2B376B', textLight: true },
      { name: 'Negro', hex: '#000000', textLight: true },
    ],
    logoLight: '/assets/revo/logo-revo-png-blanco.png',
    logoDark: '/assets/revo/logo-revo-png-negro.png',
    logoAspect: '1400 / 499',
    atmosphere: CHAPTER_ATMOSPHERES.revo,
    featuredNote: 'Gradiente oficial extraído directamente de base.jpg',
    assets: [
      {
        id: 'revo-tubo',
        src: '/assets/revo/tubo-pelota.webp',
        title: 'Tubo de pelotas',
        caption: 'Envase cilíndrico metálico con tipografía vertical sobre el gradiente oficial.',
        category: 'packaging',
        aspect: '1800 / 1365',
        naturalW: 1800,
        naturalH: 1365,
      },
      {
        id: 'revo-bolso-negro',
        src: '/assets/revo/bolso.webp',
        title: 'Paletero negro',
        caption: 'Aplicación de marca a gran escala sobre textura técnica oscura.',
        category: 'aplicacion',
        aspect: '1800 / 1108',
        naturalW: 1800,
        naturalH: 1108,
      },
      {
        id: 'revo-caja',
        src: '/assets/revo/caja.webp',
        title: 'Caja de presentación',
        caption: 'Packaging estructural cubierto por el patrón tipográfico en diagonal.',
        category: 'packaging',
        aspect: '1575 / 1800',
        naturalW: 1575,
        naturalH: 1800,
      },
      {
        id: 'revo-pelota-enorme',
        src: '/assets/revo/pelota-enorme.webp',
        title: 'Visual de campaña urbana',
        caption: 'Intervención surrealista de pelota REVO a escala monumental en ciudad.',
        category: 'editorial',
        aspect: '1792 / 1800',
        naturalW: 1792,
        naturalH: 1800,
      },
      {
        id: 'revo-remera',
        src: '/assets/revo/remera-mockup.webp',
        title: 'Indumentaria deportiva',
        caption: 'Remera con degradado continuo del rojo al violeta e isotipo en pecho.',
        category: 'aplicacion',
        aspect: '1200 / 1800',
        naturalW: 1200,
        naturalH: 1800,
      },
      {
        id: 'revo-botella',
        src: '/assets/revo/mockup-botella.webp',
        title: 'Vaso térmico / botella',
        caption: 'Superficie metálica con transición cromática de la identidad.',
        category: 'packaging',
        aspect: '1400 / 1800',
        naturalW: 1400,
        naturalH: 1800,
      },
      {
        id: 'revo-bolso-blanco',
        src: '/assets/revo/mesa-de-trabajo1.webp',
        title: 'Paletero blanco',
        caption: 'Variante luminosa con tipografía fantasma y badge de alto contraste.',
        category: 'aplicacion',
        aspect: '1800 / 1077',
        naturalW: 1800,
        naturalH: 1077,
      },
      {
        id: 'revo-cartel',
        src: '/assets/revo/cartel-afuera-club.webp',
        title: 'Afiche exterior de club',
        caption: '«Acá se juega, se comparte y se disfruta.» Pieza de vía pública en club.',
        category: 'editorial',
        aspect: '1800 / 1350',
        naturalW: 1800,
        naturalH: 1350,
      },
      {
        id: 'revo-pelota-normal',
        src: '/assets/revo/pelota-normal.webp',
        title: 'Pelota en cancha',
        caption: 'Estampa de alto contraste pensada para máxima legibilidad en juego.',
        category: 'aplicacion',
        aspect: '1800 / 1116',
        naturalW: 1800,
        naturalH: 1116,
      },
      {
        id: 'revo-ventanal',
        src: '/assets/revo/ventanal.webp',
        title: 'Gráfica en ventanal',
        caption: 'Aplicación arquitectónica sobre vidrio para identidad espacial del club.',
        category: 'aplicacion',
        aspect: '1589 / 1800',
        naturalW: 1589,
        naturalH: 1800,
      },
      {
        id: 'revo-patron',
        src: '/assets/revo/patron.webp',
        title: 'Patrón tipográfico',
        caption: 'Repetición diagonal de marca utilizada en fondos y packaging.',
        category: 'sistema',
        aspect: '1800 / 890',
        naturalW: 1800,
        naturalH: 890,
      },
      {
        id: 'revo-espacio',
        src: '/assets/revo/espacio.webp',
        title: 'Área de resguardo',
        caption: 'Construcción de márgenes mínimos de protección para el logotipo.',
        category: 'sistema',
        aspect: '1800 / 1371',
        naturalW: 1800,
        naturalH: 1371,
      },
      {
        id: 'revo-logo-gradiente',
        src: '/assets/revo/logo-revo.webp',
        title: 'Marca sobre gradiente',
        caption: 'Versión principal sobre la transición rojo-índigo de la marca.',
        category: 'identidad',
        aspect: '1800 / 1370',
        naturalW: 1800,
        naturalH: 1370,
      },
      {
        id: 'revo-base',
        src: '/assets/revo/base.webp',
        title: 'Gradiente base',
        caption: 'Fondo cromático oficial del universo REVO.',
        category: 'sistema',
        aspect: '1800 / 1358',
        naturalW: 1800,
        naturalH: 1358,
      },
      {
        id: 'revo-blanco',
        src: '/assets/revo/blanco.webp',
        title: 'Versión positiva',
        caption: 'Aplicación monocromática negra sobre fondo blanco.',
        category: 'identidad',
        aspect: '1800 / 1371',
        naturalW: 1800,
        naturalH: 1371,
      },
      {
        id: 'revo-negro',
        src: '/assets/revo/negro.webp',
        title: 'Versión negativa',
        caption: 'Aplicación monocromática blanca sobre fondo negro.',
        category: 'identidad',
        aspect: '1800 / 1371',
        naturalW: 1800,
        naturalH: 1371,
      },
    ],
  },
  {
    id: 'zorzal',
    number: '02',
    name: 'ZORZAL',
    category: 'Cafetería · Café de Especialidad',
    discipline: 'Branding / Ilustración / Packaging',
    year: '2026',
    tagline: 'Calidez artesanal, líneas orgánicas y aroma a recién hecho.',
    concept:
      'Una identidad cercana y sensorial construida alrededor de un lettering expresivo hecho a mano y un isotipo monolineal que funde un zorzal con una taza humeante. Solo dos tintas —crema y marrón tostado— bastan para vestir el espacio, los vasos y el packaging.',
    details: [
      { label: 'Paleta oficial', value: '#F6EFDB Crema · #866449 Marrón tostado' },
      { label: 'Signo clave', value: 'Isotipo monolineal de ave + taza' },
      { label: 'Piezas reales', value: '9 archivos originales del sistema' },
    ],
    swatches: [
      { name: 'Crema', hex: '#F6EFDB', textLight: false },
      { name: 'Marrón Café', hex: '#866449', textLight: true },
    ],
    logoLight: '/assets/zorzal/logo-blanco.png',
    logoDark: '/assets/zorzal/logo-terminado.png',
    logoAspect: '1400 / 757',
    atmosphere: CHAPTER_ATMOSPHERES.zorzal,
    featuredNote: 'Paleta oficial exacta de paleta de colores.jpg',
    assets: [
      {
        id: 'zorzal-caja',
        src: '/assets/zorzal/mockup-caja.webp',
        title: 'Caja de pastelería',
        caption: '«Buen café, cero espera.» Packaging de cartulina impreso a una tinta.',
        category: 'packaging',
        aspect: '1300 / 1800',
        naturalW: 1300,
        naturalH: 1800,
      },
      {
        id: 'zorzal-vaso',
        src: '/assets/zorzal/mockup-vaso.webp',
        title: 'Vaso take away',
        caption: 'Extracción de espresso sobre vaso crema con wordmark apilado en marrón.',
        category: 'packaging',
        aspect: '1300 / 1800',
        naturalW: 1300,
        naturalH: 1800,
      },
      {
        id: 'zorzal-negocio',
        src: '/assets/zorzal/mockup-negocio.webp',
        title: 'Vidriera y local',
        caption: 'Identidad aplicada sobre fachada de vidrio con menú ilustrado y trazo manual.',
        category: 'aplicacion',
        aspect: '1200 / 1800',
        naturalW: 1200,
        naturalH: 1800,
      },
      {
        id: 'zorzal-medialuna',
        src: '/assets/zorzal/medialuna.webp',
        title: 'Fotografía editorial',
        caption: 'Key visual gastronómico con el logotipo principal en crema.',
        category: 'editorial',
        aspect: '1800 / 1259',
        naturalW: 1800,
        naturalH: 1259,
      },
      {
        id: 'zorzal-patrones',
        src: '/assets/zorzal/patrones-de-dos-colores.webp',
        title: 'Patrones ilustrados',
        caption: 'Trama continua del isotipo ave-taza invertida en ambos tonos oficiales.',
        category: 'sistema',
        aspect: '1800 / 616',
        naturalW: 1800,
        naturalH: 616,
      },
      {
        id: 'zorzal-isotipos',
        src: '/assets/zorzal/isotipos-de-ambos-colores.webp',
        title: 'Sellos circulares',
        caption: 'Versiones de isotipo sobre crema y marrón para stickers y cierres.',
        category: 'identidad',
        aspect: '876 / 1800',
        naturalW: 876,
        naturalH: 1800,
      },
      {
        id: 'zorzal-paleta',
        src: '/assets/zorzal/paleta-de-colores.webp',
        title: 'Paleta de colores',
        caption: 'Sistema bicromático: crema cálido #F6EFDB y marrón café #866449.',
        category: 'sistema',
        aspect: '1800 / 1173',
        naturalW: 1800,
        naturalH: 1173,
      },
    ],
  },
  {
    id: 'sundae',
    number: '03',
    name: 'SUNDAE',
    category: 'Agua de Glaciar · Producto Premium',
    discipline: 'Identidad / Packaging / Campaña',
    year: '2026',
    tagline: 'Pureza glaciar destilada en forma, luz y silencio visual.',
    concept:
      '«100+ years in the making.» La identidad de Sundae reduce todo a dos elementos esenciales: un azul glaciar vibrante y el blanco absoluto. El isotipo sintetiza la silueta exacta de la botella convirtiéndose en sello de producto y pieza publicitaria.',
    details: [
      { label: 'Paleta oficial', value: '#456FC7 Azul glaciar · #FFFFFF Blanco' },
      { label: 'Datos en envase', value: '500 ml · pH 7,2 · Composición mineral real' },
      { label: 'Piezas reales', value: '10 archivos originales del sistema' },
    ],
    swatches: [
      { name: 'Azul Glaciar', hex: '#456FC7', textLight: true },
      { name: 'Blanco Puro', hex: '#FFFFFF', textLight: false },
    ],
    logoLight: '/assets/sundae/logotipo-blanco.png',
    logoDark: '/assets/sundae/logotipo-azul.png',
    logoAspect: '1400 / 300',
    atmosphere: CHAPTER_ATMOSPHERES.sundae,
    featuredNote: 'Azul oficial exacto #456FC7 de paleta de colores.jpg',
    assets: [
      {
        id: 'sundae-publicidad',
        src: '/assets/sundae/publicidad.webp',
        title: 'Campaña «100+ Years»',
        caption: 'Gráfica publicitaria con iluminación rasante y relato de origen glaciar.',
        category: 'editorial',
        aspect: '1800 / 1166',
        naturalW: 1800,
        naturalH: 1166,
      },
      {
        id: 'sundae-logo-botella',
        src: '/assets/sundae/logo-con-botella.webp',
        title: 'Producto y logotipo',
        caption: 'Interacción diagonal entre la botella azul metálica, el isotipo y la sombra.',
        category: 'aplicacion',
        aspect: '1800 / 1166',
        naturalW: 1800,
        naturalH: 1166,
      },
      {
        id: 'sundae-packaging',
        src: '/assets/sundae/packaging-caja-de-botella.webp',
        title: 'Packaging 500 ml',
        caption: 'Desarrollo gráfico de caja con ficha mineralógica: Bicarbonatos, Magnesio, Potasio, Sodio, Calcio y pH 7,2.',
        category: 'packaging',
        aspect: '1800 / 1607',
        naturalW: 1800,
        naturalH: 1607,
      },
      {
        id: 'sundae-isotipo-azul',
        src: '/assets/sundae/isotipo-azul.webp',
        title: 'Isotipo botella (positivo)',
        caption: 'Síntesis horizontal de botella conteniendo el logotipo tipográfico.',
        category: 'identidad',
        aspect: '1800 / 1336',
        naturalW: 1800,
        naturalH: 1336,
      },
      {
        id: 'sundae-isotipo-blanco',
        src: '/assets/sundae/isotipo-blanco.webp',
        title: 'Isotipo botella (negativo)',
        caption: 'Versión invertida sobre azul glaciar #456FC7.',
        category: 'identidad',
        aspect: '1800 / 1336',
        naturalW: 1800,
        naturalH: 1336,
      },
      {
        id: 'sundae-logos-fondo',
        src: '/assets/sundae/logos-con-fondo.webp',
        title: 'Sistema de fondos',
        caption: 'Convivencia de logotipo en negativo y positivo en su grilla de color.',
        category: 'sistema',
        aspect: '1800 / 1354',
        naturalW: 1800,
        naturalH: 1354,
      },
      {
        id: 'sundae-paleta',
        src: '/assets/sundae/paleta-de-colores.webp',
        title: 'Paleta de colores',
        caption: 'Sistema de dos tonos: #456FC7 y #FFFFFF.',
        category: 'sistema',
        aspect: '1800 / 432',
        naturalW: 1800,
        naturalH: 432,
      },
      {
        id: 'sundae-armado',
        src: '/assets/sundae/como-esta-armado.webp',
        title: 'Versión limpia',
        caption: 'Logotipo principal con espaciado óptico sobre blanco absoluto.',
        category: 'identidad',
        aspect: '1800 / 1166',
        naturalW: 1800,
        naturalH: 1166,
      },
    ],
  },
  {
    id: 'form',
    number: '04',
    name: 'FORM',
    category: 'Dirección Visual · Estética Contemporánea',
    discipline: 'Identidad / Tipografía / Gradientes',
    year: '2026',
    tagline: 'Superficies fluidas, precisión tipográfica y neutralidad metálica.',
    concept:
      'FORM explora el equilibrio entre el minimalismo brutalista y la suavidad orgánica de los gradientes difuminados. Inspiración cromática directa para todo este portfolio: una paleta serena de carbón, piedra, arena y blanco hueso articulada con Coolvetica.',
    details: [
      { label: 'Tipografía real', value: 'Coolvetica (Regular)' },
      { label: 'Paleta oficial', value: '#242522 · #EAE7DF · #A5A397 · #F8F7F3' },
      { label: 'Piezas reales', value: '7 archivos originales del sistema' },
    ],
    swatches: [
      { name: 'Carbón', hex: '#242522', textLight: true },
      { name: 'Crema Piedra', hex: '#EAE7DF', textLight: false },
      { name: 'Gris Cálido', hex: '#A5A397', textLight: false },
      { name: 'Blanco Hueso', hex: '#F8F7F3', textLight: false },
    ],
    logoLight: '/assets/form/logo-claro.png',
    logoDark: '/assets/form/logo-oscuro.png',
    logoAspect: '962 / 325',
    atmosphere: CHAPTER_ATMOSPHERES.form,
    featuredNote: 'Referente directo de los fondos orgánicos del portfolio',
    assets: [
      {
        id: 'form-difuminado',
        src: '/assets/form/logos-con-fondo-difuminado.webp',
        title: 'Fondos difuminados',
        caption: 'Composición de gradientes orgánicos metálicos que inspiran la atmósfera del sitio.',
        category: 'sistema',
        aspect: '1800 / 1090',
        naturalW: 1800,
        naturalH: 1090,
      },
      {
        id: 'form-arqui',
        src: '/assets/form/mockup-en-arqui.webp',
        title: 'Afiche en concreto',
        caption: 'Aplicación editorial sobre fotografía arquitectónica monocromática.',
        category: 'editorial',
        aspect: '1189 / 1800',
        naturalW: 1189,
        naturalH: 1800,
      },
      {
        id: 'form-app',
        src: '/assets/form/logos-de-la-app.webp',
        title: 'Iconografía de app',
        caption: 'Versión oscura y clara en contenedor biselado metálico.',
        category: 'aplicacion',
        aspect: '1800 / 919',
        naturalW: 1800,
        naturalH: 919,
      },
      {
        id: 'form-tipografia',
        src: '/assets/form/tipografia.webp',
        title: 'Sistema tipográfico',
        caption: 'Coolvetica (Regular) presentada sobre superficie degradada plateada.',
        category: 'sistema',
        aspect: '1800 / 1077',
        naturalW: 1800,
        naturalH: 1077,
      },
      {
        id: 'form-paleta',
        src: '/assets/form/paleta-de-colores.webp',
        title: 'Paleta de colores',
        caption: 'Sistema cromático mineral: #242522, #EAE7DF, #A5A397 y #F8F7F3.',
        category: 'sistema',
        aspect: '1800 / 1197',
        naturalW: 1800,
        naturalH: 1197,
      },
    ],
  },
  {
    id: 'atlas',
    number: '05',
    name: 'ATLAS',
    category: 'Arquitectura y Diseño · Editorial',
    discipline: 'Identidad / Cartelería / Editorial',
    year: '2026',
    tagline: 'Luz, sombra, geometría y silencio construido.',
    concept:
      'Una identidad arquitectónica sobria donde las diagonales de luz recortan el espacio igual que en un volumen brutalista. Tipografía de trazos redondeados, paleta acromática con calidez de papel y aplicaciones editoriales pensadas con rigor de estudio.',
    details: [
      { label: 'Disciplinas', value: 'Arquitectura · Diseño · Interiorismo' },
      { label: 'Paleta oficial', value: '#171717 · #858585 · #F1EEE7' },
      { label: 'Piezas reales', value: '7 archivos originales del sistema' },
    ],
    swatches: [
      { name: 'Carbón', hex: '#171717', textLight: true },
      { name: 'Concreto', hex: '#858585', textLight: true },
      { name: 'Papel Hueso', hex: '#F1EEE7', textLight: false },
    ],
    logoLight: '/assets/atlas/logo-claro.png',
    logoDark: '/assets/atlas/logo-oscuro.png',
    logoAspect: '1400 / 366',
    atmosphere: CHAPTER_ATMOSPHERES.atlas,
    featuredNote: 'Piezas originales con estética de estudio contemporáneo',
    assets: [
      {
        id: 'atlas-cartel-mockup',
        src: '/assets/atlas/cartel-mockup.webp',
        title: 'Cartelería urbana',
        caption: '«Arquitectura y Diseño — Diseñamos espacios. Creamos formas de habitar.»',
        category: 'aplicacion',
        aspect: '1800 / 1016',
        naturalW: 1800,
        naturalH: 1016,
      },
      {
        id: 'atlas-libro',
        src: '/assets/atlas/portada-libro.webp',
        title: 'Portada editorial',
        caption: '«THE ART OF SPACE — A study of modern architecture · Vol. 01 — 2026».',
        category: 'editorial',
        aspect: '1800 / 1190',
        naturalW: 1800,
        naturalH: 1190,
      },
      {
        id: 'atlas-hojas',
        src: '/assets/atlas/hojas.webp',
        title: 'Papelería y sombra',
        caption: 'Estudio de contraste monocromático con incidencia diagonal de luz.',
        category: 'editorial',
        aspect: '1800 / 1790',
        naturalW: 1800,
        naturalH: 1790,
      },
      {
        id: 'atlas-cartel',
        src: '/assets/atlas/cartel.webp',
        title: 'Banner arquitectónico',
        caption: 'Composición panorámica que une estructura brutalista y jerarquía limpia.',
        category: 'aplicacion',
        aspect: '1800 / 676',
        naturalW: 1800,
        naturalH: 676,
      },
      {
        id: 'atlas-colores',
        src: '/assets/atlas/colores.webp',
        title: 'Sistema cromático',
        caption: 'Escala tonal de estudio entre negro carbón, gris concreto y crema papel.',
        category: 'sistema',
        aspect: '1800 / 1403',
        naturalW: 1800,
        naturalH: 1403,
      },
    ],
  },
]

export const ABOUT_CONTENT = {
  name: 'Santiago Ferrucci',
  role: 'Graphic Designer · Branding · Art Direction · Generative AI',
  paragraphs: [
    'Soy diseñador gráfico en formación, apasionado por la comunicación visual, la identidad de marca y la creatividad.',
    'Me interesa explorar cómo las ideas pueden transformarse en experiencias visuales. Disfruto trabajar en proyectos que combinan concepto, estética y funcionalidad, desde la construcción de una identidad hasta sus aplicaciones en productos, packaging y entornos digitales.',
    'Me atraen especialmente el diseño geométrico, la arquitectura, la tecnología y las nuevas posibilidades que ofrece la inteligencia artificial aplicada al proceso creativo.',
    'Actualmente estudio Diseño Gráfico y busco seguir desarrollando mi mirada, experimentar con nuevas herramientas y convertir cada proyecto en una oportunidad para aprender, explorar y crear algo diferente.',
  ],
  closing:
    'Creo en el diseño como una forma de transformar ideas en algo que se pueda ver, sentir y recordar.',
}

export const CONTACT_LINKS = [
  {
    id: 'email',
    label: 'EMAIL',
    value: 'ferruccisantiago3@gmail.com',
    href: 'mailto:ferruccisantiago3@gmail.com',
    action: 'Escribir correo',
    external: false,
  },
  {
    id: 'instagram',
    label: 'INSTAGRAM',
    value: '@santiferrucci_',
    href: 'https://www.instagram.com/santiferrucci_/',
    action: 'Ver perfil',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LINKEDIN',
    value: 'Santiago Ferrucci',
    href: 'https://www.linkedin.com/in/santiago-ferrucci-893991457/',
    action: 'Conectar',
    external: true,
  },
]
