export default function SectionIntro({ number, label, title, children, light = false }) {
  return <div className={`section-intro${light ? ' section-intro-light' : ''}`}>
    <div className="eyebrow"><span>{number}</span>{label}</div>
    <div className="section-intro-body">
      <h2>{title}</h2>
      {children && <div className="section-lede">{children}</div>}
    </div>
  </div>
}
