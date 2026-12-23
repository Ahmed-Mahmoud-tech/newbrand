import Link from 'next/link'

import ModelStage from '@/components/media/ModelStage'
import PhotoStage from '@/components/media/PhotoStage'
import { Faq, faqSchema, JsonLd, NoteBand, SectionHead, Split } from '@/components/sections/Sections'
import Ticker from '@/components/sections/Ticker'
import { button } from '@/components/ui/button'
import { ArrowIcon, WhatsAppIcon } from '@/components/ui/Icons'
import { Container, Heading, Lead, Section } from '@/components/ui/primitives'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { PortfolioStrip } from '@/components/views/PortfolioView'
import { dict, solutionPath } from '@/lib/content'
import { absolute, href, type Locale } from '@/lib/i18n'
import { BRAND, EMAIL, SAME_AS, SITE_URL, TELEPHONE, WHATSAPP_MESSAGE, WHATSAPP_SERVICE, whatsappLink } from '@/lib/site'

/**
 * Home page (Dec 2026): two "worlds" side by side from the first screen, each with its own 3D
 * object built in CSS: a gold wireframe apartment for 3D tours (designs not built yet) and a ring
 * made from a real 360° capture for 360 tours (ready spaces). Then a 3D-or-360 comparison, the
 * shared features as a moving line, live work of both kinds, the shared FAQ and a WhatsApp close.
 * Each service page (/3d-tours, /360-tours) holds the details. Copy: lib/content/{en,ar}.ts → home.
 */

const SERVICE_WHATSAPP = ['3d', '360'] as const

