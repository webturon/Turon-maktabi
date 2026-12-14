import type { Dict } from '@/content/uz'
import { Kicker, Photo } from '../ui'
import { Star8 } from '../Icons'

export default function Programs({ t }: { t: Dict }) {
  const { programs } = t
  return (
    <section id="talim" className="band bg-paper" aria-labelledby="programs-title">
      <div className="shell">
        <div className="grid grid-cols-1 items-end gap-x-16 gap-y-6 lg:grid-cols-12">
          <div data-reveal className="lg:col-span-7">
            <Kicker>{programs.kicker}</Kicker>
            <h2 id="programs-title" className="mt-6 text-[clamp(40px,5.6vw,68px)]">
              {programs.title}
            </h2>
          </div>
          <p
            data-reveal
            className="max-w-[30rem] text-[17px] leading-[1.7] text-mute lg:col-span-5 lg:pb-3"
            style={{ '--d': '80ms' } as React.CSSProperties}
          >
            {programs.lead}
          </p>
        </div>
      </div>

      {/* Three arches, like the arcade of a madrasa courtyard. Phones: swipe row. */}
      <div className="mt-14 md:shell md:mt-20">
        <ol
          aria-label={t.ui.stages}
          className="snap-row flex gap-5 overflow-x-auto px-5 pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 lg:gap-10"
          tabIndex={0}
        >
          {programs.stages.map((stage, i) => (
            <li
              key={stage.title}
              data-reveal
              className="w-[78%] max-w-[360px] shrink-0 md:w-auto md:max-w-none"
              style={{ '--d': `${i * 110}ms` } as React.CSSProperties}
            >
              <article className="zoom group">
                <div className="arch relative aspect-[3/4] overflow-hidden bg-paper-2">
                  <Photo
                    src={stage.image.src}
                    alt={stage.image.alt}
                    sizes="(min-width: 1280px) 380px, (min-width: 768px) 31vw, 78vw"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent" />
                  <p className="absolute bottom-5 left-0 right-0 text-center font-display text-[22px] italic text-cream md:text-[24px]">
                    {stage.motto}
                  </p>
                </div>
                <div className="pt-7 text-center md:px-2">
                  <p className="text-[13.5px] font-medium text-gold-deep">{stage.grades}</p>
                  <h3 className="mt-2 text-[30px] md:text-[clamp(26px,2.6vw,34px)]">
                    {stage.title}
                  </h3>
                  <p className="mx-auto mt-4 max-w-[22rem] text-[15.5px] leading-[1.65] text-mute">
                    {stage.text}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>

      <div className="shell">
        <div className="mt-20 rounded-[4px] bg-paper-2 px-6 py-10 md:mt-24 md:px-10 lg:px-12">
          <ul className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {programs.tracks.map((t, i) => (
              <li key={t.title} data-reveal style={{ '--d': `${i * 80}ms` } as React.CSSProperties}>
                <h3 className="flex items-center gap-2.5 font-sans text-[17px] font-semibold leading-snug">
                  <Star8 size={10} className="shrink-0 text-gold" />
                  {t.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-mute">{t.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 border-t border-ink/10 pt-6 text-[14px] text-mute">{programs.note}</p>
        </div>
      </div>
    </section>
  )
}
