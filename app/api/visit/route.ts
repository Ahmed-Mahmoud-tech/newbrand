import { NextResponse } from 'next/server'

import { db, SLUG } from '@/lib/db'
import { rateLimiter } from '@/lib/rateLimit'

/**
 * Saves one tour visit (tour/[slug]/visit.ts): active seconds, the points walked through and what
 * was opened. Each call carries the whole visit so far and replaces what was saved. Nothing about
 * the visitor is stored: no IP, cookie or lasting id. Only tours the CRM knows (and has on).
 */
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/
const POINT = /^[A-Za-z0-9_-]{1,64}$/
const DEVICES = ['mobile', 'desktop', 'vr']
const MAX_STEPS = 400
const MAX_BODY = 40_000

// a visit reports every 30 s, and when the tab is left or a button is tapped
const tooManyReports = rateLimiter(60)
// many people can share one address (an office, a phone network)
const tooManyVisits = rateLimiter(1500)

const count = (x: unknown, max: number): x is number => Number.isInteger(x) && (x as number) >= 0 && (x as number) <= max

interface Visit {
    id: string
    slug: string
    device: string
    seconds: number
    clicks: number
    popups: number
    path: [string, number][]
}

function valid(body: unknown): Visit | null {
    if (!body || typeof body !== 'object') return null
    const { i, s, d, t, c, o, p } = body as Record<string, unknown>
    if (typeof i !== 'string' || !UUID.test(i) || typeof s !== 'string' || !SLUG.test(s)) return null
    if (typeof d !== 'string' || !DEVICES.includes(d)) return null
    if (!count(t, 86_400) || !count(c, 1000) || !count(o, 1000)) return null
    if (!Array.isArray(p) || !p.length || p.length > MAX_STEPS) return null
    const ok = p.every((x) => Array.isArray(x) && x.length === 2 && typeof x[0] === 'string' && POINT.test(x[0]) && count(x[1], 86_400))
    return ok ? { id: i, slug: s, device: d, seconds: t, clicks: c, popups: o, path: p } : null
}

export async function POST(req: Request) {
    const done = new NextResponse(null, { status: 204 })
    const pool = db()
    const text = await req.text()
    if (!pool || text.length > MAX_BODY) return done
    let v: Visit | null
    try {
        v = valid(JSON.parse(text))
    } catch {
        return done
    }
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? ''
    if (!v || tooManyReports(v.id) || tooManyVisits(`${ip}|${v.slug}`)) return done
    try {
        // Beacons can arrive out of order: an older report never replaces a newer one.
        await pool.query(
            `INSERT INTO tour_visits (id, slug, device, seconds, points, moves, clicks, popups, path)
             SELECT $1::uuid, $2::text, $3::text, $4::int, $5::int, $6::int, $7::int, $8::int, $9::jsonb
             WHERE EXISTS (SELECT 1 FROM tours WHERE slug = $2 AND active)
             ON CONFLICT (id) DO UPDATE SET
                 device = EXCLUDED.device, seconds = EXCLUDED.seconds, points = EXCLUDED.points, moves = EXCLUDED.moves,
                 clicks = EXCLUDED.clicks, popups = EXCLUDED.popups, path = EXCLUDED.path, updated_at = now()
             WHERE tour_visits.slug = EXCLUDED.slug AND EXCLUDED.seconds >= tour_visits.seconds AND EXCLUDED.moves >= tour_visits.moves
                 AND EXCLUDED.clicks >= tour_visits.clicks AND EXCLUDED.popups >= tour_visits.popups`,
            [v.id, v.slug, v.device, v.seconds, new Set(v.path.map((x) => x[0])).size, v.path.length - 1, v.clicks, v.popups, JSON.stringify(v.path)],
        )
    } catch (e) {
        console.error('[visit]', (e as Error).message)
    }
    // Always 204: the page never waits on or reacts to counting.
    return done
}
