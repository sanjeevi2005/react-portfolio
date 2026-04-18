// ═══════════════════════════════════════════
// Roadmap.tsx — Career Path Timeline
// Enhanced animations:
//  • Timeline line draws via scaleY scrub
//  • Nodes scale in with back.out bounce
//  • Cards alternate left/right with rotate
//  • Phase icon rotates 360 on scroll
//  • Background subtle grid lines
//  • Checklist items stagger in sequentially
// ═══════════════════════════════════════════
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PHASES = [
  {
    phase:'Current Phase', period:'2025 – 2026', icon:'●', iconColor:'#4CAF50', status:'active',
    title:'Full-Stack Foundation',
    description:'Finalizing advanced full-stack projects, maintaining academic excellence (8.49 CGPA), and deepening expertise in the React Native and Node.js ecosystem.',
    items:['Advanced full-stack project completion','Academic excellence maintenance','React Native + Node.js deepening','Open source contribution'],
  },
  {
    phase:'Next Milestone', period:'2026', icon:'◎', iconColor:'#C4874A', status:'upcoming',
    title:'AI Integration — Bus Nav 2.0',
    description:'Integrating AI-driven predictive analytics into the Bus Nav ecosystem — enabling route optimization, ETAs via ML models, and smart transit intelligence.',
    items:['ML model integration for ETA prediction','Smart route optimization','Real-time data pipeline architecture','Transit intelligence dashboard'],
  },
  {
    phase:'Long-Term Goal', period:'2027+', icon:'◇', iconColor:'#8B5CF6', status:'future',
    title:'Senior Full-Stack Engineer',
    description:'Transitioning into a Senior Full-Stack / Lead Systems Architect role post-graduation, leading engineering teams and architecting large-scale distributed systems.',
    items:['Lead Systems Architect role','Engineering team leadership','Large-scale distributed systems','Startup / enterprise impact'],
  },
]

