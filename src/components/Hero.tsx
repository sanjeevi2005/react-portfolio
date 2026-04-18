// ═══════════════════════════════════════════
// Hero.tsx — Full-viewport hero section
// ═══════════════════════════════════════════
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from '../../assets/images/photo.png'
import CV from '../../assets/CV/Sanjeevi.s-resume.pdf'

gsap.registerPlugin(ScrollTrigger)

const TICKER_ITEMS = [
  'React Native', 'Node.js', 'Express.js', 'SQL', 'JavaScript ES6+',
  'Expo', 'Tailwind CSS', 'Google Maps API', 'Git', 'HTML5', 'CSS3', 'REST APIs',
  'React Native', 'Node.js', 'Express.js', 'SQL', 'JavaScript ES6+',
  'Expo', 'Tailwind CSS', 'Google Maps API', 'Git', 'HTML5', 'CSS3', 'REST APIs',
]

const PARTICLES = [
  { x:'8%',  y:'15%', size:5, delay:0,   dur:7,  opacity:0.35 },
  { x:'90%', y:'20%', size:3, delay:1.2, dur:9,  opacity:0.25 },
  { x:'78%', y:'70%', size:6, delay:0.5, dur:11, opacity:0.2  },
  { x:'18%', y:'82%', size:4, delay:2,   dur:8,  opacity:0.3  },
  { x:'55%', y:'8%',  size:3, delay:1.5, dur:10, opacity:0.22 },
  { x:'38%', y:'92%', size:4, delay:0.8, dur:7,  opacity:0.28 },
  { x:'96%', y:'50%', size:5, delay:3,   dur:12, opacity:0.18 },
  { x:'3%',  y:'48%', size:3, delay:2.5, dur:9,  opacity:0.32 },
  { x:'62%', y:'38%', size:4, delay:1.8, dur:14, opacity:0.15 },
]

function splitToChars(el: HTMLElement) {
  const text = el.textContent || ''
  el.innerHTML = ''
  const chars: HTMLSpanElement[] = []
  text.split('').forEach((char) => {
    const span = document.createElement('span')
    span.textContent = char === ' ' ? '\u00A0' : char
    span.style.display = 'inline-block'
    span.style.transformOrigin = 'bottom center'
    el.appendChild(span)
    chars.push(span)
  })
  return chars
}

function animateCount(el: HTMLElement, target: number, suffix = '', decimals = 0) {
  const obj = { val: 0 }
  gsap.to(obj, {
    val: target,
    duration: 2,
    ease: 'power2.out',
    delay: 0.3,
    onUpdate: () => { el.textContent = obj.val.toFixed(decimals) + suffix },
  })
}

