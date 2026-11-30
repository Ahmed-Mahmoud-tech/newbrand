'use client'

import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/cn'

type Props = {
    /** Folder of one viewpoint inside a tour, e.g. /tours/apartment-model/sweeps/s_03 */
    sweep: string
    /** Where the camera looks first, in radians. */
    startYaw?: number
    hint: string
}

/**
 * The hero background: one real viewpoint of the demo tour, drawn with a tiny WebGL cubemap
 * renderer (no library). It turns slowly on its own and the visitor can drag to look around.
 * Faces load at 1024 px first; on large screens the 2048 px tiles replace them once the page is idle.
 * Face order is the GL one (+X, -X, +Y, -Y, +Z, -Z); the images are mirrored on X, hence flip.
 */
export default function PanoHero({ sweep, startYaw = -1.57, hint }: Props) {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const [ready, setReady] = useState(false)
    const [touched, setTouched] = useState(false)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' })
        if (!gl) return

        const vs = 'attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}'
        const fs =
            'precision highp float;varying vec2 v;uniform samplerCube c;uniform float yaw,pitch,t,asp;' +
            'void main(){vec3 d=normalize(vec3(v.x*t*asp,v.y*t,-1.));' +
            'float cp=cos(pitch),sp=sin(pitch);d=vec3(d.x,d.y*cp-d.z*sp,d.y*sp+d.z*cp);' +
            'float cy=cos(yaw),sy=sin(yaw);d=vec3(d.x*cy+d.z*sy,d.y,-d.x*sy+d.z*cy);' +
            'gl_FragColor=textureCube(c,d*vec3(-1.,1.,1.));}'
        const shader = (type: number, src: string) => {
            const s = gl.createShader(type)!
            gl.shaderSource(s, src)
            gl.compileShader(s)
            return s
        }
        const prog = gl.createProgram()!
        gl.attachShader(prog, shader(gl.VERTEX_SHADER, vs))
        gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, fs))
        gl.linkProgram(prog)
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
        gl.useProgram(prog)
        const buf = gl.createBuffer()
        gl.bindBuffer(gl.ARRAY_BUFFER, buf)
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
        const loc = gl.getAttribLocation(prog, 'p')
        gl.enableVertexAttribArray(loc)
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
        const tex = gl.createTexture()
        gl.bindTexture(gl.TEXTURE_CUBE_MAP, tex)
        gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
        gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
        gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
        gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
        const uYaw = gl.getUniformLocation(prog, 'yaw')
        const uPitch = gl.getUniformLocation(prog, 'pitch')
        const uT = gl.getUniformLocation(prog, 't')
        const uAsp = gl.getUniformLocation(prog, 'asp')

        let alive = true
        let loaded = false
        let visible = true
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const view = { yaw: startYaw, pitch: -0.06 }
        let idleUntil = 0

        const draw = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
            const w = Math.round(canvas.clientWidth * dpr)
            const h = Math.round(canvas.clientHeight * dpr)
            if (!w || !h) return
            if (canvas.width !== w || canvas.height !== h) {
                canvas.width = w
                canvas.height = h
            }
            const asp = w / h
            const fov = asp >= 1 ? 1.0 : 1.55
            gl.viewport(0, 0, w, h)
            gl.uniform1f(uYaw, view.yaw)
            gl.uniform1f(uPitch, view.pitch)
            gl.uniform1f(uT, Math.tan(fov / 2))
            gl.uniform1f(uAsp, asp)
            gl.drawArrays(gl.TRIANGLES, 0, 3)
        }

        const load = (src: string) =>
            new Promise<HTMLImageElement>((res, rej) => {
                const im = new Image()
                im.onload = () => res(im)
                im.onerror = rej
                im.src = src
            })
        const upload = (f: number, img: TexImageSource) => {
            gl.bindTexture(gl.TEXTURE_CUBE_MAP, tex)
            gl.texImage2D(gl.TEXTURE_CUBE_MAP_POSITIVE_X + f, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img)
        }
        const faces = [0, 1, 2, 3, 4, 5]

        Promise.all(faces.map((f) => load(`${sweep}/1024_face${f}_0_0.webp`)))
            .then((imgs) => {
                if (!alive) return
                imgs.forEach((im, f) => upload(f, im))
                loaded = true
                draw()
                setReady(true)
                if (window.innerWidth < 900) return
                // Sharper faces on large screens, once the page has settled.
                const sharpen = async () => {
                    const maxSize = gl.getParameter(gl.MAX_CUBE_MAP_TEXTURE_SIZE) as number
                    if (maxSize < 2048) return
                    const stitched = await Promise.all(
                        faces.map(async (f) => {
                            const c = document.createElement('canvas')
                            c.width = c.height = 2048
                            const ctx = c.getContext('2d')!
                            const tiles = []
                            for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) tiles.push({ x, y, im: load(`${sweep}/2048_face${f}_${x}_${y}.webp`) })
                            for (const t of tiles) ctx.drawImage(await t.im, t.x * 512, t.y * 512)
                            return c
                        }),
                    )
                    if (!alive) return
                    stitched.forEach((c, f) => upload(f, c))
                    draw()
                }
                const w = window as Window & { requestIdleCallback?: (cb: () => void) => number }
                const run = () => sharpen().catch(() => {})
                if (w.requestIdleCallback) w.requestIdleCallback(run)
                else setTimeout(run, 1500)
            })
            .catch(() => {})

        let last = performance.now()
        let raf = 0
        const tick = (now: number) => {
            const dt = Math.min((now - last) / 1000, 0.1)
            last = now
            if (loaded && visible) {
                if (!reduce && now > idleUntil) view.yaw += dt * 0.045
                draw()
            }
            raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)

        // Drag to look around. Horizontal drags turn; vertical page scrolling stays native on touch.
        let drag: { x: number; y: number; yaw: number; pitch: number } | null = null
        const host = canvas.parentElement!
        const down = (e: PointerEvent) => {
            if ((e.target as HTMLElement).closest('a,button')) return
            drag = { x: e.clientX, y: e.clientY, yaw: view.yaw, pitch: view.pitch }
            setTouched(true)
        }
        const move = (e: PointerEvent) => {
            if (!drag) return
            const k = 2.2 / Math.max(canvas.clientHeight, 1)
            view.yaw = drag.yaw - (e.clientX - drag.x) * k
            view.pitch = Math.max(-0.7, Math.min(0.6, drag.pitch + (e.clientY - drag.y) * k))
            idleUntil = performance.now() + 4000
        }
        const up = () => {
            drag = null
        }
        host.addEventListener('pointerdown', down)
        window.addEventListener('pointermove', move)
        window.addEventListener('pointerup', up)
        window.addEventListener('pointercancel', up)

        const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
        io.observe(canvas)
        const onVis = () => (last = performance.now())
        document.addEventListener('visibilitychange', onVis)

        return () => {
            alive = false
            cancelAnimationFrame(raf)
            io.disconnect()
            host.removeEventListener('pointerdown', down)
            window.removeEventListener('pointermove', move)
            window.removeEventListener('pointerup', up)
            window.removeEventListener('pointercancel', up)
            document.removeEventListener('visibilitychange', onVis)
        }
    }, [sweep, startYaw])

    return (
        <>
            <canvas
                ref={canvasRef}
                className={cn('absolute inset-0 -z-2 block size-full opacity-0 transition-opacity duration-1400 ease-soft', ready && 'opacity-100')}
                aria-hidden="true"
            />
            <p
                className={cn(
                    'pointer-events-none absolute top-[clamp(24px,6vh,56px)] left-1/2 z-1 inline-flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-[rgba(12,13,14,0.55)] px-4.5 py-2.5 text-[14px] whitespace-nowrap text-on-dark backdrop-blur-[10px] transition-opacity duration-600 ease-soft max-860:top-4.5',
                    touched && 'opacity-0',
                )}
                aria-hidden="true"
            >
                <svg
                    className="motion-safe:animate-hint-sway"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M8 9 4 12l4 3M16 9l4 3-4 3M4 12h16" />
                </svg>
                {hint}
            </p>
        </>
    )
}
