'use client'

import { useEffect, useRef, useState } from 'react'
import type * as THREE from 'three'

/**
 * Runs a small three.js scene in a canvas for the home page's two service objects.
 * three.js is loaded only when the canvas first comes near the screen, the loop runs only while it
 * is on screen, and with reduced motion the scene is drawn once and kept still.
 */

export type Three = typeof THREE

export type Scene = {
    /** Called every frame with the seconds since start; omitted for a still scene. */
    tick?: (t: number, dt: number) => void
    dispose?: () => void
}

export type Setup = (ctx: { three: Three; renderer: THREE.WebGLRenderer; scene: THREE.Scene; camera: THREE.PerspectiveCamera; still: boolean }) => Promise<Scene> | Scene

export function useStage(setup: Setup) {
    const ref = useRef<HTMLCanvasElement>(null)
    const [ready, setReady] = useState(false)

    useEffect(() => {
        const canvas = ref.current
        if (!canvas) return
        let cancelled = false
        let cleanup = () => {}

        const start = async () => {
            const three = await import('three')
            if (cancelled) return
            const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
            let renderer: THREE.WebGLRenderer
            try {
                renderer = new three.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' })
            } catch {
                return // no WebGL: the poster behind the canvas stays
            }
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
            renderer.outputColorSpace = three.SRGBColorSpace
            renderer.toneMapping = three.ACESFilmicToneMapping
            const scene = new three.Scene()
            const camera = new three.PerspectiveCamera(32, 1, 0.05, 200)

            const resize = () => {
                const { clientWidth: w, clientHeight: h } = canvas
                if (!w || !h) return
                renderer.setSize(w, h, false)
                camera.aspect = w / h
                camera.updateProjectionMatrix()
            }
            resize()

            let s: Scene
            try {
                s = await setup({ three, renderer, scene, camera, still })
            } catch {
                renderer.dispose()
                return
            }
            if (cancelled) {
                s.dispose?.()
                renderer.dispose()
                return
            }

            let visible = true
            let raf = 0
            let last = performance.now()
            let t = 0
            const frame = (now: number) => {
                const dt = Math.min((now - last) / 1000, 0.1)
                last = now
                t += dt
                s.tick?.(t, dt)
                renderer.render(scene, camera)
                if (visible && !still) raf = requestAnimationFrame(frame)
            }
            const play = () => {
                cancelAnimationFrame(raf)
                last = performance.now()
                raf = requestAnimationFrame(frame)
            }
            play()
            setReady(true)

            const io = new IntersectionObserver(([e]) => {
                visible = e.isIntersecting
                if (visible) play()
            })
            io.observe(canvas)
            const ro = new ResizeObserver(() => {
                resize()
                if (still) renderer.render(scene, camera)
            })
            ro.observe(canvas)

            cleanup = () => {
                cancelAnimationFrame(raf)
                io.disconnect()
                ro.disconnect()
                s.dispose?.()
                scene.traverse((o) => {
                    const m = o as THREE.Mesh
                    m.geometry?.dispose()
                    const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : []
                    for (const mat of mats) {
                        for (const v of Object.values(mat)) if (v && typeof v === 'object' && 'isTexture' in v) (v as THREE.Texture).dispose()
                        mat.dispose()
                    }
                })
                renderer.dispose()
            }
        }

        // load only when the object is about to come into view
        const near = new IntersectionObserver(
            ([e]) => {
                if (!e.isIntersecting) return
                near.disconnect()
                start()
            },
            { rootMargin: '300px' },
        )
        near.observe(canvas)

        return () => {
            cancelled = true
            near.disconnect()
            cleanup()
        }
        // setup is a module-level function per object
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return { ref, ready }
}

/** Fetches a gzip-compressed file from the tours folder and returns its bytes. */
export async function fetchGz(url: string): Promise<ArrayBuffer> {
    const res = await fetch(url)
    if (!res.ok || !res.body) throw new Error(`${res.status} ${url}`)
    return new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
}
