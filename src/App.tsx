// ═══════════════════════════════════════════
// App.tsx — Root application shell
// Assembles all sections in order.
// GSAP ScrollTrigger is registered globally here.
// Cursor and ScrollProgress are always mounted.
// ═══════════════════════════════════════════
import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Components
import Cursor from './components/Cursor'
import ScrollProgress from './components/ScrollProgress'
import NavBar from './components/NavBar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Roadmap from './components/Roadmap'
import Contact from './components/Contact'
import Footer from './components/Footer'

// Register GSAP plugins globally
gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useEffect(() => {
    // ── Global GSAP ScrollTrigger config ──
    ScrollTrigger.config({
      // Improve performance by limiting scroll events
      limitCallbacks: true,
      ignoreMobileResize: true,
    })

    // Smooth out ScrollTrigger refresh on resize
    let resizeTimer: ReturnType<typeof setTimeout>
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        ScrollTrigger.refresh()
      }, 200)
    }
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      window.removeEventListener('resize', onResize)
      // Clean up all ScrollTrigger instances on unmount
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <>
      {/* ── Persistent UI layer (above content) ── */}
      <Cursor />
      <ScrollProgress />
      <NavBar />

      {/* ── Page content ── */}
      <main>
        <Hero />
        <About />
        <Projects />
        <Roadmap />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
