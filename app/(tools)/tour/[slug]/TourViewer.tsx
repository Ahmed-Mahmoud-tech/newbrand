'use client'

import { getImageProps } from 'next/image'
import { useEffect, useMemo, useRef, useState } from 'react'

import logo from '@/public/images/logo-sm.png'
import ContactBar from './ContactBar'
import { checkSaved, offlineSupported, removeSaved } from './offline'
import OfflineSave from './OfflineSave'
import TourLoader from './TourLoader'
import { track, trackViewOnce } from './track'
import { recordVisit } from './visit'

/** The slice of the TourForge player API this page uses. */
interface TourForgePlayer {
    readonly currentSweep: string
    destroy(): void
    on(type: 'sweepchange', cb: (e: { id: string }) => void): () => void
    on(type: 'modechange', cb: (e: { mode: string }) => void): () => void
    on(type: 'hotspotclick', cb: (e: { id: string }) => void): () => void
    on(type: 'vrchange', cb: (e: { presenting: boolean }) => void): () => void
}
interface TourForgeModule {
    TourForge: {
        mount(el: HTMLElement, opts: Record<string, unknown>): Promise<TourForgePlayer>
    }
}

/** The part of tour.json this page reads itself. */
interface TourManifest {
    customization?: { logoUrl?: string; contactLinks?: unknown; features?: { contact?: boolean } }
}

// Written by the tour import (lib/tourImport.ts); a plain ES module with no dependencies.
// Loaded as `?v=<content hash>` (page.tsx), so a new player is never served from a stale cache.
const PLAYER_SRC = '/tourforge/player.js'
const NADIR_SRC = '/tourforge/nadir.jpg'

// The player draws the card at the top left (logo, tour name, "Powered by Gateverse"). A tour
// with a client's logo of its own (set in the TourForge editor) shows that one; every other tour
// shows ours, linking home. Next's optimised copies at 1x/2x of the card's 28 px (phone) height:
// a few kB of WebP instead of the 36 kB PNG.
const { src: GATEVERSE_LOGO, srcSet: GATEVERSE_LOGO_SRCSET } = getImageProps({ src: logo, alt: 'GateVerse', height: 28 }).props

/** What the page loads besides the tour's own folder and Next's files, for the offline copy. */
const siteAssets = (playerSrc: string) => [playerSrc, NADIR_SRC, GATEVERSE_LOGO, ...(GATEVERSE_LOGO_SRCSET ?? '').split(', ').map((s) => s.split(' ')[0])].filter(Boolean)

// Share of the progress bar each loading stage fills. The player has no progress hook, so
// the mount stage creeps toward MOUNT_END, nudged by each tour asset the browser finishes.
const PLAYER_END = 0.4
const MANIFEST_END = 0.5
const MOUNT_END = 0.96

const LABELS = {
    player: 'جاري تحميل المشغّل…',
    manifest: 'جاري تحميل بيانات الجولة…',
    scene: 'جاري تجهيز المشهد ثلاثي الأبعاد…',
    ready: 'جاهز',
}
type Stage = keyof typeof LABELS

