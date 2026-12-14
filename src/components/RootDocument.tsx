import type { Locale } from '@/i18n'
import { getDict } from '@/i18n'
import { fontVariables } from '@/lib/fonts'
import '@/app/globals.css'

/** <html>/<body> shared by the Uzbek root layout and the /ru, /en root layout. */
export default function RootDocument({
  locale,
  children,
}: {
  locale: Locale
  children: React.ReactNode
}) {
  const t = getDict(locale)
  return (
    <html lang={locale} className={fontVariables} suppressHydrationWarning>
      <body>
        {/* First in <body> so it runs before paint: lets CSS hide
            reveal-on-scroll content only when JS runs. */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
        {/* Pointed-arch clip shape used by the `arch` utility. */}
        <svg width="0" height="0" aria-hidden="true" focusable="false" className="absolute">
          <defs>
            <clipPath id="arch" clipPathUnits="objectBoundingBox">
              <path d="M0 1V0.34C0 0.16 0.22 0.05 0.5 0C0.78 0.05 1 0.16 1 0.34V1Z" />
            </clipPath>
          </defs>
        </svg>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-ink"
        >
          {t.ui.skip}
        </a>
        {children}
      </body>
    </html>
  )
}
