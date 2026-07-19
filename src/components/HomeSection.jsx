import './HomeSection.css'

export default function HomeSection() {
  return (
    <section className="home-section">
      <div className="container home-section-inner">
        <div className="home-copy">
          <h1>Reliable Photocopier Sales & Service</h1>
          <p className="home-tagline">Smart, fast, and reliable — office automation tailored to your business.</p>
          <p className="home-sub">Fast response, genuine parts and experienced engineers — serving businesses since 2010.</p>
          <div className="home-actions">
            <a href="/contact" className="btn btn-accent">Request a Quote</a>
            <a href="/services" className="btn btn-outline">Our Services</a>
          </div>
        </div>
      </div>
    </section>
  )
}
