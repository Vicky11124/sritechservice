import { useEffect } from 'react'
import { updateSEO } from '../utils/seo.js'
import Contact from '../components/Contact.jsx'

export default function ContactPage() {
  useEffect(() => {
    updateSEO(
      'Sri Tech Service | Contact Us',
      'Get a free quote or book an office equipment service visit in Chennai. Reach our service specialists via form, phone, email, or WhatsApp.'
    )
  }, [])
  return (
    <>
      <Contact />

      {/* Service Areas Section */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center', maxWidth: '720px' }}>
          <div className="section-head center">
            <span className="eyebrow">Service Areas</span>
            <h2>Serving Chennai & Surrounding Regions</h2>
            <p>Our fleet of service engineers covers all of Chennai metro and surrounding business districts. We deliver parts, toners, and support directly to your doorstep.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginTop: '32px' }}>
            <div style={{ padding: '16px', background: 'var(--color-bg-alt)', borderRadius: '12px', fontWeight: '600', fontSize: '14px', color: 'var(--color-navy)', border: '1px solid var(--color-line)' }}>
              Central Chennai
            </div>
            <div style={{ padding: '16px', background: 'var(--color-bg-alt)', borderRadius: '12px', fontWeight: '600', fontSize: '14px', color: 'var(--color-navy)', border: '1px solid var(--color-line)' }}>
              OMR & ECR Tech Parks
            </div>
            <div style={{ padding: '16px', background: 'var(--color-bg-alt)', borderRadius: '12px', fontWeight: '600', fontSize: '14px', color: 'var(--color-navy)', border: '1px solid var(--color-line)' }}>
              Ambattur & Sriperumbudur
            </div>
            <div style={{ padding: '16px', background: 'var(--color-bg-alt)', borderRadius: '12px', fontWeight: '600', fontSize: '14px', color: 'var(--color-navy)', border: '1px solid var(--color-line)' }}>
              Tambaram & Chennai South
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
