/* =====================================================================
   DATA.JS — CONFIGURACIÓN EDITABLE Y LISTA DE PROYECTOS
   ---------------------------------------------------------------------
   Este es el archivo principal que editarás para añadir tus proyectos,
   configurar el vídeo del Hero o conectar el formulario de contacto.
   ===================================================================== */

window.PORTFOLIO_CONFIG = {
  DEFAULT_LANG: 'es',
  DEFAULT_THEME: 'light',

  // Claves de localStorage
  STORAGE_KEYS: {
    lang: 'dm-portfolio-lang',
    theme: 'dm-portfolio-theme'
  },

  // Metadatos de los temas (sincronizados con css/tokens.css)
  // TODO: Si activas la variante menos cálida (#f6f4ee) en css/tokens.css,
  //       actualiza aquí light.metaColor a '#f6f4ee'.
  THEMES: {
    light: {
      name: 'Solarized Arena',
      metaColor: '#fdf6e3'
    },
    dark: {
      name: 'Midnight Nord',
      metaColor: '#181d26'
    }
  },

  // Número máximo de tarjetas visibles por página (3 columnas × 3 filas = 9).
  ITEMS_PER_PAGE: 9,

  // TODO: Vídeo de fondo opcional del Hero.

  HERO_VIDEO: {
    src: '',
    poster: ''
  },

  // TODO: Endpoint para el formulario de contacto (Formspree, Web3Forms, etc.).
  FORM_ENDPOINT: '',

  // Colores semánticos por categoría (coinciden con las variables de css/tokens.css)
  CAT_COLORS: {
    'Flutter / Dart': 'var(--cat-flutter)',
    'Java': 'var(--cat-java)',
    'SQL': 'var(--cat-sql)',
    'Web': 'var(--cat-web)'
  }
};

/* =====================================================================
   PROYECTOS (3 plantillas iniciales listas para editar y duplicar)
   ---------------------------------------------------------------------
   Campos de cada proyecto:
   - id         : Número único (1, 2, 3, 4...).
   - title      : Título del proyecto visible en la tarjeta y el modal.
   - cat        : Categoría exacta de filtro:
                  'Flutter / Dart' | 'Java' | 'SQL' | 'Web'
   - year       : Año mostrado en el modal de detalle.
   - pat        : Patrón SVG de respaldo mientras `image` esté vacío:
                  'cards' | 'bars' | 'nodes' | 'wave' | 'circles' | 'grid'
   - image      : TODO — ruta de la captura 16:10 (ej. 'assets/img/p1.jpg').
                  Si está vacío (''), se muestra el mockup SVG de respaldo.
   - poster     : TODO — portada para el reproductor de vídeo del modal
                  (si se deja vacío, reutiliza `image` o el mockup SVG).
   - videoType  : 'local' (MP4/WebM propio) | 'youtube' (URL o ID de YouTube) | ''
   - videoSrc   : TODO — ej. 'assets/video/demo-1.mp4' o 'https://youtu.be/ID'
   - desc       : Descripción breve { es: '...', en: '...' } (solo en el modal).
   - highlights : Lista de puntos clave { es: [...], en: [...] } (solo en modal).
   - stack      : Etiquetas de tecnologías mostradas en el pie del modal.
   - repo       : TODO — URL real del repositorio de GitHub ('' oculta el botón).
   ===================================================================== */

