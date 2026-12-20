import { tourName, tourSlugs } from '@/lib/tourFiles'

export const dynamic = 'force-static'

export function generateStaticParams(): { slug: string }[] {
    return tourSlugs().map((slug) => ({ slug }))
}

/**
 * Each tour installs as its own app, opening straight into the tour. The site's manifest
 * (app/manifest.ts) starts at the home page, which is not saved offline.
 */
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const name = tourName(slug)
    if (!name) return new Response('not found', { status: 404 })
    const url = `/tour/${slug}`
    const body = {
        id: url,
        name: `${name} | Gateverse`,
        short_name: name,
        start_url: url,
        scope: url,
        display: 'standalone',
        background_color: '#0b1622',
        theme_color: '#0b1622',
        icons: [
            { src: '/images/icon-192.png', sizes: '192x192', type: 'image/png' },
            { src: '/images/icon-512.png', sizes: '512x512', type: 'image/png' },
            { src: '/images/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
    }
    return new Response(JSON.stringify(body), { headers: { 'Content-Type': 'application/manifest+json' } })
}
