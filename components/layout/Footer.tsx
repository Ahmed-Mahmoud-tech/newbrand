import Link from 'next/link'

import { FacebookIcon, InstagramIcon, LinkedInIcon, TikTokIcon, WhatsAppIcon } from '@/components/ui/Icons'
import { Container } from '@/components/ui/primitives'
import { dict, solutionPath } from '@/lib/content'
import { href, type Locale } from '@/lib/i18n'
import { BRAND, EMAIL, SOCIAL_LINKS, TELEPHONE, WHATSAPP_MESSAGE, whatsappLink } from '@/lib/site'

import Wordmark from './Wordmark'

const SOCIAL_ICON = { instagram: InstagramIcon, facebook: FacebookIcon, linkedin: LinkedInIcon, tiktok: TikTokIcon }
const PHONE_DISPLAY = TELEPHONE.replace(/-/g, ' ')

const HEADING = 'mb-4.5 text-[12px] font-semibold tracking-[0.18em] text-on-dark uppercase ar:text-[14px] ar:tracking-normal'
const LIST = 'grid gap-2.5'

export default function Footer({ locale }: { locale: Locale }) {
    const t = dict(locale)
    const year = new Date().getFullYear()
    return (
        <footer className="bg-char-950 pt-[clamp(64px,8vw,104px)] text-[14.5px] text-on-dark-dim [&_a:hover]:text-on-dark">
            <Container>
                <div className="grid grid-cols-[minmax(0,1.6fr)_repeat(3,minmax(0,1fr))] gap-x-[clamp(24px,4vw,64px)] gap-y-10 pb-14 max-960:grid-cols-2 max-520:grid-cols-1">
                    <div className="max-960:col-span-full">
                        <Wordmark />
                        <p className="mt-5.5 max-w-[40ch]">{t.footer.description}</p>
                        <ul className="mt-6.5 flex gap-2" aria-label={t.footer.follow}>
                            {SOCIAL_LINKS.map((s) => {
                                const Icon = SOCIAL_ICON[s.id]
                                return (
                                    <li key={s.id}>
                                        {/* rel="me": these profiles belong to this site */}
                                        <a
                                            href={s.url}
                                            target="_blank"
                                            rel="me noopener noreferrer"
                                            aria-label={`${BRAND} ${locale === 'ar' ? s.labelAr : s.label}`}
                                            title={s.label}
                                            className="inline-flex size-10 items-center justify-center rounded-xs border border-line-dark text-on-dark transition-colors duration-250 hover:border-on-dark-dim"
                                        >
                                            <Icon />
                                        </a>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>

                    <div>
                        <h2 className={HEADING}>{t.footer.solutions}</h2>
                        <ul className={LIST}>
                            {t.solutions.map((s) => (
                                <li key={s.slug}>
                                    <Link href={href(locale, solutionPath(s))}>{s.title}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h2 className={HEADING}>{t.footer.company}</h2>
                        <ul className={LIST}>
                            <li>
                                <Link href={href(locale, '/portfolio')}>{t.footer.work}</Link>
                            </li>
                            <li>
                                <a href="/tour/apartment-model" target="_blank" rel="noopener">
                                    {t.cta.secondary}
                                </a>
                            </li>
                            <li>
                                <Link href={href(locale, '/about')}>{t.nav.about}</Link>
                            </li>
                            <li>
                                <Link href={href(locale, '/#process')}>{t.nav.process}</Link>
                            </li>
                            <li>
                                <Link href={href(locale, '/contact')}>{t.nav.contact}</Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h2 className={HEADING}>{t.footer.contact}</h2>
                        <ul className={LIST}>
                            <li>
                                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                            </li>
                            <li>
                                <a href={whatsappLink(WHATSAPP_MESSAGE[locale])} target="_blank" rel="noopener noreferrer">
                                    {t.common.whatsapp}: <span className="bidi-ltr">{PHONE_DISPLAY}</span>
                                </a>
                            </li>
                            <li>
                                <a href={`tel:${TELEPHONE.replace(/-/g, '')}`}>
                                    {t.common.phone}: <span className="bidi-ltr">{PHONE_DISPLAY}</span>
                                </a>
                            </li>
                            <li>{t.footer.based}</li>
                        </ul>
                    </div>
                </div>

                <div className="flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-line-dark pt-6 pb-8 text-[12.5px]">
                    <span>
                        © {year} {BRAND}. {t.footer.rights}
                    </span>
                    <p className="max-w-[72ch]">{t.footer.credit}</p>
                </div>
            </Container>
            <a
                href={whatsappLink(WHATSAPP_MESSAGE[locale])}
                className="fixed inset-e-5 bottom-5 z-60 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_rgba(0,0,0,0.3)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-bronze-light"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.footer.whatsappFab}
            >
                <WhatsAppIcon className="size-7" />
            </a>
        </footer>
    )
}
