'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { Suspense, useEffect, useRef, useState } from 'react'
import { sceneState } from './sceneState'
import useReducedMotion from '../animation/useReducedMotion'
import MessScene from './scenes/MessScene'
import PhoneScene from './scenes/PhoneScene'
import FlightScene from './scenes/FlightScene'
import BusinessScene from './scenes/BusinessScene'
import TowerScene from './scenes/TowerScene'

export const STYLES = [
  { id: 'mess', n: '01', name: 'Fix the mess', note: 'Chaos → clean results', C: MessScene },
  { id: 'phone', n: '02', name: 'Phone demo', note: 'The product on a phone', C: PhoneScene },
  { id: 'flight', n: '03', name: 'Flight path', note: 'Fly through the process', C: FlightScene },
  { id: 'business', n: '04', name: 'Your business', note: 'Pick a business type', C: BusinessScene },
  { id: 'tower', n: '05', name: 'Growth tower', note: 'Project → SaaS', C: TowerScene },
]

// Where each style sits on desktop (right of the headline) and on a phone (below the headline).
const ANCHOR = {
  mess: { d: [2.7, 0.55, 0.9], m: [0, -1.2, 0.6] },
  phone: { d: [2.9, 0, 1.15], m: [0, -1.45, 0.66] },
  flight: { d: [0, 0, 1], m: [0, -0.9, 1] },
  business: { d: [2.8, 0.1, 0.62], m: [0, -1.6, 0.5] },
  tower: { d: [2.9, -0.35, 0.58], m: [0, -1.65, 0.46] },
}
const CAM = { flight: { d: 70, m: 78 } }

function Anchor({ id, children }) {
  const g = useRef()
  useFrame((_, dt) => {
    const a = ANCHOR[id][sceneState.mobile ? 'm' : 'd']
    // after the hero the world drifts to the middle so it sits behind content in dark sections
    const k = 1 - Math.min(1, Math.max(0, sceneState.stage)) * (sceneState.mobile ? 0 : 0.0)
    const s = a[2] * (0.88 + 0.12 * sceneState.heroIntro)
    const e = 1 - Math.exp(-dt * 3.5)
    g.current.position.x += (a[0] * k - g.current.position.x) * e
    g.current.position.y += (a[1] - g.current.position.y) * e
    g.current.scale.x += (s - g.current.scale.x) * e
    g.current.scale.y = g.current.scale.z = g.current.scale.x
  })
  return <group ref={g} scale={0.01}>{children}</group>
}

export default function Scene() {
  const reduced = useReducedMotion()
  const [mobile, setMobile] = useState(false)
  const [variant, setVariant] = useState('mess')

  useEffect(() => { sceneState.reduced = reduced }, [reduced])
  useEffect(() => {
    const q = window.matchMedia('(max-width: 680px)')
    const upd = () => { setMobile(q.matches); sceneState.mobile = q.matches }
    upd(); q.addEventListener('change', upd)
    const param = new URLSearchParams(window.location.search).get('style')
    if (param && STYLES.some((s) => s.id === param)) { sceneState.variant = param; setVariant(param) }
    const on = (e) => setVariant(e.detail)
    window.addEventListener('iql:variant', on)
    // pointer for subtle parallax (canvas itself ignores pointer events)
    const mv = (e) => { sceneState.pointerX = e.clientX / window.innerWidth * 2 - 1; sceneState.pointerY = e.clientY / window.innerHeight * 2 - 1 }
    window.addEventListener('pointermove', mv, { passive: true })
    return () => { q.removeEventListener('change', upd); window.removeEventListener('iql:variant', on); window.removeEventListener('pointermove', mv) }
  }, [])

  const style = STYLES.find((s) => s.id === variant) || STYLES[0]
  const Active = style.C
  const fov = CAM[variant] ? CAM[variant][mobile ? 'm' : 'd'] : (mobile ? 54 : 43)
  return <div className="three-world" aria-hidden="true">
    <Canvas key={variant} camera={{ fov, position: [0, 0, mobile ? 9 : 8], near: 0.1, far: 80 }} dpr={[1, mobile ? 1.5 : 1.75]} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 4, 5]} intensity={2.4} color="#9cc4ff" />
      <pointLight position={[-4, -2, 3]} intensity={30} color="#ff6a1f" distance={14} />
      <Suspense fallback={null}><Anchor id={variant}><Active /></Anchor></Suspense>
    </Canvas>
  </div>
}
