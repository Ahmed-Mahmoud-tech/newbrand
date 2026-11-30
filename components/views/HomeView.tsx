import Image from 'next/image'
import Link from 'next/link'

import { dict, solutionPath } from '@/lib/content'
import { absolute, href, type Locale } from '@/lib/i18n'
import { BRAND, EMAIL, SAME_AS, SITE_URL, TELEPHONE, whatsappLink } from '@/lib/site'

import LiveTour from './LiveTour'
import PanoHero from './PanoHero'
import { PortfolioStrip } from './PortfolioDemos'
import ScrollReveal from './ScrollReveal'
import apartmentModelImg from './portfolio/apartment-model.webp'
import { IMAGES } from './images'
import { ArrowIcon, WhatsAppIcon } from './Icons'
import { Checklist, Faq, faqSchema, JsonLd, SectionHead } from './Sections'

/**
 * Home page for real-estate developers (Nov 2026 direction): example tour video first, the live demo link
 * right under it, the two products, what is inside a tour, how it works, brokers, FAQ, booking.
 * Prices are not public: they are sent as a PDF after a call.
 * The video files live in public/videos/apartment-model/ (hero.mp4, hero.webm, poster.webp).
 */

const DEMO_TOUR = '/tour/apartment-model'
const SAMPLE_360 = '/tour/shaghof'
/** One viewpoint of the demo tour, shown live behind the hero headline. */
const HERO_SWEEP = '/tours/apartment-model/sweeps/s_03'
const VIDEO = {
    mp4: '/videos/apartment-model/hero.mp4',
    webm: '/videos/apartment-model/hero.webm',
    poster: '/videos/apartment-model/poster.webp',
}

type Item = { title: string; text: string }
type Copy = {
    hero: { eyebrow: string; title: string; lead: string; primary: string; secondary: string; hint: string; live: string; facts: { n: string; t: string }[] }
    ticker: string[]
    workTitle: string
    workLead: string
    workAll: string
    video: { label: string; play: string; pause: string; caption: string; tryTitle: string; tryText: string; tryLink: string; start: string; full: string; frame: string }
    productsTitle: string
    productsLead: string
    products: (Item & { tag: string; points: string[]; link: string; path: string })[]
    vrNote: string
    benefitsTitle: string
    benefits: Item[]
    insideTitle: string
    insideCaption: string
    insideLead: string
    inside: string[]
    processTitle: string
    process3dTitle: string
    process3d: Item[]
    process360Title: string
    process360: Item[]
    brokersTitle: string
    brokersText: string
    brokersCta: string
    faqTitle: string
    faqs: { q: string; a: string }[]
    finalTitle: string
    finalText: string
    finalPrimary: string
    finalWhatsapp: string
    whatsappText: string
}

