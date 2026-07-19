import { useEffect } from 'react'
import PageHero from '../components/PageHero.jsx'
import About from '../components/About.jsx'
import Values from '../components/Values.jsx'
import Brands from '../components/Brands.jsx'
import Journey from '../components/Journey.jsx'

import { HERO_SLIDES } from '../assets/images'



export default function AboutPage() {
  useEffect(() => {
    document.title = 'Sri Tech Service | About Us'
  }, [])

  return (
    <>
      <PageHero
        icon="fa-screwdriver-wrench"
        eyebrow="About Us"
        title={<>Two Decades of Keeping Your <span className="text-gradient">Office Equipment Running</span></>}
        subtitle="Since 2010, Sri Tech Service has been the trusted partner for photocopier sales, service, and complete office automation across Chennai and beyond."
        bgSlideshow={HERO_SLIDES}
      />
      <About />
      <Values />
      <Brands />
      <Journey />
    </>
  )
}


