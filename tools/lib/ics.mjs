// Minimal, dependency-free iCalendar (RFC 5545) reader for Google Calendar feeds,
// plus a writer for single-event .ics downloads.

// ---- Time zones ---------------------------------------------------------------
function tzOffsetMs(utcMs, tz) {
  const f = new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const p = Object.fromEntries(f.formatToParts(new Date(utcMs)).map((x) => [x.type, x.value]));
  const asUTC = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
  return asUTC - utcMs;
}
/** Wall-clock components in `tz` -> UTC epoch ms. */
export function zonedToUtc(y, mo, d, h, mi, s, tz) {
  const guess = Date.UTC(y, mo - 1, d, h, mi, s);
  if (!tz) return guess;
  let t = guess - tzOffsetMs(guess, tz);
  t = guess - tzOffsetMs(t, tz);
  return t;
}

// ---- Parsing --------------------------------------------------------------------
function unfold(text) { return text.replace(/\r\n/g, "\n").replace(/\n[ \t]/g, ""); }
function unescapeText(v) { return v.replace(/\\n/gi, "\n").replace(/\\([,;\\])/g, "$1"); }

function parseLine(line) {
  const m = line.match(/^([^:;]+)((?:;[^:]*)?):(.*)$/);
  if (!m) return null;
  const params = {};
  for (const p of m[2].split(";").filter(Boolean)) {
    const [k, ...v] = p.split("=");
    params[k.toUpperCase()] = v.join("=").replace(/^"|"$/g, "");
  }
  return { name: m[1].toUpperCase(), params, value: m[3] };
}

function parseDate(prop, defaultTz) {
  const v = prop.value.trim();
  if (prop.params.VALUE === "DATE" || /^\d{8}$/.test(v)) {
    return { allDay: true, y: +v.slice(0, 4), mo: +v.slice(4, 6), d: +v.slice(6, 8), h: 0, mi: 0, s: 0, tz: null, utc: Date.UTC(+v.slice(0, 4), +v.slice(4, 6) - 1, +v.slice(6, 8)) };
  }
  const m = v.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})(Z?)$/);
  if (!m) return null;
  const [, y, mo, d, h, mi, s, z] = m.map((x, i) => (i && i < 7 ? +x : x));
  const tz = z ? "UTC" : prop.params.TZID || defaultTz;
  return { allDay: false, y, mo, d, h, mi, s, tz, utc: z ? Date.UTC(y, mo - 1, d, h, mi, s) : zonedToUtc(y, mo, d, h, mi, s, tz) };
}

export function parseICS(text, { defaultTz = "America/Mexico_City" } = {}) {
  const lines = unfold(text).split("\n");
  const calTz = (lines.find((l) => l.startsWith("X-WR-TIMEZONE:")) || "").split(":")[1]?.trim() || defaultTz;
  const events = [];
  let cur = null;
  for (const raw of lines) {
    if (raw === "BEGIN:VEVENT") { cur = { props: {}, multi: {} }; continue; }
    if (raw === "END:VEVENT") { if (cur) events.push(cur); cur = null; continue; }
    if (!cur) continue;
    const p = parseLine(raw);
    if (!p) continue;
    if (p.name === "EXDATE" || p.name === "RDATE") (cur.multi[p.name] ||= []).push(p);
    else cur.props[p.name] = p;
  }
  return { calTz, events };
}

// ---- Recurrence (common FREQ/INTERVAL/COUNT/UNTIL/BYDAY subset) --------------------
const DAYS = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];

