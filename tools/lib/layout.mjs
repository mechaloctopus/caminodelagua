import { esc, rel } from "./util.mjs";
import { emblem, icon } from "./art.mjs";

const NAV = ["about", "work", "gatherings", "gallery", "contact"];

const UI = {
  es: {
    skip: "Saltar al contenido",
    primary: "Navegación principal",
    secondary: "Navegación secundaria",
    menu: "Menú",
    close: "Cerrar",
    themeToDark: "Activar modo oscuro",
    themeToLight: "Activar modo claro",
    otherLang: "English",
    otherLangLabel: "Read this page in English",
    tagline: "Conectando la sabiduría ancestral, las culturas vivas y las aguas que nos unen.",
    explore: "Explorar",
    path: "El camino",
    connect: "Contacto",
    noTracking: "Este sitio no usa cookies ni rastreadores.",
    home: "Inicio",
  },
  en: {
    skip: "Skip to content",
    primary: "Main navigation",
    secondary: "Secondary navigation",
    menu: "Menu",
    close: "Close",
    themeToDark: "Switch to dark mode",
    themeToLight: "Switch to light mode",
    otherLang: "Español",
    otherLangLabel: "Leer esta página en español",
    tagline: "Connecting ancestral wisdom, living cultures and the waters that unite us.",
    explore: "Explore",
    path: "The path",
    connect: "Contact",
    noTracking: "This site uses no cookies or trackers.",
    home: "Home",
  },
};

export function layout(c, main) {
  const { lang, route, site } = c;
  const ui = UI[lang];
  const other = lang === "es" ? "en" : "es";
  const here = route.path[lang];
  const otherHref = rel(here, route.path[other]);
  const title = route.key === "home" ? `${site.name} — ${route.title[lang]}` : `${route.title[lang]} · ${site.shortName}`;
  const desc = route.description?.[lang] || "";
  const abs = (p) => (site.siteUrl ? site.siteUrl.replace(/\/$/, "") + "/" + p : "");
  const navItems = NAV.filter((k) => c.routes[k] && !c.routes[k].hidden);

  const navLink = (k) => {
    const r = c.routes[k];
    const current = route.section === k ? (route.key === k ? ' aria-current="page"' : ' aria-current="true"') : "";
    return `<li><a href="${c.link(k)}"${current}>${esc(r.navLabel?.[lang] || r.title[lang])}</a></li>`;
  };
  const footLink = (k) => c.routes[k] && !c.routes[k].hidden ? `<li><a href="${c.link(k)}">${esc(c.routes[k].navLabel?.[lang] || c.routes[k].title[lang])}</a></li>` : "";

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#f5efe4" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#161412" media="(prefers-color-scheme: dark)">
${route.noindex || c.drafts ? '<meta name="robots" content="noindex">\n' : ""}<link rel="icon" href="${c.asset("images/brand/favicon.svg")}" type="image/svg+xml">
<link rel="icon" href="${c.asset("images/brand/favicon-32.png")}" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${c.asset("images/brand/apple-touch-icon.png")}">
<link rel="preload" href="${c.asset("fonts/cormorant-garamond-latin-wght-normal.woff2")}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${c.asset("fonts/source-sans-3-latin-wght-normal.woff2")}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${c.asset(`css/site.css?v=${c.version}`)}">
<script src="${c.asset(`js/theme-init.js?v=${c.version}`)}"></script>
<script type="module" src="${c.asset(`js/main.js?v=${c.version}`)}"></script>
${site.siteUrl ? `<link rel="canonical" href="${abs(here)}">
<link rel="alternate" hreflang="${lang}" href="${abs(here)}">
<link rel="alternate" hreflang="${other}" href="${abs(route.path[other])}">
<link rel="alternate" hreflang="x-default" href="${abs(route.path.es)}">
` : ""}<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(route.title[lang])}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:locale" content="${lang === "es" ? "es_MX" : "en_US"}">
${site.siteUrl ? `<meta property="og:url" content="${abs(here)}">
<meta property="og:image" content="${abs(route.ogImage || "assets/images/brand/og-default.png")}">
<meta name="twitter:card" content="summary_large_image">
` : ""}</head>
<body class="page-${esc(route.key.replace(/[:]/g, "-"))}" data-lang="${lang}">
<a class="skip-link" href="#main">${ui.skip}</a>
<header class="site-header" data-header>
  <div class="container container--wide header-inner">
    <a class="brand" href="${c.link("home")}"${route.key === "home" ? ' aria-current="page"' : ""}>
      ${emblem("brand-mark")}
      <span class="brand-name">Camino del Agua<small>A.C.</small></span>
    </a>
    <nav class="primary-nav" id="primary-nav" aria-label="${ui.primary}" data-nav>
      <ul>${navItems.map(navLink).join("")}</ul>
    </nav>
    <div class="header-tools">
      <a class="lang-switch" href="${otherHref}" hreflang="${other}" lang="${other}" data-lang-switch><span class="visually-hidden">${ui.otherLangLabel}</span><span aria-hidden="true">${other.toUpperCase()}</span></a>
      <button class="tool-btn theme-toggle" type="button" data-theme-toggle data-label-dark="${ui.themeToDark}" data-label-light="${ui.themeToLight}" aria-label="${ui.themeToDark}" hidden>${icon("moon")}${icon("sun")}</button>
      <button class="tool-btn menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" data-menu-toggle data-label-open="${ui.menu}" data-label-close="${ui.close}" hidden><span class="bars" aria-hidden="true"><span></span><span></span></span><span class="label">${ui.menu}</span></button>
    </div>
  </div>
</header>
<main id="main" tabindex="-1">
${main}
</main>
<footer class="site-footer">
  <div class="container container--wide">
    <div class="footer-grid">
      <div class="footer-brand">
        ${emblem("brand-mark")}
        <p>${ui.tagline}</p>
      </div>
      <nav class="footer-col" aria-labelledby="f-explore-${lang}">
        <h2 id="f-explore-${lang}">${ui.explore}</h2>
        <ul>${footLink("home")}${footLink("about")}${footLink("work")}${footLink("flagship")}</ul>
      </nav>
      <nav class="footer-col" aria-labelledby="f-path-${lang}">
        <h2 id="f-path-${lang}">${ui.path}</h2>
        <ul>${footLink("gatherings")}${footLink("gallery")}${footLink("alliances")}${footLink("prophecies")}</ul>
      </nav>
      <nav class="footer-col" aria-labelledby="f-connect-${lang}">
        <h2 id="f-connect-${lang}">${ui.connect}</h2>
        <ul>${footLink("contact")}${footLink("privacy")}<li><a href="${otherHref}" hreflang="${other}" lang="${other}">${ui.otherLang}</a></li></ul>
      </nav>
    </div>
    <div class="footer-base">
      <span>© ${c.year} ${esc(site.name)}</span>
      <span>${ui.noTracking}</span>
    </div>
  </div>
</footer>
</body>
</html>
`;
}
