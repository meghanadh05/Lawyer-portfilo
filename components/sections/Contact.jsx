'use client'

import { useEffect, useRef, useState } from 'react'
import { SITE } from '../config'

const initialValues = { name: '', email: '', company: '', problem: '' }

export default function Contact() {
  const stepsRef = useRef(null)
  const [activeStep, setActiveStep] = useState(0)
  const [values, setValues] = useState(initialValues)
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [closing, setClosing] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    const list = stepsRef.current
    if (!list) return
    const updateRail = () => {
      const items = [...list.children]
      const current = items[Math.max(0, Math.min(activeStep, items.length - 1))]
      const first = items[0]
      if (!current || !first) return
      list.style.setProperty('--fill', `${activeStep > 0 ? current.offsetTop - first.offsetTop + 10 : 0}px`)
    }
    updateRail()
    window.addEventListener('resize', updateRail)
    return () => window.removeEventListener('resize', updateRail)
  }, [activeStep])

  const complete = [Boolean(values.name.trim() && values.email.trim()), Boolean(values.problem.trim())]

  const updateValue = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
  }

  const updateActiveStep = (event) => {
    const fieldset = event.target.closest('fieldset[data-step]')
    if (fieldset) setActiveStep(Number(fieldset.dataset.step))
  }

  async function submit(event) {
    event.preventDefault()
    setSubmitError('')
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY
    if (!accessKey) {
      setSubmitError('The contact form is not configured yet. Please email us directly at ' + SITE.email + '.')
      return
    }

    setSending(true)
    const formData = new FormData(event.currentTarget)
    const payload = Object.fromEntries(formData.entries())
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...payload,
          access_key: accessKey,
          subject: `${SITE.name} enquiry from ${values.name}`,
          from_name: SITE.name,
        }),
      })
      const result = await response.json()
      if (!response.ok || !result.success) throw new Error(result.message || 'Could not send your message.')
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setSent(true)
      } else {
        setClosing(true)
        window.setTimeout(() => {
          setClosing(false)
          setSent(true)
        }, 1700)
      }
    } catch (error) {
      setSubmitError(error.message || 'Something went wrong. Please try again or email us directly.')
    } finally {
      setSending(false)
    }
  }

  const steps = [
    ['Your details', 'Who you are and how we can reach you.'],
    ['Your matter', 'A short outline of the legal help you are seeking.'],
  ]

  return <section className="contact contact-redesign page-section" id="contact" data-scene="contact">
    <div className="contact-container">
      <div className="contact-head">
        <h2>Let’s discuss<br/>your matter.</h2>
        <p>Share a brief outline and we will contact you to arrange an initial conversation.</p>
      </div>

    <div className="contact-body contact-layout">
      <aside className="contact-rail" aria-label="What we’ll ask">
        <ol ref={stepsRef}>
          {steps.map(([title, description], index) => <li key={title} className={`${activeStep === index ? 'active' : ''} ${complete[index] && activeStep !== index ? 'done' : ''}`}>
            <strong>{title}</strong><small>{description}</small>
          </li>)}
        </ol>
        <div className="contact-direct"><span>Prefer email?</span><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
      </aside>

      <div className={`contact-panel${sent ? ' sent' : ''}${closing ? ' closing' : ''}`}>
        {(closing || sent) && <div className={`contact-closing-device${sent ? ' is-closed' : ''}`} aria-label="Message sent">
          <span className="contact-sr-only" role="status" aria-live="polite">Message sent. We’ll get back to you soon.</span>
          <div className="lp-cam contact-device-cam" aria-hidden="true">
            <div className="lp-rig contact-device-rig">
              <div className="lp-laptop">
                <div className="lp-floor" />
                <div className="lp-deck-wrap"><div className="lp-deck"><svg className="lp-deck-art contact-deck-art" viewBox="0 0 440 306" fill="none" stroke="#ffffffb0" strokeWidth="2" strokeLinejoin="round"><path d="M48 36h344v132H48z M64 50h312v18H64z M64 76h312v18H64z M64 102h312v18H64z M64 128h312v18H64z M145 190h150v56H145z" /></svg></div></div>
                <div className="lp-slab" />
                <div className="lp-side lp-side-left" /><div className="lp-side lp-side-right" />
                <div className="lp-lid contact-device-lid">
                  <div className="lp-face lp-front"><span className="lp-notch" /><div className="lp-screen"><span className="contact-screen-message">Message sent</span></div></div>
                  <div className="lp-face lp-back"><span className="contact-lid-mark"><b aria-hidden="true">⚖</b><small>L&amp;L</small></span></div>
                  <div className="lp-edge lp-edge-left" /><div className="lp-edge lp-edge-right" /><div className="lp-edge lp-edge-top" />
                </div>
              </div>
            </div>
          </div>
        </div>}
        {!sent && <form className={closing ? 'is-closing' : ''} onSubmit={submit} onFocusCapture={updateActiveStep} onChange={updateValue}>
          <h3>Tell us how we can help.</h3>

          <fieldset data-step="0">
            <legend>Your details</legend>
            <label className="contact-field full"><span>Your name</span><input name="name" required autoComplete="name" placeholder="Name" /></label>
            <div className="contact-row">
              <label className="contact-field"><span>Email</span><input name="email" type="email" required autoComplete="email" placeholder="you@company.com" /></label>
              <label className="contact-field"><span>Company (optional)</span><input name="company" autoComplete="organization" placeholder="Company name" /></label>
            </div>
          </fieldset>

          <fieldset data-step="1">
            <legend>Your matter</legend>
            <label className="contact-field full"><span>How can we help?</span><textarea name="problem" required placeholder="Please share a brief outline of your matter. Do not include confidential or sensitive information." /></label>
          </fieldset>

          <div className="contact-send">
            <p>Sending this form does not create a lawyer-client relationship. Please do not send confidential information.</p>
            <button type="submit" disabled={sending || closing} aria-live="polite">
              {sending ? 'Sending…' : 'Send message'}
              {sending
                ? <span className="contact-spinner" aria-hidden="true" />
                : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>}
            </button>
          </div>
          {submitError && <p className="contact-error" role="alert">{submitError}</p>}
        </form>}
        {sent && <div className="contact-thanks-copy"><h3>Thank you for contacting us.</h3><p>We’ll be in touch about the next step.</p></div>}
      </div>
    </div>
    </div>
  </section>
}
