'use client'

/**
 * The "star of the show": a business-workflow network.
 *   inputs  (small squares)  = messy business inputs: enquiries, leads, spreadsheets, messages
 *   proc    (spheres)        = AI / Automation / Software capabilities (3 clusters of 3)
 *   core    (ringed sphere)  = iQL: understanding the business problem
 *   outputs (bright spheres) = structured, useful results
 * Packets travel input → capability → core → output. The same 32 nodes re-arrange for each
 * section, so the story (chaos → system → pipeline → product) is told by one object.
 */

import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { sceneState } from './sceneState'
import { LABELS } from './labels'

const N_IN = 14, N_PROC = 9, N_OUT = 8
const N = 1 + N_IN + N_PROC + N_OUT
const roleOf = (i) => (i === 0 ? 'core' : i <= N_IN ? 'in' : i <= N_IN + N_PROC ? 'proc' : 'out')
const kOf = (i) => (i === 0 ? 0 : i <= N_IN ? i - 1 : i <= N_IN + N_PROC ? i - 1 - N_IN : i - 1 - N_IN - N_PROC)
const R = (i, s) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x) }
const clusterOf = (i) => {
  const r = roleOf(i), k = kOf(i)
  return r === 'core' ? -1 : r === 'in' ? Math.floor((k % 9) / 3) : r === 'proc' ? Math.floor(k / 3) : k % 3
}
const PILLARS = ['ai', 'automation', 'software']
// Real SMB inputs and outputs from the startup brief, so the network reads as "a business being fixed".

// ---- edges ---------------------------------------------------------------
const edges = [] // [a, b, kind] kind 0 = flow (carries packets), 1 = chaos (only visible while messy)
for (let k = 0; k < N_IN; k++) edges.push([1 + k, 1 + N_IN + (k % N_PROC), 0])
for (let j = 0; j < N_PROC; j++) edges.push([1 + N_IN + j, 0, 0])
for (let k = 0; k < N_OUT; k++) edges.push([0, 1 + N_IN + N_PROC + k, 0])
for (let k = 0; k < 6; k++) edges.push([1 + k, 1 + ((k + 4) % N_IN), 1])
const FLOW = edges.filter((e) => e[2] === 0).length
const PACKETS = 44

// ---- per-stage layouts ---------------------------------------------------
// stage: 0 hero · 1 problem · 2 solutions · 3 process · 4 work · 5 about · 6 product · 7 contact
const STAGE = [
  { off: [3.15, 0.05], scale: 0.9, live: 1, dim: 1 },
  { off: [0, 0], scale: 1, live: 0.08, dim: 0.34 },
  { off: [2.7, 0.1], scale: 0.9, live: 0.85, dim: 1 },
  { off: [0, 0], scale: 1, live: 1, dim: 0.4 },
  { off: [0, 0], scale: 1, live: 0.3, dim: 0.34 },
  { off: [3.0, 0], scale: 0.92, live: 0.7, dim: 0.75 },
  { off: [0, 0], scale: 1, live: 1, dim: 0.8 },
  { off: [0, 0], scale: 0.8, live: 0.9, dim: 0.65 },
]

function formedHero(i) {
  const r = roleOf(i), k = kOf(i)
  if (r === 'core') return [0, 0, 0]
  if (r === 'in') return [-1.9 + R(i, 1) * 0.8, (k / (N_IN - 1) - 0.5) * 3.5 + (R(i, 2) - 0.5) * 0.35, (R(i, 3) - 0.5) * 0.9]
  if (r === 'proc') { const c = Math.floor(k / 3), j = k % 3, a = Math.PI / 2 + c * 2.094 + (j - 1) * 0.5; return [Math.cos(a) * 0.98 - 0.15, Math.sin(a) * 0.98, (j - 1) * 0.22] }
  return [1.95, (k / (N_OUT - 1) - 0.5) * 3, 0]
}

