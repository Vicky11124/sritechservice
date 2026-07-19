import { useState } from 'react'
import useReveal from '../hooks/useReveal'
import Icon from './Icon.jsx'
import './FAQ.css'

const FAQS = [
  { q: 'Do you provide AMC (Annual Maintenance Contracts)?', a: 'Yes, we offer flexible AMC plans for photocopiers, printers and other office equipment, covering routine servicing, priority breakdown support and discounted spare parts.' },
  { q: 'Which brands do you service?', a: 'We service all major photocopier and printer brands. Our technicians are experienced with a wide range of manufacturers, so you are not limited to a single brand.' },
  { q: 'Do you provide onsite service?', a: 'Yes, our technicians visit your location for installation, repair and routine maintenance, minimizing downtime for your business.' },
  { q: 'Do you install CCTV systems?', a: 'Yes, we design, supply and install CCTV surveillance systems for offices, schools, retail shops and industrial sites, including DVR/NVR setup and remote viewing.' },
  { q: 'Do you sell genuine spare parts?', a: 'Absolutely. We only supply genuine, manufacturer-approved toners, drums, rollers, fusers and other spare parts to protect your equipment and warranty.' },
  { q: 'Can you set up networking and Wi-Fi for our office?', a: 'Yes, our team handles structured cabling, LAN setup, Wi-Fi installation and configuration of switches and routers for offices of any size.' },
]

export default function FAQ() {
  const ref = useReveal()
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="section" ref={ref}>
      <div className="container faq-wrap">
        <div className="section-head center reveal reveal-left">
          <span className="eyebrow">FAQ</span>
          <h2>Frequently asked questions</h2>
        </div>

        <div className="faq-list reveal reveal-left">
          {FAQS.map((item, i) => (
            <div
              className={`faq-item ${open === i ? 'open' : ''}`}
              key={item.q}
            >
              <button 
                id={`faq-question-${i}`}
                className="faq-question" 
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
                aria-controls={`faq-answer-${i}`}
              >
                <span>{item.q}</span>
                <Icon name="chevron-down" />
              </button>
              <div 
                id={`faq-answer-${i}`}
                className="faq-answer"
                role="region"
                aria-labelledby={`faq-question-${i}`}
              >
                <p>{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
