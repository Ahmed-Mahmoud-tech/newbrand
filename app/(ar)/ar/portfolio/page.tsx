import PortfolioDemos, { portfolioCopy } from '@/app/_site/PortfolioDemos'
import { pageMeta } from '@/lib/i18n'

const c = portfolioCopy('ar')

export const metadata = pageMeta({ locale: 'ar', path: '/portfolio', title: "أعمالنا: جولات 3D و360° تقدر تجربها", description: c.lead })

export default function Page() {
    return <PortfolioDemos locale="ar" />
}
