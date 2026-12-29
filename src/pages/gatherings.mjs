import { esc, pick, richText } from "../../tools/lib/util.mjs";
import { icon } from "../../tools/lib/art.mjs";
import { pageHeader, textLink, eventItem, albumCard, picture, photoAlt, fmtAlbumDate } from "./partials.mjs";

export const gatherings = {
  key: "gatherings",
  section: "gatherings",
  path: { es: "es/encuentros/", en: "en/gatherings/" },
  title: { es: "Encuentros", en: "Gatherings" },
  description: {
    es: "Calendario de encuentros, talleres y actividades públicas de Camino del Agua.",
    en: "Calendar of public gatherings, workshops and activities of Camino del Agua.",
  },
  render(c) {
    const L = c.L;
    const sub = c.site.calendar?.subscribeUrl;
    return `
${pageHeader(c, {
  kicker: L("Encuentros", "Gatherings"),
  title: L("Calendario de encuentros", "Calendar of gatherings"),
  lead: L("Talleres, círculos de palabra y encuentros públicos. Las ceremonias y reuniones privadas no se publican.", "Workshops, circles of the word and public gatherings. Ceremonies and private meetings are not published."),
  seed: 17,
})}
<section class="section" aria-labelledby="upcoming-title">
  <div class="container">
    <div class="section-head">
      <h2 id="upcoming-title">${L("Próximos", "Upcoming")}</h2>
      ${sub ? `<a class="text-link" href="${esc(sub)}" rel="noopener noreferrer"><span>${L("Suscribirse al calendario", "Subscribe to the calendar")}</span>${icon("arrow")}</a>` : ""}
    </div>
    ${c.upcoming.length
      ? `<ul class="event-list" role="list" data-upcoming>${c.upcoming.map((e) => eventItem(c, e)).join("")}</ul>`
      : ""}
    <div class="empty-state" data-empty-upcoming${c.upcoming.length ? " hidden" : ""}>
      <p class="serif">${L("Por ahora no hay encuentros públicos programados.", "There are no public gatherings scheduled right now.")}</p>
      <p>${L("Las nuevas fechas aparecerán aquí en cuanto se confirmen.", "New dates will appear here as soon as they are confirmed.")} <a href="${c.link("contact")}">${L("Escríbenos", "Write to us")}</a> ${L("si deseas recibir información.", "if you would like to hear about them.")}</p>
    </div>
    <p class="meta calendar-note">${L(`Horarios en hora del centro de México, salvo que se indique otra zona.`, `Times shown in Central Mexico time unless another zone is indicated.`)}</p>
  </div>
</section>
${c.past.length ? `
<section class="section section--alt" aria-labelledby="past-title">
  <div class="container">
    <h2 id="past-title" class="past-title">${L("Encuentros pasados", "Past gatherings")}</h2>
    <ul class="event-list event-list--past" role="list" data-past>${c.past.slice(0, 24).map((e) => eventItem(c, e, { past: true })).join("")}</ul>
  </div>
</section>` : ""}
${c.albums.length ? `
<section class="section" aria-labelledby="memories-title">
  <div class="container">
    <div class="section-head">
      <div><p class="kicker">${L("Galería", "Gallery")}</p><h2 id="memories-title">${L("Memoria de los encuentros", "Memory of our gatherings")}</h2></div>
      ${textLink(c.link("gallery"), L("Todos los álbumes", "All albums"))}
    </div>
    ${albumCard(c, c.albums[0], { level: 3 })}
  </div>
</section>` : ""}`;
  },
};

