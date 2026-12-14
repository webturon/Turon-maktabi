# 03 — Site assistant and the leadership & teachers section

Date: 2026-12-13 · Status: done, not committed

## Request

From the school (Asadbek), passed on by the user:

1. An assistant on the site: when visitors ask something, it answers from the site's information;
   when it has no answer, it puts them in touch with the administrator.
2. A section about the leadership and the teachers.

Then show the site again through the Cloudflare quick tunnel. No permanent hosting for now.

## Assistant

- Floating "Savol berish" button (bottom right) opens a chat panel; a bottom sheet on phones.
  Files: `src/components/Assistant.tsx`, `src/lib/assistant.ts` (server: builds the answers),
  `src/lib/assistant-match.ts` (browser: matches a question to topics).
- No AI service and no network call: TZ §8 asks the assistant to use only confirmed school
  information and never invent facts, and TZ §11 puts the budget at zero. A real language
  model would need a server and a paid API key; it can replace `matchTopics` later.
- Topics and their keywords live in `assistant.topics` of `src/content/{uz,ru,en}.ts`:
  greeting, thanks, address, hours, phone, price, admission, programs, about, advantages, team,
  social, gallery. Answers take their facts from the rest of the dictionary and
  `src/config/site.ts` through placeholders (`{address}`, `{hours}`, `{steps}`, …), so a fact
  is changed in one place only.
- Matching: lower case, `ё` → `е`, apostrophes dropped (`qo‘ng‘iroq` = `qong'iroq` = `qongiroq`),
  keys match at the start of a word (`manzil` finds `manzili`); keys of 1–2 letters (`hi`) must
  be whole words. Keys of all three languages are used on every page; the answer is in the page
  language. At most two topics per reply; greetings/thanks only when nothing else matches.
- No match, or the price topic (the site has no fee information): the reply offers
  "Admin’ga yozish" (`t.me/Saydal1yev_24?text=<greeting + the question>`) and a call button.
- Accessibility: launcher with `aria-expanded`, panel `role="dialog"`, messages in a
  `role="log"` live region, Escape closes and returns focus to the launcher, input is 16 px
  (no iOS zoom) and is focused on open only with a mouse (no keyboard pop-up on phones).

## Leadership and teachers

- New section `#jamoa` (`src/components/sections/Team.tsx`) between Advantages and Gallery,
  nav item Ustozlar / Педагоги / Team.
- Data in `team` of each dictionary: leaders (name, role, bio, photo) and teachers (name,
  subject, role, photo), the fields TZ §3 lists. Names are empty: until the school sends them,
  a card shows the role or subject, "Ma’lumot tez orada" and a silhouette in the arch frame.
  The roles (director, two deputies) and the six subjects are typical placeholders and must be
  confirmed. A note under the section says the details follow after the school confirms them.
- A photo goes to `assets/photos/<name>.jpg`, then `npm run images`, then `photo: '/images/<name>'`.
- Phones: compact rows (small arch + text); from 640 px: three large arches for the leadership,
  six small ones for the teachers.

## Header

With the new item the Russian header no longer fit at 1280 px (the school name was cut).
Nav items can carry `wideOnly: true`; "Tamoyillar" now shows in the desktop header only from
1536 px (it is still in the mobile menu and the footer).

## Checks

- `npm run lint`, `npx tsc --noEmit`, `npm run build`: clean.
- Headless Chrome: no horizontal scroll at 390 px (uz/ru/en) and 1024/1280 px, no broken images,
  no console messages; menu, admission form and lightbox still pass.
- Assistant questions tried: address, hours, phone, "3-sinfga qabul qanday?" (admission +
  programs), price in uz/ru/en (admin offered), teachers, unknown questions ("oshxona bormi?",
  "автобус есть?", "is there a school bus?" → admin), a Russian question on the Uzbek page,
  greetings and thanks; Escape returns focus to the launcher.
