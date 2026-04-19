import { useEffect, useRef } from 'react'
import Hero from './components/Hero'
import Showcase from './components/Showcase'
import About from './components/About'
import Testimonials from './components/Testimonials'
import Inquiry from './components/Inquiry'

/* ── Custom Cursor ────────────────────────────────────────── */
function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let mx = -100, my = -100
    let rx = -100, ry = -100
    let animId

    const move = (e) => {
      mx = e.clientX
      my = e.clientY
    }

    const loop = () => {
      rx += (mx - rx) * 0.14
      ry += (my - ry) * 0.14
      dot.style.transform = `translate(${mx}px, ${my}px)`
      ring.style.transform = `translate(${rx}px, ${ry}px)`
      animId = requestAnimationFrame(loop)
    }

    const onEnterLink = () => ring.classList.add('cursor-hover')
    const onLeaveLink = () => ring.classList.remove('cursor-hover')

    window.addEventListener('mousemove', move)
    document.querySelectorAll('a, button, [role="slider"]').forEach(el => {
      el.addEventListener('mouseenter', onEnterLink)
      el.addEventListener('mouseleave', onLeaveLink)
    })
    loop()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', move)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}

/* ── Scroll-aware nav ─────────────────────────────────────── */
function Nav() {
  useEffect(() => {
    const nav = document.querySelector('.nav')
    const onScroll = () => {
      if (window.scrollY > 60) nav.classList.add('scrolled')
      else nav.classList.remove('scrolled')
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className="nav" role="navigation" aria-label="Main navigation">
      <a href="#hero" className="nav-logo" aria-label="Deepak Mishra home">
        <img
          src="/image/Logo2.png"
          alt="Deepak Mishra Logo"
          className="nav-logo-img"
        />
      </a>
      <ul className="nav-links">
        {[
          { href: '#showcase',    label: 'Work' },
          { href: '#about',       label: 'About' },
          { href: '#testimonials',label: 'Clients' },
          { href: '#contact',     label: 'Contact' },
        ].map(link => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/* ── Scroll progress bar ──────────────────────────────────── */
function ScrollProgress() {
  useEffect(() => {
    const bar = document.getElementById('scroll-progress-bar')
    if (!bar) return
    const onScroll = () => {
      const scrollTop = window.scrollY
      const docH = document.documentElement.scrollHeight - window.innerHeight
      bar.style.width = `${(scrollTop / docH) * 100}%`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="scroll-progress-track">
      <div id="scroll-progress-bar" className="scroll-progress-bar" />
    </div>
  )
}

/* ── Intersection observer for .reveal elements ───────────── */
function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.08 }
    )
    // Observe both existing and future elements
    const observe = () => {
      document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    }
    observe()
    // Small delay to catch late-mounted elements
    const t = setTimeout(observe, 500)
    return () => {
      clearTimeout(t)
      observer.disconnect()
    }
  }, [])
}

/* ── Section counter labels ───────────────────────────────── */
function SectionIndex({ number, label }) {
  return (
    <div className="section-index">
      <span className="section-index-num">{number}</span>
      <span className="section-index-label">{label}</span>
    </div>
  )
}

/* ── Footer ──────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="footer footer--minimal">
      <p className="footer-copy">
        © {new Date().getFullYear()} <strong>Deepak Mishra</strong>. All rights reserved.
      </p>
    </footer>
  )
}

/* ── App ──────────────────────────────────────────────────── */
export default function App() {
  useReveal()

  return (
    <>
      {/* Grain overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* Ambient background orb */}
      <div className="ambient-orb" aria-hidden="true" />

      {/* Custom cursor (desktop only) */}
      <CustomCursor />

      {/* Scroll progress */}
      <ScrollProgress />

      <Nav />

      <main>
        {/* Section 1: Hero */}
        <Hero />

        {/* Section 2: Showcase */}
        <div className="section-divider" />
        <Showcase />

        {/* Section 3: About */}
        <div className="section-divider" />
        <About />

        {/* Section 4: Testimonials */}
        <div className="section-divider" />
        <Testimonials />

        {/* Section 5: Inquiry */}
        <div className="section-divider" />
        <Inquiry />
      </main>

      <Footer />
    </>
  )
}
