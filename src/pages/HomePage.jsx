import { useEffect } from 'react'
import Hero from '../components/Hero.jsx'
import Services from '../components/Services.jsx'
import WhyChooseUs from '../components/WhyChooseUs.jsx'
import Testimonials from '../components/Testimonials.jsx'
import Contact from '../components/Contact.jsx'

export default function HomePage() {
  useEffect(() => {
    document.title = 'Sri Tech Service | Professional IT & Office Automation'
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

