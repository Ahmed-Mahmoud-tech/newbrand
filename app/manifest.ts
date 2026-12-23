import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'Gateverse | Immersive Real Estate Experiences',
        short_name: 'Gateverse',
        description: 'Interactive 3D tours from 360 renders, and 360° tours of ready spaces.',
        lang: 'en',
        dir: 'ltr',
        start_url: '/',
        display: 'standalone',
        background_color: '#0c0d0e',
        theme_color: '#0c0d0e',
        icons: [
            { src: '/images/icon-192.png', sizes: '192x192', type: 'image/png' },
            { src: '/images/icon-512.png', sizes: '512x512', type: 'image/png' },
            { src: '/images/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
    }
}
