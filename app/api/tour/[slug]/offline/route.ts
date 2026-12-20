import { NextResponse } from 'next/server'

import { listTour, tourSlugs } from '@/lib/tourFiles'

// Written once per tour at build time: the deployed function has no public/ folder to read.
export const dynamic = 'force-static'

export function generateStaticParams(): { slug: string }[] {
    return tourSlugs().map((slug) => ({ slug }))
}

/** What "save for offline" downloads (app/(tools)/tour/[slug]/offline.ts). */
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
    const listing = listTour((await params).slug)
    if (!listing) return NextResponse.json({ error: 'not found' }, { status: 404 })
    return NextResponse.json(listing)
}
