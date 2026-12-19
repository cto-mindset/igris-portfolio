import { useEffect, useRef, useState } from 'react'

function shouldRevealImmediately(): boolean {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return true
  if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return true
  }
  return false
}

/** One-shot subtle entrance reveal. Always immediately visible without IO or under reduced motion. */
export function useReveal<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null)
  const [visible, setVisible] = useState(shouldRevealImmediately)

  useEffect(() => {
    if (visible) return
    const el = ref.current
    if (!el) return

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [visible])

  return { ref, visible }
}
