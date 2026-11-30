import fs from 'node:fs'
import path from 'node:path'

import Image, { type StaticImageData } from 'next/image'

import { absolute, href, type Locale } from '@/lib/i18n'

import { ArrowIcon } from './Icons'
import { IMAGES } from './images'
import apartmentModelImg from './portfolio/apartment-model.webp'
import apartmentsImg from './portfolio/apartments.webp'
import bedroomImg from './portfolio/bedroom.webp'
import duplexImg from './portfolio/duplex.webp'
import { CtaBand, JsonLd, SectionHead } from './Sections'

/**
 * /portfolio: tours people can open now. The 3D tours are demonstrations made from CC BY 4.0 Sketchfab
 * models (each card credits its author, as the licence requires); the 360° tours were captured on site.
 * A tour shows only when its files exist under public/tours/<slug>, so a tour that is not imported yet
 * never becomes a broken link.
 */

type L = Record<Locale, string>
type Tour = { slug: string; img: StaticImageData; name: L; model?: { title: string; author: string; url: string } }

const TOURS_3D: Tour[] = [
    {
        slug: 'apartment-model',
        img: apartmentModelImg,
        name: { en: 'Apartment with a living room and open kitchen', ar: 'شقة بريسبشن ومطبخ مفتوح' },
        model: { title: 'Appartement', author: 'SrMonteiro', url: 'https://sketchfab.com/3d-models/appartement-6a7a5fe208344b2e8123a88923dbd5b3' },
    },
    {
        slug: 'duplex',
        img: duplexImg,
        name: { en: 'Duplex with a double-height living room', ar: 'دوبلكس بريسبشن دبل هايت' },
        model: { title: 'Duplex', author: 'SrMonteiro', url: 'https://sketchfab.com/3d-models/duplex-70ab4f4164b54afbad87f174f8b285c1' },
    },
    {
        slug: 'apartments',
        img: apartmentsImg,
        name: { en: 'Compact apartment', ar: 'شقة صغيرة' },
        model: { title: 'Apartments', author: 'SrMonteiro', url: 'https://sketchfab.com/3d-models/apartments-6b81c0e9b2b34f9f892670a673f254db' },
    },
    {
        slug: 'bedroom',
        img: bedroomImg,
        name: { en: 'Master bedroom', ar: 'غرفة نوم ماستر' },
        model: { title: 'Bedroom', author: 'Kiem Truong', url: 'https://sketchfab.com/3d-models/bedroom-9918cac4e57640f0bd149fc3f614b505' },
    },
]

const TOURS_360: Tour[] = [
    { slug: 'the-circle', img: IMAGES.circleOffice, name: { en: 'The Circle, Alexandria', ar: 'ذا سيركل، إسكندرية' } },
    { slug: 'shaghof', img: IMAGES.shaghofWindow, name: { en: 'Shaghof, Alexandria', ar: 'شغوف، إسكندرية' } },
]

const COPY = {
    en: {
        title: 'Tours you can try right now.',
        lead: 'Open any tour and move through it yourself on your phone, laptop or VR headset. This is what your units will look like.',
        t3d: '3D tours made from models',
        t3dText: 'Made from ready 3D models, the same way we work with developers: no shoot and no model building.',
        honesty: 'These are demonstrations made from open 3D models, not client projects. Each model\'s author is credited under its tour.',
        t360: '360° tours captured on site',
        t360Text: 'Real places in Alexandria that we captured and published as tours.',
        open: 'Open the tour',
        tag3d: '3D from a model',
        tag360: '360° on site',
        places: (n: number) => `${n} viewpoints inside the tour`,
        credit: 'Model',
    },
    ar: {
        title: 'جولات تقدر تجرّبها دلوقتي.',
        lead: 'افتح أي جولة واتحرك جواها بنفسك من الموبايل أو اللاب أو نظارة VR. ده نفس الشكل اللي هتاخده وحداتك.',
        t3d: 'جولات 3D من موديلات',
        t3dText: 'اتعملت من موديلات 3D جاهزة بنفس طريقة شغلنا مع المطورين: من غير تصوير ومن غير ما نبني موديل.',
        honesty: 'دي نماذج توضيحية من موديلات 3D مفتوحة، مش مشاريع عملاء. صاحب كل موديل مكتوب تحت الجولة بتاعته.',
        t360: 'جولات 360° صورناها على الطبيعة',
        t360Text: 'أماكن حقيقية في إسكندرية صورناها ونشرناها كجولات.',
        open: 'افتح الجولة',
        tag3d: '3D من موديل',
        tag360: '360° على الطبيعة',
        places: (n: number) => `${n} مكان جوه الجولة`,
        credit: 'الموديل',
    },
}

