'use client'

import { useEffect, useState } from 'react'
import { sceneState } from '../three/sceneState'
import { STYLES } from '../three/Scene'

// "Style" preview: pick which 3D concept the homepage uses. Desktop = floating panel, phone = bottom sheet.
export default function DesignSwitcher() {
  const [selected, setSelected] = useState('mess')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get('style')
    if (p && STYLES.some((s) => s.id === p)) setSelected(p)
    const close = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [])

  function select(id) {
    setSelected(id); setOpen(false)
    sceneState.variant = id
    sceneState.ordered = 0; sceneState.phoneScreen = 0; sceneState.segment = 0; sceneState.towerLevel = 0
    window.dispatchEvent(new CustomEvent('iql:variant', { detail: id }))
    const url = new URL(window.location.href); url.searchParams.set('style', id); window.history.replaceState(null, '', url)
  }
  const cur = STYLES.find((s) => s.id === selected)

  return <aside className={`design-switcher${open ? ' is-open' : ''}`} aria-label="3D style preview">
    <button type="button" className="ds-toggle" aria-expanded={open} aria-controls="ds-list" onClick={() => setOpen(!open)}>
      <span className="ds-label mono">STYLE</span><b>{cur.n}</b><span className="ds-name">{cur.name}</span><i aria-hidden="true">{open ? '×' : '▴'}</i>
    </button>
    <div id="ds-list" className="ds-list" role="group" aria-label="Choose a 3D style">
      <p className="ds-head mono">PREVIEW 3D STYLE</p>
      {STYLES.map((s) => <button key={s.id} type="button" aria-pressed={selected === s.id} onClick={() => select(s.id)}>
        <span className="ds-n mono">{s.n}</span><span className="ds-t"><b>{s.name}</b><small>{s.note}</small></span>
      </button>)}
    </div>
    {open && <button type="button" className="ds-scrim" aria-label="Close style list" onClick={() => setOpen(false)} />}
  </aside>
}
