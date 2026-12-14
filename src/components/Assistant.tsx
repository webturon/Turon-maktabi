'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { phoneHref, siteConfig } from '@/config/site'
import { matchTopics, type AssistantAction, type PreparedTopic } from '@/lib/assistant-match'
import type { assistantText } from '@/lib/assistant'
import { adminChatLink } from '@/lib/telegram'
import { ArrowRight, ArrowUp, ArrowUpRight, Chat, Close, Phone, Telegram } from './Icons'
import { LogoMark } from './ui'

type Text = ReturnType<typeof assistantText>
type Message = { id: number; from: 'bot' | 'user'; text: string; actions?: AssistantAction[] }

/**
 * Floating question-and-answer helper. It answers only from the site's own
 * information (TZ §8: no made-up facts); anything else is passed on to the
 * administrator through Telegram or a phone call.
 */
export default function Assistant({ text: a, topics }: { text: Text; topics: PreparedTopic[] }) {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: 'bot', text: a.greeting }])
  const [typing, setTyping] = useState(false)
  const [draft, setDraft] = useState('')
  const nextId = useRef(1)
  const launcher = useRef<HTMLButtonElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const panel = useRef<HTMLElement>(null)
  const log = useRef<HTMLDivElement>(null)
  const restoreFocus = useRef(false)
  const panelId = useId()
  const titleId = useId()
  const inputId = useId()

  function close(focusLauncher = true) {
    restoreFocus.current = focusLauncher
    setOpen(false)
  }

  // Focus: the input on open (not on touch screens, where it would pop up the
  // keyboard), back to the launcher on close.
  useEffect(() => {
    if (open) {
      if (window.matchMedia('(pointer: fine)').matches) input.current?.focus()
      else panel.current?.focus()
    } else if (restoreFocus.current) {
      restoreFocus.current = false
      launcher.current?.focus()
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      restoreFocus.current = true
      setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  // Keep the newest message in view.
  useEffect(() => {
    const el = log.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [messages, typing, open])

  function adminActions(question: string): AssistantAction[] {
    const actions: AssistantAction[] = []
    const telegram = adminChatLink(`${a.adminMessage}\n${question}`)
    if (telegram) actions.push({ label: a.adminTelegram, href: telegram, external: true })
    actions.push({ label: a.adminCall, href: phoneHref(siteConfig.phone), external: false })
    return actions
  }

  function reply(question: string): Message {
    const found = matchTopics(question, topics)
    const id = nextId.current++
    if (!found.length) return { id, from: 'bot', text: a.fallback, actions: adminActions(question) }
    const actions = found.flatMap((t) => t.actions)
    if (found.some((t) => t.admin)) actions.push(...adminActions(question))
    const seen = new Set<string>()
    return {
      id,
      from: 'bot',
      text: found.map((t) => t.answer).join('\n\n'),
      actions: actions.filter((x) => !seen.has(x.label) && !!seen.add(x.label)),
    }
  }

  function ask(raw: string) {
    const question = raw.trim()
    if (!question || typing) return
    setMessages((m) => [...m, { id: nextId.current++, from: 'user', text: question }])
    setDraft('')
    setTyping(true)
    const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 450
    window.setTimeout(() => {
      setMessages((m) => [...m, reply(question)])
      setTyping(false)
    }, delay)
  }

  function onAction(href: string) {
    // On phones the panel covers the page: close it when jumping to a section.
    if (href.startsWith('#') && window.matchMedia('(max-width: 639px)').matches) close(false)
  }

  return (
    <>
      <button
        ref={launcher}
        type="button"
        hidden={open}
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls={panelId}
        className="fixed bottom-4 right-4 z-30 inline-flex h-14 items-center gap-2.5 rounded-full bg-ink pl-3 pr-3 text-cream shadow-[0_16px_36px_-12px_rgba(26,26,26,0.6)] ring-1 ring-gold/45 transition-transform duration-300 hover:-translate-y-0.5 sm:bottom-6 sm:right-6 sm:pr-5"
      >
        <span className="grid h-9 w-9 place-items-center rounded-full bg-gold text-ink">
          <Chat size={19} />
        </span>
        <span className="sr-only text-[14.5px] font-medium sm:not-sr-only">{a.open}</span>
      </button>

      <section
        ref={panel}
        id={panelId}
        role="dialog"
        aria-labelledby={titleId}
        hidden={!open}
        tabIndex={-1}
        className="assistant-panel fixed inset-x-2 bottom-2 z-50 flex h-[640px] max-h-[calc(100svh-1rem)] flex-col overflow-hidden rounded-[20px] bg-paper text-ink shadow-[0_30px_80px_-20px_rgba(26,26,26,0.55)] ring-1 ring-ink/10 outline-none sm:inset-x-auto sm:bottom-6 sm:right-6 sm:h-[620px] sm:max-h-[calc(100svh-3rem)] sm:w-[390px]"
      >
        <header className="flex items-center gap-3 bg-ink px-4 py-3.5 text-cream">
          <LogoMark alt="" size={42} className="h-[42px] w-[42px] rounded-full" />
          <div className="min-w-0 flex-1">
            <h2 id={titleId} className="text-[22px] leading-none">
              {a.title}
            </h2>
            <p className="mt-1.5 text-[12.5px] leading-snug text-mute-ink">{a.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => close()}
            aria-label={a.close}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-cream/20 transition-colors hover:border-gold hover:text-gold-light"
          >
            <Close size={18} />
          </button>
        </header>

        <div
          ref={log}
          role="log"
          aria-live="polite"
          className="flex flex-1 flex-col gap-4 overflow-y-auto overscroll-contain px-4 py-5"
        >
          {messages.map((m) =>
            m.from === 'bot' ? (
              <div key={m.id} className="assistant-msg max-w-[90%]">
                <p className="whitespace-pre-line rounded-[18px] rounded-bl-[6px] bg-paper-2 px-4 py-3 text-[14.5px] leading-[1.55]">
                  <span className="sr-only">{a.bot}: </span>
                  {m.text}
                </p>
                {m.actions?.length ? (
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {m.actions.map((x) => (
                      <a
                        key={x.label}
                        href={x.href}
                        onClick={() => onAction(x.href)}
                        {...(x.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-ink/20 bg-paper px-3.5 py-1.5 text-[13px] font-medium transition-colors hover:border-gold-deep hover:text-gold-deep"
                      >
                        <ActionIcon href={x.href} />
                        {x.label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : (
              <p
                key={m.id}
                className="assistant-msg ml-auto w-fit max-w-[85%] whitespace-pre-line rounded-[18px] rounded-br-[6px] bg-ink px-4 py-3 text-[14.5px] leading-[1.5] text-cream"
              >
                <span className="sr-only">{a.you}: </span>
                {m.text}
              </p>
            )
          )}
          {typing ? (
            <p
              className="flex w-fit items-center gap-1 rounded-[18px] rounded-bl-[6px] bg-paper-2 px-4 py-4 text-ink"
              aria-label={a.typing}
            >
              <span className="typing-dot" />
              <span className="typing-dot" />
              <span className="typing-dot" />
            </p>
          ) : null}
        </div>

        <div className="border-t border-ink/10">
          <ul
            aria-label={a.suggestionsLabel}
            className="snap-row flex gap-2 overflow-x-auto px-4 pt-3"
          >
            {a.suggestions.map((s) => (
              <li key={s} className="shrink-0">
                <button
                  type="button"
                  onClick={() => ask(s)}
                  className="h-8 whitespace-nowrap rounded-full bg-paper-2 px-3.5 text-[13px] text-ink/80 transition-colors hover:bg-gold/25 hover:text-ink"
                >
                  {s}
                </button>
              </li>
            ))}
          </ul>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              ask(draft)
            }}
            className="flex items-center gap-2 px-3 pb-3 pt-2.5"
          >
            <label htmlFor={inputId} className="sr-only">
              {a.placeholder}
            </label>
            {/* 16px text: iOS zooms into smaller inputs on focus. */}
            <input
              ref={input}
              id={inputId}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={300}
              autoComplete="off"
              enterKeyHint="send"
              placeholder={a.placeholder}
              className="h-12 min-w-0 flex-1 rounded-full border border-ink/15 bg-white/70 px-4 text-[16px] outline-none transition-colors placeholder:text-mute/70 focus:border-gold-deep"
            />
            <button
              type="submit"
              aria-label={a.send}
              disabled={!draft.trim() || typing}
              className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold text-ink transition-opacity disabled:opacity-40"
            >
              <ArrowUp size={20} />
            </button>
          </form>
        </div>
      </section>
    </>
  )
}

function ActionIcon({ href }: { href: string }) {
  if (href.startsWith('tel:')) return <Phone size={14} />
  if (href.includes('t.me/')) return <Telegram size={14} />
  if (href.startsWith('#')) return <ArrowRight size={14} />
  return <ArrowUpRight size={14} />
}
