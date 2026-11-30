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
        <div className="relative aspect-video overflow-hidden rounded-[18px] border border-[rgba(205,176,131,0.35)] bg-black shadow-[0_0_0_1px_rgba(205,176,131,0.06),0_30px_90px_rgba(176,141,87,0.1),0_30px_80px_rgba(0,0,0,0.6)] max-860:aspect-4/5">
            {on ? (
                <iframe src={src} title={title} allow="fullscreen; xr-spatial-tracking; gyroscope; accelerometer" allowFullScreen className="block size-full border-0" />
            ) : (
                <button
                    type="button"
                    className="group/start relative block size-full cursor-pointer border-0 bg-black p-0 focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-bronze-light"
                    onClick={() => setOn(true)}
                >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={poster}
                        alt=""
                        loading="lazy"
                        className="size-full object-cover opacity-62 [transition:opacity_0.4s_var(--ease-soft),scale_0.8s_var(--ease-soft)] group-hover/start:scale-102 group-hover/start:opacity-80 group-focus-visible/start:scale-102 group-focus-visible/start:opacity-80 motion-reduce:transition-none"
                    />
                    <span className="absolute top-1/2 left-1/2 inline-flex -translate-1/2 items-center gap-3 rounded-full bg-bronze px-7.5 py-4.5 text-[18px] font-bold text-[#111] shadow-[0_0_0_10px_rgba(176,141,87,0.18),0_20px_50px_rgba(0,0,0,0.5)] max-860:px-5.5 max-860:py-3.5 max-860:text-[16px] max-860:whitespace-nowrap">
                        <svg className="max-w-none shrink-0" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                            <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
                        </svg>
                        {start}
                    </span>
                </button>
            )}
        </div>
    )
}
