import useReveal from '../hooks/useReveal'
import Icon from './Icon.jsx'

const VALUES = [
  {
    tag: 'Value 01',
    icon: 'fa-shield-halved',
    title: 'Technical Integrity',
    desc: 'We believe in honest troubleshooting. If a part doesn\'t need replacing, we don\'t touch it. Transparent, itemized service quotes are our promise.'
  },
  {
    tag: 'Value 02',
    icon: 'fa-clock-rotate-left',
    title: 'Rapid Uptime',
    desc: 'Downtime costs you money. Our rapid response model ensures a technician is on-site within hours, carrying common spares to fix it on the first visit.'
  },
  {
    tag: 'Value 03',
    icon: 'fa-certificate',
    title: 'No-Shortcut Quality',
    desc: 'We use only genuine, manufacturer-approved spares and high-yield toner. We do it right the first time, ensuring long-term reliability and machine life.'
  }
]

export default function Values() {
  const ref = useReveal()

  return (
    <section className="section section-alt grain-bg" ref={ref}>
      <div className="container">
        <div className="section-head center reveal">
          <span className="eyebrow">Our Philosophy</span>
          <h2>Our Core Values</h2>
          <p>
            The foundation of our business operations, guiding every service call and sales agreement across Chennai.
          </p>
        </div>

        <div className="values-grid">
          {VALUES.map((val, idx) => (
            <div
              className="value-card nameplate reveal reveal-left"
              style={{ transitionDelay: `${idx * 150}ms` }}
              key={val.tag}
            >
              <span className="nameplate-tag">{val.tag}</span>
              <div className="icon-badge" style={{ marginTop: '14px' }}>
                <Icon name={val.icon} />
              </div>
              <h3>{val.title}</h3>
              <p>{val.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
