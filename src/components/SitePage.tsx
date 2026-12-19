import Header from '@/components/Header'
import RevealObserver from '@/components/RevealObserver'
import Assistant from '@/components/Assistant'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Philosophy from '@/components/sections/Philosophy'
import Programs from '@/components/sections/Programs'
import Advantages from '@/components/sections/Advantages'
import Team from '@/components/sections/Team'
import Gallery from '@/components/sections/Gallery'
import Branches from '@/components/sections/Branches'
import Admission from '@/components/sections/Admission'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/sections/Footer'
import { siteConfig } from '@/config/site'
import { getDict, localePath, type Locale } from '@/i18n'
import { assistantText, prepareAssistantTopics } from '@/lib/assistant'

/** The whole one-page site in one language. */
export default function SitePage({ locale }: { locale: Locale }) {
  const t = getDict(locale)

  // Structured data for search engines (schema.org School).
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'School',
    name: t.school.fullName,
    description: t.footer.about,
    url: `${siteConfig.siteUrl}${localePath(locale)}`,
    inLanguage: locale,
    logo: `${siteConfig.siteUrl}/brand/turon-logo.jpg`,
    telephone: siteConfig.phone.replace(/\s/g, ''),
    address: {
      '@type': 'PostalAddress',
      streetAddress: t.school.address1,
      addressLocality: t.school.locality,
      addressRegion: t.school.region,
      addressCountry: 'UZ',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '07:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '07:00',
        closes: '12:00',
      },
    ],
  }

  return (
    <>
      <Header locale={locale} nav={t.nav} cta={t.cta} ui={t.ui} subtitle={t.school.subtitle} />
      <main id="main">
        <Hero t={t} />
        <About t={t} />
        <Philosophy philosophy={t.philosophy} />
        <Programs t={t} />
        <Advantages t={t} />
        <Team t={t} />
        <Gallery gallery={t.gallery} ui={t.ui} />
        <Branches branches={t.branches} />
        <Admission t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
      <Assistant text={assistantText(t)} topics={prepareAssistantTopics(t)} />
      <RevealObserver />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
    </>
  )
}
