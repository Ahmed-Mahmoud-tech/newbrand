'use client'

import { useEffect, useRef, useState } from 'react'

type Props = {
    mp4: string
    webm: string
    poster: string
    label: string
    playLabel: string
    pauseLabel: string
}

/** Muted looping tour preview. Starts on its own unless the visitor prefers reduced motion; always has a play/pause button. */
export default function HeroVideo({ mp4, webm, poster, label, playLabel, pauseLabel }: Props) {
    const ref = useRef<HTMLVideoElement>(null)
    const [playing, setPlaying] = useState(false)

    useEffect(() => {
        const v = ref.current
        if (!v) return
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        v.play().catch(() => setPlaying(false))
    }, [])

    const toggle = () => {
        const v = ref.current
        if (!v) return
        if (v.paused) v.play().catch(() => setPlaying(false))
        else v.pause()
    }

    return (
        <div className="hero-video">
            <video
                ref={ref}
                className="hero-video__media"
                muted
                loop
                playsInline
                preload="metadata"
                poster={poster}
                width={1280}
                height={720}
                aria-label={label}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
            >
                <source src={webm} type="video/webm" />
                <source src={mp4} type="video/mp4" />
            </video>
            <button type="button" className={`hero-video__toggle${playing ? ' is-playing' : ''}`} onClick={toggle} aria-label={playing ? pauseLabel : playLabel}>
                {playing ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                        <rect x="6" y="5" width="4" height="14" rx="1" />
                        <rect x="14" y="5" width="4" height="14" rx="1" />
                    </svg>
                ) : (
                    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                        <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
                    </svg>
                )}
            </button>
        </div>
    )
}
