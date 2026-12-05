import SectionIntro from './SectionIntro'

const cases = [
  { id: '01', tag: 'CUSTOMER SUPPORT', title: 'Every question gets a next step.', before: '“Where is my order?”', logic: 'AI agent searches business knowledge', after: 'A clear answer, or a handoff to a person.' },
  { id: '02', tag: 'LEAD MANAGEMENT', title: 'Every good lead keeps moving.', before: 'New enquiry arrives', logic: 'Collect · qualify · categorize', after: 'The right follow-up reaches the sales team.' },
  { id: '03', tag: 'BUSINESS WORKFLOW', title: 'Your tools start working together.', before: 'Messages · spreadsheets · email', logic: 'Connected automation + shared data', after: 'One dependable workflow and dashboard.' },
]

export default function UseCases() {
  return <section className="use-cases page-section" id="work" data-scene="usecases">
    <SectionIntro number="05" label="SOLUTIONS IN ACTION" title={<>What could we<br/>solve for you?</>}><p>Concepts grounded in the everyday challenges of small and growing businesses.</p></SectionIntro>
    <div className="case-list">{cases.map((item) => <article className="case-card reveal" key={item.id}>
      <div className="case-heading"><span>{item.id} / {item.tag}</span><h3>{item.title}</h3></div>
      <div className="case-flow"><div><span>INPUT</span><p>{item.before}</p></div><i className="flow-arrow">→</i><div className="flow-core"><span>INTELLIGENCE</span><p>{item.logic}</p></div><i className="flow-arrow">→</i><div><span>OUTCOME</span><p>{item.after}</p></div></div>
      <div className="case-bottom"><span>ILLUSTRATIVE WORKFLOW</span><span>PROBLEM → SYSTEM <b>╱</b></span></div>
    </article>)}</div>
  </section>
}
