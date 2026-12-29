#!/usr/bin/env node
// Generates the site's brand files from the organisation's logo
// (src/assets/images/brand/source/logo-camino-del-agua.jpg, supplied by the association).
// Run after replacing the logo:  node tools/brand.mjs
// Outputs are committed in src/assets/images/brand/ so the build needs no extra tools.
// Social preview images are drawn with Playwright when it is available (local only).

import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { ROOT } from "./lib/util.mjs";

const SRC = path.join(ROOT, "src/assets/images/brand/source/logo-camino-del-agua.jpg");
const OUT = path.join(ROOT, "src/assets/images/brand");
const PAPER = [249, 229, 205];

// Regions of the 1254×1254 source (measured from the ink): drop+circle, + feather, + wordmark.
const CROP = {
  mark: { left: 262, top: 14, width: 704, height: 752 },
  emblem: { left: 262, top: 14, width: 704, height: 1018 },
  full: { left: 40, top: 14, width: 1174, height: 1190 },
};

const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (e0, e1, x) => { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };

/** Lift the ink off the paper. variant "light" keeps the original inks; "dark" turns black ink to ivory. */
async function cutout(region, variant) {
  const { data, info } = await sharp(SRC).extract(region).raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let p = 0, q = 0; p < data.length; p += info.channels, q += 4) {
    const r = data[p], g = data[p + 1], b = data[p + 2];
    const d = Math.hypot(r - PAPER[0], g - PAPER[1], b - PAPER[2]);
    const a = smooth(62, 140, d);
    if (a <= 0) continue;
    // Un-mix the paper from semi-transparent edges.
    let R = Math.min(255, Math.max(0, (r - (1 - a) * PAPER[0]) / a));
    let G = Math.min(255, Math.max(0, (g - (1 - a) * PAPER[1]) / a));
    let B = Math.min(255, Math.max(0, (b - (1 - a) * PAPER[2]) / a));
    const sat = Math.max(R, G, B) - Math.min(R, G, B);
    const teal = B > R + 25 && G > R + 15;
    if (variant === "dark") {
      if (teal) { R = lerp(R, 120, 0.35); G = lerp(G, 205, 0.35); B = lerp(B, 205, 0.35); }
      else if (sat > 40) { R = lerp(R, 236, 0.45); G = lerp(G, 214, 0.45); B = lerp(B, 186, 0.45); }
      else { const k = 1 - (R + G + B) / 765; R = lerp(R, 237, k); G = lerp(G, 229, k); B = lerp(B, 216, k); }
    }
    out[q] = R; out[q + 1] = G; out[q + 2] = B; out[q + 3] = Math.round(a * 255);
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } });
}

async function save(img, name, width) {
  const buf = await img.png().toBuffer();
  await sharp(buf).resize({ width }).png({ compressionLevel: 9, palette: false }).toFile(path.join(OUT, `${name}.png`));
  await sharp(buf).resize({ width }).webp({ quality: 90, alphaQuality: 95 }).toFile(path.join(OUT, `${name}.webp`));
}

// Transparent marks for the interface (light and dark themes)
for (const v of ["light", "dark"]) {
  await save(await cutout(CROP.mark, v), `mark-${v}`, 192);
  await save(await cutout(CROP.emblem, v), `emblem-${v}`, 360);
  await save(await cutout(CROP.full, v), `logo-${v}`, 900);
}

