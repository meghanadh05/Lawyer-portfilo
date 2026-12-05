'use client'

import { useEffect, useState } from 'react'

const ACCEPTANCE_KEY = 'lawyer-portfolio-disclaimer-accepted'

export default function DisclaimerGate() {
  const [open, setOpen] = useState(true)

  useEffect(() => {
    if (window.sessionStorage.getItem(ACCEPTANCE_KEY) === 'yes') setOpen(false)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const previous = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => { document.documentElement.style.overflow = previous }
  }, [open])

  const accept = () => {
    window.sessionStorage.setItem(ACCEPTANCE_KEY, 'yes')
    setOpen(false)
  }

  const leave = () => {
    if (window.history.length > 1) window.history.back()
    else window.location.replace('about:blank')
  }

  if (!open) return null

  return <div className="disclaimer-gate" role="dialog" aria-modal="true" aria-labelledby="disclaimer-title" aria-describedby="disclaimer-copy">
    <div className="disclaimer-card">
      <span className="disclaimer-label">IMPORTANT NOTICE</span>
      <h2 id="disclaimer-title">Information, not solicitation.</h2>
      <div id="disclaimer-copy">
        <p>This website provides general professional information about an advocate or legal practice. It is not an advertisement or solicitation for legal work.</p>
        <p>Nothing on this website is legal advice or creates a lawyer-client relationship. You confirm that you are seeking this information voluntarily.</p>
        <p>Do not submit confidential information, case facts, documents, or sensitive personal data through this website.</p>
      </div>
      <div className="disclaimer-actions">
        <button type="button" className="button button-solid" onClick={accept}>I understand and wish to proceed</button>
        <button type="button" className="button button-quiet" onClick={leave}>Leave website</button>
      </div>
    </div>
  </div>
}
