import fs from "node:fs";
import path from "node:path";

export const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
export const OUT = path.join(ROOT, "_site");

const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ESC[c]);

/** Plain text with line breaks and safe autolinked URLs. */
export function richText(s) {
  const parts = String(s ?? "").trim().split(/\n{2,}/);
  return parts
    .map((p) => {
      const html = esc(p)
        .replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)\]])/g, (u) => `<a href="${u}" rel="noopener noreferrer">${u.replace(/^https?:\/\//, "")}</a>`)
        .replace(/\n/g, "<br>");
      return `<p>${html}</p>`;
    })
    .join("");
}

export const readJSON = (p, fallback) => {
  try { return JSON.parse(fs.readFileSync(path.join(ROOT, p), "utf8")); } catch { return fallback; }
};

export function writeFile(rel, content) {
  const p = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content);
}

export function copyDir(src, dest, filter = () => true) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name), d = path.join(dest, e.name);
    if (!filter(s, e)) continue;
    if (e.isDirectory()) copyDir(s, d, filter); else fs.copyFileSync(s, d);
  }
}

export function slugify(s) {
  return String(s)
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "album";
}

export function titleFromSlug(s) {
  const t = String(s).replace(/^\d{4}-\d{2}(-\d{2})?[-_ ]*/, "").replace(/[-_]+/g, " ").trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
}

/** Relative URL from one output directory path ("es/nosotros/") to another. */
export function rel(from, to) {
  const depth = from.split("/").filter(Boolean).length;
  const up = depth ? "../".repeat(depth) : "./";
  return (up + to).replace(/^\.\/(?=.)/, "") || "./";
}

/** Pick the language variant of a {es,en} field, falling back to the other only when allowed. */
export function pick(field, lang) {
  if (field == null) return "";
  if (typeof field === "string") return field;
  return field[lang] ?? "";
}
