import type { Dict } from '@/content/uz'
import { Kicker, Photo } from '../ui'

/** Arch portrait; until a photo is set, a quiet silhouette holds its place. */
function Portrait({ photo, alt, sizes }: { photo: string; alt: string; sizes: string }) {
  return (
    <div className="arch relative aspect-[4/5] overflow-hidden bg-paper-2">
      {photo ? (
        <Photo src={photo} alt={alt} sizes={sizes} position="50% 25%" />
      ) : (
        <svg
          viewBox="0 0 100 125"
          preserveAspectRatio="xMidYMax meet"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <circle cx="50" cy="64" r="17" className="fill-ink/[0.07]" />
          <path d="M14 125c0-25 16-39 36-39s36 14 36 39Z" className="fill-ink/[0.07]" />
        </svg>
      )}
    </div>
  )
}

function GroupTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-5">
      <h3 className="shrink-0 font-sans text-[13px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
        {children}
      </h3>
      <span className="h-px flex-1 bg-ink/15" aria-hidden="true" />
    </div>
  )
}

export default function Team({ t }: { t: Dict }) {
  const { team } = t
  return (
    <section id="jamoa" className="band bg-paper" aria-labelledby="team-title">
      <div className="shell">
        <div className="grid grid-cols-1 items-end gap-x-16 gap-y-6 lg:grid-cols-12">
          <div data-reveal className="lg:col-span-7">
            <Kicker>{team.kicker}</Kicker>
            <h2 id="team-title" className="mt-6 text-[clamp(40px,5.6vw,68px)]">
              {team.title}
            </h2>
          </div>
          <p
            data-reveal
            className="max-w-[30rem] text-[17px] leading-[1.7] text-mute lg:col-span-5 lg:pb-3"
            style={{ '--d': '80ms' } as React.CSSProperties}
          >
            {team.lead}
          </p>
        </div>

        <div className="mt-16 md:mt-20">
          <GroupTitle>{team.leadersTitle}</GroupTitle>
          {/* Phones: compact rows; from 640px: three arches side by side. */}
          <ul className="mt-8 grid grid-cols-1 gap-y-6 sm:mt-10 sm:grid-cols-3 sm:gap-x-8 lg:gap-x-12">
            {team.leaders.map((p, i) => (
              <li key={p.role} data-reveal style={{ '--d': `${i * 110}ms` } as React.CSSProperties}>
                <article className="zoom flex items-center gap-5 sm:block">
                  <div className="w-[104px] shrink-0 sm:w-auto">
                    <Portrait
                      photo={p.photo}
                      alt={p.name}
                      sizes="(min-width: 1280px) 380px, (min-width: 640px) 31vw, 104px"
                    />
                  </div>
                  <div className="sm:pt-6">
                    {p.name ? (
                      <>
                        <p className="text-[13.5px] font-medium text-gold-deep">{p.role}</p>
                        <h4 className="mt-2 font-display text-[28px] leading-[1.1] md:text-[32px]">
                          {p.name}
                        </h4>
                        {p.bio ? (
                          <p className="mt-3 text-[15.5px] leading-[1.65] text-mute">{p.bio}</p>
                        ) : null}
                      </>
                    ) : (
                      <>
                        <h4 className="font-display text-[22px] leading-[1.15] text-balance sm:text-[clamp(22px,2.2vw,28px)]">
                          {p.role}
                        </h4>
                        <p className="mt-2 text-[14px] text-mute">{team.pending}</p>
                      </>
                    )}
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 md:mt-24">
          <GroupTitle>{team.teachersTitle}</GroupTitle>
          <ul className="mt-8 grid grid-cols-1 gap-y-5 sm:mt-10 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-6 lg:gap-x-7">
            {team.teachers.map((p, i) => (
              <li
                key={p.subject}
                data-reveal
                style={{ '--d': `${(i % 6) * 70}ms` } as React.CSSProperties}
              >
                <article className="zoom flex items-center gap-4 sm:block">
                  <div className="w-[64px] shrink-0 sm:w-auto">
                    <Portrait
                      photo={p.photo}
                      alt={p.name}
                      sizes="(min-width: 1024px) 180px, (min-width: 640px) 30vw, 64px"
                    />
                  </div>
                  <div className="sm:pt-5">
                    {p.name ? (
                      <>
                        <h4 className="font-display text-[22px] leading-[1.15]">{p.name}</h4>
                        <p className="mt-1.5 text-[13.5px] leading-snug text-gold-deep">
                          {p.subject}
                        </p>
                        <p className="mt-0.5 text-[13px] text-mute">{p.role}</p>
                      </>
                    ) : (
                      <>
                        <h4 className="font-display text-[21px] leading-[1.15]">{p.subject}</h4>
                        <p className="mt-1.5 text-[13px] text-mute">{p.role}</p>
                      </>
                    )}
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-14 border-t border-ink/10 pt-6 text-[14px] text-mute md:mt-20">
          {team.note}
        </p>
      </div>
    </section>
  )
}
