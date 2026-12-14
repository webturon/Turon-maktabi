import type { Dict } from '@/content/uz'
import { ArchOutline, Kicker, Photo } from '../ui'

export default function About({ t }: { t: Dict }) {
  const { about } = t
  return (
    <section id="maktab" className="band bg-paper" aria-labelledby="about-title">
      <div className="shell">
        <div className="grid grid-cols-1 gap-x-16 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div data-reveal>
              <Kicker>{about.kicker}</Kicker>
              <h2 id="about-title" className="mt-6 text-[clamp(40px,5.6vw,68px)]">
                {about.title}
              </h2>
            </div>

            <div
              data-reveal
              className="relative mt-12 hidden max-w-[400px] lg:block"
              style={{ '--d': '120ms' } as React.CSSProperties}
            >
              <ArchOutline className="-inset-[12px] h-[calc(100%+24px)] w-[calc(100%+24px)] text-gold" />
              <div className="arch relative aspect-[4/5] overflow-hidden bg-paper-2">
                <Photo
                  src={about.image.src}
                  alt={about.image.alt}
                  sizes="400px"
                  position="62% 50%"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pt-[118px]">
            <p
              data-reveal
              className="font-display text-[clamp(25px,2.7vw,34px)] leading-[1.3] text-ink"
            >
              {about.lead}
            </p>
            <p
              data-reveal
              className="mt-7 max-w-[40rem] text-[17px] leading-[1.75] text-mute"
              style={{ '--d': '80ms' } as React.CSSProperties}
            >
              {about.body}
            </p>

            <div data-reveal className="relative mt-10 overflow-hidden rounded-[3px] lg:hidden">
              <div className="relative aspect-[16/10]">
                <Photo
                  src={about.image.src}
                  alt={about.image.alt}
                  sizes="(min-width: 768px) 90vw, 100vw"
                  position="62% 40%"
                />
              </div>
            </div>

            <figure
              data-reveal
              className="mt-12 border-t border-ink/15 pt-8"
              style={{ '--d': '120ms' } as React.CSSProperties}
            >
              <figcaption className="text-[14px] font-medium text-gold-deep">
                {about.missionLabel}
              </figcaption>
              <blockquote className="mt-3 font-display text-[clamp(28px,3.3vw,42px)] italic leading-[1.18] text-ink">
                {t.ui.quoteOpen}
                {about.mission}
                {t.ui.quoteClose}
              </blockquote>
            </figure>
          </div>
        </div>

        <ul className="mt-20 grid grid-cols-1 border-t border-ink/15 sm:grid-cols-2 lg:mt-28 lg:grid-cols-4">
          {about.pillars.map((p, i) => (
            <li
              key={p.title}
              data-reveal
              style={{ '--d': `${i * 90}ms` } as React.CSSProperties}
              className={`py-8 sm:pr-8 lg:py-10 ${i > 0 ? 'max-sm:border-t max-sm:border-ink/15' : ''} ${
                i % 2 === 1 ? 'sm:border-l sm:border-ink/15 sm:pl-8' : ''
              } ${i > 1 ? 'sm:max-lg:border-t sm:max-lg:border-ink/15' : ''} ${i === 2 ? 'lg:border-l lg:border-ink/15 lg:pl-8' : ''}`}
            >
              <h3 className="text-[32px] leading-none">{p.title}</h3>
              <p className="mt-4 text-[15.5px] leading-[1.65] text-mute">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
