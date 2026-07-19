import { useEffect, useRef, useState } from 'react'
import { useCountUp } from '../hooks/useCountUp'
import heroVideo from '../assets/hero-video/office-solutions.mp4'
import Icon from './Icon.jsx'

const TYPE_WORDS = ['Photocopiers.', 'Printers.', 'CCTV Systems.', 'Networks.', 'Computers & Laptops.', 'Toner Cartridges.', 'Biometric Systems.', 'Lamination Machines.']

export default function Hero() {
  const [typed, setTyped] = useState('')
  const heroRef = useRef(null)
  const orbRef = useRef(null)
  
  const [customersCount, customersRef] = useCountUp(5000);
  const [machinesCount, machinesRef] = useCountUp(10000);

  // Typing animation
  useEffect(() => {
    let wordIndex = 0
    let charIndex = 0
    let deleting = false
    let timeout

    const tick = () => {
      const word = TYPE_WORDS[wordIndex]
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
          wordIndex = (wordIndex + 1) % TYPE_WORDS.length
        }
      }
      timeout = setTimeout(tick, deleting ? 45 : 85)
    }
    timeout = setTimeout(tick, 300)
    return () => clearTimeout(timeout)
  }, [])

  // Parallax on mouse move using requestAnimationFrame
  useEffect(() => {
    let raf = null
    let mouseX = 0.5
    let mouseY = 0.5

    const onMove = (e) => {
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
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <section id="home" className="hero" ref={heroRef}>
      {/* Background Video — preload="metadata" avoids downloading full 2.6MB upfront */}
      <video 
        src={heroVideo}
        autoPlay 
        muted 
        loop 
        playsInline
        preload="metadata"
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
          <span className="eyebrow">Est. 2010 · 29+ Years of Trusted Expertise</span>
          <h1 className="hero-title">
            Modern Office Automation &amp; <span className="text-gradient">IT Solutions</span>
          </h1>
          <p className="hero-typed">
            We support <span className="typed-word">{typed}</span>
            <span className="cursor">|</span>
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

        <div className="hero-graphic reveal reveal-right is-visible">
          <div className="video-card">
            <div className="video-card-header">
              <div className="video-status">
                <span className="status-dot pulsing"></span>
                <span className="status-text">LIVE DEMO</span>
              </div>
              <span className="video-label">SRI TECH</span>
            </div>
            <div className="video-viewport">
              <video 
                src={heroVideo} 
                autoPlay 
                muted 
                loop 
                playsInline 
                preload="metadata"
                className="hero-video" 
              />
              <div className="video-overlay-gradient"></div>
            </div>
            <div className="video-card-footer">
              <div className="footer-tag">
                <Icon name="video" /> <span>1080P FHD</span>
              </div>
              <span>AUTO PLAY</span>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll down">
        <Icon name="chevron-down" />
      </a>
    </section>
  )
}
