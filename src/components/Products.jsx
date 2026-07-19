import useReveal from '../hooks/useReveal'
import Icon from './Icon.jsx'

const PRODUCTS = [
  { icon: 'fa-copy', name: 'Photocopier Machines' },
  { icon: 'fa-print', name: 'Laser Printers' },
  { icon: 'fa-print', name: 'Multifunction Printers' },
  { icon: 'fa-droplet', name: 'Toner Cartridges' },
  { icon: 'fa-circle-notch', name: 'Drum Units' },
  { icon: 'fa-gears', name: 'Spare Parts' },
  { icon: 'fa-video', name: 'CCTV Cameras' },
  { icon: 'fa-server', name: 'DVR & NVR' },
  { icon: 'fa-fingerprint', name: 'Biometric Devices' },
  { icon: 'fa-network-wired', name: 'Networking Equipment' },
  { icon: 'fa-desktop', name: 'Computers' },
  { icon: 'fa-laptop', name: 'Laptops' },
  { icon: 'fa-layer-group', name: 'Lamination Machines' },
  { icon: 'fa-book', name: 'Binding Machines' },
]

export default function Products() {
  const ref = useReveal()
  return (
    <section id="products" className="section section-alt" ref={ref}>
      <div className="container">
        <div className="section-head center reveal">
          <span className="eyebrow">Our Products</span>
          <h2>Everything your office runs on, in stock</h2>
        </div>
        <div className="product-grid">
          {PRODUCTS.map((p, i) => (
            <div className="product-card reveal" key={p.name}>
              <span className="nameplate-tag">PROD-{String(i + 1).padStart(2, '0')}</span>
              <Icon name={p.icon} />
              <span className="product-name">{p.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
