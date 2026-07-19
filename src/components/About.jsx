import { useState, useEffect } from 'react'
import useReveal from '../hooks/useReveal'
import './About.css'

import { SLIDESHOW_IMAGES } from '../assets/images'



export default function About() {
  const ref = useReveal()
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDESHOW_IMAGES.length)
    }, 3500)
    return () => clearInterval(interval)
  }, [])

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + SLIDESHOW_IMAGES.length) % SLIDESHOW_IMAGES.length)
  }

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % SLIDESHOW_IMAGES.length)
  }

  return (
    <section id="about" className="section" ref={ref}>
      <div className="container">
        <div className="section-head center reveal" style={{ marginBottom: '24px' }}>
          <span className="eyebrow">About Our Company</span>
          <h2>Reliable Office Equipment &amp; Automation Since 2010</h2>
        </div>

        <div className="about-grid reveal reveal-left" style={{ marginTop: '40px' }}>
          <div className="about-copy">
            <div className="about-copy-text" style={{ marginTop: 0 }}>
              <p className="about-lead">
                Since 2010, Sri Tech Service has been Chennai's trusted partner for office automation - delivering sales, installation, and expert repair for photocopiers, printers, CCTV, biometrics, and network systems. Backed by 29+ years of hands-on experience, our engineers keep your business running with genuine parts, fast turnarounds, and AMC packages built around your needs.
              </p>
              <p>
                We work closely with offices, schools, hospitals, banks, retail stores, and growing businesses that need reliable equipment support without long delays. From choosing the right machine to keeping it serviced year after year, our team focuses on practical solutions, clear communication, and dependable after-sales care.
              </p>
              <p>
                Every service visit is handled with attention to uptime, genuine spare parts, and long-term value. Whether you need a quick repair, a complete office setup, or a planned maintenance contract, Sri Tech Service is built to be the local team you can call with confidence.
              </p>
            </div>
          </div>

          <div className="about-slideshow">
            <div className="about-slide-wrapper">
              {SLIDESHOW_IMAGES.map((slide, idx) => (
                <img
                  key={idx}
                  src={slide.img}
                  alt={slide.label}
                  loading="lazy"
                  decoding="async"
                  className={`about-slide-img ${idx === activeSlide ? 'active' : ''}`}
                />
              ))}
            </div>

            <button className="slideshow-btn prev" onClick={handlePrev} aria-label="Previous Slide">
              <i className="fa-solid fa-chevron-left" />
            </button>
            <button className="slideshow-btn next" onClick={handleNext} aria-label="Next Slide">
              <i className="fa-solid fa-chevron-right" />
            </button>

            <div className="about-slide-caption">
              <span>{SLIDESHOW_IMAGES[activeSlide].label}</span>
              <div className="about-slide-indicators">
                {SLIDESHOW_IMAGES.map((_, idx) => (
                  <button
                    key={idx}
                    className={`about-slide-dot ${idx === activeSlide ? 'active' : ''}`}
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    aria-current={idx === activeSlide ? 'true' : 'false'}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
