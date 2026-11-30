import Image from 'next/image'

import { cn } from '@/lib/cn'
import { BRAND, DESCRIPTOR } from '@/lib/site'
import markImg from '@/public/images/logo-mark.png'
import nameImg from '@/public/images/logo-name.png'

/** The Gateverse mark: a gold building inside an orbit ring. */
export function Mark({ className }: { className?: string }) {
    return <Image className={cn('h-8.5 w-auto', className)} src={markImg} alt="" aria-hidden="true" priority />
}

/** Wordmark with descriptor. Always set left to right, also on Arabic pages. */
export default function Wordmark({ descriptor = true, markClassName }: { descriptor?: boolean; markClassName?: string }) {
    return (
        <span className="inline-flex flex-none items-center gap-3 text-on-dark" dir="ltr">
            <Mark className={markClassName} />
            <span className="flex flex-col items-start leading-none">
                <Image className="h-6 w-auto self-start" src={nameImg} alt={BRAND} priority />
                {descriptor && <span className="mt-1.5 font-latin text-[8.5px]/none font-medium tracking-[0.24em] text-on-dark-dim uppercase max-420:hidden">{DESCRIPTOR}</span>}
            </span>
        </span>
    )
}
