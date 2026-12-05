'use client'

import { useEffect, useState } from 'react'

// Thumb-zone call to action on phones. Hides itself when the contact form is on screen.
export default function MobileBar() {
  const [hide, setHide] = useState(false)
  useEffect(() => {
    const el = document.querySelector('#contact')
    if (!el) return
    const io = new IntersectionObserver(([e]) => setHide(e.isIntersecting), { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div className={`mobile-bar${hide ? ' is-hidden' : ''}`}>
    <a className="mb-cta" href="#contact">Request consultation <span>→</span></a>
  </div>
}
