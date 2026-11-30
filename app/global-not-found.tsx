import type { Metadata } from 'next'
import Link from 'next/link'

import { arabic, sans, serif } from '@/components/layout/fonts'
import Wordmark from '@/components/layout/Wordmark'
import { button, linkArrow } from '@/components/ui/button'
import { ArrowIcon } from '@/components/ui/Icons'
import { ButtonRow, Container, Eyebrow, Heading, Lead } from '@/components/ui/primitives'
import ar from '@/lib/content/ar'
import en from '@/lib/content/en'
import { SITE_URL } from '@/lib/site'
import '@/styles/site.css'

/**
 * The 404 for any URL that matches no route. The site has several root layouts (English, Arabic,
 * tools), so this page brings its own <html> (next.config.js: experimental.globalNotFound).
 */
export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: `${en.notFound.title} | Gateverse`,
    robots: { index: false, follow: true },
}

export default function GlobalNotFound() {
    return (
        <html lang="en" dir="ltr">
            <body className={`${serif.variable} ${sans.variable} ${arabic.variable}`}>
                <main className="flex min-h-screen items-center bg-char-950 pt-[clamp(40px,6vw,88px)] pb-[clamp(48px,6vw,88px)] text-on-dark tone-dark">
                    <Container>
                        <Link href="/" aria-label="Gateverse">
                            <Wordmark />
                        </Link>
                        <Eyebrow className="mt-14">404</Eyebrow>
                        <Heading as="h1" size="page" className="max-w-[18ch] ar:max-w-[22ch]">
                            {en.notFound.title}
                        </Heading>
                        <Lead className="mt-6.5">{en.notFound.text}</Lead>
                        <ButtonRow className="mt-8.5">
                            <Link href="/" className={button({ variant: 'primary' })}>
                                {en.notFound.home}
                                <ArrowIcon />
                            </Link>
                        </ButtonRow>
                        <div lang="ar" dir="rtl" className="mt-14 border-t border-line-dark pt-8">
                            <Lead className="mt-6.5">
                                {ar.notFound.title}. {ar.notFound.text}
                            </Lead>
                            <p className="mt-4">
                                <Link href="/ar" className={linkArrow}>
                                    {ar.notFound.home}
                                    <ArrowIcon />
                                </Link>
                            </p>
                        </div>
                    </Container>
                </main>
            </body>
        </html>
    )
}
