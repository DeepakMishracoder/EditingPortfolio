import { useState } from 'react'

export default function About() {
  const [photoLoaded, setPhotoLoaded] = useState(true)
  const skills = [
    { category: 'Editing & NLE', items: ['DaVinci Resolve', 'Premiere Pro', 'Final Cut Pro', 'Multicam Editing'] },
    { category: 'Visual Effects', items: ['After Effects', 'Color Grading', 'VFX Compositing', 'Sound Design'] },
    { category: 'AI & Code', items: ['Python Automation', 'AI/ML Pipeline', 'Prompt Engineering', 'Custom Scripts'] },
    { category: 'Design', items: ['Motion Design', 'Brand Identity', 'Spline 3D', 'Typography'] },
  ]

  return (
    <section id="about">
      <div className="about">

        {/* LEFT — Editorial Photo / Logo */}
        <div className="about-image-card reveal">
          {photoLoaded ? (
            <img
              src="/image/Logo2.png"
              alt="Deepak Mishra — Video Editor"
              className="about-photo about-photo--logo"
              onError={() => setPhotoLoaded(false)}
            />
          ) : (
            <div className="about-photo-missing">
              <div className="about-img-grid-bg" />
              <span className="about-photo-missing-text">
                Drop <strong>Logo2.png</strong><br />in the /image folder
              </span>
            </div>
          )}
          <div className="about-photo-overlay" />
          <div className="about-photo-badge">
            <span className="about-photo-badge-label">Based in India</span>
            <span className="about-photo-badge-dot" />
            <span className="about-photo-badge-label">Available Worldwide</span>
          </div>
        </div>

        {/* RIGHT — Editorial Content */}
        <div className="about-content">

          {/* Headline */}
          <h2 className="about-headline reveal">
            The Technical<br />
            <span className="thin">Story</span><span className="accent">teller.</span>
          </h2>

          {/* Bio */}
          <div className="about-body reveal reveal-delay-1">
            <p>
              Currently pursuing a <strong>B.Tech in Computer Science Engineering</strong>{' '}
              with a specialisation in{' '}
              <strong style={{ color: 'var(--accent)' }}>Artificial Intelligence &amp; Machine Learning</strong>,
              Deepak operates at the precise intersection of code and creative editing.
            </p>
            <p>
              Every cut is intentional. Every colour grade, deliberate. By building{' '}
              <strong>custom automation scripts</strong> for post-production pipelines
              and fusing data-driven thinking with editorial instinct, the work
              that emerges is as rigorous as it is beautiful.
            </p>
          </div>

          {/* Stats */}
          <div className="about-stats reveal reveal-delay-2">
            <div className="stat-item">
              <span className="stat-num">1K<span>+</span></span>
              <span className="stat-label">Videos Edited</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">7<span>+</span></span>
              <span className="stat-label">Years Editing</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">80<span>M+</span></span>
              <span className="stat-label">Views Generated</span>
            </div>
          </div>

          {/* ── Glassmorphism Skills Section ── */}
          <div className="about-skills reveal reveal-delay-3">
            <p className="about-skills-label">Technical Arsenal</p>
            <div className="skills-glass-grid">
              {skills.map(({ category, items }) => (
                <div className="skills-glass-card" key={category}>
                  <span className="skills-glass-category">{category}</span>
                  <ul className="skills-glass-list">
                    {items.map(item => (
                      <li key={item}>
                        <span className="skill-pill">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
