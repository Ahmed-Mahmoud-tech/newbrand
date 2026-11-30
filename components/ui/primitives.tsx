import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react'

import { cn } from '@/lib/cn'

/*
 * Layout and type primitives for the marketing site. Colours come from the semantic tokens
 * (ink, muted, line, accent), so each primitive reads correctly on light and dark surfaces.
 */

/** The page column: max 1280px of content plus the fluid gutter on both sides. */
export function Container({ className, ...props }: ComponentPropsWithoutRef<'div'>) {
    return <div className={cn('mx-auto w-full max-w-wrap px-gutter', className)} {...props} />
}

const TONES = {
    light: '',
    paper2: 'bg-paper-2',
    dark: 'tone-dark bg-char-700 text-on-dark',
    black: 'tone-dark bg-char-950 text-on-dark',
    /** The cinematic home page: one dark stage with a lighter band every other section. */
    stage: 'bg-char-950 text-on-dark',
    stageAlt: 'bg-char-900 text-on-dark',
} as const

export type Tone = keyof typeof TONES

/** A page section with vertical rhythm and a surface tone. */
export function Section({ tone = 'light', tight = false, className, ...props }: ComponentPropsWithoutRef<'section'> & { tone?: Tone; tight?: boolean }) {
    const stage = tone === 'stage' || tone === 'stageAlt'
    return <section className={cn(stage ? 'py-12' : tight ? 'py-section-tight' : 'py-section', TONES[tone], className)} {...props} />
}

/** Small uppercase label with a rule before it (Arabic: no caps, no tracking). */
export function Eyebrow({ as: Tag = 'p', className, ...props }: ComponentPropsWithoutRef<'p'> & { as?: ElementType }) {
    return (
        <Tag
            className={cn(
                'mb-5.5 flex items-center gap-3.5 font-latin text-[12px]/[1.3] font-semibold tracking-[0.2em] text-accent uppercase',
                "before:h-px before:w-7 before:flex-none before:bg-current before:content-['']",
                'ar:font-text ar:text-[14px] ar:tracking-normal ar:normal-case',
                className,
            )}
            {...props}
        />
    )
}

const HEADINGS = {
    display: 'font-display text-display font-normal ar:text-display-ar ar:font-medium',
    /** The H1 of inner pages: a step smaller than the home display. */
    page: 'font-display text-page font-normal ar:text-page-ar ar:font-medium',
    h2: 'font-display text-h2 font-normal ar:text-h2-ar ar:font-medium',
    h3: 'font-display text-h3 font-normal ar:text-h3-ar ar:font-medium',
    /** The title of the closing call-to-action band */
    cta: 'font-display text-cta font-normal ar:text-cta-ar ar:font-medium',
    /** The title on a product tile (home) */
    tile: 'font-display text-tile font-normal ar:text-tile-ar ar:font-medium',
} as const

/** The cinematic home sets headings in the bold sans instead of the display serif. */
const BOLD = {
    display: 'font-text font-extrabold leading-none tracking-[-0.035em] ar:font-extrabold ar:leading-[1.15] ar:tracking-normal',
    page: 'font-text font-extrabold',
    h2: 'font-text font-bold tracking-[-0.02em] ar:font-bold ar:tracking-normal',
    h3: 'font-text font-bold ar:font-bold',
    cta: 'font-text font-bold',
    tile: 'font-text font-bold ar:font-bold',
} as const

type HeadingProps = ComponentPropsWithoutRef<'h2'> & {
    as?: 'h1' | 'h2' | 'h3' | 'p' | 'strong'
    size: keyof typeof HEADINGS
    bold?: boolean
}

export function Heading({ as: Tag = 'h2', size, bold = false, className, ...props }: HeadingProps) {
    return <Tag className={cn(HEADINGS[size], bold && BOLD[size], className)} {...props} />
}

export function Lead({ className, ...props }: ComponentPropsWithoutRef<'p'>) {
    return <p className={cn('max-w-[62ch] text-lead text-muted', className)} {...props} />
}

/** Section heading row: title on the start side, lead on the end side (stacked without a lead). */
export function SectionHead({
    eyebrow,
    title,
    lead,
    id,
    as = 'h2',
    bold,
    className,
}: {
    eyebrow?: string
    title: string
    lead?: string
    id?: string
    as?: 'h1' | 'h2'
    bold?: boolean
    className?: string
}) {
    return (
        <div
            className={cn(
                'mb-[clamp(40px,6vw,80px)] grid items-end gap-x-split gap-y-6',
                lead ? 'grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] max-860:grid-cols-[minmax(0,1fr)]' : 'grid-cols-[minmax(0,1fr)]',
                className,
            )}
        >
            <div>
                {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
                <Heading as={as} id={id} size="h2" bold={bold} className="max-w-[17ch] ar:max-w-[22ch]">
                    {title}
                </Heading>
            </div>
            {lead && <Lead>{lead}</Lead>}
        </div>
    )
}

/** A row of buttons; on small phones every button takes the full width. */
export function ButtonRow({ className, ...props }: ComponentPropsWithoutRef<'div'>) {
    return <div className={cn('flex flex-wrap gap-3 max-520:*:flex-[1_1_100%]', className)} {...props} />
}

/** Visually hidden text for screen readers. */
export function SrOnly({ children }: { children: ReactNode }) {
    return <span className="sr-only">{children}</span>
}
