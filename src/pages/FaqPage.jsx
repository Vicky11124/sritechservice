import { useEffect } from 'react'
import FAQ from '../components/FAQ.jsx'
import Icon from '../components/Icon.jsx'

export default function FaqPage() {
  useEffect(() => {
    document.title = 'Sri Tech Service | FAQ'
  }, [])
  return (
    <>
      <FAQ />
      
      {/* Help CTA section */}
      <section className="section section-alt text-center">
        <div className="container" style={{ textAlign: 'center', maxWidth: '640px' }}>
          <div className="section-head center">
            <span className="eyebrow">Direct Support</span>
            <h2>Still have questions?</h2>
            <p>If you can't find your answer here, feel free to contact our expert team. We are available to help you choose the right plan or resolve issues.</p>
          </div>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginTop: '24px', flexWrap: 'wrap' }}>
            <a href="tel:+919840012345" className="btn btn-primary">
              <Icon name="phone" /> Call Support
            </a>
            <a href="mailto:support@sritechservice.com" className="btn btn-outline">
              <Icon name="envelope" /> Email Us
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
