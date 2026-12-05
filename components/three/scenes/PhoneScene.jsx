'use client'

// STYLE 02 — PHONE DEMO
// A 3D phone whose screen plays illustrative flows: support chat, lead qualification, dashboard.
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { sceneState } from '../sceneState'
import { NEON, CYAN, ORANGE, damp, roundedPlane, makeCanvasTexture, rrect, FONT, MONO } from './utils'

const W = 540, H = 1080

function drawScreen(ctx, w, h, idx) {
  ctx.fillStyle = '#070d1f'; ctx.fillRect(0, 0, w, h)
  const g = ctx.createRadialGradient(w * 0.8, 0, 10, w * 0.8, 0, 520); g.addColorStop(0, 'rgba(47,128,255,.35)'); g.addColorStop(1, 'rgba(47,128,255,0)')
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = '#9db4e6'; ctx.font = `500 22px ${MONO}`; ctx.fillText('9:41', 36, 54)
  const title = ['SUPPORT ASSISTANT', 'LEAD QUALIFICATION', 'BUSINESS DASHBOARD'][idx]
  ctx.fillStyle = '#fff'; ctx.font = `700 28px ${FONT}`; ctx.fillText(title, 36, 130)
  ctx.fillStyle = ORANGE; ctx.beginPath(); ctx.arc(w - 50, 120, 9, 0, 7); ctx.fill()
  const bubble = (x, y, bw, bh, fill, text, color = '#fff', size = 26) => {
    ctx.fillStyle = fill; rrect(ctx, x, y, bw, bh, 26); ctx.fill()
    ctx.fillStyle = color; ctx.font = `600 ${size}px ${FONT}`
    text.split('\n').forEach((ln, k) => ctx.fillText(ln, x + 26, y + 46 + k * 36))
  }
  if (idx === 0) {
    bubble(36, 200, 340, 80, '#16223f', 'Where is my order?')
    bubble(w - 36 - 400, 320, 400, 80, NEON, 'Let me check that\nfor you…')
    bubble(w - 36 - 400, 440, 400, 120, NEON, 'Found it. I’ve shared\nthe latest update.')
    bubble(36, 610, 400, 80, '#16223f', 'Can I speak to someone?')
    bubble(w - 36 - 430, 730, 430, 120, ORANGE, 'Of course — handing\nyou to our team.', '#0a0f1c')
  } else if (idx === 1) {
    const row = (y, label, done) => {
      ctx.fillStyle = '#101a36'; rrect(ctx, 36, y, w - 72, 130, 28); ctx.fill()
      ctx.fillStyle = done ? CYAN : '#3a4a78'; ctx.beginPath(); ctx.arc(92, y + 65, 22, 0, 7); ctx.fill()
      ctx.fillStyle = '#0a0f1c'; ctx.font = `800 26px ${FONT}`; if (done) ctx.fillText('✓', 82, y + 75)
      ctx.fillStyle = '#fff'; ctx.font = `700 28px ${FONT}`; ctx.fillText(label, 140, y + 76)
    }
    row(200, 'New enquiry received', true); row(360, 'Needs collected', true); row(520, 'Lead categorised', true); row(680, 'Sales team notified', true)
    ctx.fillStyle = '#7f95c8'; ctx.font = `500 22px ${MONO}`; ctx.fillText('AUTOMATED · NO MANUAL STEPS', 36, 880)
  } else {
    const bars = [0.45, 0.7, 0.55, 0.9, 0.65]
    ctx.fillStyle = '#101a36'; rrect(ctx, 36, 200, w - 72, 430, 32); ctx.fill()
    bars.forEach((v, i) => { ctx.fillStyle = i === 3 ? ORANGE : NEON; rrect(ctx, 76 + i * 80, 590 - v * 330, 50, v * 330, 12); ctx.fill() })
    ;['Enquiries', 'Leads', 'Reports'].forEach((l, i) => {
      ctx.fillStyle = '#101a36'; rrect(ctx, 36 + i * 154, 660, 142, 110, 22); ctx.fill()
      ctx.fillStyle = '#9db4e6'; ctx.font = `500 20px ${MONO}`; ctx.fillText(l.toUpperCase(), 52 + i * 154, 706)
      ctx.fillStyle = CYAN; ctx.fillRect(52 + i * 154, 730, 70, 6)
    })
  }
  ctx.fillStyle = '#6f84b8'; ctx.font = `500 20px ${MONO}`; ctx.fillText('ILLUSTRATIVE DEMO', 36, h - 56)
}

