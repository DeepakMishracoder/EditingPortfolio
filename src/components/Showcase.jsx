import { useRef, useState, useEffect } from 'react'

/* ─── Custom Video Controls (16:9 showreel) ─────────────── */
function VideoPlayer({ src, label }) {
  const videoRef = useRef(null)
  const progressRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [muted, setMuted] = useState(true)
  const [currentTime, setCurrentTime] = useState('0:00')
  const [duration, setDuration] = useState('0:00')

  // Fix: React's `muted` prop is known to not work reliably — set via ref
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true
    }
  }, [])

  const fmt = (s) => {
    const m = Math.floor(s / 60)
    const sec = Math.floor(s % 60).toString().padStart(2, '0')
    return `${m}:${sec}`
  }

  const togglePlay = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      v.play().then(() => setPlaying(true)).catch(() => {})
    } else {
      v.pause()
      setPlaying(false)
    }
  }

  const toggleMute = () => {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
  }

  const onTimeUpdate = () => {
    const v = videoRef.current
    if (!v || isNaN(v.duration)) return
    setProgress((v.currentTime / v.duration) * 100 || 0)
    setCurrentTime(fmt(v.currentTime))
  }

  const onLoadedMetadata = () => {
    const v = videoRef.current
    if (!v) return
    setDuration(fmt(v.duration))
  }

  const seekTo = (e) => {
    const v = videoRef.current
    const bar = progressRef.current
    if (!v || !bar) return
    const rect = bar.getBoundingClientRect()
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    v.currentTime = ratio * v.duration
  }

  return (
    <div className="showreel-wrap">
      <video
        ref={videoRef}
        src={src}
        loop
        playsInline
        preload="metadata"
        onTimeUpdate={onTimeUpdate}
        onLoadedMetadata={onLoadedMetadata}
        onEnded={() => setPlaying(false)}
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
      />

      {/* Click overlay */}
      <div
        className="showreel-overlay"
        onClick={togglePlay}
        style={playing ? { background: 'transparent' } : undefined}
      >
        {!playing && (
          <div className="play-btn">
            <svg width="18" height="20" viewBox="0 0 18 20" fill="none">
              <path d="M1 1l16 9L1 19V1z" fill="#fff" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="video-controls">
        <button className="vc-btn" onClick={togglePlay} aria-label={playing ? 'Pause' : 'Play'}>
          {playing
            ? <svg width="14" height="14" fill="#fff" viewBox="0 0 14 14"><rect x="1" y="1" width="4" height="12" rx="1"/><rect x="9" y="1" width="4" height="12" rx="1"/></svg>
            : <svg width="14" height="14" fill="#fff" viewBox="0 0 14 14"><path d="M2 1l11 6L2 13V1z"/></svg>
          }
        </button>

        <div className="progress-bar" ref={progressRef} onClick={seekTo} role="slider" aria-label="Seek">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
          <div className="progress-thumb" style={{ left: `calc(${progress}% - 4px)`, right: 'auto' }} />
        </div>

        <span className="vc-time">{currentTime} / {duration}</span>

        <button className="vc-btn" onClick={toggleMute} aria-label={muted ? 'Unmute' : 'Mute'}>
          {muted
            ? <svg width="16" height="14" fill="none" stroke="#fff" strokeWidth="1.5" viewBox="0 0 16 14"><path d="M1 5h3l4-3v12l-4-3H1V5z"/><line x1="11" y1="5" x2="15" y2="9"/><line x1="15" y1="5" x2="11" y2="9"/></svg>
            : <svg width="16" height="14" fill="none" stroke="#fff" strokeWidth="1.5" viewBox="0 0 16 14"><path d="M1 5h3l4-3v12l-4-3H1V5z"/><path d="M11 3s2 1.5 2 4-2 4-2 4"/></svg>
          }
        </button>
      </div>
    </div>
  )
}

/* ─── Bento Card (click-to-play-pause) ──────────────────── */
function BentoCard({ src, label, title, index }) {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  // Fix: set muted via ref
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true
    }
  }, [])

  const togglePlay = (e) => {
    e.stopPropagation()
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      v.play().then(() => setPlaying(true)).catch(() => {})
    } else {
      v.pause()
      setPlaying(false)
    }
  }

  const handleMouseEnter = () => {
    const v = videoRef.current
    if (!v || playing) return
    v.play().catch(() => {})
  }

  const handleMouseLeave = () => {
    const v = videoRef.current
    if (!v || playing) return
    v.pause()
    v.currentTime = 0
  }

  return (
    <div
      className="bento-card reveal"
      style={{ transitionDelay: `${index * 0.08}s` }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <video
        ref={videoRef}
        src={src}
        loop
        playsInline
        preload="metadata"
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
      />

      {/* Overlay */}
      <div className="bento-card-overlay" onClick={togglePlay}>
        <span className="bento-card-label">{label}</span>
        <div className="bento-card-footer">
          <span className="bento-card-title">{title}</span>
          <button className="bento-play-pill" aria-label={playing ? 'Pause' : 'Play'}>
            {playing
              ? <svg width="10" height="10" fill="#fff" viewBox="0 0 10 10"><rect x="1" y="1" width="3" height="8" rx="0.5"/><rect x="6" y="1" width="3" height="8" rx="0.5"/></svg>
              : <svg width="10" height="10" fill="#fff" viewBox="0 0 10 10"><path d="M1 1l8 4L1 9V1z"/></svg>
            }
          </button>
        </div>
      </div>

      {/* Cinematic shadow */}
      <div className="bento-cinematic-shadow" />
    </div>
  )
}

/* ─── Showcase Section ──────────────────────────────────── */
const BENTO_ITEMS = [
  { src: '/Videos/PotraitReel1.mp4', label: 'Portrait Reel',  title: 'Reel 01' },
  { src: '/Videos/PotraitReel2.mp4', label: 'Portrait Reel',  title: 'Reel 02' },
  { src: '/Videos/PotraitReel3.mp4', label: 'Portrait Reel',  title: 'Reel 03' },
  { src: '/Videos/PotraitReel4.mp4', label: 'Portrait Reel',  title: 'Reel 04' },
  { src: '/Videos/PotraitReel5.mp4', label: 'Portrait Reel',  title: 'Reel 05' },
]

export default function Showcase() {
  return (
    <section className="showcase" id="showcase">
      <div className="section-header">
        <div>
          <span className="section-label">Selected Work</span>
          <h2 className="section-title">
            Master<br /><span className="thin">Showreel</span>
          </h2>
        </div>
        <p className="section-meta reveal">
          A curated cut of edited work spanning brand films, reels, SaaS promos, and narrative shorts.
        </p>
      </div>

      {/* Main 16:9 showreel */}
      <div className="reveal">
        <VideoPlayer src="/Videos/LandScapeVideoShowReel.mp4" label="Master Showreel" />
      </div>

      {/* Portrait Bento Grid */}
      <div className="bento-container">
        <p className="bento-label reveal">Portrait Reels — 9:16</p>
        <div className="bento-grid">
          {BENTO_ITEMS.map((item, i) => (
            <BentoCard key={i} index={i} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}
