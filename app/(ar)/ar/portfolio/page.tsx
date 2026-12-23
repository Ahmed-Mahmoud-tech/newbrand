import PortfolioView from '@/components/views/PortfolioView'
import { dict } from '@/lib/content'
import { pageMeta } from '@/lib/i18n'

const c = dict('ar').portfolioPage

export const metadata = pageMeta({ locale: 'ar', path: '/portfolio', title: c.metaTitle, description: c.metaDescription })

export default function Page() {
    return <PortfolioView locale="ar" />
}
