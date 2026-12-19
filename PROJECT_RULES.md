# Camino del Agua A.C. — Master website rules & creative direction

**Primary principle: less, but more meaningful.** Read this file before implementation and before major
changes. The founder's creative brief is a source of meaning, not copy to publish wholesale. Where facts,
rights or integrations are unverified, keep the implementation extensible and the public claim absent.
Never invent organisational facts.

## 1. Purpose
A dignified institutional home for a Mexican civil association dedicated to Indigenous biocultural heritage —
language, living traditions, ancestral knowledge, water, territory, education and intercultural collaboration —
connected through water. Centre Indigenous voices and community-defined priorities. Build trust, explain the
mission, introduce projects, offer a direct path to contact; be able to grow into an editorial and documentary
platform. **Not** a sales funnel, tourism marketplace, retreat storefront, social network or simulated donation
system. Never present proposed programmes as operating, or imply the organisation represents all Indigenous peoples.

## 2. Design principles
Humble, steady, sincere, organic, contemplative, timeless, grounded, quietly sacred. Editorial, documentary.
Photography, typography, composition and negative space carry meaning. No aggressive CTAs, pop-ups, urgency,
autoplay carousels, stock charity imagery, exaggerated claims, gradients everywhere, excess cards,
glassmorphism or decorative clutter. Avoid bohemian, New Age, spa, corporate-NGO and pan-Indigenous clichés.
Mystery from atmosphere, never from hidden information.

## 3. Visual system
- **Palette** (proposed, see `src/assets/css/tokens.css`): lime-plaster ivory, sand, adobe, cantera, red clay,
  ochre, agave, river mist, deep river water, warm earth ink. ~70 % neutral, 20 % earth/water, 10 % dark/accent.
  Pastels are surfaces, not body text. Verify WCAG contrast. Dark mode: “night beside the river”.
- **Type:** Cormorant Garamond (headings), Source Sans 3 (body/UI), self-hosted WOFF2, OFL. Fluid `clamp()`:
  H1 ≈ 40–76 px, H2 30–48, body 17–19, meta 13–15; line height 1.6–1.75; measure 55–68 ch; sentence case.
- **Layout:** container ≈ 1200 px; gutters 20–24 px mobile, 48–80 desktop; sections 48–120 px; fine rules,
  radii 0–6 px, no shadows. Mobile-first; test 320, 375, 768, 1024, 1440.

## 4. Logo
Proposed concept (pending founder and community approval): circular hand-drawn emblem joining flowing water
lines and a woven hoop. Dreamcatcher, medicine-wheel, feather or zodiac elements are **not** universal
Indigenous or Wixárika symbols and need explicit approval. **Until approved, use the neutral circular
water-line mark** (current provisional emblem). Preserve any supplied logo until a redesign is approved.
Deliverables when approved: SVG master, horizontal/vertical lockups, single-colour variants, favicon (24 px
legible), PNG exports, clear space ≥ ¼ emblem diameter.

## 5. Photography
Authentic, authorised documentary photography only: water, territory, people with agency and dignity, living
knowledge, fieldwork. Natural light; no artificial sepia, mystical overlays, staged poverty, AI-generated
Indigenous portraits or implied partnerships. Strip GPS/EXIF. Never disclose sensitive places. Keep a
**private** rights register (creator, authorisation, permitted uses, credit, restrictions) outside GitHub.
Supporting graphics: original water lines, ripples, fine dividers. No scattered feathers or borrowed motifs.

## 6. Information architecture
Primary nav: About · Our work · Gatherings · Gallery · Contact (Home via logo), plus ES/EN and theme controls.
Peoples of the Water has its own page and homepage feature. Alliances, Prophecies, Privacy live in the footer
and in context. Spanish at root and `/es/…`, English at `/en/…`; switcher reaches the equivalent page.

## 7. Homepage
Quiet introduction, ≈ 180–300 words: hero (one H1, one line, one link), two-sentence mission, flagship project
with accurate status, restrained list of other work, one philosophical line in the organisation's own voice,
contact invitation. No background video, sliders or donation button.

## 8. Content and disclosure
Calm, direct, respectful. Budgets: hero 3–8 words, supporting 8–20, intros 20–45, summaries 25–50, About
opening 60–100, CTAs 2–5. Layer 1 visible essentials; layer 2 detail pages / native `<details>`; layer 3 future
archive. Collapsed content is still public: **confidential or sacred material is never committed or shipped.**

## 9. Projects
Each: title, slug, purpose, verified status (proposed, in development, active, completed, archived), approved
summary, optional objectives. Do not infer status from ambition. No imaginary trailers, routes, participants or dates.

## 10. Contact
Fields: name*, email*, phone, preferred contact (email/phone → phone required if chosen), subject, message*,
privacy acknowledgement. Accessible errors, preserve input on failure, success only on a real server response.
GitHub Pages cannot send mail: configurable external HTTPS endpoint; disabled with explanation until verified.
Placeholder phone `888 8888 888` only in draft previews, labelled provisional, never a `tel:` link. No invented email.

## 11. Events, support, future
Events only from real data (ISO dates, IANA timezone, venue/online link, status). Never reveal private ceremonies.
`.ics` only for complete dates. Donations only after legal/financial verification; no mock payments.
Restricted material needs a properly authenticated private system — GitHub Pages is not one.

## 12. Bilingual
Spanish and English are first-class; no forced redirects; localised titles, descriptions, controls and messages;
no concatenated fragments; human review for any Indigenous-language material; never fabricate translations.

## 13. Technical
Semantic HTML, mobile-first CSS, minimal vanilla JS, no frameworks or runtime client rendering; relative links
that work under `/<repo>/`; header/footer static in every page (build-time); no inline handlers/styles, external
scripts, untrusted `innerHTML` or secrets. Core content works with JS disabled.

## 14. Motion
Slow, soft, restrained (controls 180–350 ms, atmosphere 500–800 ms). No scroll hijacking, splash, parallax,
autoplay audio. Honour `prefers-reduced-motion`. Escape closes overlays and returns focus.

## 15. Accessibility
Target WCAG 2.2 AA (verify, don't claim): landmarks, skip link, one H1, visible focus, 4.5:1 text contrast,
44 px targets, reflow at 320 px, meaningful alt, captions/transcripts for media, nothing by colour alone.

## 16. Performance, SEO, privacy
LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1; homepage ≤ 1 MB; responsive images with dimensions; no lazy hero.
Localised metadata; sitemap/robots once the domain is set; structured data only for verified facts.
No analytics, pixels, cookies or embeds by default. Privacy notice based on actual handling, reviewed under
Mexican law before collecting data.

## 17–19. Deployment, phases, release gates
Reviewed pull requests; Pages via Actions; automated build/link checks. Phases: foundation → approved content →
functionality (form, events, privacy, SEO) → growth (media, map, archive, newsletter, donations after approval).
Release only when: copy approved in both languages; no invented partnerships, statuses, quotes, legal claims,
contacts; approved logo/imagery or neutral design; no private records anywhere; real form delivery tested; no
empty pages or exposed placeholders; keyboard/screen-reader/contrast/reduced-motion checks done; founder and
relevant community reviewers approve.

## 20. Standing instructions
Inspect before changing; preserve approved work; real working code, no mock interactions; make assumptions
explicit in the README; report what was implemented, tested and unverified. Do not deploy drafts without approval.

**Final test:** Does the page feel like a quiet place beside water? Is every visible element necessary? Are the
people whose knowledge is represented treated with dignity and authority over their own stories?