function layout(stage, i, t) {
  const r = roleOf(i), k = kOf(i)
  switch (stage) {
    case 0: {
      const chaos = [(R(i, 1) - 0.5) * 5.2, (R(i, 2) - 0.5) * 4.4, (R(i, 3) - 0.5) * 2.4]
      const f = formedHero(i), h = sceneState.heroIntro
      return [chaos[0] + (f[0] - chaos[0]) * h, chaos[1] + (f[1] - chaos[1]) * h, chaos[2] + (f[2] - chaos[2]) * h]
    }
    case 1:
      return [(R(i, 4) - 0.5) * 9.4, (R(i, 5) - 0.5) * 5.2, (R(i, 6) - 0.5) * 2.6]
    case 2: {
      const c = clusterOf(i)
      if (c < 0) return [0, 0, 0]
      const ca = Math.PI / 2 + c * 2.094
      const cx = Math.cos(ca) * 1.55, cy = Math.sin(ca) * 1.55 - (c === 0 ? 0 : 0.0)
      const a = (R(i, 7) * 6.283), rad = r === 'proc' ? 0.28 : r === 'in' ? 0.78 : 0.62
      const spread = r === 'in' ? 0.2 : 0
      return [cx + Math.cos(a + k) * (rad + spread * R(i, 8)), cy + Math.sin(a + k) * (rad + spread * R(i, 8)) * 0.9, (R(i, 9) - 0.5) * 0.8]
    }
    case 3: {
      if (r === 'core') return [1.2, 0, 0]
      if (r === 'in') return [-4.4 + (k % 3) * 0.45, ((Math.floor(k / 3)) / 4 - 0.5) * 2.4 + (R(i, 2) - 0.5) * 0.2, (R(i, 3) - 0.5) * 0.6]
      if (r === 'proc') return [-2.7 + Math.floor(k / 3) * 1.15, ((k % 3) - 1) * 0.8, 0]
      return [3.2 + (k % 2) * 0.55, (Math.floor(k / 2) - 1.5) * 0.7, 0]
    }
    case 4: {
      const a = (i / N) * 6.283 + t * 0.03
      return [Math.cos(a) * 5.0, Math.sin(a) * 2.7, r === 'core' ? -3 : -0.8 + R(i, 3) * 0.8]
    }
    case 5: {
      if (r === 'core') return [0, 0, 0]
      const ring = r === 'out' ? 1.15 : r === 'proc' ? 1.85 : 2.65
      const n = r === 'out' ? N_OUT : r === 'proc' ? N_PROC : N_IN
      const dir = r === 'proc' ? -1 : 1
      const a = (k / n) * 6.283 + dir * t * (r === 'out' ? 0.16 : 0.07) + (sceneState.orbitIndex >= 0 ? 0 : 0)
      return [Math.cos(a) * ring, Math.sin(a) * ring * 0.9, Math.sin(a * 2) * 0.25]
    }
    case 6: {
      if (r === 'core') return [1.1, 0, 0]
      if (r === 'in') return [-4.5 + Math.floor(k / 3) * 0.62, ((k % 3) - 1) * 1.15, (R(i, 3) - 0.5) * 0.3]
      if (r === 'proc') return [-2.3 + Math.floor(k / 3) * 0.7, ((k % 3) - 1) * 1.15, 0]
      return [3.0 + (k % 2) * 0.52, (Math.floor(k / 2) - 1.5) * 0.52, 0]
    }
    default: {
      if (r === 'core') return [0, 0, 0]
      const g = (i - 1) + 0.5, phi = Math.acos(1 - (2 * g) / (N - 1)), th = Math.PI * (1 + Math.sqrt(5)) * g + t * 0.18
      return [Math.cos(th) * Math.sin(phi) * 1.15, Math.cos(phi) * 1.0, Math.sin(th) * Math.sin(phi) * 1.15]
    }
  }
}

const sm = (x) => x * x * (3 - 2 * x)
const lerp = THREE.MathUtils.lerp

const PALETTE = {
  core: { base: '#9b8bff', soft: '#c7bbff' },
  editorial: { base: '#b45d2c', soft: '#453c3b' },
  circuit: { base: '#55e8ff', soft: '#d8f9ff' },
}

