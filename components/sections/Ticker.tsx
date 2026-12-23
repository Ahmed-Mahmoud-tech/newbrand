/** A line of short items that moves sideways (pauses on hover; still for reduced motion). */
export default function Ticker({ items, label }: { items: string[]; label: string }) {
    return (
        <div className="group/ticker overflow-hidden border-y border-[rgba(205,176,131,0.18)] bg-[#0a0a0b] mask-fade-x py-5.5" aria-label={label}>
            <div className="flex w-max group-hover/ticker:[animation-play-state:paused] motion-safe:animate-ticker motion-safe:rtl:animate-ticker-rtl">
                {[0, 1].map((k) => (
                    <ul key={k} className="flex shrink-0" aria-hidden={k === 1 ? true : undefined}>
                        {items.map((item) => (
                            <li
                                key={item}
                                className="flex items-center gap-7 pe-7 text-[clamp(16px,1.5vw,20px)] font-semibold whitespace-nowrap text-on-dark after:size-1.75 after:rotate-45 after:bg-bronze after:content-['']"
                            >
                                {item}
                            </li>
                        ))}
                    </ul>
                ))}
            </div>
        </div>
    )
}
