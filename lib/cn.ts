import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

/**
 * tailwind-merge needs to know the custom theme keys in styles/site.css, or it cannot tell that
 * `text-h2` is a font size (not a colour) and `px-gutter` a spacing value.
 */
const twMerge = extendTailwindMerge({
    extend: {
        theme: {
            text: ['display', 'display-ar', 'page', 'page-ar', 'h2', 'h2-ar', 'h3', 'h3-ar', 'lead', 'cta', 'cta-ar', 'tile', 'tile-ar', 'hero-ar'],
            font: ['display', 'text', 'latin', 'serif', 'arabic'],
            spacing: ['gutter', 'section', 'section-tight', 'split', 'header'],
            container: ['wrap'],
            breakpoint: ['420', '520', '600', '640', '760', '860', '960', '1024'],
            ease: ['soft'],
        },
    },
})

/** Join class names; later Tailwind classes override earlier ones (`cn('px-4', 'px-6')` → `px-6`). */
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}
