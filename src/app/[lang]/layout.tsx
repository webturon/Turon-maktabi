import { notFound } from 'next/navigation'
import RootDocument from '@/components/RootDocument'
import { isLocale, locales, defaultLocale } from '@/i18n'
import { buildMetadata } from '@/lib/metadata'

// Root layout of /ru/ and /en/ (Uzbek is served at "/" by app/(uz)).
export const dynamicParams = false
export { viewport } from '@/lib/metadata'

export function generateStaticParams() {
  return locales.filter((l) => l !== defaultLocale).map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params
  return isLocale(lang) ? buildMetadata(lang) : {}
}

export default async function LangLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params
  if (!isLocale(lang) || lang === defaultLocale) notFound()
  return <RootDocument locale={lang}>{children}</RootDocument>
}
