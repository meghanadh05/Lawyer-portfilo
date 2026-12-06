'use client'

import { useEffect, useRef } from 'react'
import { SITE } from '../config'
import { AdvocateMark } from '../brand/Brand'

// Intro sequence (ms). The CSS keyframes in preloader.css follow the same beats:
// scales draw in → beam swings and settles level → wordmark rises → curtain lifts.
const HOLD = 3000      // when the curtain may lift (if the page has loaded)
const MAX_WAIT = 4000  // extra time allowed for a slow page load
const EXIT = 800       // curtain-lift duration

export default function Preloader() {
  const rootRef = useRef(null)
  const { first, last, descriptor } = SITE.brand

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const site = document.querySelector('main')
    const previousOverflow = document.documentElement.style.overflow
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timers = []
    let done = false, leaving = false

    const release = () => {
      document.documentElement.style.overflow = previousOverflow
      if (site) { site.inert = false; site.removeAttribute('aria-hidden') }
    }

    const finish = () => {
      if (done) return
      done = true
      timers.forEach(clearTimeout)
      root.classList.add('lp-finished')
      release()
      window.__lawPortfolioPreloaderDone = true
      root.dispatchEvent(new CustomEvent('law-portfolio:preloader-complete', { bubbles: true }))
    }

    if (reduced) {
      finish()
      return release
    }

    document.documentElement.style.overflow = 'hidden'
    if (site) { site.inert = true; site.setAttribute('aria-hidden', 'true') }

    const leave = () => {
      if (leaving || done) return
      leaving = true
      root.classList.add('lp-leaving')
      // Start the hero entrance while the curtain is lifting.
      timers.push(setTimeout(finish, EXIT * 0.7))
    }
    const leaveWhenLoaded = () => {
      if (document.readyState === 'complete') return leave()
      window.addEventListener('load', leave, { once: true })
      timers.push(setTimeout(leave, MAX_WAIT))
    }
    const skip = () => { root.classList.add('lp-skipped'); leave() }
    const keydown = (event) => { if (event.key === 'Escape') skip() }

    root.classList.add('lp-play')
    timers.push(setTimeout(leaveWhenLoaded, HOLD))
    timers.push(setTimeout(finish, HOLD + MAX_WAIT + EXIT + 2000)) // hard safety net
    root.querySelector('.lp-skip').addEventListener('click', skip)
    window.addEventListener('keydown', keydown)

    return () => {
      timers.forEach(clearTimeout)
      window.removeEventListener('load', leave)
      window.removeEventListener('keydown', keydown)
      release()
    }
  }, [])

  return <div className="preloader" ref={rootRef} role="status" aria-live="polite" aria-label={`Loading ${SITE.name}`}>
    <button type="button" className="lp-skip">Skip intro</button>
    <div className="lp-grain" aria-hidden="true" />

    <div className="lp-stage" aria-hidden="true">
      <svg className="lp-scales" viewBox="0 0 200 172" fill="none">
        <g className="lp-stand">
          <path className="lp-draw lp-pillar" pathLength="1" d="M100 26V148" />
          <path className="lp-draw lp-base" pathLength="1" d="M76 150H124M66 158H134" />
          <path className="lp-draw lp-foot" pathLength="1" d="M88 148Q100 140 112 148" />
        </g>
        <circle className="lp-finial" cx="100" cy="19" r="5" />
        <g className="lp-beam">
          <path className="lp-draw lp-bar" pathLength="1" d="M36 36H164" />
          <circle className="lp-pivot" cx="100" cy="36" r="3.2" />
          <g className="lp-pan lp-pan-left">
            <path className="lp-draw lp-chain" pathLength="1" d="M40 36L22 88M40 36L58 88" />
            <path className="lp-draw lp-dish" pathLength="1" d="M16 88Q40 112 64 88Z" />
          </g>
          <g className="lp-pan lp-pan-right">
            <path className="lp-draw lp-chain" pathLength="1" d="M160 36L142 88M160 36L178 88" />
            <path className="lp-draw lp-dish" pathLength="1" d="M136 88Q160 112 184 88Z" />
          </g>
        </g>
      </svg>

      <div className="lp-title">
        <AdvocateMark className="lp-mark" />
        <span className="lp-word"><span>{first}</span><i>&amp;</i><span>{last}</span></span>
      </div>
      <span className="lp-rule" />
      <small className="lp-caption">{descriptor}</small>
    </div>

    <div className="lp-progress" aria-hidden="true"><span /></div>
  </div>
}
