import { esc, pick, richText } from "../../tools/lib/util.mjs";
import { icon, bandArt } from "../../tools/lib/art.mjs";

export const STATUS = {
  proposed: { es: "Propuesta", en: "Proposed" },
  "in-development": { es: "En desarrollo", en: "In development" },
  active: { es: "Activo", en: "Active" },
  completed: { es: "Concluido", en: "Completed" },
  archived: { es: "Archivado", en: "Archived" },
};

export const status = (c, s) => `<span class="status status--${esc(s)}">${esc(STATUS[s]?.[c.lang] || s)}</span>`;

export const textLink = (href, label, attrs = "") => `<a class="text-link" href="${href}"${attrs}><span>${label}</span>${icon("arrow")}</a>`;

export function pageHeader(c, { kicker, title, lead, seed = 3, sun = true }) {
  return `<header class="page-header">
  <div class="container">
    ${kicker ? `<p class="kicker">${kicker}</p>` : ""}
    <h1>${title}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ""}
  </div>
  ${bandArt(seed, { sun })}
</header>`;
}

// ---- Dates ------------------------------------------------------------------------------
export function fmt(c, iso, opts) {
  return new Intl.DateTimeFormat(c.lang === "es" ? "es-MX" : "en-US", { timeZone: c.site.timezone, ...opts }).format(new Date(iso));
}
function fmtTZ(c, iso, tz, opts) {
  return new Intl.DateTimeFormat(c.lang === "es" ? "es-MX" : "en-US", { timeZone: tz || c.site.timezone, ...opts }).format(new Date(iso));
}
export function fmtAlbumDate(c, d) {
  if (!d) return "";
  const [y, m, day] = d.split("-").map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, day || 1, 12));
  return new Intl.DateTimeFormat(c.lang === "es" ? "es-MX" : "en-US", { timeZone: "UTC", year: "numeric", month: "long", ...(day ? { day: "numeric" } : {}) }).format(dt);
}

// ---- Events -------------------------------------------------------------------------------
export function eventItem(c, e, { past = false, headingLevel = 3 } = {}) {
  const L = c.L;
  const tz = e.tz || c.site.timezone;
  const dateTz = e.allDay ? "UTC" : tz;
  const day = fmtTZ(c, e.start, dateTz, { day: "numeric" });
  const month = fmtTZ(c, e.start, dateTz, { month: "short" }).replace(".", "");
  const year = fmtTZ(c, e.start, dateTz, { year: "numeric" });
  const multiDay = e.allDay ? (new Date(e.end) - new Date(e.start)) > 864e5 : fmtTZ(c, e.start, tz, { dateStyle: "short" }) !== fmtTZ(c, e.end, tz, { dateStyle: "short" });
  let when;
  if (e.allDay) {
    const last = new Date(new Date(e.end).getTime() - 864e5).toISOString();
    when = multiDay
      ? `${fmtTZ(c, e.start, "UTC", { day: "numeric", month: "long" })} – ${fmtTZ(c, last, "UTC", { day: "numeric", month: "long" })}`
      : L("Todo el día", "All day");
  } else {
    const t = (iso) => fmtTZ(c, iso, tz, { hour: "numeric", minute: "2-digit" });
    const zone = fmtTZ(c, e.start, tz, { timeZoneName: "short" }).split(" ").pop();
    when = multiDay
      ? `${fmtTZ(c, e.start, tz, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })} – ${fmtTZ(c, e.end, tz, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })} (${zone})`
      : `${t(e.start)} – ${t(e.end)} (${zone})`;
  }
  const title = pick(e.title, c.lang);
  const desc = pick(e.description, c.lang);
  const h = `h${headingLevel}`;
  const flag = e.status === "cancelled" ? L("Cancelado", "Cancelled") : e.status === "postponed" ? L("Pospuesto", "Postponed") : "";
  const album = e.album && c.albums.find((a) => a.slug === e.album);
  const actions = [];
  if (!past && e.status !== "cancelled") {
    if (e.url) actions.push(`<a class="text-link" href="${esc(e.url)}" rel="noopener noreferrer"><span>${L("Registro e información", "Registration & details")}</span>${icon("arrow")}</a>`);
    actions.push(`<a class="text-link" href="${c.asset(`events/${e.file}-${c.lang}.ics`)}" download><span>${L("Añadir a mi calendario", "Add to my calendar")}</span>${icon("arrow")}</a>`);
  }
  if (album) actions.push(textLink(c.link(`album:${album.slug}`), L("Ver fotografías", "View photographs")));

  return `<li class="event${e.status === "cancelled" ? " event--cancelled" : ""}" data-event data-end="${esc(e.end)}">
  <p class="event-date" aria-hidden="true"><span class="day">${day}</span><span class="month">${esc(month)}</span>${past || year !== String(new Date().getFullYear()) ? `<span class="year">${year}</span>` : ""}</p>
  <div>
    ${flag ? `<span class="event-flag">${flag}</span>` : ""}
    <${h}>${esc(title)}</${h}>
    <p class="event-meta">
      <span><span class="visually-hidden">${L("Fecha", "Date")}:</span>${icon("clock")}<time datetime="${esc(e.start)}">${esc(fmtTZ(c, e.start, dateTz, { weekday: "long", day: "numeric", month: "long", year: "numeric" }))}</time>${e.allDay && !multiDay ? "" : `, ${esc(when)}`}</span>
      ${e.location ? `<span><span class="visually-hidden">${L("Lugar", "Place")}:</span>${icon("place")}${esc(e.location)}</span>` : ""}
      ${e.onlineUrl ? `<span>${icon("screen")}${past ? L("En línea", "Online") : `<a href="${esc(e.onlineUrl)}" rel="noopener noreferrer">${L("Encuentro en línea", "Online gathering")}</a>`}</span>` : ""}
    </p>
    ${desc && !past ? `<div class="event-desc">${richText(desc)}</div>` : ""}
  </div>
  ${actions.length ? `<div class="event-actions">${actions.join("")}</div>` : ""}
</li>`;
}