export default function Network() {
  const group = useRef(null)
  const nodes = useRef([])
  const mats = useRef([])
  const rings = useRef([])
  const wp = useMemo(() => new THREE.Vector3(), [])
  const lineGeo = useRef(null)
  const pointGeo = useRef(null)
  const lineMat = useRef(null)
  const linePos = useMemo(() => new Float32Array(edges.length * 6), [])
  const lineCol = useMemo(() => new Float32Array(edges.length * 6), [])
  const ptPos = useMemo(() => new Float32Array(PACKETS * 3), [])
  const ptCol = useMemo(() => new Float32Array(PACKETS * 3), [])
  const tmp = useMemo(() => new THREE.Color(), [])
  const tmp2 = useMemo(() => new THREE.Color(), [])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const ease = 1 - Math.exp(-delta * 3.6)
    const reduced = sceneState.reduced
    const st = THREE.MathUtils.clamp(sceneState.stage, 0, STAGE.length - 1)
    const from = Math.floor(st), to = Math.min(STAGE.length - 1, from + 1), f = sm(st - from)
    const S = (key) => lerp(STAGE[from][key], STAGE[to][key], f)
    const pal = PALETTE[sceneState.variant] || PALETTE.core
    const live = from === 0 && to === 1 ? lerp(lerp(0.15, 1, sceneState.heroIntro), STAGE[1].live, f) : from === 0 ? lerp(lerp(0.15, 1, sceneState.heroIntro), STAGE[0].live, 1 - f) : S('live')
    const messy = lerp(from === 0 ? 1 - sceneState.heroIntro : from === 1 ? 0.55 + sceneState.chaos * 0.45 : 0.04, to === 0 ? 1 - sceneState.heroIntro : to === 1 ? 0.55 + sceneState.chaos * 0.45 : 0.04, f)
    const wobbleAmp = reduced ? 0 : 0.035 + messy * 0.2
    const dim = S('dim')
    const selW = THREE.MathUtils.clamp(1 - Math.abs(st - 2) / 0.4, 0, 1)
    const sel = sceneState.activePillar ? PILLARS.indexOf(sceneState.activePillar) : -1

    if (group.current) {
      const off0 = STAGE[from].off, off1 = STAGE[to].off
      const sc = S('scale')
      group.current.position.x += (lerp(off0[0], off1[0], f) - group.current.position.x) * ease
      group.current.position.y += (lerp(off0[1], off1[1], f) - group.current.position.y) * ease
      group.current.scale.setScalar(group.current.scale.x + (sc - group.current.scale.x) * ease)
      const tx = reduced ? 0 : sceneState.pointerX * 0.16, ty = reduced ? 0 : -sceneState.pointerY * 0.1
      group.current.rotation.y += (tx - group.current.rotation.y) * Math.min(1, delta * 1.6)
      group.current.rotation.x += (ty - group.current.rotation.x) * Math.min(1, delta * 1.6)
    }

    for (let i = 0; i < N; i++) {
      const node = nodes.current[i]
      if (!node) continue
      const a = layout(from, i, t), b = layout(to, i, t)
      const w = wobbleAmp * (i === 0 ? 0.2 : 1)
      const tx = lerp(a[0], b[0], f) + Math.sin(t * (0.5 + R(i, 11)) + i) * w
      const ty = lerp(a[1], b[1], f) + Math.cos(t * (0.45 + R(i, 12)) + i * 2) * w
      const tz = lerp(a[2], b[2], f) + Math.sin(t * 0.4 + i * 3) * w * 0.6
      const sp = from === 0 && sceneState.heroIntro < 1 ? ease * 0.7 : ease
      node.position.x += (tx - node.position.x) * sp
      node.position.y += (ty - node.position.y) * sp
      node.position.z += (tz - node.position.z) * sp

      const role = roleOf(i)
      const cl = clusterOf(i)
      const isSel = selW > 0.01 && sel >= 0 && cl === sel
      const dimmed = selW > 0.01 && sel >= 0 && cl !== sel && cl >= 0
      let scale = role === 'core' ? 1 : 1
      if (isSel) scale = 1 + 0.55 * selW
      if (dimmed) scale = 1 - 0.3 * selW
      node.scale.setScalar(node.scale.x + (scale - node.scale.x) * ease)
      if (role === 'in') node.rotation.z = t * 0.3 + i
      const m = mats.current[i]
      if (m) {
        const hot = role === 'core' || role === 'out'
        tmp.set(hot ? pal.soft : role === 'proc' ? pal.soft : '#eeeef5')
        m.color.copy(tmp)
        m.emissive.set(pal.base)
        const targetOp = (dimmed ? 0.25 : 1) * dim * (from === 0 && sceneState.heroIntro < 1 ? 0.35 + sceneState.heroIntro * 0.65 : 1)
        m.opacity += (targetOp - m.opacity) * ease
        const em = role === 'core' ? 1.1 : role === 'out' ? 0.75 : role === 'proc' ? 0.45 : 0.12
        m.emissiveIntensity += ((isSel ? em + 0.7 * selW : em) - m.emissiveIntensity) * ease
      }
    }
    const labelVis = THREE.MathUtils.clamp((3.6 - st) / 0.6, 0, 1) * (st < 1 ? sceneState.heroIntro : 1)
    for (const key in LABELS) {
      const el = sceneState.labelEls[key], node = nodes.current[key]
      if (!el || !node) continue
      node.getWorldPosition(wp).project(state.camera)
      el.style.transform = `translate(${((wp.x * 0.5 + 0.5) * state.size.width).toFixed(1)}px,${((-wp.y * 0.5 + 0.5) * state.size.height).toFixed(1)}px)`
      el.style.opacity = (labelVis * 0.85 * dim).toFixed(3)
    }
    rings.current.forEach((ring, idx) => {
      if (!ring) return
      ring.rotation.x = t * (0.45 + idx * 0.2) + idx
      ring.rotation.y = t * (0.3 - idx * 0.1)
      ring.material.opacity = 0.55 * dim * (from === 0 ? 0.2 + sceneState.heroIntro * 0.8 : 1)
      ring.material.color.set(pal.base)
    })

    // edges
    const baseC = tmp.set(pal.base)
    for (let e = 0; e < edges.length; e++) {
      const [ia, ib, kind] = edges[e]
      const p = nodes.current[ia]?.position, q = nodes.current[ib]?.position
      if (!p || !q) continue
      const o = e * 6
      linePos[o] = p.x; linePos[o + 1] = p.y; linePos[o + 2] = p.z
      linePos[o + 3] = q.x; linePos[o + 4] = q.y; linePos[o + 5] = q.z
      const amt = (kind === 0 ? live * (0.55 + 0.45 * (1 - messy * 0.6)) : messy * 0.8) * dim
      const inSel = selW > 0.01 && sel >= 0 && (clusterOf(ia) === sel || clusterOf(ib) === sel)
      const k = amt * (inSel ? 1 + selW * 0.8 : 1) * 0.65
      lineCol[o] = baseC.r * k; lineCol[o + 1] = baseC.g * k; lineCol[o + 2] = baseC.b * k
      lineCol[o + 3] = baseC.r * k; lineCol[o + 4] = baseC.g * k; lineCol[o + 5] = baseC.b * k
    }
    if (lineGeo.current) { lineGeo.current.attributes.position.needsUpdate = true; lineGeo.current.attributes.color.needsUpdate = true }

    // packets travelling input → capability → core → output
    const speed = reduced ? 0.04 : 0.16
    tmp2.set(pal.soft)
    for (let p = 0; p < PACKETS; p++) {
      const e = edges[p % FLOW]
      const A = nodes.current[e[0]]?.position, B = nodes.current[e[1]]?.position
      if (!A || !B) continue
      const u = (t * speed * (0.6 + R(p, 7) * 0.8) + R(p, 8)) % 1
      ptPos[p * 3] = lerp(A.x, B.x, u); ptPos[p * 3 + 1] = lerp(A.y, B.y, u); ptPos[p * 3 + 2] = lerp(A.z, B.z, u)
      const fade = Math.sin(u * Math.PI) * live * dim * (1 - messy * 0.8)
      ptCol[p * 3] = tmp2.r * fade; ptCol[p * 3 + 1] = tmp2.g * fade; ptCol[p * 3 + 2] = tmp2.b * fade
    }
    if (pointGeo.current) { pointGeo.current.attributes.position.needsUpdate = true; pointGeo.current.attributes.color.needsUpdate = true }
  })

  const geo = (i) => {
    const r = roleOf(i)
    if (r === 'core') return <icosahedronGeometry args={[0.2, 2]} />
    if (r === 'in') return <boxGeometry args={[0.1, 0.1, 0.1]} />
    if (r === 'proc') return <sphereGeometry args={[0.075, 18, 18]} />
    return <sphereGeometry args={[0.095, 20, 20]} />
  }

  return <group ref={group}>
    <lineSegments frustumCulled={false}>
      <bufferGeometry ref={lineGeo}>
        <bufferAttribute attach="attributes-position" args={[linePos, 3]} />
        <bufferAttribute attach="attributes-color" args={[lineCol, 3]} />
      </bufferGeometry>
      <lineBasicMaterial ref={lineMat} vertexColors transparent blending={THREE.AdditiveBlending} depthWrite={false} />
    </lineSegments>
    <points frustumCulled={false}>
      <bufferGeometry ref={pointGeo}>
        <bufferAttribute attach="attributes-position" args={[ptPos, 3]} />
        <bufferAttribute attach="attributes-color" args={[ptCol, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.075} sizeAttenuation vertexColors transparent blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
    {Array.from({ length: N }, (_, i) => <mesh key={i} ref={(n) => { nodes.current[i] = n }}>
      {geo(i)}
      <meshStandardMaterial ref={(m) => { mats.current[i] = m }} color="#eeeef5" emissive="#9b8bff" emissiveIntensity={0.3} transparent opacity={0} roughness={0.3} metalness={0.55} />
      {i === 0 && [0.42, 0.62].map((rad, idx) => <mesh key={idx} ref={(n) => { rings.current[idx] = n }}>
        <torusGeometry args={[rad, 0.008, 8, 90]} />
        <meshBasicMaterial transparent opacity={0.5} color="#9b8bff" />
      </mesh>)}
    </mesh>)}
  </group>
}