export default function HomeView({ locale }: { locale: Locale }) {
    const t = dict(locale)
    const c = t.home
    const or = locale === 'ar' ? 'أو' : 'or'

    const serviceSchema = {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        '@id': `${SITE_URL}/#business`,
        name: BRAND,
        description: t.meta.homeDescription,
        url: absolute(href(locale, '/')),
        image: `${SITE_URL}/opengraph-image.png`,
        logo: `${SITE_URL}/images/icon-512.png`,
        parentOrganization: { '@id': `${SITE_URL}/#organization` },
        telephone: TELEPHONE,
        email: EMAIL,
        address: { '@type': 'PostalAddress', addressLocality: 'Alexandria', addressCountry: 'EG' },
        areaServed: [{ '@type': 'Country', name: 'Egypt' }],
        knowsAbout: ['Virtual tours for real estate', '3D virtual tours from 360 renders', '360° virtual tours of ready spaces', 'VR tours'],
        hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: t.solutionsSection.eyebrow,
            itemListElement: t.solutions.map((s) => ({
                '@type': 'Offer',
                itemOffered: { '@type': 'Service', name: s.title, description: s.short, url: absolute(href(locale, solutionPath(s))) },
            })),
        },
        sameAs: SAME_AS,
    }

    return (
        <div className="bg-char-950 text-on-dark tone-cine">
            <ScrollReveal />
            <JsonLd data={serviceSchema} />
            <JsonLd data={faqSchema(c.faqs)} />

            {/* ── Hero: the two worlds ── */}
            <section
                className="relative isolate overflow-hidden pt-[clamp(40px,7vh,88px)] pb-[clamp(48px,8vh,96px)] before:absolute before:inset-0 before:-z-1 before:bg-[radial-gradient(60%_50%_at_25%_40%,rgba(205,176,131,0.12),transparent_70%),radial-gradient(60%_50%_at_75%_40%,rgba(205,176,131,0.09),transparent_70%)] before:content-[''] after:absolute after:inset-0 after:-z-1 after:bg-[repeating-linear-gradient(0deg,rgba(236,232,224,0.035)_0_1px,transparent_1px_64px),repeating-linear-gradient(90deg,rgba(236,232,224,0.035)_0_1px,transparent_1px_64px)] after:mask-[radial-gradient(ellipse_at_center,black,transparent_75%)] after:content-['']"
                aria-labelledby="hero-heading"
            >
                <Container className="text-center motion-safe:*:animate-rise [&>:nth-child(2)]:[animation-delay:0.08s] [&>:nth-child(3)]:[animation-delay:0.18s]">
                    <Heading as="h1" id="hero-heading" size="h2" bold className="mx-auto max-w-[22ch] ar:max-w-[24ch]">
                        {c.hero.title}
                    </Heading>
                    <Lead className="mx-auto mt-4 text-on-dark-dim">{c.hero.lead}</Lead>

                    <div className="relative mt-[clamp(28px,4vw,48px)] grid grid-cols-2 gap-[clamp(16px,2.4vw,28px)] text-start max-860:grid-cols-1">
                        {c.worlds.map((w, i) => (
                            <article
                                key={w.big}
                                aria-labelledby={`world-${i}`}
                                className="group/world relative isolate flex flex-col overflow-hidden rounded-[22px] border border-[rgba(205,176,131,0.24)] bg-[linear-gradient(180deg,rgba(23,23,25,0.9),rgba(10,10,11,0.95))] px-[clamp(20px,3vw,40px)] pt-4 pb-[clamp(24px,3vw,36px)] transition-[border-color,box-shadow] duration-500 ease-soft hover:border-[rgba(232,200,146,0.6)] hover:shadow-[0_30px_90px_rgba(176,141,87,0.16)]"
                            >
                                {/* the giant outlined name behind the object */}
                                <span
                                    className="pointer-events-none absolute -top-[0.12em] -z-1 font-latin text-[clamp(150px,19vw,280px)]/none font-extrabold text-transparent [-webkit-text-stroke:1px_rgba(205,176,131,0.22)] ltr:-left-[0.04em] rtl:-right-[0.04em]"
                                    aria-hidden="true"
                                    dir="ltr"
                                >
                                    {w.big}
                                </span>
                                <div role="img" aria-label={w.objectLabel} className="transition-transform duration-700 ease-soft group-hover/world:scale-[1.04]">
                                    {i === 0 ? <ModelStage /> : <PhotoStage />}
                                </div>
                                <span className="mt-1 self-start rounded-full border border-[rgba(205,176,131,0.45)] px-3.5 py-1.5 text-[13px] font-semibold text-bronze-light">
                                    <span className="font-latin">{w.big}</span> · {w.tag}
                                </span>
                                <Heading as="h2" id={`world-${i}`} size="tile" bold className="mt-3.5 text-white">
                                    {w.title}
                                </Heading>
                                <p className="mt-3 max-w-[48ch] text-on-dark-dim">{w.text}</p>
                                <div className="mt-6 flex flex-wrap gap-3">
                                    <Link href={href(locale, w.page)} className={button({ variant: 'gold' })}>
                                        {w.pageLabel}
                                        <ArrowIcon />
                                    </Link>
                                    <a
                                        href={whatsappLink(WHATSAPP_SERVICE[SERVICE_WHATSAPP[i]][locale])}
                                        className={button({ variant: 'glass' })}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <WhatsAppIcon />
                                        {c.whatsapp}
                                    </a>
                                </div>
                                <a href={w.demo} target="_blank" rel="noopener" className="mt-4 self-start text-[15px] text-bronze-light underline underline-offset-4">
                                    {w.demoLabel} ↗
                                </a>
                            </article>
                        ))}
                        {/* "or" between the two worlds */}
                        <span
                            className="absolute top-[170px] left-1/2 grid size-14 -translate-x-1/2 place-items-center rounded-full border border-[rgba(232,200,146,0.6)] bg-char-950 text-[15px] font-semibold text-bronze-light shadow-[0_0_30px_rgba(224,176,98,0.25)] max-860:hidden"
                            aria-hidden="true"
                        >
                            {or}
                        </span>
                    </div>
                </Container>
            </section>

            {/* ── What every tour has, as a moving line ── */}
            <div>
                <p className="pb-3 text-center text-[13px] font-semibold tracking-[0.18em] text-bronze-light uppercase ar:text-[15px] ar:tracking-normal">{c.sharedTitle}</p>
                <Ticker items={c.shared} label={c.sharedTitle} />
            </div>

            {/* ── 3D or 360: side by side ── */}
            <Section tone="stage" aria-labelledby="compare-heading">
                <Container data-reveal-children>
                    <SectionHead title={c.compareTitle} lead={c.compareLead} id="compare-heading" bold />
                    <table className="w-full border-collapse text-start max-860:block max-860:[&_tbody]:block max-860:[&_thead]:hidden max-860:[&_tr]:grid max-860:[&_tr]:grid-cols-2 max-860:[&_tr]:gap-x-4">
                        <thead>
                            <tr className="border-b border-[rgba(205,176,131,0.35)]">
                                <td className="w-[18%]" />
                                {c.compareCols.map((col) => (
                                    <th key={col} scope="col" className="px-4 pb-4 text-start text-[clamp(20px,1.8vw,26px)] font-bold text-white">
                                        {col}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {c.compare.map((r) => (
                                <tr key={r.label} className="border-b border-[rgba(236,232,224,0.1)]">
                                    <th
                                        scope="row"
                                        className="py-5 pe-4 text-start align-top text-[14px] font-semibold tracking-[0.12em] text-bronze-light uppercase max-860:col-span-2 max-860:pb-1 ar:text-[15px] ar:tracking-normal"
                                    >
                                        {r.label}
                                    </th>
                                    <td className="px-4 py-5 align-top text-[16px]/[1.6] text-on-dark max-860:px-0 max-860:pt-1">
                                        <span className="me-1.5 font-latin text-[12px] text-bronze-light 860:hidden">3D</span>
                                        {r.d3}
                                    </td>
                                    <td className="px-4 py-5 align-top text-[16px]/[1.6] text-on-dark max-860:px-0 max-860:pt-1">
                                        <span className="me-1.5 font-latin text-[12px] text-bronze-light 860:hidden">360</span>
                                        {r.d360}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Container>
            </Section>

            {/* ── Live work of both kinds, sideways ── */}
            <Section tone="stageAlt" aria-labelledby="work-heading">
                <Container data-reveal-children>
                    <div className="flex flex-wrap items-end justify-between gap-5">
                        <SectionHead title={c.workTitle} id="work-heading" bold className="mb-0" />
                        <Link href={href(locale, '/portfolio')} className={button({ variant: 'glass' })}>
                            {c.workAll}
                            <ArrowIcon />
                        </Link>
                    </div>
                </Container>
                <PortfolioStrip locale={locale} kind="all" />
            </Section>

            {/* ── Shared FAQ ── */}
            <Section id="faq" tone="stage" aria-labelledby="faq-heading">
                <Split title={c.faqTitle} id="faq-heading" bold reveal>
                    <Faq items={c.faqs} />
                </Split>
            </Section>

            {/* ── Final: WhatsApp or a call ── */}
            <Section tone="stageAlt" aria-labelledby="final-heading">
                <NoteBand
                    reveal
                    actions={
                        <>
                            <a href={whatsappLink(WHATSAPP_MESSAGE[locale])} className={button({ variant: 'gold' })} target="_blank" rel="noopener noreferrer">
                                <WhatsAppIcon />
                                {c.finalPrimary}
                            </a>
                            <Link href={href(locale, '/contact')} className={button({ variant: 'glass' })}>
                                {c.finalSecondary}
                                <ArrowIcon />
                            </Link>
                        </>
                    }
                >
                    <Heading id="final-heading" size="h2" bold>
                        {c.finalTitle}
                    </Heading>
                    <Lead>{c.finalText}</Lead>
                </NoteBand>
            </Section>
        </div>
    )
}
