import PortfolioDemos, { portfolioCopy } from '@/app/_site/PortfolioDemos'
import { pageMeta } from '@/lib/i18n'

const c = portfolioCopy('en')

export const metadata = pageMeta({ locale: 'en', path: '/portfolio', title: "Portfolio: Live 3D and 360° Tours", description: c.lead })

export default function Page() {
    return <PortfolioDemos locale="en" />
}
