import { useState } from 'react'
import useReveal from '../hooks/useReveal'
import Icon from './Icon.jsx'
import './Testimonials.css'

const GOOGLE_REVIEWS = [
  {
    name: 'Ramesh Iyer',
    initial: 'R',
    role: 'Local Guide',
    rating: 5,
    date: '2 weeks ago',
    text: 'Our office copiers used to break down constantly. Since signing the annual maintenance contract (AMC) with Sri Tech Service, downtime is zero. Extremely prompt and professional engineers in Chennai!'
  },
  {
    name: 'Priya Nataraj',
    initial: 'P',
    role: 'Verified Customer',
    rating: 5,
    date: '1 month ago',
    text: 'Installed CCTV camera surveillance systems across our private school campus. Their response time is amazing - always resolving issues within a couple of hours. Highly recommended!'
  },
  {
    name: 'Dr. Suresh Kumar',
    initial: 'S',
    role: 'Local Guide',
    rating: 5,
    date: '3 weeks ago',
    text: 'Highly reliable team for office automation. We have purchased printers and biometric attendance systems from them. Always genuine spares and prompt service.'
  },
  {
    name: 'Anitha Raghavan',
    initial: 'A',
    role: 'Verified Customer',
    rating: 5,
    date: '2 months ago',
    text: 'Very professional networking solutions. They set up our entire office network and server rack. Reasonable pricing and very neat cabling work.'
  },
  {
    name: 'Vikram Shah',
    initial: 'V',
    role: 'Local Guide',
    rating: 5,
    date: '1 month ago',
    text: 'Best place in Chennai for photocopier sales and service. They have AMC packages which are very pocket friendly for small businesses. Their response is very quick.'
  },
  {
    name: 'Rajesh Choppa',
    initial: 'R',
    role: 'Verified Customer',
    rating: 5,
    date: '3 weeks ago',
    text: 'Prompt toner cartridge refilling and supply. We buy all our office supplies, printer cartridges, and lamination machines from them. Excellent customer service support!'
  }
]

export default function Testimonials({ hideHeader = false }) {
  const ref = useReveal()
  const [expanded, setExpanded] = useState(false)

  return (
    <section id="testimonials" className="section section-alt" ref={ref}>
      <div className="container">
        {!hideHeader && (
          <div className="section-head center reveal reveal-left">
            <span className="eyebrow">Google Reviews</span>
            <h2>What our customers say</h2>
          </div>
        )}

        <div className="google-reviews-container reveal reveal-left">
          {/* Summary Box */}
          <div className="google-summary-card">
            <div className="google-summary-info">
              <div className="google-brand-header">
                <span className="google-logo-g">G</span>
                <span className="google-brand-text">oogle</span>
              </div>
              <div className="google-rating-details">
                <div className="google-rating-score-row">
                  <span className="google-rating-score-num">4.5</span>
                  <div className="google-stars">
                    <Icon name="star" />
                    <Icon name="star" />
                    <Icon name="star" />
                    <Icon name="star" />
                    <Icon name="star-half-stroke" />
                  </div>
                </div>
                <span className="google-rating-count">Based on 186 reviews</span>
              </div>
            </div>
            
            <a 
              href="https://search.google.com/local/writereview?placeid=ChIJyfUe305pUjoRz_8dC2yA1mE"
              target="_blank"
              rel="noopener noreferrer"
              className="google-review-btn"
            >
              <Icon name="google" /> Write a Review
            </a>
          </div>

          {/* Grid of Reviews */}
          <div className={`google-reviews-grid ${expanded ? 'expanded' : ''}`}>
            {GOOGLE_REVIEWS.map((review, idx) => {
              const avatarClass = `avatar-${review.initial.toLowerCase()}`
              return (
                <div className="google-review-card" key={idx}>
                  <div className="google-review-card-header">
                    <div className="google-reviewer-info">
                      <div className={`google-reviewer-avatar ${avatarClass}`}>
                        {review.initial}
                      </div>
                      <div className="google-reviewer-details">
                        <span className="google-reviewer-name">{review.name}</span>
                        <span className="google-reviewer-role">
                          {review.role === 'Local Guide' && <Icon name="star" />}
                          {review.role}
                        </span>
                      </div>
                    </div>
                    <Icon name="google" className="google-badge-logo" />
                  </div>

                  <div className="google-review-stars-row">
                    <div className="google-review-stars">
                      {Array.from({ length: review.rating }).map((_, s) => (
                        <Icon key={s} name="star" />
                      ))}
                    </div>
                    <span className="google-review-date">{review.date}</span>
                  </div>

                  <p className="google-review-text">&ldquo;{review.text}&rdquo;</p>
                </div>
              )
            })}
          </div>

          <div className="see-more-reviews-wrapper">
            <button 
              onClick={() => setExpanded((prev) => !prev)} 
              className="btn btn-outline see-more-reviews-btn"
            >
              {expanded ? (
                <>See Less Reviews <Icon name="chevron-up" /></>
              ) : (
                <>See More Reviews <Icon name="chevron-down" /></>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
