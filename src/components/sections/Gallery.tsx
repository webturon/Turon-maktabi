'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { Dict } from '@/content/uz'
import { Kicker, Photo } from '../ui'
import { ChevronLeft, ChevronRight, Close, Expand } from '../Icons'

// Mosaic placement per tile (12-column grid on desktop, 2 columns on phones).
const LAYOUT = [
  'col-span-2 row-span-2 md:col-span-6 md:row-span-2',
  'col-span-1 row-span-2 md:col-span-3 md:row-span-2',
  'col-span-1 row-span-1 md:col-span-3 md:row-span-1',
  'col-span-1 row-span-1 md:col-span-3 md:row-span-1',
  'col-span-2 row-span-1 md:col-span-4 md:row-span-1',
  'col-span-1 row-span-1 md:col-span-4 md:row-span-1',
  'col-span-1 row-span-1 md:col-span-4 md:row-span-1',
  'col-span-2 row-span-1 md:col-span-12 md:row-span-1 lg:hidden',
]

export default function Gallery({ gallery, ui }: { gallery: Dict['gallery']; ui: Dict['ui'] }) {
  const items = gallery.items
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState<number | null>(null)
  const touchX = useRef<number | null>(null)

  const open = (i: number) => {
    setIndex(i)
    dialog.current?.showModal()
  }
  const close = () => dialog.current?.close()
  const step = useCallback(
    (dir: number) => setIndex((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length]
  )

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    const onKey = (e: KeyboardEvent) => {
      if (!d.open) return
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    const onClose = () => setIndex(null)
    window.addEventListener('keydown', onKey)
    d.addEventListener('close', onClose)
    return () => {
      window.removeEventListener('keydown', onKey)
      d.removeEventListener('close', onClose)
    }
  }, [step])

  const current = index === null ? null : items[index]

  return (
    <section id="galereya" className="band bg-ink text-cream" aria-labelledby="gallery-title">
      <div className="shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div data-reveal>
            <Kicker tone="light">{gallery.kicker}</Kicker>
            <h2 id="gallery-title" className="mt-6 max-w-[16ch] text-[clamp(40px,5.6vw,68px)]">
              {gallery.title}
            </h2>
          </div>
          {gallery.note && <p className="text-[14px] text-cream/50 md:pb-3">{gallery.note}</p>}
        </div>

        <ul className="mt-14 grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[210px] md:mt-16 md:grid-cols-12 md:gap-4 lg:auto-rows-[230px]">
          {items.map((item, i) => (
            <li
              key={item.src}
              data-reveal
              className={LAYOUT[i]}
              style={{ '--d': `${(i % 4) * 70}ms` } as React.CSSProperties}
            >
              <button
                type="button"
                onClick={() => open(i)}
                className="zoom group relative block h-full w-full overflow-hidden rounded-[3px] bg-ink-3 text-left"
                aria-label={`${item.caption} — ${ui.enlarge}`}
              >
                <Photo
                  src={item.src}
                  alt={item.alt}
                  sizes={
                    i === 0 ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 33vw, 50vw'
                  }
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 md:p-5">
                  <span className="font-display text-[19px] italic leading-tight text-cream md:text-[22px]">
                    {item.caption}
                  </span>
                  <span className="hidden h-9 w-9 shrink-0 place-items-center rounded-full border border-cream/30 text-cream opacity-0 transition-opacity duration-500 group-hover:opacity-100 md:grid">
                    <Expand size={15} />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={ui.gallery}
        onClick={(e) => {
          if (e.target === e.currentTarget) close()
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return
          const dx = e.changedTouches[0].clientX - touchX.current
          if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1)
          touchX.current = null
        }}
      >
        {current && index !== null && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-5 py-4 md:px-8">
              <p className="text-[14px] tabular-nums text-cream/60" aria-live="polite">
                {index + 1} / {items.length}
              </p>
              <button
                type="button"
                onClick={close}
                autoFocus
                className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 hover:border-gold-light hover:text-gold-light"
                aria-label={ui.close}
              >
                <Close size={20} />
              </button>
            </div>
            <div
              className="relative min-h-0 flex-1"
              onClick={(e) => e.target === e.currentTarget && close()}
            >
              <div
                key={current.src}
                className="pointer-events-none absolute inset-4 md:inset-x-24 md:inset-y-2"
              >
                <Photo src={current.src} alt={current.alt} sizes="100vw" fit="contain" />
              </div>
              <button
                type="button"
                onClick={() => step(-1)}
                className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-ink/70 text-cream ring-1 ring-cream/20 hover:text-gold-light md:left-6"
                aria-label={ui.prev}
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-ink/70 text-cream ring-1 ring-cream/20 hover:text-gold-light md:right-6"
                aria-label={ui.next}
              >
                <ChevronRight size={22} />
              </button>
            </div>
            <p className="px-5 py-5 text-center font-display text-[22px] italic md:py-6">
              {current.caption}
            </p>
          </div>
        )}
      </dialog>
    </section>
  )
}