const COPY: Record<Locale, Copy> = {
    en: {
        hero: {
            eyebrow: 'Interactive tours for real-estate developers',
            title: 'Sell properties before site visits.',
            lead: 'Let buyers walk through your units online: 3D walkthroughs from your existing model for off-plan units, 360° tours for ready ones. VR included.',
            primary: 'Book a Free Demo',
            secondary: 'Try the Live Tour',
            hint: 'Drag to look around',
            live: 'A real 3D tour made from a model, not a video',
            facts: [
                { n: '3', t: 'working days to deliver a 3D tour' },
                { n: '0', t: 'apps for the buyer to install' },
                { n: 'VR', t: 'included at no extra cost' },
            ],
        },
        ticker: ['Free walking', 'Dollhouse', 'Measuring tool', 'Pop-ups with prices & details', 'WhatsApp & social media buttons', 'VR headsets', 'Website embed (iframe)', 'QR code', 'Private stats page'],
        workTitle: 'Tours you can open now.',
        workLead: 'Every card opens a live tour in a new tab.',
        workAll: 'See all our work',
        video: {
            label: 'Preview of a GateVerse 3D tour of an apartment that is not built yet',
            play: 'Play the tour preview',
            pause: 'Pause the tour preview',
            caption: 'See how buyers explore a unit before visiting it.',
            tryTitle: 'Want to explore it yourself?',
            tryText: 'This apartment is not built: it is a 3D walkthrough made from its model. Walk the rooms, open the pop-ups, measure the spaces.',
            tryLink: 'Try the interactive 3D tour',
            start: 'Start the tour here',
            full: 'Open full screen',
            frame: 'Interactive 3D tour of an apartment that is not built yet',
        },
        productsTitle: 'Two products, one goal.',
        productsLead: 'Buyers who understand the unit before they visit.',
        products: [
            {
                tag: 'For off-plan units',
                title: '3D walkthrough from your model',
                text: 'We turn the 3D model your architects already have into a tour buyers can walk through. We do not build models: the model needs its materials and furniture.',
                points: ['Walk freely between the rooms', 'Dollhouse view and measuring tool', 'Delivered within 3 working days of receiving the images'],
                link: 'Try the 3D demo',
                path: DEMO_TOUR,
            },
            {
                tag: 'For ready units, show apartments and sales centres',
                title: '360° tour on site',
                text: 'We capture the real space and turn it into a tour buyers explore from their phone, laptop or VR headset.',
                points: ['Show apartments and sales centres', 'Delivered units for resale or rent', 'Alexandria, other cities by arrangement'],
                link: 'See a 360° example',
                path: SAMPLE_360,
            },
        ],
        vrNote: 'VR is included free in both: the same tour works on a VR headset.',
        benefitsTitle: 'Why sales teams use it',
        benefits: [
            { title: 'Visits that close', text: 'Buyers who already walked the unit online come to the site with clear questions.' },
            { title: 'Buyers in other cities', text: 'Egyptians abroad and buyers in other governorates see the unit without travelling.' },
            { title: 'Answers inside the tour', text: 'Pop-ups show unit details, prices, a video or a lead form where the buyer is looking.' },
            { title: 'Straight to your team', text: 'WhatsApp and social buttons inside the tour reach your sales team in one tap.' },
        ],
        insideTitle: "What's inside every tour",
        insideLead: 'One link for your website, campaigns, WhatsApp and the sales office.',
        insideCaption: 'From the demo tour: the map, the list of locations, dollhouse and measuring.',
        inside: [
            'Free walking and a list of locations',
            'Dollhouse view of the whole unit',
            'Measuring tool',
            'Pop-ups with details, prices, video or a lead form',
            'WhatsApp and social media buttons',
            'Works on mobile, laptop and VR headsets',
            'Embed it on your own website (iframe), share it by link or QR',
            'A private stats page: views, contact-button clicks and pop-up opens',
        ],
        processTitle: 'How it works',
        process3dTitle: '3D walkthrough',
        process3d: [
            { title: 'Short online meeting', text: 'We agree the tour points with the person who owns your 3D model.' },
            { title: 'We send a ready script', text: 'Your 3D person uses it to export the images from the model.' },
            { title: 'We build the tour', text: 'Pop-ups, WhatsApp buttons and your branding.' },
            { title: 'Delivery in 3 working days', text: 'You review it, then get the final link, iframe code and QR.' },
        ],
        process360Title: '360° tour',
        process360: [
            { title: 'Book a shoot day', text: 'The unit should be clean and ready on the day.' },
            { title: 'We capture on site', text: 'Every room and the views, in one visit.' },
            { title: 'Your tour goes live', text: 'With pop-ups and buttons, on a link, iframe and QR.' },
        ],
        brokersTitle: 'Broker or real-estate marketing company?',
        brokersText: '360° tours for your ready listings, with monthly hosting: when a unit sells, swap it for a new one.',
        brokersCta: 'Talk to us on WhatsApp',
        faqTitle: 'Common questions',
        faqs: [
            { q: 'Do you build the 3D model?', a: "No. We work from the model your architects already have. It needs its materials and furniture; we don't create or edit models." },
            { q: 'What do you need from us?', a: 'A short online meeting with your 3D person. We agree the points together and send a script that exports the images from the model.' },
            { q: 'How long does it take?', a: 'A 3D tour is delivered within 3 working days of receiving the images. A 360° shoot is scheduled with you.' },
            { q: 'Does VR cost extra?', a: 'No. Every tour works on VR headsets, phones and laptops at no extra cost.' },
            { q: 'Can we put the tour on our website?', a: 'Yes. You get a link, an iframe code for your website and a QR code.' },
            { q: 'How much does it cost?', a: 'It depends on the service and the number of unit types. After a short call we send you a PDF with the packages.' },
        ],
        finalTitle: 'Show your next unit before it is built.',
        finalText: 'Book a short call and we will walk you through the tour with your project in mind.',
        finalPrimary: 'Book a Free Demo',
        finalWhatsapp: 'WhatsApp us',
        whatsappText: "Hi GateVerse, I'm interested in interactive tours for my development.",
    },
    ar: {
        hero: {
            eyebrow: 'جولات تفاعلية للمطورين العقاريين',
            title: 'بيع وحداتك قبل المعاينة.',
            lead: 'خلّي العميل يدخل الوحدة ويتحرك جواها أونلاين: جولة 3D من موديل مشروعك للوحدات اللي لسه متبنتش، وجولة 360° للوحدات الجاهزة. والـ VR داخل في السعر.',
            primary: 'احجز ديمو مجاني',
            secondary: 'جرّب الجولة بنفسك',
            hint: 'اسحب وبصّ حواليك',
            live: 'دي جولة 3D حقيقية من موديل، مش فيديو',
            facts: [
                { n: '3', t: 'أيام عمل وتستلم جولة الـ 3D' },
                { n: '0', t: 'تطبيقات العميل محتاج ينزّلها' },
                { n: 'VR', t: 'داخل في السعر من غير زيادة' },
            ],
        },
        ticker: ['مشي حر بين الغرف', 'Dollhouse', 'أداة قياس', 'بوب أب بالأسعار والتفاصيل', "زراير واتساب وسوشيال ميديا", 'نظارات VR', 'تتحط في موقعك (iframe)', 'كود QR', 'صفحة إحصائيات خاصة'],
        workTitle: 'جولات تقدر تفتحها دلوقتي.',
        workLead: 'كل كارت بيفتح جولة شغالة في تابة جديدة.',
        workAll: 'شوف كل أعمالنا',
        video: {
            label: 'فيديو من جولة 3D من GateVerse لشقة لسه متبنتش',
            play: 'شغّل فيديو الجولة',
            pause: 'وقّف فيديو الجولة',
            caption: 'شوف إزاي العميل يقدر يعاين وحدتك قبل ما يزور المشروع.',
            tryTitle: 'عايز تجرّبها بنفسك؟',
            tryText: 'الشقة دي لسه متبنتش: دي جولة 3D اتعملت من الموديل بتاعها. اتحرك بين الغرف، افتح البوب أب، وقيس المساحات.',
            tryLink: 'جرّب الجولة 3D',
            start: 'ابدأ الجولة هنا',
            full: 'افتحها في صفحة كاملة',
            frame: 'جولة 3D تفاعلية لشقة لسه متبنتش',
        },
        productsTitle: 'خدمتين، وهدف واحد.',
        productsLead: 'عميل فاهم الوحدة قبل ما ييجي يعاين.',
        products: [
            {
                tag: 'للوحدات اللي لسه متبنتش',
                title: 'جولة 3D من موديل مشروعك',
                text: 'بنحوّل الموديل الـ 3D اللي عند المعماري بتاعك لجولة يمشي فيها العميل. إحنا مش بنعمل موديلات: الموديل لازم يكون بالخامات والفرش.',
                points: ['مشي حر بين الغرف', 'Dollhouse وأداة قياس', 'التسليم خلال 3 أيام عمل من استلام الصور'],
                link: 'جرّب ديمو الـ 3D',
                path: DEMO_TOUR,
            },
            {
                tag: 'للوحدات الجاهزة والشقق النموذج ومراكز البيع',
                title: 'جولة 360° على الطبيعة',
                text: 'بنصوّر المكان الحقيقي ونحوّله لجولة يستكشفها العميل من الموبايل أو اللاب أو نظارة VR.',
                points: ['الشقق النموذج ومراكز البيع', 'الوحدات المتسلمة للبيع أو الإيجار', 'إسكندرية، وباقي المحافظات بالاتفاق'],
                link: 'شوف مثال 360°',
                path: SAMPLE_360,
            },
        ],
        vrNote: 'الـ VR داخل في الخدمتين من غير أي تكلفة زيادة: نفس الجولة تشتغل على نظارة VR.',
        benefitsTitle: 'ليه فرق المبيعات بتستخدمها',
        benefits: [
            { title: 'معاينات بتقفل', text: 'العميل اللي لف في الوحدة أونلاين بييجي الموقع وأسئلته واضحة.' },
            { title: 'عملاء في محافظات تانية', text: 'المصريين بره والعملاء في محافظات تانية يشوفوا الوحدة من غير سفر.' },
            { title: 'الإجابة جوه الجولة', text: 'بوب أب بتفاصيل الوحدة والأسعار أو فيديو أو فورم، في المكان اللي العميل بيبص عليه.' },
            { title: 'على فريق المبيعات على طول', text: 'زراير واتساب وسوشيال جوه الجولة توصّل العميل لفريقك بضغطة.' },
        ],
        insideTitle: 'جوه كل جولة',
        insideLead: 'لينك واحد لموقعك وحملاتك وواتساب ومكتب المبيعات.',
        insideCaption: 'لقطة من جولة الديمو: الخريطة، وقايمة الأماكن، والـ Dollhouse، والقياس.',
        inside: [
            'مشي حر وقايمة بأماكن الوحدة',
            'Dollhouse للوحدة كلها',
            'أداة قياس المسافات',
            'بوب أب بالتفاصيل والأسعار أو فيديو أو فورم',
            'زراير واتساب وسوشيال ميديا',
            'تشتغل على الموبايل واللاب ونظارات VR',
            'تتحط في موقعك (iframe) وتتبعت بلينك أو QR',
            'صفحة إحصائيات خاصة بيك: المشاهدات وضغطات التواصل والبوب أب اللي اتفتح',
        ],
        processTitle: 'إزاي بنشتغل',
        process3dTitle: 'جولة 3D',
        process3d: [
            { title: 'اجتماع أونلاين قصير', text: 'نحدد أماكن الجولة مع مسؤول الـ 3D عندكم.' },
            { title: 'بنبعت سكريبت جاهز', text: 'مسؤول الـ 3D يطلّع بيه الصور من الموديل.' },
            { title: 'بنبني الجولة', text: 'البوب أب وزراير الواتساب وهوية مشروعك.' },
            { title: 'التسليم خلال 3 أيام عمل', text: 'تراجعوها، وبعدها اللينك النهائي وكود الـ iframe والـ QR.' },
        ],
        process360Title: 'جولة 360°',
        process360: [
            { title: 'نحدد يوم التصوير', text: 'الوحدة تكون نضيفة وجاهزة في اليوم ده.' },
            { title: 'بنصوّر على الطبيعة', text: 'كل الغرف والفيوهات في زيارة واحدة.' },
            { title: 'الجولة تشتغل', text: 'بالبوب أب والزراير، على لينك و iframe و QR.' },
        ],
        brokersTitle: 'شركة سمسرة أو تسويق عقاري؟',
        brokersText: 'جولات 360° لوحداتك الجاهزة، مع استضافة شهرية: لما وحدة تتباع، تبدّلها بوحدة جديدة.',
        brokersCta: 'كلمنا واتساب',
        faqTitle: 'أسئلة بتتسأل كتير',
        faqs: [
            { q: 'إنتوا بتعملوا الموديل الـ 3D؟', a: 'لا. بنشتغل من الموديل اللي عند المعماري بتاعك، ولازم يكون بالخامات والفرش. إحنا مش بنعمل ولا بنعدّل موديلات.' },
            { q: 'محتاجين مننا إيه؟', a: 'اجتماع أونلاين قصير مع مسؤول الـ 3D عندكم. بنحدد النقط سوا، ونبعتله سكريبت يطلّع بيه الصور من الموديل.' },
            { q: 'بتاخد وقت قد إيه؟', a: 'جولة الـ 3D بتتسلم خلال 3 أيام عمل من استلام الصور. وتصوير الـ 360° بنحدد ميعاده معاكم.' },
            { q: 'الـ VR بفلوس زيادة؟', a: 'لا. كل جولة بتشتغل على نظارات VR والموبايل واللاب من غير أي تكلفة زيادة.' },
            { q: 'ينفع نحط الجولة على موقعنا؟', a: 'أيوه. بتاخدوا لينك وكود iframe لموقعكم وكود QR.' },
            { q: 'التكلفة كام؟', a: 'بتفرق حسب الخدمة وعدد أنواع الوحدات. بعد مكالمة قصيرة بنبعتلكم ملف PDF فيه الباكدجات.' },
        ],
        finalTitle: 'اعرض للعميل وحدتك الجاية قبل ما تتبني.',
        finalText: 'احجز مكالمة قصيرة، ونوريك الجولة على حسب مشروعك.',
        finalPrimary: 'احجز ديمو مجاني',
        finalWhatsapp: 'كلمنا واتساب',
        whatsappText: 'أهلاً GateVerse، مهتم بالجولات التفاعلية لمشروعي.',
    },
}

