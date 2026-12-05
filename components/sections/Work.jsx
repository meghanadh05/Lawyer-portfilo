'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { projects } from './projects'

export default function Work() {
  const count = projects.length
  const [active, setActive] = useState(0)
  const [seen, setSeen] = useState(false)
  const root = useRef(null)
  const drag = useRef(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const go = useCallback((i) => setActive(((i % count) + count) % count), [count])
  const posOf = (i) => {
    let o = ((i - active) % count + count) % count
    if (o > count / 2) o -= count
    return o === 0 ? 'center' : o < 0 ? 'left' : 'right'
  }
  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1) }
  }
  const onDown = (e) => { drag.current = { x: e.clientX, id: e.pointerId } }
  const onUp = (e) => {
    if (!drag.current) return
    const dx = e.clientX - drag.current.x
    drag.current = null
    if (Math.abs(dx) > 55) go(active + (dx < 0 ? 1 : -1))
  }
  const current = projects[active]

  return <section className="work v2-section page-section theme-light" id="work" data-scene="usecases" ref={root}>
    <header className="v2-head v2-head-center">
      <div className="eyebrow"><span>05</span>REPRESENTATIVE MATTERS</div>
      <h2>Where careful advice<br /><em>makes a difference.</em></h2>
      <p>Explore examples of the situations our practice is designed to address.</p>
    </header>

    <div className={`work-stage${seen ? ' is-in' : ''}`} role="group" aria-roledescription="carousel" aria-label="Representative matters" tabIndex={0}
      onKeyDown={onKey} onPointerDown={onDown} onPointerUp={onUp} onPointerCancel={() => { drag.current = null }}>
      {projects.map((p, i) => {
        const pos = posOf(i)
        return <article key={p.id} className="work-card" data-pos={pos} aria-hidden={pos !== 'center'}
          style={{ '--delay': `${i * 90}ms` }}
          onClick={() => pos !== 'center' && go(i)}>
          <div className="work-card-float">
            <div className="work-card-border"><div className="work-card-body">
              <div className="work-card-top"><span className="mono">MATTER {p.id} / {String(count).padStart(2, '0')}</span><span className="work-type">{p.type}</span></div>
              {p.image && <div className="work-visual"><img src={p.image} alt="" loading="lazy" /></div>}
              <div className="work-card-main">
                <h3>{p.title}</h3>
                <p className="work-summary">{p.summary}</p>
              </div>
              <ul className="work-card-tags">{p.tags.slice(0, 3).map((tag) => <li key={tag}>{tag}</li>)}</ul>
              <div className="work-card-foot"><span>{pos === 'center' ? 'SELECTED' : 'VIEW MATTER'}</span><b>╱</b></div>
            </div></div>
          </div>
        </article>
      })}
    </div>

    <div className="work-controls">
      <button type="button" className="work-arrow" aria-label="Previous matter" onClick={() => go(active - 1)}>←</button>
      <div className="work-dots" role="tablist" aria-label="Choose a representative matter">
        {projects.map((p, i) => <button key={p.id} type="button" role="tab" aria-selected={i === active} aria-label={`Matter ${p.id}`} className={i === active ? 'on' : ''} onClick={() => go(i)}><span>{p.id}</span></button>)}
      </div>
      <button type="button" className="work-arrow" aria-label="Next matter" onClick={() => go(active + 1)}>→</button>
    </div>

    <div className="work-detail" key={current.id} aria-live="polite">
      <div className="work-detail-head">
        <span className="mono"><i className="node-mark" /> REPRESENTATIVE MATTER {current.id}</span>
        <h3>{current.title}</h3>
      </div>
      <div className="work-detail-grid">
        <div><span className="mono">THE SITUATION</span><p>{current.problem}</p></div>
        <div><span className="mono">OUR APPROACH</span><p>{current.solution}</p></div>
        <div><span className="mono">THE OBJECTIVE</span><p>{current.outcome}</p></div>
      </div>
      <div className="work-detail-foot">
        <ul>{current.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        {current.href && <a className="button button-quiet" href={current.href} target="_blank" rel="noopener noreferrer">View matter <span>↗</span></a>}
        {current.note && <p className="work-note">{current.note}</p>}
      </div>
    </div>
  </section>
}