window.PORTFOLIO_PROJECTS = [
  /* Plantilla 1: Flutter / Dart */
  {
    id: 1,
    title: 'Proyecto 1 — App Flutter', // TODO: Reemplaza por el nombre real
    cat: 'Flutter / Dart',
    year: '2026',
    pat: 'cards',
    image: '',      // TODO: ej. 'assets/img/proyecto-1.jpg'
    poster: '',     // TODO: ej. 'assets/img/proyecto-1-poster.jpg'
    videoType: '',  // TODO: 'local' o 'youtube'
    videoSrc: '',   // TODO: ej. 'assets/video/proyecto-1.mp4' o URL de YouTube
    desc: {
      es: 'TODO: Describe brevemente qué problema resuelve esta app, cómo está estructurada y qué aprendiste al desarrollarla.',
      en: 'TODO: Briefly describe the problem this app solves, how it is structured, and what you learned while building it.'
    },
    highlights: {
      es: [
        'TODO: Punto técnico 1 (ej. persistencia local con SQLite)',
        'TODO: Punto técnico 2 (ej. arquitectura modular por capas)',
        'TODO: Punto técnico 3 (ej. soporte de tema claro/oscuro)'
      ],
      en: [
        'TODO: Technical highlight 1 (e.g. local persistence with SQLite)',
        'TODO: Technical highlight 2 (e.g. layered modular architecture)',
        'TODO: Technical highlight 3 (e.g. light/dark theme support)'
      ]
    },
    stack: ['Flutter', 'Dart', 'SQLite'],
    repo: 'https://github.com/' // TODO: URL real del repositorio
  },

  /* Plantilla 2: Java */
  {
    id: 2,
    title: 'Proyecto 2 — Aplicación Java', // TODO: Reemplaza por el nombre real
    cat: 'Java',
    year: '2026',
    pat: 'bars',
    image: '',      // TODO: ej. 'assets/img/proyecto-2.jpg'
    poster: '',     // TODO: ej. 'assets/img/proyecto-2-poster.jpg'
    videoType: '',  // TODO: 'local' o 'youtube'
    videoSrc: '',   // TODO: ej. 'assets/video/proyecto-2.mp4' o URL de YouTube
    desc: {
      es: 'TODO: Explica la lógica principal de la aplicación de escritorio o backend, su gestión de datos y casos de uso.',
      en: 'TODO: Explain the core logic of this desktop or backend application, its data management, and main use cases.'
    },
    highlights: {
      es: [
        'TODO: Punto técnico 1 (ej. interfaz Java Swing modular)',
        'TODO: Punto técnico 2 (ej. conexión a base de datos con JDBC)',
        'TODO: Punto técnico 3 (ej. pruebas unitarias con JUnit)'
      ],
      en: [
        'TODO: Technical highlight 1 (e.g. modular Java Swing UI)',
        'TODO: Technical highlight 2 (e.g. database access via JDBC)',
        'TODO: Technical highlight 3 (e.g. unit testing with JUnit)'
      ]
    },
    stack: ['Java', 'Swing', 'JDBC'],
    repo: 'https://github.com/' // TODO: URL real del repositorio
  },

  /* Plantilla 3: SQL */
  {
    id: 3,
    title: 'Proyecto 3 — Base de datos SQL', // TODO: Reemplaza por el nombre real
    cat: 'SQL',
    year: '2026',
    pat: 'nodes',
    image: '',      // TODO: ej. 'assets/img/proyecto-3.jpg'
    poster: '',     // TODO: ej. 'assets/img/proyecto-3-poster.jpg'
    videoType: '',  // TODO: 'local' o 'youtube'
    videoSrc: '',   // TODO: ej. 'assets/video/proyecto-3.mp4' o URL de YouTube
    desc: {
      es: 'TODO: Resume el modelo relacional, el dominio de negocio y las consultas u optimizaciones más relevantes del proyecto.',
      en: 'TODO: Summarize the relational schema, business domain, and the most relevant queries or optimizations.'
    },
    highlights: {
      es: [
        'TODO: Punto técnico 1 (ej. normalización 3FN y claves foráneas)',
        'TODO: Punto técnico 2 (ej. vistas, índices y triggers)',
        'TODO: Punto técnico 3 (ej. script de datos de prueba incluido)'
      ],
      en: [
        'TODO: Technical highlight 1 (e.g. 3NF normalization and foreign keys)',
        'TODO: Technical highlight 2 (e.g. views, indexes, and triggers)',
        'TODO: Technical highlight 3 (e.g. seed script included)'
      ]
    },
    stack: ['SQL', 'PostgreSQL', 'E/R'],
    repo: 'https://github.com/' // TODO: URL real del repositorio
  }

  /* TODO: Para añadir más proyectos (por ejemplo de categoría 'Web'),
     copia y pega una de las plantillas de arriba cambiando el `id`,
     `cat` y los textos. Al llegar a 10 proyectos totales, la paginación
     inferior se activará automáticamente. */
];