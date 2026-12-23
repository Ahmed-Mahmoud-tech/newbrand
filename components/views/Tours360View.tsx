import Image from 'next/image'
import Link from 'next/link'

import { Faq, faqSchema, Item, ItemGrid, JsonLd, NoteBand, SectionHead, Split } from '@/components/sections/Sections'
import { button } from '@/components/ui/button'
import { ArrowIcon, WhatsAppIcon } from '@/components/ui/Icons'
import { ButtonRow, Container, Heading, Lead, Section } from '@/components/ui/primitives'
import ScrollReveal from '@/components/ui/ScrollReveal'
import Ticker from '@/components/sections/Ticker'
import { PortfolioStrip } from '@/components/views/PortfolioView'
import { dict, TOURS_360_PATH, TOURS_3D_PATH } from '@/lib/content'
import { absolute, href, type Locale } from '@/lib/i18n'
import { IMAGES } from '@/lib/images'
import { SITE_URL, WHATSAPP_SERVICE, whatsappLink } from '@/lib/site'

/**
 * /360-tours: on-site 360° tours of ready spaces, in the same cinematic style as the home page.
 * The explanation, the live 360° tours, the shoot steps, brokers, the 360° FAQs, a WhatsApp close
 * and a line to the 3D page above the footer. "Two products, one goal" is on the home page.
 * Copy: lib/content/{en,ar}.ts → tours360 (and the 360° solution's overview paragraphs).
 */

const step = (i: number) => String(i + 1).padStart(2, '0')
const ITEM_TITLE = 'text-[clamp(20px,1.8vw,26px)]/[1.35]'
const ITEM_TEXT = 'text-[16px]/[1.7]'
const GOLD_STEP = {
    className: 'border-[rgba(205,176,131,0.35)]',
    nClassName: 'mb-2.5 bg-[linear-gradient(180deg,#f6e3b8,#9a7643)] bg-clip-text text-[clamp(40px,4vw,60px)]/none font-extrabold text-transparent',
}

