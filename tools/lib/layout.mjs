import { esc, rel } from "./util.mjs";
import { icon } from "./art.mjs";

/** The organisation's logo: ink version for light theme, ivory version for dark. */
export function logoImg(asset, kind, cls, { alt = "", eager = true } = {}) {
  const size = { mark: [704, 752], emblem: [704, 1018], logo: [1174, 1190] }[kind];
  const img = (v) => `<img class="${cls} logo-${v}" src="${asset(`images/brand/${kind}-${v}.webp`)}" width="${size[0]}" height="${size[1]}" alt="${v === "light" ? alt : ""}"${v === "dark" ? ' aria-hidden="true"' : ""} decoding="async"${eager ? "" : ' loading="lazy"'}>`;
  return img("light") + img("dark");
}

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
<link rel="manifest" href="${c.asset(`site-${lang}.webmanifest`)}">
<link rel="preload" href="${c.asset("fonts/cormorant-garamond-latin-wght-normal.woff2")}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${c.asset("fonts/source-sans-3-latin-wght-normal.woff2")}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${c.asset(`css/site.css?v=${c.version}`)}">
<script src="${c.asset(`js/theme-init.js?v=${c.version}`)}"></script>
<script type="module" src="${c.asset(`js/main.js?v=${c.version}`)}"></script>
${site.siteUrl ? `<link rel="canonical" href="${abs(here)}">
<link rel="alternate" hreflang="${lang}" href="${abs(here)}">
<link rel="alternate" hreflang="${other}" href="${abs(route.path[other])}">
<link rel="alternate" hreflang="x-default" href="${abs(route.path.es)}">
` : ""}${share(c, { title, desc, abs, here, other })}</head></head>
<body class="page-${esc(route.key.replace(/[:]/g, "-"))}" data-lang="${lang}">
<a class="skip-link" href="#main">${ui.skip}</a>
<header class="site-header" data-header>
  <div class="container container--wide header-inner">
    <a class="brand" href="${c.link("home")}"${route.key === "home" ? ' aria-current="page"' : ""}>
      ${logoImg(c.asset, "mark", "brand-mark")}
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
        ${logoImg(c.asset, "emblem", "footer-emblem", { eager: false })}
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

/** Link-preview metadata for WhatsApp, Facebook, iMessage, Telegram, LinkedIn, X/Twitter, Slack. */
function share(c, { title, desc, abs, here, other }) {
  const { lang, route, site } = c;
  if (!site.siteUrl) return "";
  const img = route.ogImage?.[lang] || route.ogImage || `assets/images/brand/og-${lang}.jpg?v=2`;
  const imgAlt = route.ogImageAlt?.[lang] || (lang === "es" ? "Logotipo de Camino del Agua A.C. con el lema «El agua nos une»." : "Camino del Agua A.C. logo with the words “Water connects us”.");
  const ogTitle = route.shareTitle?.[lang] || title;
  const ld = route.key === "home" ? `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org", "@type": "Organization", name: site.name, url: abs(""),
    logo: abs("assets/images/brand/logo-light.png"), image: abs(`assets/images/brand/og-${lang}.jpg`),
    description: desc,
  }).replace(/</g, "\\u003c")}</script>\n` : "";
  return `<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(ogTitle)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${abs(here)}">
<meta property="og:locale" content="${lang === "es" ? "es_MX" : "en_US"}">
<meta property="og:locale:alternate" content="${other === "es" ? "es_MX" : "en_US"}">
<meta property="og:image" content="${abs(img)}">
<meta property="og:image:secure_url" content="${abs(img)}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(imgAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(ogTitle)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${abs(img)}">
<meta name="twitter:image:alt" content="${esc(imgAlt)}">
<meta name="application-name" content="${esc(site.shortName)}">
<meta name="apple-mobile-web-app-title" content="${esc(site.shortName)}">
${ld}`;
}
