import type { Dict } from '@/content/uz'
import { siteConfig, isPlaceholder, mapLinks, phoneHref } from '@/config/site'
import { telegramContactUrl } from '@/lib/telegram'
import { Kicker } from '../ui'
import { ArrowUpRight, Clock, Instagram, MapPin, Phone, Star8, Telegram } from '../Icons'

function Row({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode
  label: string
  children: React.ReactNode
}) {
  return (
    <li className="grid grid-cols-[44px_minmax(0,1fr)] items-start gap-5 border-t border-ink/15 py-6">
      <span className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 text-gold-deep">
        {icon}
      </span>
      <div className="min-w-0 pt-0.5">
        <p className="text-[13.5px] text-mute">{label}</p>
        <div className="mt-1 text-[18px] leading-[1.5] text-ink">{children}</div>
      </div>
    </li>
  )
}

export default function Contact({ t }: { t: Dict }) {
  const { contact, school } = t
  const tg = telegramContactUrl()
  const ig = isPlaceholder(siteConfig.instagramUrl) ? null : siteConfig.instagramUrl
  const maps = mapLinks(siteConfig.address.mapQuery)
  const linkCls =
    'underline decoration-ink/20 underline-offset-4 transition-colors hover:text-gold-deep hover:decoration-gold'

  return (
    <section id="aloqa" className="band bg-paper-2" aria-labelledby="contact-title">
      <div className="shell grid grid-cols-1 gap-x-16 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div data-reveal>
            <Kicker>{contact.kicker}</Kicker>
            <h2 id="contact-title" className="mt-6 text-[clamp(40px,5.6vw,68px)]">
              {contact.title}
            </h2>
            <p className="mt-6 max-w-[30rem] text-[17px] leading-[1.7] text-mute">{contact.lead}</p>
          </div>

          {/* quick actions for phones */}
          <div data-reveal className="mt-10 grid grid-cols-1 gap-3 xs:grid-cols-2 sm:hidden">
            <a href={phoneHref(siteConfig.phone)} className="btn btn-ink">
              <Phone size={18} /> {contact.actions.call}
            </a>
            {tg && (
              <a href={tg} target="_blank" rel="noopener noreferrer" className="btn btn-line-dark">
                <Telegram size={18} /> {contact.actions.write}
              </a>
            )}
          </div>

          <ul data-reveal className="mt-10 border-b border-ink/15 sm:mt-12">
            <Row icon={<MapPin size={19} />} label={contact.labels.address}>
              <address className="not-italic">
                {school.address1}
                <br />
                <span className="text-mute">{school.address2}</span>
              </address>
            </Row>
            <Row icon={<Phone size={18} />} label={contact.labels.phone}>
              <a href={phoneHref(siteConfig.phone)} className={linkCls}>
                {siteConfig.phone}
              </a>
            </Row>
            <Row icon={<Clock size={19} />} label={contact.labels.hours}>
              <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-0.5">
                {school.hours.map((h) => (
                  <div key={h.days} className="contents">
                    <dt>{h.days}</dt>
                    <dd className="whitespace-nowrap tabular-nums text-mute">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </Row>
            <Row icon={<Telegram size={18} />} label={contact.labels.telegram}>
              {tg ? (
                <a href={tg} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  {tg.replace(/^https?:\/\//, '')}
                </a>
              ) : (
                <span className="text-mute">{t.ui.linkSoon}</span>
              )}
            </Row>
            <Row icon={<Instagram size={18} />} label={contact.labels.instagram}>
              {ig ? (
                <a href={ig} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  {ig.replace(/^https?:\/\/(www\.)?/, '')}
                </a>
              ) : (
                <span className="text-mute">{t.ui.linkSoon}</span>
              )}
            </Row>
          </ul>
        </div>

        {/* Location panel. The exact coordinates are not known yet, so this is
            a designed placeholder with links that search the address. */}
        <div
          data-reveal
          className="lg:col-span-6"
          style={{ '--d': '120ms' } as React.CSSProperties}
        >
          <div className="relative flex min-h-[480px] flex-col gap-6 overflow-hidden rounded-[6px] bg-ink p-7 text-cream md:min-h-[560px] md:p-10 lg:h-full">
            <svg aria-hidden="true" className="absolute inset-0 h-full w-full">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M40 0H0V40" fill="none" stroke="rgb(243 238 227 / 0.05)" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>

            <p className="relative text-[14px] text-cream/60">{contact.mapTitle}</p>

            <div className="relative grid min-h-[150px] flex-1 place-items-center">
              <svg
                aria-hidden="true"
                viewBox="0 0 600 600"
                className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2"
              >
                {[70, 140, 210, 280].map((r, i) => (
                  <circle
                    key={r}
                    cx="300"
                    cy="300"
                    r={r}
                    fill="none"
                    stroke="rgb(210 162 58)"
                    strokeOpacity={0.34 - i * 0.07}
                  />
                ))}
              </svg>
              <span className="absolute h-24 w-24 animate-ping rounded-full bg-gold/15 [animation-duration:2.6s]" />
              <span className="relative grid h-16 w-16 place-items-center rounded-full bg-gold text-ink shadow-[0_0_0_10px_rgb(210_162_58/0.15)]">
                <MapPin size={28} strokeWidth={1.7} />
              </span>
            </div>

            <div className="relative">
              <p className="flex items-center gap-2 text-[14px] text-gold-light">
                <Star8 size={10} /> {school.fullName}
              </p>
              <p className="mt-2 font-display text-[26px] leading-[1.2] md:text-[30px]">
                {school.address1}
              </p>
              <p className="mt-1 text-[15px] text-cream/60">{school.address2}</p>
              <div className="mt-7 flex flex-col gap-3 xs:flex-row">
                <a
                  href={maps.google}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold"
                >
                  {contact.google} <ArrowUpRight size={17} />
                </a>
                <a
                  href={maps.yandex}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-line-light"
                >
                  {contact.yandex} <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