export default function Tours360View({ locale }: { locale: Locale }) {
    const t = dict(locale)
    const c = t.tours360
    const overview = t.solutions.find((s) => s.slug === '360-virtual-tours')?.page?.overview ?? []
    const whatsapp = whatsappLink(WHATSAPP_SERVICE['360'][locale])

    const schema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: c.metaTitle,
        serviceType: '360° virtual tours',
        description: c.metaDescription,
        url: absolute(href(locale, TOURS_360_PATH)),
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: { '@type': 'Country', name: 'Egypt' },
        audience: { '@type': 'BusinessAudience', audienceType: 'Real estate developers, brokers and owners of ready spaces in Egypt' },
    }

    return (
        <div className="bg-char-950 text-on-dark tone-cine">
            <ScrollReveal />
            <JsonLd data={schema} />
            <JsonLd data={faqSchema(c.faqs)} />

            {/* ── Hero: a still from a tour shot on site ── */}
            <section
                className="relative isolate flex min-h-[calc(88svh-var(--spacing-header))] items-end overflow-hidden bg-black pt-[clamp(120px,16vh,200px)] pb-[clamp(56px,9vh,112px)] text-on-dark"
                aria-labelledby="hero-heading"
            >
                <Image src={IMAGES.circleOffice} alt="" fill priority sizes="100vw" className="-z-3 object-cover" />
                <div className="pointer-events-none absolute inset-0 -z-1 bg-hero-shade rtl:bg-hero-shade-rtl" aria-hidden="true" />
                <Container className="motion-safe:*:animate-rise [&>:nth-child(2)]:[animation-delay:0.08s] [&>:nth-child(3)]:[animation-delay:0.18s] [&>:nth-child(4)]:[animation-delay:0.28s]">
                    <p className="inline-flex items-center gap-2.5 rounded-full border border-[rgba(205,176,131,0.4)] bg-[rgba(12,13,14,0.55)] px-4 py-2 text-[14px] font-semibold text-bronze-light backdrop-blur-[10px]">
                        {c.eyebrow}
                    </p>
                    <Heading
                        as="h1"
                        id="hero-heading"
                        size="display"
                        bold
                        className="mt-5.5 max-w-[14ch] text-shadow-[0_2px_30px_rgba(0,0,0,0.45)] ar:max-w-[13ch] ar:text-hero-ar ar:leading-[1.15]"
                    >
                        {c.title}
                    </Heading>
                    <Lead className="mt-5 max-w-[54ch] text-on-dark opacity-88">{c.lead}</Lead>
                    <ButtonRow className="mt-8">
                        <a href={whatsapp} className={button({ variant: 'gold' })} target="_blank" rel="noopener noreferrer">
                            <WhatsAppIcon />
                            {c.primary}
                        </a>
                        <a href="#tours" className={button({ variant: 'glass' })}>
                            {c.secondary}
                        </a>
                    </ButtonRow>
                </Container>
            </section>

            {/* ── What is inside a 360 tour, as a moving line ── */}
            <Ticker items={c.ticker} label={c.eyebrow} />

            {/* ── The explanation ── */}
            <Section tone="stage" aria-labelledby="explain-heading">
                <Container data-reveal-children className="grid grid-cols-2 items-start gap-x-split gap-y-6 max-860:grid-cols-1">
                    <Heading id="explain-heading" size="h2" bold>
                        {c.explainTitle}
                    </Heading>
                    <div className="grid gap-4.5">
                        {overview.map((para) => (
                            <Lead key={para.slice(0, 24)}>{para}</Lead>
                        ))}
                    </div>
                </Container>
            </Section>

            {/* ── Live 360° tours, sideways ── */}
            <Section id="tours" tone="stageAlt" aria-labelledby="work-heading">
                <Container data-reveal-children>
                    <div className="flex flex-wrap items-end justify-between gap-5">
                        <SectionHead title={c.workTitle} id="work-heading" bold className="mb-0" />
                        <Link href={`${href(locale, '/portfolio')}?type=360`} className={button({ variant: 'glass' })}>
                            {c.workAll}
                            <ArrowIcon />
                        </Link>
                    </div>
                </Container>
                <PortfolioStrip locale={locale} kind="360" />
            </Section>

            {/* ── How the shoot works ── */}
            <Section id="process" tone="stage" aria-labelledby="process-heading">
                <Container data-reveal-children>
                    <SectionHead title={c.processTitle} id="process-heading" bold />
                    <ItemGrid cols={3} className="relative">
                        {c.process.map((s, i) => (
                            <Item key={s.title} n={step(i)} title={s.title} text={s.text} {...GOLD_STEP} titleClassName={ITEM_TITLE} textClassName={ITEM_TEXT} />
                        ))}
                    </ItemGrid>
                    <p className="mt-6 text-[15px] text-on-dark-dim">{c.whereNote}</p>
                </Container>
            </Section>

            {/* ── Brokers ── */}
            <Section tone="stage" aria-labelledby="brokers-heading">
                <NoteBand
                    reveal
                    actions={
                        <a href={whatsapp} className={button({ variant: 'gold' })} target="_blank" rel="noopener noreferrer">
                            <WhatsAppIcon />
                            {c.brokersCta}
                        </a>
                    }
                >
                    <Heading id="brokers-heading" size="h2" bold>
                        {c.brokersTitle}
                    </Heading>
                    <Lead>{c.brokersText}</Lead>
                </NoteBand>
            </Section>

            {/* ── FAQ ── */}
            <Section id="faq" tone="stage" aria-labelledby="faq-heading">
                <Split title={c.faqTitle} id="faq-heading" bold reveal>
                    <Faq items={c.faqs} />
                </Split>
            </Section>

            {/* ── Final: WhatsApp ── */}
            <Section tone="stageAlt" aria-labelledby="final-heading">
                <NoteBand
                    reveal
                    actions={
                        <>
                            <a href={whatsapp} className={button({ variant: 'gold' })} target="_blank" rel="noopener noreferrer">
                                <WhatsAppIcon />
                                {c.finalPrimary}
                            </a>
                            <Link href={`${href(locale, '/contact')}?service=360-virtual-tours`} className={button({ variant: 'glass' })}>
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

            {/* ── One line above the footer: the 3D page ── */}
            <div className="border-t border-[rgba(205,176,131,0.18)] bg-[#0a0a0b] py-6">
                <Container>
                    <Link href={href(locale, TOURS_3D_PATH)} className="inline-flex items-center gap-3 text-[17px] font-semibold text-bronze-light hover:text-on-dark">
                        {c.crossLink}
                        <ArrowIcon />
                    </Link>
                </Container>
            </div>
        </div>
    )
}
