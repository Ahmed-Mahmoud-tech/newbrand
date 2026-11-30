import Image from 'next/image'
import Link from 'next/link'

import { button } from '@/components/ui/button'
import { ArrowIcon, CheckIcon, PlusIcon } from '@/components/ui/Icons'
import { ButtonRow, Container, Eyebrow, Heading, Lead, Section, SectionHead } from '@/components/ui/primitives'
import { cn } from '@/lib/cn'
import { dict } from '@/lib/content'
import { absolute, href, type Locale } from '@/lib/i18n'
import { IMAGES } from '@/lib/images'

// Re-exported so pages import every section helper from one place.
export { SectionHead }

export function JsonLd({ data }: { data: object }) {
    // JSON-LD is data, not script; escape "<" so no string can close the tag.
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}

/** The dark opening band of inner pages: breadcrumb, eyebrow, H1, lead and optional actions/media. */
export function PageHero({
    locale,
    eyebrow,
    title,
    lead,
    trail,
    children,
}: {
    locale: Locale
    eyebrow: string
    title: string
    lead: string
    trail: { name: string; path: string }[]
    children?: React.ReactNode
}) {
    return (
        <section className="bg-char-950 pt-[clamp(40px,6vw,88px)] pb-[clamp(48px,6vw,88px)] text-on-dark tone-dark" aria-labelledby="page-heading">
            <Container>
                <Breadcrumb locale={locale} trail={trail} />
                <Eyebrow>{eyebrow}</Eyebrow>
                <Heading as="h1" id="page-heading" size="page" className="max-w-[18ch] ar:max-w-[22ch]">
                    {title}
                </Heading>
                <Lead className="mt-6.5">{lead}</Lead>
                {children}
            </Container>
        </section>
    )
}

/** Text on the start side, actions on the end side (stacked on tablets). */
export function NoteBand({ children, actions, className, reveal }: { children: React.ReactNode; actions: React.ReactNode; className?: string; reveal?: boolean }) {
    return (
        <Container
            data-reveal-children={reveal || undefined}
            className={cn('grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-center gap-x-split gap-y-7 max-860:grid-cols-1 [&_p]:mt-4', className)}
        >
            <div>{children}</div>
            <div className="flex flex-col items-start gap-4.5">{actions}</div>
        </Container>
    )
}

export function ProcessSection({ locale, id = 'process', title }: { locale: Locale; id?: string; title?: string }) {
    const t = dict(locale).process
    return (
        <Section id={id} tone="black" aria-labelledby={`${id}-heading`}>
            <Container>
                <SectionHead eyebrow={t.eyebrow} title={title ?? t.title} lead={t.lead} id={`${id}-heading`} />
                <ol className="grid grid-cols-5 gap-x-[clamp(16px,2vw,28px)] max-1024:grid-cols-1">
                    {t.steps.map((s) => (
                        <li
                            key={s.n}
                            className="relative border-t border-line-dark pt-6 before:absolute before:inset-s-0 before:-top-1 before:size-1.75 before:bg-bronze before:content-[''] max-1024:grid max-1024:grid-cols-[88px_minmax(0,1fr)] max-1024:gap-x-4 max-1024:gap-y-1 max-1024:py-5.5"
                        >
                            <span
                                className="mb-4.5 block font-serif text-[clamp(40px,4vw,56px)] leading-none text-bronze-light max-1024:row-span-2 max-1024:m-0 max-1024:text-[40px]"
                                aria-hidden="true"
                            >
                                {s.n}
                            </span>
                            <h3 className="mb-2 text-[18px] font-semibold">{s.title}</h3>
                            <p className="text-[15px] text-on-dark-dim">{s.text}</p>
                        </li>
                    ))}
                </ol>
            </Container>
        </Section>
    )
}

export function CtaBand({ locale, title, text }: { locale: Locale; title?: string; text?: string }) {
    const t = dict(locale)
    return (
        <section className="relative isolate overflow-hidden bg-char-950 py-section text-on-dark tone-dark" aria-labelledby="cta-heading">
            <div className="absolute inset-0 -z-1 after:absolute after:inset-0 after:content-[''] after:bg-cta-shade rtl:after:bg-cta-shade-rtl" aria-hidden="true">
                <Image src={IMAGES.conceptDining} alt="" fill sizes="100vw" className="object-cover opacity-34" />
            </div>
            <Container>
                <Heading id="cta-heading" size="cta" className="max-w-[16ch] ar:max-w-[20ch]">
                    {title ?? t.cta.title}
                </Heading>
                <Lead className="mt-6">{text ?? t.cta.text}</Lead>
                <ButtonRow className="mt-9">
                    <Link href={href(locale, '/contact')} className={button({ variant: 'primary' })}>
                        {t.cta.primary}
                        <ArrowIcon />
                    </Link>
                    <a href="/tour/apartment-model" className={button({ variant: 'ghostLight' })} target="_blank" rel="noopener">
                        {t.cta.secondary}
                    </a>
                </ButtonRow>
            </Container>
        </section>
    )
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
    return (
        <div className="border-t border-line">
            {items.map((f) => (
                <details key={f.q} className="group/faq border-b border-line">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-[clamp(17px,1.4vw,19px)]/[1.45] font-semibold [&::-webkit-details-marker]:hidden">
                        {f.q}
                        <PlusIcon className="mt-1 text-bronze-deep transition-transform duration-300 ease-soft group-open/faq:rotate-45" />
                    </summary>
                    <p className="max-w-[72ch] pb-6.5 text-muted">{f.a}</p>
                </details>
            ))}
        </div>
    )
}

