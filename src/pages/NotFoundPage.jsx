import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import './NotFoundPage.css'

export default function NotFoundPage() {
  useEffect(() => {
    document.title = 'Sri Tech Service | Page Not Found'
  }, [])

  return (
    <main className="not-found-page section section-alt grain-bg">
      <div className="container not-found-container">
        <div className="not-found-content">
          <div className="section-head center">
            <span className="eyebrow">Error 404</span>
          </div>

          <div className="not-found-illustration">
            <div className="icon-wrapper">
              <Icon name="triangle-exclamation" className="warning-icon" />
            </div>
            <h1 className="error-code">404</h1>
          </div>

          <h2 className="error-title">Page Not Found</h2>
          <p className="error-desc">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable. 
            Let us help you get back on track.
          </p>

          <div className="error-actions">
            <Link to="/" className="btn btn-primary">
              <Icon name="chevron-left" /> Back to Home
            </Link>
            <Link to="/contact" className="btn btn-outline">
              <Icon name="envelope" /> Contact Support
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
