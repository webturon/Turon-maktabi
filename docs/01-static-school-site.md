# 01 — Static school website (first version)

Date: 2026-12-12

## Goal

A premium, fully static one-page website for Turon Odob-ilm xususiy maktabi (O‘zbekiston tumani
branch) in Uzbek, with the admission form delivered through Telegram instead of a backend.

Inputs: the official logo (`assets/brand/turon-logo.jpg`) and the technical specification
`Turon_Odob-ilm_TZ.docx` (address, phone, working hours, black-and-gold brand colours).

## What was built

- New project `Hoomo/turon-maktabi`: Next.js 16 static export + Tailwind 4, the same stack family
  as the other Hoomo frontends; prettier config copied from `kanstik.uz`.
- Sections: header (sticky, active-section highlight, full-screen mobile menu), hero, about,
  five values (interactive list with cross-fading arch photo), programs (three arches; swipe row on
  phones), advantages, gallery (mosaic + keyboard/swipe lightbox), admission (photo band + Telegram
  form), contact (location panel with Google/Yandex Maps links), footer.
- Visual identity: ink `#1a1a1a` (the logo’s own background, so the logo sits without a box), gold
  sampled from the logo, warm ivory paper; Cormorant Garamond + Onest; a pointed Central Asian arch
  (`#arch` clip path) and an eight-pointed star as the recurring motifs.
- Central config `src/config/site.ts`, all copy in `src/content/uz.ts`.
- SEO: title/description, Open Graph card from the logo, favicons, `robots.txt`, `sitemap.xml`,
  schema.org `School` JSON-LD with address and opening hours.

## Decisions

- **Telegram, not a backend.** `t.me/<username>?text=` pre-fills the chat when a username is
  configured; otherwise `t.me/share/url` opens the chat picker. Both behaviours are from
  core.telegram.org/api/links. The UI never claims delivery.
- **TZ items left out** because the brief asked for a static site: trilingual switcher (ru/en),
  news module, admin panel, Google Sheets applications, AI chatbot, leadership/teachers pages.
  All copy is in one file, so adding `ru.ts` / `en.ts` later is a content task.
- **No invented facts.** No founding year, student counts or testimonials. Programs and grade
  ranges are sample copy with an on-page note to confirm them with admissions.
- **Map.** Exact coordinates are unknown, so instead of an embedded or fake street map the contact
  section has a designed location panel with links that search the address.
- **Photos.** 21 Unsplash photos, downloaded and converted to WebP at four widths (4.8 MB total in
  `public/images`, each page view loads only the sizes it needs). One candidate was dropped because
  its chalkboard showed unrelated English text.

## Verification

- `npm run lint`, `tsc --noEmit`, `npm run build`: clean.
- Headless Chrome on the built `out/` at 390, 820, 1024, 1280, 1440 and 1920 px: no horizontal
  page scroll, no broken images, no console messages.
- Scripted checks: mobile menu opens/closes (Escape, focus trap), empty form shows three field
  errors and focuses the first, valid form builds the expected `t.me` URL and status panel,
  blocked-popup path shows its own message, lightbox opens/steps/closes, values accordion toggles.
- Not tested: a real Telegram client opening the link (needs the real username), iOS Safari.

## Open items

- Fill the placeholders in `src/config/site.ts` (Telegram group + username, Instagram, domain,
  coordinates).
- Replace demo photos with the school’s own, confirm program copy.
- Hosting is not chosen (TZ §10); `out/` works on any static host.
