import { useEffect } from 'react'
import { updateSEO } from '../utils/seo.js'
import PageHero from '../components/PageHero.jsx'
import About from '../components/About.jsx'
import Values from '../components/Values.jsx'
import Brands from '../components/Brands.jsx'
import Journey from '../components/Journey.jsx'

import { HERO_SLIDES } from '../assets/images'

export default function AboutPage() {
  useEffect(() => {
    updateSEO(
      'Sri Tech Service | About Us',
      'Learn about Sri Tech Service, Chennai\'s trusted partner for photocopier sales, service, and complete office automation since 2010. Over 29 years of hands-on technical experience.'
    )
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


