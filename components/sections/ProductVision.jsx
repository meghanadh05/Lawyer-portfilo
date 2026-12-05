'use client'

import { useState } from 'react'

const steps = [
  ['Listen', 'Understand the full context'],
  ['Clarify', 'Define the legal position'],
  ['Strategise', 'Choose a proportionate path'],
  ['Resolve', 'Move forward with confidence'],
]

export default function ProductVision() {
  const [activeStep, setActiveStep] = useState(0)

  const selectStep = (index) => {
    setActiveStep(index)
  }

  return <section className="product product-vision page-section" id="product" data-scene="product">
    <div className="product-vision-inner">
      <div className="product-vision-head">
        <h2>Calm in complexity.<br/>Purpose in every step.</h2>
        <p>Our role is to make the difficult understandable, keep the strategy aligned with your priorities and move the matter forward.</p>
      </div>

      <ol className="evolution-steps">
        {steps.map(([title, description], index) => <li className={`evolution-step${activeStep === index ? ' on' : ''}${index < activeStep ? ' past' : ''}`} key={title}>
          <button className="evolution-step-button" type="button" aria-pressed={activeStep === index} onClick={() => selectStep(index)} onFocus={() => selectStep(index)}>
            <span className="evolution-number">{index + 1}</span>
            <span className="evolution-title">{title}</span>
            <span className="evolution-description">{description}</span>
          </button>
        </li>)}
      </ol>

      <p className="evolution-close">Clear advice creates room for better decisions.</p>
    </div>
  </section>
}
