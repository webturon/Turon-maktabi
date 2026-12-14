import { uz, type Dict } from '@/content/uz'
import { ru } from '@/content/ru'
import { en } from '@/content/en'

export const locales = ['uz', 'ru', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'uz'

const dictionaries: Record<Locale, Dict> = { uz, ru, en }

export function getDict(locale: Locale): Dict {
  return dictionaries[locale]
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}

/** Uzbek lives at "/", the others at "/ru/" and "/en/". */
export function localePath(locale: Locale): string {
  return locale === defaultLocale ? '/' : `/${locale}/`
}

export const localeNames: Record<Locale, { short: string; full: string }> = {
  uz: { short: 'UZ', full: 'O‘zbekcha' },
  ru: { short: 'RU', full: 'Русский' },
  en: { short: 'EN', full: 'English' },
}
