import { dict } from '@/lib/content'
import { absolute, href, type Locale } from '@/lib/i18n'
import { BASE_CITY, EMAIL, SITE_URL, TELEPHONE, WHATSAPP_MESSAGE, whatsappLink } from '@/lib/site'

import { ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from '@/components/ui/Icons'
import InquiryForm from '@/components/views/InquiryForm'
import { JsonLd, PageHero } from '@/components/sections/Sections'
import { Container, Section } from '@/components/ui/primitives'

const PHONE_DISPLAY = TELEPHONE.replace(/-/g, ' ')

const ASIDE_HEADING = 'mb-3.5 text-[13px] font-semibold tracking-[0.16em] text-bronze-deep uppercase ar:text-[14px] ar:tracking-normal'
/** One contact row: icon, label and the detail in small type below it */
const ROW = 'flex items-center gap-3.5 border-b border-line py-4 font-medium'
const ROW_LINK = `${ROW} hover:text-bronze-deep`
const SMALL = 'block text-[12.5px] font-normal text-stone'
const ICON = 'text-bronze-deep'

export default function ContactView({ locale }: { locale: Locale }) {
    const t = dict(locale)
    const c = t.contactPage
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: c.metaTitle,
        description: c.metaDescription,
        url: absolute(href(locale, '/contact')),
        inLanguage: locale,
        about: { '@id': `${SITE_URL}/#organization` },
    }
    return (
        <>
            <JsonLd data={schema} />
            <PageHero locale={locale} eyebrow={c.eyebrow} title={c.title} lead={c.lead} trail={[{ name: c.eyebrow, path: '/contact' }]} />

            <Section tight>
                <Container className="grid grid-cols-[minmax(0,8fr)_minmax(0,4fr)] items-start gap-x-[clamp(32px,5vw,80px)] gap-y-12 max-960:grid-cols-1">
                    <InquiryForm t={t.form} locale={locale} />

                    <aside className="grid gap-8" aria-label={c.directTitle}>
                        <div>
                            <h2 className={ASIDE_HEADING}>{c.directTitle}</h2>
                            <ul className="border-t border-line">
                                <li>
                                    <a className={ROW_LINK} href={whatsappLink(WHATSAPP_MESSAGE[locale])} target="_blank" rel="noopener noreferrer">
                                        <WhatsAppIcon className={ICON} />
                                        <span>
                                            {t.common.whatsapp}
                                            <small className={SMALL + ' bidi-ltr'}>{PHONE_DISPLAY}</small>
                                        </span>
                                    </a>
                                </li>
                                <li>
                                    <a className={ROW_LINK} href={`mailto:${EMAIL}`}>
                                        <MailIcon className={ICON} />
                                        <span>
                                            {t.common.email}
                                            <small className={SMALL}>{EMAIL}</small>
                                        </span>
                                    </a>
                                </li>
                                <li>
                                    <a className={ROW_LINK} href={`tel:${TELEPHONE.replace(/-/g, '')}`}>
                                        <PhoneIcon className={ICON} />
                                        <span>
                                            {t.common.phone}
                                            <small className={SMALL + ' bidi-ltr'}>{PHONE_DISPLAY}</small>
                                        </span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h2 className={ASIDE_HEADING}>{c.basedTitle}</h2>
                            <ul className="border-t border-line">
                                <li>
                                    <span className={ROW}>
                                        <PinIcon className={ICON} />
                                        {BASE_CITY[locale]}
                                    </span>
                                </li>
                                <li>
                                    <span className={ROW}>
                                        <ClockIcon className={ICON} />
                                        <span>
                                            {c.hoursTitle}
                                            <small className={SMALL}>{c.hours}</small>
                                        </span>
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </aside>
                </Container>
            </Section>
        </>
    )
}
