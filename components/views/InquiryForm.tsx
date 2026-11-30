'use client'
import { useEffect, useRef, useState } from 'react'

import { trackLead } from '@/components/analytics/Pixels'
import type { Dict } from '@/lib/content'
import { LIMITS, validate, type FieldError, type Inquiry, type InquiryField } from '@/lib/inquiry'
import { EMAIL, whatsappLink } from '@/lib/site'

import { button } from '@/components/ui/button'
import { ArrowIcon, CheckIcon, MailIcon, WhatsAppIcon } from '@/components/ui/Icons'
import { ButtonRow } from '@/components/ui/primitives'
import { cn } from '@/lib/cn'

type FormText = Dict['form']
type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'ok'; ref: string } | { kind: 'error'; message: string }

const CARD = 'border border-line bg-surface p-[clamp(22px,4vw,48px)]'
/** Inputs, selects and the textarea share one look. */
const CONTROL =
    'min-h-13 w-full rounded-xs border border-[rgba(23,24,26,0.22)] bg-white px-3.5 py-3 text-[16px]/[1.4] transition-colors duration-200 hover:border-[rgba(23,24,26,0.45)] focus:border-bronze-deep focus:shadow-[0_0_0_3px_rgba(176,141,87,0.25)] focus:outline-none aria-invalid:border-danger'

const EMPTY: Inquiry = { name: '', company: '', email: '', phone: '', projectType: '', location: '', status: '', service: '', details: '' }

/** The inquiry as plain text, for the WhatsApp and email hand-offs. */
function summary(t: FormText, x: Inquiry, ref?: string): string {
    const label = (list: string[][], v: string) => list.find(([k]) => k === v)?.[1] ?? v
    return [
        t.summaryIntro,
        '',
        ref ? `Ref: ${ref}` : null,
        `${t.name}: ${x.name}`,
        `${t.company}: ${x.company}`,
        `${t.email}: ${x.email}`,
        `${t.phone}: ${x.phone}`,
        `${t.projectType}: ${label(t.projectTypes, x.projectType)}`,
        `${t.location}: ${x.location}`,
        `${t.status}: ${label(t.statuses, x.status)}`,
        `${t.service}: ${label(t.services, x.service)}`,
        x.details ? `${t.details}: ${x.details}` : null,
    ]
        .filter((l) => l !== null)
        .join('\n')
}