export const gallery = {
  key: "gallery",
  section: "gallery",
  path: { es: "es/galeria/", en: "en/gallery/" },
  title: { es: "Galería", en: "Gallery" },
  description: {
    es: "Álbumes fotográficos de encuentros, ceremonias autorizadas y la vida de las comunidades con las que caminamos.",
    en: "Photo albums of gatherings, authorised ceremonies and the life of the communities we walk with.",
  },
  render(c) {
    const L = c.L;
    return `
${pageHeader(c, {
  kicker: L("Galería", "Gallery"),
  title: L("Memoria de los encuentros", "Memory of our gatherings"),
  lead: L("Imágenes compartidas con autorización de las personas y comunidades que aparecen en ellas.", "Images shared with the permission of the people and communities who appear in them."),
  seed: 21,
})}
<section class="section">
  <div class="container">
    ${c.albums.length
      ? `<ul class="album-list" role="list">${c.albums.map((a, i) => `<li>${albumCard(c, a, { level: 2, eager: i === 0 })}</li>`).join("")}</ul>`
      : `<div class="empty-state"><p class="serif">${L("Los primeros álbumes están en preparación.", "The first albums are being prepared.")}</p><p>${L("Pronto compartiremos aquí imágenes de nuestros encuentros.", "Images from our gatherings will be shared here soon.")}</p></div>`}
  </div>
</section>`;
  },
};

