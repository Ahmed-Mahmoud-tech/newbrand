const isDev = process.env.NODE_ENV === 'development'

// Hosts of the ad/analytics tags (lib/pixels.ts, loaded on marketing pages only).
const PIXEL_SCRIPT = 'https://www.googletagmanager.com https://connect.facebook.net https://analytics.tiktok.com'
const PIXEL_CONNECT =
    'https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.facebook.com https://connect.facebook.net https://analytics.tiktok.com https://*.tiktok.com'
const PIXEL_IMG = 'https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://www.facebook.com https://analytics.tiktok.com'

/**
 * Content-Security-Policy. `'unsafe-inline'` scripts are required by the App Router's inline
 * hydration payload unless every page is rendered per request with a nonce, which would give up
 * static rendering. JSON-LD blocks are data, not scripts, and are not affected by CSP.
 */
function csp(frameAncestors) {
    return [
        "default-src 'self'",
        `script-src 'self' 'unsafe-inline' ${PIXEL_SCRIPT}${isDev ? " 'unsafe-eval'" : ''}`,
        "style-src 'self' 'unsafe-inline'",
        `img-src 'self' data: blob: ${PIXEL_IMG}`,
        "font-src 'self' data:",
        // the TourForge player fetches tour.json / panoramas from this origin and may use blob: URLs
        `connect-src 'self' blob: data: ${PIXEL_CONNECT}${isDev ? ' ws: wss:' : ''}`,
        "media-src 'self' blob: data:",
        "worker-src 'self' blob:",
        // 'self': the home page embeds this site's own demo tour (components/media/LiveTour.tsx)
        "frame-src 'self' https://my.matterport.com https://*.matterport.com",
        `frame-ancestors ${frameAncestors}`,
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        ...(isDev ? [] : ['upgrade-insecure-requests']),
    ].join('; ')
}

