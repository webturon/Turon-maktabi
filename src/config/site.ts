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
  name: 'Turon Odob-ilm ',

  // PLACEHOLDER: the domain is not chosen yet (TZ §10). Used for SEO links.
  siteUrl: 'https://turonodobilm.uz',

  telegram: {
    // Official Telegram channel shown across the website.
    groupUrl: 'https://t.me/turonodobilm_yaypan',

    // Public username (without @) of the account, bot or public group that
    // receives admission requests.
    // When set, the admission form opens this chat with the message already
    // typed in. When empty, the form opens Telegram's share window instead
    // and the parent picks the school chat there.
    username: 'turonodobilm_yaypan',
  },

  // from TZ §4
  phone: '+998 55 808 55 75',

  instagramUrl: 'https://www.instagram.com/turonodobilm_yaypan?gwpx=MXR4NHc4dzdrNWRwcQ==',

  address: {
    // Text used to search the address on Google Maps / Yandex Maps.
    mapQuery: 'Yaypan, Ziyokor ko‘chasi 94, O‘zbekiston tumani, Farg‘ona',
    googleUrl: 'https://maps.app.goo.gl/Usa9xiKWG1sEXD2Y7',
    yandexUrl: 'https://yandex.uz/maps/?ll=70.8116116%2C40.3758685&z=17&text=40.3758685%2C70.8116116',
  },
} as const

/** True when a config value is still an unfilled placeholder. */
export function isPlaceholder(value: string): boolean {
  return !value || /^[A-Z_]+$/.test(value)
}

export function phoneHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}

export function mapLinks(address: { googleUrl: string; yandexUrl: string }) {
  return {
    google: address.googleUrl,
    yandex: address.yandexUrl,
  }
}
