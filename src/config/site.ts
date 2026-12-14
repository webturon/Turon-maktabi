/**
 * Single place for every contact detail and link on the site.
 * Texts that change per language (address lines, hours, school name) live in
 * src/content/{uz,ru,en}.ts under `school`.
 * Replace the placeholder values here; nothing else needs to change.
 *
 * Values marked "from TZ" come from the school's technical specification
 * (Turon_Odob-ilm_TZ.docx). Values marked PLACEHOLDER must be filled in.
 */
export const siteConfig = {
  name: 'Turon Odob-ilm',

  // PLACEHOLDER: the domain is not chosen yet (TZ §10). Used for SEO links.
  siteUrl: 'https://turonodobilm.uz',

  telegram: {
    // PLACEHOLDER: link to the school's Telegram group or channel,
    // e.g. "https://t.me/turonodobilm" or an invite link "https://t.me/+AbCdEf".
    // Shown as the Telegram contact button.
    groupUrl: 'TELEGRAM_GROUP_URL',

    // Public username (without @) of the account, bot or public group that
    // receives admission requests (given by the school, 2026-12-12).
    // When set, the admission form opens this chat with the message already
    // typed in. When empty, the form opens Telegram's share window instead
    // and the parent picks the school chat there.
    username: 'Saydal1yev_24',
  },

  // from TZ §4
  phone: '+998 55 808 55 75',

  // PLACEHOLDER: school Instagram profile.
  instagramUrl: 'INSTAGRAM_URL',

  address: {
    // Text used to search the address on Google Maps / Yandex Maps.
    // PLACEHOLDER: replace with exact coordinates when known, e.g. "40.4419,71.2142".
    mapQuery: 'Yaypan, Ziyokor ko‘chasi 94, O‘zbekiston tumani, Farg‘ona',
  },
} as const

/** True when a config value is still an unfilled placeholder. */
export function isPlaceholder(value: string): boolean {
  return !value || /^[A-Z_]+$/.test(value)
}

export function phoneHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}

export function mapLinks(query: string) {
  const q = encodeURIComponent(query)
  return {
    google: `https://www.google.com/maps/search/?api=1&query=${q}`,
    yandex: `https://yandex.uz/maps/?text=${q}`,
  }
}
