import Tours360View from '@/components/views/Tours360View'
import { dict, TOURS_360_PATH } from '@/lib/content'
import { pageMeta } from '@/lib/i18n'

const c = dict('ar').tours360

export const metadata = pageMeta({ locale: 'ar', path: TOURS_360_PATH, title: c.metaTitle, description: c.metaDescription })

export default function Page() {
    return <Tours360View locale="ar" />
}
