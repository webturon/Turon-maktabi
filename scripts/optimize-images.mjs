// Turns the source photos in assets/photos/*.jpg into responsive WebP files
// in public/images/<name>-<width>.webp. The widths must match WIDTHS in
// src/lib/image-loader.ts. Run after adding or replacing a photo:
//   npm run images
import { readdir, mkdir, copyFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const ROOT = path.resolve(import.meta.dirname, '..')
const SRC = path.join(ROOT, 'assets/photos')
const OUT = path.join(ROOT, 'public/images')
const WIDTHS = [480, 800, 1200, 1800]

const LOGO_SRC = path.join(ROOT, 'assets/brand/turon-logo.jpg')
const BRAND_OUT = path.join(ROOT, 'public/brand')

await mkdir(OUT, { recursive: true })
await mkdir(BRAND_OUT, { recursive: true })

const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f))
for (const file of files) {
  const name = file.replace(/\.[^.]+$/, '')
  const input = sharp(path.join(SRC, file)).rotate()
  for (const width of WIDTHS) {
    await input
      .clone()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: width >= 1200 ? 72 : 76, effort: 5 })
      .toFile(path.join(OUT, `${name}-${width}.webp`))
  }
  console.log(`images: ${name} -> ${WIDTHS.length} sizes`)
}

// Brand: the original logo is copied untouched (used for Open Graph), plus a
// small WebP for the header and footer. The logo itself is never altered.
await copyFile(LOGO_SRC, path.join(BRAND_OUT, 'turon-logo.jpg'))
await sharp(LOGO_SRC)
  .resize(240)
  .webp({ quality: 90 })
  .toFile(path.join(BRAND_OUT, 'turon-logo-240.webp'))
// Open Graph card (1200x630): the logo centred on its own background colour.
await sharp(LOGO_SRC)
  .resize(630, 630)
  .extend({ left: 285, right: 285, background: '#1a1a1a' })
  .jpeg({ quality: 86 })
  .toFile(path.join(BRAND_OUT, 'og.jpg'))
// Favicons (Next.js file conventions in src/app).
const APP = path.join(ROOT, 'src/app')
await sharp(LOGO_SRC)
  .resize(192)
  .png({ palette: true, quality: 90 })
  .toFile(path.join(APP, 'icon.png'))
await sharp(LOGO_SRC)
  .resize(180)
  .png({ palette: true, quality: 90 })
  .toFile(path.join(APP, 'apple-icon.png'))
console.log('brand: logo copied, og.jpg and icons written')
