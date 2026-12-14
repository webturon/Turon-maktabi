'use client'

import { useState } from 'react'
import type { Dict } from '@/content/uz'
import { ArchOutline, Kicker, Photo } from '../ui'
import { Plus } from '../Icons'

export default function Philosophy({ philosophy }: { philosophy: Dict['philosophy'] }) {
  const [active, setActive] = useState(0)
  const items = philosophy.items

  return (
    <section
      id="tamoyillar"
      className="band relative overflow-hidden bg-ink text-cream"
      aria-labelledby="philosophy-title"
    >
      <div className="shell grid grid-cols-1 gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div data-reveal>
            <Kicker tone="light">{philosophy.kicker}</Kicker>
            <h2 id="philosophy-title" className="mt-6 max-w-[14ch] text-[clamp(40px,5.6vw,68px)]">
              {philosophy.title}
            </h2>
            <p className="mt-6 max-w-[32rem] text-[17px] text-cream/65">{philosophy.lead}</p>
          </div>

          <ul className="mt-12 border-t border-cream/12 lg:mt-16">
            {items.map((item, i) => {
              const isOpen = active === i
              return (
                <li
                  key={item.title}
                  data-reveal
                  className="border-b border-cream/12"
                  style={{ '--d': `${i * 70}ms` } as React.CSSProperties}
                >
                  <h3 className="font-sans text-base font-normal leading-normal">
                    <button
                      type="button"
                      id={`value-tab-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`value-panel-${i}`}
                      onClick={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      className="group flex w-full items-center justify-between gap-6 py-6 text-left md:py-7"
                    >
                      <span
                        className={`font-display text-[clamp(28px,3.6vw,46px)] leading-[1.05] transition-colors duration-500 ${
                          isOpen ? 'text-gold-light' : 'text-cream/55 group-hover:text-cream'
                        }`}
                      >
                        {item.title}
                      </span>
                      <span
                        className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                          isOpen
                            ? 'rotate-45 border-gold text-gold'
                            : 'border-cream/20 text-cream/50'
                        }`}
                      >
                        <Plus size={18} />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`value-panel-${i}`}
                    role="region"
                    aria-labelledby={`value-tab-${i}`}
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-soft)] ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[34rem] pb-7 text-[17px] leading-[1.7] text-cream/75">
                        {item.text}
                      </p>
                      {/* phones & tablets: the photo sits inside the open item */}
                      <div className="relative mb-8 aspect-[16/10] overflow-hidden rounded-[3px] lg:hidden">
                        {isOpen && (
                          <Photo
                            src={item.image.src}
                            alt={item.image.alt}
                            sizes="(min-width: 768px) 80vw, 100vw"
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        {/* desktop: one sticky arch that cross-fades with the active value */}
        <div className="hidden lg:col-span-5 lg:block">
          <div className="sticky top-[130px] pt-6">
            <div className="relative mx-auto max-w-[440px]">
              <ArchOutline className="-inset-[14px] h-[calc(100%+28px)] w-[calc(100%+28px)] text-gold/45" />
              <div className="arch relative aspect-[4/5.4] overflow-hidden bg-ink-3">
                {items.map((item, i) => (
                  <div
                    key={item.title}
                    className={`absolute inset-0 transition-[opacity,transform] duration-[900ms] ease-[var(--ease-soft)] ${
                      active === i ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-0'
                    }`}
                    aria-hidden={active !== i}
                  >
                    <Photo
                      src={item.image.src}
                      alt={active === i ? item.image.alt : ''}
                      sizes="440px"
                    />
                  </div>
                ))}
                <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink/80 to-transparent" />
                <p
                  className="absolute inset-x-0 bottom-0 p-7 font-display text-[26px] italic text-cream"
                  aria-live="polite"
                >
                  {items[active].title}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
