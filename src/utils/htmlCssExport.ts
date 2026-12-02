import {
  ATS_RULES,
  CREATIVITY_TOOLS,
  EMPLOYABILITY_PILLARS,
  INSTITUTIONS,
  INTERVIEW_QUESTIONS,
  MASTER_VISUALS,
  MICROPROJECT_CYCLE,
  MUNICIPAL_MANAGEMENTS,
  SCAMPER_CHALLENGES,
  SCAMPER_STEPS,
  SEMAFORO_ZONES,
  SIX_HATS,
  type CustomPage,
  type SiteContentState,
  type ThemeConfig,
} from '../data/diplomadoData';

const GOOGLE_FONTS_LINK =
  'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=DM+Sans:ital,wght@0,400;0,500;0,700;1,400&family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=JetBrains+Mono:wght@400;500;600&family=Manrope:wght@400;500;600;700&family=Outfit:wght@500;600;700&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Public+Sans:wght@400;500;600;700&display=swap';

function escapeHtml(value: string | undefined): string {
  if (!value) return '';
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export interface HtmlCssExportOptions {
  /** Maps `/src/assets/images/foo.jpg` -> `assets/images/foo.jpg` for local ZIP usage */
  useRelativeLocalImages?: boolean;
  /** Prepends origin to `/assets/aistudio/...` links so PDFs/infographics load when opened via file:// */
  aistudioOrigin?: string;
  /** Prefixes `/src/assets/...` and `/assets/...` (e.g. '..' when placed in /html-css/) */
  relativeAssetPrefix?: string;
}

function safeHref(url: string | undefined, opts?: HtmlCssExportOptions): string {
  if (!url) return '';
  let trimmed = url.trim();
  if (!trimmed) return '';

  if (opts?.useRelativeLocalImages && trimmed.startsWith('/src/assets/images/')) {
    trimmed = trimmed.replace(/^\/src\//, '');
  } else if (opts?.aistudioOrigin && trimmed.startsWith('/assets/aistudio/')) {
    trimmed = `${opts.aistudioOrigin.replace(/\/$/, '')}${trimmed}`;
  } else if (
    opts?.relativeAssetPrefix &&
    (trimmed.startsWith('/src/assets/') || trimmed.startsWith('/assets/'))
  ) {
    trimmed = `${opts.relativeAssetPrefix.replace(/\/$/, '')}${trimmed}`;
  }

  if (
    trimmed.startsWith('/') ||
    trimmed.startsWith('assets/') ||
    trimmed.startsWith('../') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('data:image/') ||
    trimmed.startsWith('data:video/') ||
    trimmed.startsWith('data:audio/') ||
    trimmed.startsWith('data:application/pdf')
  ) {
    return escapeHtml(trimmed);
  }
  return '';
}

export const LOCAL_IMAGES_TO_BUNDLE = [
  '/src/assets/images/hero_diplomado_creatividad_1796183232939.jpg',
  '/src/assets/images/modulo_raices_identidad_1796183234155.jpg',
  '/src/assets/images/modulo_liderazgo_comunicacion_1796183235906.jpg',
  '/src/assets/images/modulo_pensamiento_creativo_1796183235375.jpg',
  '/src/assets/images/modulo_ciudadania_ciudad_1796183236526.jpg',
  '/src/assets/images/modulo_microproyectos_impacto_1796183236458.jpg',
  '/src/assets/images/agradecimiento_alianzas_efci_1796192270037.jpg',
  '/src/assets/images/regenerated_image_1796241009999.png',
];

function getCustomPageFileName(page: CustomPage): string {
  const cleanSlug =
    page.slug
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-|-$/g, '') || page.id;
  return `${cleanSlug}.html`;
}

export function generateStylesCss(theme: ThemeConfig): string {
  return `/* EFCI Guatemala — Hoja de estilos HTML + CSS */
:root {
  --font-display: ${theme.headingFont};
  --font-sans: ${theme.bodyFont};
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
  --app-bg: ${theme.backgroundColor};
  --app-text: ${theme.textColor};
  --app-primary: ${theme.primaryColor};
  --app-accent: ${theme.accentColor};
  --border-soft: #e3dacf;
  --border-card: #dfd5c8;
  --surface: #ffffff;
  --surface-warm: #faf7f2;
  --muted: #524e48;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  font-family: var(--font-sans);
  background-color: var(--app-bg);
  color: var(--app-text);
  line-height: 1.6;
}

body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--app-bg);
  color: var(--app-text);
}

main {
  flex: 1;
}

h1, h2, h3, h4 {
  font-family: var(--font-display);
  margin: 0;
  line-height: 1.2;
}

p {
  margin: 0;
}

img {
  max-width: 100%;
  display: block;
}

a {
  color: inherit;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.25rem;
}

.eyebrow {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--app-accent);
}

.eyebrow-primary {
  color: var(--app-primary);
}

.section {
  padding: 3.5rem 0;
  border-bottom: 1px solid var(--border-soft);
}

.section-white {
  background-color: var(--surface);
}

.section-header {
  max-width: 46rem;
  margin-bottom: 2rem;
}

.section-title {
  margin-top: 0.5rem;
  font-size: clamp(1.65rem, 3vw, 2.35rem);
  font-weight: 700;
  letter-spacing: -0.02em;
}

.section-desc {
  margin-top: 0.75rem;
  font-size: 1rem;
  color: var(--muted);
}

/* Header & Navigation */
.site-header {
  position: sticky;
  top: 0;
  z-index: 40;
  background-color: rgba(250, 247, 242, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border-soft);
}

.header-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.9rem 1.25rem;
  border-color: #240f2a;
}

.brand-link {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  text-decoration: none;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.125rem;
}

.brand-badge {
  width: 2rem;
  height: 2rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: var(--app-primary);
  color: #ffffff;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 700;
}

.brand-logo-img {
  height: 2rem;
  max-width: 120px;
  object-fit: contain;
}

.main-nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.1rem;
}

.nav-link {
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--muted);
  padding: 0.25rem 0;
  border-bottom: 2px solid transparent;
  transition: color 0.15s ease, border-color 0.15s ease;
}

.nav-link:hover {
  color: var(--app-primary);
}

.nav-link.is-active {
  color: var(--app-primary);
  border-bottom-color: var(--app-primary);
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.68rem 1.15rem;
  border-radius: 0.6rem;
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid transparent;
  cursor: pointer;
  transition: opacity 0.15s ease;
}

.btn:hover {
  opacity: 0.92;
}

.btn-primary {
  background-color: var(--app-primary);
  color: #ffffff;
}

.btn-secondary {
  background-color: var(--surface);
  color: var(--app-text);
  border-color: var(--border-card);
}

/* Grids & Cards */
.grid-2 {
  display: grid;
  gap: 1.5rem;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
}

.grid-3 {
  display: grid;
  gap: 1.25rem;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
}

.grid-4 {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
}

.card {
  background-color: var(--surface);
  border: 1px solid var(--border-card);
  border-radius: 1rem;
  padding: 1.5rem;
}

.card-warm {
  background-color: var(--surface-warm);
}

/* Hero */
.hero-grid {
  display: grid;
  gap: 2.5rem;
  align-items: center;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
}

.hero-title {
  margin-top: 0.75rem;
  font-size: clamp(2.1rem, 4.5vw, 3.25rem);
  font-weight: 700;
  letter-spacing: -0.025em;
}

.hero-desc {
  margin-top: 1.1rem;
  font-size: 1.05rem;
  color: var(--muted);
}

.hero-actions {
  margin-top: 1.5rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.metrics-grid {
  margin-top: 2rem;
  display: grid;
  gap: 0.85rem;
  grid-template-columns: repeat(auto-fit, minmax(125px, 1fr));
}

.metric-box {
  background-color: var(--surface);
  border: 1px solid var(--border-card);
  border-radius: 0.75rem;
  padding: 0.9rem 1rem;
}

.metric-value {
  font-family: var(--font-display);
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--app-primary);
}

.metric-label {
  font-size: 0.78rem;
  color: var(--muted);
}

.media-frame {
  background-color: var(--surface);
  border: 1px solid var(--border-card);
  border-radius: 1.15rem;
  padding: 0.75rem;
}

.media-frame img {
  width: 100%;
  border-radius: 0.8rem;
  object-fit: cover;
}

.media-caption {
  margin-top: 0.65rem;
  padding: 0 0.35rem;
  font-size: 0.82rem;
  color: var(--muted);
  display: flex;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
}

/* Intro & Acknowledgment */
.intro-box {
  background-color: var(--surface-warm);
  border: 1px solid #eae2d6;
  border-radius: 1.15rem;
  padding: 2rem;
}

.intro-box h2 {
  margin-top: 0.5rem;
  font-size: clamp(1.45rem, 2.5vw, 2rem);
}

.intro-box p.body-text {
  margin-top: 0.85rem;
  color: var(--muted);
  max-width: 52rem;
}

.ack-gallery {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
}

.ack-figure {
  margin: 0;
  border: 1px solid var(--border-card);
  border-radius: 1rem;
  background-color: var(--surface-warm);
  padding: 0.5rem;
}

.ack-figure img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 0.75rem;
}

.ack-figure figcaption {
  padding: 0.55rem 0.4rem 0.25rem;
  font-size: 0.8rem;
  color: var(--muted);
}

.logos-strip {
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid #e7dfd3;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.logo-item {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  background-color: var(--surface-warm);
  border: 1px solid #efe8dd;
  border-radius: 0.75rem;
  padding: 0.6rem 0.9rem;
}

.logo-item img {
  height: 2.4rem;
  max-width: 130px;
  object-fit: contain;
}

/* Sessions & Modules */
.module-row {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1.15rem 0;
  border-bottom: 1px solid #e7dfd3;
}

.module-row:first-child {
  border-top: 1px solid #e7dfd3;
}

.module-thumb {
  width: 4.5rem;
  height: 3.75rem;
  border-radius: 0.6rem;
  object-fit: cover;
  border: 1px solid var(--border-soft);
  flex-shrink: 0;
}

.session-nav-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 2rem;
}

.session-jump {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.45rem 0.8rem;
  border-radius: 0.55rem;
  border: 1px solid var(--border-card);
  background-color: var(--surface);
  font-size: 0.8rem;
  font-weight: 600;
  text-decoration: none;
}

.session-jump:hover {
  border-color: var(--app-primary);
  color: var(--app-primary);
}

.session-card {
  background-color: var(--surface);
  border: 1px solid var(--border-card);
  border-radius: 1.15rem;
  padding: 1.75rem;
  margin-bottom: 1.75rem;
  scroll-margin-top: 5.5rem;
}

.session-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 1.1rem;
  border-bottom: 1px solid #eee6da;
}

.session-quote {
  margin: 1rem 0 0;
  padding: 0.9rem 1.1rem;
  border-left: 3px solid var(--app-accent);
  background-color: var(--surface-warm);
  border-radius: 0 0.65rem 0.65rem 0;
  font-style: italic;
}

.session-body-grid {
  margin-top: 1.35rem;
  display: grid;
  gap: 1.5rem;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
}

.concept-card {
  border: 1px solid #eae2d6;
  background-color: var(--surface-warm);
  border-radius: 0.85rem;
  padding: 1rem 1.15rem;
  margin-bottom: 0.85rem;
}

.concept-card h4 {
  font-size: 1rem;
  margin-bottom: 0.35rem;
}

.concept-card ul,
.dynamic-card ul {
  margin: 0.5rem 0 0;
  padding-left: 1.2rem;
  font-size: 0.9rem;
  color: #3f3b36;
}

.dynamic-card {
  border: 1px solid #d5e4e1;
  background-color: #f3f9f8;
  border-radius: 0.85rem;
  padding: 1rem 1.15rem;
  margin-top: 0.85rem;
}

.session-visuals {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.visual-box {
  border: 1px solid var(--border-card);
  background-color: var(--surface-warm);
  border-radius: 0.85rem;
  padding: 0.6rem;
}

.visual-box img {
  width: 100%;
  border-radius: 0.55rem;
}

.visual-box figcaption {
  margin-top: 0.45rem;
  font-size: 0.78rem;
  color: var(--muted);
}

/* Tables & Lists */
.clean-list {
  margin: 0.65rem 0 0;
  padding-left: 1.2rem;
  color: #3f3b36;
  font-size: 0.92rem;
}

.clean-list li + li {
  margin-top: 0.35rem;
}

.hat-swatch {
  display: inline-block;
  width: 0.9rem;
  height: 0.9rem;
  border-radius: 0.2rem;
  border: 1px solid rgba(0, 0, 0, 0.2);
  vertical-align: middle;
  margin-right: 0.45rem;
}

/* Footer */
.site-footer {
  background-color: var(--app-bg);
  border-top: 1px solid var(--border-soft);
  padding: 2.5rem 0;
}

.footer-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1.25rem;
}

.footer-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 1.1rem;
  font-size: 0.82rem;
}

.footer-nav a {
  text-decoration: none;
  color: var(--muted);
}

.footer-nav a:hover {
  text-decoration: underline;
}

.footer-bottom {
  margin-top: 1.5rem;
  padding-top: 1.15rem;
  border-top: 1px solid var(--border-soft);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.75rem;
  font-size: 0.8rem;
  color: var(--muted);
}

@media print {
  .site-header {
    position: static;
  }
  .btn,
  .session-nav-pills {
    display: none;
  }
}
`;
}

function renderHeaderAndNav(
  content: SiteContentState,
  activeFile: string,
  useSingleFileAnchors = false,
  opts?: HtmlCssExportOptions,
): string {
  const logoSrc = safeHref(content.brand.logoUrl, opts);
  const builtInNav = [
    { href: useSingleFileAnchors ? '#inicio' : 'index.html', label: 'Inicio', key: 'index.html' },
    { href: useSingleFileAnchors ? '#sesiones' : 'sesiones.html', label: 'Módulos y Sesiones', key: 'sesiones.html' },
    { href: useSingleFileAnchors ? '#caja-creativa' : 'caja-creativa.html', label: 'Caja Creativa', key: 'caja-creativa.html' },
    { href: useSingleFileAnchors ? '#gestion-municipal' : 'gestion-municipal.html', label: 'Gestión Municipal', key: 'gestion-municipal.html' },
    { href: useSingleFileAnchors ? '#empleo-prevencion' : 'empleo-prevencion.html', label: 'Empleo y Prevención', key: 'empleo-prevencion.html' },
  ];

  const customNav = content.customPages.map((page) => ({
    href: useSingleFileAnchors ? `#${page.id}` : getCustomPageFileName(page),
    label: page.navLabel,
    key: getCustomPageFileName(page),
  }));

  return `<header class="site-header">
  <div class="container header-inner">
    <a class="brand-link" href="${useSingleFileAnchors ? '#inicio' : 'index.html'}">
      ${
        logoSrc
          ? `<img class="brand-logo-img" src="${logoSrc}" alt="${escapeHtml(content.brand.name)}" referrerpolicy="no-referrer" />`
          : `<span class="brand-badge">EFCI</span>`
      }
      <span>${escapeHtml(content.brand.name)}</span>
    </a>

    <nav class="main-nav" aria-label="Navegación principal">
      ${[...builtInNav, ...customNav]
        .map(
          (item) =>
            `<a class="nav-link${activeFile === item.key ? ' is-active' : ''}" href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`,
        )
        .join('\n      ')}
    </nav>

    <a class="btn btn-primary" href="${useSingleFileAnchors ? '#sesiones' : 'sesiones.html'}">${escapeHtml(content.brand.ctaLabel)}</a>
  </div>
</header>`;
}

function renderFooter(
  content: SiteContentState,
  useSingleFileAnchors = false,
): string {
  const links = [
    { href: useSingleFileAnchors ? '#inicio' : 'index.html', label: 'Inicio' },
    { href: useSingleFileAnchors ? '#sesiones' : 'sesiones.html', label: 'Módulos y Sesiones' },
    { href: useSingleFileAnchors ? '#caja-creativa' : 'caja-creativa.html', label: 'Caja Creativa' },
    { href: useSingleFileAnchors ? '#gestion-municipal' : 'gestion-municipal.html', label: 'Gestión Municipal' },
    { href: useSingleFileAnchors ? '#empleo-prevencion' : 'empleo-prevencion.html', label: 'Empleo y Prevención' },
    ...content.customPages.map((page) => ({
      href: useSingleFileAnchors ? `#${page.id}` : getCustomPageFileName(page),
      label: page.navLabel,
    })),
  ];

  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-top">
      <div>
        <p style="font-family: var(--font-display); font-weight: 700;">${escapeHtml(content.footer.title)}</p>
        <p style="margin-top: 0.25rem; font-size: 0.82rem; color: var(--muted);">${escapeHtml(content.footer.subtitle)}</p>
      </div>
      <nav class="footer-nav" aria-label="Pie de página">
        ${links.map((l) => `<a href="${escapeHtml(l.href)}">${escapeHtml(l.label)}</a>`).join('\n        ')}
      </nav>
    </div>
    <div class="footer-bottom">
      <p><strong>${escapeHtml(content.footer.copyright)}</strong></p>
      <p style="font-family: var(--font-mono); text-transform: uppercase;">EFCI Guatemala</p>
    </div>
  </div>
</footer>`;
}

function wrapDocument(
  title: string,
  description: string,
  headerHtml: string,
  bodyHtml: string,
  footerHtml: string,
  inlineCss?: string,
): string {
  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="${GOOGLE_FONTS_LINK}" rel="stylesheet" />
  ${
    inlineCss
      ? `<style>\n${inlineCss}\n  </style>`
      : `<link rel="stylesheet" href="styles.css" />`
  }
</head>
<body>
${headerHtml}
<main>
${bodyHtml}
</main>
${footerHtml}
</body>
</html>
`;
}

function renderHomeBody(
  content: SiteContentState,
  useSingleFileAnchors = false,
  opts?: HtmlCssExportOptions,
): string {
  const { hero, intro, acknowledgment, partnerLogos } = content;
  const validLogos = partnerLogos.filter((l) => Boolean(safeHref(l.imageUrl, opts)));
  const totalSessions = content.sessions.length;

  return `<section id="inicio" class="section">
  <div class="container hero-grid">
    <div>
      <p class="eyebrow">${escapeHtml(hero.eyebrow)}</p>
      <h1 class="hero-title">${escapeHtml(hero.title)}</h1>
      <p class="hero-desc">${escapeHtml(hero.description)}</p>

      <div class="hero-actions">
        <a class="btn btn-primary" href="${useSingleFileAnchors ? '#sesiones' : 'sesiones.html'}">${escapeHtml(hero.primaryCtaLabel)}</a>
        <a class="btn btn-secondary" href="${useSingleFileAnchors ? '#caja-creativa' : 'caja-creativa.html'}">${escapeHtml(hero.secondaryCtaLabel)}</a>
      </div>

      <div class="metrics-grid">
        ${hero.metrics
          .map(
            (m) => `<div class="metric-box">
          <div class="metric-value">${escapeHtml(m.value)}</div>
          <div class="metric-label">${escapeHtml(m.label)}</div>
        </div>`,
          )
          .join('\n        ')}
      </div>
    </div>

    <div class="media-frame">
      <img src="${safeHref(hero.imageUrl, opts)}" alt="${escapeHtml(hero.imageCaption)}" referrerpolicy="no-referrer" />
      <div class="media-caption">
        <span>${escapeHtml(hero.imageCaption)}</span>
        <strong style="font-family: var(--font-mono); color: var(--app-primary);">${escapeHtml(hero.imageTag)}</strong>
      </div>
    </div>
  </div>
</section>

<section class="section section-white" aria-label="Introducción al diplomado">
  <div class="container">
    <div class="intro-box">
      <p class="eyebrow">${escapeHtml(intro.eyebrow)}</p>
      <h2>${escapeHtml(intro.title)}</h2>
      <p class="body-text">${escapeHtml(intro.body)}</p>
    </div>
  </div>
</section>

<section class="section section-white" aria-label="Agradecimiento al respaldo institucional y alianzas">
  <div class="container">
    <div class="grid-2" style="align-items: center;">
      <div>
        <p class="eyebrow">${escapeHtml(acknowledgment.eyebrow)}</p>
        <h2 class="section-title">${escapeHtml(acknowledgment.title)}</h2>
        <p class="section-desc">${escapeHtml(acknowledgment.message)}</p>
      </div>
      <div class="ack-gallery">
        ${
          safeHref(acknowledgment.primaryImageUrl, opts)
            ? `<figure class="ack-figure">
          <img src="${safeHref(acknowledgment.primaryImageUrl, opts)}" alt="${escapeHtml(acknowledgment.primaryImageCaption)}" referrerpolicy="no-referrer" />
          <figcaption>${escapeHtml(acknowledgment.primaryImageCaption)}</figcaption>
        </figure>`
            : ''
        }
        ${
          safeHref(acknowledgment.secondaryImageUrl, opts)
            ? `<figure class="ack-figure">
          <img src="${safeHref(acknowledgment.secondaryImageUrl, opts)}" alt="${escapeHtml(acknowledgment.secondaryImageCaption)}" referrerpolicy="no-referrer" />
          <figcaption>${escapeHtml(acknowledgment.secondaryImageCaption)}</figcaption>
        </figure>`
            : ''
        }
      </div>
    </div>

    ${
      validLogos.length > 0
        ? `<div class="logos-strip">
      ${validLogos
        .map(
          (logo) => `<div class="logo-item">
        <img src="${safeHref(logo.imageUrl, opts)}" alt="${escapeHtml(logo.name)}" referrerpolicy="no-referrer" />
        <div>
          <strong style="font-size: 0.85rem;">${escapeHtml(logo.name)}</strong>
          ${logo.role ? `<div style="font-size: 0.75rem; color: var(--muted);">${escapeHtml(logo.role)}</div>` : ''}
        </div>
      </div>`,
        )
        .join('\n      ')}
    </div>`
        : ''
    }
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-header">
      <p class="eyebrow">Secciones del Diplomado</p>
      <h2 class="section-title">Explora cada área temática en su propia página</h2>
    </div>
    <div class="grid-2">
      <article class="card">
        <p class="eyebrow">Página 01</p>
        <h3 style="margin-top: 0.5rem; font-size: 1.25rem;">Módulos y Sesiones</h3>
        <p class="section-desc">Arquitectura de los ${content.modules.length} módulos, mapa mental global y las ${totalSessions} sesiones con sus infografías, dinámicas vivenciales y recursos.</p>
        <div style="margin-top: 1rem;">
          <a class="btn btn-primary" href="${useSingleFileAnchors ? '#sesiones' : 'sesiones.html'}">Abrir Módulos y Sesiones</a>
        </div>
      </article>
      <article class="card">
        <p class="eyebrow">Página 02</p>
        <h3 style="margin-top: 0.5rem; font-size: 1.25rem;">Caja Creativa</h3>
        <p class="section-desc">Seis Sombreros para Pensar, matriz SCAMPER y las 10 herramientas creativas del Manual de Facilitación.</p>
        <div style="margin-top: 1rem;">
          <a class="btn btn-primary" href="${useSingleFileAnchors ? '#caja-creativa' : 'caja-creativa.html'}">Abrir Caja Creativa</a>
        </div>
      </article>
      <article class="card">
        <p class="eyebrow">Página 03</p>
        <h3 style="margin-top: 0.5rem; font-size: 1.25rem;">Gestión Municipal y Microproyectos</h3>
        <p class="section-desc">Las 5 Gerencias de la Municipalidad de Guatemala, ciclo de microproyectos en 5 pasos y directorio nacional de instituciones.</p>
        <div style="margin-top: 1rem;">
          <a class="btn btn-primary" href="${useSingleFileAnchors ? '#gestion-municipal' : 'gestion-municipal.html'}">Abrir Gestión Municipal</a>
        </div>
      </article>
      <article class="card">
        <p class="eyebrow">Página 04</p>
        <h3 style="margin-top: 0.5rem; font-size: 1.25rem;">Empleo y Prevención</h3>
        <p class="section-desc">Pilares de empleabilidad, reglas ATS para CV, guía de respiración 4-4-4-4 y El Semáforo del Riesgo.</p>
        <div style="margin-top: 1rem;">
          <a class="btn btn-primary" href="${useSingleFileAnchors ? '#empleo-prevencion' : 'empleo-prevencion.html'}">Abrir Empleo y Prevención</a>
        </div>
      </article>
    </div>
  </div>
</section>`;
}

function renderSessionsBody(
  content: SiteContentState,
  opts?: HtmlCssExportOptions,
): string {
  return `<section id="sesiones" class="section section-white">
  <div class="container">
    <div class="section-header">
      <p class="eyebrow">${escapeHtml(content.programMap.eyebrow)}</p>
      <h1 class="section-title">${escapeHtml(content.programMap.title)}</h1>
      <p class="section-desc">${escapeHtml(content.programMap.description)}</p>
    </div>

    <div class="grid-2" style="align-items: start;">
      <div>
        ${content.modules
          .map((mod) => {
            const nums = content.sessions
              .filter((s) => s.moduleId === mod.id)
              .map((s) => String(s.number).padStart(2, '0'))
              .join(', ');
            return `<div class="module-row">
          <img class="module-thumb" src="${safeHref(mod.illustration, opts)}" alt="${escapeHtml(mod.title)}" referrerpolicy="no-referrer" />
          <div>
            <p class="eyebrow eyebrow-primary">${escapeHtml(mod.code)} · Sesiones ${escapeHtml(nums || '—')}</p>
            <h3 style="margin-top: 0.25rem; font-size: 1.1rem;">${escapeHtml(mod.title)}</h3>
            <p style="margin-top: 0.3rem; font-size: 0.9rem; color: var(--muted);">${escapeHtml(mod.description)}</p>
          </div>
        </div>`;
          })
          .join('\n        ')}
      </div>

      <div class="grid-2" style="grid-template-columns: 1fr;">
        <figure class="ack-figure">
          <img src="${safeHref(MASTER_VISUALS.rutaFormativa, opts)}" alt="Ruta Formativa EFCI" style="aspect-ratio: auto;" referrerpolicy="no-referrer" />
          <figcaption>Ruta Formativa EFCI — Índice General de Aprendizaje</figcaption>
        </figure>
        <figure class="ack-figure">
          <img src="${safeHref(MASTER_VISUALS.mindMap, opts)}" alt="Mapa Mental Global EFCI" style="aspect-ratio: auto;" referrerpolicy="no-referrer" />
          <figcaption>Mapa Mental Integral del Diplomado EFCI Guatemala</figcaption>
        </figure>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-header">
      <p class="eyebrow eyebrow-primary">${escapeHtml(content.sessionsSection.eyebrow)}</p>
      <h2 class="section-title">${escapeHtml(content.sessionsSection.title)}</h2>
      <p class="section-desc">${escapeHtml(content.sessionsSection.description)}</p>
    </div>

    <nav class="session-nav-pills" aria-label="Índice rápido de sesiones">
      ${content.sessions
        .map(
          (s) =>
            `<a class="session-jump" href="#${escapeHtml(s.id)}">S${String(s.number).padStart(2, '0')} · ${escapeHtml(s.title)}</a>`,
        )
        .join('\n      ')}
    </nav>

    ${content.sessions
      .map((s) => {
        const mod = content.modules.find((m) => m.id === s.moduleId);
        const pdf = safeHref(s.pdfUrl, opts);
        const video = safeHref(s.videoUrl, opts);
        return `<article id="${escapeHtml(s.id)}" class="session-card">
      <div class="session-header">
        <div>
          <p class="eyebrow eyebrow-primary">${escapeHtml(mod?.code ?? `Módulo ${s.moduleId}`)} · Sesión ${String(s.number).padStart(2, '0')} · ${escapeHtml(s.spiritFocus)}</p>
          <h3 style="margin-top: 0.35rem; font-size: 1.45rem;">${escapeHtml(s.title)}</h3>
          <p style="margin-top: 0.2rem; color: var(--muted); font-size: 0.95rem;">${escapeHtml(s.subtitle)}</p>
        </div>
        ${
          pdf
            ? `<a class="btn btn-secondary" href="${pdf}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.pdfLabel || 'Descargar PDF')}</a>`
            : ''
        }
      </div>

      <p style="margin-top: 1rem;">${escapeHtml(s.summary)}</p>
      ${s.quote ? `<blockquote class="session-quote">“${escapeHtml(s.quote)}”</blockquote>` : ''}

      <div class="session-body-grid">
        <div>
          ${s.concepts
            .map(
              (c) => `<div class="concept-card">
            <h4>${escapeHtml(c.title)}</h4>
            <p style="font-size: 0.9rem; color: var(--muted);">${escapeHtml(c.description)}</p>
            ${
              c.items && c.items.length > 0
                ? `<ul>${c.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`
                : ''
            }
          </div>`,
            )
            .join('\n          ')}

          ${s.dynamics
            .map(
              (d) => `<div class="dynamic-card">
            <p class="eyebrow eyebrow-primary">Dinámica Vivencial</p>
            <h4 style="margin-top: 0.25rem; font-size: 1rem;">${escapeHtml(d.name)}</h4>
            <p style="margin-top: 0.25rem; font-size: 0.88rem; color: var(--muted);">${escapeHtml(d.purpose)}</p>
            <ul>${d.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ul>
          </div>`,
            )
            .join('\n          ')}
        </div>

        <div class="session-visuals">
          ${
            safeHref(s.infographic, opts)
              ? `<figure class="visual-box" style="margin: 0;">
            <img src="${safeHref(s.infographic, opts)}" alt="${escapeHtml(s.infographicTitle)}" referrerpolicy="no-referrer" />
            <figcaption>${escapeHtml(s.infographicTitle)}</figcaption>
          </figure>`
              : ''
          }
          ${
            safeHref(s.secondaryInfographic, opts)
              ? `<figure class="visual-box" style="margin: 0;">
            <img src="${safeHref(s.secondaryInfographic, opts)}" alt="${escapeHtml(s.secondaryInfographicTitle)}" referrerpolicy="no-referrer" />
            <figcaption>${escapeHtml(s.secondaryInfographicTitle)}</figcaption>
          </figure>`
              : ''
          }
          ${
            safeHref(s.illustration, opts)
              ? `<figure class="visual-box" style="margin: 0;">
            <img src="${safeHref(s.illustration, opts)}" alt="${escapeHtml(s.illustrationCaption)}" referrerpolicy="no-referrer" />
            <figcaption>${escapeHtml(s.illustrationCaption)}</figcaption>
          </figure>`
              : ''
          }
          ${
            video
              ? `<div class="visual-box">
            <p style="font-size: 0.82rem; font-weight: 600; margin-bottom: 0.4rem;">Video de la sesión</p>
            ${
              video.endsWith('.mp4') || video.startsWith('data:video/')
                ? `<video controls style="width: 100%; border-radius: 0.5rem;" src="${video}"></video>`
                : `<a class="btn btn-secondary" href="${video}" target="_blank" rel="noopener noreferrer">Ver video externo</a>`
            }
          </div>`
              : ''
          }
        </div>
      </div>
    </article>`;
      })
      .join('\n    ')}
  </div>
</section>`;
}

function renderCreativityBody(): string {
  return `<section id="caja-creativa" class="section section-white">
  <div class="container">
    <div class="section-header">
      <p class="eyebrow">Caja de Herramientas Creativas</p>
      <h1 class="section-title">Seis Sombreros para Pensar (Edward de Bono)</h1>
      <p class="section-desc">Metodología de pensamiento paralelo para ordenar reuniones comunitarias sin confrontaciones personales.</p>
    </div>

    <div class="grid-3">
      ${SIX_HATS.map(
        (hat) => `<article class="card">
        <h3 style="font-size: 1.1rem;">
          <span class="hat-swatch" style="background-color: ${escapeHtml(hat.colorHex)};"></span>
          ${escapeHtml(hat.name)}
        </h3>
        <p class="eyebrow eyebrow-primary" style="margin-top: 0.4rem;">${escapeHtml(hat.focus)}</p>
        <p style="margin-top: 0.5rem; font-size: 0.9rem; color: var(--muted);">${escapeHtml(hat.attitude)}</p>
        <ul class="clean-list">
          ${hat.guidingQuestions.map((q) => `<li>${escapeHtml(q)}</li>`).join('')}
        </ul>
        <p style="margin-top: 0.75rem; font-size: 0.85rem; font-style: italic; background: var(--surface-warm); padding: 0.65rem; border-radius: 0.5rem;">“${escapeHtml(hat.examplePhrase)}”</p>
      </article>`,
      ).join('\n      ')}
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-header">
      <p class="eyebrow">Ideación SCAMPER</p>
      <h2 class="section-title">7 Verbos para Innovar Iniciativas Comunitarias</h2>
      <p class="section-desc">Ejemplos aplicados a talleres de oficios, ferias de emprendedoras y recuperación de parques vecinales.</p>
    </div>

    <div class="grid-2">
      ${SCAMPER_STEPS.map(
        (step) => `<article class="card">
        <p class="eyebrow">${escapeHtml(step.letter)} · ${escapeHtml(step.verb)}</p>
        <h3 style="margin-top: 0.35rem; font-size: 1.05rem;">${escapeHtml(step.question)}</h3>
        <ul class="clean-list">
          ${SCAMPER_CHALLENGES.map(
            (ch) =>
              `<li><strong>${escapeHtml(ch.label)}:</strong> ${escapeHtml(step.examples[ch.id] ?? '')}</li>`,
          ).join('')}
        </ul>
      </article>`,
      ).join('\n      ')}
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="section-header">
      <p class="eyebrow eyebrow-primary">Manual de Facilitación Vol. 2</p>
      <h2 class="section-title">10 Herramientas Fundamentales de Creatividad</h2>
    </div>

    <div class="grid-2">
      ${CREATIVITY_TOOLS.map(
        (tool) => `<article class="card card-warm">
        <p class="eyebrow">${escapeHtml(tool.number)} · ${escapeHtml(tool.phase)} · ${escapeHtml(tool.authorOrOrigin)}</p>
        <h3 style="margin-top: 0.35rem; font-size: 1.15rem;">${escapeHtml(tool.name)}</h3>
        <p style="margin-top: 0.45rem; font-size: 0.92rem; color: var(--muted);">${escapeHtml(tool.summary)}</p>
        <p style="margin-top: 0.65rem; font-size: 0.88rem;"><strong>Cómo aplicarla:</strong> ${escapeHtml(tool.howToApply)}</p>
      </article>`,
      ).join('\n      ')}
    </div>
  </div>
</section>`;
}

function renderMunicipalBody(opts?: HtmlCssExportOptions): string {
  return `<section id="gestion-municipal" class="section section-white">
  <div class="container">
    <div class="section-header">
      <p class="eyebrow">Articulación Institucional</p>
      <h1 class="section-title">Las 5 Gerencias de la Municipalidad de Guatemala</h1>
      <p class="section-desc">Competencias, dependencias clave y canales de gestión ciudadana presentados en el Diplomado EFCI.</p>
    </div>

    <div class="grid-2">
      ${MUNICIPAL_MANAGEMENTS.map(
        (gm) => `<article class="card">
        <p class="eyebrow eyebrow-primary">${escapeHtml(gm.leader)}</p>
        <h2 style="margin-top: 0.35rem; font-size: 1.25rem;">${escapeHtml(gm.name)}</h2>
        <p style="margin-top: 0.5rem; font-size: 0.92rem; color: var(--muted);">${escapeHtml(gm.mandate)}</p>
        <ul class="clean-list">
          ${gm.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
        </ul>
        <p style="margin-top: 0.75rem; font-size: 0.84rem;"><strong>Canal ciudadano:</strong> ${escapeHtml(gm.citizenChannel)}</p>
        <div style="margin-top: 0.85rem;">
          <a class="btn btn-secondary" href="${safeHref(gm.pdfUrl, opts)}" target="_blank" rel="noopener noreferrer">Abrir guía oficial (PDF)</a>
        </div>
      </article>`,
      ).join('\n      ')}
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-header">
      <p class="eyebrow">Acción Comunitaria</p>
      <h2 class="section-title">Ciclo de Microproyectos en 5 Pasos</h2>
    </div>
    <div class="grid-3">
      ${MICROPROJECT_CYCLE.map(
        (step) => `<article class="card">
        <p class="eyebrow">Paso ${escapeHtml(step.step)}</p>
        <h3 style="margin-top: 0.35rem; font-size: 1.1rem;">${escapeHtml(step.title)}</h3>
        <p style="margin-top: 0.45rem; font-size: 0.9rem; color: var(--muted);">${escapeHtml(step.detail)}</p>
      </article>`,
      ).join('\n      ')}
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="section-header">
      <p class="eyebrow eyebrow-primary">Directorio de Alianzas</p>
      <h2 class="section-title">Instituciones y Redes de Apoyo en Guatemala</h2>
    </div>
    <div class="grid-3">
      ${INSTITUTIONS.map(
        (inst) => `<article class="card card-warm">
        <p class="eyebrow">${escapeHtml(inst.category)} · ${escapeHtml(inst.acronym)}</p>
        <h3 style="margin-top: 0.35rem; font-size: 1.05rem;">${escapeHtml(inst.name)}</h3>
        <p style="margin-top: 0.4rem; font-size: 0.88rem; color: var(--muted);">${escapeHtml(inst.focus)}</p>
        <p style="margin-top: 0.55rem; font-size: 0.8rem; font-family: var(--font-mono); color: var(--app-primary);">${escapeHtml(inst.contact)}</p>
      </article>`,
      ).join('\n      ')}
    </div>
  </div>
</section>`;
}

function renderEmployabilityBody(): string {
  return `<section id="empleo-prevencion" class="section section-white">
  <div class="container">
    <div class="section-header">
      <p class="eyebrow">Autonomía Económica</p>
      <h1 class="section-title">Empleabilidad, CV ATS y Respiración 4-4-4-4</h1>
      <p class="section-desc">Estrategias prácticas para proyectar tu perfil profesional con claridad y serenidad.</p>
    </div>

    <div class="grid-4">
      ${EMPLOYABILITY_PILLARS.map(
        (p) => `<article class="card card-warm">
        <h3 style="color: var(--app-primary); font-size: 1.15rem;">${escapeHtml(p.title)}</h3>
        <p style="margin-top: 0.45rem; font-size: 0.9rem; color: var(--muted);">${escapeHtml(p.detail)}</p>
      </article>`,
      ).join('\n      ')}
    </div>

    <div class="grid-2" style="margin-top: 1.5rem;">
      <article class="card">
        <h2 style="font-size: 1.2rem;">Reglas Clave de Optimización ATS</h2>
        <ul class="clean-list">
          ${ATS_RULES.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
        </ul>
      </article>

      <article class="card">
        <h2 style="font-size: 1.2rem;">Preguntas Frecuentes de Entrevista y Respiración 4-4-4-4</h2>
        <p style="margin-top: 0.45rem; font-size: 0.88rem; color: var(--muted);">Antes de responder o presentar tu Pitch de 30s, realiza 2 ciclos de respiración cuadrada: 4s inhalar · 4s sostener · 4s exhalar · 4s pausa.</p>
        <ul class="clean-list">
          ${INTERVIEW_QUESTIONS.map(
            (iq) => `<li><strong>${escapeHtml(iq.q)}:</strong> ${escapeHtml(iq.tip)}</li>`,
          ).join('')}
        </ul>
      </article>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-header">
      <p class="eyebrow">Cuidado y Prevención</p>
      <h2 class="section-title">El Semáforo del Riesgo (RdR)</h2>
      <p class="section-desc">Instrumento para identificar relaciones saludables, señales tempranas de alerta y rutas de protección inmediata.</p>
    </div>

    <div class="grid-3">
      ${SEMAFORO_ZONES.map(
        (zone) => `<article class="card" style="background-color: ${escapeHtml(zone.bgTintHex)}; border-color: ${escapeHtml(zone.colorHex)};">
        <p class="eyebrow" style="color: ${escapeHtml(zone.colorHex)};">${escapeHtml(zone.statusTag)}</p>
        <h3 style="margin-top: 0.35rem; font-size: 1.3rem;">${escapeHtml(zone.label)}</h3>
        <p style="margin-top: 0.35rem; font-size: 0.9rem; color: var(--muted);">${escapeHtml(zone.subtitle)}</p>
        <ul class="clean-list">
          ${zone.pillars.map((pl) => `<li><strong>${escapeHtml(pl.title)}:</strong> ${escapeHtml(pl.detail)}</li>`).join('')}
        </ul>
        <p style="margin-top: 0.85rem; font-size: 0.86rem;"><strong>Acción recomendada:</strong> ${escapeHtml(zone.actionStep)}</p>
      </article>`,
      ).join('\n      ')}
    </div>
  </div>
</section>`;
}

function renderCustomPageBody(
  page: CustomPage,
  opts?: HtmlCssExportOptions,
): string {
  const cover = safeHref(page.coverImageUrl, opts);
  return `<section id="${escapeHtml(page.id)}" class="section section-white">
  <div class="container">
    <div class="section-header">
      <p class="eyebrow">${escapeHtml(page.eyebrow)}</p>
      <h1 class="section-title">${escapeHtml(page.title)}</h1>
      ${page.subtitle ? `<p class="section-desc">${escapeHtml(page.subtitle)}</p>` : ''}
    </div>

    ${
      cover
        ? `<div class="media-frame" style="margin-bottom: 1.5rem;"><img src="${cover}" alt="${escapeHtml(page.title)}" referrerpolicy="no-referrer" /></div>`
        : ''
    }

    <div class="grid-2">
      ${page.blocks
        .map((blk) => {
          const media = safeHref(blk.mediaUrl, opts);
          return `<article class="card">
        <h2 style="font-size: 1.2rem;">${escapeHtml(blk.title)}</h2>
        ${blk.body ? `<p style="margin-top: 0.5rem; color: var(--muted);">${escapeHtml(blk.body)}</p>` : ''}
        ${
          blk.stats && blk.stats.length > 0
            ? `<div class="metrics-grid">${blk.stats
                .map(
                  (st) =>
                    `<div class="metric-box"><div class="metric-value">${escapeHtml(st.value)}</div><div class="metric-label">${escapeHtml(st.label)}</div></div>`,
                )
                .join('')}</div>`
            : ''
        }
        ${
          blk.items && blk.items.length > 0
            ? `<ul class="clean-list">${blk.items.map((it) => `<li>${escapeHtml(it)}</li>`).join('')}</ul>`
            : ''
        }
        ${
          media && blk.mediaType === 'image'
            ? `<img src="${media}" alt="${escapeHtml(blk.mediaCaption || blk.title)}" style="margin-top: 0.85rem; border-radius: 0.65rem;" referrerpolicy="no-referrer" />`
            : ''
        }
        ${
          media && blk.mediaType === 'pdf'
            ? `<div style="margin-top: 0.85rem;"><a class="btn btn-secondary" href="${media}" target="_blank" rel="noopener noreferrer">Abrir PDF</a></div>`
            : ''
        }
      </article>`;
        })
        .join('\n      ')}
    </div>
  </div>
</section>`;
}

export function generateHtmlCssBundle(
  content: SiteContentState,
  opts?: HtmlCssExportOptions,
): Record<string, string> {
  const stylesCss = generateStylesCss(content.theme);
  const footer = renderFooter(content, false);
  const files: Record<string, string> = {
    'styles.css': stylesCss,
    'index.html': wrapDocument(
      `${content.brand.name} — Inicio`,
      content.hero.description,
      renderHeaderAndNav(content, 'index.html', false, opts),
      renderHomeBody(content, false, opts),
      footer,
    ),
    'sesiones.html': wrapDocument(
      `${content.brand.name} — Módulos y Sesiones`,
      content.sessionsSection.description,
      renderHeaderAndNav(content, 'sesiones.html', false, opts),
      renderSessionsBody(content, opts),
      footer,
    ),
    'caja-creativa.html': wrapDocument(
      `${content.brand.name} — Caja Creativa`,
      'Seis Sombreros, SCAMPER y herramientas de creatividad.',
      renderHeaderAndNav(content, 'caja-creativa.html', false, opts),
      renderCreativityBody(),
      footer,
    ),
    'gestion-municipal.html': wrapDocument(
      `${content.brand.name} — Gestión Municipal`,
      'Gerencias municipales, ciclo de microproyectos y directorio institucional.',
      renderHeaderAndNav(content, 'gestion-municipal.html', false, opts),
      renderMunicipalBody(opts),
      footer,
    ),
    'empleo-prevencion.html': wrapDocument(
      `${content.brand.name} — Empleo y Prevención`,
      'Pilares de empleabilidad, reglas ATS y Semáforo del Riesgo.',
      renderHeaderAndNav(content, 'empleo-prevencion.html', false, opts),
      renderEmployabilityBody(),
      footer,
    ),
  };

  for (const page of content.customPages) {
    const fileName = getCustomPageFileName(page);
    files[fileName] = wrapDocument(
      `${content.brand.name} — ${page.title}`,
      page.subtitle || page.title,
      renderHeaderAndNav(content, fileName, false, opts),
      renderCustomPageBody(page, opts),
      footer,
    );
  }

  const singleFileBody = [
    renderHomeBody(content, true, opts),
    renderSessionsBody(content, opts),
    renderCreativityBody(),
    renderMunicipalBody(opts),
    renderEmployabilityBody(),
    ...content.customPages.map((p) => renderCustomPageBody(p, opts)),
  ].join('\n\n');

  files['diplomado-completo.html'] = wrapDocument(
    `${content.brand.name} — Versión HTML y CSS Completa`,
    content.hero.description,
    renderHeaderAndNav(content, 'index.html', true, opts),
    singleFileBody,
    renderFooter(content, true),
    stylesCss,
  );

  return files;
}
