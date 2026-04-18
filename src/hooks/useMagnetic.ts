// ═══════════════════════════════════════════
// useMagnetic.ts — Magnetic button effect
// Pulls element toward mouse cursor on hover.
// Strength controls maximum pixel displacement.
// ═══════════════════════════════════════════
import { useEffect, useRef, RefObject } from 'react'
import gsap from 'gsap'

interface MagneticOptions {
  /** Max pixel pull distance (default: 20) */
  strength?: number
  /** GSAP ease for movement (default: 'power2.out') */
  ease?: string
}

export function useMagnetic<T extends HTMLElement = HTMLButtonElement>(
  options: MagneticOptions = {}
): RefObject<T> {
  const ref = useRef<T>(null)
  const { strength = 20, ease = 'power2.out' } = options

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Only on hover-capable devices
    const supportsHover = window.matchMedia('(hover: hover)').matches
    if (!supportsHover) return

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = (e.clientX - cx) / rect.width
      const dy = (e.clientY - cy) / rect.height

      gsap.to(el, {
        x: dx * strength,
        y: dy * strength,
        duration: 0.4,
        ease,
      })
    }

    const onLeave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: 'elastic.out(1, 0.4)',
      })
    }

    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)

    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [strength, ease])

  return ref
}
