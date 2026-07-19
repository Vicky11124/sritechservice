import useReveal from '../hooks/useReveal'
import Icon from './Icon.jsx'
import './WhyChooseUs.css'

const FEATURES = [
  { icon: 'fa-award', title: '29+ Years Experience', desc: 'Deep technical expertise across every major copier brand.' },
  { icon: 'fa-certificate', title: 'Certified Technicians', desc: 'Factory-trained engineers who diagnose it right the first time.' },
  { icon: 'fa-bolt', title: 'Quick Response', desc: 'Rapid on-site visits to minimize your downtime.' },
  { icon: 'fa-tags', title: 'Affordable Pricing', desc: 'Transparent quotes with no hidden service charges.' },
  { icon: 'fa-gear', title: 'Quality Spare Parts', desc: 'Only genuine, manufacturer-approved components.' },
  { icon: 'fa-file-contract', title: 'AMC Services', desc: 'Annual maintenance contracts that keep machines running.' },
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
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
