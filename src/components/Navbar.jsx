import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import logoImg from '../assets/logo.webp'
import Icon from './Icon.jsx'

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/why-us', label: 'Why Us' },
  { to: '/testimonials', label: 'Reviews' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

const SERVICES_LIST = [
  { name: 'Photocopier Sales & Service', slug: 'photocopier-sales-service' },
  { name: 'Printer Sales', slug: 'printer-sales' },
  { name: 'CCTV', slug: 'cctv' },
  { name: 'Networking', slug: 'networking' },
  { name: 'Computers & Laptops', slug: 'computers-laptops' },
  { name: 'Toner Cartridges', slug: 'toner-cartridges' },
  { name: 'Biometric Systems', slug: 'biometric-systems' },
  { name: 'Lamination Machines', slug: 'lamination-machines' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrollPct, setScrollPct] = useState(0)
  const location = useLocation()

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(scrollTop > 12)
      setScrollPct(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = () => setMenuOpen(false)

  return (
    <>
      {/* Scroll progress bar */}
      <div className="scroll-progress" style={{ width: `${scrollPct}%` }} />

      <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="container navbar-inner">
          <Link to="/" className="brand">
            <img src={logoImg} alt="Sri Tech Service Logo" className="brand-logo" />
            <span className="brand-text">
              Sri Tech <span>Service</span>
            </span>
          </Link>

          <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {LINKS.map((l) => {
              if (l.label === 'Services') {
                return (
                  <div key={l.to} className="nav-item-dropdown">
                    <NavLink
                      to={l.to}
                      className={({ isActive }) => isActive ? 'active dropdown-toggle' : 'dropdown-toggle'}
                      onClick={handleLinkClick}
                    >
                      {l.label} <Icon name="chevron-down" className="dropdown-arrow" />
                    </NavLink>
                    <div className="dropdown-menu">
                      {SERVICES_LIST.map((srv) => (
                        <Link
                          key={srv.slug}
                          to={`/services/${srv.slug}`}
                          className="dropdown-item"
                          onClick={handleLinkClick}
                        >
                          {srv.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )
              }
              return (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.end}
                  className={({ isActive }) => isActive ? 'active' : ''}
                  onClick={handleLinkClick}
                >
                  {l.label}
                </NavLink>
              )
            })}
            <div className="nav-actions-mobile">
              <a href="tel:+911234567890" className="btn btn-accent">
                <Icon name="phone" /> Call Now
              </a>
            </div>
          </nav>

          <div className="navbar-actions">
            <a href="tel:+911234567890" className="btn btn-primary nav-cta">
              <Icon name="phone" /> Call Now
            </a>
            <button
              className={`hamburger ${menuOpen ? 'active' : ''}`}
              aria-label="Toggle menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      {menuOpen && (
        <div
          className="nav-overlay"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  )
}
