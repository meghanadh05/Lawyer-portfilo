'use client'

// STYLE 04 — YOUR BUSINESS
// An isometric building for the business type you pick (segments from the startup brief),
// with small "automation" nodes orbiting it.
import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { sceneState } from '../sceneState'
import { NEON, CYAN, ORANGE, damp } from './utils'

const W = '#e8eeff', D = '#16224a', G = '#0e1a3d'
// [geometry, position, size, color]
const SHAPES = [
  // 0 clinic
  [['box', [0, 0.45, 0], [2.2, 0.9, 1.4], W], ['box', [0, 1.0, 0], [0.18, 0.5, 0.18], NEON], ['box', [0, 1.0, 0], [0.5, 0.16, 0.18], NEON], ['box', [-0.6, 0.35, 0.72], [0.5, 0.6, 0.04], CYAN], ['box', [0.6, 0.35, 0.72], [0.5, 0.6, 0.04], CYAN]],
  // 1 restaurant
  [['box', [0, 0.4, -0.2], [2, 0.8, 1.2], D], ['box', [0, 0.95, 0.45], [2.2, 0.12, 0.9], ORANGE], ['cyl', [-0.7, 0.18, 1.0], [0.3, 0.36, 0.3], W], ['cyl', [0, 0.18, 1.1], [0.3, 0.36, 0.3], W], ['cyl', [0.7, 0.18, 1.0], [0.3, 0.36, 0.3], W]],
  // 2 real estate
  [['box', [-0.6, 0.4, 0], [1.1, 0.8, 1.1], W], ['cone', [-0.6, 1.1, 0], [0.95, 0.6, 0.95], ORANGE], ['box', [0.9, 0.3, 0.1], [0.8, 0.6, 0.8], D], ['cone', [0.9, 0.8, 0.1], [0.7, 0.45, 0.7], NEON]],
  // 3 coaching
  [['box', [0, 0.1, 0.6], [1.8, 0.2, 0.7], D], ['box', [0, 0.45, -0.3], [2, 1.0, 0.1], W], ['box', [0, 0.45, -0.24], [1.8, 0.8, 0.04], NEON], ['box', [-0.5, 0.28, 0.6], [0.5, 0.12, 0.35], ORANGE], ['box', [0.5, 0.28, 0.6], [0.5, 0.12, 0.35], CYAN]],
  // 4 e-commerce
  [['box', [-0.5, 0.3, 0], [0.8, 0.6, 0.8], '#c99a63'], ['box', [0.5, 0.3, 0.1], [0.8, 0.6, 0.8], '#d9ac76'], ['box', [0, 0.85, 0.05], [0.8, 0.5, 0.8], '#c99a63'], ['box', [0, 0.04, 1.0], [2.6, 0.08, 0.5], D], ['box', [0.8, 0.14, 1.0], [0.3, 0.2, 0.3], NEON]],
]

export default function BusinessScene() {
  const group = useRef(), shapes = useRef(), orbit = useRef(), shown = useRef(-1), pop = useRef(1)
  const orbiters = useMemo(() => [0, 1, 2, 3, 4, 5], [])

  useFrame((s, dt) => {
    const t = s.clock.elapsedTime
    if (shown.current !== sceneState.segment) { shown.current = sceneState.segment; pop.current = 0 }
    pop.current = Math.min(1, pop.current + dt * 2.2)
    const e = 1 - Math.pow(1 - pop.current, 3), over = 1 + Math.sin(pop.current * Math.PI) * 0.1
    shapes.current.scale.setScalar(Math.max(0.001, e * over))
    group.current.rotation.y = damp(group.current.rotation.y, 0.7 + (sceneState.reduced ? 0 : t * 0.15) + sceneState.pointerX * 0.4, 3, dt)
    orbit.current.rotation.y = t * 0.6; orbit.current.rotation.z = 0.35
  })

  return <group ref={group} rotation={[0.5, 0.7, 0]}>
    <mesh position={[0, -0.04, 0]}><cylinderGeometry args={[2.1, 2.2, 0.1, 64]} /><meshStandardMaterial color={G} metalness={0.6} roughness={0.4} /></mesh>
    <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[2.0, 2.06, 64]} /><meshBasicMaterial color={NEON} toneMapped={false} /></mesh>
    <group ref={shapes}><SegmentShapes /></group>
    <group ref={orbit}>
      <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[2.6, 0.008, 6, 96]} /><meshBasicMaterial color={CYAN} transparent opacity={0.45} /></mesh>
      {orbiters.map((i) => <mesh key={i} position={[Math.cos(i / 6 * 6.283) * 2.6, 0, Math.sin(i / 6 * 6.283) * 2.6]}><sphereGeometry args={[i % 3 === 0 ? 0.11 : 0.07, 16, 16]} /><meshBasicMaterial color={i % 3 === 0 ? ORANGE : CYAN} toneMapped={false} /></mesh>)}
    </group>
  </group>
}

// Re-renders when the segment changes (cheap: a handful of meshes).
function SegmentShapes() {
  const [seg, setSeg] = useState(sceneState.segment)
  useEffect(() => { const on = () => setSeg(sceneState.segment); window.addEventListener('iql:segment', on); return () => window.removeEventListener('iql:segment', on) }, [])
  return SHAPES[seg].map(([type, p, sz, color], i) => <mesh key={`${seg}-${i}`} position={p}>
    {type === 'box' && <boxGeometry args={sz} />}
    {type === 'cyl' && <cylinderGeometry args={[sz[0] / 2, sz[0] / 2, sz[1], 24]} />}
    {type === 'cone' && <coneGeometry args={[sz[0] / 2 * 1.2, sz[1], 4]} />}
    <meshStandardMaterial color={color} metalness={0.25} roughness={0.45} emissive={color === NEON || color === CYAN || color === ORANGE ? color : '#000'} emissiveIntensity={0.35} />
  </mesh>)
}
