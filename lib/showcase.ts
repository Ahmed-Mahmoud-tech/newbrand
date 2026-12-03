import fs from 'node:fs'
import path from 'node:path'

import type { StaticImageData } from 'next/image'

import { IMAGES } from '@/lib/images'
import type { Locale } from '@/lib/i18n'
import apartmentModelImg from '@/public/images/portfolio/apartment-model.webp'
import bathroomImg from '@/public/images/portfolio/bathroom.png'
import bedroomImg from '@/public/images/portfolio/bedroom.webp'
import duplexImg from '@/public/images/portfolio/duplex.webp'
import modernApartmentImg from '@/public/images/portfolio/modern-apartment.png'
import officeImg from '@/public/images/portfolio/office.png'

/**
 * The tours shown on /portfolio and in the home page strip. The 3D tours are demonstrations made
 * from CC BY 4.0 Sketchfab models (the licence requires crediting each author); the 360° tours were
 * captured on site. A tour shows only when its files exist under public/tours/<slug>, so a tour that
 * is not imported yet never becomes a broken link. Server-only (reads the file system).
 */

export type ShowcaseTour = {
    slug: string
    img: StaticImageData
    name: Record<Locale, string>
    model?: { title: string; author: string; url: string }
}

export const TOURS_3D: ShowcaseTour[] = [
    {
        slug: 'apartment-model',
        img: apartmentModelImg,
        name: { en: 'Apartment with a living room and open kitchen', ar: 'شقة بريسبشن ومطبخ مفتوح' },
        model: { title: 'Appartement', author: 'SrMonteiro', url: 'https://sketchfab.com/3d-models/appartement-6a7a5fe208344b2e8123a88923dbd5b3' },
    },
    {
        slug: 'duplex',
        img: duplexImg,
        name: { en: 'Duplex with a double-height living room', ar: 'دوبلكس بريسبشن دبل هايت' },
        model: { title: 'Duplex', author: 'SrMonteiro', url: 'https://sketchfab.com/3d-models/duplex-70ab4f4164b54afbad87f174f8b285c1' },
    },
    {
        slug: 'modern-apartment',
        img: modernApartmentImg,
        name: { en: 'Apartment', ar: 'شقة' },
        model: { title: 'Apartments', author: 'SrMonteiro', url: 'https://sketchfab.com/3d-models/apartments-6b81c0e9b2b34f9f892670a673f254db' },
    },
    {
        slug: 'bedroom',
        img: bedroomImg,
        name: { en: 'Master bedroom', ar: 'غرفة نوم ماستر' },
        model: { title: 'Bedroom', author: 'Kiem Truong', url: 'https://sketchfab.com/3d-models/bedroom-9918cac4e57640f0bd149fc3f614b505' },
    },
    {
        slug: 'bathroom',
        img: bathroomImg,
        name: { en: 'Modern Bathroom', ar: 'حمام عصري' },
    },
    {
        slug: 'office',
        img: officeImg,
        name: { en: 'Office Environment', ar: 'بيئة مكتب عصرية' },
    },
]

export const TOURS_360: ShowcaseTour[] = [
    { slug: 'the-circle', img: IMAGES.circleOffice, name: { en: 'The Circle, Alexandria', ar: 'ذا سيركل، إسكندرية' } },
    { slug: 'shaghof', img: IMAGES.shaghofWindow, name: { en: 'Shaghof, Alexandria', ar: 'شغوف، إسكندرية' } },
    { slug: 'king-gym', img: IMAGES.gymFloor, name: { en: 'King Gym, Alexandria', ar: 'كينج جيم، إسكندرية' } },
]

/** Number of viewpoints, or null when the tour is not on this site yet. */
export function tourSize(slug: string): number | null {
    const file = path.join(process.cwd(), 'public', 'tours', slug, 'tour.json')
    if (!fs.existsSync(file)) return null
    try {
        const t = JSON.parse(fs.readFileSync(file, 'utf8')) as { sweeps?: unknown[] }
        return Array.isArray(t.sweeps) ? t.sweeps.length : 0
    } catch {
        return 0
    }
}

/** The tours of a list that are live on this site, with their viewpoint count. */
export function liveTours(tours: ShowcaseTour[]) {
    return tours.map((t) => ({ ...t, size: tourSize(t.slug) })).filter((t): t is ShowcaseTour & { size: number } => t.size !== null)
}
