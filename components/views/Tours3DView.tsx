import Image from 'next/image'
import Link from 'next/link'

import LiveTour from '@/components/media/LiveTour'
import PanoHero from '@/components/media/PanoHero'
import { Checklist, Faq, faqSchema, Item, ItemGrid, JsonLd, NoteBand, SectionHead, Split } from '@/components/sections/Sections'
import { button } from '@/components/ui/button'
import { ArrowIcon, WhatsAppIcon } from '@/components/ui/Icons'
import { ButtonRow, Container, Heading, Lead, Section } from '@/components/ui/primitives'
import ScrollReveal from '@/components/ui/ScrollReveal'
import Ticker from '@/components/sections/Ticker'
import { PortfolioStrip } from '@/components/views/PortfolioView'
import { dict, TOURS_360_PATH, TOURS_3D_PATH } from '@/lib/content'
import { absolute, href, type Locale } from '@/lib/i18n'
import { SITE_URL, WHATSAPP_SERVICE, whatsappLink } from '@/lib/site'
import apartmentModelImg from '@/public/images/portfolio/apartment-model.webp'

/**
 * /3d-tours: 3D tours from 360 renders, for designs not built yet (Dec 2026; this was the home page
 * before the home page presented both services). A live view of the demo tour behind the headline,
 * the demo playable on the page, who it is for, live 3D work, what is inside a tour, what you
 * receive and what we need, the 3 steps, FAQ and a WhatsApp close; the 360° page is linked above the
 * footer. Prices are not public: they are sent as a PDF after a call.
 * Copy: lib/content/{en,ar}.ts → tours3d (and the 3D solution's deliverables and inputs).
 */

const DEMO_TOUR = '/tour/apartment-model'
/** One viewpoint of the demo tour, shown live behind the hero headline. */
const HERO_SWEEP = '/tours/apartment-model/sweeps/s_03'
/** A real frame of the demo tour (public/videos/apartment-model/). */
const DEMO_FRAME = '/videos/apartment-model/poster.webp'

const step = (i: number) => String(i + 1).padStart(2, '0')

/** Benefit and step titles read larger on the dark stage. */
const ITEM_TITLE = 'text-[clamp(20px,1.8vw,26px)]/[1.35]'
const ITEM_TEXT = 'text-[16px]/[1.7]'
/** Step numbers in gold on a gold hairline */
const GOLD_STEP = {
    className: 'border-[rgba(205,176,131,0.35)]',
    nClassName: 'mb-2.5 bg-[linear-gradient(180deg,#f6e3b8,#9a7643)] bg-clip-text text-[clamp(40px,4vw,60px)]/none font-extrabold text-transparent',
}

