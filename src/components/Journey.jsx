import { useRef, useEffect, useState } from 'react'
import useReveal from '../hooks/useReveal'

const MILESTONES = [
  { marker: '2010', title: 'Company Started' },
  { marker: '2015', title: 'Expanded Printer Services' },
  { marker: '2018', title: 'Added CCTV & Biometric Solutions' },
  { marker: '2021', title: 'Networking & IT Services' },
  { marker: '2026', title: 'Serving 1000+ Customers' },
]

export default function Journey() {
  const ref = useReveal()
  const timelineRef = useRef(null)
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated) {
          setAnimated(true)
        }
      },
      { threshold: 0.15 }
    )
    if (timelineRef.current) observer.observe(timelineRef.current)
    return () => observer.disconnect()
  }, [animated])

  return (
    <section id="journey" className="section section-journey" ref={ref}>
      <div className="container">
        <div className="journey-wrapper">
          <div className="company-timeline" ref={timelineRef} style={{ marginTop: 0 }}>
            <div className="section-head center reveal">
              <span className="eyebrow">Our History</span>
              <h2>Our Journey</h2>
              <p>
                Milestones that defined our growth and service expansion over the last two decades.
              </p>
            </div>
            <div className={`timeline-container${animated ? ' timeline-animated' : ''}`}>
              <div className="timeline-track">
                {MILESTONES.map((milestone, index) => (
                  <div
                    className="timeline-item"
                    key={milestone.marker}
                  >
                    <div className="timeline-card">
                      <div className="timeline-stat-number">{milestone.marker}</div>
                      <div className="timeline-stat-label">{milestone.title}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
