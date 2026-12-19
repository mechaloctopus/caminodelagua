/* Album slideshow + lightbox. Without JS the slides remain a native,
   swipeable scroll-snap strip and every image is visible. */

const pad = (n) => String(n).padStart(2, "0");

export function initGallery() {
  const show = document.querySelector("[data-slideshow]");
  const track = show.querySelector("[data-slides]");
  const slides = [...track.querySelectorAll(".slide")];
  const controls = show.querySelector("[data-controls]");
  const currentEl = show.querySelector("[data-current]");
  const progress = show.querySelector("[data-progress]");
  const prevBtn = show.querySelector("[data-prev]");
  const nextBtn = show.querySelector("[data-next]");
  const photos = JSON.parse(document.querySelector("[data-photos]").textContent);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let current = 0;

  controls.hidden = false;

  // Keep each frame at its photo's aspect ratio (prevents layout shift while loading).
  slides.forEach((s) => {
    const frame = s.querySelector(".slide-frame");
    frame.style.setProperty("--r", s.dataset.ratio);
  });

  const setCurrent = (i) => {
    current = i;
    slides.forEach((s, k) => s.classList.toggle("is-current", k === i));
    currentEl.textContent = pad(i + 1);
    progress.style.transform = `scaleX(${slides.length > 1 ? i / (slides.length - 1) : 1})`;
    prevBtn.disabled = i === 0;
    nextBtn.disabled = i === slides.length - 1;
  };

  const goTo = (i) => {
    const k = Math.max(0, Math.min(slides.length - 1, i));
    const s = slides[k];
    const left = s.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft);
    track.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
    setCurrent(k);
  };

  // Find the slide nearest the centre as the visitor scrolls or swipes.
  let raf = 0;
  track.addEventListener("scroll", () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const pad = parseFloat(getComputedStyle(track).paddingLeft);
      let best = 0, dist = Infinity;
      slides.forEach((s, k) => {
        const d = Math.abs(s.offsetLeft - pad - track.scrollLeft);
        if (d < dist) { dist = d; best = k; }
      });
      if (track.scrollLeft >= track.scrollWidth - track.clientWidth - 2) best = slides.length - 1;
      if (best !== current) setCurrent(best);
    });
  }, { passive: true });

  prevBtn.addEventListener("click", () => goTo(current - 1));
  nextBtn.addEventListener("click", () => goTo(current + 1));
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(current + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(current - 1); }
    if (e.key === "Home") { e.preventDefault(); goTo(0); }
    if (e.key === "End") { e.preventDefault(); goTo(slides.length - 1); }
  });

  // Drag to scroll with a mouse (touch already scrolls natively).
  let drag = null;
  track.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag = { x: e.clientX, left: track.scrollLeft, moved: false };
    track.style.scrollSnapType = "none";
  });
  window.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 4) drag.moved = true;
    track.scrollLeft = drag.left - dx;
  });
  window.addEventListener("pointerup", () => {
    if (!drag) return;
    const moved = drag.moved;
    track.style.scrollSnapType = "";
    if (moved) {
      const stop = (ev) => { ev.preventDefault(); ev.stopPropagation(); };
      track.addEventListener("click", stop, { capture: true, once: true });
      setTimeout(() => track.removeEventListener("click", stop, { capture: true }), 50);
      goTo(current);
    }
    drag = null;
  });

  setCurrent(0);

  /* Lightbox ---------------------------------------------------------------- */
  const dlg = document.querySelector("[data-lightbox]");
  const stage = dlg.querySelector("[data-lb-stage]");
  const counter = dlg.querySelector("[data-lb-counter]");
  const caption = dlg.querySelector("[data-lb-caption]");
  const lbPrev = dlg.querySelector("[data-lb-prev]");
  const lbNext = dlg.querySelector("[data-lb-next]");
  let lbIndex = 0;
  let opener = null;

  const render = (i) => {
    lbIndex = (i + photos.length) % photos.length;
    const p = photos[lbIndex];
    const img = new Image();
    img.decoding = "async";
    if (p.srcset) { img.srcset = p.srcset; img.sizes = "100vw"; }
    img.src = p.src;
    img.alt = p.alt;
    if (p.w) { img.width = p.w; img.height = p.h; }
    stage.replaceChildren(img);
    counter.innerHTML = "";
    const cur = document.createElement("span");
    cur.textContent = pad(lbIndex + 1);
    const tot = document.createElement("span");
    tot.className = "total";
    tot.textContent = ` / ${pad(photos.length)}`;
    counter.append(cur, tot);
    caption.textContent = p.caption || "";
    // Preload neighbours for a seamless walk through the album.
    [lbIndex + 1, lbIndex - 1].forEach((n) => {
      const q = photos[(n + photos.length) % photos.length];
      const pre = new Image();
      if (q.srcset) { pre.srcset = q.srcset; pre.sizes = "100vw"; }
      pre.src = q.src;
    });
  };

  const open = (i, from) => {
    opener = from || document.activeElement;
    render(i);
    dlg.showModal();
    document.body.style.overflow = "hidden";
  };
  dlg.addEventListener("close", () => {
    document.body.style.overflow = "";
    goTo(lbIndex);
    opener?.focus();
  });

  document.querySelectorAll("[data-open]").forEach((b) => b.addEventListener("click", () => open(+b.dataset.open, b)));
  show.querySelector("[data-open-current]").addEventListener("click", (e) => open(current, e.currentTarget));
  dlg.querySelector("[data-lb-close]").addEventListener("click", () => dlg.close());
  lbPrev.addEventListener("click", () => render(lbIndex - 1));
  lbNext.addEventListener("click", () => render(lbIndex + 1));
  dlg.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); render(lbIndex + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); render(lbIndex - 1); }
  });
  stage.addEventListener("click", (e) => { if (e.target === stage) dlg.close(); });

  // Swipe inside the lightbox
  let sx = null;
  stage.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener("touchend", (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 40) render(lbIndex + (dx < 0 ? 1 : -1));
    sx = null;
  });
}
