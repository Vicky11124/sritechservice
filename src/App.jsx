import { useEffect, lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import ScrollTop from './components/ScrollTop.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'

// ── Lazy-loaded pages (each becomes its own async chunk) ──
const HomePage = lazy(() => import('./pages/HomePage.jsx'))
const AboutPage = lazy(() => import('./pages/AboutPage.jsx'))
const ServicesPage = lazy(() => import('./pages/ServicesPage.jsx'))
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage.jsx'))
const WhyUsPage = lazy(() => import('./pages/WhyUsPage.jsx'))
const TestimonialsPage = lazy(() => import('./pages/TestimonialsPage.jsx'))
const FaqPage = lazy(() => import('./pages/FaqPage.jsx'))
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'))

import './components/Navbar.css'
import './components/PageHero.css'
import './components/Hero.css'
import './components/About.css'
import './components/Services.css'
import './components/WhyChooseUs.css'
import './components/Stats.css'
import './components/Testimonials.css'
import './components/FAQ.css'
import './components/Contact.css'
import './components/Footer.css'
import './App.css'

// Minimal route-transition loader
function RouteLoader() {
  return (
    <div className="route-loader">
      <div className="route-loader-spinner" />
    </div>
  )
}

export default function App() {
  useEffect(() => {
    // Force light mode by removing the dark class and cleaning up any saved storage
    document.documentElement.classList.remove('dark')
    localStorage.removeItem('sritechservice-theme')
  }, [])

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <main>
        <Suspense fallback={<RouteLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/why-us" element={<WhyUsPage />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <ScrollTop />
    </BrowserRouter>
  )
}


