import DevelopersView, { developersCopy } from '@/app/_site/DevelopersView'
import { pageMeta } from '@/lib/i18n'

const c = developersCopy('ar')

export const metadata = pageMeta({ locale: 'ar', path: '/developers', title: c.metaTitle, description: c.metaDescription })

export default function Page() {
    return <DevelopersView locale="ar" />
}
