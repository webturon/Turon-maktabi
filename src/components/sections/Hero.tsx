import type { Dict } from '@/content/uz'
import { ArchOutline, LogoMark, Photo } from '../ui'
import { ArrowRight, Star8 } from '../Icons'

function Seal({ text, logoAlt }: { text: string; logoAlt: string }) {
  return (
    <div className="relative grid h-[118px] w-[118px] place-items-center rounded-full bg-ink ring-1 ring-gold/40 md:h-[138px] md:w-[138px]">
      <svg
        viewBox="0 0 200 200"
        className="spin-slow absolute inset-0 h-full w-full text-gold-light"
        aria-hidden="true"
      >
        <defs>
          <path id="seal-circle" d="M100 100m-76 0a76 76 0 1 1 152 0a76 76 0 1 1-152 0" />
        </defs>
        <text
          fontSize="15"
          fill="currentColor"
          style={{ fontFamily: 'var(--font-sans)', letterSpacing: '0.2em' }}
        >
          <textPath href="#seal-circle" textLength={474} lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <LogoMark
        alt={logoAlt}
        size={64}
        className="h-[56px] w-[56px] rounded-full md:h-[66px] md:w-[66px]"
      />
    </div>
  )
}

export default function Hero({ t }: { t: Dict }) {
  const { hero, cta } = t
  return (
    <section id="top" className="relative isolate overflow-hidden bg-ink text-cream">
      {/* soft light behind the arch, echoing the glowing book in the logo */}
      <div
        aria-hidden="true"
        className="absolute -z-10 h-[780px] w-[780px] rounded-full opacity-60 blur-3xl max-lg:left-1/2 max-lg:top-[46%] max-lg:-translate-x-1/2 lg:right-[-140px] lg:top-[-60px]"
        style={{ background: 'radial-gradient(closest-side, rgb(210 162 58 / 0.22), transparent)' }}
      />

      <div className="shell grid min-h-[100svh] grid-cols-1 items-center gap-x-10 gap-y-14 pb-14 pt-[124px] md:pt-[140px] lg:grid-cols-12 lg:pb-16 lg:pt-[150px]">
        <div className="lg:col-span-7">
          <p
            className="rise kicker text-gold-light"
            style={{ '--d': '80ms' } as React.CSSProperties}
          >
            <Star8 size={11} className="text-gold" />
            {hero.kicker}
          </p>

          <h1 className="mt-7 text-[clamp(50px,9.6vw,112px)] font-medium lg:text-[clamp(64px,8.4vw,112px)] leading-[0.96] tracking-[-0.02em]">
            <span className="rise block" style={{ '--d': '160ms' } as React.CSSProperties}>
              {hero.title[0]}
            </span>
            <span className="rise block" style={{ '--d': '260ms' } as React.CSSProperties}>
              {hero.title[1]} <em className="font-normal italic">{hero.title[2]}</em>
            </span>
          </h1>

          <p
            className="rise mt-8 max-w-[34rem] text-[17px] leading-[1.7] text-cream/75 md:text-[18px]"
            style={{ '--d': '380ms' } as React.CSSProperties}
          >
            {hero.lead}
          </p>

          <div
            className="rise mt-10 flex flex-col gap-3 xs:flex-row xs:flex-wrap"
            style={{ '--d': '480ms' } as React.CSSProperties}
          >
            <a href={cta.href} className="btn btn-gold">
              {cta.label}
              <ArrowRight size={18} />
            </a>
            <a href={hero.secondary.href} className="btn btn-line-light">
              {hero.secondary.label}
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[440px] lg:col-span-5 lg:mr-0 lg:max-w-[470px]">
          <div className="unveil relative" style={{ '--d': '200ms' } as React.CSSProperties}>
            <ArchOutline className="-inset-[14px] h-[calc(100%+28px)] w-[calc(100%+28px)] text-gold/55" />
            <div className="arch relative aspect-[4/5] w-full overflow-hidden bg-ink-3 sm:aspect-[4/5.2]">
              <Photo
                src={hero.image.src}
                alt={hero.image.alt}
                sizes="(min-width: 1024px) 470px, (min-width: 480px) 440px, 92vw"
                position="58% 50%"
                preload
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/70 to-transparent" />
              <p className="absolute bottom-0 right-0 max-w-[62%] px-5 pb-5 text-right font-display text-[18px] italic leading-snug text-cream/90 sm:max-w-[70%] sm:px-6 sm:pb-6 md:text-[21px]">
                {hero.caption}
              </p>
            </div>
          </div>
          <div
            className="rise absolute -bottom-8 -left-3 sm:-left-10 lg:-left-8 xl:-left-16"
            style={{ '--d': '700ms' } as React.CSSProperties}
          >
            <Seal text={hero.seal} logoAlt={t.ui.logoAlt} />
          </div>
        </div>
      </div>

      {/* four pillars strip */}
      <div className="shell pb-10 md:pb-14">
        <ul className="grid grid-cols-2 border-t border-cream/12 md:grid-cols-4">
          {hero.pillars.map((p, i) => (
            <li
              key={p.title}
              className={`rise py-6 pr-4 md:py-8 ${i % 2 === 1 ? 'max-md:pl-5 max-md:border-l max-md:border-cream/12' : ''} ${
                i > 0 ? 'md:border-l md:border-cream/12 md:pl-7' : ''
              } ${i > 1 ? 'max-md:border-t max-md:border-cream/12' : ''}`}
              style={{ '--d': `${820 + i * 90}ms` } as React.CSSProperties}
            >
              <p className="font-display text-[24px] leading-tight text-gold-light md:text-[28px]">
                {p.title}
              </p>
              <p className="mt-1.5 text-[14px] text-cream/60">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
