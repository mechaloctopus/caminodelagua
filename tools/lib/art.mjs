// Original generative artwork, emitted as inline SVG so it follows the theme.
// No borrowed cultural motifs: horizon, earth, sun/moon, water lines.

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n) => Math.round(n * 10) / 10;

// Smooth closed path through points using Catmull-Rom -> cubic bezier.
function smooth(points) {
  let d = `M${r1(points[0][0])} ${r1(points[0][1])}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${r1(c1[0])} ${r1(c1[1])} ${r1(c2[0])} ${r1(c2[1])} ${r1(p2[0])} ${r1(p2[1])}`;
  }
  return d;
}

// A ridgeline: base y, amplitude, with a valley carved around `valley` x.
function ridge({ seed, width, height, base, amp, step = 40, valley = null, valleyWidth = 260, from = 0, to = width, lift = 0 }) {
  const rand = rng(seed);
  const pts = [];
  let phase = rand() * 10;
  for (let x = from; x <= to + 0.1; x += step) {
    const n = Math.sin(x / 210 + phase) * 0.5 + Math.sin(x / 97 + phase * 2) * 0.25 + (rand() - 0.5) * 0.35;
    let h = amp * (0.55 + n * 0.6);
    if (valley !== null) {
      const dist = Math.abs(x - valley) / valleyWidth;
      h *= Math.min(1, dist * dist);
    }
    const edgeLift = lift * Math.pow(Math.abs(x - width / 2) / (width / 2), 2);
    pts.push([x, base - h - edgeLift]);
  }
  return `${smooth(pts)} L${to} ${height} L${from} ${height} Z`;
}

function bird(x, y, s, tilt = 0) {
  return `<path class="bird" transform="translate(${x} ${y}) rotate(${tilt}) scale(${s})" d="M-12 2 C-8 -3 -4 -4 0 1 C4 -4 8 -3 12 2"/>`;
}

/** Home hero landscape: mesas, a sun (moon at night), a river of lines, two distant birds. */
export function heroArt({ title = "" } = {}) {
  const W = 1600, H = 1000;
  const hx = 820, hy = 640; // river source on the horizon
  const river = [];
  const N = 34;
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1);
    const sx = hx - 26 + t * 52;
    const ex = -120 + t * (W + 240);
    const c1x = sx + (t - 0.5) * 60 - 70;
    const c2x = ex * 0.55 + 640 * 0.45 + (t - 0.5) * 380;
    river.push(`<path d="M${r1(sx)} ${hy} C${r1(c1x)} ${hy + 120} ${r1(c2x)} ${hy + 170} ${r1(ex)} ${H + 10}"/>`);
  }
  return `<svg class="art" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${title}" focusable="false">
  <g class="sunset">
    <circle class="sun-ring" cx="1130" cy="420" r="196"/>
    <circle class="sun-ring" cx="1130" cy="420" r="262"/>
    <circle class="sun-ring" cx="1130" cy="420" r="340"/>
    <circle class="sun" cx="1130" cy="420" r="124"/>
  </g>
  <g class="birds">${bird(1010, 300, 1.4, -6)}${bird(1062, 322, 1.1, 4)}</g>
  <path class="far" d="${ridge({ seed: 7, width: W, height: H, base: hy + 6, amp: 210, valley: hx, valleyWidth: 420, step: 50 })}"/>
  <path class="mid" d="${ridge({ seed: 19, width: W, height: H, base: hy + 52, amp: 150, valley: hx, valleyWidth: 520, step: 45, lift: 60 })}"/>
  <g class="river">${river.join("")}</g>
  <path class="near" d="${ridge({ seed: 31, width: W, height: H, base: 1010, amp: 250, step: 40, from: -40, to: 520, lift: 0 })}"/>
  <path class="near" d="${ridge({ seed: 43, width: W, height: H, base: 1010, amp: 230, step: 40, from: 1120, to: 1640 })}"/>
  <path class="front" d="${ridge({ seed: 57, width: W, height: H, base: 1040, amp: 120, step: 40, from: -40, to: 300 })}"/>
  <path class="front" d="${ridge({ seed: 61, width: W, height: H, base: 1040, amp: 110, step: 40, from: 1340, to: 1640 })}"/>
</svg>`;
}

/** Slim panoramic band for interior page headers. */
export function bandArt(seed = 3, { sun = true } = {}) {
  const W = 1600, H = 280;
  const rand = rng(seed * 101);
  const sx = 200 + rand() * 1200;
  const lines = [];
  for (let i = 0; i < 9; i++) {
    const y = 214 + i * 8;
    const ph = rand() * 6;
    let d = `M-20 ${y}`;
    for (let x = 0; x <= W + 40; x += 80) d += ` Q${x + 40} ${r1(y + Math.sin(x / 120 + ph) * 3)} ${x + 80} ${y}`;
    lines.push(`<path d="${d}"/>`);
  }
  return `<svg class="art page-band" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
  ${sun ? `<circle class="sun-ring" cx="${r1(sx)}" cy="110" r="78"/><circle class="sun" cx="${r1(sx)}" cy="110" r="46"/>` : ""}
  <path class="far" d="${ridge({ seed: seed * 3 + 1, width: W, height: H, base: 210, amp: 110, step: 50 })}"/>
  <path class="mid" d="${ridge({ seed: seed * 5 + 2, width: W, height: H, base: 238, amp: 70, step: 40 })}"/>
  <g class="river">${lines.join("")}</g>
</svg>`;
}

