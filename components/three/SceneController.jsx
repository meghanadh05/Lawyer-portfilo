'use client'

import { useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { sceneState } from './sceneState'

const hero = [[-1.5,1.45,.1],[-.8,1.9,-.4],[.2,1.48,.4],[.9,1.88,-.2],[1.4,1.05,.3],[-1.9,.55,-.3],[-1.35,.15,.4],[1.58,.1,-.4],[-1.5,-.75,-.2],[-.8,-1.3,.35],[.4,-1.45,-.4],[1.45,-1.05,.2]]
const problem = [[-3.3,1.8,.2],[-1.2,1.4,-.4],[1.6,1.8,.5],[3.5,1.05,-.2],[-3.7,.25,-.5],[-1.9,.45,.4],[1.4,.4,-.3],[3.5,-.2,.4],[-3,-1.45,.1],[-.8,-1.2,-.4],[1.6,-1.35,.3],[3.4,-1.5,-.2]]
const solutions = [[-2.8,.65,.2],[-2.3,1,.0],[-1.8,.65,-.2],[-2.3,.15,.3],[-.35,.65,-.2],[.15,1,.2],[.65,.65,.0],[.15,.15,-.3],[2.1,.65,.2],[2.6,1,-.3],[3.1,.65,.1],[2.6,.15,-.2]]
const process = Array.from({ length: 12 }, (_, i) => [-3 + Math.floor(i / 2) * 1.18, (i % 2 ? -.2 : .2) + Math.sin(i) * .12, i % 2 ? -.18 : .18])
const usecases = [[-2.7,1,.2],[-2.15,.65,-.2],[-2.7,.3,.1],[-2.15,-.05,.3],[0,1.05,-.2],[.55,.7,.2],[0,.35,.3],[.55,0,-.1],[2.7,1,.2],[2.15,.65,-.3],[2.7,.3,.1],[2.15,-.05,.3]]
const why = Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2; return [Math.cos(a) * 2.2, Math.sin(a) * 1.35, Math.sin(a * 2) * .25] })
const product = Array.from({ length: 12 }, (_, i) => { const a = i * 2.4; const r = 1.7 - i * .085; return [Math.cos(a) * r, Math.sin(a) * r * .65, (i % 3 - 1) * .12] })
const contact = Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2; return [Math.cos(a) * 1.12, Math.sin(a) * .82, 0] })
const heroFormed = [[-1.35,1.05,.05],[-.7,1.52,-.16],[.2,1.68,.12],[1.04,1.3,-.12],[1.5,.55,.08],[1.35,-.35,-.08],[.72,-1.2,.13],[-.2,-1.48,-.12],[-1.05,-1.15,.1],[-1.5,-.42,-.08],[-.75,.05,.16],[.35,.02,-.1]]
const stages = [hero, problem, solutions, process, usecases, why, product, contact]
const edges = [[0,1],[1,2],[2,3],[3,4],[4,7],[7,11],[11,10],[10,9],[9,8],[8,6],[6,5],[5,0],[1,6],[2,7],[3,7],[6,9],[2,10],[4,11],[0,5],[5,8],[1,10],[3,11]]

function getTarget(progress, index) {
  const position = Math.min(stages.length - 1, Math.max(0, progress) * (stages.length - 1))
  const from = Math.floor(position)
  const to = Math.min(stages.length - 1, from + 1)
  const t = THREE.MathUtils.smoothstep(position - from, 0, 1)
  const pointAt = (stageIndex) => {
    const point = stages[stageIndex][index]
    if (stageIndex !== 0) return point
    const chaos = [point[0] + 1.85, point[1], point[2]]
    const formed = [heroFormed[index][0] + 2.1, heroFormed[index][1], heroFormed[index][2]]
    return chaos.map((value, axis) => THREE.MathUtils.lerp(value, formed[axis], sceneState.heroIntro))
  }
  const fromPoint = pointAt(from)
  const toPoint = pointAt(to)
  return [0,1,2].map((axis) => THREE.MathUtils.lerp(fromPoint[axis], toPoint[axis], t))
}

