// About.tsx — Skills & Competencies
// ═══════════════════════════════════════════
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const COMPETENCIES = [
  { icon:'📱', title:'Mobile & Frontend',   desc:'Engineering responsive, performance-first mobile apps with fluid gesture handling and native-feel UIs.',         tags:['React Native','Expo','Tailwind','Mobile-First'] },
  { icon:'⚙️', title:'Backend & Architecture',desc:'Building scalable server-side systems and RESTful API ecosystems with Node.js and Express.',                     tags:['Node.js','Express.js','REST APIs','JSON'] },
  { icon:'🗄️', title:'Database Engineering',  desc:'Designing normalized relational schemas focused on data integrity and query efficiency.',                          tags:['SQL','Schema Design','Normalization','Relational DB'] },
  { icon:'🌐', title:'Web Engineering',       desc:'Crafting performant, semantic, accessible web UIs with the modern core web stack.',                                tags:['JavaScript ES6+','HTML5','CSS3','Responsive'] },
  { icon:'🗺️', title:'API Ecosystem',        desc:'Integrating third-party APIs including geolocation services to bridge physical and digital worlds.',               tags:['Google Maps API','Geolocation','RESTful','Rate Limiting'] },
  { icon:'🔧', title:'Dev Tools & Workflow',  desc:'Maintaining clean codebases with version control best practices and collaborative development.',                  tags:['Git','GitHub','VS Code','Clean Code'] },
]

const SKILLS = [
  { label:'Mobile Development', value:95 },
  { label:'Frontend / UI Design', value:92 },
  { label:'JavaScript / ES6+', value:90 },
  { label:'Node.js / Express', value:85 },
  { label:'SQL / Databases', value:82 },
  { label:'Version Control (Git)', value:95 },
]

