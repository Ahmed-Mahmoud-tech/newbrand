/*
 * Offline tours. Registered with scope /tour/ by app/(tools)/tour/[slug]/offline.ts, and only once
 * a visitor saves a tour: nobody else runs it, and the marketing pages never do.
 *
 * It downloads nothing. The page fills one cache per tour (`gv-tour:<slug>`) and writes a marker
 * last; this file only decides when to answer from there.
 *   tour files   saved copy first while it matches the live tour; network first once it is stale
 *   the rest     network first, saved copy when the network fails, errors or is too slow
 */
const PREFIX = 'gv-tour:'
/** With a saved copy at hand, a network slower than this counts as none (hotel Wi-Fi). */
const SLOW_MS = 4000
/** After one failure answer from the saved copy at once for this long, not 4 s per file. */
const WEAK_MS = 20000
let weakUntil = 0

self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))

self.addEventListener('fetch', (e) => {
    const { request } = e
    if (request.method !== 'GET') return
    const url = new URL(request.url)
    // ?save= is the page's own download: it must get the live file or an error, never our copy
    if (url.origin !== self.location.origin || url.searchParams.has('save')) return

    const tour = /^\/tours\/([^/]+)\//.exec(url.pathname)
    if (tour) return e.respondWith(tourFile(request, url, decodeURIComponent(tour[1])))
    // a shared link carries ?utm_...; the saved page is the same one
    const key = request.mode === 'navigate' ? url.pathname : url.href
    e.respondWith(networkFirst(request, () => caches.match(key)))
})

async function tourFile(request, url, slug) {
    const name = PREFIX + slug
    if (!(await caches.has(name))) return fetch(request)
    const cache = await caches.open(name)
    const saved = async () => {
        const hit = await cache.match(url.pathname)
        return hit && ranged(request, hit)
    }
    const marker = await cache.match(`/__offline/${slug}`)
    if (marker && !(await marker.json()).stale) return (await saved()) ?? fetch(request)
    return networkFirst(request, saved)
}

async function networkFirst(request, saved) {
    if (!navigator.onLine || Date.now() < weakUntil) {
        const hit = await saved()
        if (hit) return hit
    }
    const network = fetch(request)
    let timer
    const slow = new Promise((r) => (timer = setTimeout(r, SLOW_MS)))
    try {
        const res = await Promise.race([network, slow])
        if (res && res.status < 500 && res.status !== 404) return res
        const hit = await saved()
        if (!hit) return res ?? (await network)
        if (!res) {
            weakUntil = Date.now() + WEAK_MS
            network.catch(() => {})
        }
        return hit
    } catch (err) {
        const hit = await saved()
        if (!hit) throw err
        weakUntil = Date.now() + WEAK_MS
        return hit
    } finally {
        clearTimeout(timer)
    }
}

/** <audio> asks for byte ranges, and Safari refuses to play a plain 200 in reply. */
async function ranged(request, response) {
    const m = /^bytes=(\d+)-(\d*)$/.exec(request.headers.get('range') ?? '')
    if (!m) return response
    const blob = await response.blob()
    const start = Number(m[1])
    const end = Math.min(m[2] ? Number(m[2]) : Infinity, blob.size - 1)
    if (start > end) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${blob.size}` } })
    return new Response(blob.slice(start, end + 1), {
        status: 206,
        headers: {
            'Content-Type': response.headers.get('content-type') ?? 'application/octet-stream',
            'Content-Range': `bytes ${start}-${end}/${blob.size}`,
            'Content-Length': String(end - start + 1),
            'Accept-Ranges': 'bytes',
        },
    })
}
