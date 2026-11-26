import { permanentRedirect } from 'next/navigation'

/** Public prices were removed (Nov 2026): packages are sent as a PDF after a call. */
export default function Page() {
    permanentRedirect('/ar/contact')
}
