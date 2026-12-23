import Image from 'next/image'
import Link from 'next/link'

import ModelStage from '@/components/media/ModelStage'
import { Breadcrumb, JsonLd } from '@/components/sections/Sections'
import Ticker from '@/components/sections/Ticker'
import { button } from '@/components/ui/button'
import { ArrowIcon, WhatsAppIcon } from '@/components/ui/Icons'
import { Container, Eyebrow, Heading, Lead, Section } from '@/components/ui/primitives'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { dict } from '@/lib/content'
import { absolute, href, type Locale } from '@/lib/i18n'
import { IMAGES } from '@/lib/images'
import { SITE_URL, WHATSAPP_MESSAGE, whatsappLink } from '@/lib/site'

/* ── /about ──
 * In the home page's dark look: a photo hero, what we built as a moving line, and TourForge (our own
 * platform and its AI) beside a real model it built, and the team by specialty (no names or headcount). Copy: lib/content/{en,ar}.ts → aboutPage.
 * Rules: no invented people, clients or numbers. */

/** A real-shot tour whose 3D model TourForge built from 360 photos; cut below its 2.7 m ceiling and
 *  trimmed to the area its points cover. */
const AI_MODEL = { tour: 'the-circle', cut: 2.25, trim: 1.4 }

const CARD =
    'relative isolate overflow-hidden rounded-[22px] border border-[rgba(205,176,131,0.24)] bg-[linear-gradient(180deg,rgba(23,23,25,0.9),rgba(10,10,11,0.95))] transition-[border-color,box-shadow] duration-500 ease-soft hover:border-[rgba(232,200,146,0.6)] hover:shadow-[0_30px_90px_rgba(176,141,87,0.16)]'
const OUTLINE = 'pointer-events-none absolute -z-1 font-latin font-extrabold leading-none text-transparent [-webkit-text-stroke:1px_rgba(205,176,131,0.22)]'
const CHIP =
    'inline-flex items-center gap-2 rounded-full border border-[rgba(205,176,131,0.45)] bg-black/30 px-3.5 py-1.5 text-[13px] font-semibold text-bronze-light backdrop-blur-sm'

