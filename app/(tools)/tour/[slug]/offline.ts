/**
 * Save a tour on the device: one Cache Storage cache per tour, answered from by public/sw.js.
 * The marker is written LAST, so a cache without one is an unfinished download to resume.
 */

type Listing = { version: string; files: [path: string, bytes: number][] }

export interface Saved {
    version: string
    /** player.js's content hash: a newer player alone also refreshes the copy */
    player: string
    bytes: number
    /** The live tour has changed since: the service worker prefers the network until updated. */
    stale: boolean
}

export interface Plan {
    version: string
    /** files to download, and their total size */
    missing: [url: string, bytes: number][]
    missingBytes: number
    /** every tour file the copy holds when complete */
    keep: string[]
    totalBytes: number
}

export class NoSpaceError extends Error {}

const SIZE_HEADER = 'x-gv-size'
const PARALLEL = 8
const cacheName = (slug: string) => `gv-tour:${slug}`
const markerUrl = (slug: string) => `/__offline/${slug}`

/** Not inside someone's iframe: the browser keeps that storage apart from the tour's own page. */
export function offlineSupported(): boolean {
    return window.isSecureContext && 'serviceWorker' in navigator && 'caches' in window && window.top === window.self
}

export async function readSaved(slug: string): Promise<Saved | null> {
    if (!(await caches.has(cacheName(slug)))) return null
    const hit = await (await caches.open(cacheName(slug))).match(markerUrl(slug))
    return hit ? ((await hit.json()) as Saved) : null
}

/** A download that was started and never finished. */
export async function hasPartial(slug: string): Promise<boolean> {
    return (await caches.has(cacheName(slug))) && !(await readSaved(slug))
}

async function writeMarker(slug: string, saved: Saved): Promise<void> {
    const cache = await caches.open(cacheName(slug))
    await cache.put(markerUrl(slug), new Response(JSON.stringify(saved), { headers: { 'Content-Type': 'application/json' } }))
}

/**
 * Before the player asks for anything: is the saved copy still this page's tour? The page was
 * built with the tour's version in it, so this costs no request. A re-import keeps file names, and
 * without this a visitor would see the new tour.json with the old panoramas.
 */
export async function checkSaved(slug: string, version: string): Promise<void> {
    const saved = await readSaved(slug)
    if (!saved) return
    const stale = saved.version !== version
    if (stale !== saved.stale) await writeMarker(slug, { ...saved, stale })
}

/** The same test as the player's (`isMobile`, `wantsFullMesh`): what it never asks for here. */
const isPhone = () => /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)

function playedHere(files: Listing['files']): Listing['files'] {
    if (!isPhone()) return files
    const hasPreview = files.some(([p]) => /^mesh\/.*-preview\.glb/.test(p))
    return files.filter(([p]) => {
        const level = /^sweeps\/[^/]+\/(\d+)_face\d/.exec(p)
        if (level) return Number(level[1]) <= 2048 // a phone's GPU budget stops there
        return !(hasPreview && /^mesh\/.*\.glb/.test(p) && !p.includes('-preview.'))
    })
}

/** Compare the live tour with what is already on the device. */
export async function planSave(slug: string): Promise<Plan> {
    const res = await fetch(`/api/tour/${slug}/offline?save=1`, { cache: 'no-store' })
    if (!res.ok) throw new Error(`file list: HTTP ${res.status}`)
    const listing = (await res.json()) as Listing
    const files = playedHere(listing.files).map(([p, bytes]): [string, number] => [encodeURI(`/tours/${slug}/${p}`), bytes])

    const have = new Map<string, number>()
    if (await caches.has(cacheName(slug))) {
        const cache = await caches.open(cacheName(slug))
        const keys = (await cache.keys()).filter((r) => new URL(r.url).pathname.startsWith('/tours/'))
        await pool(keys, 16, async (req) => {
            have.set(new URL(req.url).pathname, Number((await cache.match(req))?.headers.get(SIZE_HEADER)))
        })
    }
    const manifest = `/tours/${slug}/tour.json` // always fetched, last
    const missing = files.filter(([url, bytes]) => url !== manifest && have.get(url) !== bytes)
    const sum = (list: [string, number][]) => list.reduce((n, [, bytes]) => n + bytes, 0)
    return { version: listing.version, missing, missingBytes: sum(missing), keep: files.map(([url]) => url), totalBytes: sum(files) }
}

