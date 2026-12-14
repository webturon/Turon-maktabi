'use client'

// Must match WIDTHS in scripts/optimize-images.mjs.
const WIDTHS = [480, 800, 1200, 1800]

type LoaderArgs = { src: string; width: number; quality?: number }

/**
 * Photos are referenced without extension (e.g. "/images/library") and are
 * served from the pre-generated "/images/library-<width>.webp" files.
 */
export default function imageLoader({ src, width }: LoaderArgs): string {
  const fit = WIDTHS.find((w) => w >= width) ?? WIDTHS[WIDTHS.length - 1]
  return `${src}-${fit}.webp?w=${width}`
}
