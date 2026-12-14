import type { Dict } from '@/content/uz'
import { siteConfig, phoneHref } from '@/config/site'
import AdmissionForm from '../AdmissionForm'
import { Kicker, Photo } from '../ui'
import { Phone } from '../Icons'

export default function Admission({ t }: { t: Dict }) {
  const { admission } = t
  return (
    <section id="qabul" className="bg-paper" aria-labelledby="admission-title">
      {/* photo band with the headline */}
      <div className="relative isolate flex min-h-[460px] items-end overflow-hidden bg-ink md:min-h-[560px] lg:min-h-[640px]">
        <Photo
          src={admission.image.src}
          alt={admission.image.alt}
          sizes="100vw"
          position="50% 35%"
          className="-z-10"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/55 to-ink/10" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/80 via-ink/30 to-transparent" />
        <div className="shell pb-14 pt-32 md:pb-20 lg:pb-64">
          <div data-reveal className="max-w-[880px] lg:max-w-[46%]">
            <Kicker tone="light">{admission.kicker}</Kicker>
            <h2
              id="admission-title"
              className="mt-6 text-[clamp(42px,6.4vw,84px)] leading-[0.98] text-cream"
            >
              {admission.title}
            </h2>
          </div>
        </div>
      </div>

      <div className="shell grid grid-cols-1 gap-x-16 gap-y-14 pb-24 pt-14 md:pb-32 lg:grid-cols-12 lg:pt-20">
        <div className="lg:col-span-5">
          <p data-reveal className="font-display text-[clamp(24px,2.4vw,30px)] leading-[1.35]">
            {admission.lead}
          </p>

          <ol className="mt-12 space-y-0">
            {admission.steps.map((s, i) => (
              <li
                key={s.title}
                data-reveal
                className="relative flex gap-6 pb-9 last:pb-0"
                style={{ '--d': `${i * 90}ms` } as React.CSSProperties}
              >
                {i < admission.steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[21px] top-12 bottom-1 w-px bg-ink/15"
                  />
                )}
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold font-display text-[20px] text-gold-deep">
                  {i + 1}
                </span>
                <div className="pt-1.5">
                  <h3 className="font-sans text-[18px] font-semibold leading-snug">{s.title}</h3>
                  <p className="mt-1.5 text-[15.5px] leading-[1.6] text-mute">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div data-reveal className="mt-12 border-t border-ink/15 pt-8">
            <p className="text-[14px] text-mute">{admission.callLabel}</p>
            <a
              href={phoneHref(siteConfig.phone)}
              className="mt-2 inline-flex items-center gap-3 font-display text-[32px] leading-none text-ink transition-colors hover:text-gold-deep"
            >
              <Phone size={22} className="text-gold-deep" />
              {siteConfig.phone}
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative rounded-[6px] bg-ink p-6 text-cream shadow-[0_40px_80px_-40px_rgb(26_26_26/0.55)] xs:p-8 md:p-12 lg:-mt-80">
            <AdmissionForm form={admission.form} message={admission.message} />
          </div>
        </div>
      </div>
    </section>
  )
}