export default function Tours3DView({ locale }: { locale: Locale }) {
    const t = dict(locale)
    const c = t.tours3d
    const p3d = t.solutions.find((s) => s.slug === '3d-walkthroughs')?.page
    const whatsapp = whatsappLink(WHATSAPP_SERVICE['3d'][locale])

    const serviceSchema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: c.metaTitle,
        serviceType: '3D virtual tours from 360 renders',
        description: c.metaDescription,
        url: absolute(href(locale, TOURS_3D_PATH)),
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: { '@type': 'Country', name: 'Egypt' },
        audience: { '@type': 'BusinessAudience', audienceType: 'Interior design and architecture offices, rendering studios and real estate developers in Egypt' },
    }

    return (
        <div className="bg-char-950 text-on-dark tone-cine">
            <ScrollReveal />
            <JsonLd data={serviceSchema} />
            <JsonLd data={faqSchema(c.faqs)} />

            {/* ── Hero: a live 360° viewpoint full-bleed behind the headline (drag to look around) ── */}
            <section
                className="relative isolate flex min-h-[calc(100svh-var(--spacing-header))] cursor-grab touch-pan-y items-end overflow-hidden bg-black pt-[clamp(120px,16vh,200px)] pb-[clamp(56px,9vh,112px)] text-on-dark select-none active:cursor-grabbing"
                aria-labelledby="hero-heading"
            >
                <Image src={apartmentModelImg} alt="" fill priority sizes="100vw" className="-z-3 object-cover" />
                <PanoHero sweep={HERO_SWEEP} startYaw={-1.75} hint={c.hero.hint} />
                <div className="pointer-events-none absolute inset-0 -z-1 bg-hero-shade rtl:bg-hero-shade-rtl" aria-hidden="true" />
                <Container className="pointer-events-none motion-safe:*:animate-rise [&_a]:pointer-events-auto [&_button]:pointer-events-auto [&>:nth-child(2)]:[animation-delay:0.08s] [&>:nth-child(3)]:[animation-delay:0.18s] [&>:nth-child(4)]:[animation-delay:0.28s]">
                    <p className="inline-flex items-center gap-2.5 rounded-full border border-[rgba(205,176,131,0.4)] bg-[rgba(12,13,14,0.55)] px-4 py-2 text-[14px] font-semibold text-bronze-light backdrop-blur-[10px]">
                        <span className="size-2 rounded-full bg-[#e0b062] shadow-[0_0_0_0_rgba(224,176,98,0.6)] motion-safe:animate-live-pulse" aria-hidden="true" />
                        {c.hero.live}
                    </p>
                    <Heading
                        as="h1"
                        id="hero-heading"
                        size="display"
                        bold
                        className="mt-5.5 max-w-[14ch] text-shadow-[0_2px_30px_rgba(0,0,0,0.45)] ar:max-w-[13ch] ar:text-hero-ar ar:leading-[1.15]"
                    >
                        {c.hero.title}
                    </Heading>
                    <Lead className="mt-5 max-w-[54ch] text-on-dark opacity-88">{c.hero.lead}</Lead>
                    <ButtonRow className="mt-8">
                        <a href={whatsapp} className={button({ variant: 'gold' })} target="_blank" rel="noopener noreferrer">
                            <WhatsAppIcon />
                            {c.hero.primary}
                        </a>
                        <a href={DEMO_TOUR} className={button({ variant: 'glass' })} target="_blank" rel="noopener">
                            {c.hero.secondary}
                            <ArrowIcon />
                        </a>
                    </ButtonRow>
                    <dl className="mt-[clamp(32px,5vh,56px)] flex flex-wrap gap-x-[clamp(24px,4vw,56px)] gap-y-3 border-t border-[rgba(236,232,224,0.14)] pt-6 max-860:gap-x-5.5 max-860:gap-y-3.5">
                        {c.hero.facts.map((f) => (
                            <div key={f.t} className="flex items-baseline gap-3">
                                <dt className="bg-[linear-gradient(180deg,#f6e3b8,#c9a46a)] bg-clip-text text-[clamp(34px,3.6vw,52px)]/none font-extrabold text-transparent">
                                    {f.n}
                                </dt>
                                <dd className="max-w-[16ch] text-[14px]/[1.4] text-on-dark-dim max-860:max-w-[12ch] max-860:text-[13px]">{f.t}</dd>
                            </div>
                        ))}
                    </dl>
                </Container>
            </section>

            {/* ── What is inside a tour, as a moving line ── */}
            <Ticker items={c.ticker} label={c.insideTitle} />

            {/* ── The live tour, playable on the page ── */}
            <Section id="try" tone="stage" aria-labelledby="try-heading">
                <Container data-reveal-children>
                    <div className="mb-[clamp(28px,4vw,48px)] grid grid-cols-2 items-end gap-x-split gap-y-4 max-860:grid-cols-1">
                        <Heading id="try-heading" size="h2" bold>
                            {c.video.tryTitle}
                        </Heading>
                        <Lead>{c.video.tryText}</Lead>
                    </div>
                    <LiveTour src={DEMO_TOUR} poster={DEMO_FRAME} start={c.video.start} title={c.video.frame} />
                    <p className="mt-4 text-[15px]">
                        <a href={DEMO_TOUR} target="_blank" rel="noopener" className="text-bronze-light underline underline-offset-4">
                            {c.video.full} ↗
                        </a>
                    </p>
                </Container>
            </Section>

            {/* ── Who it is for, in order: design offices, rendering studios, developers ── */}
            <Section id="audience" tone="stage" aria-labelledby="audience-heading">
                <Container data-reveal-children>
                    <SectionHead title={c.audienceTitle} id="audience-heading" bold />
                    <ItemGrid cols={3}>
                        {c.audience.map((b) => (
                            <Item key={b.title} title={b.title} text={b.text} accent titleClassName={ITEM_TITLE} textClassName={ITEM_TEXT} />
                        ))}
                    </ItemGrid>
                </Container>
            </Section>

            {/* ── Live 3D work, sideways ── */}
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
                <PortfolioStrip locale={locale} kind="3d" />
            </Section>

            {/* ── Inside every tour: the list beside a real frame of the demo ── */}
            <Section tone="stage" aria-labelledby="inside-heading">
                <Container data-reveal-children className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center gap-[clamp(32px,6vw,88px)] max-860:grid-cols-1">
                    <div>
                        <Heading id="inside-heading" size="h2" bold>
                            {c.insideTitle}
                        </Heading>
                        <Lead className="mt-4 mb-7">{c.insideLead}</Lead>
                        <Checklist items={c.inside} />
                    </div>
                    <figure>
                        <Image
                            src={DEMO_FRAME}
                            alt={c.insideCaption}
                            width={1280}
                            height={720}
                            sizes="(max-width: 860px) 100vw, 640px"
                            className="block h-auto w-full rounded-[18px] border border-[rgba(205,176,131,0.3)] shadow-[0_30px_90px_rgba(176,141,87,0.1),0_30px_80px_rgba(0,0,0,0.6)]"
                        />
                        <figcaption className="mt-3.5 text-[14px] text-on-dark-dim">{c.insideCaption}</figcaption>
                    </figure>
                </Container>
            </Section>

            {/* ── What you receive / what we need from you ── */}
            {p3d && (
                <Section tone="stage" aria-label={`${p3d.deliverablesTitle} / ${p3d.inputsTitle}`}>
                    <Container data-reveal-children className="grid grid-cols-2 gap-x-split gap-y-12 max-860:grid-cols-1 [&_li]:border-[rgba(236,232,224,0.14)]">
                        <div>
                            <Heading size="h2" bold className="mb-6.5">
                                {p3d.deliverablesTitle}
                            </Heading>
                            <Checklist items={p3d.deliverables} />
                        </div>
                        <div>
                            <Heading size="h2" bold className="mb-6.5">
                                {p3d.inputsTitle}
                            </Heading>
                            <Checklist items={p3d.inputs} />
                        </div>
                    </Container>
                </Section>
            )}

            {/* ── How we work: 3 steps ── */}
            <Section id="process" tone="stageAlt" aria-labelledby="process-heading">
                <Container data-reveal-children>
                    <SectionHead title={c.processTitle} id="process-heading" bold />
                    <ItemGrid cols={3} className="relative">
                        {c.process.map((s, i) => (
                            <Item key={s.title} n={step(i)} title={s.title} text={s.text} {...GOLD_STEP} titleClassName={ITEM_TITLE} textClassName={ITEM_TEXT} />
                        ))}
                    </ItemGrid>
                    <p className="mt-6 text-[15px] text-on-dark-dim">{c.nameNote}</p>
                </Container>
            </Section>

            {/* ── FAQ ── */}
            <Section id="faq" tone="stage" aria-labelledby="faq-heading">
                <Split title={c.faqTitle} id="faq-heading" bold reveal>
                    <Faq items={c.faqs} />
                </Split>
            </Section>

            {/* ── Final booking ── */}
            <Section tone="stageAlt" aria-labelledby="final-heading">
                <NoteBand
                    reveal
                    actions={
                        <>
                            <a href={whatsapp} className={button({ variant: 'gold' })} target="_blank" rel="noopener noreferrer">
                                <WhatsAppIcon />
                                {c.finalPrimary}
                            </a>
                            <a href={DEMO_TOUR} className={button({ variant: 'glass' })} target="_blank" rel="noopener">
                                {c.finalSecondary}
                                <ArrowIcon />
                            </a>
                        </>
                    }
                >
                    <Heading id="final-heading" size="h2" bold>
                        {c.finalTitle}
                    </Heading>
                    <Lead>{c.finalText}</Lead>
                </NoteBand>
            </Section>

            {/* ── One line above the footer: the 360° page ── */}
            <div className="border-t border-[rgba(205,176,131,0.18)] bg-[#0a0a0b] py-6">
                <Container>
                    <Link href={href(locale, TOURS_360_PATH)} className="inline-flex items-center gap-3 text-[17px] font-semibold text-bronze-light hover:text-on-dark">
                        {c.crossLink}
                        <ArrowIcon />
                    </Link>
                </Container>
            </div>
        </div>
    )
}
