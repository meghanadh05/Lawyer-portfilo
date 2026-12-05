'use client'

import { useEffect, useState } from 'react'
import { sceneState } from '../three/sceneState'
import { segments, towerStages } from '../three/segments'

const screens = ['Support', 'Leads', 'Dashboard']

// Small, thumb-friendly controls under the hero that drive whichever 3D style is selected.
export default function SceneControls() {
  const [variant, setVariant] = useState('mess')
  const [, force] = useState(0)
  const bump = () => force((n) => n + 1)

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get('style')
    if (p) setVariant(p)
    const on = (e) => { setVariant(e.detail); bump() }
    window.addEventListener('iql:variant', on)
    return () => window.removeEventListener('iql:variant', on)
  }, [])

  // Fix-the-mess teaser: if nobody taps, run the demo once after a few seconds.
  useEffect(() => {
    if (variant !== 'mess') return
    let touched = false
    const id = setTimeout(() => { if (!touched && sceneState.ordered === 0) { sceneState.ordered = 1; bump() } }, 6500)
    const mark = () => { touched = true }
    window.addEventListener('iql:touched', mark)
    return () => { clearTimeout(id); window.removeEventListener('iql:touched', mark) }
  }, [variant])

  // Phone demo: cycle screens automatically until the visitor picks one.
  useEffect(() => {
    if (variant !== 'phone') return
    let manual = false
    const id = setInterval(() => { if (!manual) { sceneState.phoneScreen = (sceneState.phoneScreen + 1) % 3; bump() } }, 4200)
    const mark = () => { manual = true }
    window.addEventListener('iql:touched', mark)
    return () => { clearInterval(id); window.removeEventListener('iql:touched', mark) }
  }, [variant])

  const touch = () => window.dispatchEvent(new Event('iql:touched'))

  let body = null
  if (variant === 'mess') {
    const done = sceneState.ordered === 1
    body = <>
      <button type="button" className="sc-main" onClick={() => { touch(); sceneState.ordered = done ? 0 : 1; bump() }}>{done ? 'Undo' : 'Fix the mess'} <span>{done ? '↺' : '→'}</span></button>
      <span className="sc-status mono"><i className={done ? 'ok' : 'bad'} />{done ? 'AUTOMATED' : 'MANUAL & MESSY'}</span>
    </>
  } else if (variant === 'phone') {
    body = <div className="sc-chips" role="tablist" aria-label="Demo screen">{screens.map((n, i) => <button key={n} role="tab" aria-selected={sceneState.phoneScreen === i} className={sceneState.phoneScreen === i ? 'on' : ''} onClick={() => { touch(); sceneState.phoneScreen = i; bump() }}>{n}</button>)}</div>
  } else if (variant === 'flight') {
    body = <span className="sc-status mono"><i className="ok" />SCROLL TO FLY THROUGH THE PROCESS ↓</span>
  } else if (variant === 'business') {
    const seg = segments[sceneState.segment]
    body = <>
      <div className="sc-chips" role="tablist" aria-label="Business type">{segments.map((s, i) => <button key={s.name} role="tab" aria-selected={sceneState.segment === i} className={sceneState.segment === i ? 'on' : ''} onClick={() => { sceneState.segment = i; sceneState.segmentAt = performance.now(); window.dispatchEvent(new Event('iql:segment')); bump() }}>{s.name}</button>)}</div>
      <p className="sc-note"><b>Repetitive work we can take off your plate:</b> {seg.work.join(' · ')}</p>
    </>
  } else if (variant === 'tower') {
    const lv = sceneState.towerLevel
    body = <>
      <button type="button" className="sc-main" onClick={() => { sceneState.towerLevel = (sceneState.towerLevel + 1) % 4; bump() }}>{lv >= 3 ? 'Start again' : 'Next stage'} <span>{lv >= 3 ? '↺' : '→'}</span></button>
      <span className="sc-status mono"><i className="ok" />{towerStages[lv]}</span>
    </>
  }
  return <div className="scene-controls" data-variant={variant}>{body}</div>
}
