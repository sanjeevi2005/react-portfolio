// ═══════════════════════════════════════════
// Contact.tsx — Let's Build Together
// ═══════════════════════════════════════════
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { SVGProps } from "react";

gsap.registerPlugin(ScrollTrigger)

// ─── SVG ICON COMPONENTS ───
function GithubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 496 512">
      <path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"/>
    </svg>
  )
}

function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
      <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"/>
    </svg>
  )
}

const SOCIAL_LINKS = [
  { icon: <GithubIcon className="w-5 h-5 fill-current" />, label:'GitHub', handle:'github.com/Sanjeevi', href:'https://github.com/sanjeevi2005', color:'#333' },
  { icon: <LinkedInIcon className="w-5 h-5 fill-current" />, label:'LinkedIn', handle:'linkedin.com/in/sanjeevi-s', href:'https://www.linkedin.com/in/sanjeevi-s-77a3a4338', color:'#0A66C2' },
]
export default function Contact() {
  const sectionRef  = useRef<HTMLElement>(null)
  const heading1Ref = useRef<HTMLSpanElement>(null)
  const heading2Ref = useRef<HTMLSpanElement>(null)
  const badgeRef    = useRef<HTMLDivElement>(null)
  const subRef      = useRef<HTMLParagraphElement>(null)
  const formRef     = useRef<HTMLFormElement>(null)
  const socialsRef  = useRef<HTMLDivElement>(null)

  const [formState, setFormState] = useState({ name:'', email:'', subject:'', message:'' })
  const [status, setStatus]       = useState<'idle'|'sending'|'sent'>('idle')

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      // ── 1. Heading lines slide ──
      if (heading1Ref.current) {
        gsap.from(heading1Ref.current, {
          x: -80, opacity: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 78%', toggleActions: 'play none none none' },
        })
      }
      if (heading2Ref.current) {
        gsap.from(heading2Ref.current, {
          x: 80, opacity: 0, duration: 0.9, ease: 'power3.out', delay: 0.1,
          scrollTrigger: { trigger: section, start: 'top 78%', toggleActions: 'play none none none' },
        })
      }

      // ── 2. Badge + subtext fade up ──
      gsap.from([badgeRef.current, subRef.current], {
        opacity: 0, y: 25, stagger: 0.1, duration: 0.7, ease: 'power2.out', delay: 0.2,
        scrollTrigger: { trigger: section, start: 'top 78%', toggleActions: 'play none none none' },
      })

      // ── 3. Form fields cascade in ──
      if (formRef.current) {
        gsap.from(Array.from(formRef.current.children), {
          opacity: 0, y: 35, scale: 0.96,
          stagger: { each: 0.1, ease: 'power1.in' },
          duration: 0.65, ease: 'power3.out',
          scrollTrigger: { trigger: formRef.current, start: 'top 85%', toggleActions: 'play none none none' },
        })
      }

      // ── 4. Social links fan in (FIXED: Using fromTo to force opacity to 1) ──
      if (socialsRef.current) {
        gsap.fromTo(socialsRef.current.children,
          { opacity: 0, x: 40, rotate: 3 },
          {
            opacity: 1, 
            x: 0, 
            rotate: 0,
            stagger: 0.12, 
            duration: 0.65, 
            ease: 'power3.out',
            scrollTrigger: { trigger: socialsRef.current, start: 'top 90%', toggleActions: 'play none none none' },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert() 
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>) => {
    setFormState(s => ({ ...s, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')

    // Ripple on button
    const btn = (e.currentTarget as HTMLFormElement).querySelector<HTMLElement>('.submit-btn')
    if (btn) gsap.timeline().to(btn, { scale: 0.95, duration: 0.12 }).to(btn, { scale: 1, duration: 0.4, ease: 'elastic.out(1, 0.5)' })

    await new Promise(r => setTimeout(r, 1400))
    setStatus('sent')
  }

  const handleSocialHover = (e: React.MouseEvent<HTMLAnchorElement>, enter: boolean) => {
    const el = e.currentTarget
    const icon = el.querySelector<HTMLElement>('.social-icon-box')
    gsap.to(el, { x: enter ? 8 : 0, duration: 0.28, ease: 'power2.out' })
    if (icon) gsap.to(icon, {
      background: enter ? 'rgba(196,135,74,0.2)' : 'rgba(196,135,74,0.1)',
      scale: enter ? 1.1 : 1, duration: 0.25,
    })
  }

  const handleBtnHover = (e: React.MouseEvent<HTMLButtonElement>, enter: boolean) => {
    gsap.to(e.currentTarget, { scale: enter ? 1.03 : 1, duration: 0.25, ease: 'power2.out' })
  }

  return (
    <section ref={sectionRef} id="contact" className="relative overflow-hidden py-28">
      {/* Scrolling dashes background */}
      <div className="absolute inset-x-0 overflow-hidden -translate-y-1/2 pointer-events-none top-1/2" style={{ opacity:0.05 }}>
        <div style={{ whiteSpace:'nowrap', animation:'ticker 60s linear infinite' }}>
          {'— SANJEEVI S. — SYSTEMS ARCHITECT — FULL STACK ENGINEER — '.repeat(6)}
        </div>
      </div>

      {/* Corner glow */}
      <div className="absolute bottom-0 right-0 pointer-events-none"
        style={{ width:500, height:500, background:'radial-gradient(ellipse at bottom right, rgba(196,135,74,0.08) 0%, transparent 60%)', filter:'blur(40px)' }} />
      <div className="absolute top-0 left-0 pointer-events-none"
        style={{ width:300, height:300, background:'radial-gradient(ellipse at top left, rgba(196,135,74,0.05) 0%, transparent 60%)', filter:'blur(30px)' }} />

      <div className="relative z-10 section-container">
        <div className="grid items-start gap-16 lg:grid-cols-2">

          {/* Left column */}
          <div>
            <div className="inline-block mb-4 section-label">Contact</div>
            <h2 className="mb-6 font-display"
              style={{ fontSize:'clamp(2.5rem, 6vw, 4rem)', fontWeight:600, letterSpacing:'-0.02em', lineHeight:1.1 }}>
              <span ref={heading1Ref} style={{ display:'block' }}>Let's Build</span>
              <span ref={heading2Ref} style={{ display:'block', fontStyle:'italic' }}>Together.</span>
            </h2>

            <p ref={subRef} style={{ fontSize:'1rem', color:'var(--text-muted)', lineHeight:1.75, maxWidth:400, marginBottom:'2rem' }}>
              Open for high-impact internships, collaborative tech projects, and engineering
              challenges that push boundaries.
            </p>

            <div ref={badgeRef} className="inline-flex items-center gap-3 rounded-full px-5 py-2.5 mb-8"
              style={{ background:'rgba(76,175,80,0.08)', border:'1px solid rgba(76,175,80,0.2)' }}>
              <div className="w-2 h-2 rounded-full" style={{ background:'#4CAF50', boxShadow:'0 0 0 3px rgba(76,175,80,0.2)', animation:'blob-float 2s ease-in-out infinite' }} />
              <span style={{ fontSize:'0.82rem', color:'#4CAF50', fontWeight:500 }}>
                Available for Internships &amp; Collabs
              </span>
            </div>

            <div ref={socialsRef} className="flex flex-col gap-4">
              {SOCIAL_LINKS.map(({ icon, label, handle, href }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer"
                  className="flex items-center gap-4 p-4 transition-all duration-300 group rounded-2xl"
                  style={{ background:'var(--bg-card)', border:'1px solid var(--border)', textDecoration:'none' }}
                  onMouseEnter={(e) => handleSocialHover(e, true)}
                  onMouseLeave={(e) => handleSocialHover(e, false)}>
                  <div className="flex items-center justify-center flex-shrink-0 w-10 h-10 text-base font-bold transition-all social-icon-box rounded-xl"
                    style={{ background:'rgba(196,135,74,0.1)', color:'var(--accent)' }}>
                    {icon}
                  </div>
                  <div>
                    <div style={{ fontSize:'0.75rem', color:'var(--text-muted)', marginBottom:2 }}>{label}</div>
                    <div style={{ fontSize:'0.9rem', color:'var(--text)', fontWeight:500 }}>{handle}</div>
                  </div>
                  <div className="ml-auto transition-transform group-hover:translate-x-1" style={{ color:'var(--text-muted)', opacity:0.5 }}>→</div>
                </a>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className="p-8 rounded-3xl" style={{ background:'var(--bg-card)', border:'1px solid var(--border)', boxShadow:'var(--shadow-md)' }}>
            {status === 'sent' ? (
              <div className="flex flex-col items-center justify-center gap-5 py-12 text-center">
                <div className="flex items-center justify-center w-16 h-16 text-2xl rounded-full"
                  style={{ background:'rgba(76,175,80,0.1)', border:'2px solid rgba(76,175,80,0.3)', animation:'blob-float 2s ease-in-out infinite' }}>
                  ✓
                </div>
                <h3 className="text-2xl font-semibold font-display" style={{ color:'var(--text)' }}>Message Sent!</h3>
                <p style={{ color:'var(--text-muted)', fontSize:'0.9rem' }}>Thank you! I'll get back to you soon.</p>
                <button onClick={() => { setStatus('idle'); setFormState({ name:'', email:'', subject:'', message:'' }) }}
                  style={{ color:'var(--accent)', fontSize:'0.88rem', fontWeight:500, textDecoration:'underline' }}>
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h3 className="mb-6 text-xl font-semibold font-display" style={{ color:'var(--text)' }}>Send Message</h3>
                <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="floating-input-wrapper">
                    <input type="text" name="name" className="floating-input" placeholder=" " value={formState.name} onChange={handleChange} required />
                    <label className="floating-label">Your Name</label>
                  </div>
                  <div className="floating-input-wrapper">
                    <input type="email" name="email" className="floating-input" placeholder=" " value={formState.email} onChange={handleChange} required />
                    <label className="floating-label">Email Address</label>
                  </div>
                  <div className="floating-input-wrapper">
                    <input type="text" name="subject" className="floating-input" placeholder=" " value={formState.subject} onChange={handleChange} required />
                    <label className="floating-label">Subject</label>
                  </div>
                  <div className="floating-input-wrapper">
                    <textarea name="message" className="floating-input floating-textarea" placeholder=" " value={formState.message} onChange={handleChange} required />
                    <label className="floating-label" style={{ top:'1.25rem', transform:'none' }}>Your Message</label>
                  </div>
                  <button type="submit" disabled={status === 'sending'}
                    className="py-4 mt-2 text-sm font-semibold text-white transition-all submit-btn magnetic-btn rounded-2xl"
                    style={{ background: status === 'sending' ? 'var(--text-muted)' : 'var(--charcoal)', border:'none', cursor: status === 'sending' ? 'not-allowed' : 'pointer' }}
                    onMouseEnter={(e) => status !== 'sending' && handleBtnHover(e, true)}
                    onMouseLeave={(e) => handleBtnHover(e, false)}>
                    <span>{status === 'sending' ? 'Sending...' : 'Send Message →'}</span>
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}