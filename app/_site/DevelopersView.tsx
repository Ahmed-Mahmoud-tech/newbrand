import Link from 'next/link'

import { absolute, href, type Locale } from '@/lib/i18n'
import { SITE_URL, whatsappLink } from '@/lib/site'

import ExperienceViewer from './ExperienceViewer'
import { ArrowIcon, WhatsAppIcon } from './Icons'
import { IMAGES } from './images'
import { viewerProps } from './projects'
import { Breadcrumb, Checklist, CtaBand, Faq, faqSchema, JsonLd, SectionHead } from './Sections'

/** Landing page for real-estate developers' marketing and sales teams (/developers, /ar/developers). */

type Item = { title: string; text: string }
type Copy = {
    metaTitle: string
    metaDescription: string
    breadcrumb: string
    eyebrow: string
    heroTitle: string
    heroLead: string
    primaryCta: string
    whatsappCta: string
    whatsappText: string
    viewerNote: string
    productsTitle: string
    products: (Item & { points: string[]; link: { label: string; path: string } })[]
    salesTitle: string
    salesLead: string
    sales: Item[]
    insideTitle: string
    inside: string[]
    needTitle: string
    need: string[]
    stepsTitle: string
    steps: Item[]
    faqTitle: string
    faqs: { q: string; a: string }[]
    ctaTitle: string
    ctaText: string
}