/** Provisional emblem: a circular hoop holding two water lines. Neutral, not a cultural symbol. */
export function emblem(cls = "brand-mark", label = "") {
  const aria = label ? `role="img" aria-label="${label}"` : `aria-hidden="true"`;
  return `<svg class="${cls}" viewBox="0 0 64 64" ${aria} focusable="false" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="32" cy="32" r="29" stroke-width="2"/>
  <circle cx="32" cy="32" r="24.5" stroke-width="0.9" opacity="0.55"/>
  <path d="M15.5 28.5c2.75-3.6 5.5-3.6 8.25 0s5.5 3.6 8.25 0 5.5-3.6 8.25 0 5.5 3.6 8.25 0" stroke-width="2.2"/>
  <path d="M15.5 37.5c2.75-3.6 5.5-3.6 8.25 0s5.5 3.6 8.25 0 5.5-3.6 8.25 0 5.5 3.6 8.25 0" stroke-width="2.2"/>
</svg>`;
}

export function rippleDivider() {
  return `<svg class="ripple-divider" viewBox="0 0 120 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round">
  <path d="M2 8c9.6-6 19.4-6 29 0s19.4 6 29 0 19.4-6 29 0 19.4 6 29 0"/>
  <path d="M14 16c8-5 16-5 24 0s16 5 24 0 16-5 24 0 16 5 24 0" opacity="0.55"/>
</svg>`;
}

// Small geometric motifs for projects — generic geometry only.
const motifs = {
  ripples: `<circle cx="32" cy="32" r="4"/><circle cx="32" cy="32" r="12" opacity=".75"/><circle cx="32" cy="32" r="20" opacity=".5"/><circle cx="32" cy="32" r="28" opacity=".3"/>`,
  threads: `<path d="M8 20c8-6 16 6 24 0s16 6 24 0"/><path d="M8 32c8-6 16 6 24 0s16 6 24 0" opacity=".7"/><path d="M8 44c8-6 16 6 24 0s16 6 24 0" opacity=".45"/>`,
  circle: `<circle cx="32" cy="32" r="22"/>${Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return `<circle cx="${r1(32 + Math.cos(a) * 22)}" cy="${r1(32 + Math.sin(a) * 22)}" r="2.6" fill="currentColor" stroke="none"/>`; }).join("")}`,
  spiral: `<path d="${(() => { let d = ""; for (let i = 0; i <= 140; i++) { const a = i / 10; const r = 1.5 + a * 1.85; d += `${i ? "L" : "M"}${r1(32 + Math.cos(a) * r)} ${r1(32 + Math.sin(a) * r)}`; } return d; })()}"/>`,
  contours: `<path d="M6 46c10-14 22-22 30-20s14 10 22 6"/><path d="M6 54c12-10 24-16 32-14s12 8 20 5" opacity=".7"/><path d="M14 36c8-10 16-16 22-15s8 6 14 4" opacity=".45"/><circle cx="44" cy="16" r="5"/>`,
  weave: `<circle cx="24" cy="28" r="14"/><circle cx="40" cy="28" r="14" opacity=".7"/><circle cx="32" cy="42" r="14" opacity=".45"/>`,
};
export function motif(name, cls = "motif") {
  return `<svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round">${motifs[name] || motifs.ripples}</svg>`;
}

/** Eagle (north) and condor (south) flight paths meeting in one circle. */
export function prophecyArt() {
  const W = 400, H = 500;
  const trails = [];
  for (let i = 0; i < 7; i++) {
    const o = i * 7;
    trails.push(`<path class="trail" d="M${-20 + o} ${40 + o * 0.6} C ${120 + o} ${60 + o}, ${150} ${180}, 200 ${250}" opacity="${r1(1 - i * 0.12)}"/>`);
    trails.push(`<path class="trail" d="M${420 - o} ${470 - o * 0.6} C ${280 - o} ${440 - o}, ${250} ${320}, 200 ${250}" opacity="${r1(1 - i * 0.12)}"/>`);
  }
  return `<svg class="art" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round">
  <g>${trails.join("")}</g>
  <circle class="pulse" cx="200" cy="250" r="38" stroke-width="1.2"/>
  <circle class="pulse" cx="200" cy="250" r="58" stroke-opacity=".5"/>
  <circle class="pulse" cx="200" cy="250" r="84" stroke-opacity=".25"/>
  <circle cx="200" cy="250" r="5" fill="currentColor" stroke="none"/>
  <path class="wing wing--north" d="M84 64 c6-5 10-5 14 0 c4-5 8-5 14 0" stroke-width="1.6"/>
  <path class="wing wing--south" d="M288 432 c6-5 10-5 14 0 c4-5 8-5 14 0" stroke-width="1.6"/>
</svg>`;
}

