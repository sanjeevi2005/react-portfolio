// ═══════════════════════════════════════════
// useReveal.ts — Scroll-triggered element reveal
// Wraps IntersectionObserver + GSAP for
// performant reveal animations.
// Usage: const ref = useReveal({ y: 40, delay: 0.1 })
// ═══════════════════════════════════════════
import { useEffect, useRef, RefObject } from 'react'
import gsap from 'gsap'

interface RevealOptions {
  /** Y offset to animate from (default: 40) */
  y?: number
  /** X offset to animate from (default: 0) */
  x?: number
  /** Initial scale (default: 1) */
  scale?: number
  /** Initial opacity (default: 0) */
  opacity?: number
  /** Animation duration (default: 0.8) */
  duration?: number
  /** Animation delay (default: 0) */
  delay?: number
  /** GSAP ease string (default: 'power3.out') */
  ease?: string
  /** Intersection threshold (default: 0.15) */
  threshold?: number
}

export function useReveal<T extends HTMLElement = HTMLDivElement>(
  options: RevealOptions = {}
): RefObject<T> {
  const ref = useRef<T>(null)
  const {
    y = 40,
    x = 0,
    scale = 1,
    opacity = 0,
    duration = 0.8,
    delay = 0,
    ease = 'power3.out',
    threshold = 0.12,
  } = options

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Set initial hidden state
    gsap.set(el, { opacity, y, x, scale })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.to(el, {
              opacity: 1,
              y: 0,
              x: 0,
              scale: 1,
              duration,
              delay,
              ease,
            })
            observer.unobserve(el)
          }
        })
      },
      { threshold }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [y, x, scale, opacity, duration, delay, ease, threshold])

  return ref
}
