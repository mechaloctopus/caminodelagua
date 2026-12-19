#!/usr/bin/env node
// Fetch the organisation's Google Calendar (iCal address) and write approved,
// public event data to data/events.json. Runs in GitHub Actions on a schedule.
//
//   GOOGLE_CALENDAR_ICS_URL=<secret iCal address> node tools/fetch-calendar.mjs
//   node tools/fetch-calendar.mjs --file path/to/calendar.ics   (local testing)
//
// Privacy: events marked Private in Google Calendar, or containing #privado,
// are never written. The iCal address must stay in a GitHub secret.

import fs from "node:fs";
import path from "node:path";
import { ROOT, readJSON } from "./lib/util.mjs";
import { toPublicEvents } from "./lib/ics.mjs";

const config = readJSON("content/site.json", {});
const args = process.argv.slice(2);
const fileArg = args.includes("--file") ? args[args.indexOf("--file") + 1] : null;
const url = process.env.GOOGLE_CALENDAR_ICS_URL;

let text;
if (fileArg) text = fs.readFileSync(fileArg, "utf8");
else if (url) {
  const res = await fetch(url, { headers: { "User-Agent": "static-site-calendar-sync" } });
  if (!res.ok) { console.error(`Calendar fetch failed: HTTP ${res.status}. Keeping existing data.`); process.exit(0); }
  text = await res.text();
} else {
  console.log("GOOGLE_CALENDAR_ICS_URL is not set: keeping existing data/events.json.");
  process.exit(0);
}

if (!text.includes("BEGIN:VCALENDAR")) { console.error("Response is not an iCalendar feed. Keeping existing data."); process.exit(0); }

const events = toPublicEvents(text, { defaultTz: config.timezone || "America/Mexico_City" });
const out = { updated: new Date().toISOString(), source: "google-calendar", events };
fs.writeFileSync(path.join(ROOT, "data/events.json"), JSON.stringify(out, null, 2) + "\n");
console.log(`Wrote ${events.length} public events to data/events.json`);
