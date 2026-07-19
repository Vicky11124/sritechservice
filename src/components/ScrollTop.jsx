import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'

export default function ScrollTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleClick = (e) => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    const btn = e.currentTarget
    const circle = document.createElement('span')
    const rect = btn.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height)
    circle.className = 'ripple'
    circle.style.width = circle.style.height = `${size}px`
    circle.style.left = `${e.clientX - rect.left - size / 2}px`
    circle.style.top = `${e.clientY - rect.top - size / 2}px`
    btn.appendChild(circle)
    setTimeout(() => circle.remove(), 600)
  }

  return (
    <button
      className={`scroll-top ${visible ? 'visible' : ''}`}
      onClick={handleClick}
      aria-label="Scroll to top"
    >
      <Icon name="arrow-up" />
    </button>
  )
}
