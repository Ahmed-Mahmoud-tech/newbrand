/**
 * Per server instance: blunts a script hammering one counter. Not persisted anywhere.
 * Returns a function that is true once `key` was seen more than `max` times in ten minutes.
 */
const WINDOW_MS = 10 * 60_000

export function rateLimiter(max: number): (key: string) => boolean {
    const recent = new Map<string, { n: number; until: number }>()
    return (key) => {
        const now = Date.now()
        const r = recent.get(key)
        if (!r || r.until < now) {
            if (recent.size > 5000) recent.clear()
            recent.set(key, { n: 1, until: now + WINDOW_MS })
            return false
        }
        r.n++
        return r.n > max
    }
}
