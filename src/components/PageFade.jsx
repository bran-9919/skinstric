import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import gsap from 'gsap'

export default function PageFade({ children }) {
  const ref = useRef(null)
  const location = useLocation()

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      gsap.set(node, { opacity: 1, y: 0 })
      return undefined
    }

    const tween = gsap.fromTo(
      node,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' },
    )

    return () => {
      tween.kill()
    }
  }, [location.pathname])

  return <div ref={ref}>{children}</div>
}
