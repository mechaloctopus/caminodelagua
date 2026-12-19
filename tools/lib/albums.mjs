// Photo albums: every folder in media/albums/ becomes an album.
// Images are re-encoded (metadata, including GPS, is stripped) into responsive
// WebP sizes plus a JPEG fallback. A small cache avoids re-processing.

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { ROOT, OUT, slugify, titleFromSlug } from "./util.mjs";

const SRC = path.join(ROOT, "media/albums");
const CACHE = path.join(ROOT, ".cache/albums");
const WIDTHS = [480, 960, 1600, 2400];
const IMG = /\.(jpe?g|png|webp|avif|tiff?)$/i;

let sharp = null;
try { sharp = (await import("sharp")).default; } catch { /* optional */ }

function readAlbumMeta(dir) {
  for (const name of ["album.json", "album.JSON"]) {
    const p = path.join(dir, name);
    if (fs.existsSync(p)) {
      try { return JSON.parse(fs.readFileSync(p, "utf8")); } catch (e) { console.warn(`  ! ${p}: ${e.message}`); }
    }
  }
  return {};
}

async function processImage(file, slug, base) {
  const stat = fs.statSync(file);
  const key = crypto.createHash("sha1").update(`${file}:${stat.size}:${stat.mtimeMs}:v2`).digest("hex").slice(0, 16);
  const cacheDir = path.join(CACHE, slug, `${base}-${key}`);
  const manifestPath = path.join(cacheDir, "manifest.json");

  if (!fs.existsSync(manifestPath)) {
    fs.mkdirSync(cacheDir, { recursive: true });
    const img = sharp(file, { failOn: "none" }).rotate();
    const meta = await img.metadata();
    const oriented = (meta.orientation || 1) >= 5;
    const w0 = oriented ? meta.height : meta.width;
    const h0 = oriented ? meta.width : meta.height;
    const widths = WIDTHS.filter((w) => w < w0).concat(w0 <= WIDTHS.at(-1) ? [w0] : []);
    const sizes = [];
    for (const w of [...new Set(widths.length ? widths : [w0])]) {
      const out = `${base}-${w}.webp`;
      await sharp(file, { failOn: "none" }).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 78, effort: 5 }).toFile(path.join(cacheDir, out));
      sizes.push({ w, file: out });
    }
    const fbW = Math.min(1600, w0);
    await sharp(file, { failOn: "none" }).rotate().resize({ width: fbW, withoutEnlargement: true }).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(cacheDir, `${base}-${fbW}.jpg`));
    const { dominant } = await sharp(file, { failOn: "none" }).rotate().resize(64).stats();
    const lqip = (await sharp(file, { failOn: "none" }).rotate().resize(24).blur(1.2).webp({ quality: 40 }).toBuffer()).toString("base64");
    fs.writeFileSync(manifestPath, JSON.stringify({
      width: w0, height: h0, sizes, fallback: `${base}-${fbW}.jpg`,
      color: `rgb(${dominant.r} ${dominant.g} ${dominant.b})`, lqip: `data:image/webp;base64,${lqip}`,
    }));
  }

  const m = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  const dest = path.join(OUT, "assets/albums", slug);
  fs.mkdirSync(dest, { recursive: true });
  for (const f of [...m.sizes.map((s) => s.file), m.fallback]) fs.copyFileSync(path.join(cacheDir, f), path.join(dest, f));
  return m;
}

export async function loadAlbums({ drafts = false } = {}) {
  if (!fs.existsSync(SRC)) return [];
  const dirs = fs.readdirSync(SRC, { withFileTypes: true }).filter((d) => d.isDirectory());
  const albums = [];
  if (!sharp && dirs.length) console.warn("  ! sharp is not installed: album images are copied unoptimised. Run `npm install`.");

  for (const d of dirs) {
    const dir = path.join(SRC, d.name);
    const meta = readAlbumMeta(dir);
    const isDraft = d.name.startsWith("_") || meta.draft === true || meta.published === false;
    if (isDraft && !drafts) continue;

    let files = fs.readdirSync(dir).filter((f) => IMG.test(f) && !f.startsWith("."));
    if (!files.length) continue;
    files.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    if (Array.isArray(meta.order)) {
      const order = meta.order.filter((f) => files.includes(f));
      files = [...order, ...files.filter((f) => !order.includes(f))];
    }
    const hidden = new Set(meta.hide || []);
    files = files.filter((f) => !hidden.has(f));

    const slug = slugify(meta.slug || d.name.replace(/^_/, ""));
    const photos = [];
    for (const f of files) {
      const base = slugify(path.parse(f).name);
      const cap = (meta.captions || {})[f] || {};
      const alt = (meta.alt || {})[f] || {};
      let img;
      if (sharp) {
        try { img = await processImage(path.join(dir, f), slug, base); }
        catch (e) { console.warn(`  ! ${d.name}/${f}: ${e.message}`); continue; }
      } else {
        const dest = path.join(OUT, "assets/albums", slug);
        fs.mkdirSync(dest, { recursive: true });
        fs.copyFileSync(path.join(dir, f), path.join(dest, f));
        img = { width: null, height: null, sizes: [], fallback: f, color: "var(--bg-deep)", lqip: "" };
      }
      photos.push({ file: f, ...img, caption: cap, alt });
    }
    if (!photos.length) continue;

    const coverIdx = Math.max(0, photos.findIndex((p) => p.file === meta.cover));
    const fallbackTitle = titleFromSlug(d.name.replace(/^_/, ""));
    const dateMatch = d.name.match(/^(\d{4}-\d{2}(?:-\d{2})?)/);
    albums.push({
      slug,
      draft: isDraft,
      title: { es: meta.title?.es || meta.title || fallbackTitle, en: meta.title?.en || meta.title?.es || meta.title || fallbackTitle },
      date: meta.date || (dateMatch ? dateMatch[1] : ""),
      place: meta.place || {},
      description: meta.description || {},
      credit: meta.credit || "",
      photos,
      cover: photos[coverIdx],
    });
  }
  albums.sort((a, b) => String(b.date).localeCompare(String(a.date)) || a.slug.localeCompare(b.slug));
  return albums;
}
