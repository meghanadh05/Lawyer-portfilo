'use client'

// STYLE 03 — FLIGHT PATH
// The camera flies down a tunnel of six gates — Understand → Identify → Prototype → Build → Deploy → Improve.
// Scrolling the page moves you through the gates.
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { sceneState } from '../sceneState'
import { NEON, CYAN, ORANGE, R, sm, damp, makeCanvasTexture, FONT, MONO } from './utils'

const STEPS = ['UNDERSTAND', 'IDENTIFY', 'PROTOTYPE', 'BUILD', 'DEPLOY', 'IMPROVE']
const GAP = 3.0, PARTS = 320

function Gate({ i, refs }) {
  const { tex } = useMemo(() => makeCanvasTexture(512, 160, (c, w, h) => {
    c.fillStyle = '#fff'; c.font = `700 74px ${FONT}`; c.textAlign = 'center'; c.fillText(String(i + 1).padStart(2, '0'), w / 2, 76)
    c.fillStyle = '#8fb8ff'; c.font = `500 30px ${MONO}`; c.fillText(STEPS[i], w / 2, 130)
  }), [i])
  return <group position={[0, 0, -2.5 - i * GAP]} ref={(n) => { refs.current[i] = n }}>
    <mesh><torusGeometry args={[1.25, 0.04, 12, 96]} /><meshBasicMaterial color={i % 2 ? CYAN : NEON} toneMapped={false} transparent /></mesh>
    <mesh rotation={[0, 0, Math.PI / 4]}><ringGeometry args={[0.95, 0.97, 4]} /><meshBasicMaterial color={ORANGE} transparent opacity={0.6} side={THREE.DoubleSide} /></mesh>
    <mesh position={[0, 1.65, 0]}><planeGeometry args={[1.6, 0.5]} /><meshBasicMaterial map={tex} transparent toneMapped={false} /></mesh>
  </group>
}

export default function FlightScene() {
  const world = useRef(), gates = useRef([]), pts = useRef(), z = useRef(0)
  const pos = useMemo(() => { const a = new Float32Array(PARTS * 3); for (let i = 0; i < PARTS; i++) { const ang = R(i, 1) * 6.283, r = 0.4 + R(i, 2) * 2.2; a[i * 3] = Math.cos(ang) * r; a[i * 3 + 1] = Math.sin(ang) * r; a[i * 3 + 2] = -R(i, 3) * 30 } return a }, [])
  const geo = useRef()

  useFrame((s, dt) => {
    const t = s.clock.elapsedTime
    // page scroll flies the camera; a gentle idle drift keeps it alive
    const target = sceneState.stage / 7 * (STEPS.length * GAP) + (sceneState.reduced ? 0 : t * 0.35)
    z.current = damp(z.current, target, 2.5, dt)
    world.current.position.z = z.current
    const x = sceneState.mobile ? 0 : 1.9 * (1 - sm(sceneState.stage))
    world.current.position.x = damp(world.current.position.x, x, 3, dt)
    world.current.rotation.z = Math.sin(t * 0.3) * 0.04 + sceneState.pointerX * 0.05
    gates.current.forEach((g, i) => {
      if (!g) return
      const d = Math.abs(g.position.z + z.current)
      const near = 1 - Math.min(1, d / 6)
      g.children[0].material.opacity = 0.25 + near * 0.75
      g.rotation.z = t * 0.12 * (i % 2 ? 1 : -1)
      g.children[2].material.opacity = 0.2 + near * 0.8
    })
    const p = geo.current.attributes.position.array
    for (let i = 0; i < PARTS; i++) { p[i * 3 + 2] += dt * 6; if (p[i * 3 + 2] + z.current > 2) p[i * 3 + 2] -= 30 }
    geo.current.attributes.position.needsUpdate = true
  })

  return <group ref={world}>
    {STEPS.map((_, i) => <Gate key={i} i={i} refs={gates} />)}
    <points frustumCulled={false}>
      <bufferGeometry ref={geo}><bufferAttribute attach="attributes-position" args={[pos, 3]} /></bufferGeometry>
      <pointsMaterial color={CYAN} size={0.05} sizeAttenuation transparent opacity={0.8} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  </group>
}
