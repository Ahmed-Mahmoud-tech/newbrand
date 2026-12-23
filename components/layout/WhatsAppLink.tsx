'use client'
import { usePathname } from 'next/navigation'

import { TOURS_360_PATH, TOURS_3D_PATH } from '@/lib/content'
import type { Locale } from '@/lib/i18n'
import { WHATSAPP_MESSAGE, WHATSAPP_SERVICE, whatsappLink } from '@/lib/site'

/**
 * A WhatsApp link (footer contact line and floating button) whose pre-filled message matches the
 * page: the 3D message on /3d-tours, the 360° message on /360-tours, the general message elsewhere.
 */
export default function WhatsAppLink({ locale, ...props }: { locale: Locale } & Omit<React.ComponentPropsWithoutRef<'a'>, 'href'>) {
    const pathname = (usePathname() || '/').replace(/^\/ar(?=\/|$)/, '') || '/'
    const text = pathname === TOURS_3D_PATH ? WHATSAPP_SERVICE['3d'][locale] : pathname === TOURS_360_PATH ? WHATSAPP_SERVICE['360'][locale] : WHATSAPP_MESSAGE[locale]
    return <a href={whatsappLink(text)} target="_blank" rel="noopener noreferrer" {...props} />
}