function expand(start, rruleStr, windowStart, windowEnd, exdates) {
  const rule = Object.fromEntries(rruleStr.split(";").map((kv) => kv.split("=")));
  const freq = rule.FREQ;
  const interval = +(rule.INTERVAL || 1);
  const count = rule.COUNT ? +rule.COUNT : Infinity;
  const until = rule.UNTIL ? parseDate({ value: rule.UNTIL, params: {} }, start.tz)?.utc ?? Infinity : Infinity;
  const byday = rule.BYDAY ? rule.BYDAY.split(",") : null;
  const out = [];
  let n = 0;
  const mk = (y, mo, d) => {
    const dt = new Date(Date.UTC(y, mo - 1, d));
    return { y: dt.getUTCFullYear(), mo: dt.getUTCMonth() + 1, d: dt.getUTCDate() };
  };
  const utcOf = (c) => (start.allDay ? Date.UTC(c.y, c.mo - 1, c.d) : zonedToUtc(c.y, c.mo, c.d, start.h, start.mi, start.s, start.tz));
  const push = (c) => {
    const t = utcOf(c);
    if (t < start.utc) return true;
    if (t > until || n >= count) return false;
    n++;
    if (!exdates.has(t) && t >= windowStart && t <= windowEnd) out.push({ ...c, utc: t });
    return t <= windowEnd;
  };

  for (let i = 0; i < 2000; i++) {
    if (freq === "DAILY") {
      if (!push(mk(start.y, start.mo, start.d + i * interval))) break;
    } else if (freq === "WEEKLY") {
      const base = mk(start.y, start.mo, start.d + i * 7 * interval);
      const dow = new Date(Date.UTC(base.y, base.mo - 1, base.d)).getUTCDay();
      const days = byday ? byday.map((b) => DAYS.indexOf(b.slice(-2))).filter((x) => x >= 0).sort() : [dow];
      let cont = true;
      for (const wd of days) { if (!push(mk(base.y, base.mo, base.d - dow + wd))) { cont = false; break; } }
      if (!cont) break;
    } else if (freq === "MONTHLY") {
      const mo0 = start.mo - 1 + i * interval;
      const y = start.y + Math.floor(mo0 / 12), mo = (mo0 % 12) + 1;
      if (byday && /^-?\d/.test(byday[0])) {
        const m = byday[0].match(/^(-?\d)(\w\w)$/);
        const nth = +m[1], wd = DAYS.indexOf(m[2]);
        let day;
        if (nth > 0) { const first = new Date(Date.UTC(y, mo - 1, 1)).getUTCDay(); day = 1 + ((wd - first + 7) % 7) + (nth - 1) * 7; }
        else { const last = new Date(Date.UTC(y, mo, 0)); day = last.getUTCDate() - ((last.getUTCDay() - wd + 7) % 7); }
        if (!push({ y, mo, d: day })) break;
      } else {
        const dim = new Date(Date.UTC(y, mo, 0)).getUTCDate();
        if (start.d <= dim && !push({ y, mo, d: start.d })) break;
      }
    } else if (freq === "YEARLY") {
      if (!push({ y: start.y + i * interval, mo: start.mo, d: start.d })) break;
    } else break;
  }
  return out;
}

// ---- Normalisation to public event objects -------------------------------------------
const PRIVATE_TAG = /#(privado|private|interno)\b/i;
const PUBLIC_STRIP = /#(publico|público|public)\b/gi;

function stripHtml(s) {
  return s
    .replace(/<br\s*\/?>/gi, "\n").replace(/<\/p>/gi, "\n\n").replace(/<li>/gi, "\n• ")
    .replace(/<a [^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/gi, (_, h, t) => (t.includes(h) || h.includes(t) ? h : `${t} (${h})`))
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/\n{3,}/g, "\n\n").trim();
}

/** "Título | Title" and descriptions with an [EN] marker become bilingual fields. */
function bilingual(s) {
  const [es, en] = s.split(/\s+\|\s+/);
  return { es: es.trim(), en: (en ?? es).trim() };
}
function bilingualDesc(s) {
  const m = s.split(/^\s*\[EN\]\s*$/im);
  if (m.length > 1) return { es: m[0].replace(/^\s*\[ES\]\s*$/im, "").trim(), en: m[1].trim() };
  return { es: s.trim(), en: s.trim() };
}

