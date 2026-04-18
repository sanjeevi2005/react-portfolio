// ═══════════════════════════════════════════
// NavBar.tsx — Sticky glass navigation
// Animates in on load, highlights active section
// ═══════════════════════════════════════════
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Contact', href: '#contact' },
]

export default function NavBar() {
  const navRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState('hero')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // Animate navbar in on mount
  useEffect(() => {
    const nav = navRef.current
    if (!nav) return

    gsap.from(nav, {
      y: -80,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      delay: 0.3,
    })
  }, [])

  // Track scroll for blur effect + active section
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)

      // Determine active section
      const sections = ['hero', 'skills', 'projects', 'roadmap', 'contact']
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 120) {
            setActive(sections[i])
            break
          }
        }
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href: string) => {
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass border-b border-[var(--border)]' : 'bg-transparent'
      }`}
      style={{
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
      }}
    >
      <div className="section-container flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <button
          onClick={() => scrollTo('#hero')}
          className="font-display text-xl font-semibold text-[var(--text)] tracking-tight hover:text-[var(--accent)] transition-colors"
        >
          S<span className="text-[var(--accent)]">.</span>
        </button>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ label, href }) => (
            <button
              key={label}
              onClick={() => scrollTo(href)}
              className={`nav-link relative text-sm font-medium tracking-wide transition-colors duration-200 pb-0.5 ${
                active === href.replace('#', '')
                  ? 'text-[var(--accent)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              } ${active === href.replace('#', '') ? 'active' : ''}`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Hire Me CTA */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => scrollTo('#contact')}
            className="magnetic-btn px-5 py-2.5 rounded-full border border-[var(--accent)] text-[var(--accent)] text-sm font-medium hover:text-white transition-all duration-300"
          >
            <span>Hire Me</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2 text-[var(--text)]"
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-current transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}
          />
          <span
            className={`block w-6 h-0.5 bg-current transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}
          />
          <span
            className={`block w-6 h-0.5 bg-current transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ${
          menuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{
          background: 'rgba(246, 242, 236, 0.97)',
          backdropFilter: 'blur(20px)',
        }}
      >
        <div className="section-container py-4 flex flex-col gap-4">
          {NAV_LINKS.map(({ label, href }) => (
            <button
              key={label}
              onClick={() => scrollTo(href)}
              className="text-left text-base font-medium text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors py-1"
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => scrollTo('#contact')}
            className="mt-2 px-5 py-3 rounded-full bg-[var(--accent)] text-white text-sm font-medium"
          >
            Hire Me
          </button>
        </div>
      </div>
    </nav>
  )
}
