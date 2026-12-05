import Link from 'next/link'
import { SITE } from '../../components/config'

export const metadata = {
  title: `Privacy notice — ${SITE.name}`,
  description: 'Privacy information for general enquiries submitted through this website.',
}

export default function PrivacyPage() {
  return <main className="privacy-page">
    <article>
      <Link className="privacy-back" href="/">← Back to professional profile</Link>
      <p className="privacy-eyebrow">PRIVACY NOTICE</p>
      <h1>How general-enquiry data is handled.</h1>
      <p className="privacy-lede">Configure and legally review this notice before publication. It must match the website’s actual hosting, form provider, storage, security, and deletion practices.</p>

      <section><h2>Data collected</h2><p>The general-enquiry form collects your name, email address, optional phone number, selected general topic, and a record of your consent. It is not designed to collect case facts, documents, confidential information, or sensitive personal data.</p></section>
      <section><h2>Purpose</h2><p>The data is used only to receive and respond to your general enquiry. Submitting the form does not create a lawyer-client relationship.</p></section>
      <section><h2>Consent and withdrawal</h2><p>The form processes the submitted data on the basis of your consent. You may withdraw consent by emailing <a href={`mailto:${SITE.privacyEmail}`}>{SITE.privacyEmail}</a>. Withdrawal does not affect processing already completed before the request is received.</p></section>
      <section><h2>Service provider</h2><p>If enabled, the template sends form data through Web3Forms. Before launch, review its current terms, privacy information, hosting locations, and any international-transfer implications, and replace it if it does not meet the practice’s requirements.</p></section>
      <section><h2>Retention</h2><p>{SITE.retentionPeriod}. The deployed system and office procedures must actually enforce the published period.</p></section>
      <section><h2>Your requests</h2><p>Use <a href={`mailto:${SITE.privacyEmail}`}>{SITE.privacyEmail}</a> to request access, correction, erasure, withdrawal of consent, or grievance handling, subject to applicable law.</p></section>
      <section><h2>Contact</h2><p>Privacy contact: <a href={`mailto:${SITE.privacyEmail}`}>{SITE.privacyEmail}</a><br/>Chamber address: {SITE.chamberAddress}</p></section>
    </article>
  </main>
}
