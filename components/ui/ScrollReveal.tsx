'use client'

import { useEffect } from 'react'

/**
 * Sections of the home page rise into place the first time they scroll into view. Content is
 * visible without JavaScript and for visitors who prefer reduced motion: the hidden state only
 * exists once this has marked the page.
 */
export default function ScrollReveal() {
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const root = document.querySelector('.home-cine')
        if (!root) return
        const els = [...root.querySelectorAll<HTMLElement>('.section .wrap > *, .work-strip')]
        const io = new IntersectionObserver(
            (entries) => {
                for (const e of entries) {
                    if (!e.isIntersecting) continue
                    e.target.classList.add('is-in')
                    io.unobserve(e.target)
                }
            },
            { rootMargin: '0px 0px -10% 0px' },
        )
        els.forEach((el) => {
            if (el.getBoundingClientRect().top > window.innerHeight) {
                el.classList.add('reveal')
                io.observe(el)
            }
        })
        return () => io.disconnect()
    }, [])
    return null
}
