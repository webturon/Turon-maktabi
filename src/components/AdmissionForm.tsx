'use client'

import { useRef, useState } from 'react'
import type { Dict } from '@/content/uz'
import {
  admissionTelegramLink,
  buildAdmissionMessage,
  type AdmissionRequest,
  type TelegramTarget,
} from '@/lib/telegram'
import { ArrowRight, Check, Copy, Telegram } from './Icons'

type Field = keyof AdmissionRequest
type Errors = Partial<Record<Field, string>>

const EMPTY: AdmissionRequest = { parentName: '', phone: '', childName: '', note: '' }

function phoneDigits(v: string) {
  return v.replace(/\D/g, '')
}

/** "901234567" or "998901234567" -> "+998 90 123 45 67"; anything else is kept as typed. */
function formatPhone(v: string) {
  let d = phoneDigits(v)
  if (d.length === 9) d = `998${d}`
  if (d.length === 12 && d.startsWith('998')) {
    return `+998 ${d.slice(3, 5)} ${d.slice(5, 8)} ${d.slice(8, 10)} ${d.slice(10, 12)}`
  }
  return v.trim()
}

type Form = Dict['admission']['form']

function validate(v: AdmissionRequest, f: Form): Errors {
  const e: Errors = {}
  if (v.parentName.trim().length < 2) e.parentName = f.errors.parentName
  const digits = phoneDigits(v.phone).length
  if (digits < 9 || digits > 15) e.phone = f.errors.phone
  if (v.childName.trim().length < 2) e.childName = f.errors.childName
  return e
}

type Sent = TelegramTarget & { message: string; copied: boolean; blocked: boolean }

export default function AdmissionForm({
  form: f,
  message: labels,
}: {
  form: Form
  message: Dict['admission']['message']
}) {
  const [values, setValues] = useState<AdmissionRequest>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState<Sent | null>(null)
  const [copyDone, setCopyDone] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)

  const set = (name: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = e.target.value
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      return false
    }
  }

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const clean: AdmissionRequest = {
      parentName: values.parentName.trim(),
      phone: formatPhone(values.phone),
      childName: values.childName.trim(),
      note: values.note.trim(),
    }
    const found = validate(clean, f)
    setErrors(found)
    const firstInvalid = (Object.keys(found) as Field[])[0]
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    const message = buildAdmissionMessage(clean, labels)
    const target = admissionTelegramLink(message)
    // Copy first, while this page still has focus, then open Telegram.
    const copying = copy(message)
    const win = window.open(target.url, '_blank')
    if (win) win.opener = null

    setValues(clean)
    setCopyDone(false)
    const base: Sent = { ...target, message, copied: false, blocked: !win }
    setSent(base)
    copying.then((ok) => setSent((s) => (s && s.message === message ? { ...s, copied: ok } : s)))
    requestAnimationFrame(() => statusRef.current?.focus())
  }

  if (sent) {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="outline-none">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-gold text-ink">
          <Telegram size={26} />
        </span>
        <h3 className="mt-7 text-[34px] md:text-[40px]">
          {sent.blocked ? f.blockedTitle : f.opened.title}
        </h3>
        <div className="mt-4 space-y-3 text-[16px] leading-[1.7] text-cream/75">
          {sent.blocked ? (
            <p>{f.blocked}</p>
          ) : (
            <p>{sent.mode === 'chat' ? f.opened.chat : f.opened.share}</p>
          )}
          {sent.copied && <p className="text-cream/60">{f.opened.copied}</p>}
        </div>

        <pre className="mt-7 max-h-56 overflow-auto whitespace-pre-wrap rounded-[8px] border border-cream/12 bg-white/[0.03] p-5 font-sans text-[14.5px] leading-[1.65] text-cream/85">
          {sent.message}
        </pre>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={sent.url} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
            <Telegram size={18} />
            {f.opened.reopen}
          </a>
          <button
            type="button"
            className="btn btn-line-light"
            onClick={async () => setCopyDone(await copy(sent.message))}
          >
            {copyDone ? <Check size={18} /> : <Copy size={18} />}
            {copyDone ? f.opened.copyDone : f.opened.copy}
          </button>
        </div>
        <button
          type="button"
          onClick={() => setSent(null)}
          className="mt-6 text-[14.5px] text-cream/60 underline decoration-cream/25 underline-offset-4 hover:text-gold-light"
        >
          {f.opened.edit}
        </button>
      </div>
    )
  }

  const field = (name: Field) => ({
    id: `adm-${name}`,
    name,
    value: values[name],
    onChange: set(name),
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `adm-${name}-error` : undefined,
    className: 'field',
  })

  const error = (name: Field) =>
    errors[name] ? (
      <p id={`adm-${name}-error`} className="mt-2 text-[13.5px] text-[#f0a58c]">
        {errors[name]}
      </p>
    ) : null

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-labelledby="admission-form-title">
      <h3 id="admission-form-title" className="text-[34px] md:text-[40px]">
        {f.title}
      </h3>
      <p className="mt-3 text-[14.5px] leading-[1.6] text-cream/55">{f.intro}</p>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="adm-parentName" className="mb-2 block text-[14px] text-cream/80">
            {f.fields.parentName.label} <span className="text-gold">*</span>
          </label>
          <input
            {...field('parentName')}
            type="text"
            autoComplete="name"
            maxLength={80}
            required
            placeholder={f.fields.parentName.placeholder}
          />
          {error('parentName')}
        </div>
        <div>
          <label htmlFor="adm-phone" className="mb-2 block text-[14px] text-cream/80">
            {f.fields.phone.label} <span className="text-gold">*</span>
          </label>
          <input
            {...field('phone')}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={24}
            required
            placeholder={f.fields.phone.placeholder}
            onBlur={() => setValues((v) => ({ ...v, phone: formatPhone(v.phone) }))}
          />
          {error('phone')}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="adm-childName" className="mb-2 block text-[14px] text-cream/80">
            {f.fields.childName.label} <span className="text-gold">*</span>
          </label>
          <input
            {...field('childName')}
            type="text"
            autoComplete="off"
            maxLength={80}
            required
            placeholder={f.fields.childName.placeholder}
          />
          {error('childName')}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="adm-note" className="mb-2 block text-[14px] text-cream/80">
            {f.fields.note.label} <span className="text-cream/40">({f.fields.note.optional})</span>
          </label>
          <textarea
            {...field('note')}
            rows={4}
            maxLength={600}
            placeholder={f.fields.note.placeholder}
            className="field resize-y"
          />
        </div>
      </div>

      <button type="submit" className="btn btn-gold mt-8 w-full">
        <Telegram size={19} />
        {f.submit}
        <ArrowRight size={18} />
      </button>
      <p className="mt-4 text-center text-[13.5px] text-cream/50">{f.hint}</p>
    </form>
  )
}
