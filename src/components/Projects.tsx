// ═══════════════════════════════════════════
// Projects.tsx — Horizontal Scroll Showcase
// Animations:
//  • Section pinned while horizontal scroll happens
//  • GSAP ScrollTrigger translateX animation
//  • 3D tilt on mouse move (rotateX/Y)
//  • Card hover overlay reveal
//  • Staggered card entrance before pin
// ═══════════════════════════════════════════
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PROJECTS = [
  {
    number: '01',
    category: 'Mobile Application',
    title: 'Bus Nav',
    subtitle: 'Real-Time Transit Tracking',
    description:
      'A cross-platform real-time bus tracking app engineered to bridge physical transit routes with digital precision — built for scale and performance.',
    challenge: 'Accurate real-time geolocation tracking without compromising device performance or battery life.',
    solution: 'Engineered a Google Maps API + Node.js backend integration to stream location data efficiently with rate-limit management.',
    tags: ['React Native', 'Expo', 'Node.js', 'Google Maps API'],
    status: 'LIVE',
    statusColor: '#4CAF50',
    github: 'https://github.com/sanjeevi2005/bus-nav-app',
    demo: 'https://github.com/sanjeevi2005/bus-nav-app',
    emoji: '🛰️',
    gradient: 'linear-gradient(135deg, #1A2744 0%, #2C3E6B 50%, #1A3A2F 100%)',
    accentColor: '#4ADE80',
  },
  {
    number: '02',
    category: 'Web Platform',
    title: 'Nostra',
    subtitle: 'E-Commerce Storefront',
    description:
      'A high-performance e-commerce storefront engineered for UI/UX excellence and frontend performance, with a clean modular codebase.',
    challenge: 'Delivering a premium shopping experience with optimized performance across all device sizes.',
    solution: 'Fully responsive storefront with optimized asset delivery, mobile-first layouts, and intuitive shopping UX.',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    status: 'LIVE DEMO',
    statusColor: '#C4874A',
    github: 'https://github.com/sanjeevi2005/Nostra__E-commerce',
    demo: 'https://sanjeevi2005.github.io/Nostra__E-commerce/',
    emoji: '🛍️',
    gradient: 'linear-gradient(135deg, #2C1A0E 0%, #4A2C14 50%, #3D1F10 100%)',
    accentColor: '#FB923C',
  },
  {
    number: '03',
    category: 'Coming Soon',
    title: 'Bus Nav 2.0',
    subtitle: 'AI-Powered Transit Intelligence',
    description:
      'Integrating AI-driven predictive analytics into the Bus Nav ecosystem — enabling route optimization, ETAs via ML models, and smart transit intelligence.',
    challenge: 'Merging real-time geolocation with machine learning to deliver predictive transit insights.',
    solution: 'Planned: ML model integration for ETA prediction, smart route optimization, and intelligent transit suggestions.',
    tags: ['React Native', 'ML Models', 'Node.js', 'AI/ML'],
    status: 'IN PROGRESS',
    statusColor: '#8B5CF6',
    github: 'https://github.com/sanjeevi2005',
    demo: '#',
    emoji: '🤖',
    gradient: 'linear-gradient(135deg, #1A1025 0%, #2D1B4E 50%, #1A0E33 100%)',
    accentColor: '#A78BFA',
  },
]

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)

  // ── 3D Tilt handler ──
  const handleTiltMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5

    gsap.to(card, {
      rotateX: -y * 12,
      rotateY: x * 12,
      transformPerspective: 900,
      ease: 'power2.out',
      duration: 0.35,
    })

    // Shift the inner highlight
    const highlight = card.querySelector<HTMLElement>('.card-highlight')
    if (highlight) {
      gsap.to(highlight, {
        x: x * 30,
        y: y * 30,
        duration: 0.35,
      })
    }
  }

  const handleTiltLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
      ease: 'power3.out',
    })
    const highlight = e.currentTarget.querySelector<HTMLElement>('.card-highlight')
    if (highlight) {
      gsap.to(highlight, { x: 0, y: 0, duration: 0.5 })
    }
  }

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    const wrapper = wrapperRef.current
    if (!section || !track || !wrapper) return

    const getScrollAmount = () => {
      const trackWidth = track.scrollWidth
      const viewportWidth = window.innerWidth
      return -(trackWidth - viewportWidth + 80) 
    }

    const ctx = gsap.context(() => {
      // ── 1. Heading entrance (Now safely inside context) ──
      if (headingRef.current) {
        gsap.from(headingRef.current.children, {
          opacity: 0,
          y: 40,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        })
      }

      // ── 2. Horizontal scroll pinned animation ──
      gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapper,
          start: 'top top',
          end: () => `+=${Math.abs(getScrollAmount())}`,
          scrub: 1.5,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
    }, sectionRef) // Scoped to sectionRef

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="projects" className="relative">
      {/* Section header (outside the pinned area) */}
      <div className="py-20 section-container">
        <div ref={headingRef}>
          <div className="inline-block mb-4 section-label">Case Studies</div>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2
              className="font-display"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: 600, letterSpacing: '-0.02em' }}
            >
              Project Showcase
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', maxWidth: 320 }}>
              Scroll horizontally to explore each project ↗
            </p>
          </div>
        </div>
      </div>

      {/* ── Pinned horizontal scroll wrapper ── */}
      <div ref={wrapperRef} className="overflow-hidden">
        <div
          ref={trackRef}
          className="flex gap-6 pl-8 pr-24 horizontal-container"
          style={{ paddingTop: '2rem', paddingBottom: '4rem', width: 'max-content' }}
        >
          {PROJECTS.map((project, i) => (
            <div
              key={project.number}
              className="flex-shrink-0 overflow-hidden project-card rounded-3xl"
              style={{
                width: 'clamp(320px, 38vw, 520px)',
                height: '70vh',
                maxHeight: 680,
                background: project.gradient,
                boxShadow: 'var(--shadow-lg)',
                border: '1px solid rgba(255,255,255,0.06)',
                position: 'relative',
              }}
              onMouseMove={handleTiltMove}
              onMouseLeave={handleTiltLeave}
            >
              {/* Highlight sphere (moves with tilt) */}
              <div
                className="absolute rounded-full pointer-events-none card-highlight"
                style={{
                  width: 300,
                  height: 300,
                  background: `radial-gradient(circle, ${project.accentColor}18 0%, transparent 70%)`,
                  top: '20%',
                  left: '30%',
                  transform: 'translate(-50%, -50%)',
                }}
              />

              {/* Card content */}
              <div className="relative z-10 flex flex-col h-full p-8">
                {/* Top row */}
                <div className="flex items-start justify-between mb-auto">
                  <div>
                    <span
                      className="font-mono text-xs"
                      style={{ color: 'rgba(255,255,255,0.35)', letterSpacing: '0.2em' }}
                    >
                      {project.number}
                    </span>
                    <div className="mt-1 text-xs font-medium" style={{ color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                      {project.category}
                    </div>
                  </div>

                  {/* Status badge */}
                  <div
                    className="flex items-center gap-2 px-3 py-1 rounded-full"
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.1)',
                    }}
                  >
                    <div
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: project.statusColor, boxShadow: `0 0 6px ${project.statusColor}` }}
                    />
                    <span className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.6)' }}>
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Large emoji */}
                <div style={{ fontSize: '3.5rem', lineHeight: 1, marginBottom: '1rem' }}>{project.emoji}</div>

                {/* Title block */}
                <div className="mb-4">
                  <h3
                    className="mb-1 font-display"
                    style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 600, color: '#FDFAF6', lineHeight: 1.1 }}
                  >
                    {project.title}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: project.accentColor, fontWeight: 500 }}>
                    {project.subtitle}
                  </p>
                </div>

                {/* Description */}
                <p
                  style={{
                    fontSize: '0.875rem',
                    color: 'rgba(255,255,255,0.55)',
                    lineHeight: 1.7,
                    marginBottom: '1.25rem',
                  }}
                >
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono rounded-full"
                      style={{
                        fontSize: '0.65rem',
                        padding: '3px 10px',
                        background: 'rgba(255,255,255,0.07)',
                        color: 'rgba(255,255,255,0.6)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action buttons */}
                <div className="flex gap-3">
                  {project.demo !== '#' && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center flex-1 py-3 text-sm font-semibold transition-all rounded-full"
                      style={{
                        background: project.accentColor,
                        color: '#1A1714',
                        textDecoration: 'none',
                      }}
                      onMouseEnter={(e) =>
                        gsap.to(e.currentTarget, { scale: 1.03, duration: 0.2 })
                      }
                      onMouseLeave={(e) =>
                        gsap.to(e.currentTarget, { scale: 1, duration: 0.2 })
                      }
                    >
                      {i === 1 ? 'Live Demo →' : 'View Project →'}
                    </a>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center px-5 py-3 text-sm font-medium transition-all rounded-full"
                    style={{
                      background: 'rgba(255,255,255,0.07)',
                      color: 'rgba(255,255,255,0.7)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      textDecoration: 'none',
                    }}
                    onMouseEnter={(e) =>
                      gsap.to(e.currentTarget, { background: 'rgba(255,255,255,0.12)', duration: 0.2 })
                    }
                    onMouseLeave={(e) =>
                      gsap.to(e.currentTarget, { background: 'rgba(255,255,255,0.07)', duration: 0.2 })
                    }
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
