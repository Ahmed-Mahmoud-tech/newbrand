import Link from 'next/link'

import ExperienceViewer from '@/components/media/ExperienceViewer'
import { viewerProps } from '@/components/media/viewerProps'
import Visual from '@/components/media/Visual'
import { Checklist, CtaBand, Faq, faqSchema, Item, ItemGrid, JsonLd, PageHero, ProcessSection, Prose, SectionHead, Split, TwoCol } from '@/components/sections/Sections'
import { button, linkArrow } from '@/components/ui/button'
import { ArrowIcon, WhatsAppIcon } from '@/components/ui/Icons'
import { ButtonRow, Container, Eyebrow, Heading, Section } from '@/components/ui/primitives'
import { dict, type Solution, type SolutionPage } from '@/lib/content'
import { absolute, href, type Locale } from '@/lib/i18n'
import { IMAGES } from '@/lib/images'
import { SITE_URL, WHATSAPP_MESSAGE, whatsappLink } from '@/lib/site'

/** Solutions whose page links to the concept apartment as a worked example. */
const SHOWS_CONCEPT = new Set(['3d-walkthroughs'])

const step = (i: number) => String(i + 1).padStart(2, '0')

export default function SolutionView({ locale, solution }: { locale: Locale; solution: Solution & { page: SolutionPage } }) {
    const t = dict(locale)
    const p = solution.page
    const path = `/solutions/${solution.slug}`
    const related = t.solutions.filter((s) => s.page && s.slug !== solution.slug).slice(0, 3)

    const schema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: solution.title,
        serviceType: solution.title,
        description: p.metaDescription,
        url: absolute(href(locale, path)),
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: { '@type': 'Country', name: 'Egypt' },
        audience: { '@type': 'BusinessAudience', audienceType: 'Real estate developers and real estate brokers in Egypt' },
    }

    return (
        <>
            <JsonLd data={schema} />
            <JsonLd data={faqSchema(p.faqs)} />

            <PageHero
                locale={locale}
                eyebrow={`${solution.index} · ${p.eyebrow}`}
                title={p.heroTitle}
                lead={p.heroLead}
                trail={[
                    { name: t.solutionPage.breadcrumb, path: '/#solutions' },
                    { name: solution.title, path },
                ]}
            >
                <ButtonRow className="mt-8.5">
                    <Link href={`${href(locale, '/contact')}?service=${solution.slug}`} className={button({ variant: 'primary' })}>
                        {t.common.requestProposal}
                        <ArrowIcon />
                    </Link>
                    <a href={whatsappLink(WHATSAPP_MESSAGE[locale])} className={button({ variant: 'ghostLight' })} target="_blank" rel="noopener noreferrer">
                        <WhatsAppIcon />
                        {t.common.whatsappCta}
                    </a>
                </ButtonRow>
                <div className="mt-[clamp(40px,5vw,64px)]">
                    {solution.slug === '3d-walkthroughs' ? (
                        <>
                            <ExperienceViewer {...viewerProps(locale)} poster={IMAGES.conceptLiving} priority />
                            <p className="mt-3.5 text-[13px] text-muted">{t.viewer.note}</p>
                        </>
                    ) : (
                        <Visual
                            visual={solution.visual}
                            caption={solution.visualCaption}
                            alt={solution.title}
                            className="aspect-21/9 max-760:aspect-4/3"
                            sizes="(max-width: 1376px) 100vw, 1280px"
                            priority
                        />
                    )}
                </div>
            </PageHero>

            <Section aria-labelledby="overview-heading">
                <TwoCol>
                    <div>
                        <Eyebrow>{t.solutionPage.overview}</Eyebrow>
                        <Heading id="overview-heading" size="h2">
                            {p.overviewTitle}
                        </Heading>
                    </div>
                    <Prose>
                        {p.overview.map((para) => (
                            <p key={para.slice(0, 24)}>{para}</p>
                        ))}
                    </Prose>
                </TwoCol>
            </Section>

            <Section tone="paper2" aria-labelledby="uses-heading">
                <Container>
                    <SectionHead title={p.useCasesTitle} id="uses-heading" />
                    <ItemGrid cols={4}>
                        {p.useCases.map((u, i) => (
                            <Item key={u.title} n={step(i)} title={u.title} text={u.text} />
                        ))}
                    </ItemGrid>
                </Container>
            </Section>

            <Section tone="dark" aria-labelledby="benefits-heading">
                <Container>
                    <SectionHead title={p.benefitsTitle} id="benefits-heading" />
                    <ItemGrid cols={4}>
                        {p.benefits.map((b, i) => (
                            <Item key={b.title} n={step(i)} title={b.title} text={b.text} />
                        ))}
                    </ItemGrid>
                </Container>
            </Section>

            <Section aria-label={`${p.deliverablesTitle} / ${p.inputsTitle}`}>
                <TwoCol>
                    <div>
                        <Heading size="h2">{p.deliverablesTitle}</Heading>
                        <Checklist items={p.deliverables} />
                    </div>
                    <div>
                        <Heading size="h2">{p.inputsTitle}</Heading>
                        <Checklist items={p.inputs} />
                        <div className="mt-8 flex flex-wrap gap-3">
                            {SHOWS_CONCEPT.has(solution.slug) && (
                                <a href="/tour/apartment-model" className={linkArrow} target="_blank" rel="noopener">
                                    {t.solutionPage.conceptCta}
                                    <ArrowIcon />
                                </a>
                            )}
                        </div>
                    </div>
                </TwoCol>
            </Section>

            <ProcessSection locale={locale} id="workflow" title={t.solutionPage.workflowTitle} />

            <Section aria-labelledby="faq-heading">
                <Split title={t.solutionPage.faqTitle} id="faq-heading">
                    <Faq items={p.faqs} />
                </Split>
            </Section>

            <Section tone="paper2" tight aria-labelledby="related-heading">
                <Container>
                    <Eyebrow as="h2" id="related-heading">
                        {t.solutionPage.related}
                    </Eyebrow>
                    <div className="grid grid-cols-3 gap-5 max-860:grid-cols-1">
                        {related.map((r) => (
                            <Link
                                key={r.slug}
                                href={href(locale, `/solutions/${r.slug}`)}
                                className="flex flex-col gap-2.5 border border-line bg-surface p-6 transition-colors duration-250 hover:border-ink"
                            >
                                <span className="text-[13px] text-bronze-deep">{r.index}</span>
                                <strong className="text-[18px]/[1.35] font-semibold">{r.title}</strong>
                                <ArrowIcon />
                            </Link>
                        ))}
                    </div>
                </Container>
            </Section>

            <CtaBand locale={locale} title={p.ctaTitle} text={p.ctaText} />
        </>
    )
}
