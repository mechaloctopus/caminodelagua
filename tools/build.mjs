#!/usr/bin/env node
// Static site build for Camino del Agua.
//   node tools/build.mjs            production output in _site/
//   node tools/build.mjs --drafts   also renders draft albums and provisional details (never deploy)

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { ROOT, OUT, readJSON, writeFile, copyDir, rel, esc } from "./lib/util.mjs";
import { layout } from "./lib/layout.mjs";
import { loadAlbums } from "./lib/albums.mjs";
import { eventToICS } from "./lib/ics.mjs";
import { logoImg } from "./lib/layout.mjs";

import { home } from "../src/pages/home.mjs";
import { about } from "../src/pages/about.mjs";
import { work, flagship } from "../src/pages/work.mjs";
import { gatherings, gallery, albumRoute } from "../src/pages/gatherings.mjs";
import { prophecies, alliances } from "../src/pages/vision.mjs";
import { contact, privacy } from "../src/pages/contact.mjs";

const drafts = process.argv.includes("--drafts");
const t0 = Date.now();
const LANGS = ["es", "en"];

// ---- Data -----------------------------------------------------------------------------
const site = readJSON("content/site.json", {});
const projects = readJSON("content/projects.json", { projects: [] }).projects;
const alliancesData = readJSON("content/alliances.json", { alliances: [] }).alliances;
const eventsData = readJSON("data/events.json", { events: [] });

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const albums = await loadAlbums({ drafts });

const now = Date.now();
const events = (eventsData.events || []).map((e) => ({
  ...e,
  file: crypto.createHash("sha1").update(e.id).digest("hex").slice(0, 10),
}));
const upcoming = events.filter((e) => new Date(e.end).getTime() >= now).sort((a, b) => a.start.localeCompare(b.start));
const past = events.filter((e) => new Date(e.end).getTime() < now).sort((a, b) => b.start.localeCompare(a.start));

// ---- Assets -----------------------------------------------------------------------------
const A = path.join(ROOT, "src/assets");
copyDir(A, path.join(OUT, "assets"), (p) => !p.includes(`${path.sep}css${path.sep}`) && !p.endsWith(`${path.sep}css`));
const css = ["tokens", "base", "components", "pages"].map((f) => fs.readFileSync(path.join(A, "css", `${f}.css`), "utf8")).join("\n");
writeFile("assets/css/site.css", css);

const jsFiles = fs.readdirSync(path.join(A, "js")).map((f) => fs.readFileSync(path.join(A, "js", f), "utf8")).join("");
const version = crypto.createHash("sha1").update(css + jsFiles).digest("hex").slice(0, 8);

// Brand files (logo, icons, share images) live in src/assets/images/brand/, made by tools/brand.mjs.
fs.rmSync(path.join(OUT, "assets/images/brand/source"), { recursive: true, force: true });