// Icons: the mark on its own paper, as in the original
const paperSquare = (size, region, pad) =>
  sharp(SRC).extract(region).resize({ width: size - pad * 2, height: size - pad * 2, fit: "contain", background: { r: PAPER[0], g: PAPER[1], b: PAPER[2] } })
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: PAPER[0], g: PAPER[1], b: PAPER[2] } });
await (await paperSquare(32, CROP.mark, 1)).png().toFile(path.join(OUT, "favicon-32.png"));
await (await paperSquare(180, CROP.emblem, 14)).png().toFile(path.join(OUT, "apple-touch-icon.png"));
await (await paperSquare(192, CROP.emblem, 16)).png().toFile(path.join(OUT, "icon-192.png"));
await (await paperSquare(512, CROP.emblem, 60)).png().toFile(path.join(OUT, "icon-512.png"));
await (await paperSquare(512, CROP.emblem, 96)).png().toFile(path.join(OUT, "icon-maskable-512.png"));
// SVG favicon wrapper around the PNG mark so modern browsers pick a crisp icon
const mark64 = (await (await paperSquare(96, CROP.mark, 3)).png().toBuffer()).toString("base64");
fs.writeFileSync(path.join(OUT, "favicon.svg"), `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 96 96"><clipPath id="c"><rect width="96" height="96" rx="20"/></clipPath><image clip-path="url(#c)" width="96" height="96" href="data:image/png;base64,${mark64}"/></svg>`);

// Social share images (1200×630), drawn in a real browser with the site's own fonts
let playwright = null;
try { playwright = (await import("node:module")).createRequire(import.meta.url)("playwright"); } catch { /* optional */ }
if (playwright) {
  const fontUrl = (f) => "data:font/woff2;base64," + fs.readFileSync(path.join(ROOT, "src/assets/fonts", f)).toString("base64");
  const logo = "data:image/png;base64," + fs.readFileSync(path.join(OUT, "logo-light.png")).toString("base64");
  const paper = "data:image/jpeg;base64," + (await sharp(SRC).extract({ left: 0, top: 0, width: 240, height: 1254 }).resize(240, 1254).jpeg({ quality: 88 }).toBuffer()).toString("base64");
  const html = (lang) => `<!DOCTYPE html><html><head><style>
    @font-face{font-family:C;src:url(${fontUrl("cormorant-garamond-latin-wght-normal.woff2")});font-weight:300 700}
    @font-face{font-family:C;font-style:italic;src:url(${fontUrl("cormorant-garamond-latin-wght-italic.woff2")});font-weight:300 700}
    @font-face{font-family:S;src:url(${fontUrl("source-sans-3-latin-wght-normal.woff2")});font-weight:200 900}
    *{margin:0;box-sizing:border-box}
    body{width:1200px;height:630px;background:rgb(${PAPER}) url(${paper}) repeat;background-size:240px auto;display:grid;grid-template-columns:470px 1fr;align-items:center;font-family:C;color:#2b2620;overflow:hidden}
    .l{display:grid;place-items:center;height:630px}
    .l img{height:560px;width:auto}
    .r{padding-right:80px}
    h1{font-size:76px;font-weight:500;line-height:1.02;letter-spacing:-.01em}
    p{margin-top:26px;font-size:34px;font-style:italic;color:#94452d;line-height:1.25}
    .rule{display:block;width:72px;height:1px;background:#2f5d62;margin:34px 0 22px}
    small{font-family:S;font-size:20px;letter-spacing:.16em;text-transform:uppercase;color:#2f5d62;font-weight:600}
  </style></head><body><div class="l"><img src="${logo}"></div><div class="r">
    <h1>${lang === "es" ? "El agua<br>nos une." : "Water<br>connects us."}</h1>
    <p>${lang === "es" ? "Memoria, conocimiento y culturas vivas." : "Memory, knowledge and living cultures."}</p>
    <span class="rule"></span><small>${lang === "es" ? "Asociación civil · México" : "Civil association · Mexico"}</small>
  </div></body></html>`;
  const browser = await playwright.chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const lang of ["es", "en"]) {
    await page.setContent(html(lang), { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    const png = await page.screenshot({ type: "png" });
    await sharp(png).jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(OUT, `og-${lang}.jpg`));
  }
  await browser.close();
  console.log("Share images drawn with Playwright.");
} else {
  console.log("Playwright not available: kept existing og-es.jpg / og-en.jpg.");
}
console.log("Brand files written to src/assets/images/brand/");
