import type { Dict } from '@/content/uz'
import { siteConfig, isPlaceholder, phoneHref } from '@/config/site'
import { telegramContactUrl } from '@/lib/telegram'
import { LogoMark } from '../ui'
import { ArrowUp, Instagram, Telegram } from '../Icons'

export default function Footer({ t }: { t: Dict }) {
  const { footer, nav, cta, school, ui } = t
  const tg = telegramContactUrl()
  const ig = isPlaceholder(siteConfig.instagramHandle) ? null : siteConfig.instagramHandle
  const year = new Date().getFullYear()
  const social = [{ name: 'Telegram', href: tg, icon: <Telegram size={19} /> }]

  return (
    <footer className="bg-ink text-cream">
      <div className="shell border-b border-cream/10 py-16 md:py-20">
        <p className="font-display text-[clamp(44px,8vw,110px)] italic leading-none text-cream/90">
          {footer.motto}
        </p>
      </div>

      <div className="shell grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-20">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-4">
            <LogoMark
              alt={ui.logoAlt}
              size={96}
              className="h-[84px] w-[84px] md:h-[96px] md:w-[96px]"
            />
            <div>
              <p className="font-display text-[28px] font-semibold leading-none">
                {siteConfig.name}
              </p>
              <p className="mt-2 text-[13.5px] text-cream/55">{school.branch}</p>
            </div>
          </div>
          <p className="mt-7 max-w-[26rem] text-[15px] leading-[1.7] text-cream/60">
            {footer.about}
          </p>
          <a href={cta.href} className="btn btn-gold mt-8 min-h-[48px]">
            {cta.label}
          </a>
        </div>

        <nav aria-label={footer.sections} className="lg:col-span-2">
          <p className="text-[13.5px] text-gold-light">{footer.sections}</p>
          <ul className="mt-5 space-y-3">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="text-[15px] text-cream/75 transition-colors hover:text-gold-light"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <p className="text-[13.5px] text-gold-light">{footer.contact}</p>
          <ul className="mt-5 space-y-3 text-[15px] text-cream/75">
            <li>
              <a
                href={phoneHref(siteConfig.phone)}
                className="transition-colors hover:text-gold-light"
              >
                {siteConfig.phone}
              </a>
            </li>
            <li>
              {school.address1}
              <br />
              {school.address2}
            </li>
            {school.hours.map((h) => (
              <li key={h.days} className="tabular-nums">
                {h.days}: {h.time}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <p className="text-[13.5px] text-gold-light">{footer.social}</p>
          <ul className="mt-5 flex flex-wrap items-center gap-3">
            {social.map((s) => (
              <li key={s.name}>
                {s.href ? (
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-gold-light hover:text-gold-light"
                  >
                    {s.icon}
                  </a>
                ) : (
                  <span
                    title={`${s.name}: ${ui.linkSoon}`}
                    className="grid h-11 w-11 place-items-center rounded-full border border-cream/10 text-cream/30"
                  >
                    {s.icon}
                    <span className="sr-only">
                      {s.name}: {ui.linkSoon}
                    </span>
                  </span>
                )}
              </li>
            ))}
            {ig && (
              <li>
                <a
                  href={`https://www.instagram.com/${ig}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram: @${ig}`}
                  className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-gold-light hover:text-gold-light"
                >
                  <Instagram size={19} />
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="shell flex flex-col-reverse items-start justify-between gap-4 border-t border-cream/10 py-7 text-[13.5px] text-cream/45 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-1 sm:gap-1.5">
          <p>
            © {year} {school.fullName}. {footer.rights}
          </p>
          <p>{footer.license}</p>
        </div>
        <a
          href="#top"
          className="inline-flex items-center gap-2 transition-colors hover:text-gold-light"
        >
          {footer.top} <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  )
}
