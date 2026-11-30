import Image from 'next/image'
import Link from 'next/link'

import LiveTour from '@/components/media/LiveTour'
import PanoHero from '@/components/media/PanoHero'
import { Checklist, Faq, faqSchema, Item, ItemGrid, JsonLd, NoteBand, SectionHead, Split } from '@/components/sections/Sections'
import { button } from '@/components/ui/button'
import { ArrowIcon, WhatsAppIcon } from '@/components/ui/Icons'
import { ButtonRow, Container, Heading, Lead, Section } from '@/components/ui/primitives'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { PortfolioStrip } from '@/components/views/PortfolioView'
import { dict, solutionPath } from '@/lib/content'
import { absolute, href, type Locale } from '@/lib/i18n'
import { IMAGES } from '@/lib/images'
import { BRAND, EMAIL, SAME_AS, SITE_URL, TELEPHONE, whatsappLink } from '@/lib/site'
import apartmentModelImg from '@/public/images/portfolio/apartment-model.webp'

/**
 * Home page for real-estate developers (Nov 2026 direction): a live 360° view behind the headline,
 * the demo tour playable on the page, the two products, live work, what is inside a tour, how it
 * works, brokers, FAQ, booking. Prices are not public: they are sent as a PDF after a call.
 * Copy: lib/content/{en,ar}.ts → home.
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

export default function HomeView({ locale }: { locale: Locale }) {
    const t = dict(locale)
    const c = t.home
    const demoHref = `${href(locale, '/contact')}?service=3d-walkthroughs`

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
        address: { '@type': 'PostalAddress', addressCountry: 'EG' },
        areaServed: [{ '@type': 'Country', name: 'Egypt' }],
        knowsAbout: ['Real estate virtual tours', '360 virtual tours for real estate', '3D architectural walkthroughs', 'Off-plan property experiences', 'VR property tours'],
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
                        <Link href={demoHref} className={button({ variant: 'gold' })}>
                            {c.hero.primary}
                            <ArrowIcon />
                        </Link>
                        <a href="#try" className={button({ variant: 'glass' })}>
                            {c.hero.secondary}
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
            <div className="group/ticker overflow-hidden border-y border-[rgba(205,176,131,0.18)] bg-[#0a0a0b] mask-fade-x py-5.5" aria-label={c.insideTitle}>
                <div className="flex w-max group-hover/ticker:[animation-play-state:paused] motion-safe:animate-ticker motion-safe:rtl:animate-ticker-rtl">
                    {[0, 1].map((k) => (
                        <ul key={k} className="flex shrink-0" aria-hidden={k === 1 ? true : undefined}>
                            {c.ticker.map((item) => (
                                <li
                                    key={item}
                                    className="flex items-center gap-7 pe-7 text-[clamp(16px,1.5vw,20px)] font-semibold whitespace-nowrap text-on-dark after:size-1.75 after:rotate-45 after:bg-bronze after:content-['']"
                                >
                                    {item}
                                </li>
                            ))}
                        </ul>
                    ))}
                </div>
            </div>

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

            {/* ── The two products: equal tiles, the photo fills each one ── */}
            <Section id="solutions" tone="stage" aria-labelledby="products-heading">
                <Container data-reveal-children>
                    <SectionHead title={c.productsTitle} lead={c.productsLead} id="products-heading" bold />
                    <div className="grid grid-cols-2 gap-[clamp(16px,2.4vw,28px)] max-860:grid-cols-1">
                        {c.products.map((p, i) => (
                            <article
                                key={p.title}
                                className="group/tile relative isolate flex min-h-[clamp(560px,62vw,760px)] flex-col justify-end overflow-hidden rounded-[18px] border border-[rgba(205,176,131,0.22)] bg-black before:absolute before:inset-0 before:-z-1 before:bg-[linear-gradient(to_top,rgba(8,8,9,0.97)_0%,rgba(8,8,9,0.88)_42%,rgba(8,8,9,0.25)_75%,rgba(8,8,9,0.1)_100%)] before:content-[''] max-860:min-h-150"
                            >
                                <Image
                                    src={i === 0 ? apartmentModelImg : IMAGES.circleOffice}
                                    alt=""
                                    fill
                                    sizes="(max-width: 860px) 100vw, 50vw"
                                    className="-z-2 object-cover transition-transform duration-1200 ease-soft group-hover/tile:scale-104 motion-reduce:transition-none"
                                />
                                <div className="flex flex-col gap-3.5 p-[clamp(24px,3vw,40px)]">
                                    <span className="self-start rounded-full border border-[rgba(205,176,131,0.45)] px-3.5 py-1.5 text-[13px] font-semibold text-bronze-light">
                                        {p.tag}
                                    </span>
                                    <Heading as="h3" size="tile" bold className="text-white">
                                        {p.title}
                                    </Heading>
                                    <p className="max-w-[52ch] text-on-dark-dim">{p.text}</p>
                                    <ul className="flex flex-wrap gap-2">
                                        {p.points.map((pt) => (
                                            <li key={pt} className="rounded-lg bg-[rgba(236,232,224,0.08)] px-3 py-1.5 text-[14px] text-on-dark">
                                                {pt}
                                            </li>
                                        ))}
                                    </ul>
                                    <a href={p.path} className={button({ variant: 'gold', className: 'mt-2 self-start' })} target="_blank" rel="noopener">
                                        {p.link}
                                        <ArrowIcon />
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>
                </Container>
            </Section>

            {/* ── Live work, sideways ── */}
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
                <PortfolioStrip locale={locale} />
            </Section>

            {/* ── Sales benefits ── */}
            <Section tone="stageAlt" aria-labelledby="benefits-heading">
                <Container data-reveal-children>
                    <SectionHead title={c.benefitsTitle} id="benefits-heading" bold />
                    <ItemGrid cols={4}>
                        {c.benefits.map((b) => (
                            <Item key={b.title} title={b.title} text={b.text} accent titleClassName={ITEM_TITLE} textClassName={ITEM_TEXT} />
                        ))}
                    </ItemGrid>
                </Container>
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

            {/* ── How it works ── */}
            <Section id="process" tone="stageAlt" aria-labelledby="process-heading">
                <Container data-reveal-children>
                    <SectionHead title={c.processTitle} id="process-heading" bold />
                    <Heading as="h3" size="h3" bold className="mt-10 mb-2">
                        {c.process3dTitle}
                    </Heading>
                    <ItemGrid cols={4} className="relative">
                        {c.process3d.map((s, i) => (
                            <Item key={s.title} n={step(i)} title={s.title} text={s.text} {...GOLD_STEP} titleClassName={ITEM_TITLE} textClassName={ITEM_TEXT} />
                        ))}
                    </ItemGrid>
                    <Heading as="h3" size="h3" bold className="mt-10 mb-2">
                        {c.process360Title}
                    </Heading>
                    <ItemGrid className="relative">
                        {c.process360.map((s, i) => (
                            <Item key={s.title} n={step(i)} title={s.title} text={s.text} {...GOLD_STEP} />
                        ))}
                    </ItemGrid>
                </Container>
            </Section>

            {/* ── Brokers (secondary audience) ── */}
            <Section tone="stage" aria-labelledby="brokers-heading">
                <NoteBand
                    reveal
                    actions={
                        <a href={whatsappLink(c.whatsappText)} className={button({ variant: 'gold' })} target="_blank" rel="noopener noreferrer">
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

            {/* ── Final booking ── */}
            <Section tone="stageAlt" aria-labelledby="final-heading">
                <NoteBand
                    reveal
                    actions={
                        <>
                            <Link href={demoHref} className={button({ variant: 'gold' })}>
                                {c.finalPrimary}
                                <ArrowIcon />
                            </Link>
                            <a href={whatsappLink(c.whatsappText)} className={button({ variant: 'glass' })} target="_blank" rel="noopener noreferrer">
                                <WhatsAppIcon />
                                {c.finalWhatsapp}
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
        </div>
    )
}
