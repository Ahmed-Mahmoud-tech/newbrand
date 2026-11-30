import { dict } from '@/lib/content'
import type { Locale } from '@/lib/i18n'
import { CONCEPT_SCENES } from '@/lib/portfolio'

import type { ViewerScene, ViewerText } from '@/components/media/ExperienceViewer'

export function viewerProps(locale: Locale): { scenes: ViewerScene[]; text: ViewerText; badge: string; posterAlt: string } {
    const t = dict(locale)
    return {
        scenes: CONCEPT_SCENES.map((s) => ({ id: s.id, src: s.src, preview: s.preview, yaw: s.yaw, label: s.label[locale] })),
        text: {
            label: t.viewer.label,
            hint: t.viewer.hint,
            hintTouch: t.viewer.hintTouch,
            loading: t.viewer.loading,
            fallback: t.viewer.fallback,
            scenes: t.viewer.scenes,
            fullscreen: t.viewer.fullscreen,
            exitFullscreen: t.viewer.exitFullscreen,
            zoomIn: t.viewer.zoomIn,
            zoomOut: t.viewer.zoomOut,
        },
        badge: t.common.concept,
        posterAlt: `${t.viewer.label}: ${CONCEPT_SCENES[0].label[locale]}`,
    }
}
