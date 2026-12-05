import { SITE } from '../config'

export default function Solutions() {
  return <section className="solve v2-section page-section theme-blue" id="solutions" data-scene="solutions">
    <header className="v2-head solve-head">
      <div className="eyebrow"><span>02</span>AREAS OF PRACTICE</div>
      <h2>Areas of legal<br /><em>practice.</em></h2>
      <p>The entries below are professional particulars only. Replace the placeholders with areas actually practised and approved for publication.</p>
    </header>

    <div className="solve-list" role="list">
      {SITE.practiceAreas.map((area, index) => <div role="listitem" key={`${area}-${index}`} className="solve-item on">
        <div className="solve-trigger">
          <span className="solve-n mono">{String(index + 1).padStart(2, '0')}</span>
          <span className="solve-name">{area}</span>
        </div>
      </div>)}
    </div>
    <p className="solve-foot mono"><i className="node-mark" /> PROFESSIONAL INFORMATION · NOT ADVERTISING OR SOLICITATION</p>
  </section>
}
