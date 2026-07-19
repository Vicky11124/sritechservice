import { useState } from 'react'
import useReveal from '../hooks/useReveal'
import Icon from './Icon.jsx'
import './Contact.css'

const HOURS = [
  { day: 'Monday – Saturday', time: '9:30 AM – 7:00 PM' },
  { day: 'Sunday', time: 'Closed' },
  { day: 'Emergency Support', time: '24/7 on call' },
]

export default function Contact() {
  const ref = useReveal()
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '' })
  const [status, setStatus] = useState(null)
  const [loading, setLoading] = useState(false)

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.phone || !form.message) {
      setStatus({ type: 'error', text: 'Please fill in your name, phone and message.' })
      return
    }

    setLoading(true)
    setStatus(null)

    // Simulate API request to backend/email service
    setTimeout(() => {
      // 95% success rate for simulation
      if (Math.random() > 0.05) {
        setStatus({ type: 'success', text: 'Thanks! Your request has been received — our team will call you shortly.' })
        setForm({ name: '', phone: '', email: '', service: '', message: '' })
      } else {
        setStatus({ type: 'error', text: 'Failed to submit service request. Please try again or call us directly.' })
      }
      setLoading(false)
    }, 1200)
  }

  return (
    <section id="contact" className="section section-alt" ref={ref}>
      <div className="container">
        <div className="section-head center reveal">
          <span className="eyebrow">Contact Us</span>
          <h2>Get a quote or book a service visit</h2>
          <p>Tell us what you need — we usually respond within a few hours.</p>
        </div>

        <div className="contact-grid reveal">
          <form className="contact-form nameplate" onSubmit={handleSubmit}>
            <span className="nameplate-tag">SERVICE REQUEST FORM</span>
            <div className="form-row">
              <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" value={form.name} onChange={update('name')} placeholder="Your full name" disabled={loading} />
              </div>
              <div className="field">
                <label htmlFor="phone">Phone</label>
                <input id="phone" value={form.phone} onChange={update('phone')} placeholder="10-digit mobile number" disabled={loading} />
              </div>
            </div>
            <div className="form-row">
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" type="email" value={form.email} onChange={update('email')} placeholder="you@company.com" disabled={loading} />
              </div>
              <div className="field">
                <label htmlFor="service">Service Required</label>
                <select id="service" value={form.service} onChange={update('service')} disabled={loading}>
                  <option value="">Select a service</option>
                  <option>Photocopier Sales & Service</option>
                  <option>Printer Sales</option>
                  <option>CCTV</option>
                  <option>Networking</option>
                  <option>Computers & Laptops</option>
                  <option>Toner Cartridges</option>
                  <option>Biometric Systems</option>
                  <option>Lamination Machines</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="4" value={form.message} onChange={update('message')} placeholder="Tell us about your requirement..." disabled={loading} />
            </div>

            {status && <div className={`form-status ${status.type}`}>{status.text}</div>}

            <button type="submit" className="btn btn-accent full-width" disabled={loading}>
              {loading ? (
                <>
                  <Icon name="spinner" className="fa-spin" /> Sending Request...
                </>
              ) : (
                <>
                  <Icon name="paper-plane" /> Send Request
                </>
              )}
            </button>
          </form>

          <div className="contact-side">
            <div className="map-placeholder">
              <Icon name="location-dot" />
              <span>Google Map — embed your business location here</span>
            </div>

            <div className="contact-info-card">
              <h4><Icon name="clock" /> Business Hours</h4>
              <ul>
                {HOURS.map((h) => (
                  <li key={h.day}><span>{h.day}</span><strong>{h.time}</strong></li>
                ))}
              </ul>
            </div>

            <div className="quick-contact-buttons">
              <a href="https://wa.me/911234567890" target="_blank" rel="noreferrer" className="btn btn-light quick-btn whatsapp" aria-label="Contact us on WhatsApp (opens in new tab)">
                <Icon name="whatsapp" /> WhatsApp
              </a>
              <a href="tel:+911234567890" className="btn btn-light quick-btn call" aria-label="Call our support team at +91 12345 67890">
                <Icon name="phone" /> Call Now
              </a>
              <a href="mailto:info@sritechservice.com" className="btn btn-light quick-btn email" aria-label="Email us at info@sritechservice.com">
                <Icon name="envelope" /> Email Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