export default function SceneController() {
  const nodes = useRef([])
  const materials = useRef([])
  const lines = useRef(null)
  const lineGeometry = useRef(null)
  const linePositions = useMemo(() => new Float32Array(edges.length * 2 * 3), [])
  const camera = useThree((state) => state.camera)
  const baseCameraZ = useMemo(() => camera.position.z, [camera])

  useFrame((_, delta) => {
    const ease = 1 - Math.exp(-delta * 3.1)
    const stage = sceneState.progress * (stages.length - 1)
    const processFocus = THREE.MathUtils.clamp(1 - Math.abs(stage - 3) / 0.55, 0, 1)
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, baseCameraZ - processFocus * 1.05, ease)
    nodes.current.forEach((node, index) => {
      if (!node) return
      const target = getTarget(sceneState.progress, index)
      node.position.x = THREE.MathUtils.lerp(node.position.x, target[0], ease)
      node.position.y = THREE.MathUtils.lerp(node.position.y, target[1], ease)
      node.position.z = THREE.MathUtils.lerp(node.position.z, target[2], ease)
      const inSolutions = stage > 1.72 && stage < 2.28
      const cluster = index < 4 ? 'ai' : index < 8 ? 'automation' : 'software'
      const selected = inSolutions && sceneState.activePillar
      const scale = sceneState.progress > 0.94 ? 0.72 : selected ? (cluster === sceneState.activePillar ? 1.45 : 0.62) : 1
      node.scale.setScalar(THREE.MathUtils.lerp(node.scale.x, scale, ease))
      const material = materials.current[index]
      if (material) {
        const editorial = sceneState.variant === 'editorial'
        const circuit = sceneState.variant === 'circuit'
        material.color.set(editorial ? '#453c3b' : circuit ? '#d8f9ff' : index % 4 === 0 ? '#c7bbff' : '#eeeef5')
        material.emissive.set(editorial ? '#b45d2c' : circuit ? '#35caee' : '#7e6aff')
        const opacity = selected && cluster !== sceneState.activePillar ? 0.3 : 1
        material.opacity = THREE.MathUtils.lerp(material.opacity, opacity, ease)
        material.emissiveIntensity = THREE.MathUtils.lerp(material.emissiveIntensity, selected && cluster === sceneState.activePillar ? 1.25 : index % 4 === 0 ? 0.6 : 0.18, ease)
      }
    })
    edges.forEach(([a, b], index) => {
      const p = nodes.current[a]?.position
      const q = nodes.current[b]?.position
      if (!p || !q) return
      const offset = index * 6
      linePositions[offset] = p.x; linePositions[offset + 1] = p.y; linePositions[offset + 2] = p.z
      linePositions[offset + 3] = q.x; linePositions[offset + 4] = q.y; linePositions[offset + 5] = q.z
    })
    if (lineGeometry.current?.attributes.position) lineGeometry.current.attributes.position.needsUpdate = true
    if (lines.current) lines.current.material.opacity = THREE.MathUtils.lerp(lines.current.material.opacity, 0.26 + sceneState.progress * 0.26, ease)
    if (lines.current) lines.current.material.color.set(sceneState.variant === 'editorial' ? '#ac623c' : sceneState.variant === 'circuit' ? '#62e5ff' : '#9b8bff')
  })

  return <group>
    <lineSegments ref={lines}>
      <bufferGeometry ref={lineGeometry}>
        <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color="#9b8bff" transparent opacity={0.38} depthWrite={false} />
    </lineSegments>
    {hero.map((_, index) => <mesh key={index} ref={(node) => { nodes.current[index] = node }}>
      <icosahedronGeometry args={[index % 4 === 0 ? 0.075 : 0.045, 1]} />
      <meshStandardMaterial ref={(material) => { materials.current[index] = material }} color={index % 4 === 0 ? '#c7bbff' : '#eeeef5'} emissive="#7e6aff" emissiveIntensity={index % 4 === 0 ? 0.6 : 0.18} transparent opacity={1} roughness={0.28} metalness={0.6} />
    </mesh>)}
  </group>
}
