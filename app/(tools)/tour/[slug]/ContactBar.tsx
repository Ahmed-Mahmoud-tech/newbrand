'use client'

import { useEffect, useState, type ReactNode } from 'react'

import { cleanLinks, LINK_COLOR, LINK_ICON, LINK_KINDS, LINK_LABEL, linkHref, type TourLinks } from '@/lib/tourLinks'

import styles from './contactBar.module.css'
import { track } from './track'

/**
 * The column at the left: the owner's contact buttons, then `children`. `own` are the tour's, set
 * in the TourForge editor; they win over the CRM's, which fill in the other kinds. `own` null =
 * the editor's switch is off: no contact buttons at all.
 */
export default function ContactBar({ slug, name, own, children }: { slug: string; name: string; own: { links?: unknown } | null; children?: ReactNode }) {
    const [links, setLinks] = useState<TourLinks>({})

    useEffect(() => {
        if (!own) return setLinks({})
        let cancelled = false
        fetch(`/api/tour/${slug}/links`)
            .then((r) => (r.ok ? r.json() : { links: {} }))
            .catch(() => ({ links: {} }))
            // drawn once the CRM has answered (or failed): it may have switched them all off
            .then((d: { links?: TourLinks; off?: boolean }) => !cancelled && setLinks(d.off ? {} : { ...d.links, ...cleanLinks(own.links) }))
        return () => {
            cancelled = true
        }
    }, [slug, own])

    const items = LINK_KINDS.flatMap((k) => {
        const href = links[k] ? linkHref(k, links[k]!, name) : null
        return href ? [{ k, href }] : []
    })
    return (
        <div className={styles.bar}>
            {items.length > 0 && (
                <nav className={styles.links} aria-label="تواصل مع صاحب المكان">
                    {items.map(({ k, href }) => {
                        const external = href.startsWith('https:')
                        return (
                            <a
                                key={k}
                                href={href}
                                className={styles.btn}
                                onClick={() => track(slug, 'click', k)}
                                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                aria-label={LINK_LABEL[k]}
                                title={LINK_LABEL[k]}
                            >
                                <span className={styles.icon} style={{ background: LINK_COLOR[k] }}>
                                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
                                        <path d={LINK_ICON[k]} />
                                    </svg>
                                </span>
                                {/* <span className={styles.label}>{LINK_LABEL[k]}</span> */}
                            </a>
                        )
                    })}
                </nav>
            )}
            {children}
        </div>
    )
}
