import { useEffect } from 'react'
import { updateSEO } from '../utils/seo.js'
import WhyChooseUs from '../components/WhyChooseUs.jsx'

export default function WhyUsPage() {
  useEffect(() => {
    updateSEO(
      'Sri Tech Service | Why Choose Us',
      'Discover why businesses in Chennai trust Sri Tech Service for their office equipment maintenance, photocopier rental/leasing, and IT systems infrastructure support.'
    )
  }, [])
  return (
    <>
      <WhyChooseUs />

      {/* Stats Milestones Section */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Our Milestones</span>
            <h2>Sri Tech Service By the Numbers</h2>
            <p>Our commitment to excellence is reflected in our key service performance statistics across Chennai region.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginTop: '40px', textAlign: 'center' }}>
            <div className="nameplate" style={{ padding: '30px 20px' }}>
              <h3 style={{ fontSize: '36px', color: 'var(--color-primary)', marginBottom: '8px' }}>29+</h3>
              <p style={{ fontWeight: '600', textTransform: 'uppercase', fontSize: '11px', letterSpacing: '0.05em', color: 'var(--color-slate-light)' }}>Years of Experience</p>
            </div>
            <div className="nameplate" style={{ padding: '30px 20px' }}>
              <h3 style={{ fontSize: '36px', color: 'var(--color-primary)', marginBottom: '8px' }}>5,000+</h3>
              <p style={{ fontWeight: '600', textTransform: 'uppercase', fontSize: '11px', letterSpacing: '0.05em', color: 'var(--color-slate-light)' }}>Happy Customers</p>
            </div>
            <div className="nameplate" style={{ padding: '30px 20px' }}>
              <h3 style={{ fontSize: '36px', color: 'var(--color-primary)', marginBottom: '8px' }}>15+</h3>
              <p style={{ fontWeight: '600', textTransform: 'uppercase', fontSize: '11px', letterSpacing: '0.05em', color: 'var(--color-slate-light)' }}>Corporate Clients</p>
            </div>
            <div className="nameplate" style={{ padding: '30px 20px' }}>
              <h3 style={{ fontSize: '36px', color: 'var(--color-primary)', marginBottom: '8px' }}>24/7</h3>
              <p style={{ fontWeight: '600', textTransform: 'uppercase', fontSize: '11px', letterSpacing: '0.05em', color: 'var(--color-slate-light)' }}>Emergency AMC Care</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
