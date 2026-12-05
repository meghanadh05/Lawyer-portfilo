'use client'

import { useState } from 'react'
import { sceneState } from '../lib/sceneState'
const principles = [
  ['01', 'Clarity first', 'We explain the law, the risks and the available choices without unnecessary complexity.'],
  ['02', 'Commercial judgment', 'Advice is grounded in what the decision needs to achieve in the real world.'],
  ['03', 'Personal attention', 'Every matter receives thoughtful preparation and direct, responsive communication.'],
  ['04', 'Proportionate action', 'The strategy should fit the stakes, urgency and resources involved.'],
  ['05', 'Rigorous preparation', 'Careful analysis creates stronger advice, negotiation and advocacy.'],
  ['06', 'Candour', 'We communicate honestly about strengths, uncertainty, cost and possible outcomes.'],
  ['07', 'Long-term perspective', 'We look beyond the immediate issue to protect relationships and future interests.'],
]
const segments = ['Businesses', 'Founders', 'Professionals', 'Property owners', 'Families', 'Executives', 'Investors', 'Trustees', 'Individuals']

export default function WhyIQL() {
  const [on, setOn] = useState(0)
  const pick = (i) => { setOn(i); sceneState.orbitIndex = i }
  return <section className="about v2-section page-section theme-dark" id="about" data-scene="why">
    <header className="v2-head about-head">
      <div className="eyebrow"><span>06</span>THE FIRM</div>
      <blockquote className="about-quote">
        <span className="q-strong">Good legal advice does more than identify the law.</span>{' '}
        <span className="q-soft">It brings clarity to difficult choices and gives clients the confidence to act.</span>
      </blockquote>
    </header>

    <div className="about-body">
      <figure className="about-image">
        <img src="/images/legal-consultation.jpg" alt="An advocate reviewing a legal document with a client" loading="lazy" />
        <figcaption><span>ATTENTIVE COUNSEL</span><span>EVERY MATTER BEGINS WITH LISTENING</span></figcaption>
      </figure>
      <ul className="about-grid">
        {principles.map(([n, t, c], i) => <li key={n} className={i === on ? 'on' : ''}
          onPointerEnter={() => pick(i)} onFocus={() => pick(i)} tabIndex={0}>
          <span className="mono">{n}</span><h3>{t}</h3><p>{c}</p>
        </li>)}
      </ul>
      <div className="about-who">
        <span className="mono"><i className="node-mark" /> WHO WE ADVISE</span>
        <p>Businesses and individuals who value clear thinking, attentive service and practical legal strategy.</p>
        <ul>{segments.map((s) => <li key={s}>{s}</li>)}</ul>
      </div>
    </div>
  </section>
}
