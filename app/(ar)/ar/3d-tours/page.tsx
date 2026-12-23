import Tours3DView from '@/components/views/Tours3DView'
import { dict, TOURS_3D_PATH } from '@/lib/content'
import { pageMeta } from '@/lib/i18n'

const c = dict('ar').tours3d

export const metadata = pageMeta({ locale: 'ar', path: TOURS_3D_PATH, title: c.metaTitle, description: c.metaDescription })

export default function Page() {
    return <Tours3DView locale="ar" />
}
