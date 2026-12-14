import type { Metadata } from 'next'
import { locales, localeNames, localePath } from '@/i18n'
import { fontVariables } from '@/lib/fonts'
import './globals.css'

export const metadata: Metadata = {
  title: '404 — Turon Odob-ilm',
  robots: { index: false },
}

// Served for every unknown URL (static export writes it as 404.html).
export default function GlobalNotFound() {
  return (
    <html lang="uz" className={fontVariables}>
      <body className="grid min-h-[100svh] place-items-center bg-ink px-6 text-center text-cream">
        <main>
          <p className="font-display text-[96px] leading-none text-gold-light">404</p>
          <h1 className="mt-6 text-[32px]">Sahifa topilmadi</h1>
          <p className="mt-2 text-cream/60">Страница не найдена · Page not found</p>
          <ul className="mt-10 flex justify-center gap-3">
            {locales.map((l) => (
              <li key={l}>
                <a href={localePath(l)} hrefLang={l} className="btn btn-line-light min-h-[46px]">
                  {localeNames[l].full}
                </a>
              </li>
            ))}
          </ul>
        </main>
      </body>
    </html>
  )
}
