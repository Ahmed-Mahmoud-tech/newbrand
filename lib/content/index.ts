import type { Locale } from '@/lib/i18n'

import ar from './ar'
import en, { type Dict } from './en'

export type { Dict }
export type Solution = Dict['solutions'][number]

export function dict(locale: Locale): Dict {
    return locale === 'ar' ? ar : en
}

/** The two service pages (both languages, through href()). Dec 2026: they replace /solutions/<slug>, which redirects (next.config.js). */
export const TOURS_3D_PATH = '/3d-tours'
export const TOURS_360_PATH = '/360-tours'

/** Where a solution links: its service page. */
export function solutionPath(s: Solution): string {
    return s.slug === '360-virtual-tours' ? TOURS_360_PATH : TOURS_3D_PATH
}
