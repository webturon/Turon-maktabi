'use client'

import { useEffect, useRef, useState } from 'react'
import type { Dict } from '@/content/uz'
import { locales, localeNames, localePath, type Locale } from '@/i18n'
import { siteConfig, phoneHref } from '@/config/site'
import { LogoMark } from './ui'
import { ArrowRight, Close, Menu, Phone } from './Icons'

/** UZ · RU · EN links; keeps the section the visitor is reading. */
function LangSwitch({
  locale,
  hash,
  label,
  className = '',
}: {
  locale: Locale
  hash: string
  label: string
  className?: string
}) {
  return (
    <nav aria-label={label} className={className}>
      <ul className="flex items-center rounded-full border border-cream/15 p-1">
        {locales.map((l) => (
          <li key={l}>
            <a
              href={`${localePath(l)}${hash}`}
              hrefLang={l}
              lang={l}
              aria-current={l === locale ? 'true' : undefined}
              className={`grid h-8 min-w-9 place-items-center rounded-full px-2 text-[12.5px] font-medium tracking-[0.04em] transition-colors duration-300 ${
                l === locale ? 'bg-cream/10 text-gold-light' : 'text-cream/60 hover:text-gold-light'
              }`}
            >
              <span aria-hidden="true">{localeNames[l].short}</span>
              <span className="sr-only">{localeNames[l].full}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default function Header({
  locale,
  nav,
  cta,
  ui,
  subtitle,
}: {
  locale: Locale
  nav: Dict['nav']
  cta: Dict['cta']
  ui: Dict['ui']
  subtitle: string
}) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string>('')
  const menuButton = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  // Solid background after the first scroll.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the nav link of the section in view.
  useEffect(() => {
    const ids = nav.map((n) => n.href.slice(1))
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    sections.forEach((s) => sectionObserver.observe(s))
    return () => sectionObserver.disconnect()
  }, [nav])

  // Mobile menu: lock scroll, close on Escape, keep focus inside.
  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    const button = menuButton.current
    root.style.overflow = 'hidden'
    const first = panel.current?.querySelector<HTMLElement>('a, button')
    first?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'Tab' && panel.current) {
        // The close (menu) button lives in the header, so it joins the cycle.
        const focusables = panel.current.querySelectorAll<HTMLElement>('a, button')
        const list = [button, ...Array.from(focusables)].filter(Boolean) as HTMLElement[]
        const i = list.indexOf(document.activeElement as HTMLElement)
        if (e.shiftKey && i <= 0) {
          e.preventDefault()
          list[list.length - 1]?.focus()
        } else if (!e.shiftKey && i === list.length - 1) {
          e.preventDefault()
          list[0]?.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      root.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      button?.focus({ preventScroll: true })
    }
  }, [open])

  const solid = scrolled || open

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-500 ${
          solid
            ? 'border-b border-gold/15 bg-ink/95 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="shell flex h-[68px] items-center justify-between gap-6 md:h-[80px]">
          <a
            href="#top"
            className="flex min-w-0 items-center gap-3 text-cream"
            aria-label={ui.home}
          >
            <LogoMark
              alt={ui.logoAlt}
              size={52}
              className="-my-1 h-[46px] w-[46px] md:h-[54px] md:w-[54px]"
            />
            <span className="flex min-w-0 flex-col leading-none">
              <span className="truncate font-display text-[21px] font-semibold tracking-[0.01em] md:text-[23px]">
                Turon Odob-ilm
              </span>
              <span className="mt-1 truncate text-[12px] text-mute-ink">{subtitle}</span>
            </span>
          </a>

          <nav aria-label={ui.mainNav} className="hidden xl:block">
            <ul className="flex items-center gap-0.5 2xl:gap-1">
              {nav.map((item) => (
                <li key={item.href} className={item.wideOnly ? 'hidden 2xl:block' : undefined}>
                  <a
                    href={item.href}
                    aria-current={active === item.href ? 'location' : undefined}
                    className={`relative whitespace-nowrap rounded-full px-2 py-2 text-[14.5px] 2xl:px-3 transition-colors duration-300 hover:text-gold-light ${
                      active === item.href ? 'text-gold-light' : 'text-cream/80'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute inset-x-2 -bottom-0.5 2xl:inset-x-3 h-px origin-left bg-gold transition-transform duration-500 ${
                        active === item.href ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <LangSwitch
              locale={locale}
              hash={active}
              label={ui.language}
              className="hidden md:block"
            />
            <a
              href={cta.href}
              className="btn btn-gold hidden min-h-[46px] px-5 text-[14.5px] sm:inline-flex"
            >
              {cta.label}
            </a>
            <button
              ref={menuButton}
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 text-cream transition-colors hover:border-gold-light hover:text-gold-light xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? ui.closeMenu : ui.openMenu}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <Close size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / tablet menu. Kept outside <header>: the header's backdrop
          filter would otherwise become the containing block of this fixed panel. */}
      <div
        id="mobile-menu"
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={ui.menu}
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[68px] z-40 overflow-y-auto bg-ink md:top-[80px] xl:hidden"
      >
        <div className="shell flex min-h-full flex-col justify-between gap-10 pb-10 pt-8">
          <nav aria-label={ui.mobileNav}>
            <ul className="divide-y divide-cream/10 border-y border-cream/10">
              {nav.map((item, i) => (
                <li
                  key={item.href}
                  className="menu-item"
                  style={{ '--d': `${60 + i * 45}ms` } as React.CSSProperties}
                >
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-center justify-between py-4 font-display text-[30px] leading-tight text-cream transition-colors hover:text-gold-light sm:text-[36px]"
                  >
                    {item.label}
                    <ArrowRight
                      size={22}
                      className="text-gold opacity-60 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="menu-item space-y-5" style={{ '--d': '380ms' } as React.CSSProperties}>
            <LangSwitch
              locale={locale}
              hash={active}
              label={ui.language}
              className="flex justify-center md:hidden"
            />
            <a href={cta.href} onClick={() => setOpen(false)} className="btn btn-gold w-full">
              {cta.label}
              <ArrowRight size={18} />
            </a>
            <a
              href={phoneHref(siteConfig.phone)}
              className="flex items-center justify-center gap-2 text-[15px] text-cream/80 hover:text-gold-light"
            >
              <Phone size={17} className="text-gold" />
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
