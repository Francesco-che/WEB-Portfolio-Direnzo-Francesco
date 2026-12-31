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