export default function About() {
  const sectionRef  = useRef<HTMLElement>(null)
  const labelRef    = useRef<HTMLDivElement>(null)
  const headingRef  = useRef<HTMLHeadingElement>(null)
  const cardsRef    = useRef<HTMLDivElement>(null)
  const barsRef     = useRef<HTMLDivElement>(null)
  const darkCardRef = useRef<HTMLDivElement>(null)
  const barsTitleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      // ── 1. Header reveal ──
      gsap.from([labelRef.current, headingRef.current], {
        opacity: 0, y: 45, stagger: 0.13, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 78%', toggleActions: 'play none none none' },
      })

      // ── 2. Cards wave entrance ──
      if (cardsRef.current) {
        const cards = Array.from(cardsRef.current.children) as HTMLElement[]
        cards.forEach((card, i) => {
          const yOffset = 40 + (i % 3) * 20   // 40, 60, 80 alternating per row
          gsap.from(card, {
            opacity: 0, y: yOffset, scale: 0.9,
            duration: 0.75, ease: 'power3.out',
            delay: i * 0.08,
            scrollTrigger: { trigger: cardsRef.current, start: 'top 82%', toggleActions: 'play none none none' },
          })
        })
      }

      // ── 3. Skill bars with spring overshoot ──
      if (barsRef.current) {
        barsRef.current.querySelectorAll<HTMLElement>('.skill-bar-fill').forEach((bar, i) => {
          const target = parseFloat(bar.dataset.value || '0') / 100
          gsap.timeline({
            scrollTrigger: { trigger: barsRef.current, start: 'top 87%', toggleActions: 'play none none none' },
          })
          .to(bar, { scaleX: Math.min(target + 0.08, 1), duration: 1.1, ease: 'power2.out', delay: i * 0.1 })
          .to(bar, { scaleX: target, duration: 0.4, ease: 'power1.inOut' }, '-=0.15')
        })
      }

      // ── 4. Bars title area slides from left ──
      if (barsTitleRef.current) {
        gsap.from(barsTitleRef.current, {
          opacity: 0, x: -40, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: barsRef.current, start: 'top 85%', toggleActions: 'play none none none' },
        })
      }

      // ── 5. Dark card slides from right ──
      if (darkCardRef.current) {
        gsap.from(darkCardRef.current, {
          opacity: 0, x: 60, scale: 0.95, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: darkCardRef.current, start: 'top 85%', toggleActions: 'play none none none' },
        })
      }
    }, sectionRef)

    return () => ctx.revert() // Cleanup About animations
  }, [])

  const handleCardEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget
    const icon = card.querySelector<HTMLElement>('.comp-icon')
    gsap.to(card, { y: -10, boxShadow:'var(--shadow-lg)', duration: 0.3, ease: 'power2.out' })
    if (icon) gsap.to(icon, { rotate: 360, duration: 0.6, ease: 'power2.inOut' })
  }
  const handleCardLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget
    const icon = card.querySelector<HTMLElement>('.comp-icon')
    gsap.to(card, { y: 0, boxShadow:'var(--shadow-sm)', duration: 0.4, ease: 'power3.out' })
    if (icon) gsap.to(icon, { rotate: 0, duration: 0.4, ease: 'power2.out' })
  }

  return (
    <section ref={sectionRef} id="skills" className="relative overflow-hidden py-28">
      {/* Background shapes */}
      <div className="absolute rounded-full pointer-events-none -right-24 top-16 opacity-40"
        style={{ width:450, height:450, background:'radial-gradient(circle, var(--bg-deep) 0%, transparent 70%)', filter:'blur(50px)' }} />
      <div className="absolute rounded-full pointer-events-none -left-16 bottom-20 opacity-30"
        style={{ width:300, height:300, background:'radial-gradient(circle, rgba(196,135,74,0.07) 0%, transparent 70%)', filter:'blur(40px)' }} />

      {/* Floating geometric accents */}
      {[
        { top:'12%', left:'4%',  size:40, opacity:0.06, delay:0,   shape:'square'   },
        { top:'60%', left:'94%', size:30, opacity:0.07, delay:1.5, shape:'circle'   },
        { top:'80%', left:'6%',  size:50, opacity:0.05, delay:0.8, shape:'triangle' },
      ].map((s, i) => (
        <div key={i} className="absolute pointer-events-none"
          style={{
            top: s.top, left: s.left, width: s.size, height: s.size,
            opacity: s.opacity,
            border: '2px solid var(--accent)',
            borderRadius: s.shape === 'circle' ? '50%' : s.shape === 'square' ? '4px' : '0',
            animationName: 'blob-float', animationDuration: `${8 + i * 2}s`,
            animationDelay: `${s.delay}s`, animationTimingFunction:'ease-in-out',
            animationIterationCount:'infinite',
            transform: s.shape === 'triangle' ? 'rotate(45deg)' : undefined,
          }}
        />
      ))}

      <div className="relative z-10 section-container">
        {/* Header */}
        <div className="mb-16 text-center">
          <div ref={labelRef} className="inline-block mb-4 section-label">Technical Depth</div>
          <h2 ref={headingRef} className="font-display"
            style={{ fontSize:'clamp(2.2rem, 5vw, 3.5rem)', fontWeight:600, letterSpacing:'-0.02em' }}>
            Deep Competencies
          </h2>
        </div>

        {/* Competency cards */}
        <div ref={cardsRef} className="grid gap-5 mb-20 sm:grid-cols-2 lg:grid-cols-3">
          {COMPETENCIES.map((comp) => (
            <div key={comp.title}
              className="relative flex flex-col gap-4 p-6 overflow-hidden cursor-default rounded-2xl"
              style={{ background:'var(--bg-card)', border:'1px solid var(--border)', boxShadow:'var(--shadow-sm)' }}
              onMouseEnter={handleCardEnter}
              onMouseLeave={handleCardLeave}
            >
              {/* Shimmer overlay (CSS-driven) */}
              <div className="absolute inset-0 pointer-events-none"
                style={{ background:'linear-gradient(105deg, transparent 40%, rgba(196,135,74,0.06) 50%, transparent 60%)', backgroundSize:'200% 100%', transition:'background-position 0.5s' }} />

              <div className="flex items-center justify-center flex-shrink-0 w-12 h-12 text-xl comp-icon rounded-xl"
                style={{ background:'rgba(196,135,74,0.1)', border:'1px solid rgba(196,135,74,0.2)' }}>
                {comp.icon}
              </div>
              <div>
                <h3 className="mb-2 font-display" style={{ fontSize:'1.1rem', fontWeight:600, color:'var(--text)' }}>
                  {comp.title}
                </h3>
                <p style={{ fontSize:'0.875rem', color:'var(--text-muted)', lineHeight:1.65 }}>{comp.desc}</p>
              </div>
              <div className="flex flex-wrap gap-2 pt-2 mt-auto">
                {comp.tags.map((tag) => (
                  <span key={tag} className="font-mono rounded-full"
                    style={{ fontSize:'0.65rem', padding:'3px 10px', background:'rgba(196,135,74,0.08)', color:'var(--accent-dark)', border:'1px solid rgba(196,135,74,0.15)', letterSpacing:'0.04em' }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom two-column layout */}
        <div className="grid items-start gap-16 lg:grid-cols-2">
          {/* Skill bars */}
          <div>
            <div ref={barsTitleRef}>
              <div className="inline-block mb-3 section-label">Proficiency Matrix</div>
              <h3 className="mb-8 font-display" style={{ fontSize:'2rem', fontWeight:600 }}>Skills Breakdown</h3>
            </div>
            <div ref={barsRef} className="flex flex-col gap-5">
              {SKILLS.map(({ label, value }) => (
                <div key={label}>
                  <div className="flex items-center justify-between mb-2">
                    <span style={{ fontSize:'0.9rem', color:'var(--text)', fontWeight:500 }}>{label}</span>
                    <span className="font-mono" style={{ fontSize:'0.78rem', color:'var(--accent)', fontWeight:600 }}>{value}%</span>
                  </div>
                  <div className="w-full overflow-hidden rounded-full" style={{ height:5, background:'var(--bg-deep)' }}>
                    <div className="rounded-full skill-bar-fill" data-value={value} style={{ height:'100%' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dark quote card */}
          <div ref={darkCardRef} className="relative p-8 overflow-hidden rounded-3xl"
            style={{ background:'var(--charcoal)', boxShadow:'var(--shadow-lg)' }}>
            <div className="absolute top-0 right-0 w-40 h-40 rounded-full pointer-events-none"
              style={{ background:'radial-gradient(circle, rgba(196,135,74,0.2) 0%, transparent 70%)', transform:'translate(30%, -30%)' }} />
            {/* Animated corner accent */}
            <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full pointer-events-none"
              style={{ background:'radial-gradient(circle, rgba(196,135,74,0.1) 0%, transparent 70%)', transform:'translate(-30%, 30%)' }} />

            <div className="mb-4 section-label" style={{ color:'var(--accent)' }}>The Sanjeevi Advantage</div>
            <blockquote className="mb-6 font-display"
              style={{ fontSize:'1.25rem', fontWeight:500, color:'#F6F2EC', lineHeight:1.55, fontStyle:'italic' }}>
              "A Computer Science Engineer with a focused 'Build-to-Solve' mindset."
            </blockquote>
            <p style={{ fontSize:'0.88rem', color:'#8A7F74', lineHeight:1.8 }}>
              My expertise lies in the JavaScript ecosystem — building mobile apps that bridge physical
              and digital worlds. Driven by clean code, efficient databases, and the goal of becoming
              a Lead Systems Architect.
            </p>

            {/* Stats mini grid */}
            <div className="grid grid-cols-2 gap-4 pt-6 mt-8" style={{ borderTop:'1px solid rgba(255,255,255,0.06)' }}>
              {[{ v:'8.49',l:'CGPA' },{ v:'2+',l:'Projects' },{ v:'6+',l:'Stacks' },{ v:'2027',l:'Graduation' }].map(({ v, l }) => (
                <div key={l}>
                  <div className="text-2xl font-semibold font-display" style={{ color:'var(--accent)', lineHeight:1 }}>{v}</div>
                  <div style={{ fontSize:'0.72rem', color:'#5C5249', marginTop:4, letterSpacing:'0.06em' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
