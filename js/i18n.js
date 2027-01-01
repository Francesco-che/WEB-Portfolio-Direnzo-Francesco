/* =====================================================================
   I18N.JS — DICCIONARIO DE TEXTOS BILINGÜE (ESPAÑOL / INGLÉS)
   ---------------------------------------------------------------------
   Centraliza todos los textos visibles de la web en un único objeto
   global (window.PORTFOLIO_I18N), compatible con file://, Live Server y
   GitHub Pages (sin módulos ES ni fetch).

   Cómo editar:
   - Cambia cualquier texto respetando el nombre de la clave.
   - Para añadir un nuevo idioma (p. ej. "fr"):
       1. Duplica el bloque `en: { ... }` como `fr: { ... }`.
       2. Añade su botón <button data-lang="fr"> en index.html.
       3. Añade los textos traducidos en js/data.js (desc / highlights).
   ===================================================================== */

window.PORTFOLIO_I18N = {
  /* -------------------------------------------------------------------
     ESPAÑOL (idioma por defecto)
     ------------------------------------------------------------------- */
  es: {
    // Accesibilidad y metadatos UI
    skip_link: 'Saltar al contenido principal',
    aria_theme_toggle: 'Cambiar entre tema claro y oscuro',
    aria_mobile_menu: 'Abrir o cerrar menú de navegación',
    aria_canvas_toggle: 'Pausar o reanudar la animación de fondo',
    aria_close_modal: 'Cerrar ventana de detalles',
    aria_prev_page: 'Página anterior',
    aria_next_page: 'Página siguiente',

    // Navegación
    nav_home: 'Inicio',
    nav_about: 'Sobre mí',
    nav_timeline: 'Trayectoria',
    nav_skills: 'Skills',
    nav_projects: 'Proyectos',
    nav_contact: 'Contacto',

    // Hero
    hero_status: 'Disponible para prácticas / proyectos · 2027',
    hero_greeting: 'Hola, soy',
    hero_role: 'Desarrollador de Aplicaciones Multiplataforma',
    hero_desc: 'Estudiante de 19 años en mi último año de DAM en el CIFP Pau Casesnoves (Inca, Mallorca). Desarrollo software principalmente con Java, Dart (Flutter) y SQL integrado con Java.',
    hero_cta_projects: 'Ver proyectos',
    hero_cta_contact: 'Contactar',
    hero_pause: 'Pausar fondo',
    hero_resume: 'Reanudar fondo',

    // Tarjeta resumen del Hero
    summary_title: 'Resumen del portfolio',
    stat_projects: 'Proyectos',
    stat_areas: 'Áreas técnicas',
    stat_langs: 'Idiomas (ES/EN)',
    stat_english: 'Nivel de inglés',

    // 01. Sobre mí
    about_eyebrow: 'Perfil',
    about_title: 'Sobre mí',
    about_sub: 'Enfoque práctico, código limpio y atención al detalle en cada capa de la aplicación.',
    photo_placeholder: 'Foto de perfil',
    about_p1: 'Tengo 19 años y actualmente estoy en mi último año del Ciclo Formativo de Grado Superior en Desarrollo de Aplicaciones Multiplataforma (DAM) en el CIFP Pau Casesnoves, en Inca (Mallorca). Trabajo principalmente con Java, Dart (Flutter) y bases de datos SQL integradas con Java.',
about_p2: 'Previamente completé el CFGM en Sistemas Microinformáticos y Redes (SMR) y realicé prácticas como técnico informático en Hotels VIVA, ganando experiencia en hardware, soporte e incidencias. Soy una persona responsable, dedicada y siempre con ganas de aprender en proyectos reales.',
    pr_1_t: 'Claridad y estructura',
    pr_1_d: 'Arquitectura modular fácil de leer, probar y escalar.',
    pr_2_t: 'Diseño funcional',
    pr_2_d: 'Interfaces sobrias, rápidas y accesibles en cualquier pantalla.',
    pr_3_t: 'Aprendizaje continuo',
    pr_3_d: 'Mejora constante con buenas prácticas y herramientas actuales.',

    // 02. Trayectoria
    tl_eyebrow: 'Trayectoria',
    tl_title: 'Experiencia & Formación',
    tl_1_badge: 'Formación',
    tl_1_t: 'CFGS Desarrollo de Aplicaciones Multiplataforma (DAM) · CIFP Pau Casesnoves',
    tl_1_d: 'Último año en Inca, Mallorca (EQF Nivel 5). Desarrollo y análisis de software con Java, aplicaciones multiplataforma en Dart (Flutter) e integración de bases de datos SQL con Java.   ',
    tl_2_badge: 'Experiencia',
    tl_2_t: 'Cocina y Bufet (Temporada) · VIVA Hotel Blue',
    tl_2_d: 'Atención al cliente y show cooking en vivo en Alcúdia. Organización continua del bufet, trabajo en equipo interdisciplinar y gestión del tiempo en horas de alta presión.',
    tl_3_badge: 'Prácticas IT',
    tl_3_t: 'Becario de Técnico Informático · Hotels VIVA',
    tl_3_d: 'Oficinas centrales e instalaciones hoteleras en Alcúdia. Montaje, reparación y mantenimiento preventivo de equipos, control de inventario IT, despliegue de sistemas y resolución de     incidencias.',
    tl_4_badge: 'Formación',
    tl_4_t: 'CFGM Sistemas Microinformáticos y Redes (SMR) · CIFP Pau Casesnoves',
    tl_4_d: 'Inca, Mallorca (EQF Nivel 4). Base en montaje y mantenimiento de equipos, administración de redes y bases de datos, y tecnologías de la información.',

    // 03. Skills & Idiomas
    sk_eyebrow: 'Competencias',
    sk_title: 'Skills & Idiomas',
    sk_sub: 'Herramientas técnicas, idiomas y habilidades transversales.',
    sk_langs_h: 'Idiomas',
    lang_es_name: 'Español',
    lang_es_sub: 'Lengua materna',
    lang_es_note: 'Comunicación fluida en redacción técnica, presentaciones y trabajo en equipo.',
    lang_en_name: 'Inglés',
    lang_en_sub: 'Upper-Intermediate',
    lang_en_note: 'Lectura diaria de documentación oficial, APIs y colaboración en repositorios técnicos.',
    lb_read: 'Lectura',
    lb_write: 'Escritura',
    lb_speak: 'Expresión',
    lb_listen: 'Comprensión',
    sk_tech_h: 'Skills Técnicas',
    sk_cat_mobile: 'Mobile Multiplataforma',
    sk_cat_backend: 'Backend & Desktop',
    sk_cat_db: 'Bases de Datos',
    sk_cat_web: 'Web & Tooling',
    sk_soft_h: 'Skills Personales',
    soft_1_t: 'Resolución de problemas',
    soft_1_d: 'Análisis metódico para dividir retos complejos en soluciones claras.',
    soft_2_t: 'Trabajo en equipo',
    soft_2_d: 'Comunicación transparente y colaboración fluida con Git.',
    soft_3_t: 'Autonomía',
    soft_3_d: 'Capacidad para investigar documentación y avanzar con criterio.',
    soft_4_t: 'Atención al detalle',
    soft_4_d: 'Cuidado en legibilidad del código, contraste y experiencia de uso.',
    soft_5_t: 'Adaptabilidad',
    soft_5_d: 'Facilidad para aprender nuevos stacks y flujos de trabajo.',
    soft_6_t: 'Organización',
    soft_6_d: 'Planificación por hitos y priorización realista de tareas.',

    // 04. Proyectos
    pr_eyebrow: 'Portfolio',
    pr_title: 'Proyectos',
    pr_sub: 'Selecciona cualquier tarjeta para ver el vídeo demo, detalles técnicos y enlace al repositorio.',
    cat_all: 'Todos',
    projects_count_one: 'proyecto',
    projects_count_many: 'proyectos',
    projects_empty: 'Todavía no hay proyectos en esta categoría.',
    more_details: 'Más detalles',
    page_label: 'Página',

    // Modal de detalle de proyecto
    modal_highlights: 'Puntos técnicos clave',
    modal_repo: 'Ver en GitHub →',
    modal_demo_label: 'Cargar vídeo demostrativo',
    modal_demo_hint: 'Pulsa para cargar el vídeo demo',
    modal_no_video_hint: 'Vista previa — añade videoSrc en js/data.js',

    // 05. Contacto
    co_eyebrow: 'Contacto',
    co_title: '¿Hablamos?',
    co_sub: 'Disponible para prácticas, colaboraciones o consultas sobre cualquiera de mis proyectos.',
    co_direct: 'Contacto directo',
    co_copy: 'Copiar',
    co_loc_lbl: 'Ubicación',
    co_loc_val: 'España · CET (UTC+1)',
    f_name: 'Nombre *',
    f_email: 'Email *',
    f_subject: 'Asunto',
    f_msg: 'Mensaje *',
    f_submit: 'Enviar mensaje',
    f_sending: 'Enviando...',
    ph_name: 'Tu nombre',
    ph_email: 'tu@email.com',
    ph_subject: 'Propuesta de prácticas / proyecto',
    ph_msg: 'Cuéntame en qué puedo ayudarte...',
    err_name: 'Introduce al menos 2 caracteres.',
    err_email: 'Introduce un correo válido.',
    err_msg: 'Escribe al menos 10 caracteres.',

    // Notificaciones Toast
    toast_theme_prefix: 'Tema activo:',
    toast_copy: 'Correo copiado al portapapeles',
    toast_copy_fail: 'No se pudo copiar automáticamente',
    toast_sent_demo: 'Mensaje validado (modo simulación — configura FORM_ENDPOINT en js/data.js)',
    toast_sent_ok: 'Mensaje enviado correctamente. ¡Gracias por escribir!',
    toast_sent_err: 'No se pudo enviar el mensaje. Inténtalo de nuevo o usa el correo directo.',
    toast_video_missing: 'Vídeo pendiente — añade assets/video/tu-demo.mp4 o URL de YouTube en js/data.js'
  },

  /* -------------------------------------------------------------------
     ENGLISH
     ------------------------------------------------------------------- */
  en: {
    // Accessibility & UI meta
    skip_link: 'Skip to main content',
    aria_theme_toggle: 'Switch between light and dark theme',
    aria_mobile_menu: 'Open or close navigation menu',
    aria_canvas_toggle: 'Pause or resume background animation',
    aria_close_modal: 'Close project details dialog',
    aria_prev_page: 'Previous page',
    aria_next_page: 'Next page',

    // Navigation
    nav_home: 'Home',
    nav_about: 'About',
    nav_timeline: 'Timeline',
    nav_skills: 'Skills',
    nav_projects: 'Projects',
    nav_contact: 'Contact',

    // Hero
    hero_status: 'Available for internships / projects · 2027',
    hero_greeting: "Hi, I'm",
    hero_role: 'Cross-Platform Application Developer',
    hero_desc: '19-year-old student in my final year of Cross-Platform Application Development (DAM) at CIFP Pau Casesnoves (Inca, Mallorca). I build software mainly with Java, Dart (Flutter), and SQL integrated with Java.',   
    hero_cta_projects: 'View projects',
    hero_cta_contact: 'Contact',
    hero_pause: 'Pause background',
    hero_resume: 'Resume background',

    // Hero summary card
    summary_title: 'Portfolio snapshot',
    stat_projects: 'Projects',
    stat_areas: 'Tech areas',
    stat_langs: 'Languages (ES/EN)',
    stat_english: 'English level',

    // 01. About
    about_eyebrow: 'Profile',
    about_title: 'About me',
    about_sub: 'Practical approach, clean code, and attention to detail across every application layer.',
    photo_placeholder: 'Profile photo',
    about_p1: 'I am 19 years old and currently in the final year of the Higher Technician in Cross-Platform Application Development (DAM) programme at CIFP Pau Casesnoves in Inca (Mallorca). I work mainly with Java, Dart (Flutter), and SQL databases integrated with Java.',
    about_p2: 'I previously completed the Technician degree in Microcomputer Systems and Networks (SMR) and interned as an IT technician at Hotels VIVA, gaining hands-on experience in hardware, troubleshooting, and user support. I am responsible, dedicated, and eager to keep learning on real-world projects.',
    pr_1_t: 'Clarity & structure',
    pr_1_d: 'Modular architecture that is easy to read, test, and scale.',
    pr_2_t: 'Functional design',
    pr_2_d: 'Refined, fast, and accessible interfaces across all screens.',
    pr_3_t: 'Continuous learning',
    pr_3_d: 'Steady growth through best practices and modern tooling.',

    // 02. Timeline
    tl_eyebrow: 'Journey',
    tl_title: 'Experience & Education',
    tl_1_badge: 'Education',
    tl_1_t: 'Higher Technician in Cross-Platform App Development (DAM) · CIFP Pau Casesnoves',
    tl_1_d: 'Final year in Inca, Mallorca (EQF Level 5). Software development and analysis with Java, cross-platform apps in Dart (Flutter), and SQL database integration with Java.',
    tl_2_badge: 'Experience',
    tl_2_t: 'Kitchen & Buffet (Seasonal) · VIVA Hotel Blue',
    tl_2_d: 'Customer-facing service and live show cooking in Alcúdia. Ongoing buffet organization, cross-functional teamwork, and time management under high-pressure service hours.',
    tl_3_badge: 'IT Internship',
    tl_3_t: 'IT Intern · Hotels VIVA',
    tl_3_d: 'Headquarters and hotel facilities in Alcúdia. Hardware assembly, repair and preventive maintenance, IT inventory tracking, corporate system deployment, and incident resolution.',
    tl_4_badge: 'Education',
    tl_4_t: 'Technician in Microcomputer Systems & Networks (SMR) · CIFP Pau Casesnoves',
    tl_4_d: 'Inca, Mallorca (EQF Level 4). Foundations in hardware assembly and maintenance, database and network administration, and information technologies.',

    // 03. Skills & Languages
    sk_eyebrow: 'Capabilities',
    sk_title: 'Skills & Languages',
    sk_sub: 'Technical tools, languages, and soft skills.',
    sk_langs_h: 'Languages',
    lang_es_name: 'Spanish',
    lang_es_sub: 'Native language',
    lang_es_note: 'Fluent communication in technical writing, presentations, and teamwork.',
    lang_en_name: 'English',
    lang_en_sub: 'Upper-Intermediate',
    lang_en_note: 'Daily reading of official docs, APIs, and collaboration in technical repositories.',
    lb_read: 'Reading',
    lb_write: 'Writing',
    lb_speak: 'Speaking',
    lb_listen: 'Listening',
    sk_tech_h: 'Technical Skills',
    sk_cat_mobile: 'Cross-Platform Mobile',
    sk_cat_backend: 'Backend & Desktop',
    sk_cat_db: 'Databases',
    sk_cat_web: 'Web & Tooling',
    sk_soft_h: 'Soft Skills',
    soft_1_t: 'Problem solving',
    soft_1_d: 'Methodical breakdown of complex challenges into clear solutions.',
    soft_2_t: 'Teamwork',
    soft_2_d: 'Clear communication and smooth collaboration with Git.',
    soft_3_t: 'Autonomy',
    soft_3_d: 'Strong ability to research documentation and progress independently.',
    soft_4_t: 'Attention to detail',
    soft_4_d: 'Care for code readability, contrast, and usability.',
    soft_5_t: 'Adaptability',
    soft_5_d: 'Quick to pick up new stacks and workflows.',
    soft_6_t: 'Organization',
    soft_6_d: 'Milestone planning and realistic task prioritization.',

    // 04. Projects
    pr_eyebrow: 'Portfolio',
    pr_title: 'Projects',
    pr_sub: 'Select any card to view the video demo, technical highlights, and repository link.',
    cat_all: 'All',
    projects_count_one: 'project',
    projects_count_many: 'projects',
    projects_empty: 'No projects in this category yet.',
    more_details: 'More details',
    page_label: 'Page',

    // Project detail modal
    modal_highlights: 'Key technical highlights',
    modal_repo: 'View on GitHub →',
    modal_demo_label: 'Load video demo',
    modal_demo_hint: 'Click to load video demo',
    modal_no_video_hint: 'Preview — add videoSrc in js/data.js',

    // 05. Contact
    co_eyebrow: 'Contact',
    co_title: "Let's talk",
    co_sub: 'Available for internships, collaborations, or questions about any of my projects.',
    co_direct: 'Direct contact',
    co_copy: 'Copy',
    co_loc_lbl: 'Location',
    co_loc_val: 'Spain · CET (UTC+1)',
    f_name: 'Name *',
    f_email: 'Email *',
    f_subject: 'Subject',
    f_msg: 'Message *',
    f_submit: 'Send message',
    f_sending: 'Sending...',
    ph_name: 'Your name',
    ph_email: 'you@email.com',
    ph_subject: 'Internship / project inquiry',
    ph_msg: 'Tell me how I can help you...',
    err_name: 'Please enter at least 2 characters.',
    err_email: 'Please enter a valid email address.',
    err_msg: 'Please write at least 10 characters.',

    // Toast notifications
    toast_theme_prefix: 'Active theme:',
    toast_copy: 'Email copied to clipboard',
    toast_copy_fail: 'Could not copy automatically',
    toast_sent_demo: 'Message validated (simulation — set FORM_ENDPOINT in js/data.js)',
    toast_sent_ok: 'Message sent successfully. Thanks for reaching out!',
    toast_sent_err: 'Could not send message. Please try again or use direct email.',
    toast_video_missing: 'Video pending — add assets/video/your-demo.mp4 or a YouTube URL in js/data.js'
  }
};