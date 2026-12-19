import type { Dict } from '@/content/uz'
import { Kicker } from '../ui'
import { MapPin } from '../Icons'

type Branch = Dict['branches']['items'][number]

function BranchCard({
  branch,
  index,
  homeLinkLabel,
}: {
  branch: Branch
  index: number
  homeLinkLabel: string
}) {
  const className = `group relative flex min-h-56 flex-col justify-between overflow-hidden rounded-[6px] border p-6 transition duration-300 hover:-translate-y-1 md:min-h-64 md:p-7 ${
    index === 0
      ? 'border-gold/70 bg-gold text-ink hover:bg-gold-light'
      : 'border-cream/15 bg-ink-2 text-cream hover:border-gold/60 hover:bg-ink-3'
  }`
  const content = (
    <>
      <span className="flex items-start justify-between">
        <span
          className={`font-display text-[18px] italic ${index === 0 ? 'text-ink/55' : 'text-gold-light/70'}`}
        >
          0{index + 1}
        </span>
        <span
          className={`grid h-11 w-11 place-items-center rounded-full border ${index === 0 ? 'border-ink/20' : 'border-gold/30 text-gold-light'}`}
        >
          <MapPin size={20} />
        </span>
      </span>
      <h3 className="max-w-[12ch] font-display text-[30px] leading-[1.05] md:text-[36px]">
        {branch.name}
      </h3>
    </>
  )

  return branch.href ? (
    <a
      href={branch.href}
      className={className}
      aria-label={`${branch.name} — ${homeLinkLabel}`}
    >
      {content}
    </a>
  ) : (
    <div className={className}>{content}</div>
  )
}

export default function Branches({ branches }: { branches: Dict['branches'] }) {
  return (
    <section
      id="filiallar"
      className="band relative isolate overflow-hidden bg-ink text-cream"
      aria-labelledby="branches-title"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 -top-40 -z-10 h-[520px] w-[520px] rounded-full opacity-50 blur-3xl"
        style={{ background: 'radial-gradient(closest-side, rgb(210 162 58 / 0.18), transparent)' }}
      />
      <div className="shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div data-reveal>
            <Kicker tone="light">{branches.kicker}</Kicker>
            <h2 id="branches-title" className="mt-6 text-[clamp(40px,5.6vw,68px)]">
              {branches.title}
            </h2>
          </div>
          <p className="max-w-[25rem] text-[16px] leading-[1.7] text-cream/60 md:pb-2">
            {branches.lead}
          </p>
        </div>
        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {branches.items.map((branch, index) => (
            <li
              key={branch.name}
              data-reveal
              style={{ '--d': `${index * 90}ms` } as React.CSSProperties}
            >
              <BranchCard
                branch={branch}
                index={index}
                homeLinkLabel={branches.homeLinkLabel}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