const COPY: Record<Locale, Copy> = {
    en: {
        metaTitle: 'For Real Estate Developers — 3D Walkthroughs & 360° Tours',
        metaDescription:
            'Let buyers walk through units before they are built. Interactive 3D walkthroughs from your project models and on-site 360° tours for ready units, with unit details, pricing pop-ups and WhatsApp built in.',
        breadcrumb: 'For developers',
        eyebrow: 'For developers · marketing & sales teams',
        heroTitle: 'Let buyers walk through the unit before it is built.',
        heroLead:
            'We turn your project models into an interactive 3D walkthrough your sales team can send as a link. Buyers explore the unit on their phone, laptop or a VR headset, open unit details and pricing inside the tour, and reach your sales team on WhatsApp in one tap.',
        primaryCta: 'Request a proposal',
        whatsappCta: 'Book a 5-minute demo',
        whatsappText: 'Hello Gateverse, I work with a real estate developer and would like a 5-minute demo of the 3D walkthrough.',
        viewerNote: 'Live concept demo built from a 3D model — open it and walk around.',
        productsTitle: 'Two ways to show your project',
        products: [
            {
                title: '3D walkthrough for off-plan units',
                text: 'Built from your SketchUp, Revit or 3ds Max models. Ideal for launches and units that are not built yet.',
                points: ['Walk inside the unit, room by room', 'Floor-plan map and location list', 'Dollhouse and measuring tools', 'Works on mobile, laptop and VR'],
                link: { label: 'Open the concept apartment', path: '/tour/apartment-model' },
            },
            {
                title: '360° tours for ready units',
                text: 'Captured on site for show units, finished apartments, clubhouses and sales centers. Based in Alexandria; other cities by arrangement.',
                points: ['Real photography of the finished space', 'Hotspots on key finishes and views', 'Ready to share on social and WhatsApp', 'Quick turnaround per unit'],
                link: { label: 'See a live 360° tour', path: '/tour/shaghof' },
            },
        ],
        salesTitle: 'Built for the sales conversation',
        salesLead: 'A tour is only useful if it helps your team answer questions and move buyers to the next step.',
        sales: [
            { title: 'Explain the space without a site visit', text: 'Buyers see layouts, proportions and finishes themselves instead of piecing them together from renders and floor plans.' },
            { title: 'Unit details inside the tour', text: 'Pop-ups can show unit information, payment plans, prices, a video, a form or a location map — whatever your team needs.' },
            { title: 'One tap to your sales team', text: 'WhatsApp and social buttons inside the tour send interested buyers straight to the right salesperson.' },
            { title: 'One link for every channel', text: 'Send it in chats, add it to ads and landing pages, or run it on a headset in your sales center.' },
        ],
        insideTitle: 'What can go inside a tour',
        inside: ['Unit details and pricing pop-ups', 'Payment plans and brochures', 'Embedded videos and pages', 'Lead forms', 'Location and master-plan maps', 'WhatsApp and social buttons'],
        needTitle: 'What we need from you',
        need: ['3D model of the unit (SketchUp, Revit, 3ds Max or similar)', 'Materials and finish references', 'Unit details you want buyers to see', 'Your sales WhatsApp number'],
        stepsTitle: 'How a project runs',
        steps: [
            { title: 'Short call', text: 'Five minutes to understand the project, the units and where the tour will be used.' },
            { title: 'Files & scope', text: 'You share the models and details; we confirm scope and send a quote per project.' },
            { title: 'Build & review', text: 'We build the tour and you review it on your own phone before anything goes live.' },
            { title: 'Launch', text: 'You get the link, embed code and short clips for social, ready for your sales team.' },
        ],
        faqTitle: 'Questions developers ask',
        faqs: [
            { q: 'Can you make a tour for a unit that is not built yet?', a: 'Yes. That is what the 3D walkthrough is for: we build it from your project models, so buyers can explore the unit before construction finishes.' },
            { q: 'Does it work on mobile?', a: 'Yes. Tours open in the browser on phones and laptops with no app to install, and can also run on a VR headset in your sales center.' },
            { q: 'Can buyers see prices inside the tour?', a: 'Yes, if you want them to. Pop-ups can show unit details, prices or payment plans, and you can change them whenever your offer changes.' },
            { q: 'Do you work outside Alexandria?', a: '3D walkthroughs are made from your files, so we work with developers anywhere in Egypt. On-site 360° capture is based in Alexandria, with other cities arranged per project.' },
            { q: 'How is it priced?', a: 'Each project is quoted on its scope — number of unit models, interactive features and content. Additional unit models in the same project cost less than the first.' },
        ],
        ctaTitle: 'See your next launch this way',
        ctaText: 'Book a 5-minute demo and we will open a live tour on your phone.',
    },
    ar: {
        metaTitle: 'للمطورين العقاريين — جولات 3D وجولات 360° تفاعلية',
        metaDescription:
            'خلّي العميل يتجول في الوحدة قبل ما تتبني. جولات 3D تفاعلية من موديلات مشروعك وجولات 360° للوحدات الجاهزة، فيها تفاصيل الوحدة والأسعار وزرار واتساب.',
        breadcrumb: 'للمطورين',
        eyebrow: 'للمطورين · فرق التسويق والمبيعات',
        heroTitle: 'خلّي العميل يتجول في الوحدة قبل ما تتبني.',
        heroLead:
            'بنحوّل موديلات مشروعك لجولة 3D تفاعلية يبعتها فريق المبيعات كلينك. العميل يستكشف الوحدة من الموبايل أو اللاب أو نظارة VR، يفتح تفاصيل الوحدة والأسعار من جوه الجولة، ويوصل لفريق المبيعات على واتساب بضغطة.',
        primaryCta: 'اطلب عرض سعر',
        whatsappCta: 'احجز ديمو 5 دقايق',
        whatsappText: 'أهلاً Gateverse، أنا شغال مع شركة تطوير عقاري وحابب أشوف ديمو 5 دقايق لجولة الـ 3D.',
        viewerNote: 'ديمو حي متعمل من موديل 3D — افتحه واتجول فيه.',
        productsTitle: 'طريقتين تعرض بيهم مشروعك',
        products: [
            {
                title: 'جولة 3D للوحدات اللي لسه متبنتش',
                text: 'بتتعمل من موديلات SketchUp أو Revit أو 3ds Max. مناسبة للإطلاقات والوحدات تحت الإنشاء.',
                points: ['تمشي جوه الوحدة غرفة غرفة', 'خريطة وقايمة أماكن', 'Dollhouse وأداة قياس', 'تشتغل على الموبايل واللاب وVR'],
                link: { label: 'افتح الشقة النموذج', path: '/tour/apartment-model' },
            },
            {
                title: 'جولة 360° للوحدات الجاهزة',
                text: 'تصوير على الطبيعة للشقق النموذج والوحدات المتشطبة والكلوب هاوس ومراكز البيع. التصوير في إسكندرية، وباقي المحافظات بالاتفاق.',
                points: ['تصوير حقيقي للمكان بعد التشطيب', 'نقاط تعريف على التشطيبات والفيوهات', 'جاهزة للسوشيال والواتساب', 'تسليم سريع لكل وحدة'],
                link: { label: 'شوف جولة 360° حية', path: '/tour/shaghof' },
            },
        ],
        salesTitle: 'معمولة عشان تساعد في البيع',
        salesLead: 'الجولة مفيدة لما تساعد فريقك يرد على أسئلة العميل وتنقله للخطوة الجاية.',
        sales: [
            { title: 'العميل يفهم المساحة من غير زيارة', text: 'يشوف التقسيم والمساحات والتشطيبات بنفسه بدل ما يجمّعها من رندرات ومساقط.' },
            { title: 'تفاصيل الوحدة جوه الجولة', text: 'بوب أب فيه بيانات الوحدة أو نظام السداد أو الأسعار أو فيديو أو فورم أو خريطة الموقع — حسب احتياج فريقك.' },
            { title: 'ضغطة لفريق المبيعات', text: 'زراير واتساب وسوشيال جوه الجولة بتوصّل العميل المهتم للسيلز المناسب على طول.' },
            { title: 'لينك واحد لكل القنوات', text: 'ابعته في الشات، حطه في الإعلانات وصفحات الهبوط، أو شغّله على نظارة VR في مركز البيع.' },
        ],
        insideTitle: 'ممكن تحط إيه جوه الجولة',
        inside: ['بوب أب بتفاصيل الوحدة والأسعار', 'أنظمة السداد والبروشورات', 'فيديوهات وصفحات', 'فورم لبيانات العميل', 'خريطة الموقع والماستر بلان', 'زراير واتساب وسوشيال'],
        needTitle: 'محتاجين منك إيه',
        need: ['موديل 3D للوحدة (SketchUp أو Revit أو 3ds Max أو ما يشبههم)', 'مراجع الخامات والتشطيبات', 'بيانات الوحدة اللي عايز العميل يشوفها', 'رقم واتساب المبيعات'],
        stepsTitle: 'المشروع بيمشي إزاي',
        steps: [
            { title: 'مكالمة قصيرة', text: '5 دقايق نفهم فيها المشروع والوحدات والجولة هتستخدم فين.' },
            { title: 'الملفات والنطاق', text: 'تبعتلنا الموديلات والتفاصيل، ونأكد النطاق ونبعت عرض سعر للمشروع.' },
            { title: 'التنفيذ والمراجعة', text: 'بنعمل الجولة وتراجعها على موبايلك قبل ما تنزل.' },
            { title: 'الإطلاق', text: 'تستلم اللينك وكود التضمين ومقاطع قصيرة للسوشيال، جاهزين لفريق المبيعات.' },
        ],
        faqTitle: 'أسئلة المطورين',
        faqs: [
            { q: 'ينفع تعملوا جولة لوحدة لسه متبنتش؟', a: 'أيوه، ده بالظبط دور جولة الـ 3D: بنعملها من موديلات مشروعك، فالعميل يستكشف الوحدة قبل ما الإنشاء يخلص.' },
            { q: 'بتشتغل على الموبايل؟', a: 'أيوه. الجولة بتفتح من المتصفح على الموبايل واللاب من غير أي تطبيق، وممكن تشتغل على نظارة VR في مركز البيع.' },
            { q: 'ينفع العميل يشوف الأسعار جوه الجولة؟', a: 'أيوه لو حابب. البوب أب ممكن يعرض بيانات الوحدة أو الأسعار أو نظام السداد، وتقدر تغيرها وقت ما العرض يتغير.' },
            { q: 'بتشتغلوا برة إسكندرية؟', a: 'جولات الـ 3D بتتعمل من ملفاتك، فبنشتغل مع مطورين في مصر كلها. تصوير الـ 360° على الطبيعة في إسكندرية، وباقي المحافظات بالاتفاق.' },
            { q: 'التسعير بيبقى إزاي؟', a: 'كل مشروع ليه عرض سعر حسب النطاق — عدد موديلات الوحدات والمميزات التفاعلية والمحتوى. وموديلات الوحدات الإضافية في نفس المشروع سعرها أقل من الأول.' },
        ],
        ctaTitle: 'شوف إطلاقك الجاي بالشكل ده',
        ctaText: 'احجز ديمو 5 دقايق ونفتحلك جولة حية على موبايلك.',
    },
}

