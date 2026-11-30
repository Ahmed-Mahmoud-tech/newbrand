'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import { button } from '@/components/ui/button'
import { CloseIcon, MenuIcon } from '@/components/ui/Icons'
import { switchLocale, type Locale } from '@/lib/i18n'

/** A nav link that marks itself as the current page. */
export function NavLink({ href, children, external, className }: { href: string; children: React.ReactNode; external?: boolean; className?: string }) {
    const pathname = usePathname()
    const current = !href.includes('#') && (pathname === href || pathname.startsWith(`${href}/`))
    if (external)
        return (
            <a href={href} target="_blank" rel="noopener" className={className}>
                {children}
            </a>
        )
    return (
        <Link href={href} aria-current={current ? 'page' : undefined} className={className}>
            {children}
        </Link>
    )
}

/** Link to the same page in the other language (a full load: each language has its own root layout). */
export function LangSwitch({ locale, label, title }: { locale: Locale; label: string; title: string }) {
    const pathname = usePathname() || '/'
    const other: Locale = locale === 'en' ? 'ar' : 'en'
    return (
        <a
            href={switchLocale(pathname, other)}
            className="rounded-xs border border-line-dark px-3 py-1.75 text-[13px] font-semibold text-on-dark transition-colors duration-250 hover:border-on-dark-dim max-1024:ms-auto ar:font-arabic"
            lang={other}
            hrefLang={other}
            title={title}
        >
            {label}
        </a>
    )
}

const MENU_LINK = 'border-b border-line-dark py-3 font-display text-[32px]/[1.2] ar:text-[24px]'

export function MobileMenu({
    items,
    cta,
    openLabel,
    closeLabel,
    navLabel,
}: {
    items: { href: string; label: string; external?: boolean }[]
    cta: { href: string; label: string }
    openLabel: string
    closeLabel: string
    navLabel: string
}) {
    const [open, setOpen] = useState(false)
    const pathname = usePathname()

    // Close on navigation and on Escape; lock page scroll while open.
    useEffect(() => setOpen(false), [pathname])
    useEffect(() => {
        if (!open) return
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
        const prev = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        window.addEventListener('keydown', onKey)
        return () => {
            document.body.style.overflow = prev
            window.removeEventListener('keydown', onKey)
        }
    }, [open])

    return (
        <>
            <button
                type="button"
                className="ms-auto hidden size-11 items-center justify-center text-on-dark max-1024:ms-0 max-1024:inline-flex"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? closeLabel : openLabel}
            >
                {open ? <CloseIcon /> : <MenuIcon />}
            </button>
            {open && (
                <nav
                    id="mobile-menu"
                    className="fixed inset-x-0 top-header bottom-0 z-49 flex flex-col gap-1 overflow-y-auto bg-char-950 px-gutter pt-8 pb-10 text-on-dark"
                    aria-label={navLabel}
                >
                    {items.map((i) =>
                        i.external ? (
                            <a key={i.href} href={i.href} target="_blank" rel="noopener" onClick={() => setOpen(false)} className={MENU_LINK}>
                                {i.label}
                            </a>
                        ) : (
                            <Link key={i.href} href={i.href} onClick={() => setOpen(false)} className={MENU_LINK}>
                                {i.label}
                            </Link>
                        ),
                    )}
                    <Link href={cta.href} className={button({ variant: 'primary', className: 'mt-7' })} onClick={() => setOpen(false)}>
                        {cta.label}
                    </Link>
                </nav>
            )}
        </>
    )
}
