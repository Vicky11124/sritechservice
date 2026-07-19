import useReveal from '../hooks/useReveal'
import Icon from './Icon.jsx'

const INDUSTRIES = [
  { icon: 'fa-building', name: 'Corporate Offices' },
  { icon: 'fa-school', name: 'Schools' },
  { icon: 'fa-graduation-cap', name: 'Colleges' },
  { icon: 'fa-hospital', name: 'Hospitals' },
  { icon: 'fa-building-columns', name: 'Banks' },
  { icon: 'fa-landmark', name: 'Government Offices' },
  { icon: 'fa-store', name: 'Retail Shops' },
  { icon: 'fa-industry', name: 'Manufacturing Industries' },
  { icon: 'fa-shop', name: 'Small Businesses' },
  { icon: 'fa-city', name: 'Large Enterprises' },
]

export default function Industries() {
  const ref = useReveal()
  return (
    <section id="industries" className="section" ref={ref}>
      <div className="container">
        <div className="section-head center reveal">
          <span className="eyebrow">Industries We Serve</span>
          <h2>Supporting organizations of every kind</h2>
        </div>
        <div className="industry-list">
          {INDUSTRIES.map((ind) => (
            <div className="industry-line-item reveal" key={ind.name}>
              <div className="industry-line-icon">
                <Icon name={ind.icon} />
              </div>
              <span className="industry-line-name">{ind.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
