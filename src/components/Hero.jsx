import { useEffect, useRef } from 'react'
import Spline from '@splinetool/react-spline'

/* ── Floating Particle Canvas ──────────────────────────────── */
function ParticleCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    let W = canvas.width = window.innerWidth
    let H = canvas.height = window.innerHeight

    const resize = () => {
      W = canvas.width = window.innerWidth
      H = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', resize)

    const count = 55
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.4 + 0.2,
      dx: (Math.random() - 0.5) * 0.35,
      dy: (Math.random() - 0.5) * 0.35,
      alpha: Math.random() * 0.45 + 0.05,
      pulse: Math.random() * Math.PI * 2,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      const now = Date.now() * 0.001
      particles.forEach(p => {
        p.x += p.dx
        p.y += p.dy
        if (p.x < -5) p.x = W + 5
        if (p.x > W + 5) p.x = -5
        if (p.y < -5) p.y = H + 5
        if (p.y > H + 5) p.y = -5
        const alpha = p.alpha * (0.6 + 0.4 * Math.sin(now + p.pulse))
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,69,0,${alpha})`
        ctx.fill()
      })
      animId = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 1,
        pointerEvents: 'none',
        opacity: 0.6,
      }}
    />
  )
}

/* ── Hero ───────────────────────────────────────────────────── */
export default function Hero() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="hero">
      {/* SPLINE 3D SCENE */}
      <div className="hero-spline">
        <Spline
          scene="https://prod.spline.design/JlFP9mFGLXy7NpMe/scene.splinecode"
          style={{ width: '100%', height: '100%', background: 'transparent' }}
        />
      </div>

      {/* Particles */}
      <ParticleCanvas />

      {/* Atmospheric layers */}
      <div className="hero-vignette" />
      <div className="hero-bottom-fade" />

      {/* Text content */}
      <div className="hero-content">
        <div className="hero-eyebrow-wrap">
          <span className="hero-eyebrow">Portfolio · 2026</span>
          <span className="hero-eyebrow-line" />
        </div>

        <h1 className="hero-name">
          <span className="hero-name-line hero-name-line-1">Deepak</span>
          <br />
          <span className="hero-name-line hero-name-line-2 accent">Mishra</span>
        </h1>

        <p className="hero-tagline">
          Crafting <strong>High-End Video Edits</strong> &amp; Cinematic Stories.
        </p>

        <div className="hero-cta">
          <button
            className="btn-scroll"
            onClick={scrollToContact}
            id="hero-contact-btn"
            aria-label="Go to contact form"
          >
            <span className="btn-scroll-icon" aria-hidden="true">
              <span /><span /><span />
            </span>
            Contact Me
          </button>

          <a
            href="#showcase"
            className="btn-scroll-ghost"
            aria-label="View work"
          >
            View Work
            <svg width="14" height="14" fill="none" viewBox="0 0 14 14">
              <path d="M7 2v10M2 7l5 5 5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Scroll progress line */}
      <div className="hero-scroll-hint">
        <span className="hero-scroll-text">Scroll</span>
        <div className="hero-scroll-line" />
      </div>
    </section>
  )
}
