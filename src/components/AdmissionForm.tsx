'use client'

import { useRef, useState } from 'react'
import type { Dict } from '@/content/uz'
import { ArrowRight, Check } from './Icons'

type AdmissionRequest = {
  parentName: string
  phone: string
  childName: string
  grade: string
  note: string
}

type Field = keyof AdmissionRequest
type Errors = Partial<Record<Field, string>>

const EMPTY: AdmissionRequest = { parentName: '', phone: '', childName: '', grade: '', note: '' }
const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdMx0UYC16pUmtldoCzIBQ1T-FLwyjpoHOWNpk8kvS1M2YBGA/viewform'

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
type FormOpenState = { url: string; blocked: boolean }

function validate(v: AdmissionRequest, f: Form): Errors {
  const e: Errors = {}
  if (v.parentName.trim().length < 2) e.parentName = f.errors.parentName
  const digits = phoneDigits(v.phone).length
  if (digits < 9 || digits > 15) e.phone = f.errors.phone
  if (v.childName.trim().length < 2) e.childName = f.errors.childName
  if (v.grade.trim().length < 1) e.grade = f.errors.grade
  return e
}

export default function AdmissionForm({
  form: f,
}: {
  form: Form
}) {
  const [values, setValues] = useState<AdmissionRequest>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [formOpen, setFormOpen] = useState<FormOpenState | null>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)

  const set = (name: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = e.target.value
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const clean: AdmissionRequest = {
      parentName: values.parentName.trim(),
      phone: formatPhone(values.phone),
      childName: values.childName.trim(),
      grade: values.grade.trim(),
      note: values.note.trim(),
    }
    const found = validate(clean, f)
    setErrors(found)
    const firstInvalid = (Object.keys(found) as Field[])[0]
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    const target = new URL(GOOGLE_FORM_URL)
    target.searchParams.set('usp', 'pp_url')
    target.searchParams.set('entry.622064174', clean.parentName)
    target.searchParams.set('entry.636878337', clean.childName)
    target.searchParams.set('entry.1776970859', clean.phone)
    target.searchParams.set('entry.1335806866', clean.grade)
    target.searchParams.set('entry.296140481', clean.note)

    const url = target.toString()
    const win = window.open(url, '_blank')
    if (win) win.opener = null

    setValues(clean)
    setFormOpen({ url, blocked: !win })
    requestAnimationFrame(() => statusRef.current?.focus())
  }

  if (formOpen) {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="outline-none">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-gold text-ink">
          <Check size={26} />
        </span>
        <h3 className="mt-7 text-[34px] md:text-[40px]">
          {formOpen.blocked ? f.openBlockedTitle : f.openedTitle}
        </h3>
        <p className="mt-4 text-[16px] leading-[1.7] text-cream/75">
          {formOpen.blocked ? f.openBlocked : f.opened}
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={formOpen.url} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
            {f.openLink}
            <ArrowRight size={18} />
          </a>
        </div>
        <button
          type="button"
          onClick={() => setFormOpen(null)}
          className="mt-6 text-[14.5px] text-cream/60 underline decoration-cream/25 underline-offset-4 hover:text-gold-light"
        >
          {f.edit}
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
          <label htmlFor="adm-grade" className="mb-2 block text-[14px] text-cream/80">
            {f.fields.grade.label} <span className="text-gold">*</span>
          </label>
          <input
            {...field('grade')}
            type="text"
            autoComplete="off"
            maxLength={20}
            required
            placeholder={f.fields.grade.placeholder}
          />
          {error('grade')}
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
        {f.submit}
        <ArrowRight size={18} />
      </button>
    </form>
  )
}
