/* =====================================================================
   MAIN.JS — LÓGICA PRINCIPAL DEL PORTFOLIO
   ---------------------------------------------------------------------
   Depende de:
     - js/i18n.js -> window.PORTFOLIO_I18N
     - js/data.js -> window.PORTFOLIO_CONFIG, window.PORTFOLIO_PROJECTS

   Funciones incluidas:
     1. Cambio de tema claro/oscuro (Solarized Arena <-> Midnight Nord)
     2. Cambio de idioma ES / EN extensible (con localStorage)
     3. Menú móvil responsive + scroll-spy activo en la navegación
     4. Renderizado de proyectos mínimos, filtros y paginación (> 9)
     5. Modal accesible con vídeo demo bajo demanda (local o YouTube)
     6. Vídeo de fondo opcional del Hero + animación <canvas> de respaldo
     7. Copiado de email + formulario validado (honeypot y endpoint futuro)
     8. Scroll reveal, barras de idioma y soporte prefers-reduced-motion
   ===================================================================== */

(function () {
  'use strict';

  /* -------------------------------------------------------------------
     0. ACCESO SEGURO A DATOS Y CONFIGURACIÓN
     ------------------------------------------------------------------- */
  const I18N = window.PORTFOLIO_I18N || {};
  const CONFIG = window.PORTFOLIO_CONFIG || {};
  const PROJECTS = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];

  const ITEMS_PER_PAGE = Number(CONFIG.ITEMS_PER_PAGE) || 9;
  const STORAGE_KEYS = CONFIG.STORAGE_KEYS || { lang: 'dm-portfolio-lang', theme: 'dm-portfolio-theme' };
  const THEMES = CONFIG.THEMES || {
    light: { name: 'Solarized Arena', metaColor: '#fdf6e3' },
    dark: { name: 'Midnight Nord', metaColor: '#181d26' }
  };
  const CAT_COLORS = CONFIG.CAT_COLORS || {
    'Flutter / Dart': 'var(--cat-flutter)',
    'Java': 'var(--cat-java)',
    'SQL': 'var(--cat-sql)',
    'Web': 'var(--cat-web)'
  };

  /* Estado de la aplicación */
  let currentLang = I18N[CONFIG.DEFAULT_LANG] ? CONFIG.DEFAULT_LANG : 'es';
  let currentTheme = THEMES[CONFIG.DEFAULT_THEME] ? CONFIG.DEFAULT_THEME : 'light';
  let currentCat = 'Todos';
  let currentPage = 1;
  let openProjectId = null;
  let lastFocusedEl = null;

  /* Estado de animación de fondo (canvas / vídeo del Hero) */
  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let bgPlaying = !prefersReducedMotion;
  let heroVideoReady = false;
  let rafId = null;
  let drawCanvasFrame = null;

  /* -------------------------------------------------------------------
     1. UTILIDADES GENERALES
     ------------------------------------------------------------------- */
  function t(key) {
    const dict = I18N[currentLang] || I18N.es || {};
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    const fallback = I18N.es || {};
    return Object.prototype.hasOwnProperty.call(fallback, key) ? fallback[key] : key;
  }

  function localizedText(value) {
    if (typeof value === 'string') return value;
    if (value && typeof value === 'object') {
      return value[currentLang] || value.es || value.en || '';
    }
    return '';
  }

  function localizedList(value) {
    if (Array.isArray(value)) return value;
    if (value && typeof value === 'object') {
      const list = value[currentLang] || value.es || value.en;
      return Array.isArray(list) ? list : [];
    }
    return [];
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(raw) {
    const url = String(raw || '').trim();
    if (!url) return '';
    if (/^(https?:\/\/|mailto:|\/|\.\/|\.\.\/|assets\/)/i.test(url)) return url;
    return '';
  }

  function extractYouTubeId(input) {
    const str = String(input || '').trim();
    if (!str) return '';
    if (/^[a-zA-Z0-9_-]{11}$/.test(str)) return str;
    const match = str.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    );
    return match ? match[1] : '';
  }

  function readStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function writeStorage(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (e) {
      /* Silencia errores en navegación privada o iFrames restringidos */
    }
  }

  function showToast(message) {
    const area = document.getElementById('toastArea');
    if (!area || !message) return;

    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    area.appendChild(el);

    window.requestAnimationFrame(() => el.classList.add('show'));
    window.setTimeout(() => {
      el.classList.remove('show');
      window.setTimeout(() => el.remove(), 260);
    }, 2800);
  }

  /* Iconos SVG inline por categoría */
  function categoryIconSvg(cat) {
    if (cat === 'Flutter / Dart') {
      return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>';
    }
    if (cat === 'Java') {
      return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>';
    }
    if (cat === 'SQL') {
      return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>';
    }
    return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/></svg>';
  }

  /* Mockup SVG de respaldo 16:10 cuando el proyecto aún no tiene imagen */
  function fallbackPreviewSvg(pat, cat) {
    const color = CAT_COLORS[cat] || 'var(--accent)';
    const bg = 'color-mix(in srgb, var(--bg) 52%, transparent)';

    switch (pat) {
      case 'bars':
        return `<svg viewBox="0 0 320 200" class="project-preview-svg" aria-hidden="true"><rect width="320" height="200" fill="${bg}"/><rect x="54" y="106" width="32" height="56" rx="5" fill="${color}" opacity="0.45"/><rect x="106" y="72" width="32" height="90" rx="5" fill="${color}" opacity="0.75"/><rect x="158" y="92" width="32" height="70" rx="5" fill="${color}" opacity="0.55"/><rect x="210" y="48" width="32" height="114" rx="5" fill="${color}"/></svg>`;
      case 'circles':
        return `<svg viewBox="0 0 320 200" class="project-preview-svg" aria-hidden="true"><rect width="320" height="200" fill="${bg}"/><circle cx="128" cy="100" r="48" fill="${color}" opacity="0.75"/><circle cx="192" cy="100" r="48" fill="var(--accent-2)" opacity="0.45"/></svg>`;
      case 'nodes':
        return `<svg viewBox="0 0 320 200" class="project-preview-svg" aria-hidden="true"><rect width="320" height="200" fill="${bg}"/><line x1="82" y1="68" x2="160" y2="108" stroke="${color}" stroke-width="3"/><line x1="238" y1="68" x2="160" y2="108" stroke="${color}" stroke-width="3" opacity="0.6"/><circle cx="82" cy="68" r="16" fill="var(--surface)" stroke="${color}" stroke-width="3.5"/><circle cx="238" cy="68" r="16" fill="var(--surface)" stroke="${color}" stroke-width="3.5"/><circle cx="160" cy="108" r="22" fill="${color}"/></svg>`;
      case 'wave':
        return `<svg viewBox="0 0 320 200" class="project-preview-svg" aria-hidden="true"><rect width="320" height="200" fill="${bg}"/><path d="M0 128 Q80 48 160 112 T320 84 L320 200 L0 200 Z" fill="${color}" opacity="0.45"/><path d="M0 148 Q90 92 180 142 T320 122 L320 200 L0 200 Z" fill="${color}" opacity="0.75"/></svg>`;
      case 'cards':
        return `<svg viewBox="0 0 320 200" class="project-preview-svg" aria-hidden="true"><rect width="320" height="200" fill="${bg}"/><rect x="42" y="38" width="110" height="124" rx="10" fill="var(--surface)" stroke="${color}" stroke-width="2.5"/><rect x="168" y="38" width="110" height="56" rx="10" fill="${color}" opacity="0.85"/><rect x="168" y="106" width="110" height="56" rx="10" fill="${color}" opacity="0.38"/></svg>`;
      default:
        return `<svg viewBox="0 0 320 200" class="project-preview-svg" aria-hidden="true"><rect width="320" height="200" fill="${bg}"/><rect x="38" y="36" width="114" height="56" rx="8" fill="${color}" opacity="0.8"/><rect x="168" y="36" width="114" height="56" rx="8" fill="var(--surface)" stroke="${color}" stroke-width="2"/><rect x="38" y="108" width="244" height="56" rx="8" fill="${color}" opacity="0.3"/></svg>`;
    }
  }

  function renderPreviewMedia(project, usePoster) {
    const imgSrc = safeUrl(usePoster ? (project.poster || project.image) : project.image);
    if (imgSrc) {
      return `<img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(project.title)}" class="project-preview-img" loading="lazy" />`;
    }
    return fallbackPreviewSvg(project.pat, project.cat);
  }

  /* -------------------------------------------------------------------
     2. TEMA E IDIOMA
     ------------------------------------------------------------------- */
  function applyTheme(theme, notify) {
    currentTheme = THEMES[theme] ? theme : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);

    const isDark = currentTheme === 'dark';
    const metaInfo = THEMES[currentTheme];

    const iconMoon = document.getElementById('iconMoon');
    const iconSun = document.getElementById('iconSun');
    const metaColor = document.getElementById('metaThemeColor');
    const badge = document.getElementById('activeThemeBadge');

    if (iconMoon) iconMoon.classList.toggle('is-hidden', isDark);
    if (iconSun) iconSun.classList.toggle('is-hidden', !isDark);
    if (metaColor) metaColor.setAttribute('content', metaInfo.metaColor);
    if (badge) badge.textContent = metaInfo.name;

    writeStorage(STORAGE_KEYS.theme, currentTheme);

    // Redibuja el frame del canvas para actualizar colores si está pausado
    if (typeof drawCanvasFrame === 'function') drawCanvasFrame();

    if (notify) {
      showToast(`${t('toast_theme_prefix')} ${metaInfo.name}`);
    }
  }

  function updateCanvasControlLabel() {
    const btn = document.getElementById('toggleCanvasBtn');
    const icon = document.getElementById('canvasBtnIcon');
    const text = document.getElementById('canvasBtnText');
    if (icon) icon.textContent = bgPlaying ? '❚❚' : '▶';
    if (text) text.textContent = bgPlaying ? t('hero_pause') : t('hero_resume');
    if (btn) {
      btn.setAttribute('aria-pressed', bgPlaying ? 'false' : 'true');
      btn.setAttribute('aria-label', t('aria_canvas_toggle'));
    }
  }

  function applyLang(lang) {
    currentLang = I18N[lang] ? lang : 'es';
    document.documentElement.lang = currentLang;

    // Actualiza estado visual y accesible de los botones de idioma (extensible)
    document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
      const isActive = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    // Traduce todos los nodos con data-i18n
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });

    // Placeholders del formulario y aria-labels principales
    const phMap = [
      ['cName', 'ph_name'],
      ['cEmail', 'ph_email'],
      ['cSubject', 'ph_subject'],
      ['cMessage', 'ph_msg']
    ];
    phMap.forEach(([id, key]) => {
      const input = document.getElementById(id);
      if (input) input.setAttribute('placeholder', t(key));
    });

    const themeBtn = document.getElementById('themeToggle');
    const mobBtn = document.getElementById('mobileMenuBtn');
    const closeBtn = document.getElementById('closeModalBtn');
    if (themeBtn) themeBtn.setAttribute('aria-label', t('aria_theme_toggle'));
    if (mobBtn) mobBtn.setAttribute('aria-label', t('aria_mobile_menu'));
    if (closeBtn) closeBtn.setAttribute('aria-label', t('aria_close_modal'));

    updateCanvasControlLabel();
    renderProjects();

    // Si hay un modal abierto al cambiar idioma, lo actualiza sin cerrar el diálogo
    if (openProjectId !== null) {
      const modal = document.getElementById('projectModal');
      if (modal && modal.classList.contains('open')) {
        renderModalContent(openProjectId);
      }
    }

    writeStorage(STORAGE_KEYS.lang, currentLang);
  }

  /* -------------------------------------------------------------------
     3. MENÚ MÓVIL Y SCROLL-SPY
     ------------------------------------------------------------------- */
  function setMobileMenuOpen(open) {
    const mobBtn = document.getElementById('mobileMenuBtn');
    const mobMenu = document.getElementById('mobileMenu');
    if (!mobBtn || !mobMenu) return;

    mobMenu.classList.toggle('is-hidden', !open);
    mobBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function initScrollSpy() {
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
    if (!sections.length || !navLinks.length) return;

    let ticking = false;

    function updateActiveLink() {
      ticking = false;
      const offset = window.scrollY + 130;
      let activeId = sections[0].id;

      sections.forEach((sec) => {
        if (sec.offsetTop <= offset) {
          activeId = sec.id;
        }
      });

      // Si el usuario está al final de la página, marca la última sección
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        activeId = sections[sections.length - 1].id;
      }

      navLinks.forEach((link) => {
        const matches = link.getAttribute('href') === `#${activeId}`;
        link.classList.toggle('active', matches);
      });
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActiveLink);
      }
    }, { passive: true });

    updateActiveLink();
  }

  /* -------------------------------------------------------------------
     4. PROYECTOS (tarjetas mínimas, filtros y paginación > 9)
     ------------------------------------------------------------------- */
  function getFilteredProjects() {
    if (currentCat === 'Todos') return PROJECTS;
    return PROJECTS.filter((p) => p.cat === currentCat);
  }

  function updateHeroProjectCount() {
    const stat = document.getElementById('statProjectsCount');
    if (stat) stat.textContent = String(PROJECTS.length);
  }

  function renderProjects() {
    const grid = document.getElementById('projectsGrid');
    const countLabel = document.getElementById('projectsCountLabel');
    const pagBar = document.getElementById('paginationBar');
    if (!grid) return;

    const filtered = getFilteredProjects();
    const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
    if (currentPage > totalPages) currentPage = totalPages;
    if (currentPage < 1) currentPage = 1;

    if (countLabel) {
      const noun = filtered.length === 1 ? t('projects_count_one') : t('projects_count_many');
      countLabel.textContent = `${filtered.length} ${noun}`;
    }

    if (!filtered.length) {
      grid.innerHTML = `<div class="glass project-empty">${escapeHtml(t('projects_empty'))}</div>`;
      if (pagBar) pagBar.innerHTML = '';
      return;
    }

    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const pageItems = filtered.slice(start, start + ITEMS_PER_PAGE);

    /* Tarjeta estrictamente mínima:
       1. Franja de categoría · 2. Vista previa 16:10 · 3. Título · 4. Más detalles */
    grid.innerHTML = pageItems.map((p) => {
      const color = CAT_COLORS[p.cat] || 'var(--accent)';
      const title = escapeHtml(p.title);
      const cat = escapeHtml(p.cat);
      const more = escapeHtml(t('more_details'));

      return `
        <article
          class="glass glass-hover project-card"
          tabindex="0"
          role="button"
          aria-label="${title} — ${more}"
          data-project-id="${escapeHtml(p.id)}"
        >
          <div class="project-card-head" style="--card-cat: ${color};">
            <span class="project-cat-badge">${categoryIconSvg(p.cat)}</span>
            <span class="project-cat-label">${cat}</span>
          </div>

          <div class="project-preview">
            ${renderPreviewMedia(p, false)}
          </div>

          <div class="project-card-body">
            <h3 class="project-card-title">${title}</h3>
            <span class="project-card-link">
              <span>${more}</span>
              <span class="project-card-arrow" aria-hidden="true">→</span>
            </span>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('.project-card[data-project-id]').forEach((card) => {
      const open = () => openModal(Number(card.getAttribute('data-project-id')), card);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });

    // Paginación automática: oculta si hay <= ITEMS_PER_PAGE (9)
    if (!pagBar) return;
    if (filtered.length <= ITEMS_PER_PAGE) {
      pagBar.innerHTML = '';
      return;
    }

    pagBar.innerHTML = `
      <button type="button" id="prevPageBtn" class="btn-glass btn-sm" ${currentPage === 1 ? 'disabled' : ''} aria-label="${escapeHtml(t('aria_prev_page'))}">←</button>
      <span class="glass page-indicator">${escapeHtml(t('page_label'))} ${currentPage} / ${totalPages}</span>
      <button type="button" id="nextPageBtn" class="btn-glass btn-sm" ${currentPage === totalPages ? 'disabled' : ''} aria-label="${escapeHtml(t('aria_next_page'))}">→</button>
    `;

    const prevBtn = document.getElementById('prevPageBtn');
    const nextBtn = document.getElementById('nextPageBtn');
    const sectionProjects = document.getElementById('proyectos');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {
          currentPage--;
          renderProjects();
          if (sectionProjects) sectionProjects.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (currentPage < totalPages) {
          currentPage++;
          renderProjects();
          if (sectionProjects) sectionProjects.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
      });
    }
  }

  /* -------------------------------------------------------------------
     5. MODAL DE DETALLE (vídeo demo bajo demanda)
     ------------------------------------------------------------------- */
  function buildModalMediaPlayer(project) {
    const type = String(project.videoType || '').toLowerCase();
    const src = String(project.videoSrc || '').trim();
    if (!src) return null;

    if (type === 'local') {
      const validSrc = safeUrl(src);
      if (!validSrc) return null;
      const poster = safeUrl(project.poster || project.image);
      const posterAttr = poster ? ` poster="${escapeHtml(poster)}"` : '';
      return `<video class="modal-video-player" controls autoplay playsinline${posterAttr}><source src="${escapeHtml(validSrc)}" type="video/mp4" /></video>`;
    }

    if (type === 'youtube') {
      const ytId = extractYouTubeId(src);
      if (!ytId) return null;
      return `<iframe class="modal-video-player" src="https://www.youtube-nocookie.com/embed/${escapeHtml(ytId)}?autoplay=1&rel=0" title="${escapeHtml(project.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    }

    return null;
  }

  function renderModalContent(projectId) {
    const project = PROJECTS.find((item) => Number(item.id) === Number(projectId));
    const body = document.getElementById('modalBody');
    if (!project || !body) return false;

    const color = CAT_COLORS[project.cat] || 'var(--accent)';
    const hasVideo = Boolean(buildModalMediaPlayer(project));
    const desc = localizedText(project.desc);
    const highlights = localizedList(project.highlights);
    const stack = Array.isArray(project.stack) ? project.stack : [];
    const repoUrl = safeUrl(project.repo);
    const hintText = hasVideo ? t('modal_demo_hint') : t('modal_no_video_hint');

    body.innerHTML = `
      <div class="modal-meta">
        <span class="badge-soft font-mono-meta" style="background: color-mix(in srgb, ${color} 18%, transparent); color: ${color};">${escapeHtml(project.cat)}</span>
        <span class="font-mono-meta" style="font-size: 0.76rem; color: var(--text-muted);">${escapeHtml(project.year || '')}</span>
      </div>

      <h2 id="modalTitle" class="modal-title">${escapeHtml(project.title)}</h2>

      <div class="modal-media" id="modalMediaBox">
        <button type="button" id="demoPlayBtn" class="modal-video-btn" aria-label="${escapeHtml(t('modal_demo_label'))}">
          ${renderPreviewMedia(project, true)}
          <div class="modal-video-overlay">
            <span class="modal-play-circle" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="6 4 20 12 6 20 6 4" />
              </svg>
            </span>
            <span class="modal-video-hint">${escapeHtml(hintText)}</span>
          </div>
        </button>
      </div>

      <p class="modal-desc">${escapeHtml(desc)}</p>

      ${highlights.length ? `
        <h3 class="modal-subtitle">${escapeHtml(t('modal_highlights'))}</h3>
        <ul class="modal-highlights">
          ${highlights.map((h) => `<li><span class="modal-highlight-check" aria-hidden="true">✓</span><span>${escapeHtml(h)}</span></li>`).join('')}
        </ul>
      ` : ''}

      <div class="modal-footer">
        <div class="modal-stack">
          ${stack.map((tech) => `<span class="chip font-mono-meta">${escapeHtml(tech)}</span>`).join('')}
        </div>
        ${repoUrl ? `<a href="${escapeHtml(repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary btn-sm">${escapeHtml(t('modal_repo'))}</a>` : ''}
      </div>
    `;

    const playBtn = document.getElementById('demoPlayBtn');
    const mediaBox = document.getElementById('modalMediaBox');
    if (playBtn && mediaBox) {
      playBtn.addEventListener('click', () => {
        const playerHtml = buildModalMediaPlayer(project);
        if (playerHtml) {
          mediaBox.innerHTML = playerHtml;
        } else {
          showToast(t('toast_video_missing'));
        }
      });
    }

    return true;
  }

  function openModal(projectId, triggerEl) {
    const modal = document.getElementById('projectModal');
    const closeBtn = document.getElementById('closeModalBtn');
    if (!modal || !renderModalContent(projectId)) return;

    openProjectId = projectId;
    lastFocusedEl = triggerEl || document.activeElement;
    modal.classList.add('open');
    document.body.classList.add('modal-open');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    const modal = document.getElementById('projectModal');
    const body = document.getElementById('modalBody');
    if (!modal || !modal.classList.contains('open')) return;

    modal.classList.remove('open');
    document.body.classList.remove('modal-open');
    if (body) body.innerHTML = ''; // Detiene vídeo/iframe al cerrar
    openProjectId = null;

    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  /* Mantiene el foco dentro del diálogo modal al pulsar Tab */
  function trapModalFocus(e) {
    const modal = document.getElementById('projectModal');
    if (e.key !== 'Tab' || !modal || !modal.classList.contains('open')) return;

    const focusable = Array.from(
      modal.querySelectorAll('a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])')
    ).filter((el) => el.offsetParent !== null);

    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  /* -------------------------------------------------------------------
     6. VÍDEO OPCIONAL DEL HERO Y CANVAS ANIMADO DE RESPALDO
     ------------------------------------------------------------------- */
  function initHeroBackground() {
    const video = document.getElementById('heroVideo');
    const canvas = document.getElementById('heroCanvas');
    const toggleBtn = document.getElementById('toggleCanvasBtn');

    // Comprueba si hay vídeo configurado en data.js o directamente en index.html
    if (video) {
      const sourceEl = video.querySelector('source');
      const inlineSrc = sourceEl ? String(sourceEl.getAttribute('src') || '').trim() : '';
      const cfgSrc = CONFIG.HERO_VIDEO ? String(CONFIG.HERO_VIDEO.src || '').trim() : '';
      const cfgPoster = CONFIG.HERO_VIDEO ? String(CONFIG.HERO_VIDEO.poster || '').trim() : '';
      const finalSrc = safeUrl(inlineSrc || cfgSrc);
      const finalPoster = safeUrl(video.getAttribute('poster') || cfgPoster);

      if (finalPoster) video.setAttribute('poster', finalPoster);

      if (finalSrc) {
        if (sourceEl) sourceEl.setAttribute('src', finalSrc);
        video.addEventListener('canplay', () => {
          heroVideoReady = true;
          video.classList.add('is-ready');
          if (!bgPlaying) {
            video.pause();
          } else {
            const playPromise = video.play();
            if (playPromise && typeof playPromise.catch === 'function') {
              playPromise.catch(() => {});
            }
          }
        }, { once: true });
        video.load();
      }
    }

    // Canvas geométrico suave (reactivo a --accent y --accent-2)
    if (canvas && typeof canvas.getContext === 'function') {
      const ctx = canvas.getContext('2d');
      let tPhase = 0;

      function resize() {
        const parent = canvas.parentElement;
        if (!parent) return;
        const rect = parent.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.max(1, Math.floor(rect.width * dpr));
        canvas.height = Math.max(1, Math.floor(rect.height * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      function renderWaveFrame() {
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        if (!w || !h) return;

        ctx.clearRect(0, 0, w, h);
        const cs = window.getComputedStyle(document.documentElement);
        const accent = cs.getPropertyValue('--accent').trim() || '#268bd2';
        const accent2 = cs.getPropertyValue('--accent-2').trim() || '#cb4b16';

        const waves = [
          { amp: 24, freq: 0.0045, speed: 0.008, color: accent, alpha: heroVideoReady ? 0.08 : 0.16, yBase: h * 0.56 },
          { amp: 32, freq: 0.0032, speed: -0.006, color: accent2, alpha: heroVideoReady ? 0.06 : 0.12, yBase: h * 0.68 }
        ];

        waves.forEach((wv) => {
          ctx.beginPath();
          ctx.moveTo(0, h);
          for (let x = 0; x <= w; x += 24) {
            const y = wv.yBase + Math.sin(x * wv.freq + tPhase * wv.speed * 100) * wv.amp;
            ctx.lineTo(x, y);
          }
          ctx.lineTo(w, h);
          ctx.closePath();
          ctx.fillStyle = wv.color;
          ctx.globalAlpha = wv.alpha;
          ctx.fill();
        });
        ctx.globalAlpha = 1;
      }

      function tick() {
        renderWaveFrame();
        if (bgPlaying) {
          tPhase += 0.016;
          rafId = window.requestAnimationFrame(tick);
        } else {
          rafId = null;
        }
      }

      drawCanvasFrame = renderWaveFrame;
      resize();
      window.addEventListener('resize', () => {
        resize();
        if (!bgPlaying) renderWaveFrame();
      });

      if (bgPlaying) {
        tick();
      } else {
        renderWaveFrame();
      }

      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          bgPlaying = !bgPlaying;
          updateCanvasControlLabel();

          if (video && heroVideoReady) {
            if (bgPlaying) {
              const p = video.play();
              if (p && typeof p.catch === 'function') p.catch(() => {});
            } else {
              video.pause();
            }
          }

          if (bgPlaying && !rafId) {
            tick();
          } else if (!bgPlaying && rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = null;
          }
        });
      }
    }

    updateCanvasControlLabel();
  }

  /* -------------------------------------------------------------------
     7. COPIAR EMAIL Y FORMULARIO DE CONTACTO
     ------------------------------------------------------------------- */
  function copyTextToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function' && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }

    return new Promise((resolve, reject) => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try {
        const ok = document.execCommand('copy');
        ta.remove();
        if (ok) resolve();
        else reject(new Error('copy_failed'));
      } catch (err) {
        ta.remove();
        reject(err);
      }
    });
  }

  function initContact() {
    const copyBtn = document.getElementById('copyEmailBtn');
    const emailText = document.getElementById('emailText');

    if (copyBtn && emailText) {
      copyBtn.addEventListener('click', () => {
        const email = emailText.textContent.trim();
        copyTextToClipboard(email)
          .then(() => showToast(t('toast_copy')))
          .catch(() => showToast(t('toast_copy_fail')));
      });
    }

    const form = document.getElementById('contactForm');
    if (!form) return;

    const nameEl = document.getElementById('cName');
    const emailEl = document.getElementById('cEmail');
    const subjectEl = document.getElementById('cSubject');
    const msgEl = document.getElementById('cMessage');
    const honeyEl = document.getElementById('website');
    const errName = document.getElementById('errName');
    const errEmail = document.getElementById('errEmail');
    const errMsg = document.getElementById('errMsg');
    const submitBtn = form.querySelector('button[type="submit"]');

    function setError(el, show) {
      if (el) el.classList.toggle('is-hidden', !show);
    }

    if (nameEl) nameEl.addEventListener('input', () => setError(errName, false));
    if (emailEl) emailEl.addEventListener('input', () => setError(errEmail, false));
    if (msgEl) msgEl.addEventListener('input', () => setError(errMsg, false));

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Protección honeypot anti-spam
      if (honeyEl && honeyEl.value.trim() !== '') return;

      const name = nameEl ? nameEl.value.trim() : '';
      const email = emailEl ? emailEl.value.trim() : '';
      const subject = subjectEl ? subjectEl.value.trim() : '';
      const message = msgEl ? msgEl.value.trim() : '';

      const okName = name.length >= 2;
      const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      const okMsg = message.length >= 10;

      setError(errName, !okName);
      setError(errEmail, !okEmail);
      setError(errMsg, !okMsg);

      if (!okName || !okEmail || !okMsg) return;

      const endpoint = String(CONFIG.FORM_ENDPOINT || '').trim();

      // Mientras FORM_ENDPOINT esté vacío, valida y simula el envío
      if (!endpoint) {
        showToast(t('toast_sent_demo'));
        form.reset();
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = t('f_sending');
      }

      try {
        const res = await window.fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({ name, email, subject, message })
        });

        if (!res.ok) throw new Error('form_send_error');
        showToast(t('toast_sent_ok'));
        form.reset();
      } catch (err) {
        showToast(t('toast_sent_err'));
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = t('f_submit');
        }
      }
    });
  }

  /* -------------------------------------------------------------------
     8. SCROLL REVEAL Y BARRAS DE IDIOMA
     ------------------------------------------------------------------- */
  function initRevealAndBars() {
    const revealEls = Array.from(document.querySelectorAll('.reveal'));
    if (!revealEls.length) return;

    function activateElement(el) {
      el.classList.add('visible');
      el.querySelectorAll('.lang-fill[data-width]').forEach((bar) => {
        bar.style.width = bar.getAttribute('data-width');
      });
    }

    if (prefersReducedMotion || typeof window.IntersectionObserver !== 'function') {
      revealEls.forEach(activateElement);
      return;
    }

    const observer = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activateElement(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* -------------------------------------------------------------------
     9. INICIALIZACIÓN GLOBAL
     ------------------------------------------------------------------- */
  function init() {
    // Año actual en el footer y contador real de proyectos en el Hero
    const yearEl = document.getElementById('yearNow');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    updateHeroProjectCount();

    // Restaurar preferencias guardadas
    const savedTheme = readStorage(STORAGE_KEYS.theme);
    const savedLang = readStorage(STORAGE_KEYS.lang);
    if (savedTheme && THEMES[savedTheme]) currentTheme = savedTheme;
    if (savedLang && I18N[savedLang]) currentLang = savedLang;

    // Aplicar tema e idioma iniciales
    applyTheme(currentTheme, false);
    applyLang(currentLang);

    // Eventos de cambio de tema
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        applyTheme(currentTheme === 'light' ? 'dark' : 'light', true);
      });
    }

    // Eventos de cambio de idioma (funciona con ES, EN y cualquier idioma futuro)
    document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLang(btn.getAttribute('data-lang'));
      });
    });

    // Menú móvil
    const mobBtn = document.getElementById('mobileMenuBtn');
    const mobMenu = document.getElementById('mobileMenu');
    if (mobBtn && mobMenu) {
      mobBtn.addEventListener('click', () => {
        const isOpen = mobMenu.classList.contains('is-hidden');
        setMobileMenuOpen(isOpen);
      });

      mobMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMobileMenuOpen(false));
      });

      window.addEventListener('resize', () => {
        if (window.innerWidth >= 1024) setMobileMenuOpen(false);
      });
    }

    // Filtros de categoría de proyectos
    const filterBar = document.getElementById('filterBar');
    if (filterBar) {
      const pills = Array.from(filterBar.querySelectorAll('.filter-pill[data-cat]'));
      pills.forEach((pill) => {
        pill.addEventListener('click', () => {
          pills.forEach((p) => {
            p.classList.remove('is-active');
            p.setAttribute('aria-selected', 'false');
          });
          pill.classList.add('is-active');
          pill.setAttribute('aria-selected', 'true');
          currentCat = pill.getAttribute('data-cat') || 'Todos';
          currentPage = 1;
          renderProjects();
        });
      });
    }

    // Eventos del modal
    const closeBtn = document.getElementById('closeModalBtn');
    const modal = document.getElementById('projectModal');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal();
        setMobileMenuOpen(false);
      } else {
        trapModalFocus(e);
      }
    });

    // Inicializar resto de módulos
    initContact();
    initRevealAndBars();
    initScrollSpy();
    initHeroBackground();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();