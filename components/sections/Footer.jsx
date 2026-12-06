'use client'

import { useEffect, useRef } from 'react'
import { SITE } from '../config'
import { AdvocateMark, BrandName } from '../brand/Brand'

export default function Footer() {
  const footerRef = useRef(null)
  const markRef = useRef(null)
  const wordRef = useRef(null)

  // Fit the oversized wordmark to the footer width for any firm-name length.
  useEffect(() => {
    const mark = markRef.current
    const word = wordRef.current
    if (!mark || !word) return
    const fit = () => {
      word.style.fontSize = '100px'
      const natural = word.scrollWidth
      if (natural) word.style.fontSize = `${Math.floor((mark.clientWidth / natural) * 100 * 0.995)}px`
    }
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(mark)
    // Re-fit once the display font arrives; a fallback font has different widths.
    document.fonts?.addEventListener('loadingdone', fit)
    document.fonts?.ready.then(fit)
    return () => {
      observer.disconnect()
      document.fonts?.removeEventListener('loadingdone', fit)
    }
  }, [])

  useEffect(() => {
    const footer = footerRef.current
    const mark = markRef.current
    if (!footer || !mark) return

    const setGlow = (x, y, radius) => {
      mark.style.setProperty('--x', `${x}px`)
      mark.style.setProperty('--y', `${y}px`)
      mark.style.setProperty('--r', `${radius}px`)
    }
    const rest = () => mark.style.setProperty('--r', '0px')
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

  const { first, last } = SITE.brand

  return <footer className="site-footer" ref={footerRef} data-scene="footer">
    <div className="footer-info">
      <div className="footer-brand">
        <a href="#top" className="footer-text-logo" aria-label={`${SITE.name} home`}><AdvocateMark /><BrandName /></a>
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

    <div className="footer-mark" ref={markRef} aria-hidden="true">
      <span className="footer-wordmark" ref={wordRef}>{first}<em>&amp;</em>{last}</span>
    </div>

    <div className="footer-base">
      <span suppressHydrationWarning>© {new Date().getFullYear()} {SITE.name}</span>
      <span>General information only · No solicitation · No lawyer-client relationship.</span>
      <button type="button" onClick={scrollToTop}>
        Back to top
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
      </button>
    </div>
  </footer>
}