/** Five suns: concentric cycles, the fifth drawn solid. */
export function sunsArt() {
  const rings = [150, 122, 96, 72, 48].map((r, i) => `<circle class="turn" cx="200" cy="250" r="${r}" ${i === 4 ? 'stroke-width="1.6"' : `opacity="${r1(0.3 + i * 0.12)}" stroke-dasharray="${2 + i} ${6 - i}"`}/>`);
  const rays = Array.from({ length: 20 }, (_, i) => { const a = (i / 20) * Math.PI * 2; return `<path d="M${r1(200 + Math.cos(a) * 160)} ${r1(250 + Math.sin(a) * 160)} L${r1(200 + Math.cos(a) * 176)} ${r1(250 + Math.sin(a) * 176)}" opacity=".5"/>`; }).join("");
  return `<svg class="art" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round">${rings.join("")}<g class="rays">${rays}</g><circle cx="200" cy="250" r="16" fill="currentColor" stroke="none" opacity=".85"/></svg>`;
}

/** Sun setting into a line of earth, and rising again. */
export function dawnArt() {
  const lines = Array.from({ length: 12 }, (_, i) => `<path d="M0 ${300 + i * 16} H400" stroke-opacity="${r1(0.9 - i * 0.06)}"/>`).join("");
  return `<svg class="art" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round">
  <g class="rise"><path d="M110 300 A90 90 0 0 1 290 300" stroke-width="1.5"/>
  <path d="M80 300 A120 120 0 0 1 320 300" opacity=".45"/>
  <path d="M50 300 A150 150 0 0 1 350 300" opacity=".25"/></g>
  <g class="horizon">${lines}</g>
</svg>`;
}

/** Abya Yala: a north–south river of points, joined by one flowing line. Not a map. */
export function continentArt() {
  const rand = rng(77);
  const pts = [];
  for (let i = 0; i <= 26; i++) {
    const t = i / 26;
    const x = 200 + Math.sin(t * Math.PI * 2.2 + 0.6) * 90 * (1 - t * 0.35) + (rand() - 0.5) * 18;
    const y = 30 + t * 440;
    pts.push([x, y]);
  }
  const dots = pts.map(([x, y], i) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${i % 5 === 0 ? 4 : 2.2}" fill="currentColor" stroke="none" fill-opacity="${i % 5 === 0 ? 1 : 0.6}"/>`).join("");
  const echo = pts.map(([x, y]) => [x + 26, y + 8]);
  return `<svg class="art" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round">
  <path class="current" d="${smooth(pts)}" stroke-width="1.3"/>
  <path class="current current--echo" d="${smooth(echo)}" opacity=".35"/>
  <path class="current current--echo" d="${smooth(pts.map(([x, y]) => [x - 22, y - 6]))}" opacity=".25"/>
  <g class="points">${dots}</g>
</svg>`;
}

/** Water-lines composition used for the flagship documentary until film stills exist. */
export function waterArt(seed = 11) {
  const rand = rng(seed);
  const lines = [];
  for (let i = 0; i < 26; i++) {
    const y = 40 + i * 17;
    const amp = 4 + rand() * 9;
    const ph = rand() * 6;
    let d = `M-10 ${y}`;
    for (let x = 0; x <= 420; x += 30) d += ` L${x} ${r1(y + Math.sin(x / 48 + ph + i * 0.3) * amp)}`;
    lines.push(`<path class="wave" d="${d}" opacity="${r1(0.25 + (i % 4) * 0.18)}"/>`);
  }
  return `<svg class="art" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><g class="waves">${lines.join("")}</g><circle class="glow" cx="290" cy="120" r="40" fill="var(--art-sun)" stroke="none" opacity=".9"/></svg>`;
}

// Interface icons (stroke, 24 grid)
const icons = {
  arrow: `<svg class="arrow" viewBox="0 0 28 12" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h25M21 1l5 5-5 5"/></svg>`,
  prev: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H4M10 6l-6 6 6 6"/></svg>`,
  next: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M14 6l6 6-6 6"/></svg>`,
  close: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>`,
  moon: `<svg class="icon-moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>`,
  sun: `<svg class="icon-sun" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  place: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>`,
  screen: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="12" rx="1.5"/><path d="M8.5 20h7M12 16.5V20"/></svg>`,
  play: `<svg class="icon-play" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor"><path d="M8 5.5v13l10.5-6.5z"/></svg>`,
  pause: `<svg class="icon-pause" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor"><rect x="7" y="5.5" width="3.2" height="13" rx=".6"/><rect x="13.8" y="5.5" width="3.2" height="13" rx=".6"/></svg>`,
  shrink: `<svg class="icon-shrink" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>`,
  expand: `<svg class="icon-expand" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>`,
};
export const icon = (n) => icons[n];
