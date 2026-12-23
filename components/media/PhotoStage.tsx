'use client'

import type * as THREE from 'three'
import { useStage, type Setup } from './stage'

/**
 * The 360 service's object on the home page: a globe made from a real 360 photo we shot on site
 * (every direction of one viewpoint of The Circle, Alexandria). The front of the globe is cut open,
 * so you look into the room as it was photographed, and its edge is gold glass. It turns slowly.
 * Decorative; the parent gives it an accessible label.
 */

const SWEEP = '/tours/the-circle/sweeps/s_01'
const EXT = 'jpg'
const R = 1.5

const setup: Setup = async ({ three, scene, camera, still }) => {
    // the six faces of the capture as a cube map (file order +X, -X, +Y, -Y, +Z, -Z)
    const cube = await new three.CubeTextureLoader().loadAsync([0, 1, 2, 3, 4, 5].map((f) => `${SWEEP}/1024_face${f}_0_0.${EXT}`))
    cube.colorSpace = three.SRGBColorSpace

    const globe = new three.Group()
    scene.add(globe)

    // inside of the sphere: the photo, looked up by direction, so it is never stretched.
    // A cap facing the viewer is cut away; its size is set by `open` (cosine of the half angle).
    const uniforms = { map: { value: cube }, open: { value: 0.6 }, view: { value: new three.Vector3() } }
    const inside = new three.ShaderMaterial({
        uniforms,
        side: three.BackSide,
        vertexShader: /* glsl */ `
            varying vec3 vDir;
            varying vec3 vWorld;
            void main() {
                vDir = position;
                vec4 w = modelMatrix * vec4(position, 1.0);
                vWorld = w.xyz;
                gl_Position = projectionMatrix * viewMatrix * w;
            }`,
        fragmentShader: /* glsl */ `
            uniform samplerCube map;
            uniform float open;
            uniform vec3 view;
            varying vec3 vDir;
            varying vec3 vWorld;
            void main() {
                if (dot(normalize(vWorld), view) > open) discard;
                vec3 c = textureCube(map, vec3(-vDir.x, vDir.y, vDir.z)).rgb;
                gl_FragColor = vec4(c, 1.0);
                #include <colorspace_fragment>
            }`,
    })
    const sphere = new three.SphereGeometry(R, 128, 64)
    globe.add(new three.Mesh(sphere, inside))

    // outside of the sphere: the same photo, darker, around the window
    const outside = inside.clone()
    outside.side = three.FrontSide
    outside.uniforms = uniforms
    outside.fragmentShader = inside.fragmentShader.replace('gl_FragColor = vec4(c, 1.0);', 'gl_FragColor = vec4(c * 0.38, 1.0);')
    globe.add(new three.Mesh(sphere, outside))

    // the cut edge: a gold ring where the cap was removed, facing the viewer
    const gold = new three.Color('#e8c48a')
    const edge = new three.Group()
    const ringR = R * Math.sqrt(1 - uniforms.open.value ** 2)
    const lip = new three.Mesh(new three.TorusGeometry(ringR, 0.022, 16, 200), new three.MeshBasicMaterial({ color: gold }))
    lip.position.z = R * uniforms.open.value
    edge.add(lip)
    scene.add(edge)

    // outer glass: a faint gold rim light on the sphere's silhouette
    const glass = new three.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: three.AdditiveBlending,
        uniforms: { color: { value: gold } },
        vertexShader: /* glsl */ `
            varying float vRim;
            void main() {
                vec3 n = normalize(normalMatrix * normal);
                vec4 mv = modelViewMatrix * vec4(position, 1.0);
                vRim = 1.0 - abs(dot(n, normalize(-mv.xyz)));
                gl_Position = projectionMatrix * mv;
            }`,
        fragmentShader: /* glsl */ `
            uniform vec3 color;
            varying float vRim;
            void main() {
                gl_FragColor = vec4(color, pow(vRim, 3.0) * 0.9);
            }`,
    })
    scene.add(new three.Mesh(new three.SphereGeometry(R * 1.004, 96, 48), glass))

    // a soft gold halo on the ground below
    const halo = new three.Mesh(new three.CircleGeometry(R * 1.3, 64), new three.MeshBasicMaterial({ map: shadow(three), transparent: true, depthWrite: false }))
    halo.rotation.x = -Math.PI / 2
    halo.position.y = -R * 1.12
    scene.add(halo)

    camera.fov = 30
    camera.position.set(0, 0.9, 6.6)
    camera.lookAt(0, -0.05, 0)
    camera.updateProjectionMatrix()

    // the cut faces the camera; the edge ring is turned to match
    const toCam = camera.position.clone().normalize()
    uniforms.view.value.copy(toCam)
    edge.quaternion.setFromUnitVectors(new three.Vector3(0, 0, 1), toCam)
    globe.rotation.y = 1.2

    return {
        tick: still
            ? undefined
            : (_t, dt) => {
                  globe.rotation.y += dt * 0.12
              },
    }
}

/** A radial gold glow for the ground under the globe. */
function shadow(three: typeof THREE) {
    const c = document.createElement('canvas')
    c.width = c.height = 256
    const g = c.getContext('2d')!
    const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128)
    grad.addColorStop(0, 'rgba(224,176,98,0.35)')
    grad.addColorStop(1, 'rgba(224,176,98,0)')
    g.fillStyle = grad
    g.fillRect(0, 0, 256, 256)
    const tex = new three.CanvasTexture(c)
    tex.colorSpace = three.SRGBColorSpace
    return tex
}

export default function PhotoStage({ className }: { className?: string }) {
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
