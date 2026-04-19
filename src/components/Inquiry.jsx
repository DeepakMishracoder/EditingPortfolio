import { useState } from 'react'

const PROJECT_TYPES = [
  { value: '',            label: 'Select Project Type' },
  { value: 'reel',        label: 'Reel' },
  { value: 'saas-promo',  label: 'SaaS Promo' },
  { value: 'brand-film',  label: 'Brand Film' },
  { value: 'short-film',  label: 'Short Film' },
  { value: 'custom',      label: 'Custom' },
]

const INSTAGRAM_URL = 'https://www.instagram.com/im_deepak0312/'
const RECIPIENT_EMAIL = 'deepakmishra88102@gmail.com'

export default function Inquiry() {
  const [form, setForm] = useState({ name: '', email: '', type: '', message: '' })
  const [status, setStatus] = useState('idle') // 'idle' | 'loading' | 'success' | 'error'

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: form.name || 'Anonymous',
          email: form.email,
          _subject: `Portfolio Inquiry — ${form.type || 'General'} — ${form.name}`,
          message: `Project Type: ${form.type || 'Not specified'}\n\n${form.message}`,
          _captcha: 'false',
          _template: 'table',
        }),
      })

      if (res.ok) {
        setStatus('success')
        setTimeout(() => {
          setStatus('idle')
          setForm({ name: '', email: '', type: '', message: '' })
        }, 4000)
      } else {
        setStatus('error')
        setTimeout(() => setStatus('idle'), 3000)
      }
    } catch {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  return (
    <section id="contact">
      <div className="inquiry">
        {/* LEFT COLUMN */}
        <div className="inquiry-left reveal">
          <div>
            <span className="section-label">Work With Me</span>
            <h2 className="inquiry-headline">
              THE<br />
              <span className="accent">VAULT</span>
            </h2>
          </div>

          <p className="inquiry-sub">
            Have a video that needs to be elevated? Let's talk about your vision,
            your timeline, and how we can engineer something memorable together.
          </p>

          <div className="inquiry-detail">
            {[
              'Response within 24 hours',
              'Free 30-min discovery call',
              'Detailed proposal provided',
              'Flexible collaboration models',
            ].map(item => (
              <div className="inquiry-detail-item" key={item}>
                <div className="inquiry-detail-dot" />
                {item}
              </div>
            ))}
          </div>

          {/* Instagram CTA */}
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inquiry-instagram"
            id="inquiry-instagram-link"
            aria-label="Follow Deepak Mishra on Instagram"
          >
            <svg
              className="inquiry-instagram-icon"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
            </svg>
            <span>@deepakmishra_.</span>
            <svg className="inquiry-instagram-arrow" width="14" height="14" fill="none" viewBox="0 0 14 14">
              <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </a>
        </div>

        {/* RIGHT COLUMN — FORM */}
        <form
          className="inquiry-form reveal reveal-delay-2"
          onSubmit={handleSubmit}
          id="contact-form"
          noValidate
        >
          {/* Name + Email row */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="inquiry-name">Name</label>
              <input
                id="inquiry-name"
                name="name"
                type="text"
                className="form-input"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
                autoComplete="name"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="inquiry-email">
                Email <span className="required">*</span>
              </label>
              <input
                id="inquiry-email"
                name="email"
                type="email"
                className="form-input"
                placeholder="your@email.com"
                value={form.email}
                onChange={handleChange}
                required
                autoComplete="email"
              />
            </div>
          </div>

          {/* Project Type */}
          <div className="form-group">
            <label className="form-label" htmlFor="inquiry-type">Project Type</label>
            <select
              id="inquiry-type"
              name="type"
              className="form-select"
              value={form.type}
              onChange={handleChange}
            >
              {PROJECT_TYPES.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          {/* Message */}
          <div className="form-group">
            <label className="form-label" htmlFor="inquiry-message">Message</label>
            <textarea
              id="inquiry-message"
              name="message"
              className="form-textarea"
              placeholder="Tell me about your project, timeline, and what you're looking to achieve..."
              value={form.message}
              onChange={handleChange}
            />
          </div>

          {/* Submit */}
          <button
            id="inquiry-submit"
            type="submit"
            className={`btn-submit ${status === 'success' ? 'success' : status === 'error' ? 'error' : ''}`}
            disabled={status === 'loading' || status === 'success'}
            aria-live="polite"
          >
            {status === 'idle' && (
              <>
                <span className="btn-text">Send Inquiry</span>
                <svg className="btn-submit-arrow" width="16" height="16" fill="none" viewBox="0 0 16 16">
                  <path d="M2 8h12M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </>
            )}
            {status === 'loading' && (
              <>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ animation: 'spin-slow 0.8s linear infinite' }}>
                  <circle cx="8" cy="8" r="6" stroke="rgba(255,255,255,0.3)" strokeWidth="2"/>
                  <path d="M8 2a6 6 0 016 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                <span className="btn-text">Sending...</span>
              </>
            )}
            {status === 'success' && (
              <>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <polyline points="2,8 6,12 14,4" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                <span className="btn-text">Talk Soon! ✂️</span>
              </>
            )}
            {status === 'error' && (
              <>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M8 5v4M8 11v1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                <span className="btn-text">Try Again</span>
              </>
            )}
          </button>

          <p className="form-email-note">
            Form submits directly to <strong>{RECIPIENT_EMAIL}</strong>
          </p>
        </form>
      </div>
    </section>
  )
}
