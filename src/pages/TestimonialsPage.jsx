import { useEffect } from 'react'
import { updateSEO } from '../utils/seo.js'
import Testimonials from '../components/Testimonials.jsx'
import Icon from '../components/Icon.jsx'

export default function TestimonialsPage() {
  useEffect(() => {
    updateSEO(
      'Sri Tech Service | Customer Testimonials',
      'Read reviews and testimonials from corporate clients, copy shops, schools, and local businesses in Chennai who rely on Sri Tech Service.'
    )
  }, [])
  return (
    <>
      <Testimonials />

      {/* Review CTA Section */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center', maxWidth: '640px' }}>
          <div className="section-head center">
            <span className="eyebrow">Your Feedback Matters</span>
            <h2>Are you a Sri Tech Service customer?</h2>
            <p>Your reviews help us grow and constantly improve our service standards. Share your experience with Sri Tech Service on Google!</p>
          </div>
          <a 
            href="https://search.google.com/local/writereview?placeid=ChIJyfUe305pUjoRz_8dC2yA1mE"
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-primary"
            style={{ marginTop: '24px' }}
          >
            <Icon name="google" /> Leave Us a Google Review
          </a>
        </div>
      </section>
    </>
  )
}
