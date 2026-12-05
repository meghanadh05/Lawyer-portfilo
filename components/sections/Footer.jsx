'use client'

import { useEffect, useRef } from 'react'
import { SITE } from '../config'

export default function Footer() {
  const footerRef = useRef(null)
  const markRef = useRef(null)

  useEffect(() => {
    const footer = footerRef.current
    const mark = markRef.current
    if (!footer || !mark) return

    const setGlow = (x, y, radius) => {
      mark.style.setProperty('--x', `${x}px`)
      mark.style.setProperty('--y', `${y}px`)
      mark.style.setProperty('--r', `${radius}px`)
    }
    const rest = () => {
      mark.style.setProperty('--r', '0px')
    }
    const move = (event) => {
      const bounds = mark.getBoundingClientRect()
      setGlow(event.clientX - bounds.left, event.clientY - bounds.top, Math.max(220, bounds.width * 0.22))
    }

    rest()
    footer.addEventListener('pointermove', move, { passive: true })
    footer.addEventListener('pointerleave', rest, { passive: true })
    return () => {
      footer.removeEventListener('pointermove', move)
      footer.removeEventListener('pointerleave', rest)
    }
  }, [])

  const scrollToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  return <footer className="site-footer" ref={footerRef} data-scene="footer">
    <div className="footer-info">
      <div className="footer-brand">
        <a href="#top" className="footer-text-logo" aria-label={`${SITE.name} home`}><span>Lohith</span><i>&amp;</i><span>Law</span></a>
        <p>Professional information only. Not advertising or solicitation.</p>
      </div>
      <nav className="footer-column" aria-label="Footer navigation">
        <h3>Explore</h3>
        <ul>
          <li><a href="#solutions">Areas of practice</a></li>
          <li><a href="#about">Professional details</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
      <div className="footer-column footer-elsewhere">
        <h3>Legal</h3>
        <ul>
          <li><a href="/privacy/">Privacy notice</a></li>
          <li><span>Terms of use</span></li>
          <li><a href={`mailto:${SITE.email}`}>Email the firm</a></li>
        </ul>
      </div>
    </div>

    <div className="footer-mark" ref={markRef} aria-hidden="true"><span className="footer-wordmark">Lohith &amp; Law</span></div>

    <div className="footer-base">
      <span>© 2026 {SITE.name}</span>
      <span>General information only · No solicitation · No lawyer-client relationship.</span>
      <button type="button" onClick={scrollToTop}>
        Back to top
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
      </button>
    </div>
  </footer>
}
