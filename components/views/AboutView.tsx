import { CtaBand, Item, ItemGrid, PageHero, Prose, SectionHead, TwoCol } from '@/components/sections/Sections'
import { Container, Eyebrow, Heading, Section } from '@/components/ui/primitives'
import { dict } from '@/lib/content'
import type { Locale } from '@/lib/i18n'

/* ── /about ── */
export function AboutView({ locale }: { locale: Locale }) {
    const t = dict(locale)
    const a = t.aboutPage
    return (
        <>
            <PageHero locale={locale} eyebrow={a.eyebrow} title={a.title} lead={a.intro[0]} trail={[{ name: a.eyebrow, path: '/about' }]} />

            <Section aria-labelledby="about-heading">
                <TwoCol>
                    <div>
                        <Eyebrow>{t.positioning.eyebrow}</Eyebrow>
                        <Heading id="about-heading" size="h2">
                            {t.positioning.title}
                        </Heading>
                    </div>
                    <Prose>
                        {a.intro.slice(1).map((p) => (
                            <p key={p.slice(0, 24)}>{p}</p>
                        ))}
                        <p>{t.why.lead}</p>
                    </Prose>
                </TwoCol>
            </Section>

            <Section tone="paper2" aria-labelledby="principles-heading">
                <Container>
                    <SectionHead title={a.principlesTitle} id="principles-heading" />
                    <ItemGrid cols={4}>
                        {a.principles.map((p, i) => (
                            <Item key={p.title} n={String(i + 1).padStart(2, '0')} title={p.title} text={p.text} />
                        ))}
                    </ItemGrid>
                </Container>
            </Section>

            <CtaBand locale={locale} />
        </>
    )
}
