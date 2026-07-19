import { useEffect, useRef, useState } from 'react'
import './Stats.css'

const STATS = [
  { value: 29, suffix: '+', label: 'Years Experience' },
  { value: 5000, suffix: '+', label: 'Happy Customers' },
  { value: 10000, suffix: '+', label: 'Machines Serviced' },
  { value: 24, suffix: '/7', label: 'Customer Support', noCount: true },
  { value: 100, suffix: '%', label: 'Customer Satisfaction' },
]

function Counter({ value, suffix, noCount, active }) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!active || noCount) return
    let start = null
    const duration = 1600

    const step = (ts) => {
      if (!start) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * value))
      if (progress < 1) requestAnimationFrame(step)
    }
    const raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [active, value, noCount])

  return (
    <strong>
      {noCount ? value : display.toLocaleString()}
      {suffix}
    </strong>
  )
}

export default function Stats() {
  const [active, setActive] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setActive(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="stats-section" ref={sectionRef}>
      <div className="container stats-grid">
        {STATS.map((s) => (
          <div className="stat-item" key={s.label}>
            <Counter value={s.value} suffix={s.suffix} noCount={s.noCount} active={active} />
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