const securityHeaders = [
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
    { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
    { key: 'X-DNS-Prefetch-Control', value: 'on' },
    {
        // Motion sensors / XR only for this site and the Matterport embed; nothing may use the
        // camera, microphone or location.
        key: 'Permissions-Policy',
        value: [
            'camera=()',
            'microphone=()',
            'geolocation=()',
            'payment=()',
            'usb=()',
            'xr-spatial-tracking=(self "https://my.matterport.com")',
            'gyroscope=(self "https://my.matterport.com")',
            'accelerometer=(self "https://my.matterport.com")',
            'magnetometer=(self "https://my.matterport.com")',
            'fullscreen=(self "https://my.matterport.com")',
        ].join(', '),
    },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
    // NEXT_DIST_DIR lets a production build run beside `next dev` without overwriting its .next
    distDir: process.env.NEXT_DIST_DIR || '.next',
    // a stray lockfile higher up the drive otherwise becomes the tracing root
    outputFileTracingRoot: __dirname,
    // Vercel stores every function's traced files with every deployment. The fs reads below
    // (public/tours/<slug>/tour.json, player.js) made Next trace the whole public/tours tree
    // (~750 MB of panoramas and meshes) into the tour page and the admin API, so each deploy
    // added ~1.5 GB of Functions Storage. Those files are served statically; the functions only
    // read tour.json and player.js. The admin API is local-only (403 in production).
    outputFileTracingExcludes: {
        '/tour/[slug]': ['public/tours/*/sweeps/**', 'public/tours/*/mesh/**', 'public/tours/*/custom/**', 'public/videos/**'],
        '/api/admin/tours': ['public/**'],
        // both prebuilt per tour: lib/tourFiles.ts reads the folder at build time
        '/tour/[slug]/manifest.webmanifest': ['public/tours/*/sweeps/**', 'public/tours/*/mesh/**', 'public/tours/*/custom/**', 'public/videos/**'],
        '/api/tour/[slug]/offline': ['public/**'],
    },
    poweredByHeader: false,
    reactStrictMode: true,
    // The site has several root layouts (app/(en), app/(ar)/ar, app/(tools)); unmatched URLs render
    // app/global-not-found.tsx, which brings its own <html>.
    experimental: { globalNotFound: true },

    // Nov 2026: solutions reduced to two products; old pages point to the closest one.
    async redirects() {
        const moved = [
            ['off-plan-experiences', '/3d-tours'],
            ['interactive-showrooms', '/3d-tours'],
            ['interactive-masterplans', '/contact'],
            ['digital-presentations', '/contact'],
            // Dec 2026: each service has its own page
            ['3d-walkthroughs', '/3d-tours'],
            ['360-virtual-tours', '/360-tours'],
        ]
        const pages = moved.flatMap(([slug, to]) => [
            { source: `/solutions/${slug}`, destination: to, permanent: true },
            { source: `/ar/solutions/${slug}`, destination: `/ar${to}`, permanent: true },
        ])
        // Public prices were removed (Nov 2026): packages are sent as a PDF after a call.
        pages.push({ source: '/pricing', destination: '/contact', permanent: true }, { source: '/ar/pricing', destination: '/ar/contact', permanent: true })
        // The home page now carries the services, the demo and the developer pitch. Permanent
        // (308) so search engines drop the old URLs instead of keeping them with home content.
        const merged = [
            ['/solutions', '/#services'],
            ['/developers', '/'],
        ].flatMap(([from, to]) => [
            { source: from, destination: to, permanent: true },
            { source: `/ar${from}`, destination: `/ar${to.replace(/^\/(?=#|$)/, '')}`, permanent: true },
        ])
        return [...pages, ...merged]
    },

    async headers() {
        return [
            { source: '/:path*', headers: securityHeaders },
            // Everything except tour pages: no framing by other sites (clickjacking).
            {
                source: '/((?!tour/).*)',
                headers: [
                    { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
                    { key: 'Content-Security-Policy', value: csp("'self'") },
                ],
            },
            // Tour pages are meant to be embedded (iframe) on agents' and portals' websites.
            { source: '/tour/:slug*', headers: [{ key: 'Content-Security-Policy', value: csp('*') }] },

            // Keep private tools out of search results even if a link leaks.
            { source: '/admin', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
            { source: '/api/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
            // Each client's stats link is private: never indexed, never sent on as a referrer.
            {
                source: '/stats/:token*',
                headers: [
                    { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
                    { key: 'Referrer-Policy', value: 'no-referrer' },
                    { key: 'Cache-Control', value: 'private, no-store' },
                ],
            },

            // Static assets from public/ (Next serves them with max-age=0 by default). Not
            // content-hashed, so browsers revalidate daily; the CDN copy is replaced on deploy.
            {
                source: '/images/:path*',
                headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
            },
            {
                source: '/tours/:path*',
                headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
            },
            // The offline service worker: a fix must reach phones that already saved a tour.
            { source: '/sw.js', headers: [{ key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' }] },
            // Re-importing a tour replaces these in place, so keep them fresher.
            {
                source: '/tours/:slug/tour.json',
                headers: [{ key: 'Cache-Control', value: 'public, max-age=300, stale-while-revalidate=86400' }],
            },
            // The TourForge editor's uploads (logo, disc under the camera, image spots, music) are
            // content-addressed, custom/<sha256>.<ext>: a changed file gets a new name, so a copy
            // can never be stale. Lighthouse flagged the day-long lifetime (2026-12-02).
            {
                source: '/tours/:slug/custom/:file',
                headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
            },
            // player.js is loaded as ?v=<content hash> (app/(tools)/tour/[slug]/page.tsx): Cloudflare in
            // front of Vercel rewrites this header to 4 hours and caches the file at the edge, so
            // no header here could stop a stale player; a new URL per version does.
            {
                source: '/tourforge/:path*',
                headers: [{ key: 'Cache-Control', value: 'public, max-age=3600, stale-while-revalidate=86400' }],
            },
            // ...and that versioned URL never changes content.
            {
                source: '/tourforge/player.js',
                has: [{ type: 'query', key: 'v' }],
                headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
            },
        ]
    },
}

module.exports = nextConfig
