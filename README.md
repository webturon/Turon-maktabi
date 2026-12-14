# Turon Odob-ilm — school website

Static one-page website for **Turon Odob-ilm xususiy maktabi** (O‘zbekiston tumani branch)
in three languages: Uzbek (Latin) at `/`, Russian at `/ru/`, English at `/en/`.
No backend, no database, no admin panel.

Stack: Next.js 16 (static export) · React 19 · Tailwind CSS 4 · TypeScript. No UI or animation libraries.

## Commands

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the finished static site to ./out
npm run images   # regenerate responsive photos after adding/replacing one
npm run lint
npm run format   # prettier (same config as the other Hoomo frontends)
```

`./out` is plain HTML/CSS/JS and can be served by any static host (nginx, GitHub Pages,
Cloudflare Pages, Netlify, …). No Node.js process is needed in production.

## Where to change things

| What | File |
|---|---|
| Phone, Telegram, Instagram, domain, map search | `src/config/site.ts` |
| Every text on the page, per language (incl. address and working hours) | `src/content/uz.ts`, `ru.ts`, `en.ts` |
| Languages, their URLs and names in the switcher | `src/i18n.ts` |
| Leadership and teachers (names, roles, photos) | `team` in `src/content/*.ts` |
| Assistant answers and keywords | `assistant.topics` in `src/content/*.ts` (see [docs/03](docs/03-assistant-and-team.md)) |
| Colours, fonts, spacing, buttons | `src/app/globals.css` (`@theme` tokens + utilities) |
| Sections | `src/components/sections/*.tsx` (one file per section) |
| Photos | `assets/photos/*.jpg` → `npm run images` → use as `"/images/<file-name>"` |
| Logo | `assets/brand/turon-logo.jpg` (the official logo, never edited) → `npm run images` |

### Placeholders to fill before launch

All in `src/config/site.ts`:

- `telegram.groupUrl` — school Telegram group or channel link (`TELEGRAM_GROUP_URL`).
- `telegram.username` — set to `Saydal1yev_24` (receives admission requests).
- `instagramUrl` — school Instagram (`INSTAGRAM_URL`).
- `siteUrl` — final domain (used for canonical URL, sitemap, Open Graph).
- `address.mapQuery` — exact coordinates once known (now a text search of the address).

While a link is a placeholder, its buttons show “havola tez orada” (or the translation) instead of a broken link.
With `groupUrl` still a placeholder, the Telegram contact link points to `telegram.username`.

Also check with the school: the program details in `src/content/*.ts` (`programs`, `advantages`)
are editable sample copy, and the gallery photos are Unsplash demo photos (the gallery says so;
delete `gallery.note` when real photos are in).

## Admission form → Telegram

There is no server, so the form never “sends” anything itself. On submit it validates the fields,
builds a message and opens Telegram (`src/lib/telegram.ts`):

- `telegram.username` set → `https://t.me/<username>?text=…` opens that chat with the message
  already typed in. Works for a user, bot or **public** group the parent can write to.
- `telegram.username` empty → `https://t.me/share/url?url=<site>&text=…` opens Telegram’s
  chat picker; the parent chooses the school chat.
- Private invite links (`t.me/+…`) cannot carry a message, so they are only used as the contact link.

The message is also copied to the clipboard. The page then says Telegram was opened and that the
parent must press **Send** in Telegram — it never claims the message was delivered. If the browser
blocks the new window, the page says so and offers a direct link and a copy button.

## Languages

- `src/content/uz.ts` is the source; `ru.ts` and `en.ts` are typed as `Dict` (the type of `uz`),
  so a missing or extra key in a translation fails `tsc` / `npm run build`.
- Routes: `app/(uz)` renders `/`, `app/[lang]` renders `/ru/` and `/en/` (`generateStaticParams`).
  Each is its own root layout (own `<html lang>`), both built from `src/components/RootDocument.tsx`
  and `src/components/SitePage.tsx`. Switching language is a full page load.
- Section anchors (`#maktab`, `#qabul`, …) are the same in every language, so the switcher keeps
  the visitor on the same section.
- Each page has its own title, description, `hreflang` alternates and Open Graph locale
  (`src/lib/metadata.ts`); `sitemap.xml` lists all three.
- `app/global-not-found.tsx` is the single 404 page (`experimental.globalNotFound` in `next.config.ts`).
- Fonts are defined once in `src/lib/fonts.ts` and shared by every root layout and the 404 page;
  a second font instance would add its own preloads to every page.

## Notes

- Photos are pre-sized to 480/800/1200/1800 px WebP by `scripts/optimize-images.mjs`;
  `src/lib/image-loader.ts` picks the right file for `next/image` (there is no image server).
- Uzbek letters use the typographic marks `‘` (o‘, g‘) and `’` (ta’lim); both fonts
  (Cormorant Garamond, Onest) are self-hosted at build time via `next/font` and include Cyrillic.
- Animations are CSS-only and switch off under `prefers-reduced-motion`.
- Task history: [`docs/`](docs/README.md).
