import Link from 'next/link'

import { button } from '@/components/ui/button'
import { Container } from '@/components/ui/primitives'
import { dict, TOURS_360_PATH, TOURS_3D_PATH } from '@/lib/content'
import { href, type Locale } from '@/lib/i18n'
import { BRAND } from '@/lib/site'

import { LangSwitch, MobileMenu, NavLink } from './HeaderClient'
import Wordmark from './Wordmark'

export function navItems(locale: Locale) {
    const t = dict(locale).nav
    return [
        { href: href(locale, '/'), label: t.home, exact: true },
        { href: href(locale, TOURS_3D_PATH), label: t.tours3d },
        { href: href(locale, TOURS_360_PATH), label: t.tours360 },
        { href: href(locale, '/portfolio'), label: t.work },
        { href: href(locale, '/about'), label: t.about },
        { href: href(locale, '/contact'), label: t.contact },
    ]
}

export default function Header({ locale }: { locale: Locale }) {
    const t = dict(locale)
    const items = navItems(locale)
    return (
        <header className="sticky top-0 z-50 border-b border-line-dark bg-char-950 text-on-dark">
            <Container className="flex h-header items-center gap-7">
                <Link href={href(locale, '/')} aria-label={`${BRAND}, ${t.common.home}`}>
                    <Wordmark descriptor={false} markClassName="h-9" />
                </Link>
                <nav className="ms-auto flex items-center gap-7 max-1024:hidden" aria-label={t.nav.label}>
                    {items.map((i) => (
                        <NavLink
                            key={i.href}
                            href={i.href}
                            exact={i.exact}
                            className="py-2 text-[14px] font-medium text-on-dark-dim transition-colors duration-250 hover:text-on-dark aria-[current=page]:text-on-dark aria-[current=page]:shadow-[inset_0_-1px_0_var(--color-bronze)]"
                        >
                            {i.label}
                        </NavLink>
                    ))}
                </nav>
                <LangSwitch locale={locale} label={t.nav.switchLabel} title={t.nav.switchTitle} />
                <Link href={href(locale, '/contact')} className={button({ variant: 'primary', size: 'sm', className: 'max-1024:hidden' })}>
                    {t.nav.cta}
                </Link>
                <MobileMenu
                    items={items}
                    cta={{ href: href(locale, '/contact'), label: t.nav.cta }}
                    openLabel={t.nav.openMenu}
                    closeLabel={t.nav.closeMenu}
                    navLabel={t.nav.label}
                />
            </Container>
        </header>
    )
}