export async function saveTour(slug: string, plan: Plan, opts: { player: string; assets: string[]; signal: AbortSignal; onProgress: (f: number) => void }): Promise<Saved> {
    const { signal } = opts
    const room = await navigator.storage?.estimate?.().catch(() => undefined)
    if (room?.quota && room.quota - (room.usage ?? 0) < plan.missingBytes * 1.05) throw new NoSpaceError()
    // asks the browser not to clear it when the disk fills; a "no" still saves
    await navigator.storage?.persist?.().catch(() => false)

    const cache = await caches.open(cacheName(slug))
    const store = async (url: string, live: string, bytes = 0): Promise<void> => {
        const { blob, type } = await download(live, signal)
        try {
            await cache.put(url, new Response(blob, { headers: { 'Content-Type': type, [SIZE_HEADER]: String(bytes) } }))
        } catch (e) {
            throw (e as Error).name === 'QuotaExceededError' ? new NoSpaceError() : e
        }
    }
    const versioned = (url: string) => `${url}?save=${plan.version}`

    // 1. the tour's files: nearly all of the bytes
    let done = 0
    await pool(plan.missing, PARALLEL, async ([url, bytes]) => {
        await store(url, versioned(url), bytes)
        done += bytes
        opts.onProgress((done / Math.max(1, plan.missingBytes)) * 0.98)
    })

    // 2. the page around it: the scripts, styles and fonts it names, plus what this visit loaded
    const page = `/tour/${slug}`
    const html = await (await download(versioned(page), signal)).blob.text()
    // the app's own manifest and icons, for a tour installed on the home screen
    const assets = new Set([...opts.assets, `${page}/manifest.webmanifest`, '/images/icon-192.png', '/images/icon-512.png'])
    // quoted in attributes and in the RSC payload; Next's own paths contain "(tools)"
    for (const [, url] of html.matchAll(/["'\s,](\/_next\/[^"'\s,\\]+)/g)) assets.add(url.replaceAll('&amp;', '&'))
    for (const entry of performance.getEntriesByType('resource')) {
        const url = new URL(entry.name)
        if (url.origin === location.origin && url.pathname.startsWith('/_next/static/')) assets.add(url.pathname + url.search)
    }
    await pool([...assets], PARALLEL, async (url) => {
        try {
            await store(url, url)
        } catch (e) {
            // a missing picture is survivable offline; a missing script is not
            if (signal.aborted || e instanceof NoSpaceError || /\.js(\?|$)/.test(url)) throw e
        }
    })
    const links = `/api/tour/${slug}/links`
    await store(links, versioned(links)).catch(() => {})

    // 3. what makes it openable, last
    const manifest = `/tours/${slug}/tour.json`
    await store(manifest, versioned(manifest))
    await cache.put(page, new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }))
    await navigator.serviceWorker.register('/sw.js', { scope: '/tour/' })
    if (signal.aborted) throw new Error('stopped')
    const saved: Saved = { version: plan.version, player: opts.player, bytes: plan.totalBytes, stale: false }
    await writeMarker(slug, saved)

    // 4. an update leaves files the new version no longer has
    const keep = new Set([...plan.keep, page, links, markerUrl(slug), ...assets].map((url) => new URL(url, location.origin).href))
    const dropped = (await cache.keys()).filter((r) => !keep.has(r.url))
    await pool(dropped, PARALLEL, async (r) => void (await cache.delete(r)))
    opts.onProgress(1)
    return saved
}

export async function removeSaved(slug: string): Promise<void> {
    await caches.delete(cacheName(slug))
    if ((await caches.keys()).some((k) => k.startsWith('gv-tour:'))) return
    await (await navigator.serviceWorker.getRegistration('/tour/'))?.unregister()
}

/** One file, retried: over thousands of them on a phone, one will drop. */
async function download(url: string, signal: AbortSignal): Promise<{ blob: Blob; type: string }> {
    for (let attempt = 0; ; attempt++) {
        try {
            // no-store: these copies go to the tour's own cache, not twice onto the disk
            const res = await fetch(url, { signal, cache: url.includes('save=') ? 'no-store' : 'default' })
            if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`)
            return { blob: await res.blob(), type: res.headers.get('content-type') ?? 'application/octet-stream' }
        } catch (e) {
            if (signal.aborted || attempt >= 3) throw e
            await new Promise((r) => setTimeout(r, 500 * 2 ** attempt))
        }
    }
}

/** Run `fn` over the list, `size` at a time; the first failure stops the rest. */
async function pool<T>(items: T[], size: number, fn: (item: T) => Promise<void>): Promise<void> {
    let next = 0
    let failed = false
    const worker = async () => {
        while (!failed && next < items.length) {
            try {
                await fn(items[next++])
            } catch (e) {
                failed = true
                throw e
            }
        }
    }
    await Promise.all(Array.from({ length: Math.min(size, items.length) }, worker))
}
