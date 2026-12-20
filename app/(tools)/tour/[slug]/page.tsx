import { createHash } from 'crypto'
import fs from 'fs'
import path from 'path'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { preloadModule } from 'react-dom'

import { PORTFOLIO } from '@/lib/packages'
import { listTour, offlineAllowed, tourName, tourSlugs } from '@/lib/tourFiles'

import TourViewer from './TourViewer'

const PLAYER_FILE = path.join(process.cwd(), 'public', 'tourforge', 'player.js')

/**
 * Content hash of the installed player, for its URL. Every tour import replaces player.js in
 * place, and Cloudflare (in front of Vercel) caches it at the edge and rewrites its
 * Cache-Control to 4 hours, so visitors kept getting the previous player after a deploy. A URL
 * that changes with the file cannot be served stale.
 */
function playerVersion(): string {
    try {
        return createHash('sha256').update(fs.readFileSync(PLAYER_FILE)).digest('hex').slice(0, 12)
    } catch {
        return ''
    }
}

/** One page per imported tour (public/tours/<slug>/tour.json), built at deploy time. */
export function generateStaticParams(): { slug: string }[] {
    return tourSlugs().map((slug) => ({ slug }))
}

// NOT `dynamicParams = false`: the dev server caches the list above, so a tour imported at
// /admin while it runs was a 404 until the cache refreshed. Unknown slugs still 404 through
// tourName() -> notFound(); deploys still prebuild every tour committed under public/tours.

type Props = { params: Promise<{ slug: string }> }

/**
 * 3D demonstrations made from CC BY 4.0 Sketchfab models: Arabic name and the model credit. An
 * empty name uses the tour's own (tour.json, renamed in the TourForge editor): it used to leave
 * apartment-model titled ": جولة 3D تفاعلية من موديل".
 */
const DEMOS: Record<string, { name: string; model: string; author: string }> = {
    'apartment-model': { name: '', model: 'Appartement', author: 'SrMonteiro' },
    duplex: { name: 'دوبلكس بريسبشن دبل هايت', model: 'Duplex', author: 'SrMonteiro' },
    apartments: { name: 'شقة صغيرة', model: 'Apartments', author: 'SrMonteiro' },
    bedroom: { name: 'غرفة نوم ماستر', model: 'Bedroom', author: 'Kiem Truong' },
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params
    const name = tourName(slug)
    if (!name) return { title: 'جولة افتراضية', robots: { index: false } }
    const kind = PORTFOLIO.find((t) => t.slug === slug)?.kind
    const demo = DEMOS[slug]
    const demoName = demo?.name || name
    const title = demo ? `${demoName}: جولة 3D تفاعلية من موديل` : kind ? `${name} (${kind}): جولة 360° على الطبيعة` : `${name}: جولة افتراضية`
    const description = demo
        ? `جولة 3D تفاعلية لـ${demoName} لسه متبنتش، اتعملت من موديل 3D («${demo.model}» لـ ${demo.author}، CC BY 4.0). اتحرك جوه الوحدة، شوف الـ Dollhouse وقيس المساحات من الموبايل أو نظارة VR. نموذج توضيحي من Gateverse.`
        : `جولة افتراضية تفاعلية لـ ${name}${kind ? `، ${kind} في الإسكندرية` : ''}. اتحرك في كل زاوية وقيس المساحات من الموبايل أو نظارة VR. من Gateverse.`
    return {
        title,
        description,
        alternates: { canonical: `/tour/${slug}` },
        // installs as its own app that opens into the tour, also without a connection
        // (and only when the owner allows saving it: an installed tour is an offline one)
        ...(offlineAllowed(slug) && {
            manifest: `/tour/${slug}/manifest.webmanifest`,
            appleWebApp: { capable: true, title: name, statusBarStyle: 'black' as const },
        }),
        // The share image is set explicitly: this route group's root layout is not app/, so the
        // app-root opengraph-image.png is not attached on its own.
        openGraph: { type: 'website', url: `/tour/${slug}`, siteName: 'Gateverse', locale: 'ar_EG', title, description, images: ['/opengraph-image.png'] },
        twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image.png'] },
    }
}

export default async function TourPage({ params }: Props) {
    const { slug } = await params
    const name = tourName(slug)
    if (!name) notFound()
    const version = playerVersion()
    // Start the ~200 kB player with the page instead of after hydration (Lighthouse's network
    // dependency chain: HTML -> Next's JS -> player -> tiles). TourViewer's fetch() and import()
    // of the same URL are then served from it.
    preloadModule(version ? `/tourforge/player.js?v=${version}` : '/tourforge/player.js')
    return <TourViewer slug={slug} name={name} playerVersion={version} tourVersion={listTour(slug)?.version ?? ''} offline={offlineAllowed(slug)} />
}
