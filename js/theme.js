(() => {
  if (window.themeLoaded) return;
  window.themeLoaded = true;

  const css = `
  :root { color-scheme: dark; background: var(--bg); }
  :root.light { color-scheme: light; }
  :root.light {
    --bg: #ded8cc;
    --surface: #e8e3d8;
    --border: #c4bcac;
    --text: #1d1b18;
    --muted: #55504a;
    --accent: #6e5220;
    --accent-dim: rgba(110,82,32,0.12);
  }
  :root.light nav { background: rgba(222,216,204,0.9); }
  :root.light .btn-mail,
  :root.light .btn-send { color: #ffffff; }

  /* Les textes posés sur des images restent clairs */
  :root.light .card-info,
  :root.light .art-card-info,
  :root.light .related-info,
  :root.light [style*="rgba(0,0,0,0.75)"] {
    --text: #e8e4dc;
    --muted: #b5b0a8;
    --accent: #c8a96e;
    color: var(--text);
  }
    :root.light .hero-bg video { filter: brightness(0.95) !important; }
  :root.light .hero-bg::after {
    content: '';
    position: absolute;
    inset: 0;
    background:
      linear-gradient(to top, rgba(222,216,204,1) 0%, rgba(222,216,204,0.2) 70%),
      linear-gradient(to right, rgba(222,216,204,0.9) 0%, rgba(222,216,204,0) 70%);
  }
  :root.light .media-wrap::before {
    background-image: linear-gradient(90deg, var(--surface) 25%, #d3ccbe 50%, var(--surface) 75%);
  }
    /* En-têtes des pages projet */
        :root:not(.light) section[style*="position:relative"] [style*="linear-gradient(to top"] {
    background: linear-gradient(to top, rgba(14,14,14,0.9) 0%, rgba(14,14,14,0.65) 45%, rgba(14,14,14,0) 80%) !important;
  }
    :root:not(.light) section[style*="position:relative"] {
    --muted: #c2bdb4;
  }
      :root.light section[style*="position:relative"] {
    --text: #100f0d;
    --muted: #26231f;
    --accent: #875200;
    color: var(--text);
  }
  :root.light .proj-tagline,
  :root.light .proj-breadcrumb,
  :root.light .proj-meta-item label {
    font-weight: 500;
  }
    :root.light section[style*="position:relative"] [style*="linear-gradient(to top"] {
    background: linear-gradient(to top, rgba(222,216,204,0.9) 0%, rgba(222,216,204,0.65) 45%, rgba(222,216,204,0) 80%) !important;
  }
  :root.light .proj-title,
  :root.light .proj-tagline,
  :root.light .proj-breadcrumb,
  :root.light .proj-meta-item {
    text-shadow: 0 0 6px rgba(222,216,204,1), 0 0 16px rgba(222,216,204,0.9);
  }
    background: linear-gradient(to top, rgba(222,216,204,1) 0%, rgba(222,216,204,0.88) 45%, rgba(222,216,204,0) 80%) !important;
  }
  :root.light section[style*="background:#0e0e0e"],
  :root.light [style*="linear-gradient(160deg"] {
    background: var(--bg) !important;
  }
  :root.light section [style*="rgba(255,255,255,0.6)"] { color: var(--muted) !important; }
  :root.light section svg[stroke^="rgba(255"] { stroke: var(--muted); }
    /* Cartes de jeux */
  :root.light .card-info {
    --text: #100f0d;
    --muted: #26231f;
    --accent: #875200;
    background: linear-gradient(to top, rgba(222,216,204,0.95) 0%, rgba(222,216,204,0.7) 35%, rgba(222,216,204,0) 75%);
  }
  :root.light .card-still { filter: none; }
    /* Cartes Art */
      :root.light .art-card-info {
    background: none;
    isolation: isolate;
  }
  :root.light .art-card-info::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background: linear-gradient(to top, rgba(222,216,204,0.95) 0%, rgba(222,216,204,0.55) 30%, rgba(222,216,204,0) 65%);
    opacity: 0;
    transition: opacity 0.4s;
  }
  :root.light .art-card:hover .art-card-info::before { opacity: 1; }
  :root.light .art-card-title,
  :root.light .art-card-num {
    text-shadow: 0 0 6px rgba(222,216,204,1), 0 0 14px rgba(222,216,204,1);
  }
  :root.light .art-card .slide img,
  :root.light .art-card:hover .slide img { filter: none; }
  :root.light .art-card-info {
    --text: #100f0d;
    --muted: #26231f;
    --accent: #875200;
    background: linear-gradient(to top, rgba(222,216,204,0.95) 0%, rgba(222,216,204,0.55) 30%, rgba(222,216,204,0) 65%);
  }
  :root.light .art-card-num { color: var(--muted); }
  .nav-links { margin-left: auto; }
    /* Logos des logiciels */
  :root.light .card-logo {
    background: rgba(245,241,232,0.92);
    border-color: rgba(29,27,24,0.15);
  }
  :root.light .card-logo img[src*="logo_unreal"] { filter: invert(1); }
  :root.light .card-logo img[src*="logo_zbrush"] { filter: brightness(0.6); }

  /* Badge BIC 2026 */
  :root.light [style*="rgba(0,0,0,0.75)"] {
    --accent: #875200;
    background: rgba(245,241,232,0.94) !important;
  }
  .theme-btn {
    display: flex;
    margin-left: 24px;
    padding: 8px;
    background: none;
    border: 1px solid var(--border);
    border-radius: 8px;
    color: var(--accent);
    cursor: pointer;
  }
  @media (max-width: 900px) {
    .nav-burger { margin-left: auto; }
    .theme-btn { margin-left: 16px; }
  }

  /* Fondu de la page et glissement de l'icône */
  ::view-transition-old(root),
  ::view-transition-new(root) { animation-duration: 0.8s; }
  .theme-btn svg { view-transition-name: theme-icon; }
  ::view-transition-old(theme-icon) { animation: icon-out 0.8s ease both; }
  ::view-transition-new(theme-icon) { animation: icon-in 0.8s ease both; }
  @keyframes icon-out { to { transform: translateX(24px); opacity: 0; } }
  @keyframes icon-in { from { transform: translateX(-24px); opacity: 0; } }`;
  document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);

  let saved;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  document.documentElement.classList.toggle('light', saved === 'light');

  const init = () => {
    const nav = document.querySelector('nav');
    if (!nav) return;

    const icon = paths => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">${paths}</svg>`;
    const moon = icon('<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>');
    const sun = icon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>');

    const btn = document.createElement('button');
    btn.className = 'theme-btn';
    nav.appendChild(btn);

    const apply = light => {
      document.documentElement.classList.toggle('light', light);
      btn.innerHTML = light ? sun : moon;
      btn.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
    };
    apply(saved === 'light');

    btn.addEventListener('click', () => {
      const light = !document.documentElement.classList.contains('light');
      if (document.startViewTransition) document.startViewTransition(() => apply(light));
      else apply(light);
      try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch (e) {}
    });
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
