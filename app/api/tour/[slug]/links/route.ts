import { NextResponse } from 'next/server'

import { db, SLUG } from '@/lib/db'
import { cleanLinks } from '@/lib/tourLinks'

/**
 * The contact buttons the CRM set for this tour. Empty when none, when off, or with no database.
 * `off` = switched off in the CRM (hosting stopped): the page then drops the tour's own ones too.
 */
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const pool = db()
    let links = {}
    let off = false
    if (pool && SLUG.test(slug)) {
        try {
            const { rows } = await pool.query<{ links: unknown; active: boolean }>('SELECT links, active FROM tours WHERE slug = $1', [slug])
            off = rows[0]?.active === false
            if (!off) links = cleanLinks(rows[0]?.links)
        } catch (e) {
            // a database hiccup must never break the tour itself
            console.error('[tour-links]', (e as Error).message)
        }
    }
    // Short CDN cache: an edit in the CRM shows within a minute, a viral tour costs one query a minute.
    return NextResponse.json({ links, off }, { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' } })
}
