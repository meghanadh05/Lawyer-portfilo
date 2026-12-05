import { SITE } from '../config'

const details = [
  ['Enrolment number', SITE.enrolmentNumber],
  ['Date of enrolment', SITE.enrolmentDate],
  ['State Bar Council', SITE.stateBarCouncil],
  ['Qualifications', SITE.qualifications.join(', ')],
  ['Chamber address', SITE.chamberAddress],
  ['Phone', SITE.phone],
  ['Email', SITE.email],
]

export default function WhyIQL() {
  return <section className="about v2-section page-section theme-dark" id="about" data-scene="why">
    <header className="v2-head about-head">
      <div className="eyebrow"><span>03</span>PROFESSIONAL DETAILS</div>
      <blockquote className="about-quote">
        <span className="q-strong">Professional particulars.</span>{' '}
        <span className="q-soft">Verify every entry and obtain the required regulatory review before publication.</span>
      </blockquote>
    </header>

    <div className="about-body">
      <ul className="about-grid">
        {details.map(([label, value], index) => <li key={label}>
          <span className="mono">{String(index + 1).padStart(2, '0')}</span><h3>{label}</h3><p>{value}</p>
        </li>)}
      </ul>
      <div className="about-who">
        <span className="mono"><i className="node-mark" /> IMPORTANT NOTICE</span>
        <p>The information on this website is general and does not constitute legal advice. Accessing this website or sending a general enquiry does not create a lawyer-client relationship.</p>
      </div>
    </div>
  </section>
}