export function toPublicEvents(text, { defaultTz, windowDays = 400, now = Date.now() } = {}) {
  const { calTz, events } = parseICS(text, { defaultTz });
  const winStart = now - windowDays * 864e5, winEnd = now + windowDays * 864e5;
  const overrides = new Map();
  const out = [];

  for (const e of events) {
    const P = e.props;
    const cls = (P.CLASS?.value || "PUBLIC").toUpperCase();
    const summaryRaw = unescapeText(P.SUMMARY?.value || "");
    const descRaw = stripHtml(unescapeText(P.DESCRIPTION?.value || ""));
    if (cls !== "PUBLIC" || PRIVATE_TAG.test(summaryRaw) || PRIVATE_TAG.test(descRaw)) continue;
    if (!P.DTSTART || !summaryRaw.trim()) continue;

    const start = parseDate(P.DTSTART, calTz);
    if (!start) continue;
    let end = P.DTEND ? parseDate(P.DTEND, calTz) : null;
    let durMs = end ? end.utc - start.utc : start.allDay ? 864e5 : 3600e3;
    if (!end && P.DURATION) {
      const m = P.DURATION.value.match(/P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?)?/);
      if (m) durMs = ((+m[1] || 0) * 24 * 3600 + (+m[2] || 0) * 3600 + (+m[3] || 0) * 60) * 1000;
    }

    let desc = descRaw.replace(PUBLIC_STRIP, "");
    let album = "";
    desc = desc.replace(/^\s*(?:album|álbum)\s*:\s*([\w-]+)\s*$/im, (_, s) => { album = s; return ""; });
    let link = "";
    desc = desc.replace(/^\s*(?:registro|registration|link|enlace)\s*:\s*(https?:\/\/\S+)\s*$/im, (_, u) => { link = u; return ""; });
    const location = unescapeText(P.LOCATION?.value || "").trim();
    const online = /^https?:\/\//.test(location);

    const base = {
      uid: P.UID?.value || `${start.utc}-${summaryRaw}`,
      title: bilingual(summaryRaw.replace(PUBLIC_STRIP, "").trim()),
      description: bilingualDesc(desc.trim()),
      location: online ? "" : location,
      onlineUrl: online ? location : "",
      url: link || (P.URL?.value || ""),
      album,
      allDay: start.allDay,
      tz: start.allDay ? null : (start.tz === "UTC" ? calTz : start.tz),
      status: (P.STATUS?.value || "CONFIRMED").toUpperCase() === "CANCELLED" || /\b(cancelado|cancelled|canceled)\b/i.test(summaryRaw) ? "cancelled" : /pospuesto|postponed/i.test(summaryRaw) ? "postponed" : "scheduled",
    };

    if (P["RECURRENCE-ID"]) {
      const rid = parseDate(P["RECURRENCE-ID"], calTz);
      overrides.set(`${base.uid}@${rid?.utc}`, { ...base, start: start.utc, end: start.utc + durMs });
      continue;
    }

    if (P.RRULE) {
      const ex = new Set((e.multi.EXDATE || []).flatMap((p) => p.value.split(",").map((v) => parseDate({ ...p, value: v }, calTz)?.utc)));
      for (const occ of expand(start, P.RRULE.value, winStart, winEnd, ex)) {
        out.push({ ...base, id: `${base.uid}@${occ.utc}`, start: occ.utc, end: occ.utc + durMs });
      }
    } else if (start.utc + durMs >= winStart && start.utc <= winEnd) {
      out.push({ ...base, id: `${base.uid}@${start.utc}`, start: start.utc, end: start.utc + durMs });
    }
  }

  const merged = out.map((e) => overrides.get(e.id) ? { ...overrides.get(e.id), id: e.id } : e);
  for (const [id, o] of overrides) if (!merged.some((e) => e.id === id)) merged.push({ ...o, id });
  return merged
    .filter((e) => e.start >= winStart && e.start <= winEnd)
    .sort((a, b) => a.start - b.start)
    .map((e) => ({ ...e, start: new Date(e.start).toISOString(), end: new Date(e.end).toISOString() }));
}

// ---- Writer ------------------------------------------------------------------------------
const icsEsc = (s) => String(s || "").replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");
const icsDate = (iso) => iso.replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const icsDay = (iso) => iso.slice(0, 10).replace(/-/g, "");
function fold(line) {
  const out = [];
  while (line.length > 74) { out.push(line.slice(0, 74)); line = " " + line.slice(74); }
  out.push(line);
  return out.join("\r\n");
}

export function eventToICS(e, lang, prodName = "Camino del Agua A.C.") {
  const title = e.title[lang] || e.title.es;
  const desc = [e.description[lang] || e.description.es, e.url].filter(Boolean).join("\n\n");
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", `PRODID:-//${prodName}//ES`, "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${icsEsc(e.id)}`,
    `DTSTAMP:${icsDate(new Date().toISOString())}`,
    e.allDay ? `DTSTART;VALUE=DATE:${icsDay(e.start)}` : `DTSTART:${icsDate(e.start)}`,
    e.allDay ? `DTEND;VALUE=DATE:${icsDay(e.end)}` : `DTEND:${icsDate(e.end)}`,
    `SUMMARY:${icsEsc(title)}`,
    desc && `DESCRIPTION:${icsEsc(desc)}`,
    (e.location || e.onlineUrl) && `LOCATION:${icsEsc(e.location || e.onlineUrl)}`,
    e.status === "cancelled" && "STATUS:CANCELLED",
    "END:VEVENT", "END:VCALENDAR",
  ].filter(Boolean);
  return lines.map(fold).join("\r\n") + "\r\n";
}
