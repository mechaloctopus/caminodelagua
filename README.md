# Camino del Agua A.C. — website

A quiet, bilingual (Spanish/English) static website for Camino del Agua A.C., a Mexican civil
association dedicated to Indigenous biocultural heritage: language, memory, knowledge, water and territory.

- **Stack:** semantic HTML, CSS and vanilla JavaScript. No frameworks, no trackers, no cookies.
- **Hosting:** GitHub Pages, deployed by GitHub Actions.
- **Design rules:** see [`PROJECT_RULES.md`](PROJECT_RULES.md). Content rules: [`docs/content-guidelines.md`](docs/content-guidelines.md).

---

## For the founder: everyday tasks

### Add a photo album
1. In GitHub, open `media/albums/`, choose **Add file → Upload files**.
2. Upload the photos into a new folder. Name the folder with the date and a short name, for example
   `media/albums/2026-11-21-encuentro-de-otono/` (type the folder name followed by `/` in the file-name box).
3. Commit. The album appears in **Galería** automatically: photos are resized, and location/camera data
   (EXIF, GPS) is removed from the published copies.
4. Optional, to give it proper titles and captions: add an `album.json` file in the same folder
   (copy `media/albums/_muestra/album.json` and edit it).

> **Consent first.** Only upload photographs of people, ceremonies and places that the people and
> communities involved have agreed to publish. Never upload images of restricted ceremonies or sacred places.
> The original files stay in the repository's history, so if something must stay private, do not upload it at all.

To hide an album without deleting it, set `"draft": true` in its `album.json`, or start the folder name with `_`.

### Update the calendar (Google Calendar)
Events come from a Google Calendar that the founder manages as usual. Every three hours the site checks the
calendar and publishes the public events.

One-time setup:
1. In Google Calendar, create a dedicated calendar, e.g. **“Camino del Agua — Público”**.
2. Open its **Settings → Integrate calendar → Secret address in iCal format** and copy that address.
3. In GitHub: **Settings → Secrets and variables → Actions → New repository secret**, name
   `GOOGLE_CALENDAR_ICS_URL`, paste the address. (It stays secret; the calendar itself can remain private.)
4. Optional: if the calendar is made public, put its public link in `content/site.json → calendar.subscribeUrl`
   to show a “Subscribe” link.

