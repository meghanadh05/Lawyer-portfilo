'use client'

// STYLE 01 — FIX THE MESS
// Loose business "cards" (enquiries, leads, spreadsheets, appointments) drift in chaos.
// Tap "Fix the mess": cards feed through a sorting gate and emerge as uniform results.
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { sceneState } from '../sceneState'
import { NEON, CYAN, ORANGE, R, sm, lerp, damp, roundedPlane } from './utils'

const N = 40
const TYPE_COLORS = [NEON, CYAN, '#e8eeff', ORANGE]

export default function MessScene() {
  const cards = useRef(), marks = useRef(), bars = useRef([]), scan = useRef(), ord = useRef(0)
  const geo = useMemo(() => roundedPlane(0.62, 0.38, 0.06), [])
  const lineGeo = useMemo(() => roundedPlane(0.34, 0.045, 0.02, 3), [])
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const local = useMemo(() => new THREE.Object3D(), [])
  const col = useMemo(() => new THREE.Color(), [])
  const dark = useMemo(() => new THREE.Color('#06101f'), [])
  const neon = useMemo(() => new THREE.Color(NEON), [])
  const frame = useMemo(() => [[0, 0.62, 3.1, 0.05], [0, -0.62, 3.1, 0.05], [-1.55, 0, 0.05, 1.29], [1.55, 0, 0.05, 1.29]], [])

  useFrame((s, dt) => {
    const t = s.clock.elapsedTime
    ord.current = damp(ord.current, sceneState.ordered, 2.4, dt)
    const o = ord.current
    for (let i = 0; i < N; i++) {
      const type = i % 4, lane = i % 3
      // chaos: scattered, tumbling
      const cx = (R(i, 1) - 0.5) * 5.4 + Math.sin(t * (0.25 + R(i, 2) * 0.4) + i) * 0.4
      const cy = (R(i, 3) - 0.5) * 4.6 + Math.cos(t * (0.22 + R(i, 4) * 0.4) + i * 2) * 0.35
      const cz = (R(i, 5) - 0.5) * 2.4
      const crx = Math.sin(t * 0.3 + i) * 0.6, cry = Math.cos(t * 0.27 + i * 2) * 0.6, crz = (R(i, 6) - 0.5) * 2.6 + Math.sin(t * 0.2 + i) * 0.4
      // flow: top -> gate (y=0) -> bottom
      const u = (i / N + t * 0.075) % 1
      const y = 2.35 - u * 4.7
      const mess = sm(y / 1.2) // 1 above the gate, 0 below
      const fx = (lane - 1) * 1.05 + (R(i, 7) - 0.5) * 0.95 * mess
      const fz = (R(i, 8) - 0.5) * 0.7 * mess
      const frz = (R(i, 9) - 0.5) * 1.7 * mess
      const sc = lerp(0.82, 1, mess)
      dummy.position.set(lerp(cx, fx, o), lerp(cy, y, o), lerp(cz, fz, o))
      dummy.rotation.set(lerp(crx, 0, o), lerp(cry, 0, o), lerp(crz, frz, o))
      dummy.scale.setScalar(lerp(1, sc, o))
      dummy.updateMatrix()
      cards.current.setMatrixAt(i, dummy.matrix)
      // colour: typed colours while messy, one clean neon once through the gate
      col.set(TYPE_COLORS[type]).lerp(neon, o * (1 - mess))
      cards.current.setColorAt(i, col)
      // little "text line" on each card
      local.position.set(-0.08, 0.07, 0.004); local.updateMatrix()
      dummy.updateMatrix()
      const m = dummy.matrix.clone().multiply(local.matrix)
      marks.current.setMatrixAt(i, m)
      marks.current.setColorAt(i, dark)
    }
    cards.current.instanceMatrix.needsUpdate = true
    if (cards.current.instanceColor) cards.current.instanceColor.needsUpdate = true
    marks.current.instanceMatrix.needsUpdate = true
    if (marks.current.instanceColor) marks.current.instanceColor.needsUpdate = true
    scan.current.position.y = Math.sin(t * 1.4) * 0.5
    scan.current.material.opacity = 0.1 + o * 0.22
    bars.current.forEach((b, i) => {
      if (!b) return
      const h = (0.25 + (Math.sin(t * 1.2 + i * 1.7) * 0.5 + 0.5) * 0.55) * o + 0.04
      b.scale.y = damp(b.scale.y, h, 6, dt); b.position.y = -2.62 + b.scale.y / 2
    })
  })

  return <group>
    <instancedMesh ref={cards} args={[geo, undefined, N]} frustumCulled={false}>
      <meshBasicMaterial toneMapped={false} side={THREE.DoubleSide} />
    </instancedMesh>
    <instancedMesh ref={marks} args={[lineGeo, undefined, N]} frustumCulled={false}>
      <meshBasicMaterial toneMapped={false} side={THREE.DoubleSide} transparent opacity={0.5} />
    </instancedMesh>
    {/* generic sorting gate */}
    <group position={[0, 0, 0]}>
      {frame.map(([x, y, w, h], i) => <mesh key={i} position={[x, y, 0.05]}><boxGeometry args={[w, h, 0.05]} /><meshBasicMaterial color={NEON} toneMapped={false} /></mesh>)}
      <mesh ref={scan} position={[0, 0, 0.02]}><planeGeometry args={[3.05, 1.2]} /><meshBasicMaterial color={CYAN} transparent opacity={0.15} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      <mesh position={[0, 0.98, 0.05]}><circleGeometry args={[0.22, 32]} /><meshBasicMaterial color={NEON} toneMapped={false} /></mesh>
    </group>
    {/* result dashboard */}
    <group position={[0, 0, 0]}>
      <mesh position={[0, -2.62, -0.02]}><planeGeometry args={[2.3, 0.98]} /><meshBasicMaterial color="#0a1530" transparent opacity={0.9} /></mesh>
      {[-0.7, -0.23, 0.23, 0.7].map((x, i) => <mesh key={i} ref={(n) => { bars.current[i] = n }} position={[x, -2.62, 0]}><boxGeometry args={[0.26, 1, 0.04]} /><meshBasicMaterial color={i === 3 ? ORANGE : NEON} toneMapped={false} /></mesh>)}
    </group>
  </group>
}
