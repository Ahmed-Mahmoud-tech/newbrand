import { createHash } from 'crypto'
import fs from 'fs'
import path from 'path'

const TOURS_DIR = path.join(process.cwd(), 'public', 'tours')
const SLUG = /^[a-z0-9][a-z0-9_-]{0,79}$/

/** Build leftovers the player never asks for; everything else in a tour's folder is served. */
const NOT_PLAYED = /(^|\/)(provenance|registration|model-report|build-report|scale|cubemap|mesh|meta)\.json$|(^|\/)(thumb\.jpg|README\.txt)$/i

export type TourFile = [path: string, bytes: number]
type Listing = { version: string; files: TourFile[] }

const memo = new Map<string, { at: number; listing: Listing }>()

/**
 * Every file the player can ask for in one tour, with sizes, and a version that changes when the
 * tour is re-imported. Hashed from names, sizes and tour.json's text rather than from the tiles'
 * contents: a re-import keeps the file names (so a URL cannot tell old from new), but re-encoding
 * a tour always changes some of its thousands of sizes.
 */
export function listTour(slug: string): Listing | null {
    if (!SLUG.test(slug)) return null
    const root = path.join(TOURS_DIR, slug)
    try {
        const manifest = path.join(root, 'tour.json')
        const at = fs.statSync(manifest).mtimeMs
        const known = memo.get(slug)
        if (known?.at === at) return known.listing

        const files: TourFile[] = []
        const walk = (dir: string, prefix: string) => {
            for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
                const rel = prefix + d.name
                if (d.isDirectory()) walk(path.join(dir, d.name), `${rel}/`)
                else if (!NOT_PLAYED.test(rel)) files.push([rel, fs.statSync(path.join(dir, d.name)).size])
            }
        }
        walk(root, '')
        files.sort((a, b) => (a[0] < b[0] ? -1 : 1))
        const version = createHash('sha256').update(JSON.stringify(files)).update(fs.readFileSync(manifest)).digest('hex').slice(0, 12)
        const listing = { version, files }
        memo.set(slug, { at, listing })
        return listing
    } catch {
        return null
    }
}

/** The tours in public/tours, for routes built once per tour at deploy time. */
export function tourSlugs(): string[] {
    try {
        return fs
            .readdirSync(TOURS_DIR, { withFileTypes: true })
            .filter((d) => d.isDirectory() && !d.name.startsWith('.') && fs.existsSync(path.join(TOURS_DIR, d.name, 'tour.json')))
            .map((d) => d.name)
    } catch {
        return []
    }
}

/**
 * Whether the owner allows "save for offline" (TourForge editor, Look tab, Features:
 * `customization.features.offline`; only `false` is ever stored, so unset = on).
 */
export function offlineAllowed(slug: string): boolean {
    if (!SLUG.test(slug)) return false
    try {
        const m = JSON.parse(fs.readFileSync(path.join(TOURS_DIR, slug, 'tour.json'), 'utf8')) as { customization?: { features?: { offline?: boolean } } }
        return m.customization?.features?.offline !== false
    } catch {
        return false
    }
}

export function tourName(slug: string): string | null {
    if (!SLUG.test(slug)) return null
    try {
        const m = JSON.parse(fs.readFileSync(path.join(TOURS_DIR, slug, 'tour.json'), 'utf8')) as { tour?: { name?: string } }
        return m.tour?.name || slug
    } catch {
        return null
    }
}