Writing events:
| Want | Do this in Google Calendar |
|---|---|
| Bilingual title | `Círculo de la Palabra | Circle of the Word` |
| Bilingual description | Spanish text, then a line `[EN]`, then English text |
| Keep an event off the website | Set visibility to **Private**, or write `#privado` in the title or description |
| Registration link | A line `registro: https://…` in the description |
| Link to its photo album afterwards | A line `album: 2026-11-21-encuentro-de-otono` (the album folder's name, lower case) |
| Online event | Put the meeting link in **Location** |
| Cancelled | Delete it or mark the title `Cancelado` — cancelled events show as such |

To publish a change immediately: **Actions → Build and deploy → Run workflow**.

### Alliances
Add a nation, community or organisation to `content/alliances.json` **only after it has confirmed the alliance
and approved how it is named** (see the example in `docs/content-guidelines.md`). Until then the Alliances page
explains that names will appear with permission.

### Logo and link previews
The logo lives at `src/assets/images/brand/source/logo-camino-del-agua.jpg`. To replace it, upload the new file
with the same name and run `node tools/brand.mjs` (needs `npm install`; Playwright draws the share images).
It makes the transparent header/footer marks (ink for light mode, ivory for dark mode), favicons, home-screen
icons and the link-preview images `og-es.jpg` / `og-en.jpg`. Each photo album gets its own preview image
automatically (its cover photo with the emblem).

Every page carries Open Graph and Twitter tags, so links shared on WhatsApp, Facebook, Instagram DMs,
iMessage, Telegram, LinkedIn, X and Slack show the image, title and description. Apps cache previews; to refresh
one after a change, use Facebook's Sharing Debugger (also used by WhatsApp) or add `?v=2` to the link.

### Projects
Edit `content/projects.json`. Status values: `proposed`, `in-development`, `active`, `completed`, `archived`.

---

## For developers

```bash
npm install                 # sharp (image processing) + self-hosted fonts
npm run build               # → _site/
npm run serve               # http://localhost:8000
npm run build:drafts        # includes draft albums + provisional contact details. Never deploy this.
npm run check               # broken links, headings, alt text, exposed placeholders
node tools/fetch-calendar.mjs --file docs/sample-calendar.ics   # test events locally (don't commit the result)
```

The site is generated into `_site/` (not committed). To test GitHub Pages sub-paths, serve a parent folder with
`_site` linked as `caminodelagua/` and open `http://localhost:8000/caminodelagua/`. All links are relative,
except `404.html`, which uses `basePath` from `content/site.json`.

### Structure
```
content/            site settings, projects, alliances (edit these)
data/events.json    public events, written by the calendar sync
media/albums/       photo albums (originals; not deployed directly)
src/assets/         CSS (tokens, base, components, pages), JS, fonts, brand
src/pages/          page templates (bilingual text lives here)
tools/              build, calendar sync, checks, artwork generator
.github/workflows/  deploy to Pages; checks on pull requests
```

Pages: Home (`/`, `/en/`), About, Our work, Peoples of the Water, Gatherings, Gallery (+ one page per album),
Alliances, Prophecies, Contact, Privacy, 404. Spanish lives at the root and under `/es/`, English under `/en/`;
the language switch goes to the equivalent page.

Header and footer are rendered into every page at build time (no runtime injection). JavaScript only enhances:
theme toggle, mobile menu, slideshow/lightbox, form validation. Everything is readable with JavaScript off.

### Deployment
1. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
2. Push to the default branch (Settings → General). `.github/workflows/deploy.yml` builds every push and deploys only from the default branch, because the `github-pages` environment only accepts that branch. Switching the default to `main` later needs no code change.
3. Once a custom domain is chosen, set `siteUrl` in `content/site.json` (enables canonical/hreflang URLs,
   Open Graph image, `sitemap.xml`, `robots.txt`) and configure the domain in Pages settings.

### Contact form
GitHub Pages cannot send email. The form posts to an external HTTPS endpoint set in
`content/site.json → contact.endpoint` (e.g. an approved form service such as Formspree, or a small serverless
function). Until it is set, the form is visibly disabled with an explanation. Before enabling: verify the
provider's privacy terms, retention, spam protection and delivery; publish the full privacy notice; send a real
test message. Success is only shown when the service responds OK. The honeypot field name is
`contact.honeypotField`.

Phone/email: only shown when `verified` / `emailVerified` is `true`. The developer placeholder
`888 8888 888` appears only in draft builds, labelled provisional, never with a `tel:` link.

---

## Status and what remains unverified

**Implemented:** design system (light + dark), all pages in both languages, generative artwork, photo-album
pipeline with slideshow and lightbox, Google Calendar sync with privacy filters and `.ics` downloads, contact
form UI with accessible validation, deploy workflow, checks.

**Placeholders and decisions awaiting the founder (release gates):**
- [ ] All copy is distilled from the brief and needs the founder's approval in both languages.
- [ ] Project statuses (Peoples of the Water is marked *in development*; the rest *proposed*) — confirm.
- [ ] Nakawé name, description and Wixárika involvement — confirm with the women involved.
- [ ] Prophecies page — review framing and wording with the founder and relevant community members.
- [ ] Alliances — add only confirmed, approved names.
- [x] Logo — the organisation's logo is in use (header, footer, icons, share images).
- [ ] Photography — no stock or AI imagery is used. Original illustrations stand in until approved photos arrive.
- [ ] Contact endpoint, verified email and international phone number.
- [ ] Full Mexican privacy notice (aviso de privacidad) before collecting any data.
- [x] Custom domain **caminodelagua.mx** (set in Settings → Pages); `siteUrl` in `content/site.json` matches it.
- [ ] Manual screen-reader pass and real-device testing.

Fonts: Cormorant Garamond and Source Sans 3, self-hosted under the SIL Open Font License (`src/assets/fonts/`).
