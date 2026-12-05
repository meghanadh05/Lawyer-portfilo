'use client'

// STYLE 05 — GROWTH TOWER
// Custom project → repeated problem → standard module → SaaS product.
// Tap "Next stage" (or scroll) and the blocks build upward.
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { sceneState } from '../sceneState'
import { NEON, CYAN, ORANGE, R, sm, damp, lerp } from './utils'

export default function TowerScene() {
  const group = useRef(), project = useRef(), small = useRef([]), slab = useRef(), tower = useRef(), halo = useRef(), nodes = useRef([]), lv = useRef(0)
  const spots = useMemo(() => [0, 1, 2, 3].map((i) => [Math.cos(i * 1.571 + 0.78) * 1.7, 0.2, Math.sin(i * 1.571 + 0.78) * 1.7]), [])

  useFrame((s, dt) => {
    const t = s.clock.elapsedTime
    // scroll also builds the tower: product section (stage 6) = fully built
    const scrollLevel = sm((sceneState.stage - 0.5) / 5.5) * 3
    lv.current = damp(lv.current, Math.max(sceneState.towerLevel, scrollLevel), 3, dt)
    const L = lv.current
    group.current.rotation.y = damp(group.current.rotation.y, 0.6 + (sceneState.reduced ? 0 : t * 0.12) + sceneState.pointerX * 0.35, 3, dt)
    // 0..1 project cube appears
    project.current.scale.setScalar(Math.max(0.001, 1 - sm(L - 1.5)))
    project.current.position.y = 0.3
    // 1..2 four small cubes fly in and merge into a slab
    const b = sm(L - 1), c = sm(L - 2)
    small.current.forEach((m, i) => {
      if (!m) return
      const fly = 1 - sm(L - 1.6)
      m.position.set(spots[i][0] * fly, 0.2 + (1 - b) * 1.2 * (R(i, 1)), spots[i][2] * fly)
      m.scale.setScalar(Math.max(0.001, b * (1 - sm(L - 1.9))))
    })
    slab.current.scale.set(Math.max(0.001, sm(L - 1.6)) * (1 - c * 0.35), Math.max(0.001, sm(L - 1.6)) * 0.5, Math.max(0.001, sm(L - 1.6)) * (1 - c * 0.35))
    slab.current.position.y = 0.25 * sm(L - 1.6)
    // 2..3 slab extrudes upward into the SaaS tower
    const h = 0.001 + c * 3.2
    tower.current.scale.set(Math.max(0.001, c), h, Math.max(0.001, c)); tower.current.position.y = 0.3 + h / 2
    halo.current.material.opacity = c * 0.6; halo.current.scale.setScalar(1 + Math.sin(t * 2) * 0.04)
    nodes.current.forEach((n, i) => {
      if (!n) return
      const ang = t * 0.7 + i * 1.05, r = 1.55
      n.position.set(Math.cos(ang) * r, 0.5 + c * (1 + i * 0.5) , Math.sin(ang) * r)
      n.scale.setScalar(c)
    })
  })

  return <group ref={group} rotation={[0.45, 0.6, 0]}>
    <mesh position={[0, -0.05, 0]}><cylinderGeometry args={[2.4, 2.5, 0.1, 64]} /><meshStandardMaterial color="#0e1a3d" metalness={0.6} roughness={0.4} /></mesh>
    <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[2.3, 2.36, 64]} /><meshBasicMaterial color={NEON} toneMapped={false} /></mesh>
    <mesh ref={project}><boxGeometry args={[0.8, 0.6, 0.8]} /><meshStandardMaterial color="#e8eeff" metalness={0.2} roughness={0.4} /></mesh>
    {spots.map((_, i) => <mesh key={i} ref={(n) => { small.current[i] = n }}><boxGeometry args={[0.5, 0.4, 0.5]} /><meshStandardMaterial color={i % 2 ? CYAN : NEON} emissive={i % 2 ? CYAN : NEON} emissiveIntensity={0.4} /></mesh>)}
    <mesh ref={slab}><boxGeometry args={[2.2, 0.5, 2.2]} /><meshStandardMaterial color={NEON} emissive={NEON} emissiveIntensity={0.3} metalness={0.4} roughness={0.35} /></mesh>
    <mesh ref={tower}><boxGeometry args={[1.5, 1, 1.5]} /><meshStandardMaterial color="#0c1a44" emissive={NEON} emissiveIntensity={0.25} metalness={0.7} roughness={0.25} /></mesh>
    <mesh ref={halo} position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[1.35, 1.9, 64]} /><meshBasicMaterial color={ORANGE} transparent opacity={0} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
    {[0, 1, 2, 3, 4].map((i) => <mesh key={i} ref={(n) => { nodes.current[i] = n }}><sphereGeometry args={[0.08, 12, 12]} /><meshBasicMaterial color={i % 2 ? ORANGE : CYAN} toneMapped={false} /></mesh>)}
  </group>
}