export default function InquiryForm({ t, locale }: { t: FormText; locale: 'en' | 'ar' }) {
    const [v, setV] = useState<Inquiry>(EMPTY)
    const [errors, setErrors] = useState<Partial<Record<InquiryField, FieldError>>>({})
    const [status, setStatus] = useState<Status>({ kind: 'idle' })
    const hp = useRef<HTMLInputElement>(null)
    const formRef = useRef<HTMLFormElement>(null)
    const resultRef = useRef<HTMLDivElement>(null)

    // ?service=<slug> from a solution page preselects the service.
    useEffect(() => {
        const s = new URLSearchParams(window.location.search).get('service')
        if (s && t.services.some(([k]) => k === s)) setV((x) => ({ ...x, service: s }))
    }, [t.services])

    useEffect(() => {
        if (status.kind === 'ok' || status.kind === 'error') resultRef.current?.focus()
    }, [status])

    const set = (k: InquiryField) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const value = e.target.value
        setV((x) => ({ ...x, [k]: value }))
        if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
    }

    async function submit(e: React.FormEvent) {
        e.preventDefault()
        const errs = validate(v)
        setErrors(errs)
        const first = (Object.keys(errs) as InquiryField[])[0]
        if (first) {
            formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
            return
        }
        setStatus({ kind: 'sending' })
        try {
            const r = await fetch('/api/inquiry', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...v,
                    hp: hp.current?.value ?? '',
                    locale,
                    page: window.location.pathname + window.location.search,
                    referrer: document.referrer,
                }),
            })
            const data = (await r.json().catch(() => ({}))) as { ok?: boolean; ref?: string; fields?: typeof errors; error?: string }
            if (r.status === 201 && data.ok && data.ref) {
                setStatus({ kind: 'ok', ref: data.ref })
                trackLead('form')
                return
            }
            if (r.status === 400 && data.fields) {
                setErrors(data.fields)
                setStatus({ kind: 'error', message: t.errors.fix })
                return
            }
            setStatus({ kind: 'error', message: r.status === 429 ? t.errors.rate : t.errors.server })
        } catch {
            setStatus({ kind: 'error', message: t.errors.server })
        }
    }

    if (status.kind === 'ok') {
        const text = summary(t, v, status.ref)
        return (
            <div className={CARD} ref={resultRef} tabIndex={-1} role="status">
                <span className="mb-5.5 inline-flex size-11 items-center justify-center bg-char-900 text-bronze-light" aria-hidden="true">
                    <CheckIcon />
                </span>
                <h2 className="mb-3.5 font-display text-[clamp(28px,3vw,38px)]/[1.15] font-normal ar:leading-[1.4] ar:font-medium">{t.successTitle}</h2>
                <p className="text-muted">{t.successText.replace('{ref}', status.ref)}</p>
                <p className="mt-3 text-muted">{t.successWhatsapp}</p>
                <ButtonRow className="mt-6.5">
                    <a href={whatsappLink(text)} className={button({ variant: 'dark' })} target="_blank" rel="noopener noreferrer">
                        <WhatsAppIcon />
                        {t.sendWhatsapp}
                    </a>
                    <button
                        type="button"
                        className={button({ variant: 'ghost' })}
                        onClick={() => {
                            setV(EMPTY)
                            setStatus({ kind: 'idle' })
                        }}
                    >
                        {t.another}
                    </button>
                </ButtonRow>
            </div>
        )
    }

    const field = (k: InquiryField, label: string, input: React.ReactNode, opts: { full?: boolean; hint?: string; optional?: boolean } = {}) => (
        <div className={opts.full ? 'col-span-full' : undefined}>
            <label htmlFor={`f-${k}`} className="mb-2 flex justify-between gap-2 text-[13.5px] font-semibold">
                {label}
                <small className="[font-size:smaller] font-normal text-stone">{opts.optional ? t.optional : t.required}</small>
            </label>
            {input}
            {opts.hint && !errors[k] && (
                <p className="mt-1.5 text-[12.5px] text-stone" id={`f-${k}-hint`}>
                    {opts.hint}
                </p>
            )}
            {errors[k] && (
                <p className="mt-1.5 text-[13px] text-danger" id={`f-${k}-err`}>
                    {t.errors[errors[k]!]}
                </p>
            )}
        </div>
    )
    const attrs = (k: InquiryField, hint?: boolean) => ({
        id: `f-${k}`,
        name: k,
        value: v[k],
        onChange: set(k),
        maxLength: LIMITS[k],
        'aria-invalid': errors[k] ? true : undefined,
        'aria-describedby': errors[k] ? `f-${k}-err` : hint ? `f-${k}-hint` : undefined,
    })
    const select = (k: InquiryField, list: string[][]) => {
        const { maxLength: _max, ...rest } = attrs(k)
        void _max
        return (
            <select {...rest} required className={cn(CONTROL, 'select-chevron pe-10')}>
                <option value="">{t.select}</option>
                {list.map(([value, label]) => (
                    <option key={value} value={value}>
                        {label}
                    </option>
                ))}
            </select>
        )
    }

    const sending = status.kind === 'sending'
    const fallbackText = summary(t, v)

    return (
        <form ref={formRef} className={CARD} onSubmit={submit} noValidate aria-labelledby="form-title">
            <h2 id="form-title" className="mb-1.5 text-[22px] font-semibold">
                {t.title}
            </h2>
            <p className="mb-7 text-[13.5px] text-muted">{t.privacy}</p>
            <div className="grid grid-cols-2 gap-x-5 gap-y-5.5 max-640:grid-cols-1">
                {field('name', t.name, <input className={CONTROL} {...attrs('name')} type="text" autoComplete="name" required />)}
                {field('company', t.company, <input className={CONTROL} {...attrs('company')} type="text" autoComplete="organization" required />)}
                {field('email', t.email, <input className={CONTROL} {...attrs('email')} type="email" autoComplete="email" inputMode="email" dir="ltr" required />)}
                {field('phone', t.phone, <input className={CONTROL} {...attrs('phone', true)} type="tel" autoComplete="tel" inputMode="tel" dir="ltr" required />, {
                    hint: t.phoneHint,
                })}
                {field('projectType', t.projectType, select('projectType', t.projectTypes))}
                {field('location', t.location, <input className={CONTROL} {...attrs('location', true)} type="text" required />, { hint: t.locationHint })}
                {field('status', t.status, select('status', t.statuses))}
                {field('service', t.service, select('service', t.services))}
                {field('details', t.details, <textarea className={cn(CONTROL, 'min-h-33 resize-y')} {...attrs('details', true)} rows={5} />, {
                    full: true,
                    hint: t.detailsHint,
                    optional: true,
                })}
            </div>

            {/* Honeypot: hidden from people and assistive tech; bots tend to fill every field. */}
            <div className="absolute -inset-s-2500 size-px overflow-hidden" aria-hidden="true">
                <label htmlFor="f-hp">Leave this empty</label>
                <input ref={hp} id="f-hp" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="mt-7.5 flex flex-wrap items-center gap-x-6 gap-y-4">
                <button type="submit" className={button({ variant: 'dark' })} disabled={sending}>
                    {sending ? t.sending : t.submit}
                    {!sending && <ArrowIcon />}
                </button>
            </div>

            {status.kind === 'error' && (
                <div className="mt-6 border-s-3 border-danger bg-[#f6e9e4] px-5 py-4.5 text-[15px]" role="alert" ref={resultRef} tabIndex={-1}>
                    <p>{status.message}</p>
                    {status.message !== t.errors.fix && (
                        <ButtonRow className="mt-3.5">
                            <a href={whatsappLink(fallbackText)} className={button({ variant: 'dark', size: 'sm' })} target="_blank" rel="noopener noreferrer">
                                <WhatsAppIcon />
                                {t.sendWhatsapp}
                            </a>
                            <a
                                href={`mailto:${EMAIL}?subject=${encodeURIComponent(t.title)}&body=${encodeURIComponent(fallbackText)}`}
                                className={button({ variant: 'ghost', size: 'sm' })}
                            >
                                <MailIcon />
                                {t.sendEmail}
                            </a>
                        </ButtonRow>
                    )}
                </div>
            )}
        </form>
    )
}