export default function HomeView({ locale }: { locale: Locale }) {
    const t = dict(locale)
    const c = COPY[locale]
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
        <div className="home-cine">
            <ScrollReveal />
            <JsonLd data={serviceSchema} />
            <JsonLd data={faqSchema(c.faqs)} />

            {/* ── Hero: the tour video full-bleed behind the headline ── */}
            <section className="cine-hero" aria-labelledby="hero-heading">
                <Image src={apartmentModelImg} alt="" fill priority sizes="100vw" className="cine-hero__poster" />
                <PanoHero sweep={HERO_SWEEP} startYaw={-1.75} hint={c.hero.hint} />
                <div className="cine-hero__shade" aria-hidden="true" />
                <div className="wrap cine-hero__content">
                    <p className="cine-hero__live">
                        <span aria-hidden="true" />
                        {c.hero.live}
                    </p>
                    <h1 id="hero-heading" className="display">
                        {c.hero.title}
                    </h1>
                    <p className="lead">{c.hero.lead}</p>
                    <div className="btn-row">
                        <Link href={demoHref} className="btn btn--primary">
                            {c.hero.primary}
                            <ArrowIcon />
                        </Link>
                        <a href="#try" className="btn btn--ghost-light">
                            {c.hero.secondary}
                        </a>
                    </div>
                    <dl className="cine-facts">
                        {c.hero.facts.map((f) => (
                            <div key={f.t}>
                                <dt>{f.n}</dt>
                                <dd>{f.t}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* ── What is inside a tour, as a moving line ── */}
            <div className="ticker" aria-label={c.insideTitle}>
                <div className="ticker__track">
                    {[0, 1].map((k) => (
                        <ul key={k} aria-hidden={k === 1 ? true : undefined}>
                            {c.ticker.map((t) => (
                                <li key={t}>{t}</li>
                            ))}
                        </ul>
                    ))}
                </div>
            </div>

            {/* ── The live tour, playable on the page ── */}
            <section id="try" className="section cine-try" aria-labelledby="try-heading">
                <div className="wrap">
                    <div className="cine-try__head">
                        <h2 id="try-heading" className="h2">
                            {c.video.tryTitle}
                        </h2>
                        <p className="lead">{c.video.tryText}</p>
                    </div>
                    <LiveTour src={DEMO_TOUR} poster={VIDEO.poster} start={c.video.start} title={c.video.frame} />
                    <p className="cine-try__full">
                        <a href={DEMO_TOUR} target="_blank" rel="noopener">
                            {c.video.full} ↗
                        </a>
                    </p>
                </div>
            </section>

            {/* ── The two products: equal tiles, the photo fills each one ── */}
            <section id="solutions" className="section" aria-labelledby="products-heading">
                <div className="wrap">
                    <SectionHead title={c.productsTitle} lead={c.productsLead} id="products-heading" />
                    <div className="ptile-grid">
                        {c.products.map((p, i) => (
                            <article key={p.title} className="ptile">
                                <Image src={i === 0 ? apartmentModelImg : IMAGES.circleOffice} alt="" fill sizes="(max-width: 860px) 100vw, 50vw" className="ptile__img" />
                                <div className="ptile__body">
                                    <span className="ptile__tag">{p.tag}</span>
                                    <h3 className="h3">{p.title}</h3>
                                    <p>{p.text}</p>
                                    <ul className="ptile__points">
                                        {p.points.map((pt) => (
                                            <li key={pt}>{pt}</li>
                                        ))}
                                    </ul>
                                    <a href={p.path} className="btn btn--primary ptile__cta" target="_blank" rel="noopener">
                                        {p.link}
                                        <ArrowIcon />
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>
                    {/* <p className="vr-note">{c.vrNote}</p> */}
                </div>
            </section>

            {/* ── Live work, sideways ── */}
            <section className="section section--alt" aria-labelledby="work-heading">
                <div className="wrap">
                    <div className="work-head">
                        <SectionHead title={c.workTitle} lead={""} id="work-heading" />
                        {/* <SectionHead title={c.workTitle} lead={c.workLead} id="work-heading" /> */}
                        <Link href={href(locale, '/portfolio')} className="btn btn--ghost-light">
                            {c.workAll}
                            <ArrowIcon />
                        </Link>
                    </div>
                </div>
                <PortfolioStrip locale={locale} />
            </section>

            {/* ── Sales benefits ── */}
            <section className="section section--dark" aria-labelledby="benefits-heading">
                <div className="wrap">
                    <SectionHead title={c.benefitsTitle} id="benefits-heading" />
                    <ul className="items items--4">
                        {c.benefits.map((b) => (
                            <li key={b.title} className="item item--accent">
                                <h3>{b.title}</h3>
                                <p>{b.text}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ── Inside every tour: the list beside a real frame of the demo ── */}
            <section className="section" aria-labelledby="inside-heading">
                <div className="wrap inside-grid">
                    <div>
                        <h2 id="inside-heading" className="h2">
                            {c.insideTitle}
                        </h2>
                        <p className="lead">{c.insideLead}</p>
                        <Checklist items={c.inside} />
                    </div>
                    <figure className="inside-shot">
                        <Image src={VIDEO.poster} alt={c.insideCaption} width={1280} height={720} sizes="(max-width: 860px) 100vw, 640px" />
                        <figcaption>{c.insideCaption}</figcaption>
                    </figure>
                </div>
            </section>

            {/* ── How it works ── */}
            <section id="process" className="section section--alt" aria-labelledby="process-heading">
                <div className="wrap">
                    <SectionHead title={c.processTitle} id="process-heading" />
                    <h3 className="h3 process-sub">{c.process3dTitle}</h3>
                    <ul className="items items--4">
                        {c.process3d.map((s, i) => (
                            <li key={s.title} className="item">
                                <span className="item__n">{String(i + 1).padStart(2, '0')}</span>
                                <h3>{s.title}</h3>
                                <p>{s.text}</p>
                            </li>
                        ))}
                    </ul>
                    <h3 className="h3 process-sub">{c.process360Title}</h3>
                    <ul className="items">
                        {c.process360.map((s, i) => (
                            <li key={s.title} className="item">
                                <span className="item__n">{String(i + 1).padStart(2, '0')}</span>
                                <h3>{s.title}</h3>
                                <p>{s.text}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ── Brokers (secondary audience) ── */}
            <section className="section section--tight" aria-labelledby="brokers-heading">
                <div className="wrap note-band">
                    <div>
                        <h2 id="brokers-heading" className="h2">
                            {c.brokersTitle}
                        </h2>
                        <p className="lead">{c.brokersText}</p>
                    </div>
                    <div className="note-band__actions">
                        <a href={whatsappLink(c.whatsappText)} className="btn btn--primary" target="_blank" rel="noopener noreferrer">
                            <WhatsAppIcon />
                            {c.brokersCta}
                        </a>
                    </div>
                </div>
            </section>

            {/* ── FAQ ── */}
            <section id="faq" className="section" aria-labelledby="faq-heading">
                <div className="wrap split">
                    <div className="split__sticky">
                        <h2 id="faq-heading" className="h2">
                            {c.faqTitle}
                        </h2>
                    </div>
                    <Faq items={c.faqs} />
                </div>
            </section>

            {/* ── Final booking ── */}
            <section className="section section--dark" aria-labelledby="final-heading">
                <div className="wrap note-band">
                    <div>
                        <h2 id="final-heading" className="h2">
                            {c.finalTitle}
                        </h2>
                        <p className="lead">{c.finalText}</p>
                    </div>
                    <div className="note-band__actions">
                        <Link href={demoHref} className="btn btn--primary">
                            {c.finalPrimary}
                            <ArrowIcon />
                        </Link>
                        <a href={whatsappLink(c.whatsappText)} className="btn btn--ghost-light" target="_blank" rel="noopener noreferrer">
                            <WhatsAppIcon />
                            {c.finalWhatsapp}
                        </a>
                    </div>
                </div>
            </section>
        </div>
    )
}
