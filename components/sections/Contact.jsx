'use client'

import { useState } from 'react'
import Link from 'next/link'
import { SITE } from '../config'

const initialValues = { name: '', email: '', phone: '', topic: '', consent: false }

export default function Contact() {
  const [values, setValues] = useState(initialValues)
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const updateValue = (event) => {
    const { checked, name, type, value } = event.target
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
  }

  async function submit(event) {
    event.preventDefault()
    setSubmitError('')
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY
    if (!accessKey) {
      setSubmitError('The general-enquiry form is not configured. Please use the published contact details instead.')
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
          subject: `${SITE.name} general enquiry from ${values.name}`,
          from_name: SITE.name,
        }),
      })
      const result = await response.json()
      if (!response.ok || !result.success) throw new Error(result.message || 'Could not send the enquiry.')
      setSent(true)
      setValues(initialValues)
    } catch (error) {
      setSubmitError(error.message || 'Something went wrong. Please use the published contact details instead.')
    } finally {
      setSending(false)
    }
  }

  return <section className="contact contact-redesign page-section" id="contact" data-scene="contact">
    <div className="contact-container">
      <div className="contact-head">
        <h2>Contact<br/>information.</h2>
        <p>Use these details or send a general enquiry. Do not include facts, documents, confidential information, or sensitive personal data.</p>
      </div>

      <div className="contact-body contact-layout">
        <aside className="contact-rail" aria-label="Published contact details">
          <div className="contact-direct"><span>Email</span><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
          <div className="contact-direct"><span>Phone</span><a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a></div>
          <div className="contact-direct"><span>Chamber address</span><p>{SITE.chamberAddress}</p></div>
        </aside>

        <div className={`contact-panel${sent ? ' sent' : ''}`}>
          {!sent && <form onSubmit={submit}>
            <h3>Send a general enquiry.</h3>

            <fieldset>
              <legend>Your contact details</legend>
              <label className="contact-field full"><span>Your name</span><input name="name" required autoComplete="name" value={values.name} onChange={updateValue} placeholder="Name" /></label>
              <div className="contact-row">
                <label className="contact-field"><span>Email</span><input name="email" type="email" required autoComplete="email" value={values.email} onChange={updateValue} placeholder="you@example.com" /></label>
                <label className="contact-field"><span>Phone (optional)</span><input name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={updateValue} placeholder="Phone number" /></label>
              </div>
              <label className="contact-field full"><span>General topic</span>
                <select name="topic" required value={values.topic} onChange={updateValue}>
                  <option value="" disabled>Select a broad topic</option>
                  {SITE.practiceAreas.map((area, index) => <option key={`${area}-${index}`} value={area}>{area}</option>)}
                  <option value="Other general enquiry">Other general enquiry</option>
                </select>
              </label>
            </fieldset>

            <label className="contact-consent">
              <input name="consent" type="checkbox" required checked={values.consent} onChange={updateValue} />
              <span>I consent to the use of my name and contact details only to respond to this general enquiry. I have read the <Link href="/privacy/">privacy notice</Link>.</span>
            </label>

            <p className="contact-warning">Submitting this form does not create a lawyer-client relationship. Do not send confidential information, case facts, or documents.</p>
            <div className="contact-send">
              <button type="submit" disabled={sending} aria-live="polite">
                {sending ? 'Sending…' : 'Send general enquiry'}
                {sending ? <span className="contact-spinner" aria-hidden="true" /> : <span aria-hidden="true">→</span>}
              </button>
            </div>
            {submitError && <p className="contact-error" role="alert">{submitError}</p>}
          </form>}
          {sent && <div className="contact-thanks-copy" role="status"><h3>General enquiry sent.</h3><p>No lawyer-client relationship has been created. You will be contacted only about this enquiry.</p></div>}
        </div>
      </div>
    </div>
  </section>
}
