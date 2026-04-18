// ═══════════════════════════════════════════
// ScrollProgress.tsx — Top progress bar
// Uses GSAP ScrollTrigger to animate scaleX
// ═══════════════════════════════════════════
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const bar = barRef.current
    if (!bar) return

    // ScrollTrigger linked directly to scroll progress
    gsap.to(bar, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3,
      },
    })
  }, [])

  return (
    <div
      ref={barRef}
      className="scroll-progress-bar"
      style={{ width: '100%' }}
    />
  )
}
