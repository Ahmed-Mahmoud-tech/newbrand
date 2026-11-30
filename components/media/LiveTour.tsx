'use client'

import { useState } from 'react'

type Props = { src: string; poster: string; start: string; title: string }

/**
 * The demo tour, playable inside the home page. It loads only when the visitor asks for it, so the
 * page stays light and the tour never steals scrolling from someone who is just reading.
 */
export default function LiveTour({ src, poster, start, title }: Props) {
    const [on, setOn] = useState(false)
    return (
        <div className={`live-tour${on ? ' is-on' : ''}`}>
            {on ? (
                <iframe src={src} title={title} allow="fullscreen; xr-spatial-tracking; gyroscope; accelerometer" allowFullScreen />
            ) : (
                <button type="button" className="live-tour__start" onClick={() => setOn(true)}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={poster} alt="" loading="lazy" />
                    <span className="live-tour__play">
                        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                            <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
                        </svg>
                        {start}
                    </span>
                </button>
            )}
        </div>
    )
}
