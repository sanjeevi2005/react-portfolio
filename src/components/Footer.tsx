// ═══════════════════════════════════════════
// Footer.tsx — Minimal premium footer
// Animations:
//  • Fade in on scroll
//  • Subtle separator line draw
// ═══════════════════════════════════════════
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const footer = footerRef.current
    if (!footer) return

    // Fade in footer
    gsap.from(footer, {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: footer,
        start: 'top 95%',
        toggleActions: 'play none none none',
      },
    })

    // Line draws from center out
    if (lineRef.current) {
      gsap.from(lineRef.current, {
        scaleX: 0,
        transformOrigin: 'center',
        duration: 1,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: footer,
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
      })
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer
      ref={footerRef}
      className="relative py-12 overflow-hidden"
      style={{ background: 'var(--bg)' }}
    >
      {/* Separator line */}
      <div
        ref={lineRef}
        className="w-full mb-10"
        style={{ height: '1px', background: 'var(--border)' }}
      />

      <div className="section-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: Branding */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <button
              onClick={scrollToTop}
              className="font-display text-2xl font-semibold tracking-tight hover:text-[var(--accent)] transition-colors duration-200"
              style={{ color: 'var(--text)' }}
            >
              Sanjeevi S<span style={{ color: 'var(--accent)' }}>.</span>
            </button>
            <p
              className="font-mono"
              style={{ fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.12em' }}
            >
              Web &amp; App Developer · CSE 2027
            </p>
          </div>

          {/* Center: Nav links */}
          <nav className="flex items-center gap-6">
            {['Hero', 'Skills', 'Projects', 'Roadmap', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() =>
                  document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
                }
                className="text-sm transition-colors duration-200 hover:text-[var(--accent)]"
                style={{ color: 'var(--text-muted)' }}
              >
                {item}
              </button>
            ))}
          </nav>

          {/* Right: Back to top */}
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-sm font-medium transition-all duration-200"
            style={{ color: 'var(--text-muted)' }}
            onMouseEnter={(e) => {
              const arrow = e.currentTarget.querySelector('.up-arrow') as HTMLElement
              if (arrow) arrow.style.transform = 'translateY(-3px)'
            }}
            onMouseLeave={(e) => {
              const arrow = e.currentTarget.querySelector('.up-arrow') as HTMLElement
              if (arrow) arrow.style.transform = 'translateY(0)'
            }}
          >
            <span className="up-arrow" style={{ transition: 'transform 0.25s ease', display: 'inline-block' }}>↑</span>
            Back to top
          </button>
        </div>

        {/* Copyright */}
        <div className="mt-8 text-center" style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
          <p
            className="font-mono"
            style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.08em' }}
          >
            © 2025 Sanjeevi S. · Built with code &amp; passion 🚀
          </p>
        </div>
      </div>
    </footer>
  )
}