export function albumRoute(a, i, all) {
  return {
    key: `album:${a.slug}`,
    section: "gallery",
    path: { es: `es/galeria/${a.slug}/`, en: `en/gallery/${a.slug}/` },
    title: a.title,
    description: {
      es: pick(a.description, "es").split("\n")[0] || `Álbum fotográfico: ${a.title.es}.`,
      en: pick(a.description, "en").split("\n")[0] || `Photo album: ${a.title.en}.`,
    },
    noindex: a.draft,
    ogImage: a.share,
    ogImageAlt: { es: pick(a.cover.alt, "es") || a.title.es, en: pick(a.cover.alt, "en") || a.title.en },
    shareTitle: { es: `${a.title.es} · Camino del Agua`, en: `${a.title.en} · Camino del Agua` },
    render(c) {
      const L = c.L;
      const prev = all[i - 1], next = all[i + 1];
      const desc = pick(a.description, c.lang);
      const place = pick(a.place, c.lang);
      const n = a.photos.length;
      return `
<header class="album-header">
  <div class="container">
    <p class="kicker"><a href="${c.link("gallery")}">${L("Galería", "Gallery")}</a></p>
    <h1>${esc(pick(a.title, c.lang))}</h1>
    <p class="meta album-meta">${a.date ? `<span>${esc(fmtAlbumDate(c, a.date))}</span>` : ""}${place ? `<span>${esc(place)}</span>` : ""}<span>${n} ${L("fotografías", "photographs")}</span>${a.credit ? `<span>${L("Fotografías", "Photographs")}: ${esc(a.credit)}</span>` : ""}${a.draft ? `<span class="provisional">${L("Borrador: no se publica", "Draft: not published")}</span>` : ""}</p>
    ${desc ? `<div class="prose album-desc">${richText(desc)}</div>` : ""}
    <div class="album-actions" data-album-actions hidden>
      <button class="button" type="button" data-present>${icon("play")}<span>${L("Ver presentación en pantalla completa", "Watch full-screen slideshow")}</span></button>
    </div>
  </div>
</header>

<section class="slideshow" aria-roledescription="${L("carrusel", "carousel")}" aria-label="${esc(pick(a.title, c.lang))}" data-slideshow
  data-label-slide="${L("Fotografía {n} de {total}", "Photograph {n} of {total}")}"
  data-label-open="${L("Ver en pantalla completa", "View full screen")}">
  <ul class="slides" role="list" tabindex="0" aria-label="${L("Fotografías. Desplázate horizontalmente o usa las flechas.", "Photographs. Scroll sideways or use the arrow keys.")}" data-slides>
    ${a.photos.map((p, k) => {
      const cap = pick(p.caption, c.lang);
      const ratio = p.width && p.height ? p.width / p.height : 1.5;
      return `<li class="slide" data-index="${k}" data-ratio="${ratio.toFixed(3)}" aria-label="${L(`Fotografía ${k + 1} de ${n}`, `Photograph ${k + 1} of ${n}`)}">
      <figure>
        <button class="slide-frame" type="button" data-open="${k}" aria-label="${L("Ampliar", "Enlarge")}: ${esc(photoAlt(c, a, p, k))}">
          ${picture(c, a, p, { sizes: "(min-width: 64rem) 70vw, 92vw", alt: photoAlt(c, a, p, k), loading: k < 2 ? "eager" : "lazy", fetchpriority: k === 0 ? "high" : "" })}
        </button>
        ${cap ? `<figcaption>${esc(cap)}</figcaption>` : ""}
      </figure>
    </li>`;
    }).join("")}
  </ul>
  <div class="container slideshow-controls" data-controls hidden>
    <p class="slide-counter" aria-live="polite" data-counter><span data-current>01</span> <span class="total">/ ${String(n).padStart(2, "0")}</span></p>
    <div class="slide-progress" aria-hidden="true"><span data-progress></span></div>
    <button class="round-btn" type="button" data-prev aria-label="${L("Fotografía anterior", "Previous photograph")}">${icon("prev")}</button>
    <button class="round-btn" type="button" data-next aria-label="${L("Fotografía siguiente", "Next photograph")}">${icon("next")}</button>
    <button class="round-btn" type="button" data-open-current aria-label="${L("Ver en pantalla completa", "View full screen")}">${icon("expand")}</button>
  </div>
</section>

<section class="section" aria-labelledby="all-photos">
  <div class="container">
    <h2 id="all-photos" class="grid-title">${L("Todas las fotografías", "All photographs")}</h2>
    <ul class="photo-grid" role="list">
      ${a.photos.map((p, k) => `<li><button type="button" data-open="${k}" aria-label="${L("Ampliar", "Enlarge")}: ${esc(photoAlt(c, a, p, k))}">${picture(c, a, p, { sizes: "(min-width: 48rem) 33vw, 50vw", alt: "" })}</button></li>`).join("")}
    </ul>
    ${a.credit ? `<p class="meta photo-credit">${L("Fotografías", "Photographs")}: ${esc(a.credit)}</p>` : ""}
  </div>
</section>

<dialog class="lightbox" data-lightbox aria-label="${esc(pick(a.title, c.lang))}">
  <div class="lightbox-top">
    <p class="slide-counter" data-lb-counter></p>
    <div class="lightbox-tools">
      <button class="round-btn play-btn" type="button" data-lb-play aria-pressed="false" aria-label="${L("Reproducir presentación", "Play slideshow")}">${icon("play")}${icon("pause")}</button>
      <button class="round-btn fs-btn" type="button" data-lb-fs aria-pressed="false" aria-label="${L("Pantalla completa", "Full screen")}" hidden>${icon("expand")}${icon("shrink")}</button>
      <button class="round-btn" type="button" data-lb-close aria-label="${L("Cerrar", "Close")}">${icon("close")}</button>
    </div>
  </div>
  <div class="lightbox-stage" data-lb-stage></div>
  <div class="lightbox-bottom">
    <p class="lightbox-caption" data-lb-caption aria-live="polite"></p>
    <div class="lightbox-nav">
      <button class="round-btn" type="button" data-lb-prev aria-label="${L("Fotografía anterior", "Previous photograph")}">${icon("prev")}</button>
      <button class="round-btn" type="button" data-lb-next aria-label="${L("Fotografía siguiente", "Next photograph")}">${icon("next")}</button>
    </div>
  </div>
</dialog>
<script type="application/json" data-photos>${JSON.stringify(a.photos.map((p, k) => ({
  src: c.asset(`albums/${a.slug}/${(p.sizes.at(-1) || {}).file || p.fallback}`),
  srcset: p.sizes.map((s) => `${c.asset(`albums/${a.slug}/${s.file}`)} ${s.w}w`).join(", "),
  w: p.width, h: p.height,
  alt: photoAlt(c, a, p, k),
  caption: pick(p.caption, c.lang),
}))).replace(/</g, "\\u003c")}</script>

${prev || next ? `<nav class="container album-pager" aria-label="${L("Otros álbumes", "Other albums")}">
  ${prev ? `<a href="${c.link(`album:${prev.slug}`)}" rel="prev"><span class="meta">${L("Más reciente", "Newer")}</span><span class="serif">${esc(pick(prev.title, c.lang))}</span></a>` : "<span></span>"}
  ${next ? `<a href="${c.link(`album:${next.slug}`)}" rel="next" class="next"><span class="meta">${L("Anterior", "Older")}</span><span class="serif">${esc(pick(next.title, c.lang))}</span></a>` : "<span></span>"}
</nav>` : ""}`;
    },
  };
}
