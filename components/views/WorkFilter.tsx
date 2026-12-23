'use client'
import { useEffect, useState } from 'react'

import { button } from '@/components/ui/button'
import { Container } from '@/components/ui/primitives'

type Kind = '3d' | '360'
const KINDS: Kind[] = ['3d', '360']

/**
 * The 3D / 360 filter of /portfolio. Both panels are rendered on the server (so every tour link is
 * in the HTML) and the inactive one is hidden. 3D by default; ?type=360 opens on 360, and choosing a
 * filter updates the URL so it can be shared.
 */
export default function WorkFilter({ label, labels, panels }: { label: string; labels: Record<Kind, string>; panels: Record<Kind, React.ReactNode> }) {
    const [kind, setKind] = useState<Kind>('3d')

    useEffect(() => {
        if (new URLSearchParams(window.location.search).get('type') === '360') setKind('360')
    }, [])

    function choose(k: Kind) {
        setKind(k)
        const url = new URL(window.location.href)
        if (k === '360') url.searchParams.set('type', '360')
        else url.searchParams.delete('type')
        window.history.replaceState(null, '', url)
    }

    return (
        <>
            <Container className="pt-[clamp(32px,4vw,48px)]">
                <div role="group" aria-label={label} className="flex gap-3">
                    {KINDS.map((k) => (
                        <button
                            key={k}
                            type="button"
                            aria-pressed={kind === k}
                            onClick={() => choose(k)}
                            className={button({ variant: kind === k ? 'dark' : 'ghost', size: 'sm', className: 'min-w-20 font-latin' })}
                        >
                            {labels[k]}
                        </button>
                    ))}
                </div>
            </Container>
            {KINDS.map((k) => (
                <div key={k} hidden={kind !== k}>
                    {panels[k]}
                </div>
            ))}
        </>
    )
}
