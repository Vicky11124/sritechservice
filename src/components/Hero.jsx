import { useEffect, useRef, useState } from 'react'
import { useCountUp } from '../hooks/useCountUp'
import heroVideoDesktop from '../assets/hero-video/office-solutions.mp4'
import heroVideoMobile from '../assets/hero-video-mobile/Products_appearing_one_by_one_202607192243.mp4'
import heroPosterDesktop from '../assets/hero-video/office-solutions-poster.webp'
import heroPosterMobile from '../assets/hero-video-mobile/Products_appearing_one_by_one_202607192243-poster.webp'
import Icon from './Icon.jsx'
import './Hero.css'

const TYPE_WORDS = ['Photocopiers.', 'Printers.', 'CCTV Systems.', 'Networks.', 'Computers & Laptops.', 'Toner Cartridges.', 'Biometric Systems.', 'Lamination Machines.']

export default function Hero() {
  const heroRef = useRef(null)
  const orbRef = useRef(null)
  const videoRef = useRef(null)
  
  const [customersCount, customersRef] = useCountUp(5000)
  const [machinesCount, machinesRef] = useCountUp(10000)

  const [isMobile, setIsMobile] = useState(false)
  const [prefersReduced, setPrefersReduced] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false)

  // Track screen width for mobile-specific assets/videos
  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 960px)')
    setIsMobile(mediaQuery.matches)

    const handler = (e) => setIsMobile(e.matches)
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  // Check prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReduced(mediaQuery.matches)

    const handler = (e) => setPrefersReduced(e.matches)
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  // Parallax on mouse move using requestAnimationFrame and throttling
  useEffect(() => {
    if (prefersReduced) return

    let raf = null
    let mouseX = 0.5
    let mouseY = 0.5
    let lastTime = 0

    const onMove = (e) => {
      const now = performance.now()
      if (now - lastTime < 50) return // Throttle to ~20fps
      lastTime = now

      mouseX = e.clientX / window.innerWidth
      mouseY = e.clientY / window.innerHeight
      if (!raf) raf = requestAnimationFrame(render)
    }

    const render = () => {
      if (orbRef.current) {
        const x = (mouseX - 0.5) * 30
        const y = (mouseY - 0.5) * 30
        orbRef.current.style.transform = `translate(${x}px, ${y}px)`
      }
      raf = null
    }

    window.addEventListener('mousemove', onMove)
    return () => {
      window.removeEventListener('mousemove', onMove)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [prefersReduced])

  // Intersection Observer for visibility
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.1 }
    )

    if (heroRef.current) {
      observer.observe(heroRef.current)
    }

    return () => observer.disconnect()
  }, [])

  // Trigger video loading when hero becomes visible
  useEffect(() => {
    if (isVisible) {
      setShouldLoadVideo(true)
    }
  }, [isVisible])

  // Play/pause video based on visibility and motion preferences
  useEffect(() => {
    const video = videoRef.current
    if (!video || !shouldLoadVideo) return

    if (isVisible && !prefersReduced) {
      video.play().catch((err) => {
        // Autoplay block by browser policies
        console.warn('Video autoPlay prevented:', err)
      })
    } else {
      video.pause()
    }
  }, [isVisible, prefersReduced, shouldLoadVideo, isMobile])

  return (
    <section id="home" className="hero" ref={heroRef}>
      {/* Background Video — dynamically loaded and paused/played depending on viewport and preferences */}
      <video 
        ref={videoRef}
        key={isMobile ? 'mobile' : 'desktop'}
        src={shouldLoadVideo ? (isMobile ? heroVideoMobile : heroVideoDesktop) : ''}
        poster={isMobile ? heroPosterMobile : heroPosterDesktop}
        autoPlay={!prefersReduced} 
        muted 
        loop={!prefersReduced} 
        playsInline
        preload={shouldLoadVideo ? 'auto' : 'none'}
        className="hero-bg-video"
      />
      <div className="hero-bg-overlay" />

      <div className="hero-bg-grid" />
      <div className="hero-glow" />
      <div className="hero-particles">
        {[...Array(8)].map((_, i) => (
          <div key={i} className={`particle particle-${i + 1}`} />
        ))}
      </div>
      <div className="hero-orb" ref={orbRef} />

      <div className="container hero-inner">
        <div className="hero-copy reveal reveal-left is-visible">
          <h1 className="hero-title">
            Modern Office Automation &amp; <span className="text-gradient">IT Solutions</span>
          </h1>
          <p className="hero-typed">
            We support <TypedText words={TYPE_WORDS} />
          </p>
          <p className="hero-sub">
            Complete technology solutions — sales, professional installation, expert maintenance, and genuine parts — keeping your office equipment running efficiently.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-accent"><Icon name="file-invoice" /> Request a Quote</a>
            <a href="#services" className="btn btn-outline"><Icon name="layer-group" /> Our Services</a>
          </div>

          <div className="hero-trust">
            <div ref={customersRef}><strong>{customersCount}+</strong><span>Happy Customers</span></div>
            <div className="divider" />
            <div ref={machinesRef}><strong>{machinesCount}+</strong><span>Machines Serviced</span></div>
            <div className="divider" />
            <div><strong>24/7</strong><span>Support</span></div>
          </div>
        </div>

        {/* Empty right column to preserve grid layout and text paddings */}
        <div className="hero-graphic" />
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll down">
        <Icon name="chevron-down" />
      </a>
    </section>
  )
}

function TypedText({ words }) {
  const [typed, setTyped] = useState('')

  useEffect(() => {
    let wordIndex = 0
    let charIndex = 0
    let deleting = false
    let timeout

    const tick = () => {
      const word = words[wordIndex]
      if (!deleting) {
        charIndex++
        setTyped(word.slice(0, charIndex))
        if (charIndex === word.length) {
          deleting = true
          timeout = setTimeout(tick, 1400)
          return
        }
      } else {
        charIndex--
        setTyped(word.slice(0, charIndex))
        if (charIndex === 0) {
          deleting = false
          wordIndex = (wordIndex + 1) % words.length
        }
      }
      timeout = setTimeout(tick, deleting ? 45 : 85)
    }
    timeout = setTimeout(tick, 300)
    return () => clearTimeout(timeout)
  }, [words])

  return (
    <>
      <span className="typed-word">{typed}</span>
      <span className="cursor">|</span>
    </>
  )
}

