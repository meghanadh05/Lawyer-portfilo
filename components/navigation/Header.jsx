'use client'

import { useState } from 'react'
import { SITE } from '../config'
import { AdvocateMark, BrandName } from '../brand/Brand'

const links = [['Areas of practice', '#solutions'], ['Professional details', '#about']]
let scrollFrame = 0

function scrollToSection(event) {
  const href = event.currentTarget.getAttribute('href')
  if (!href?.startsWith('#')) return
  const target = document.querySelector(href)
  if (!target) return

  event.preventDefault()
  if (scrollFrame) cancelAnimationFrame(scrollFrame)

  const start = window.scrollY
  const marginTop = parseFloat(getComputedStyle(target).scrollMarginTop) || 0
  const destination = Math.max(0, target.getBoundingClientRect().top + start - marginTop)
  const distance = destination - start
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  history.pushState(null, '', href)

  if (reducedMotion || Math.abs(distance) < 2) {
    window.scrollTo(0, destination)
    return
  }

  const duration = Math.min(2200, Math.max(1400, Math.abs(distance) * 0.9))
  const began = performance.now()
  const animate = (now) => {
    const progress = Math.min(1, (now - began) / duration)
    const eased = 1 - Math.pow(1 - progress, 3)
    window.scrollTo(0, start + distance * eased)
    if (progress < 1) scrollFrame = requestAnimationFrame(animate)
    else scrollFrame = 0
  }
  scrollFrame = requestAnimationFrame(animate)
}

export default function Header() {
  const [open, setOpen] = useState(false)
  return <header className="site-header" id="site-header">
    <a href="#top" className="brand brand-text" aria-label={`${SITE.name} home`}><AdvocateMark /><BrandName /></a>
    <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}><span/><span/></button>
    <nav className={open ? 'nav-open' : ''} aria-label="Main navigation">
      {links.map(([label, href]) => <a key={href} href={href} onClick={(event) => { setOpen(false); scrollToSection(event) }}>{label}</a>)}
      <a className="nav-cta" href="#contact" onClick={(event) => { setOpen(false); scrollToSection(event) }}>Contact information <span>↗</span></a>
    </nav>
  </header>
}
