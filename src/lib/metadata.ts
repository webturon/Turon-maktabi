import type { Metadata, Viewport } from 'next'
import { siteConfig } from '@/config/site'
import { getDict, localePath, locales, type Locale } from '@/i18n'

export const viewport: Viewport = {
  themeColor: '#1a1a1a',
  colorScheme: 'light',
}

/** Title, description, canonical + hreflang alternates and Open Graph per language. */
export function buildMetadata(locale: Locale): Metadata {
  const t = getDict(locale)
  const languages = Object.fromEntries(locales.map((l) => [l, localePath(l)]))
  return {
    metadataBase: new URL(siteConfig.siteUrl),
    title: t.meta.title,
    description: t.meta.description,
    keywords: t.meta.keywords,
    alternates: {
      canonical: localePath(locale),
      languages: { ...languages, 'x-default': localePath('uz') },
    },
    openGraph: {
      type: 'website',
      locale: t.meta.ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => getDict(l).meta.ogLocale),
      url: localePath(locale),
      siteName: t.school.fullName,
      title: t.meta.title,
      description: t.meta.description,
      images: [{ url: '/brand/og.jpg', width: 1200, height: 630, alt: t.school.fullName }],
    },
    twitter: {
      card: 'summary_large_image',
      title: t.meta.title,
      description: t.meta.description,
      images: ['/brand/og.jpg'],
    },
    formatDetection: { telephone: false },
  }
}
