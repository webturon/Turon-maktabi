import { notFound } from 'next/navigation'
import SitePage from '@/components/SitePage'
import { isLocale } from '@/i18n'

export default async function Page({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  return <SitePage locale={lang} />
}