export const developersCopy = (locale: Locale) => COPY[locale]

export default function DevelopersView({ locale }: { locale: Locale }) {
    const c = COPY[locale]
    const path = '/developers'

    const schema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: c.metaTitle,
        serviceType: '3D walkthroughs and 360° virtual tours for real estate developers',
        description: c.metaDescription,
        url: absolute(href(locale, path)),
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: { '@type': 'Country', name: 'Egypt' },
        audience: { '@type': 'BusinessAudience', audienceType: 'Real estate developers, marketing and sales teams' },
    }

    return (
        <>
            <JsonLd data={schema} />
            <JsonLd data={faqSchema(c.faqs)} />

            <section className="page-hero" aria-labelledby="page-heading">
                <div className="wrap">
                    <Breadcrumb locale={locale} trail={[{ name: c.breadcrumb, path }]} />
                    <p className="eyebrow">{c.eyebrow}</p>
                    <h1 id="page-heading" className="display">
                        {c.heroTitle}
                    </h1>
                    <p className="lead">{c.heroLead}</p>
                    <div className="btn-row">
                        <Link href={`${href(locale, '/contact')}?service=3d-walkthroughs`} className="btn btn--primary">
                            {c.primaryCta}
                            <ArrowIcon />
                        </Link>
                        <a href={whatsappLink(c.whatsappText)} className="btn btn--ghost-light" target="_blank" rel="noopener noreferrer">
                            <WhatsAppIcon />
                            {c.whatsappCta}
                        </a>
                    </div>
                    <div className="page-hero__media">
                        <ExperienceViewer {...viewerProps(locale)} poster={IMAGES.conceptLiving} priority />
                        <p className="xp-note">{c.viewerNote}</p>
                    </div>
                </div>
            </section>

            <section className="section" aria-labelledby="products-heading">
                <div className="wrap">
                    <SectionHead title={c.productsTitle} id="products-heading" />
                    <div className="two-col">
                        {c.products.map((p) => (
                            <div key={p.title}>
                                <h3 className="h3">{p.title}</h3>
                                <p>{p.text}</p>
                                <Checklist items={p.points} />
                                <div className="btn-row" style={{ marginTop: 24 }}>
                                    <a href={p.link.path} className="link-arrow" target="_blank" rel="noopener">
                                        {p.link.label}
                                        <ArrowIcon />
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section--dark" aria-labelledby="sales-heading">
                <div className="wrap">
                    <SectionHead title={c.salesTitle} lead={c.salesLead} id="sales-heading" />
                    <ul className="items items--4">
                        {c.sales.map((b, i) => (
                            <li key={b.title} className="item">
                                <span className="item__n">{String(i + 1).padStart(2, '0')}</span>
                                <h3>{b.title}</h3>
                                <p>{b.text}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="section" aria-label={`${c.insideTitle} / ${c.needTitle}`}>
                <div className="wrap two-col">
                    <div>
                        <h2 className="h2">{c.insideTitle}</h2>
                        <Checklist items={c.inside} />
                    </div>
                    <div>
                        <h2 className="h2">{c.needTitle}</h2>
                        <Checklist items={c.need} />
                    </div>
                </div>
            </section>

            <section className="section section--paper2" aria-labelledby="steps-heading">
                <div className="wrap">
                    <SectionHead title={c.stepsTitle} id="steps-heading" />
                    <ul className="items items--4">
                        {c.steps.map((s, i) => (
                            <li key={s.title} className="item">
                                <span className="item__n">{String(i + 1).padStart(2, '0')}</span>
                                <h3>{s.title}</h3>
                                <p>{s.text}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="section" aria-labelledby="faq-heading">
                <div className="wrap split">
                    <div className="split__sticky">
                        <h2 id="faq-heading" className="h2">
                            {c.faqTitle}
                        </h2>
                    </div>
                    <Faq items={c.faqs} />
                </div>
            </section>

            <CtaBand locale={locale} title={c.ctaTitle} text={c.ctaText} />
        </>
    )
}
