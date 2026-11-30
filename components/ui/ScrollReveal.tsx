'use client'

import { useEffect } from 'react'

/**
 * Sections of the home page rise into place the first time they scroll into view. Content is
 * visible without JavaScript and for visitors who prefer reduced motion: the hidden state only
 * exists once this has marked the page.
 *
 * Marks: every child of a [data-reveal-children] element, and each [data-reveal-item]. The
 * styles for data-reveal="hidden" / "in" are in styles/site.css.
 */
export default function ScrollReveal() {
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const els = [...document.querySelectorAll<HTMLElement>('[data-reveal-children] > *, [data-reveal-item]')]
        const io = new IntersectionObserver(
            (entries) => {
                for (const e of entries) {
                    if (!e.isIntersecting) continue
                    ;(e.target as HTMLElement).dataset.reveal = 'in'
                    io.unobserve(e.target)
                }
            },
            { rootMargin: '0px 0px -10% 0px' },
        )
        els.forEach((el) => {
            if (el.getBoundingClientRect().top > window.innerHeight) {
                el.dataset.reveal = 'hidden'
                io.observe(el)
            }
        })
        return () => io.disconnect()
    }, [])
    return null
}
