import { useEffect } from 'react'

// Adds the "in" class to every .rev element when it scrolls into view
export default function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.rev')
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.1 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}