export function faqSchema(items: { q: string; a: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    }
}

/** Visible breadcrumb plus its BreadcrumbList schema. The last item is the current page. */
export function Breadcrumb({ locale, trail }: { locale: Locale; trail: { name: string; path: string }[] }) {
    const t = dict(locale)
    const all = [{ name: t.common.home, path: '/' }, ...trail]
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: all.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: absolute(href(locale, c.path)) })),
    }
    const item = "not-first:before:me-2 not-first:before:opacity-50 not-first:before:content-['/']"
    return (
        <>
            <JsonLd data={schema} />
            <nav aria-label={t.common.breadcrumb}>
                <ol className="mb-7 flex flex-wrap gap-2 text-[13px] text-on-dark-dim">
                    {all.map((c, i) =>
                        i === all.length - 1 ? (
                            <li key={c.path} aria-current="page" className={item}>
                                {c.name}
                            </li>
                        ) : (
                            <li key={c.path} className={item}>
                                <Link href={href(locale, c.path)} className="hover:text-on-dark">
                                    {c.name}
                                </Link>
                            </li>
                        ),
                    )}
                </ol>
            </nav>
        </>
    )
}

export function Checklist({ items }: { items: string[] }) {
    return (
        <ul className="grid">
            {items.map((i) => (
                <li key={i} className="flex gap-3.5 border-t border-line py-3.5 text-[16px] last:border-b">
                    <CheckIcon className="mt-0.75 text-bronze-deep" />
                    <span>{i}</span>
                </li>
            ))}
        </ul>
    )
}

/** A grid of short items (benefits, use cases, steps) with a hairline above each. */
export function ItemGrid({ cols = 3, className, children }: { cols?: 3 | 4; className?: string; children: React.ReactNode }) {
    return <ul className={cn('grid gap-x-[clamp(20px,3vw,40px)] max-960:grid-cols-2 max-600:grid-cols-1', cols === 4 ? 'grid-cols-4' : 'grid-cols-3', className)}>{children}</ul>
}

export function Item({
    n,
    title,
    text,
    accent = false,
    className,
    nClassName,
    titleClassName,
    textClassName,
}: {
    /** Step number ("01"); omitted for benefits, which are not steps */
    n?: string
    title: string
    text: string
    /** A bronze rule instead of the hairline */
    accent?: boolean
    className?: string
    nClassName?: string
    titleClassName?: string
    textClassName?: string
}) {
    return (
        <li className={cn('border-t border-line pt-6.5 pb-8.5', accent && 'border-t-2 border-bronze', className)}>
            {n && <span className={cn('mb-3.5 block font-latin text-[13px]/[normal] font-medium text-accent', nClassName)}>{n}</span>}
            <h3 className={cn('mb-2 text-[19px]/[1.35] font-semibold', titleClassName)}>{title}</h3>
            <p className={cn('text-[15.5px] text-muted', textClassName)}>{text}</p>
        </li>
    )
}

/** Two equal columns (stacked on tablets). */
export function TwoCol({ className, children }: { className?: string; children: React.ReactNode }) {
    return <Container className={cn('grid grid-cols-2 gap-x-split gap-y-12 max-860:grid-cols-1 [&_h2]:mb-6.5', className)}>{children}</Container>
}

/** Long-form paragraphs. */
export function Prose({ children }: { children: React.ReactNode }) {
    return <div className="[&_p]:max-w-[64ch] [&_p]:text-[17px]/[1.75] [&_p]:text-muted [&_p+p]:mt-4.5">{children}</div>
}

/** A sticky title column beside the content (FAQ). */
export function Split({ title, id, bold, reveal, children }: { title: string; id: string; bold?: boolean; reveal?: boolean; children: React.ReactNode }) {
    return (
        <Container data-reveal-children={reveal || undefined} className="grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-x-[clamp(40px,7vw,120px)] gap-y-10 max-960:grid-cols-1">
            <div className="sticky top-[calc(var(--spacing-header)+40px)] self-start max-960:static">
                <Heading id={id} size="h2" bold={bold}>
                    {title}
                </Heading>
            </div>
            {children}
        </Container>
    )
}
