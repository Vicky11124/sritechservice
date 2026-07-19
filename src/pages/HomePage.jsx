import { useEffect } from 'react'
import { updateSEO } from '../utils/seo.js'
import Hero from '../components/Hero.jsx'
import Services from '../components/Services.jsx'
import WhyChooseUs from '../components/WhyChooseUs.jsx'
import Testimonials from '../components/Testimonials.jsx'
import Contact from '../components/Contact.jsx'

export default function HomePage() {
  useEffect(() => {
    updateSEO(
      'Sri Tech Service | Professional IT & Office Automation',
      'Trusted office automation & IT solutions in Chennai. Certified sales and service for photocopiers, printers, CCTV, networking, biometrics, lamination machines, and computer repairs.'
    )
  }, [])

  return (
    <main className="home-page">
      <Hero />
      <Services />
      <WhyChooseUs />
      <Testimonials />
      <Contact />
    </main>
  )
}