export default function PhoneScene() {
  const group = useRef(), shown = useRef(-1)
  const { tex, redraw } = useMemo(() => makeCanvasTexture(W, H, drawScreen), [])
  const screenGeo = useMemo(() => roundedPlane(1.2, 2.5, 0.12), [])
  const cardTex = useMemo(() => [
    makeCanvasTexture(420, 130, (c, w, h) => { c.fillStyle = '#0d1a3a'; rrect(c, 4, 4, w - 8, h - 8, 28); c.fill(); c.strokeStyle = NEON; c.lineWidth = 3; c.stroke(); c.fillStyle = CYAN; c.beginPath(); c.arc(54, h / 2, 14, 0, 7); c.fill(); c.fillStyle = '#fff'; c.font = `700 30px ${FONT}`; c.fillText('New lead', 92, h / 2 + 10) }),
    makeCanvasTexture(420, 130, (c, w, h) => { c.fillStyle = '#0d1a3a'; rrect(c, 4, 4, w - 8, h - 8, 28); c.fill(); c.strokeStyle = ORANGE; c.lineWidth = 3; c.stroke(); c.fillStyle = ORANGE; c.beginPath(); c.arc(54, h / 2, 14, 0, 7); c.fill(); c.fillStyle = '#fff'; c.font = `700 30px ${FONT}`; c.fillText('Question answered', 92, h / 2 + 10) }),
  ], [])
  const chipGeo = useMemo(() => roundedPlane(1.05, 0.325, 0.08), [])
  const cards = useRef([])

  useEffect(() => { document.fonts?.ready.then(() => redraw(shown.current < 0 ? 0 : shown.current)) }, [redraw])

  useFrame((s, dt) => {
    const t = s.clock.elapsedTime
    if (shown.current !== sceneState.phoneScreen) { shown.current = sceneState.phoneScreen; redraw(shown.current) }
    const g = group.current
    const px = sceneState.reduced ? 0 : sceneState.pointerX, py = sceneState.reduced ? 0 : sceneState.pointerY
    const ry = Math.sin(t * 0.5) * 0.28 - 0.18 + px * 0.35 + sceneState.stage * 0.18
    g.rotation.y = damp(g.rotation.y, ry, 3, dt)
    g.rotation.x = damp(g.rotation.x, -py * 0.12 + 0.05, 3, dt)
    g.position.y = Math.sin(t * 0.9) * 0.07
    cards.current.forEach((c, i) => { if (c) { c.position.y = (i ? -0.7 : 0.9) + Math.sin(t * 0.8 + i * 2) * 0.08 } })
  })

  return <group ref={group}>
    <mesh position={[0, 0, -0.5]}><ringGeometry args={[1.9, 1.94, 96]} /><meshBasicMaterial color={NEON} transparent opacity={0.5} /></mesh>
    <RoundedBox args={[1.32, 2.68, 0.14]} radius={0.17} smoothness={5}>
      <meshStandardMaterial color="#0d1424" metalness={0.8} roughness={0.28} />
    </RoundedBox>
    <mesh geometry={screenGeo} position={[0, 0, 0.076]}><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
    <mesh position={[0, 1.2, 0.08]}><circleGeometry args={[0.035, 16]} /><meshBasicMaterial color="#000" /></mesh>
    {[[-1.25, 0.9], [1.2, -0.7]].map(([x], i) => <mesh key={i} ref={(n) => { cards.current[i] = n }} geometry={chipGeo} position={[x, i ? -0.7 : 0.9, 0.45]}>
      <meshBasicMaterial map={cardTex[i].tex} transparent toneMapped={false} />
    </mesh>)}
  </group>
}