export default function Hero() {
  const sectionRef   = useRef<HTMLElement>(null)
  const headingRef   = useRef<HTMLHeadingElement>(null)
  const subRef       = useRef<HTMLParagraphElement>(null)
  const taglineRef   = useRef<HTMLParagraphElement>(null)
  const imageWrapRef = useRef<HTMLDivElement>(null)
  const ctaRef       = useRef<HTMLDivElement>(null)
  const statsRef     = useRef<HTMLDivElement>(null)
  const leftColRef   = useRef<HTMLDivElement>(null)
  const blob1Ref     = useRef<HTMLDivElement>(null)
  const blob2Ref     = useRef<HTMLDivElement>(null)
  const blob3Ref     = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const heading   = headingRef.current
    const sub       = subRef.current
    const tagline   = taglineRef.current
    const imageWrap = imageWrapRef.current
    const cta       = ctaRef.current
    const stats     = statsRef.current
    const leftCol   = leftColRef.current

    const ctx = gsap.context(() => {
      
      // ── 1. SPLIT TEXT + ENTRY TIMELINE ──
      const chars = heading ? splitToChars(heading) : []
      const entryTl = gsap.timeline({ delay: 0.15 })

      if (leftCol) entryTl.from(leftCol, { x: -80, opacity: 0, duration: 1, ease: 'power3.out' }, 0)

      if (chars.length) {
        entryTl.from(chars, {
          opacity: 0, y: 70, rotateX: -90,
          transformPerspective: 800,
          stagger: 0.032, duration: 0.75, ease: 'power3.out',
        }, 0.1)
      }

      if (sub) entryTl.from(sub, { opacity: 0, y: 25, duration: 0.65, ease: 'power3.out' }, '-=0.35')
      if (tagline) entryTl.from(tagline, { opacity: 0, y: 20, duration: 0.55, ease: 'power2.out' }, '-=0.25')
      if (cta) entryTl.from(Array.from(cta.children), { opacity: 0, y: 18, stagger: 0.1, duration: 0.5, ease: 'power2.out' }, '-=0.25')
      if (stats) entryTl.from(Array.from(stats.children), { opacity: 0, y: 16, stagger: 0.08, duration: 0.45, ease: 'power2.out' }, '-=0.15')
      if (imageWrap) entryTl.from(imageWrap, { x: 100, opacity: 0, duration: 1.1, ease: 'power3.out' }, 0.05)

      // ── 2. STAT COUNT-UP ──
      if (stats) {
        stats.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
          animateCount(el,
            parseFloat(el.dataset.count || '0'),
            el.dataset.suffix || '',
            parseInt(el.dataset.decimals || '0')
          )
        })
      }

      // ── 3. THREE-LAYER PARALLAX BLOBS ──
      const b1 = blob1Ref.current
      const b2 = blob2Ref.current
      const b3 = blob3Ref.current
      const st = { trigger: section, start: 'top top', end: 'bottom top', scrub: true }
      if (b1) gsap.to(b1, { y: -160, x: 40,  ease: 'none', scrollTrigger: { ...st, scrub: 1 } })
      if (b2) gsap.to(b2, { y: -80,  x: -25, ease: 'none', scrollTrigger: { ...st, scrub: 2 } })
      if (b3) gsap.to(b3, { y: -40,  x: 15,  ease: 'none', scrollTrigger: { ...st, scrub: 4 } })

      // ── 4. HEADING PARALLAX ──
      if (heading) {
        gsap.to(heading, {
          y: -60, ease: 'none',
          scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: 1.2 },
        })
      }

    }, sectionRef) 

    return () => ctx.revert() 
  }, [])

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex flex-col justify-center min-h-screen overflow-hidden"
      style={{ paddingTop: '80px' }}
    >
      {/* Floating particles */}
      {PARTICLES.map((p, i) => (
        <div key={i} className="absolute rounded-full pointer-events-none"
          style={{
            left: p.x, top: p.y, width: p.size, height: p.size,
            background: 'var(--accent)', opacity: p.opacity,
            animationName: i % 2 === 0 ? 'blob-float' : 'blob-float-2',
            animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s`,
            animationTimingFunction: 'ease-in-out', animationIterationCount: 'infinite',
          }}
        />
      ))}

      {/* 3-layer parallax blobs */}
      <div ref={blob1Ref} className="absolute pointer-events-none blob"
        style={{ width:580, height:580, background:'radial-gradient(circle, rgba(196,135,74,0.13) 0%, rgba(196,135,74,0.04) 55%, transparent 80%)', top:'-8%', right:'-12%' }} />
      <div ref={blob2Ref} className="absolute pointer-events-none blob-2"
        style={{ width:480, height:480, background:'radial-gradient(circle, rgba(196,135,74,0.09) 0%, transparent 70%)', bottom:'8%', left:'-8%' }} />
      <div ref={blob3Ref} className="absolute pointer-events-none blob"
        style={{ width:700, height:700, background:'radial-gradient(circle, rgba(196,135,74,0.05) 0%, transparent 65%)', top:'20%', left:'25%' }} />

      {/* Main grid */}
      <div className="relative z-10 grid items-center gap-12 py-20 section-container lg:grid-cols-2 lg:gap-20">

        {/* Left column */}
        <div ref={leftColRef} className="flex flex-col gap-6">
          <div className="flex items-center gap-3 w-fit">
            <div className="w-2 h-2 rounded-full"
              style={{ background:'#4CAF50', boxShadow:'0 0 0 5px rgba(76,175,80,0.18)' }} />
            <span className="section-label" style={{ color:'var(--text-muted)', fontSize:'0.72rem', letterSpacing:'0.18em' }}>
              Available for Opportunities
            </span>
          </div>

          <div>
            <h1 ref={headingRef} className="font-display"
              style={{ fontSize:'clamp(3rem, 7vw, 6rem)', fontWeight:600, lineHeight:1.08, color:'var(--text)', letterSpacing:'-0.02em' }}>
              Sanjeevi S.
            </h1>
            <p ref={subRef} className="mt-3 italic font-display"
              style={{ fontSize:'clamp(1.1rem, 2.5vw, 1.6rem)', color:'var(--accent)', fontWeight:400 }}>
              Systems Architect &amp; Full-Stack Engineer
            </p>
          </div>

          <p ref={taglineRef} style={{ fontSize:'1rem', color:'var(--text-muted)', lineHeight:1.7, maxWidth:460 }}>
            B.E. Computer Science Engineering at{' '}
            <span style={{ color:'var(--text)', fontWeight:500 }}>Mahendra Engineering College</span>
            {' '}(2023–2027). Building apps that bridge physical and digital worlds.
          </p>

          <div ref={ctaRef} className="flex flex-wrap gap-4 mt-2">
            <button onClick={() => scrollTo('projects')}
              className="magnetic-btn px-7 py-3.5 rounded-full text-sm font-semibold text-white transition-all"
              style={{ background:'var(--charcoal)', border:'1px solid var(--charcoal)' }}>
              <span>View Projects →</span>
            </button>
            <button onClick={() => scrollTo('contact')}
              className="magnetic-btn px-7 py-3.5 rounded-full text-sm font-semibold border border-[var(--accent)] text-[var(--accent)] hover:text-white transition-all">
              <span>Get in Touch</span>
            </button>
            <a href={CV}
              target="_blank" rel="noreferrer"
              className="px-7 py-3.5 rounded-full text-sm font-medium border hover:text-[var(--text)] transition-colors"
              style={{ borderColor:'var(--border)', color:'var(--text-muted)' }}>
              Download CV ↗
            </a>
          </div>

          <div ref={statsRef} className="flex flex-wrap gap-6 pt-4 mt-2 border-t" style={{ borderColor:'var(--border)' }}>
            {[
              { count:8.49, suffix:'',  decimals:2, label:'CGPA'         },
              { count:2,    suffix:'+', decimals:0, label:'Live Projects' },
              { count:6,    suffix:'+', decimals:0, label:'Tech Stacks'   },
              { count:2027, suffix:'',  decimals:0, label:'Graduation'    },
            ].map(({ count, suffix, decimals, label }) => (
              <div key={label} className="flex flex-col">
                <span className="font-display"
                  data-count={count} data-suffix={suffix} data-decimals={decimals}
                  style={{ fontSize:'1.8rem', fontWeight:600, color:'var(--text)', lineHeight:1.1 }}>
                  {count}{suffix}
                </span>
                <span style={{ fontSize:'0.75rem', color:'var(--text-muted)', letterSpacing:'0.08em', marginTop:'2px' }}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right column — Image card only (Code block removed) */}
        <div ref={imageWrapRef} className="relative flex justify-center lg:justify-end">
          <div className="relative" style={{ maxWidth:440, width:'100%' }}>

            {/* Main Image Card */}
            <div className="relative z-10 mx-auto" style={{ maxWidth:380 }}>
              <div className="relative overflow-hidden rounded-3xl"
                style={{ background:'var(--bg-card)', boxShadow:'var(--shadow-lg)', border:'1px solid var(--border)', aspectRatio:'4/5' }}>
                <img
                  src={Image}
                  alt="Sanjeevi S." className="object-cover w-full h-full" loading="eager"
                  onError={(e) => {
                    const t = e.target as HTMLImageElement; t.style.display='none'
                    const p = t.parentElement
                    if (p) {
                      p.style.background='linear-gradient(135deg,#E4DFD5 0%,rgba(196,135,74,0.15) 100%)'
                      p.innerHTML=`<div style="display:flex;align-items:center;justify-content:center;height:100%;font-family:'Playfair Display',serif;font-size:6rem;color:#C4874A;opacity:0.25">S</div>`
                    }
                  }}
                />
                <div className="absolute inset-x-0 bottom-0"
                  style={{ height:'35%', background:'linear-gradient(transparent, rgba(44,40,37,0.12))' }} />
              </div>

              {/* CGPA badge */}
              <div className="absolute flex flex-col items-center justify-center glass -bottom-5 -right-5 rounded-2xl"
                style={{ width:92, height:92, boxShadow:'var(--shadow-md)', zIndex:20 }}>
                <span className="text-2xl font-semibold font-display" style={{ color:'var(--accent)', lineHeight:1 }}>8.49</span>
                <span style={{ fontSize:'0.63rem', color:'var(--text-muted)', letterSpacing:'0.1em', marginTop:3 }}>CGPA</span>
              </div>

              {/* Open to work pill */}
              <div className="absolute -top-3 -right-3 flex items-center gap-2 rounded-full px-3 py-1.5 z-20"
                style={{ background:'var(--cream)', border:'1px solid var(--border)', boxShadow:'var(--shadow-sm)' }}>
                <div className="w-1.5 h-1.5 rounded-full" style={{ background:'#4CAF50', boxShadow:'0 0 6px #4CAF50' }} />
                <span className="font-mono" style={{ fontSize:'0.6rem', color:'var(--text-muted)', letterSpacing:'0.1em' }}>OPEN TO WORK</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ticker belt */}
      <div className="relative z-10 py-5 mt-6 overflow-hidden"
        style={{ borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)' }}>
        <div className="ticker-track">
          {TICKER_ITEMS.map((item, i) => (
            <span key={i} className="inline-flex items-center gap-3 px-6"
              style={{ fontSize:'0.78rem', color:'var(--text-muted)', letterSpacing:'0.12em', textTransform:'uppercase' }}>
              <span style={{ color:'var(--accent)', opacity:0.5 }}>◆</span>{item}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute z-10 flex flex-col items-center gap-2 -translate-x-1/2 bottom-6 left-1/2"
        style={{ animation:'blob-float 2.5s ease-in-out infinite' }}>
        <span style={{ fontSize:'0.63rem', color:'var(--text-muted)', letterSpacing:'0.18em', textTransform:'uppercase' }}>Scroll</span>
        <div className="w-px h-10" style={{ background:'linear-gradient(180deg, var(--accent), transparent)' }} />
      </div>
    </section>
  )
}