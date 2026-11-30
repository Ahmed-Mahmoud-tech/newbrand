import { cn } from '@/lib/cn'

/*
 * Button styles as a class function, so the same look works on <Link>, <a> and <button>:
 *   <Link href="/contact" className={button({ variant: 'primary' })}>…</Link>
 * `group` lets an <ArrowIcon> inside nudge forward on hover.
 */

const BASE =
    'group inline-flex min-h-13 items-center justify-center gap-3 rounded-xs border border-transparent px-6.5 text-center font-text text-[14px]/[1.2] font-semibold tracking-[0.03em] transition-colors duration-300 ease-soft disabled:cursor-progress disabled:opacity-60'

const VARIANTS = {
    primary: 'bg-bronze text-char-950 hover:bg-bronze-light',
    dark: 'bg-char-900 text-paper hover:bg-char-700',
    /** Outline on light surfaces */
    ghost: 'border-[rgba(23,24,26,0.28)] text-ink hover:border-ink',
    /** Outline on dark surfaces */
    ghostLight: 'border-[rgba(236,232,224,0.3)] text-on-dark hover:border-on-dark',
    /** Cinematic home: gold gradient pill that lifts on hover */
    gold: 'rounded-full border-0 bg-[linear-gradient(135deg,#f0d9a6_0%,#c9a46a_45%,#9a7643_100%)] font-bold text-[#14110c] shadow-[0_12px_34px_rgba(201,164,106,0.32),inset_0_1px_0_rgba(255,255,255,0.45)] transition-[translate,box-shadow] duration-250 hover:-translate-y-0.5 hover:shadow-[0_18px_44px_rgba(201,164,106,0.45),inset_0_1px_0_rgba(255,255,255,0.45)]',
    /** Cinematic home: frosted outline pill */
    glass: 'rounded-full border-[rgba(236,232,224,0.28)] bg-[rgba(236,232,224,0.06)] text-on-dark backdrop-blur-sm hover:border-on-dark',
} as const

const SIZES = {
    md: '',
    sm: 'min-h-10 px-4.5 text-[13px]/[1.2]',
} as const

export type ButtonVariant = keyof typeof VARIANTS

export function button({ variant = 'primary', size = 'md', className }: { variant?: ButtonVariant; size?: keyof typeof SIZES; className?: string } = {}) {
    return cn(BASE, VARIANTS[variant], SIZES[size], className)
}

/** Text link with an underline rule and a trailing arrow. */
export const linkArrow = 'group inline-flex items-center gap-2.5 border-b border-current py-1.5 text-[14px] font-semibold tracking-[0.02em]'