/** fetch() that reports download progress as 0..1 (clamped: gzip can make the header lie). */
async function fetchWithProgress(url: string, onProgress: (f: number) => void): Promise<Blob> {
    const res = await fetch(url)
    if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`)
    const total = Number(res.headers.get('content-length')) || 0
    if (!res.body) return res.blob()
    const reader = res.body.getReader()
    const chunks: Uint8Array[] = []
    let received = 0
    for (;;) {
        const { done, value } = await reader.read()
        if (done) break
        chunks.push(value)
        received += value.length
        // unknown length: approach 1 without reaching it
        onProgress(total ? Math.min(0.99, received / total) : 1 - Math.exp(-received / 400_000))
    }
    onProgress(1)
    return new Blob(chunks as BlobPart[], { type: res.headers.get('content-type') ?? '' })
}

export default function TourViewer({
    slug,
    name,
    playerVersion,
    tourVersion,
    offline,
}: {
    slug: string
    name: string
    playerVersion: string
    tourVersion: string
    /** the owner allows "save for offline" (editor switch) */
    offline: boolean
}) {
    const playerSrc = playerVersion ? `${PLAYER_SRC}?v=${playerVersion}` : PLAYER_SRC
    const assets = useMemo(() => siteAssets(playerSrc), [playerSrc])
    const ref = useRef<HTMLDivElement>(null)
    const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading')
    const [stage, setStage] = useState<Stage>('player')
    const [shown, setShown] = useState(0)
    const [loaderGone, setLoaderGone] = useState(false)
    // VR on: the page's own overlays would sit over the eye views (iPhone has no element full
    // screen, so they stay on screen there)
    const [inVR, setInVR] = useState(false)
    // contact buttons set in the TourForge editor; null = switched off there
    const [contact, setContact] = useState<{ links?: unknown } | null>({})
    // where the bar is heading; `shown` eases toward it every frame
    const target = useRef(0)

    useEffect(() => {
        const el = ref.current
        if (!el) return
        let player: TourForgePlayer | null = null
        let endVisit: (() => void) | undefined
        let cancelled = false
        let observer: PerformanceObserver | null = null
        let creep: ReturnType<typeof setInterval> | undefined
        const bump = (to: number) => {
            target.current = Math.max(target.current, to)
        }

        ;(async () => {
            try {
                // A saved copy of an older tour must not answer for this one (offline.ts).
                // Turned off in the editor: copies visitors saved before go too.
                if (offlineSupported()) await (offline ? checkSaved(slug, tourVersion) : removeSaved(slug)).catch(() => {})

                // The manifest is a few kB: ask for it now, beside the player, rather than one
                // round trip after it. Passed in so the player doesn't fetch it again;
                // manifestUrl still tells it where relative assets live.
                const manifestUrl = `/tours/${slug}/tour.json`
                const manifestP = fetch(manifestUrl).then((res) => {
                    if (!res.ok) throw new Error(`${manifestUrl}: HTTP ${res.status}`)
                    return res.json() as Promise<TourManifest>
                })
                manifestP.catch(() => {}) // awaited below; not an unhandled rejection meanwhile

                // 1. player script. Download it with fetch() for byte progress; that fills the
                //    HTTP cache, so the import below reuses it. Not a blob: import: the CSP's
                //    script-src forbids blob:. page.tsx already modulepreloads it.
                setStage('player')
                await fetchWithProgress(playerSrc, (f) => bump(f * PLAYER_END)).catch(() => {})
                // webpackIgnore: load the file from public/ at runtime instead of bundling it
                const mod = (await import(/* webpackIgnore: true */ playerSrc)) as TourForgeModule
                bump(PLAYER_END)
                if (cancelled) return

                // 2. manifest
                setStage('manifest')
                const manifest = await manifestP
                bump(MANIFEST_END)
                if (cancelled) return

                // 3. mount: panoramas, depth, mesh. Each finished tour asset closes a quarter of
                //    the remaining gap; a slow creep keeps the bar alive between them.
                setStage('scene')
                const custom = manifest.customization
                setContact(custom?.features?.contact === false ? null : { links: custom?.contactLinks })
                const closeGap = (share: number) => bump(target.current + (MOUNT_END - target.current) * share)
                if (typeof PerformanceObserver !== 'undefined') {
                    observer = new PerformanceObserver((list) => {
                        for (const e of list.getEntries()) {
                            if (e.name.includes(`/tours/${slug}/`)) closeGap(0.25)
                        }
                    })
                    observer.observe({ type: 'resource', buffered: false })
                }
                creep = setInterval(() => closeGap(0.03), 200)

                const p = await mod.TourForge.mount(el, {
                    manifest,
                    manifestUrl,
                    hud: {
                        logo: { url: GATEVERSE_LOGO, srcset: GATEVERSE_LOGO_SRCSET, href: '/', alt: 'GateVerse' },
                        // under our own logo it would only repeat it
                        credit: Boolean(custom?.logoUrl),
                        // ContactBar draws them, with the CRM's, and counts the taps
                        contact: false,
                    },
                    // the page IS the tour: arrows walk point to point and W/A/S/D turn,
                    // without clicking into the canvas first
                    keyboard: 'page',
                    nadir: { url: NADIR_SRC },
                })
                if (cancelled) return p.destroy()
                player = p
                // Counted for the owner's stats (gateverse.net/stats/…): the view once per
                // session, every popup opened, and the visit itself (time and points walked).
                // destroy() drops the listeners.
                trackViewOnce(slug)
                endVisit = recordVisit(slug, p)
                p.on('hotspotclick', ({ id }) => track(slug, 'popup', id))
                p.on('vrchange', ({ presenting }) => setInVR(presenting))
                target.current = 1
                setStage('ready')
                setState('ready')
            } catch (e) {
                console.error('[tour]', e)
                if (!cancelled) setState('error')
            } finally {
                observer?.disconnect()
                clearInterval(creep)
            }
        })()
        return () => {
            cancelled = true
            observer?.disconnect()
            clearInterval(creep)
            endVisit?.()
            player?.destroy()
        }
    }, [slug, playerSrc, tourVersion, offline])

    // Ease the visible bar toward the target so jumps read as smooth motion.
    useEffect(() => {
        if (loaderGone) return
        let raf = 0
        const tick = () => {
            setShown((s) => {
                const d = target.current - s
                return Math.abs(d) < 0.001 ? target.current : s + d * 0.12
            })
            raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(raf)
    }, [loaderGone])

    // Once ready and the bar has visibly reached 100%, fade the loader, then unmount it.
    const leaving = state === 'ready' && shown >= 0.999
    useEffect(() => {
        if (!leaving) return
        const t = setTimeout(() => setLoaderGone(true), 700)
        return () => clearTimeout(t)
    }, [leaving])

    return (
        <div style={{ position: 'fixed', inset: 0, background: '#000' }}>
            <div ref={ref} style={{ position: 'absolute', inset: 0 }} aria-label={name} />
            {state === 'ready' && (
                // hidden in VR, not unmounted: unmounting would stop an offline download
                <div hidden={inVR}>
                    <ContactBar slug={slug} name={name} own={contact}>
                        {offline && <OfflineSave slug={slug} playerVersion={playerVersion} assets={assets} />}
                    </ContactBar>
                </div>
            )}
            {!loaderGone && <TourLoader name={name} progress={shown} label={LABELS[stage]} error={state === 'error'} leaving={leaving} />}
        </div>
    )
}
