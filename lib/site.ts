/**
 * Site-wide facts shared by metadata, JSON-LD, robots, sitemap and the footer.
 * Keep them identical everywhere: search engines and AI assistants cross-check them.
 */

/**
 * Production origin. Override per deploy with NEXT_PUBLIC_SITE_URL (no trailing slash).
 * The host redirects gateverse.net -> www.gateverse.net, so canonical URLs, the sitemap and
 * JSON-LD must use www: a canonical or sitemap URL that redirects is ignored by search engines.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.gateverse.net').replace(/\/+$/, '')

export const BRAND = 'Gateverse'
export const DESCRIPTOR = 'Immersive Real Estate Experiences'
export const DESCRIPTOR_AR = 'تجارب عقارية تفاعلية غامرة'

export const WHATSAPP_NUMBER = '201113232886'
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`
export const TELEPHONE = '+20-111-323-2886'
export const EMAIL = 'contact@gateverse.net'

/** Where the studio is based (on-site capture is arranged from here). */
export const BASE_CITY = { en: 'Alexandria, Egypt', ar: 'الإسكندرية، مصر' } as const

/** The pre-filled first WhatsApp message for a project enquiry. */
export const WHATSAPP_MESSAGE = {
    en: "Hello Gateverse, I'm interested in creating an immersive experience for my real estate project. I'd like to discuss the available solutions.",
    ar: 'مرحبًا Gateverse، أرغب في إنشاء تجربة تفاعلية غامرة لمشروعي العقاري، وأود مناقشة الحلول المتاحة.',
} as const

/** The pre-filled first WhatsApp message for each service. */
export const WHATSAPP_SERVICE = {
    '3d': {
        en: 'I have a project and want a 3D tour of it',
        ar: 'عندي مشروع وعايز أعمله جولة 3D',
    },
    '360': {
        en: 'I have a ready space and want a 360 tour of it',
        ar: 'عندي مكان جاهز وعايز أعمله جولة 360',
    },
} as const

/** wa.me link with a pre-filled message. */
export function whatsappLink(text: string): string {
    return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`
}

export const SOCIAL_LINKS = [
    {
        id: 'instagram',
        label: 'Instagram',
        labelAr: 'إنستجرام',
        url: 'https://www.instagram.com/gateverse_tour',
    },
    {
        id: 'facebook',
        label: 'Facebook',
        labelAr: 'فيسبوك',
        url: 'https://www.facebook.com/people/Gateverse/61594652920757/',
    },
    {
        id: 'linkedin',
        label: 'LinkedIn',
        labelAr: 'لينكد إن',
        url: 'https://www.linkedin.com/company/gateverse/',
    },
    {
        id: 'tiktok',
        label: 'TikTok',
        labelAr: 'تيك توك',
        url: 'https://www.tiktok.com/@gateverse_tour',
    },
] as const

/** Profiles that are the same entity as this site (schema.org `sameAs`). */
export const SAME_AS = SOCIAL_LINKS.map((s) => s.url)
