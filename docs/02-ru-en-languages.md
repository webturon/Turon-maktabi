# 02 — Russian and English versions, Telegram recipient

Date: 2026-12-12 · Status: done, not committed

## Request

1. Add Russian and English versions of the site.
2. Show the site publicly through a Cloudflare quick tunnel (trycloudflare.com).
3. Admission requests must go to the Telegram account `@Saydal1yev_24`.

## What changed

### Languages

- URLs: Uzbek stays at `/`, Russian at `/ru/`, English at `/en/`. All three are static HTML
  (`out/index.html`, `out/ru/index.html`, `out/en/index.html`).
- All copy moved into one typed dictionary per language: `src/content/uz.ts` (`Dict` type),
  `ru.ts`, `en.ts`. Address lines, working hours and the school name moved there from
  `src/config/site.ts`, which now holds only language-independent values.
- `src/i18n.ts`: locale list, default locale, `getDict`, `localePath`, switcher labels.
- Two root layouts, so every page has the right `<html lang>`:
  `app/(uz)/layout.tsx` + `page.tsx` for `/`, `app/[lang]/layout.tsx` + `page.tsx` for `/ru/`,
  `/en/` (`generateStaticParams`, `dynamicParams = false`). Shared parts:
  `src/components/RootDocument.tsx` (html/body, fonts, skip link, arch clip path) and
  `src/components/SitePage.tsx` (sections + localized schema.org JSON-LD).
- `src/lib/metadata.ts`: per-language title, description, keywords, canonical, `hreflang`
  alternates (+ `x-default` = Uzbek), Open Graph locale. `sitemap.xml` lists all three URLs
  with alternates.
- `app/global-not-found.tsx` + `experimental.globalNotFound`: one 404 page for both root layouts,
  with links to the three languages.
- Header: `UZ · RU · EN` switcher (desktop header and mobile menu). It keeps the current section
  anchor, marks the current language with `aria-current`, sets `hrefLang` / `lang` on the links.
- Every component takes its strings from the dictionary (aria labels included); the admission
  message sent to Telegram is in the visitor's language.
- Quote marks per language (`«…»` for uz/ru, `“…”` for en) via `ui.quoteOpen/quoteClose`.

### Fonts

- `src/lib/fonts.ts` is the only `next/font` setup, used by both root layouts and the 404 page.
  The 404 page first had its own (weight-500-only) instance; its font file was preloaded on every
  page and never used, which Chrome reported as a console warning.
- `subsets: ['latin']` only selects the preloaded files. The Cyrillic `@font-face` rules
  (`U+400-45F`) are still in the CSS and are downloaded on `/ru/` only.

### Telegram recipient

- `siteConfig.telegram.username = 'Saydal1yev_24'`. On submit the form opens
  `https://t.me/Saydal1yev_24?text=<message>`: that chat opens with the message typed in, and the
  parent presses Send. The site still never claims the message was delivered.
- `telegram.groupUrl` is still a placeholder, so the Telegram contact buttons now point to
  `t.me/Saydal1yev_24` too.

### Small fixes found in QA

- `/ru/` at 390 px scrolled sideways: “Понедельник – пятница” could not wrap. The day column in
  the contact hours may now wrap; the time column stays on one line.
- Header active-section effect now depends on `nav` (lint), the `js` class script moved from
  `<head>` to the start of `<body>` (lint: no `<head>` element outside `app/layout`).

## Checks

- `npm run lint`, `npx tsc --noEmit`, `npm run build`: clean. Routes: `/`, `/ru`, `/en`, 404,
  icons, robots, sitemap.
- Headless Chrome at 390 / 820 / 1280 px for each language: no horizontal scroll, no broken
  images, no console messages.
- Interaction script on `/` and `/ru/`: mobile menu, form validation, Telegram link
  (`t.me/Saydal1yev_24?text=…`, localized message), status and blocked-popup texts, gallery
  lightbox, values accordion.
- Not checked: sending from a real Telegram client; whether `@Saydal1yev_24` accepts messages
  from strangers (privacy settings of that account decide it).

## Public preview

The built `out/` folder is served locally on port 4321 (a small Python static server without
directory listings, 404 page included) and exposed with
`cloudflared tunnel --url http://localhost:4321`. A quick tunnel has a random
`*.trycloudflare.com` address, no uptime guarantee, and stops when the process or the computer
stops. For a permanent address the site should go to a static host (Vercel, Cloudflare Pages, …).
