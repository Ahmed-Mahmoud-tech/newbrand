/**
 * One visit to a tour: how long it was really watched, and the points walked through in order with
 * the seconds spent at each. Sent to app/api/visit while the visit lasts, always as the whole visit
 * so far, so a lost beacon costs nothing. The id is random per visit and never kept in the browser:
 * it can't tell who the visitor is, nor that two visits are the same person.
 */

/** No touch, key or move for this long: nobody is watching, the clock stops. */
const IDLE_MS = 60_000
/** In VR the page gets no pointer events, only moves between points. */
const IDLE_VR_MS = 5 * 60_000
/** Away longer than this and coming back is a new visit. */
const NEW_VISIT_MS = 30 * 60_000
const SEND_EVERY_MS = 30_000
/** Same limit in app/api/visit. */
const MAX_STEPS = 400

interface Player {
    readonly currentSweep: string
    on(type: 'sweepchange', cb: (e: { id: string }) => void): () => void
    on(type: 'modechange', cb: (e: { mode: string }) => void): () => void
    on(type: 'vrchange', cb: (e: { presenting: boolean }) => void): () => void
}

let current: { note(kind: 'click' | 'popup'): void } | null = null

/** A contact button tapped or a popup opened during the visit (called by track()). */
export const noteInVisit = (kind: 'click' | 'popup') => current?.note(kind)

/** Follow the visit until the returned function is called. */
export function recordVisit(slug: string, player: Player): () => void {
    // only missing outside https (a phone testing over the local network)
    if (typeof crypto.randomUUID !== 'function') return () => {}

    let id = ''
    let steps: { point: string; ms: number }[] = []
    let ms = 0
    let clicks = 0
    let popups = 0
    let device = matchMedia('(pointer: coarse)').matches ? 'mobile' : 'desktop'
    let sent = ''

    let visible = document.visibilityState === 'visible'
    let hiddenAt = Date.now()
    let presenting = false
    /** In the dollhouse nobody stands at a point: the time counts for the visit only. */
    let inside = true
    let full = false
    // Date.now(), not performance.now(): some browsers stop that one while the device sleeps
    let mark = Date.now()
    let lastInput = mark

    /** Add the time since the last call, up to where the visitor went idle. */
    const tick = () => {
        const now = Date.now()
        const until = Math.min(now, lastInput + (presenting ? IDLE_VR_MS : IDLE_MS))
        const d = Math.max(0, until - mark)
        mark = now
        if (!visible && !presenting) return
        ms += d
        if (inside && !full) steps[steps.length - 1].ms += d
    }

    const send = () => {
        tick()
        // opened in a background tab and not looked at yet: not a visit
        if (!visible && !presenting && ms === 0) return
        const body = JSON.stringify({
            i: id,
            s: slug,
            d: device,
            t: Math.round(ms / 1000),
            c: clicks,
            o: popups,
            p: steps.map((x) => [x.point, Math.round(x.ms / 1000)]),
        })
        if (body === sent) return
        sent = body
        try {
            if (navigator.sendBeacon?.('/api/visit', new Blob([body], { type: 'application/json' }))) return
        } catch {}
        fetch('/api/visit', { method: 'POST', body, keepalive: true, headers: { 'Content-Type': 'application/json' } }).catch(() => {})
    }

    const begin = () => {
        id = crypto.randomUUID()
        steps = [{ point: player.currentSweep, ms: 0 }]
        ms = clicks = popups = 0
        full = false
        mark = lastInput = Date.now()
        send()
    }

    const onInput = () => {
        tick()
        lastInput = mark
    }
    const onVisibility = () => {
        const now = document.visibilityState === 'visible'
        if (now === visible) return
        if (!now) {
            send() // while `visible` still says so: the time up to here counts
            visible = false
            hiddenAt = Date.now()
            return
        }
        tick()
        visible = true
        lastInput = mark
        if (!presenting && Date.now() - hiddenAt > NEW_VISIT_MS) begin()
        else send() // the first look at a tab opened in the background
    }

    begin()

    const off = [
        player.on('sweepchange', ({ id: point }) => {
            onInput()
            if (steps[steps.length - 1].point === point) return
            if (steps.length < MAX_STEPS) steps.push({ point, ms: 0 })
            else full = true
        }),
        player.on('modechange', ({ mode }) => {
            onInput()
            inside = mode === 'inside'
        }),
        player.on('vrchange', (e) => {
            onInput()
            presenting = e.presenting
            if (presenting) device = 'vr'
        }),
    ]
    const inputs = ['pointerdown', 'pointermove', 'touchmove', 'wheel', 'keydown'] as const
    // capture: the player may stop an event before it bubbles up here
    inputs.forEach((e) => window.addEventListener(e, onInput, { capture: true, passive: true }))
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('pagehide', send)
    const timer = setInterval(send, SEND_EVERY_MS)

    const me = {
        note(kind: 'click' | 'popup') {
            onInput()
            if (kind === 'popup') popups++
            else {
                clicks++
                send() // the tap may be leaving the page for WhatsApp or a call
            }
        },
    }
    current = me

    return () => {
        send()
        clearInterval(timer)
        off.forEach((f) => f())
        inputs.forEach((e) => window.removeEventListener(e, onInput, { capture: true }))
        document.removeEventListener('visibilitychange', onVisibility)
        window.removeEventListener('pagehide', send)
        if (current === me) current = null
    }
}
