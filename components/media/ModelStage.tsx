'use client'

import { useState } from 'react'
import type * as THREE from 'three'
import { fetchGz, useStage, type Setup } from './stage'

/**
 * The 3D service's object on the home page: the real model of our 3D demo apartment (built from
 * 360 renders of a design, never built), shown as a dollhouse that turns slowly. Gold pins stand on
 * the points the renders were taken from, joined by the tour's own path. Decorative; the parent
 * gives it an accessible label.
 */

/** The home page shows the 3D demo apartment; other pages can pass another tour. */
const DEFAULT_TOUR = 'apartment-model'
/** Cut the model below the ceiling so the rooms show from above, like a dollhouse. */
const DEFAULT_CUT = 2.05

type Tour = { sweeps: { id: string; position: [number, number, number]; floorY?: number }[]; graph?: unknown }

/** Pairs of sweep ids joined in the tour, whatever shape the graph is stored in. */
function edges(tour: Tour): [string, string][] {
    const g = tour.graph as Record<string, unknown> | unknown[] | undefined
    const out: [string, string][] = []
    if (Array.isArray(g)) {
        for (const e of g as Record<string, unknown>[]) {
            const a = (e.from ?? e.a ?? e.source) as string | undefined
            const b = (e.to ?? e.b ?? e.target) as string | undefined
            if (a && b) out.push([a, b])
        }
    } else if (g && typeof g === 'object') {
        const list = (g.edges ?? g.links) as Record<string, unknown>[] | undefined
        if (Array.isArray(list)) return edges({ ...tour, graph: list })
        for (const [a, v] of Object.entries(g)) {
            const nb = Array.isArray(v) ? v : (((v as Record<string, unknown>)?.neighbors as unknown[]) ?? [])
            for (const b of nb) {
                const id = typeof b === 'string' ? b : ((b as Record<string, unknown>)?.id as string)
                if (id && a < id) out.push([a, id])
            }
        }
    }
    return out
}

