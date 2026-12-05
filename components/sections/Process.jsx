import SectionIntro from './SectionIntro'

const steps = [
  { id: 'problem', number: '00', label: 'YOUR MATTER', title: 'A decision needs clarity.', copy: '“What is my position?”', x: 8, y: 28 },
  { id: 'understand', number: '01', label: 'LISTEN', title: 'Understand the context.', copy: 'Your priorities, concerns and desired outcome.', x: 27, y: 17 },
  { id: 'identify', number: '02', label: 'ASSESS', title: 'Examine the position.', copy: 'Facts, documents, obligations and time limits.', x: 47, y: 28 },
  { id: 'prototype', number: '03', label: 'ADVISE', title: 'Set out the options.', copy: 'Plain-language advice on risk and opportunity.', x: 67, y: 17 },
  { id: 'build', number: '04', label: 'STRATEGISE', title: 'Choose the right course.', copy: 'A proportionate plan shaped around your goals.', x: 87, y: 28 },
  { id: 'deploy', number: '05', label: 'ACT', title: 'Advance your position.', copy: 'Negotiate, document or represent with purpose.', x: 82, y: 68 },
  { id: 'improve', number: '06', label: 'RESOLVE', title: 'Close with confidence.', copy: 'Clear outcomes, next steps and ongoing support.', x: 58, y: 77 },
]

export default function Process() {
  return <section className="process page-section" id="process" data-scene="process">
    <SectionIntro number="04" label="HOW WE WORK" title={<>A clear process.<br/>A strategy built for you.</>}><p>From the first conversation to resolution, you will understand where your matter stands and what comes next.</p></SectionIntro>
    <div className="journey-stage" aria-label="Scroll through the firm's client approach">
      <svg className="journey-snake" viewBox="0 0 1200 700" preserveAspectRatio="none" aria-hidden="true">
        <path className="snake-track" d="M 95 196 C 168 196 213 119 306 119 S 438 196 564 196 S 695 119 804 119 S 967 196 1044 196 C 1142 210 1135 477 984 477 S 792 554 696 554 S 481 462 372 462" />
        <path className="snake-progress" pathLength="1" d="M 95 196 C 168 196 213 119 306 119 S 438 196 564 196 S 695 119 804 119 S 967 196 1044 196 C 1142 210 1135 477 984 477 S 792 554 696 554 S 481 462 372 462" />
      </svg>
      {steps.map((step) => <article className={`journey-node journey-${step.id}`} key={step.id} data-journey-node={step.id} style={{ '--x': step.x, '--y': step.y }}>
        <span className="journey-node-dot">{step.number}</span>
        <div className="journey-card"><span className="journey-label">{step.label}</span><h3>{step.title}</h3><p>{step.copy}</p></div>
      </article>)}
      <article className="journey-node journey-solution" data-journey-node="solution" style={{ '--x': 31, '--y': 66 }}>
        <span className="journey-node-dot"><i/></span>
        <div className="journey-card solution-card">
          <div className="solution-card-top"><span className="journey-label">YOUR MATTER / OUR APPROACH</span><span className="solution-live"><i/> CLEAR</span></div>
          <h3>Practical counsel.<br/><em>Personal attention.</em></h3>
          <div className="solution-flow"><span>Listen closely</span><b>→</b><span>Advise clearly</span><b>→</b><span>Act decisively</span></div>
          <p>A considered legal strategy that responds to the facts, protects your interests and keeps you informed.</p>
        </div>
      </article>
      <div className="journey-instruction"><span className="journey-scroll-mark">↓</span><span>SCROLL TO FOLLOW THE APPROACH</span><span className="journey-stage-count">QUESTION <i/> RESOLUTION</span></div>
    </div>
  </section>
}