// Web app manifests (home-screen icon and name), one per language
for (const lang of LANGS) {
  writeFile(`assets/site-${lang}.webmanifest`, JSON.stringify({
    name: site.name, short_name: site.shortName, lang,
    description: lang === "es" ? "El agua nos une. Un camino de memoria, conocimiento y culturas vivas." : "Water connects us. A path of memory, knowledge and living cultures.",
    start_url: lang === "es" ? "../" : "../en/", scope: "../", display: "standalone",
    background_color: "#f5efe4", theme_color: "#f5efe4",
    icons: [
      { src: "images/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "images/brand/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "images/brand/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  }, null, 2));
}

// Share images for albums: the cover photograph with the emblem on its paper
try {
  const sharp = (await import("sharp")).default;
  const badge = await sharp(path.join(A, "images/brand/emblem-light.png")).resize({ height: 118 }).toBuffer();
  const bm = await sharp(badge).metadata();
  const pad = 18, bw = bm.width + pad * 2, bh = bm.height + pad * 2;
  const plate = await sharp({ create: { width: bw, height: bh, channels: 4, background: { r: 249, g: 229, b: 205, alpha: 0.94 } } })
    .composite([{ input: badge, left: pad, top: pad }]).png().toBuffer();
  for (const a of albums) {
    const cover = a.cover;
    const src = path.join(OUT, "assets/albums", a.slug, (cover.sizes.at(-1) || {}).file || cover.fallback);
    const out = path.join(OUT, "assets/albums", a.slug, "share.jpg");
    await sharp(src).resize(1200, 630, { fit: "cover", position: "centre" })
      .composite([{ input: plate, left: 32, top: 32 }])
      .jpeg({ quality: 84, mozjpeg: true }).toFile(out);
    a.share = `assets/albums/${a.slug}/share.jpg`;
  }
} catch (e) {
  console.warn("  ! album share images skipped:", e.message);
}

// ---- Routes -----------------------------------------------------------------------------
const staticRoutes = [home, about, work, flagship, gatherings, gallery, prophecies, alliances, contact, privacy];
const routeList = [...staticRoutes, ...albums.map((a, i) => albumRoute(a, i, albums))];
const routes = Object.fromEntries(routeList.map((r) => [r.key, r]));

const year = new Date().getFullYear();
for (const route of routeList) {
  for (const lang of LANGS) {
    const here = route.path[lang];
    const c = {
      lang, route, site, projects, albums, events, upcoming, past, drafts, version, year, routes,
      alliances: alliancesData,
      L: (es, en) => (lang === "es" ? es : en),
      link: (key) => {
        const [k, hash] = key.split("#");
        const r = routes[k];
        if (!r) throw new Error(`Unknown route "${k}" linked from ${route.key}`);
        return rel(here, r.path[lang]) + (hash ? `#${hash}` : "");
      },
      asset: (p) => rel(here, `assets/${p}`),
    };
    const html = layout(c, route.render(c));
    writeFile(path.join(here, "index.html"), html);
  }
}

// /es/ → Spanish home lives at the root
writeFile("es/index.html", `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Camino del Agua</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=../"><link rel="canonical" href="../"></head><body><p><a href="../">Camino del Agua — Inicio</a></p></body></html>`);

// ---- Event calendar files ------------------------------------------------------------------------
for (const e of upcoming) for (const lang of LANGS) writeFile(`assets/events/${e.file}-${lang}.ics`, eventToICS(e, lang, site.name));

// ---- 404 (bilingual; GitHub Pages serves it for any path, so links are absolute) -------------------
const base = site.siteUrl ? new URL(site.siteUrl).pathname.replace(/\/?$/, "/") : site.basePath || "/";
writeFile("404.html", `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Página no encontrada · Page not found — Camino del Agua</title>
<meta name="robots" content="noindex"><meta name="color-scheme" content="light dark">
<link rel="icon" href="${base}assets/images/brand/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${base}assets/css/site.css?v=${version}">
<script src="${base}assets/js/theme-init.js?v=${version}"></script>
</head>
<body class="page-404">
<main id="main" class="section notfound">
  <div class="container container--narrow">
    <a class="brand" href="${base}">${logoImg((p) => `${base}assets/${p}`, "mark", "brand-mark")}<span class="brand-name">Camino del Agua<small>A.C.</small></span></a>
    <h1>Este camino no lleva a ninguna parte.</h1>
    <p class="lead">La página que buscas no existe o cambió de lugar.</p>
    <p><a class="text-link" href="${base}"><span>Volver al inicio</span></a></p>
    <hr>
    <h2 lang="en">This path leads nowhere.</h2>
    <p lang="en" class="lead">The page you are looking for does not exist or has moved.</p>
    <p lang="en"><a class="text-link" href="${base}en/"><span>Return home</span></a></p>
  </div>
</main>
</body>
</html>
`);

// ---- Crawlers ------------------------------------------------------------------------------------------
writeFile(".nojekyll", "");
if (site.siteUrl && !drafts) {
  const abs = (p) => site.siteUrl.replace(/\/$/, "") + "/" + p;
  writeFile("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${abs("sitemap.xml")}\n`);
  const urls = routeList.filter((r) => !r.noindex).flatMap((r) => LANGS.map((l) => `  <url><loc>${esc(abs(r.path[l]))}</loc>${LANGS.map((x) => `<xhtml:link rel="alternate" hreflang="${x}" href="${esc(abs(r.path[x]))}"/>`).join("")}</url>`));
  writeFile("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`);
}

const pages = routeList.length * LANGS.length;
console.log(`Built ${pages} pages, ${albums.length} album(s), ${upcoming.length} upcoming / ${past.length} past event(s) in ${Date.now() - t0} ms${drafts ? " [drafts]" : ""} → _site/`);