const makeSetup =
    (BASE: string, CUT: number, TRIM: number): Setup =>
    async ({ three, renderer, scene, camera, still }) => {
        const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js')
        const [bytes, tour] = await Promise.all([fetchGz(`${BASE}/mesh/model-preview.glb.gz`), fetch(`${BASE}/tour.json`).then((r) => r.json() as Promise<Tour>)])
        const gltf = await new GLTFLoader().parseAsync(bytes, '')
        const model = gltf.scene

        // floor height: the middle of the points' floors (a stray fragment below it must not move the model)
        const floors = tour.sweeps.map((s) => s.floorY ?? 0).sort((a, b) => a - b)
        const floorY = floors[Math.floor(floors.length / 2)] ?? 0

        // clipping, in the model's own space: below the ceiling, above the floor, and (with trim)
        // within reach of the points, which drops stray fragments a capture can leave outside the space
        const V = (x: number, y: number, z: number) => new three.Vector3(x, y, z)
        const local = [new three.Plane(V(0, -1, 0), CUT), new three.Plane(V(0, 1, 0), -(floorY - 0.25))]
        const box = new three.Box3().setFromObject(model)
        if (TRIM) {
            const xs = tour.sweeps.map((s) => s.position[0])
            const zs = tour.sweeps.map((s) => s.position[2])
            const [x0, x1, z0, z1] = [Math.min(...xs) - TRIM, Math.max(...xs) + TRIM, Math.min(...zs) - TRIM, Math.max(...zs) + TRIM]
            local.push(new three.Plane(V(1, 0, 0), -x0), new three.Plane(V(-1, 0, 0), x1), new three.Plane(V(0, 0, 1), -z0), new three.Plane(V(0, 0, -1), z1))
            box.intersect(new three.Box3(V(x0, -Infinity, z0), V(x1, Infinity, z1)))
        }
        box.min.y = floorY
        box.max.y = Math.min(box.max.y, CUT)
        const world = local.map((pl) => pl.clone())
        renderer.localClippingEnabled = true
        model.traverse((o) => {
            const m = o as THREE.Mesh
            if (!m.isMesh) return
            const mats = Array.isArray(m.material) ? m.material : [m.material]
            for (const mat of mats) {
                mat.clippingPlanes = world
                mat.side = three.DoubleSide
            }
        })
        /** Clipping planes are in world space, so they follow the turning model every frame. */
        const syncClip = () => {
            model.updateWorldMatrix(true, false)
            world.forEach((pl, i) => pl.copy(local[i]).applyMatrix4(model.matrixWorld))
        }

        // centre the floor plan on the turning axis
        const centre = box.getCenter(new three.Vector3())
        const size = box.getSize(new three.Vector3())
        const pivot = new three.Group()
        const inner = new three.Group()
        inner.position.set(-centre.x, -floorY, -centre.z)
        inner.add(model)
        pivot.add(inner)
        scene.add(pivot)

        const gold = new three.Color('#e8c48a')

        // render points: a glowing gold sphere on a thin stem, and a ring on the floor
        const pins: THREE.Mesh[] = []
        const rings: THREE.Mesh[] = []
        const byId = new Map(tour.sweeps.map((s) => [s.id, s]))
        const sphereGeo = new three.SphereGeometry(0.075, 20, 14)
        const sphereMat = new three.MeshBasicMaterial({ color: gold })
        const haloMat = new three.SpriteMaterial({ map: glow(three), color: gold, transparent: true, depthWrite: false, blending: three.AdditiveBlending })
        const stemMat = new three.LineBasicMaterial({ color: gold, transparent: true, opacity: 0.45 })
        const ringGeo = new three.RingGeometry(0.1, 0.125, 40)
        for (const s of tour.sweeps) {
            const [x, , z] = s.position
            const floor = s.floorY ?? 0
            const top = CUT + 0.32
            const sphere = new three.Mesh(sphereGeo, sphereMat)
            sphere.position.set(x, top, z)
            const halo = new three.Sprite(haloMat)
            halo.scale.setScalar(0.5)
            sphere.add(halo)
            inner.add(sphere)
            pins.push(sphere)
            const stem = new three.BufferGeometry().setFromPoints([new three.Vector3(x, floor + 0.02, z), new three.Vector3(x, top, z)])
            inner.add(new three.Line(stem, stemMat))
            const ring = new three.Mesh(ringGeo, new three.MeshBasicMaterial({ color: gold, transparent: true, side: three.DoubleSide, depthWrite: false }))
            ring.rotation.x = -Math.PI / 2
            ring.position.set(x, floor + 0.03, z)
            inner.add(ring)
            rings.push(ring)
        }

        // the tour path between points, dashed, just above the floor
        const pathMat = new three.LineDashedMaterial({ color: gold, dashSize: 0.18, gapSize: 0.12 })
        let joined = edges(tour)
        if (!joined.length) joined = tour.sweeps.slice(1).map((s, i) => [tour.sweeps[i].id, s.id])
        for (const [a, b] of joined) {
            const p = byId.get(a)
            const q = byId.get(b)
            if (!p || !q) continue
            const geo = new three.BufferGeometry().setFromPoints([
                new three.Vector3(p.position[0], (p.floorY ?? 0) + 0.04, p.position[2]),
                new three.Vector3(q.position[0], (q.floorY ?? 0) + 0.04, q.position[2]),
            ])
            const line = new three.Line(geo, pathMat)
            line.computeLineDistances()
            inner.add(line)
        }

        // a gold base plate under the model
        const r = Math.hypot(size.x, size.z) / 2
        const plate = new three.Mesh(new three.CircleGeometry(r * 1.02, 96), new three.MeshBasicMaterial({ map: plateTexture(three), transparent: true, depthWrite: false }))
        plate.rotation.x = -Math.PI / 2
        plate.position.y = -0.02
        pivot.add(plate)

        // camera: three-quarter view from above, framing the whole plan
        const dist = r * 3.3
        camera.position.set(0, dist * 0.78, dist * 0.78)
        camera.lookAt(0, size.y * 0.1, 0)
        pivot.rotation.y = -0.6
        syncClip()

        return {
            tick: still
                ? undefined
                : (t, dt) => {
                      pivot.rotation.y += dt * 0.12
                      pivot.position.y = Math.sin(t * 0.8) * 0.05
                      syncClip()
                      rings.forEach((ring, i) => {
                          const k = (t * 0.5 + i * 0.37) % 1
                          ring.scale.setScalar(1 + k * 2.2)
                          ;(ring.material as THREE.MeshBasicMaterial).opacity = 1 - k
                      })
                      pins.forEach((p, i) => (p.position.y = CUT + 0.32 + Math.sin(t * 1.6 + i) * 0.04))
                  },
        }
    }

