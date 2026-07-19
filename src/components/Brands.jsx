import useReveal from '../hooks/useReveal'

const BRANDS = [
  'Canon',
  'Konica Minolta',
  'Xerox',
  'Kyocera',
  'Ricoh',
  'Toshiba',
  'Sharp',
  'HP',
  'Epson',
  'Brother'
]

export default function Brands() {
  const ref = useReveal()

  return (
    <section className="section" ref={ref}>
      <div className="container">
        <div className="section-head center reveal">
          <span className="eyebrow">Expertise Across Brands</span>
          <h2>Brands We Support</h2>
          <p>
            We sell, rent, and provide comprehensive service support and original spare parts for all major photocopy and printer brands.
          </p>
        </div>

        <div className="brands-flex">
          {BRANDS.map((brand, idx) => (
            <div
              className="brand-chip reveal reveal-right"
              style={{ transitionDelay: `${idx * 80}ms` }}
              key={brand}
            >
              <span>{brand}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