/** Number of viewpoints, or null when the tour is not on this site yet. */
function tourSize(slug: string): number | null {
    const file = path.join(process.cwd(), 'public', 'tours', slug, 'tour.json')
    if (!fs.existsSync(file)) return null
    try {
        const t = JSON.parse(fs.readFileSync(file, 'utf8')) as { sweeps?: unknown[] }
        return Array.isArray(t.sweeps) ? t.sweeps.length : 0
    } catch {
        return 0
    }
}

function Cards({ tours, tag, locale }: { tours: Tour[]; tag: string; locale: Locale }) {
    const c = COPY[locale]
    const live = tours.map((t) => ({ ...t, size: tourSize(t.slug) })).filter((t) => t.size !== null)
    return (
        <div className="product-grid">
            {live.map((t) => (
                <article key={t.slug} className="product-card">
                    <a href={`/tour/${t.slug}`} className="product-card__media" target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
                        <Image src={t.img} alt="" sizes="(max-width: 860px) 100vw, 620px" />
                        <span className="product-card__tag">{tag}</span>
                    </a>
                    <div className="product-card__body">
                        {/* <h3 className="h3">{t.name[locale]}</h3>
                        {t.size ? <p>{c.places(t.size)}</p> : null}
                        {t.model && (
                            <p className="portfolio-credit">
                                {c.credit}:{' '}
                                <a href={t.model.url} target="_blank" rel="noopener noreferrer">
                                    «{t.model.title}»
                                </a>{' '}
                                {t.model.author} · CC BY 4.0
                            </p>
                        )} */}
                        <a href={`/tour/${t.slug}`} className="btn btn--dark product-card__cta" target="_blank" rel="noopener">
                            {c.open}
                            <ArrowIcon />
                        </a>
                    </div>
                </article>
            ))}
        </div>
    )
}

export const portfolioCopy = (locale: Locale) => COPY[locale]

export default function PortfolioDemos({ locale }: { locale: Locale }) {
    const c = COPY[locale]
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: c.title,
        url: absolute(href(locale, '/portfolio')),
    }
    return (
        <>
            <JsonLd data={schema} />
            <section className="hero" aria-labelledby="portfolio-heading">
                <div className="wrap">
                    <h1 id="portfolio-heading" className="display">
                        {c.title}
                    </h1>
                    <p className="lead portfolio-lead">{c.lead}</p>
                </div>
            </section>

            <section className="section" aria-labelledby="p3d-heading">
                <div className="wrap">
                    <SectionHead title={c.t3d} lead={c.t3dText} id="p3d-heading" />
                    <Cards tours={TOURS_3D} tag={c.tag3d} locale={locale} />
                    <p className="vr-note">{c.honesty}</p>
                </div>
            </section>

            <section className="section section--paper2" aria-labelledby="p360-heading">
                <div className="wrap">
                    <SectionHead title={c.t360} lead={c.t360Text} id="p360-heading" />
                    <Cards tours={TOURS_360} tag={c.tag360} locale={locale} />
                </div>
            </section>

            <CtaBand locale={locale} />
        </>
    )
}

/**
 * Home page strip: every tour that is live on this site, 3D first, as one horizontal row that
 * scrolls sideways. Same data and the same "only if imported" rule as the portfolio page.
 */
export function PortfolioStrip({ locale }: { locale: Locale }) {
    const c = COPY[locale]
    const items = [
        ...TOURS_3D.map((t) => ({ ...t, tag: c.tag3d })),
        ...TOURS_360.map((t) => ({ ...t, tag: c.tag360 })),
    ].filter((t) => tourSize(t.slug) !== null)
    return (
        <ul className="work-strip">
            {items.map((t) => (
                <li key={t.slug}>
                    <a href={`/tour/${t.slug}`} target="_blank" rel="noopener" className="work-strip__card">
                        <Image src={t.img} alt="" fill unoptimized className="work-strip__img" />
                        <span className="work-strip__tag">{t.tag}</span>
                        <span className="work-strip__name">
                            {t.name[locale]}
                            <ArrowIcon />
                        </span>
                    </a>
                </li>
            ))}
        </ul>
    )
}
