import { Link } from 'react-router-dom'
import logoImg from '../assets/logo.webp'
import Icon from './Icon.jsx'
import './Footer.css'

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Why Us', to: '/why-us' },
  { label: 'Contact', to: '/contact' },
]

const SERVICE_LINKS = [
  { label: 'Photocopier Sales & Service', to: '/services' },
  { label: 'CCTV Surveillance', to: '/services' },
  { label: 'Biometric Attendance', to: '/services' },
  { label: 'Networking Solutions', to: '/services' },
  { label: 'Computer & Laptop Service', to: '/services' },
]

const SOCIALS = [
  { icon: 'facebook-f', label: 'Facebook' },
  { icon: 'instagram', label: 'Instagram' },
  { icon: 'x-twitter', label: 'Twitter' },
  { icon: 'youtube', label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="brand">
            <img src={logoImg} alt="Sri Tech Service Logo" className="brand-logo" loading="lazy" decoding="async" />
            <span className="brand-text">Sri Tech <span>Service</span></span>
          </div>
          <p>
            Trusted photocopier sales, service and office automation partner since 2010 —
            29+ years of combined industry experience.
          </p>
          <div className="social-icons">
            {SOCIALS.map((s) => (
              <a href="#" key={s.label} aria-label={s.label}><Icon name={s.icon} /></a>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h5>Quick Links</h5>
          <ul>
            {QUICK_LINKS.map((l) => (
              <li key={l.label}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h5>Services</h5>
          <ul>
            {SERVICE_LINKS.map((l, idx) => (
              <li key={idx}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h5>Contact Details</h5>
          <ul className="contact-list">
            <li><Icon name="location-dot" /> 123 Anna Salai, Chennai, Tamil Nadu, India</li>
            <li><Icon name="phone" /> +91 12345 67890</li>
            <li><Icon name="envelope" /> info@sritechservice.com</li>
            <li><Icon name="clock" /> Mon–Sat, 9:30 AM – 7:00 PM</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {new Date().getFullYear()} Sri Tech Service. All rights reserved.</span>
          <span>Established 2010 · 29+ Years of Service Excellence</span>
        </div>
      </div>
    </footer>
  )
}
