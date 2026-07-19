import { useEffect, useRef } from 'react'

/**
 * Attaches an IntersectionObserver to a container ref and adds
 * `.is-visible` to any descendant with the `.reveal` class once it
 * scrolls into view. Works for lists rendered dynamically since it
 * re-scans on mount.
 *
 * Also manages `will-change` — promotes the element to its own GPU
 * layer right before animation, then releases it after transition ends.
 */
export default function useReveal(deps = []) {
  const containerRef = useRef(null)

  useEffect(() => {
    const root = containerRef.current
    if (!root) return

    const targets = root.classList.contains('reveal')
      ? [root, ...root.querySelectorAll('.reveal')]
      : [...root.querySelectorAll('.reveal')]

    if (targets.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Promote to GPU layer just before animation
            entry.target.style.willChange = 'transform, opacity'
            entry.target.classList.add('is-visible')

            // Release GPU layer after transition completes
            entry.target.addEventListener('transitionend', () => {
              entry.target.style.willChange = 'auto'
            }, { once: true })

            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -80px 0px' }
    )

    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return containerRef
}

