import { SITE } from '../config'

export default function Hero() {
  return <section className="hero page-section" id="hero" data-scene="hero">
    <a className="hero-banner" href="#about">PROFESSIONAL INFORMATION <span>VIEW DETAILS ↓</span></a>
    <div className="hero-topline"><span>ADVOCATE · PROFESSIONAL PROFILE</span><span className="hero-coordinate">{SITE.name.toUpperCase()} / 001</span></div>
    <div className="hero-content">
      <p className="hero-kicker reveal">Professional profile and contact particulars.</p>
      <h1 className="hero-title"><span className="reveal">Professional.</span><span className="reveal">Informational.</span><span className="reveal hero-accent">Straightforward.</span></h1>
      <p className="hero-copy reveal">This website provides general professional information. It is not an advertisement or solicitation, and its contents are not legal advice.</p>
      <div className="hero-actions reveal"><a className="button button-solid" href="#about">View professional details <span>↓</span></a><a className="button button-quiet" href="#contact">Contact information <span>↗</span></a></div>
    </div>
    <div className="system-caption"><span className="status-dot"/> INFORMATION ONLY <span className="caption-divider"/> NO SOLICITATION</div>
    <a className="scroll-prompt" href="#solutions"><span>VIEW AREAS OF PRACTICE</span><i/></a>
  </section>
}