// ---- Images -------------------------------------------------------------------------------
export function picture(c, album, p, { sizes = "100vw", loading = "lazy", alt = "", cls = "", fetchpriority = "" } = {}) {
  const base = c.asset(`albums/${album.slug}/`);
  const srcset = p.sizes.map((s) => `${base}${s.file} ${s.w}w`).join(", ");
  const dims = p.width ? ` width="${p.width}" height="${p.height}"` : "";
  return `<picture>${srcset ? `<source type="image/webp" srcset="${srcset}" sizes="${sizes}">` : ""}<img src="${base}${p.fallback}" alt="${esc(alt)}"${dims} loading="${loading}" decoding="async"${fetchpriority ? ` fetchpriority="${fetchpriority}"` : ""}${cls ? ` class="${cls}"` : ""}></picture>`;
}

export function photoAlt(c, album, p, i) {
  return pick(p.alt, c.lang) || pick(p.caption, c.lang) || c.L(`${album.title.es}, fotografía ${i + 1}`, `${album.title.en}, photograph ${i + 1}`);
}

export function albumCard(c, a, { level = 2, eager = false } = {}) {
  const h = `h${level}`;
  return `<a class="album-card" href="${c.link(`album:${a.slug}`)}">
  <div class="album-cover">${picture(c, a, a.cover, { sizes: "(min-width: 56rem) 60vw, 100vw", alt: "", loading: eager ? "eager" : "lazy" })}</div>
  <div>
    <p class="meta">${a.date ? `<span>${esc(fmtAlbumDate(c, a.date))}</span>` : ""}${pick(a.place, c.lang) ? `<span>${esc(pick(a.place, c.lang))}</span>` : ""}<span>${a.photos.length} ${c.L("fotografías", "photographs")}</span></p>
    <${h}>${esc(pick(a.title, c.lang))}</${h}>
    ${pick(a.description, c.lang) ? `<p>${esc(pick(a.description, c.lang).split("\n")[0])}</p>` : ""}
  </div>
</a>`;
}
