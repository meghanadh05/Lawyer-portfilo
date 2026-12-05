'use client'

import { useFrame } from '@react-three/fiber'
import { MeshTransmissionMaterial } from '@react-three/drei'
import { useRef } from 'react'
import { sceneState } from './sceneState'

export default function HeroQ() {
  const group = useRef(null)
  const tail = useRef(null)
  const material = useRef(null)
  const tailMaterial = useRef(null)

  useFrame((_, delta) => {
    const progress = sceneState.progress
    const activated = 0.72 + sceneState.heroIntro * 0.28
    const nextScale = progress > 0.94 ? 1 - (progress - 0.94) * 7 : activated + Math.sin(progress * Math.PI * 2) * 0.035
    if (group.current) {
      group.current.position.x = 2.1 + (progress > 0.16 ? -0.2 : 0)
      group.current.position.y = 0.1
      group.current.scale.setScalar(Math.max(0.55, nextScale))
      group.current.rotation.y += ((sceneState.pointerX * 0.12) - group.current.rotation.y) * Math.min(1, delta * 1.8)
      group.current.rotation.x += ((-sceneState.pointerY * 0.1) - group.current.rotation.x) * Math.min(1, delta * 1.8)
      group.current.rotation.z = Math.sin(progress * Math.PI * 2) * 0.035
    }
    if (tail.current) tail.current.visible = progress < 0.975 && sceneState.heroIntro > 0.24
    const editorial = sceneState.variant === 'editorial'
    const circuit = sceneState.variant === 'circuit'
    if (material.current) {
      material.current.opacity = progress > 0.94 ? Math.max(0, 1 - (progress - 0.94) * 15) : 0.2 + sceneState.heroIntro * 0.76
      material.current.color.set(editorial ? '#282329' : circuit ? '#dffbff' : '#f3f2fa')
      material.current.emissive.set(editorial ? '#a34f2d' : circuit ? '#007da5' : '#3e3375')
    }
    if (tailMaterial.current) {
      tailMaterial.current.color.set(editorial ? '#282329' : circuit ? '#dffbff' : '#ecebf2')
      tailMaterial.current.emissive.set(editorial ? '#a34f2d' : circuit ? '#007da5' : '#6256a3')
    }
  })

  return <group ref={group}>
    <mesh>
      <torusGeometry args={[0.92, 0.145, 32, 120]} />
      <MeshTransmissionMaterial ref={material} color="#f3f2fa" roughness={0.22} metalness={0.72} thickness={0.28} transmission={0.12} ior={1.3} emissive="#3e3375" emissiveIntensity={0.28} />
    </mesh>
    <mesh ref={tail} position={[0.53, -0.53, 0.025]} rotation={[0, 0, -Math.PI * 0.75]}>
      <cylinderGeometry args={[0.15, 0.15, 1.43, 24]} />
      <meshStandardMaterial ref={tailMaterial} color="#ecebf2" metalness={0.78} roughness={0.24} emissive="#6256a3" emissiveIntensity={0.16} />
    </mesh>
    <mesh position={[-0.95, 1.16, 0]}>
      <sphereGeometry args={[0.11, 24, 24]} />
      <meshStandardMaterial color="#e7e5f1" emissive="#8b78ff" emissiveIntensity={1.3} />
    </mesh>
  </group>
}
