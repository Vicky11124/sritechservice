import useReveal from '../hooks/useReveal'
import Icon from './Icon.jsx'

const FEATURES = [
  { icon: 'fa-award', title: '29+ Years Experience', desc: 'Deep technical expertise across every major copier brand.' },
  { icon: 'fa-calendar-check', title: 'Trusted Since 2010', desc: 'A long-standing local reputation built on reliability.' },
  { icon: 'fa-certificate', title: 'Certified Technicians', desc: 'Factory-trained engineers who diagnose it right the first time.' },
  { icon: 'fa-bolt', title: 'Quick Response', desc: 'Rapid on-site visits to minimize your downtime.' },
  { icon: 'fa-tags', title: 'Affordable Pricing', desc: 'Transparent quotes with no hidden service charges.' },
  { icon: 'fa-gear', title: 'Quality Spare Parts', desc: 'Only genuine, manufacturer-approved components.' },
  { icon: 'fa-face-smile', title: 'Customer Satisfaction', desc: 'Thousands of long-term clients across every sector.' },
  { icon: 'fa-headset', title: 'After Sales Support', desc: 'We stay reachable long after installation is complete.' },
  { icon: 'fa-file-contract', title: 'AMC Services', desc: 'Annual maintenance contracts that keep machines running.' },
  { icon: 'fa-briefcase', title: 'Business Solutions', desc: 'Tailored office automation packages for every scale.' },
]

export default function WhyChooseUs() {
  const ref = useReveal()
  return (
    <section id="why-us" className="section" ref={ref}>
      <div className="container">
        <div className="section-head center reveal">
          <span className="eyebrow">Why Choose Us</span>
          <h2>Reasons businesses stay with us for years</h2>
        </div>
        <div className="feature-list">
          {FEATURES.map((f, index) => (
            <div
              className="feature-item reveal reveal-right"
              style={{ transitionDelay: `${index * 100}ms` }}
              key={f.title}
            >
              <div className="feature-icon">
                <Icon name={f.icon} />
              </div>
              <div className="feature-text">
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
