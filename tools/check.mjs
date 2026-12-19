#!/usr/bin/env node
// Basic production checks on _site/: broken local links and assets, one <h1>
// per page, images with alt, lang attribute, no exposed placeholders.
import fs from "node:fs";
import path from "node:path";
import { OUT } from "./lib/util.mjs";

const problems = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const files = walk(OUT);
const html = files.filter((f) => f.endsWith(".html"));

for (const f of html) {
  const rel = path.relative(OUT, f);
  const src = fs.readFileSync(f, "utf8");
  if (rel === "404.html" || rel === "es/index.html") continue;
  const h1 = (src.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) problems.push(`${rel}: ${h1} <h1> elements`);
  if (!/<html lang="(es|en)"/.test(src)) problems.push(`${rel}: missing lang`);
  for (const m of src.matchAll(/<img\b[^>]*>/g)) if (!/\balt="/.test(m[0])) problems.push(`${rel}: <img> without alt`);
  if (/888 8888 888/.test(src) && !process.argv.includes("--drafts")) problems.push(`${rel}: unverified placeholder phone number is visible`);
  if (/tel:888/.test(src)) problems.push(`${rel}: placeholder phone has a tel: link`);
  for (const m of src.matchAll(/\s(?:href|src)="([^"#?]+)[^"]*"/g)) {
    const u = m[1];
    if (/^(https?:|mailto:|tel:|data:)/.test(u)) continue;
    let target = path.resolve(path.dirname(f), u);
    if (u.endsWith("/") || fs.existsSync(target) && fs.statSync(target).isDirectory()) target = path.join(target, "index.html");
    if (!fs.existsSync(target)) problems.push(`${rel}: broken link → ${u}`);
  }
}

console.log(problems.length ? problems.join("\n") : `OK: ${html.length} HTML files checked, no problems found.`);
process.exit(problems.length ? 1 : 0);
