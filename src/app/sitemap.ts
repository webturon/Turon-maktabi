import type { MetadataRoute } from 'next'
import { siteConfig } from '@/config/site'
import { locales, localePath } from '@/i18n'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    locales.map((l) => [l, `${siteConfig.siteUrl}${localePath(l)}`])
  )
  return locales.map((l) => ({
    url: `${siteConfig.siteUrl}${localePath(l)}`,
    changeFrequency: 'monthly',
    priority: l === 'uz' ? 1 : 0.8,
    alternates: { languages },
  }))
}
