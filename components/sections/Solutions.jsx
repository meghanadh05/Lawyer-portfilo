'use client'

import { useEffect, useState } from 'react'
import { sceneState } from '../lib/sceneState'
const pillars = [
  { key: 'ai', n: '01', name: 'Business', line: 'Structure. Protect. Grow.',
    services: ['Company advisory', 'Commercial contracts', 'Founder agreements', 'Employment matters', 'Regulatory guidance'],
    problem: 'A founder is entering a key commercial relationship with unclear responsibilities and risk.',
    build: 'We review the deal, identify exposure and shape an agreement that reflects the commercial intent.' },
  { key: 'automation', n: '02', name: 'Disputes', line: 'Assess. Negotiate. Resolve.',
    services: ['Commercial disputes', 'Contract claims', 'Pre-litigation strategy', 'Negotiation & mediation', 'Court representation'],
    problem: 'A contractual disagreement is beginning to disrupt operations and important relationships.',
    build: 'We evaluate the evidence, define the strongest position and pursue a proportionate resolution strategy.' },
  { key: 'software', n: '03', name: 'Private client', line: 'Plan. Preserve. Reassure.',
    services: ['Property matters', 'Family advisory', 'Wills & succession', 'Estate planning', 'Private agreements'],
    problem: 'A family needs to protect assets and set out future intentions with clarity.',
    build: 'We create a coordinated legal plan that reflects personal priorities and reduces future uncertainty.' },
]

export default function Solutions() {
  const [open, setOpen] = useState('ai')

  useEffect(() => {
    const onPillar = (e) => setOpen(e.detail)
    window.addEventListener('iql:pillar', onPillar)
    return () => window.removeEventListener('iql:pillar', onPillar)
  }, [])

  useEffect(() => {
    sceneState.activePillar = open
    return () => { sceneState.activePillar = null }
  }, [open])

  return <section className="solve v2-section page-section theme-blue" id="solutions" data-scene="solutions">
    <header className="v2-head solve-head">
      <div className="eyebrow"><span>03</span>PRACTICE AREAS</div>
      <h2>Focused advice.<br /><em>Whole-picture thinking.</em></h2>
      <p>We connect legal detail with the wider commercial and personal context, so every recommendation serves a clear purpose.</p>
    </header>

    <div className="solve-list" role="list">
      {pillars.map((p) => {
        const on = open === p.key
        return <div role="listitem" key={p.key} className={`solve-item${on ? ' on' : ''}`} data-pillar={p.key}
          onPointerEnter={() => setOpen(p.key)}>
          <button type="button" className="solve-trigger" aria-expanded={on} aria-controls={`solve-${p.key}`} onClick={() => setOpen(p.key)} onFocus={() => setOpen(p.key)}>
            <span className="solve-n mono">{p.n}</span>
            <span className="solve-name">{p.name}</span>
            <span className="solve-line">{p.line}</span>
            <span className="solve-plus" aria-hidden="true" />
          </button>
          <div className="solve-panel" id={`solve-${p.key}`}><div className="solve-panel-in">
            <ul className="solve-chips">{p.services.map((s) => <li key={s}>{s}</li>)}</ul>
            <div className="solve-case">
              <div><span className="mono">THE SITUATION</span><p>{p.problem}</p></div>
              <i className="solve-arrow" aria-hidden="true">→</i>
              <div><span className="mono">HOW WE HELP</span><p>{p.build}</p></div>
            </div>
          </div></div>
        </div>
      })}
    </div>
    <p className="solve-foot mono"><i className="node-mark" /> ONE FIRM · CONNECTED ADVICE · ENDURING RELATIONSHIPS</p>
  </section>
}