/** A soft round glow for the pins' halo. */
function glow(three: typeof THREE) {
    const c = document.createElement('canvas')
    c.width = c.height = 64
    const g = c.getContext('2d')!
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32)
    grad.addColorStop(0, 'rgba(255,240,205,0.9)')
    grad.addColorStop(0.35, 'rgba(240,200,120,0.35)')
    grad.addColorStop(1, 'rgba(240,200,120,0)')
    g.fillStyle = grad
    g.fillRect(0, 0, 64, 64)
    const tex = new three.CanvasTexture(c)
    tex.colorSpace = three.SRGBColorSpace
    return tex
}

/** A drawing-grid disc with a gold rim, fading out at the edge. */
function plateTexture(three: typeof THREE) {
    const n = 1024
    const c = document.createElement('canvas')
    c.width = c.height = n
    const g = c.getContext('2d')!
    g.save()
    g.beginPath()
    g.arc(n / 2, n / 2, n / 2 - 6, 0, Math.PI * 2)
    g.clip()
    const fill = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2)
    fill.addColorStop(0, 'rgba(205,176,131,0.16)')
    fill.addColorStop(1, 'rgba(205,176,131,0.03)')
    g.fillStyle = fill
    g.fillRect(0, 0, n, n)
    g.strokeStyle = 'rgba(205,176,131,0.16)'
    g.lineWidth = 1.5
    for (let p = 0; p <= n; p += n / 32) {
        g.beginPath()
        g.moveTo(p, 0)
        g.lineTo(p, n)
        g.moveTo(0, p)
        g.lineTo(n, p)
        g.stroke()
    }
    g.restore()
    g.strokeStyle = 'rgba(236,206,150,0.85)'
    g.lineWidth = 5
    g.beginPath()
    g.arc(n / 2, n / 2, n / 2 - 6, 0, Math.PI * 2)
    g.stroke()
    const tex = new three.CanvasTexture(c)
    tex.colorSpace = three.SRGBColorSpace
    return tex
}

export default function ModelStage({
    className,
    tour = DEFAULT_TOUR,
    cut = DEFAULT_CUT,
    trim = 0,
}: {
    className?: string
    tour?: string
    cut?: number
    /** Metres around the points to keep; 0 keeps the whole model. */
    trim?: number
}) {
    const [setup] = useState(() => makeSetup(`/tours/${tour}`, cut, trim))
    const { ref, ready } = useStage(setup)
    return (
        <div className={className} aria-hidden="true">
            <div className="relative mx-auto aspect-[1.1] w-full max-w-[460px]">
                <div
                    className={`absolute inset-[12%] rounded-full bg-[radial-gradient(closest-side,rgba(224,176,98,0.22),transparent)] transition-opacity duration-700 ${ready ? 'opacity-60' : 'opacity-100 motion-safe:animate-pulse'}`}
                />
                <canvas ref={ref} className={`absolute inset-0 size-full transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`} />
            </div>
        </div>
    )
}
