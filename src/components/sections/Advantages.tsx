import type { Dict } from '@/content/uz'
import { Kicker, Photo } from '../ui'
import { AdvantageIcon } from '../Icons'

export default function Advantages({ t }: { t: Dict }) {
  const { advantages } = t
  return (
    <section id="afzalliklar" className="relative bg-paper-2" aria-labelledby="advantages-title">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* full-bleed photo with a quote plate */}
        <div className="relative min-h-[420px] sm:min-h-[520px] lg:col-span-5 lg:min-h-full">
          <div className="lg:sticky lg:top-0 lg:h-[100svh]">
            <div className="absolute inset-0 overflow-hidden lg:relative lg:h-full">
              <Photo
                src={advantages.image.src}
                alt={advantages.image.alt}
                sizes="(min-width: 1024px) 42vw, 100vw"
                position="40% 50%"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
              <figure className="absolute inset-x-0 bottom-0 p-7 sm:p-10 lg:p-12">
                <blockquote className="max-w-[22ch] font-display text-[clamp(30px,3.4vw,44px)] italic leading-[1.12] text-cream">
                  {t.ui.quoteOpen}
                  {advantages.quote}
                  {t.ui.quoteClose}
                </blockquote>
              </figure>
            </div>
          </div>
        </div>

        <div className="band px-5 md:px-10 lg:col-span-7 lg:px-14 xl:px-20">
          <div className="max-w-[720px]">
            <div data-reveal>
              <Kicker>{advantages.kicker}</Kicker>
              <h2 id="advantages-title" className="mt-6 text-[clamp(38px,4.8vw,62px)]">
                {advantages.title}
              </h2>
              <p className="mt-6 max-w-[34rem] text-[17px] leading-[1.7] text-mute">
                {advantages.lead}
              </p>
            </div>

            <ul className="mt-14 grid grid-cols-1 gap-x-12 sm:grid-cols-2">
              {advantages.items.map((item, i) => (
                <li
                  key={item.title}
                  data-reveal
                  className="border-t border-ink/15 py-8"
                  style={{ '--d': `${(i % 2) * 90}ms` } as React.CSSProperties}
                >
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-gold-light">
                    <AdvantageIcon name={item.icon} size={22} />
                  </span>
                  <h3 className="mt-6 text-[28px] leading-[1.1]">{item.title}</h3>
                  <p className="mt-3 text-[15.5px] leading-[1.65] text-mute">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
