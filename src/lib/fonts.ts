import { Cormorant_Garamond, Onest } from 'next/font/google'

// One font setup for every root layout and the 404 page: a second, different
// instance would add its own preloads to every page.
// `subsets` only picks the files to preload. Every subset (Cyrillic for /ru/
// included) stays in the CSS and is fetched by unicode-range when used.
const display = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const sans = Onest({
  variable: '--font-onest',
  subsets: ['latin'],
  display: 'swap',
})

export const fontVariables = `${display.variable} ${sans.variable}`
