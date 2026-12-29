/* Camino del Agua — progressive enhancement. Every page works without this file. */

const root = document.documentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/* Theme ------------------------------------------------------------------- */
function initTheme() {
  const btn = document.querySelector("[data-theme-toggle]");
  if (!btn) return;
  const sync = () => {
    const dark = root.getAttribute("data-theme") === "dark";
    btn.setAttribute("aria-pressed", String(dark));
    btn.setAttribute("aria-label", dark ? btn.dataset.labelLight : btn.dataset.labelDark);
    const meta = document.querySelectorAll('meta[name="theme-color"]');
    meta.forEach((m) => m.setAttribute("content", dark ? "#161412" : "#f5efe4"));
  };
  btn.hidden = false;
  sync();
  btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("cda-theme", next); } catch (e) { /* private mode */ }
    sync();
  });
  // Follow the system while the visitor has not chosen.
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    let saved = null;
    try { saved = localStorage.getItem("cda-theme"); } catch (err) { /* ignore */ }
    if (!saved) { root.setAttribute("data-theme", e.matches ? "dark" : "light"); sync(); }
  });
}

/* Mobile menu -------------------------------------------------------------- */
function initMenu() {
  const btn = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("[data-nav]");
  if (!btn || !nav) return;
  btn.hidden = false;
  const label = btn.querySelector(".label");
  const mq = window.matchMedia("(max-width: 56rem)");

  const setOpen = (open, { focus = true } = {}) => {
    btn.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    label.textContent = open ? btn.dataset.labelClose : btn.dataset.labelOpen;
    if (mq.matches) nav.inert = !open;
    if (open && focus) nav.querySelector("a")?.focus();
  };
  const apply = () => { nav.inert = mq.matches && btn.getAttribute("aria-expanded") !== "true"; if (!mq.matches) setOpen(false, { focus: false }); };
  apply();
  mq.addEventListener("change", apply);

  btn.addEventListener("click", () => setOpen(btn.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") { setOpen(false); btn.focus(); }
  });
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false, { focus: false }); });
}

/* Header hairline once the page scrolls ----------------------------------------- */
function initHeader() {
  const header = document.querySelector("[data-header]");
  if (!header) return;
  const sentinel = document.createElement("div");
  sentinel.setAttribute("aria-hidden", "true");
  sentinel.style.cssText = "position:absolute;top:0;height:1px;width:1px";
  document.body.prepend(sentinel);
  new IntersectionObserver(([e]) => header.classList.toggle("is-scrolled", !e.isIntersecting)).observe(sentinel);
}

/* Gentle reveal for content below the fold ---------------------------------------------- */
function initReveal() {
  if (reduceMotion.matches || !("IntersectionObserver" in window)) return;
  const targets = document.querySelectorAll("main .section > .container, main .quiet-line > .container, main .project, main .prophecy-grid > *, main .album-list > li");
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("reveal-in");
      e.target.classList.remove("reveal-pending");
      io.unobserve(e.target);
    }
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
  const vh = window.innerHeight;
  targets.forEach((el) => {
    if (el.getBoundingClientRect().top > vh * 0.92) {
      el.classList.add("reveal-pending");
      io.observe(el);
    }
  });
}

/* Pause drawing animations while they are off screen ----------------------------------------- */
function initArt() {
  if (reduceMotion.matches || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) e.target.classList.toggle("is-offscreen", !e.isIntersecting);
  }, { rootMargin: "120px 0px" });
  document.querySelectorAll("svg.art").forEach((svg) => io.observe(svg));
}

/* Move gatherings that ended since the last build out of "upcoming" ------------------------ */
function initEvents() {
  const list = document.querySelector("[data-upcoming]");
  if (!list) return;
  const now = Date.now();
  list.querySelectorAll("[data-event]").forEach((li) => { if (Date.parse(li.dataset.end) < now) li.remove(); });
  if (!list.children.length) {
    list.remove();
    document.querySelector("[data-empty-upcoming]")?.removeAttribute("hidden");
  }
}

initTheme();
initMenu();
initHeader();
initReveal();
initArt();
initEvents();

if (document.querySelector("[data-slideshow]")) import("./gallery.js").then((m) => m.initGallery());
if (document.querySelector("[data-contact-form]")) import("./contact.js").then((m) => m.initContact());
