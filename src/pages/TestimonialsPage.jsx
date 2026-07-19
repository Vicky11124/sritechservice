import { useEffect } from 'react'
import Testimonials from '../components/Testimonials.jsx'
import Icon from '../components/Icon.jsx'

export default function TestimonialsPage() {
  useEffect(() => {
    document.title = 'Sri Tech Service | Testimonials'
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
