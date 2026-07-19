import { useEffect } from 'react'
import { updateSEO } from '../utils/seo.js'
import PageHero from '../components/PageHero.jsx'
import Services from '../components/Services.jsx'
import Icon from '../components/Icon.jsx'
import './ServicesPage.css'

import { HERO_SLIDES } from '../assets/images'

export default function ServicesPage() {
  useEffect(() => {
    updateSEO(
      'Sri Tech Service | Our Services',
      'Explore our comprehensive range of office technology services in Chennai. We offer photocopier repairs, printer sales, CCTV setup, networking, biometric scanners, and AMC services.'
    )
  }, [])

  return (
    <>
      <PageHero
        icon="fa-copy"
        eyebrow="Our Services"
        title={<>Complete Office Equipment <span className="text-gradient">Services, Under One Roof</span></>}
        subtitle="From copier repair to network setup — one call covers your entire office technology stack. 29+ years of hands-on expertise."
        bgSlideshow={HERO_SLIDES}
      />
      <Services />

      {/* Workflow Section */}
      <section className="section section-alt grain-bg" style={{ borderTop: '1px solid var(--color-line)' }}>
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Workflow</span>
            <h2>Our Service <span className="text-gradient">Delivery Process</span></h2>
            <p>We follow a highly optimized four-step methodology to configure, deliver, and manage your office automation tools.</p>
          </div>
          <div className="services-process-grid">
            <div className="process-card">
              <div className="process-icon-circle">
                <Icon name="clipboard-list" />
              </div>
              <h4>Needs Assessment</h4>
              <p>Our experts perform a thorough audit of your current print volumes, network traffic, and security posture.</p>
            </div>
            <div className="process-card">
              <div className="process-icon-circle">
                <Icon name="file-signature" />
              </div>
              <h4>Custom Proposal</h4>
              <p>We design a bespoke solution plan tailored to your budget constraints, offering direct sales or cost-effective rental plans.</p>
            </div>
            <div className="process-card">
              <div className="process-icon-circle">
                <Icon name="screwdriver-wrench" />
              </div>
              <h4>Precision Setup</h4>
              <p>Certified engineers install the systems, configure network routing, and run rigorous local connectivity tests.</p>
            </div>
            <div className="process-card">
              <div className="process-icon-circle">
                <Icon name="shield-halved" />
              </div>
              <h4>AMC &amp; Maintenance</h4>
              <p>We provide continuous on-call support, preventive maintenance visits, and automated toner supply refills.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="section section-alt grain-bg" style={{ borderTop: '1px solid var(--color-line)' }}>
        <div className="container">
          <div className="capabilities-wrap">
            <div className="capabilities-info">
              <div className="section-head center" style={{ marginBottom: '24px' }}>
                <span className="eyebrow">Capabilities</span>
                <h2>Enterprise-Grade Equipment <span className="text-gradient">&amp; IT Auditing</span></h2>
              </div>
              <p>No matter the size of your business, we scale our support to fit. From standalone start-ups to multi-floor headquarters, we provide premium hardware diagnostics and enterprise security protocols.</p>
              <ul className="capabilities-checklist">
                <li><Icon name="square-check" /> Same-day technician deployment within Chennai</li>
                <li><Icon name="square-check" /> 100% genuine OEM spare parts and toner consumables</li>
                <li><Icon name="square-check" /> Comprehensive Annual Maintenance Contracts (AMCs)</li>
              </ul>
            </div>
            <div className="capabilities-image-mock">
              <div className="spec-plate-mock">
                <div className="spec-header">
                  <span>SYSTEM DIAGNOSTICS</span>
                  <span>v3.42</span>
                </div>
                <div className="spec-body">
                  <div className="spec-row"><span>COPIER HEALTH STATUS</span><span className="status-green">98.4%</span></div>
                  <div className="spec-row"><span>NETWORK LATENCY</span><span>4ms</span></div>
                  <div className="spec-row"><span>CCTV STREAM UPTIME</span><span>100%</span></div>
                  <div className="spec-row"><span>LAST MAINTENANCE RUN</span><span>TODAY</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