export function AboutView({ locale }: { locale: Locale }) {
    const t = dict(locale)
    const a = t.aboutPage
    const cta = t.home
    const actions = (
        <>
            <a href={whatsappLink(WHATSAPP_MESSAGE[locale])} className={button({ variant: 'gold' })} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                {cta.finalPrimary}
            </a>
            <Link href={href(locale, '/contact')} className={button({ variant: 'glass' })}>
                {cta.finalSecondary}
                <ArrowIcon />
            </Link>
        </>
    )
    /** The page is about the organization; TourForge is named as the software it built. */
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: a.metaTitle,
        description: a.metaDescription,
        url: absolute(href(locale, '/about')),
        inLanguage: locale,
        about: { '@id': `${SITE_URL}/#organization` },
        mentions: {
            '@type': 'SoftwareApplication',
            name: 'TourForge',
            applicationCategory: 'MultimediaApplication',
            operatingSystem: 'Web browser',
            description: a.aiSchemaDescription,
            creator: { '@id': `${SITE_URL}/#organization` },
        },
    }
    return (
        <div className="bg-char-950 text-on-dark tone-cine">
            <ScrollReveal />
            <JsonLd data={schema} />

            {/* ── Hero: a still from a tour we shot, full width ── */}
            <section
                className="relative isolate flex min-h-[min(88vh,760px)] items-end overflow-hidden pt-[clamp(40px,7vh,88px)] pb-[clamp(40px,7vh,80px)]"
                aria-labelledby="page-heading"
            >
                <Image src={IMAGES.circleOffice} alt="" fill priority sizes="100vw" className="-z-3 object-cover" />
                <div
                    className="absolute inset-0 -z-2 bg-[linear-gradient(to_top,#0a0a0b_8%,rgba(10,10,11,0.72)_45%,rgba(10,10,11,0.35)),linear-gradient(to_right,rgba(10,10,11,0.85),transparent_70%)] rtl:bg-[linear-gradient(to_top,#0a0a0b_8%,rgba(10,10,11,0.72)_45%,rgba(10,10,11,0.35)),linear-gradient(to_left,rgba(10,10,11,0.85),transparent_70%)]"
                    aria-hidden="true"
                />
                <Container className="motion-safe:*:animate-rise [&>:nth-child(2)]:[animation-delay:0.06s] [&>:nth-child(3)]:[animation-delay:0.12s] [&>:nth-child(4)]:[animation-delay:0.2s] [&>:nth-child(5)]:[animation-delay:0.28s]">
                    <Breadcrumb locale={locale} trail={[{ name: a.eyebrow, path: '/about' }]} />
                    <Eyebrow>{a.eyebrow}</Eyebrow>
                    <Heading as="h1" id="page-heading" size="display" bold className="max-w-[14ch] text-white ar:max-w-[16ch]">
                        {a.title}
                    </Heading>
                    <Lead className="mt-5 max-w-[56ch] text-on-dark">{a.lead}</Lead>
                    <div>
                        <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
                        <ul className="mt-8 flex flex-wrap gap-2.5">
                            {a.heroFacts.map((f) => (
                                <li key={f} className={CHIP}>
                                    <span className="size-1.5 rotate-45 bg-bronze" aria-hidden="true" />
                                    {f}
                                </li>
                            ))}
                        </ul>
                        <p className="mt-6 text-[13px] text-on-dark-dim">{a.heroImageCaption}</p>
                    </div>
                </Container>
            </section>

            <Ticker items={a.ticker} label={a.tickerLabel} />

            {/* ── TourForge: our own AI, beside a real model it built ── */}
            <Section tone="stage" aria-labelledby="ai-heading" className="relative isolate overflow-hidden">
                <span className={`${OUTLINE} top-[4%] text-[clamp(220px,34vw,520px)] ltr:-right-[0.04em] rtl:-left-[0.04em]`} aria-hidden="true" dir="ltr">
                    AI
                </span>
                <Container data-reveal-children className="grid grid-cols-[minmax(0,6fr)_minmax(0,6fr)] items-center gap-x-split gap-y-10 max-960:grid-cols-1">
                    <div>
                        <span className={CHIP}>{a.aiEyebrow}</span>
                        <Heading id="ai-heading" size="h2" bold className="mt-5 text-white">
                            {a.aiTitle}
                        </Heading>
                        <Lead className="mt-5 text-on-dark-dim">{a.aiLead}</Lead>
                        <ol className="mt-9 grid gap-4">
                            {a.aiSteps.map((s, i) => (
                                <li key={s.title} className={`${CARD} flex gap-4.5 p-5`}>
                                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-[rgba(232,200,146,0.6)] font-latin text-[16px] font-bold text-bronze-light shadow-[0_0_24px_rgba(224,176,98,0.2)]">
                                        {i + 1}
                                    </span>
                                    <div>
                                        <h3 className="text-[19px]/[1.35] font-bold text-white">{s.title}</h3>
                                        <p className="mt-1.5 text-[15.5px] text-on-dark-dim">{s.text}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </div>
                    <figure className={`${CARD} px-4 pt-2 pb-6`}>
                        <div role="img" aria-label={a.aiObjectLabel}>
                            <ModelStage {...AI_MODEL} />
                        </div>
                        <figcaption className="mx-auto max-w-[44ch] text-center text-[14px] text-on-dark-dim">{a.aiCaption}</figcaption>
                    </figure>
                </Container>
            </Section>

            {/* ── The team, by specialty ── */}
            <Section tone="stageAlt" aria-labelledby="team-heading">
                <Container data-reveal-children>
                    <div className="mb-[clamp(32px,5vw,64px)] max-w-[60ch]">
                        <Heading id="team-heading" size="h2" bold className="text-white">
                            {a.teamTitle}
                        </Heading>
                        <Lead className="mt-4 text-on-dark-dim">{a.teamLead}</Lead>
                    </div>
                    <ul className="grid grid-cols-3 gap-[clamp(16px,2.4vw,28px)] max-960:grid-cols-1">
                        {a.team.map((m, i) => (
                            <li key={m.title} className={`${CARD} min-h-[260px] p-[clamp(24px,3vw,36px)] pt-[clamp(96px,9vw,124px)]`}>
                                <span className={`${OUTLINE} -top-[0.08em] text-[clamp(120px,12vw,170px)] ltr:-left-[0.02em] rtl:-right-[0.02em]`} aria-hidden="true" dir="ltr">
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                                <h3 className="text-[clamp(21px,1.9vw,25px)]/[1.3] font-bold text-white">{m.title}</h3>
                                <p className="mt-3 text-[16px] text-on-dark-dim">{m.text}</p>
                            </li>
                        ))}
                    </ul>
                </Container>
            </Section>
        </div>
    )
}
