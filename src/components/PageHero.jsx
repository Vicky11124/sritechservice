import { useState, useEffect } from 'react'
import Icon from './Icon.jsx'
import './PageHero.css'

export default function PageHero({ icon, eyebrow, title, subtitle, bgImage, bgSlideshow, slideshowImages, breadcrumb }) {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const imagesSource = slideshowImages || bgSlideshow
    if (imagesSource && imagesSource.length > 0) {
      const interval = setInterval(() => {
        setActiveSlide((prev) => (prev + 1) % imagesSource.length)
      }, 3500)
      return () => clearInterval(interval)
    }
  }, [bgSlideshow, slideshowImages])

  const handlePrev = () => {
    if (slideshowImages) {
      setActiveSlide((prev) => (prev - 1 + slideshowImages.length) % slideshowImages.length)
    }
  }

  const handleNext = () => {
    if (slideshowImages) {
      setActiveSlide((prev) => (prev + 1) % slideshowImages.length)
    }
  }

  const hasBg = bgImage || (bgSlideshow && bgSlideshow.length > 0)

  const style = bgImage ? {
    backgroundImage: `linear-gradient(180deg, rgba(6, 11, 38, 0.55) 0%, rgba(6, 11, 38, 0.75) 100%), url(${bgImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  } : {}

  return (
    <section 
      className={`page-hero ${hasBg ? 'has-bg' : ''} ${bgSlideshow ? 'has-slideshow' : ''} ${slideshowImages ? 'has-right-slideshow' : ''}`} 
      style={style}
    >
      {bgSlideshow && bgSlideshow.length > 0 && (
        <div className="page-hero-slideshow-wrapper">
          {bgSlideshow.map((img, idx) => (
            <div
              key={idx}
              className={`page-hero-slide-img ${idx === activeSlide ? 'active' : ''}`}
              style={{
                backgroundImage: `url(${img})`
              }}
            />
          ))}
          <div className="page-hero-slideshow-overlay" />
        </div>
      )}

      {!hasBg && <div className="page-hero-bg-grid" />}
      {!hasBg && <div className="page-hero-orb" />}
      
      <div className="container page-hero-inner">
        <div className="page-hero-content-grid">
          <div className="page-hero-text">
            <h1 className="page-hero-title">{title}</h1>
            {subtitle && <p className="page-hero-sub">{subtitle}</p>}
            <div className="page-hero-breadcrumb">
              <a href="/">Home</a>
              <Icon name="chevron-right" />
              <span>{breadcrumb || eyebrow}</span>
            </div>
          </div>

          {slideshowImages && slideshowImages.length > 0 && (
            <div className="page-hero-slideshow-box">
              <div className="about-slide-wrapper">
                {slideshowImages.map((slide, idx) => (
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
                <Icon name="chevron-left" />
              </button>
              <button className="slideshow-btn next" onClick={handleNext} aria-label="Next Slide">
                <Icon name="chevron-right" />
              </button>

              <div className="about-slide-caption">
                <span>{slideshowImages[activeSlide].label}</span>
                <div className="about-slide-indicators">
                  {slideshowImages.map((_, idx) => (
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
          )}
        </div>
      </div>
    </section>
  )
}
