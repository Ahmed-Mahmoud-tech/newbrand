import Image from 'next/image'

import { CtaBand, JsonLd, SectionHead } from '@/components/sections/Sections'
import { button } from '@/components/ui/button'
import { ArrowIcon } from '@/components/ui/Icons'
import { Container, Heading, Lead, Section } from '@/components/ui/primitives'
import { dict } from '@/lib/content'
import { absolute, href, type Locale } from '@/lib/i18n'
import { SITE_URL } from '@/lib/site'
import { liveTours, TOURS_3D, TOURS_360, type ShowcaseTour } from '@/lib/showcase'

import WorkFilter from './WorkFilter'

/**
 * /portfolio: every tour that is live on this site, behind a 3D / 360 filter (3D by default;
 * /portfolio?type=360 opens on 360). Both lists are rendered, so every tour link is in the HTML.
 */
export default function PortfolioView({ locale }: { locale: Locale }) {
    const c = dict(locale).portfolioPage
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: c.metaTitle,
        description: c.metaDescription,
        url: absolute(href(locale, '/portfolio')),
        inLanguage: locale,
        publisher: { '@id': `${SITE_URL}/#organization` },
        mainEntity: {
            '@type': 'ItemList',
            itemListElement: [...liveTours(TOURS_3D), ...liveTours(TOURS_360)].map((tour, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: tour.name[locale],
                url: absolute(`/tour/${tour.slug}`),
            })),
        },
    }
    return (
        <>
            <JsonLd data={schema} />
            <section className="bg-char-950 pt-[clamp(48px,7vw,104px)] pb-[clamp(48px,6vw,88px)] text-on-dark tone-dark" aria-labelledby="portfolio-heading">
                <Container>
                    <Heading as="h1" id="portfolio-heading" size="display" className="max-w-[13ch] ar:max-w-[16ch]">
                        {c.title}
                    </Heading>
                    <Lead className="mt-5 max-w-[60ch]">{c.lead}</Lead>
                </Container>
            </section>

            <WorkFilter
                label={c.filterLabel}
                labels={{ '3d': c.filter3d, '360': c.filter360 }}
                panels={{
                    '3d': (
                        <Section aria-labelledby="p3d-heading">
                            <Container>
                                <SectionHead title={c.t3d} lead={c.t3dText} id="p3d-heading" />
                                <Cards tours={TOURS_3D} tag={c.tag3d} locale={locale} />
                                <p className="mt-10 border-s-3 border-bronze bg-[rgba(176,141,87,0.08)] px-4.5 py-3.5">{c.honesty}</p>
                            </Container>
                        </Section>
                    ),
                    '360': (
                        <Section aria-labelledby="p360-heading">
                            <Container>
                                <SectionHead title={c.t360} lead={c.t360Text} id="p360-heading" />
                                <Cards tours={TOURS_360} tag={c.tag360} locale={locale} />
                            </Container>
                        </Section>
                    ),
                }}
            />

            <CtaBand locale={locale} />
        </>
    )
}

function Cards({ tours, tag, locale }: { tours: ShowcaseTour[]; tag: string; locale: Locale }) {
    const c = dict(locale).portfolioPage
    return (
        <div className="grid grid-cols-2 gap-[clamp(20px,3vw,32px)] max-860:grid-cols-1">
            {liveTours(tours).map((t) => (
                <article
                    key={t.slug}
                    className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition-[border-color,box-shadow] duration-250 ease-soft hover:border-bronze-light hover:shadow-[0_24px_60px_rgba(23,24,26,0.08)] motion-reduce:transition-none"
                >
                    <a
                        href={`/tour/${t.slug}`}
                        className="relative block h-[clamp(220px,31vw,420px)] w-full overflow-hidden bg-black"
                        target="_blank"
                        rel="noopener"
                        tabIndex={-1}
                        aria-hidden="true"
                    >
                        <Image src={t.img} alt="" fill sizes="(max-width: 860px) 100vw, 620px" className="object-cover" />
                        <span className="absolute inset-s-3.5 bottom-3.5 rounded-full bg-[rgba(10,10,10,0.72)] px-3 py-1.5 text-[13px] font-semibold text-bronze-light backdrop-blur-[6px]">
                            {tag}
                        </span>
                    </a>
                    <div className="flex flex-1 flex-col gap-3 p-[clamp(20px,3vw,32px)]">
                        {/* Hidden for now (Nov 2026): the tour name, viewpoint count and the CC BY model credit.
                        <Heading as="h3" size="h3">{t.name[locale]}</Heading>
                        {t.size ? <p className="text-muted">{c.places(t.size)}</p> : null}
                        {t.model && (
                            <p className="text-[13px] text-muted">
                                {c.credit}:{' '}
                                <a href={t.model.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-3">
                                    «{t.model.title}»
                                </a>{' '}
                                {t.model.author} · CC BY 4.0
                            </p>
                        )} */}
                        <a href={`/tour/${t.slug}`} className={button({ variant: 'dark', className: 'mt-auto self-start' })} target="_blank" rel="noopener">
                            {c.open}
                            <ArrowIcon />
                        </a>
                    </div>
                </article>
            ))}
        </div>
    )
}

/**
 * A strip of live tours as one horizontal row that scrolls sideways: both kinds, 3D first (home
 * page), the 3D tours (/3d-tours) or the 360° tours (/360-tours). Same data and the same "only if
 * imported" rule as the portfolio page.
 */
export function PortfolioStrip({ locale, kind }: { locale: Locale; kind: 'all' | '3d' | '360' }) {
    const c = dict(locale).portfolioPage
    const items = [
        ...(kind === '360' ? [] : liveTours(TOURS_3D).map((t) => ({ ...t, tag: c.tag3d }))),
        ...(kind === '3d' ? [] : liveTours(TOURS_360).map((t) => ({ ...t, tag: c.tag360 }))),
    ]
    return (
        <ul
            data-reveal-item
            className="mt-[clamp(28px,4vw,48px)] flex snap-x snap-mandatory scrollbar-thin [scrollbar-color:rgba(205,176,131,0.4)_transparent] gap-4.5 overflow-x-auto px-[max(var(--spacing-gutter),calc((100vw-1280px)/2))] pb-3"
        >
            {items.map((t) => (
                <li key={t.slug} className="flex-[0_0_clamp(260px,30vw,420px)] snap-start max-860:basis-[78vw]">
                    <a
                        href={`/tour/${t.slug}`}
                        target="_blank"
                        rel="noopener"
                        className="group/card relative isolate flex aspect-4/5 flex-col justify-between overflow-hidden rounded-[18px] border border-[rgba(205,176,131,0.22)] bg-black p-4.5 text-white after:absolute after:inset-0 after:-z-1 after:bg-[linear-gradient(to_top,rgba(8,8,9,0.9),rgba(8,8,9,0)_55%)] after:content-['']"
                    >
                        <Image src={t.img} alt="" fill unoptimized className="-z-2 object-cover transition-transform duration-1000 ease-soft group-hover/card:scale-106" />
                        <span className="self-start rounded-full bg-[rgba(12,13,14,0.6)] px-3 py-1.25 text-[13px] font-semibold text-bronze-light backdrop-blur-sm">{t.tag}</span>
                        <span className="flex items-center justify-between gap-3 text-[19px] font-bold">
                            {t.name[locale]}
                            <ArrowIcon />
                        </span>
                    </a>
                </li>
            ))}
        </ul>
    )
}