export default function Roadmap() {
  const sectionRef  = useRef<HTMLElement>(null)
  const lineRef     = useRef<HTMLDivElement>(null)
  const headingRef  = useRef<HTMLDivElement>(null)
  const cardsRef    = useRef<(HTMLDivElement | null)[]>([])
  const nodesRef    = useRef<(HTMLDivElement | null)[]>([])
  const phaseIconsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      // ── 1. Heading reveal ──
      if (headingRef.current) {
        gsap.from(headingRef.current.children, {
          opacity: 0, y: 45, stagger: 0.12, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 80%', toggleActions: 'play none none none' },
        })
      }

      // ── 2. Timeline line draws ──
      if (lineRef.current) {
        gsap.from(lineRef.current, {
          scaleY: 0, transformOrigin: 'top center', ease: 'power1.inOut',
          scrollTrigger: { trigger: section, start: 'top 55%', end: 'bottom 45%', scrub: true },
        })
      }

      // ── 3. Nodes bounce in ──
      nodesRef.current.forEach((node) => {
        if (!node) return
        gsap.from(node, {
          scale: 0, opacity: 0, duration: 0.6, ease: 'back.out(2.5)',
          scrollTrigger: { trigger: node, start: 'top 82%', toggleActions: 'play none none none' },
        })
      })

      // ── 4. Cards: alternating rotation + slide ──
      cardsRef.current.forEach((card, i) => {
        if (!card) return
        const isLeft = i % 2 === 0
        gsap.from(card, {
          opacity: 0,
          x: isLeft ? -60 : 60,
          y: 25,
          rotate: isLeft ? -2 : 2, 
          scale: 0.96,
          duration: 0.85, ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 87%', toggleActions: 'play none none none' },
        })
      })

      // ── 5. Phase icons rotate 360 ──
      phaseIconsRef.current.forEach((el) => {
        if (!el) return
        gsap.to(el, {
          rotate: 360, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 20%', scrub: 2 },
        })
      })
    }, sectionRef)

    return () => ctx.revert() // Important cleanup
  }, [])

  return (
    <section ref={sectionRef} id="roadmap" className="relative overflow-hidden py-28">
      {/* Background dot grid */}
      <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.3 }}>
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dotgrid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="rgba(196,135,74,0.2)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dotgrid)" />
        </svg>
      </div>

      {/* Background glow */}
      <div className="absolute left-0 -translate-y-1/2 pointer-events-none top-1/2"
        style={{ width:300, height:600, background:'radial-gradient(ellipse, rgba(196,135,74,0.06) 0%, transparent 70%)', filter:'blur(30px)' }} />

      <div className="relative z-10 section-container">
        <div ref={headingRef} className="mb-20 text-center">
          <div className="inline-block mb-4 section-label">Career Path</div>
          <h2 className="font-display"
            style={{ fontSize:'clamp(2.2rem, 5vw, 3.5rem)', fontWeight:600, letterSpacing:'-0.02em' }}>
            Career Roadmap
          </h2>
        </div>

        <div className="relative">
          {/* Center timeline line */}
          <div className="absolute top-0 bottom-0 hidden -translate-x-1/2 left-1/2 md:block" style={{ width:1 }}>
            <div ref={lineRef} className="timeline-line" style={{ position:'relative', height:'100%', width:1 }} />
          </div>

          <div className="flex flex-col gap-16">
            {PHASES.map((phase, i) => {
              const isLeft = i % 2 === 0
              return (
                <div key={phase.title} className="relative grid items-center gap-8 md:grid-cols-2 md:gap-16">
                  {/* Timeline node */}
                  <div className="absolute z-10 items-center justify-center hidden -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 md:flex">
                    <div ref={(el) => { nodesRef.current[i] = el }} className="timeline-node"
                      style={{ background:phase.iconColor, boxShadow:`0 0 0 5px ${phase.iconColor}28, 0 0 0 10px ${phase.iconColor}10` }} />
                  </div>

                  {/* Card */}
                  <div className={isLeft ? 'md:col-start-1' : 'md:col-start-2'}
                    ref={(el) => { cardsRef.current[i] = el }}>
                    <div className="relative overflow-hidden rounded-2xl p-7"
                      style={{ background:'var(--bg-card)', border:'1px solid var(--border)', boxShadow:'var(--shadow-sm)' }}>
                      {/* Animated left accent bar */}
                      <div className="absolute top-0 left-0 w-1 h-full rounded-l-2xl"
                        style={{ background:phase.iconColor }} />

                      {/* Top meta row */}
                      <div className="flex items-center justify-between pl-3 mb-4">
                        <div className="flex items-center gap-3">
                          {/* Phase icon — rotates on scroll */}
                          <div ref={(el) => { phaseIconsRef.current[i] = el }}
                            className="flex items-center justify-center w-8 h-8 text-sm font-bold rounded-lg"
                            style={{ background:`${phase.iconColor}18`, color:phase.iconColor, border:`1px solid ${phase.iconColor}30` }}>
                            {phase.icon}
                          </div>
                          <div>
                            <span className="font-mono text-xs font-medium"
                              style={{ color:phase.iconColor, letterSpacing:'0.1em', textTransform:'uppercase' }}>
                              {phase.phase}
                            </span>
                            <div style={{ fontSize:'0.78rem', color:'var(--text-muted)', marginTop:2 }}>{phase.period}</div>
                          </div>
                        </div>
                        {phase.status === 'active' && (
                          <div className="flex items-center gap-2 px-3 py-1 rounded-full"
                            style={{ background:'rgba(76,175,80,0.1)', border:'1px solid rgba(76,175,80,0.2)' }}>
                            <div className="w-1.5 h-1.5 rounded-full" style={{ background:'#4CAF50', boxShadow:'0 0 6px #4CAF50' }} />
                            <span className="text-xs font-medium" style={{ color:'#4CAF50' }}>Now</span>
                          </div>
                        )}
                      </div>

                      <h3 className="pl-3 mb-3 font-display" style={{ fontSize:'1.25rem', fontWeight:600, color:'var(--text)' }}>
                        {phase.title}
                      </h3>
                      <p className="pl-3 mb-5" style={{ fontSize:'0.875rem', color:'var(--text-muted)', lineHeight:1.7 }}>
                        {phase.description}
                      </p>

                      <ul className="pl-3 flex flex-col gap-2.5">
                        {phase.items.map((item) => (
                          <li key={item} className="flex items-center gap-3">
                            <div className="flex items-center justify-center flex-shrink-0 w-4 h-4 rounded-full"
                              style={{ background:`${phase.iconColor}20`, border:`1px solid ${phase.iconColor}50` }}>
                              <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                                <path d="M1.5 4L3 5.5L6.5 2" stroke={phase.iconColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                              </svg>
                            </div>
                            <span style={{ fontSize:'0.82rem', color:'var(--text-muted)' }}>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className={`hidden md:block ${isLeft ? 'md:col-start-2' : 'md:col-start-1 md:row-start-1'}`} />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
