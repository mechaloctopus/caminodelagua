# Content guidelines (public-safe)

**Less, but more meaningful.** Calm, direct, respectful language. No hype, superlatives, invented quotes,
unverified results or generic fundraising copy.

## Voice and authority
- Communities are the authority over their own stories, knowledge and images.
- Never imply that a people, community or person endorses Camino del Agua without written confirmation.
- Distinguish direct testimony, translation and interpretation.
- Keep original names, diacritics and each community's preferred self-identification.
- Do not present one nation's symbols or teachings as pan-Indigenous.

## Never publish (in any file, branch, image or metadata)
- Restricted or sacred knowledge, private ceremony locations, restricted interviews.
- Personal data, consent records or rights registers (keep these in a private system, outside GitHub).
- Unverified phone numbers, emails, legal registration numbers, charitable/tax status or financial figures.

## Editorial budgets (guides, not rules)
Hero heading 3–8 words · supporting line 8–20 · section intros 20–45 · project summaries 25–50 ·
about opening 60–100 · button labels 2–5.

## Photo albums — `media/albums/<folder>/album.json`
```json
{
  "title": { "es": "Encuentro de otoño", "en": "Autumn gathering" },
  "date": "2026-11-21",
  "place": { "es": "Oaxaca, México", "en": "Oaxaca, Mexico" },
  "description": { "es": "…", "en": "…" },
  "cover": "IMG_0042.jpg",
  "order": ["IMG_0042.jpg", "IMG_0007.jpg"],
  "hide": ["IMG_0013.jpg"],
  "captions": { "IMG_0042.jpg": { "es": "…", "en": "…" } },
  "alt": { "IMG_0042.jpg": { "es": "Descripción visual breve", "en": "Short visual description" } },
  "credit": "Name of photographer, as they wish to be credited",
  "draft": false
}
```
All fields are optional. Without `album.json` the title comes from the folder name.
Write `alt` text as a short description of what is visible; captions only as authorised.

## Alliances — `content/alliances.json`
```json
{
  "alliances": [
    {
      "name": { "es": "Nombre como el pueblo desea ser nombrado", "en": "Name as the people wish to be named" },
      "place": { "es": "Región", "en": "Region" },
      "region": "norte",
      "url": "",
      "confirmed": true,
      "publish": true
    }
  ]
}
```
`region`: `norte` (Turtle Island and northern Mexico), `centro` (Mesoamerica and the Caribbean),
`sur` (Andes, Amazonia, Southern Cone). Both `confirmed` and `publish` must be `true` to appear.

## Prophecies
Present each story as inspiration, with its provenance and variations stated plainly. Do not attribute
statements to specific peoples or elders without their approval. Organisational reflections must read as the
organisation's own voice, not as quotations.
