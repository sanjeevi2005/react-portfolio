// ═══════════════════════════════════════════
// Cursor.tsx — Premium Custom Cursor
// Dot follows instantly, ring follows with lag
// Magnetic effect on interactive elements
// ═══════════════════════════════════════════
import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Only enable custom cursor on desktop with hover support
    const isTouchDevice = window.matchMedia('(hover: none)').matches
    if (isTouchDevice) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let mouseX = 0, mouseY = 0

    // Track mouse position — dot follows instantly
    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY

      // Dot: instant response
      gsap.to(dot, {
        x: mouseX,
        y: mouseY,
        duration: 0.08,
        ease: 'power2.out',
      })

      // Ring: smooth lag for elegant follower feel
      gsap.to(ring, {
        x: mouseX,
        y: mouseY,
        duration: 0.45,
        ease: 'power3.out',
      })
    }

    // Enlarge ring on hoverable elements
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('a, button, [data-cursor="hover"]')) {
        ring.classList.add('is-hovering')
        gsap.to(dot, { scale: 0, duration: 0.2 })
      }
    }

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('a, button, [data-cursor="hover"]')) {
        ring.classList.remove('is-hovering')
        gsap.to(dot, { scale: 1, duration: 0.2 })
      }
    }

    // Text cursor mode on inputs
    const onTextEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('input, textarea')) {
        ring.classList.add('is-text')
      }
    }

    const onTextLeave = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('input, textarea')) {
        ring.classList.remove('is-text')
      }
    }

    // Hide cursor when leaving window
    const onMouseLeave = () => {
      gsap.to([dot, ring], { opacity: 0, duration: 0.3 })
    }

    const onMouseEnter = () => {
      gsap.to([dot, ring], { opacity: 1, duration: 0.3 })
    }

    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseover', onMouseOver)
    document.addEventListener('mouseout', onMouseOut)
    document.addEventListener('mouseover', onTextEnter)
    document.addEventListener('mouseout', onTextLeave)
    document.addEventListener('mouseleave', onMouseLeave)
    document.addEventListener('mouseenter', onMouseEnter)

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseout', onMouseOut)
      document.removeEventListener('mouseover', onTextEnter)
      document.removeEventListener('mouseout', onTextLeave)
      document.removeEventListener('mouseleave', onMouseLeave)
      document.removeEventListener('mouseenter', onMouseEnter)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}
