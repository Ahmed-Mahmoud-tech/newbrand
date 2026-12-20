'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import { hasPartial, NoSpaceError, offlineSupported, planSave, readSaved, removeSaved, saveTour, type Plan } from './offline'
import styles from './offlineSave.module.css'

type State = 'unsupported' | 'none' | 'partial' | 'saving' | 'saved' | 'outdated'

/** Chrome and Edge's install prompt; not in TypeScript's DOM types. */
type InstallEvent = Event & { prompt(): Promise<unknown> }

/** An edit this small (a renamed point, a new popup) is fetched without asking. */
const QUIET_UPDATE_BYTES = 10e6

/** Kept left to right inside the Arabic text, or it reads "MB 180". */
const mb = (bytes: number) => <bdi dir="ltr">{Math.max(1, Math.round(bytes / 1e6))} MB</bdi>

const ACTION = { none: 'احفظ', partial: 'كمّل الحفظ', outdated: 'حدّث', saved: '' }

/** "Save for offline": the button in the left column and its card. */
export default function OfflineSave({ slug, playerVersion, assets }: { slug: string; playerVersion: string; assets: string[] }) {
    const [state, setState] = useState<State>('unsupported')
    const [open, setOpen] = useState(false)
    const [plan, setPlan] = useState<Plan | null>(null)
    const [bytes, setBytes] = useState(0)
    const [progress, setProgress] = useState(0)
    const [error, setError] = useState('')
    const [install, setInstall] = useState<InstallEvent | null>(null)
    const [iphoneTab, setIphoneTab] = useState(false)
    const abort = useRef<AbortController | null>(null)

    const run = useCallback(
        async (known: Plan | null, quiet = false) => {
            if (abort.current) return
            const ctl = new AbortController()
            abort.current = ctl
            setError('')
            setProgress(0)
            if (!quiet) setState('saving')
            // a locked phone stops downloading
            const lock = quiet ? null : await navigator.wakeLock?.request('screen').catch(() => null)
            try {
                const todo = known ?? (await planSave(slug))
                const saved = await saveTour(slug, todo, { player: playerVersion, assets, signal: ctl.signal, onProgress: setProgress })
                setBytes(saved.bytes)
                setState('saved')
            } catch (e) {
                if (!quiet && !ctl.signal.aborted) {
                    console.error('[offline]', e)
                    setError(e instanceof NoSpaceError ? 'مفيش مساحة كفاية على الجهاز.' : 'التحميل وقف. اتأكد من الإنترنت وكمّل من نفس المكان.')
                }
                const saved = await readSaved(slug).catch(() => null)
                if (saved) setState(saved.stale ? 'outdated' : 'saved')
                else setState((await hasPartial(slug).catch(() => false)) ? 'partial' : 'none')
            } finally {
                abort.current = null
                setPlan(null)
                void lock?.release().catch(() => {})
            }
        },
        [slug, playerVersion, assets],
    )

    // What is on this device already; a small change is brought in without asking.
    useEffect(() => {
        if (!offlineSupported()) return
        let cancelled = false
        ;(async () => {
            const saved = await readSaved(slug)
            const partial = !saved && (await hasPartial(slug))
            if (cancelled) return
            const ua = navigator.userAgent
            const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
            setIphoneTab(ios && !window.matchMedia('(display-mode: standalone)').matches)
            if (!saved) return setState(partial ? 'partial' : 'none')
            setBytes(saved.bytes)
            setState(saved.stale ? 'outdated' : 'saved')
            const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
            if ((!saved.stale && saved.player === playerVersion) || !navigator.onLine || saveData) return
            const todo = await planSave(slug)
            if (!cancelled && todo.missingBytes <= QUIET_UPDATE_BYTES) await run(todo, true)
        })().catch(() => {})
        return () => {
            cancelled = true
            abort.current?.abort()
        }
    }, [slug, playerVersion, run])

    useEffect(() => {
        const onPrompt = (e: Event) => {
            e.preventDefault()
            setInstall(e as InstallEvent)
        }
        const onInstalled = () => setInstall(null)
        window.addEventListener('beforeinstallprompt', onPrompt)
        window.addEventListener('appinstalled', onInstalled)
        return () => {
            window.removeEventListener('beforeinstallprompt', onPrompt)
            window.removeEventListener('appinstalled', onInstalled)
        }
    }, [])

    // the size, once someone looks
    const needsPlan = open && !plan && !error && (state === 'none' || state === 'partial' || state === 'outdated')
    useEffect(() => {
        if (!needsPlan) return
        let cancelled = false
        planSave(slug).then(
            (p) => !cancelled && setPlan(p),
            () => !cancelled && setError('محتاج إنترنت علشان تحفظ الجولة.'),
        )
        return () => {
            cancelled = true
        }
    }, [needsPlan, slug])

    if (state === 'unsupported') return null

    const remove = async () => {
        await removeSaved(slug)
        setError('')
        setPlan(null)
        setState('none')
    }
    const pct = Math.round(progress * 100)
    const title = state === 'saved' ? 'الجولة محفوظة بدون إنترنت' : state === 'saving' ? `جاري الحفظ ${pct}%` : 'احفظ الجولة بدون إنترنت'

    return (
        <>
            <button
                type="button"
                className={`${styles.btn} ${state === 'saved' ? styles.saved : ''}`}
                onClick={() => {
                    setError('')
                    setOpen((o) => !o)
                }}
                aria-expanded={open}
                aria-label={title}
                title={title}
            >
                {state === 'saving' ? (
                    <span className={styles.pct}>{pct}%</span>
                ) : (
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d={state === 'saved' ? 'M5 12.5l4.5 4.5L19 7.5' : 'M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 19.5h14'} />
                    </svg>
                )}
            </button>

            {open && (
                <section className={styles.card} aria-label="حفظ الجولة بدون إنترنت">
                    <header className={styles.head}>
                        <h2>{state === 'saved' ? 'محفوظة على الجهاز' : 'حفظ بدون إنترنت'}</h2>
                        <button type="button" className={styles.close} onClick={() => setOpen(false)} aria-label="إغلاق">
                            ×
                        </button>
                    </header>

                    {state === 'saving' ? (
                        <>
                            <div className={styles.track} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="تقدّم الحفظ">
                                <div className={styles.fill} style={{ width: `${pct}%` }} />
                            </div>
                            <p>سيب الصفحة مفتوحة لحد ما يخلص. تقدر تكمّل الجولة عادي.</p>
                            <button type="button" className={styles.quiet} onClick={() => abort.current?.abort()}>
                                إيقاف
                            </button>
                        </>
                    ) : (
                        <>
                            <p>
                                {state === 'saved' ? (
                                    <>افتح نفس اللينك من غير إنترنت والجولة هتشتغل. المساحة {mb(bytes)}.</>
                                ) : state === 'outdated' ? (
                                    'الجولة اتحدّثت بعد ما حفظتها. حدّث النسخة المحفوظة.'
                                ) : (
                                    'نزّل الجولة على الجهاز، وافتحها بعد كده من نفس اللينك من غير إنترنت.'
                                )}
                            </p>
                            {iphoneTab && (
                                <p className={styles.hint}>
                                    على الآيفون: اضغط مشاركة، ثم «إضافة إلى الشاشة الرئيسية»، وافتح الجولة من هناك واحفظها. من غيرها ممكن Safari يمسحها بعد أسبوع.
                                </p>
                            )}
                            {error && (
                                <p className={styles.error} role="alert">
                                    {error}
                                </p>
                            )}
                            <div className={styles.actions}>
                                {state !== 'saved' && (
                                    <button type="button" className={styles.main} onClick={() => run(plan)}>
                                        {ACTION[state]}
                                        {plan && <> ({mb(plan.missingBytes)})</>}
                                    </button>
                                )}
                                {state === 'saved' && install && (
                                    <button type="button" className={styles.main} onClick={() => install.prompt().finally(() => setInstall(null))}>
                                        ثبّتها كتطبيق
                                    </button>
                                )}
                                {state !== 'none' && (
                                    <button type="button" className={styles.quiet} onClick={remove}>
                                        امسح من الجهاز
                                    </button>
                                )}
                            </div>
                        </>
                    )}
                </section>
            )}
        </>
    )
}
