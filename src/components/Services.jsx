import { Link } from 'react-router-dom'
import useReveal from '../hooks/useReveal'
import Icon from './Icon.jsx'
import './Services.css'

const SERVICES = [
  { slug: 'photocopier-sales-service', icon: 'fa-copy', title: 'Photocopier Sales & Service', desc: 'Professional sales, leasing, and quick maintenance/repair services for all major brands of photocopiers.' },
  { slug: 'printer-sales', icon: 'fa-print', title: 'Printer Sales', desc: 'A wide range of high-quality laser, inkjet, and multi-function printers for home and business offices.' },
  { slug: 'cctv', icon: 'fa-video', title: 'CCTV', desc: 'Security surveillance solutions, high-definition camera installation, and smart remote monitoring setups.' },
  { slug: 'networking', icon: 'fa-network-wired', title: 'Networking', desc: 'Structured office LAN cabling, high-speed Wi-Fi, switches, routers, and secure networking solutions.' },
  { slug: 'computers-laptops', icon: 'fa-desktop', title: 'Computers & Laptops', desc: 'Sales, upgrades, and servicing of brand new and refurbished business desktops, laptops, and accessories.' },
  { slug: 'toner-cartridges', icon: 'fa-droplet', title: 'Toner Cartridges', desc: 'Supply of premium black & color toner cartridges, ink refills, and long-lasting spare consumables.' },
  { slug: 'biometric-systems', icon: 'fa-fingerprint', title: 'Biometric Systems', desc: 'Smart biometric access control systems, fingerprint scanners, facial scanners, and time tracking logs.' },
  { slug: 'lamination-machines', icon: 'fa-layer-group', title: 'Lamination Machines', desc: 'Heavy-duty lamination, binding, paper cutting, and industrial office automation finishing machines.' },
]

export default function Services() {
  const ref = useReveal()

  return (
    <section id="services" className="section section-services section-alt grain-bg" ref={ref}>
      <div className="container">
        <div className="section-head center reveal" style={{ marginBottom: '24px' }}>
          <span className="eyebrow">Services</span>
          <h2>Professional Office Automation &amp; IT Solutions</h2>
        </div>

        <div className="services-grid">
          {SERVICES.map((s, i) => (
            <Link 
              className="service-card-wrapper reveal reveal-slide-right" 
              key={s.title}
              to={`/services/${s.slug}`}
              style={{ transitionDelay: `${i * 100}ms`, textDecoration: 'none' }}
            >
              <div className="nameplate service-card">
                <div className="icon-badge"><Icon name={s.icon} /></div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="service-card-learn-more" style={{ marginTop: 'auto', paddingTop: '16px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 'bold', color: 'var(--color-primary)' }}>
                  Learn More <Icon name="arrow-right" style={{ transition: 'transform 0.2s' }} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
