'use client'

import { useEffect, useRef, useState } from 'react'
import { sceneState } from '../lib/sceneState'
const problems = [
  { n: '01', title: 'Unclear obligations', copy: 'Dense agreements and shifting responsibilities can make an important decision harder than it should be.', fix: 'We translate the legal position into clear options, risks and next steps.' },
  { n: '02', title: 'Business risk', copy: 'A poorly structured deal or an overlooked obligation can create avoidable exposure later.', fix: 'Thoughtful drafting and review protect the commercial intent from the outset.' },
  { n: '03', title: 'Disputes', copy: 'When a disagreement escalates, delay and uncertainty can distract from everything else.', fix: 'We assess the record early and pursue the most proportionate route to resolution.' },
  { n: '04', title: 'Regulatory pressure', copy: 'Compliance questions often arrive with tight deadlines and serious operational consequences.', fix: 'Practical advice turns complex requirements into an actionable response.' },
  { n: '05', title: 'Personal stakes', copy: 'Family, property and succession matters need care as well as legal precision.', fix: 'We provide discreet counsel centred on your priorities and long-term interests.' },
]

export default function Problem() {
  const [active, setActive] = useState(0)
  const rows = useRef([])

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const mid = window.innerHeight * 0.5
      let best = 0, bestD = Infinity
      rows.current.forEach((el, i) => {
        if (!el) return
        const r = el.getBoundingClientRect()
        const d = Math.abs(r.top + r.height / 2 - mid)
        if (d < bestD) { bestD = d; best = i }
      })
      setActive(best)
      sceneState.chaos = (best + 1) / problems.length
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf) }
  }, [])

  return <section className="problem2 v2-section page-section theme-light" id="problem" data-scene="problem">
    <div className="problem2-layout">
      <header className="v2-head problem2-sticky">
        <div className="eyebrow"><span>02</span>WHEN THE LAW MATTERS</div>
        <h2>Complex matters.<br />Clear paths<br /><em>forward.</em></h2>
        <p>Legal issues rarely arrive in isolation. We bring clarity to the facts, the law and the decisions ahead.</p>
        <div className="problem2-count" aria-hidden="true">
          <b>{String(active + 1).padStart(2, '0')}</b><span>/ {String(problems.length).padStart(2, '0')}</span>
          <i><u style={{ transform: `scaleX(${(active + 1) / problems.length})` }} /></i>
        </div>
      </header>
      <ol className="problem2-list">
        {problems.map((p, i) => <li key={p.n} ref={(el) => { rows.current[i] = el }} className={i === active ? 'on' : ''}>
          <span className="problem2-n">{p.n}</span>
          <div>
            <h3>{p.title}</h3>
            <p className="problem2-copy">{p.copy}</p>
            <p className="problem2-fix"><i className="node-mark" /> {p.fix}</p>
          </div>
        </li>)}
      </ol>
    </div>
  </section>
}
