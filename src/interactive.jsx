import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'

const A = '/assets/'

export function Preloader() {
  const ref = useRef(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      ref.current.style.display = 'none'
      return undefined
    }

    const ctx = gsap.context(() => {
      gsap.set('.preloader-word', { color: '#c7c7c7' })
      gsap.set(['.site-header', '.hero-bottom'], { opacity: 0, y: -14 })
      gsap.set('.hero-word', { opacity: 0, yPercent: -34 })
      gsap.timeline({ defaults: { ease: 'power3.inOut' } })
        .to('.preloader-word', { color: '#111', duration: 0.28, stagger: 0.17 }, 0.12)
        .to(ref.current, { yPercent: 100, duration: 0.82 }, 0.9)
        .to('.hero-word', { opacity: 1, yPercent: 0, duration: 0.9 }, 0.88)
        .to(['.site-header', '.hero-bottom'], { opacity: 1, y: 0, duration: 0.55, stagger: 0.05 }, 1.18)
        .set(ref.current, { display: 'none' })
    })
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref} className="preloader" aria-label="Loading REJOUICE">
      <p><span className="preloader-word">Tomorrow's</span>{' '}<span className="preloader-word">Brands,</span>{' '}<span className="preloader-word">Today.™</span></p>
    </div>
  )
}

export function ArrowLink({ href, children, className = '', ...props }) {
  return (
    <a href={href} className={`arrow-link ${className}`} {...props}>
      <span className="arrow-leading" aria-hidden="true">↗</span>
      <span className="arrow-content">{children}</span>
      <span className="arrow-trailing" aria-hidden="true">↗</span>
    </a>
  )
}

export function FloatingCursor({ mode }) {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return undefined
    const xTo = gsap.quickTo(ref.current, 'x', { duration: 0.32, ease: 'power3.out' })
    const yTo = gsap.quickTo(ref.current, 'y', { duration: 0.32, ease: 'power3.out' })
    const move = (event) => { xTo(event.clientX + 12); yTo(event.clientY) }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return (
    <div ref={ref} className={`floating-cursor ${mode !== 'hidden' ? 'is-visible' : ''} is-${mode}`} aria-hidden="true">
      <span className="cursor-icon">{mode === 'close' ? '×' : '▶'}</span>
      <span>{mode === 'close' ? 'Close Reel' : 'Play Reel'}</span>
    </div>
  )
}

export function ShowreelModal({ open, onClose, onCursor }) {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(true)
  const [muted, setMuted] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!open) return undefined
    const video = videoRef.current
    document.body.classList.add('reel-locked')
    video.currentTime = 0
    video.muted = muted
    video.play().then(() => setPlaying(true)).catch(() => { video.muted = true; setMuted(true); video.play().catch(() => {}) })
    const closeOnEscape = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      video.pause()
      document.body.classList.remove('reel-locked')
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [open, onClose])

  const togglePlayback = () => {
    const video = videoRef.current
    if (video.paused) { video.play(); setPlaying(true) }
    else { video.pause(); setPlaying(false) }
  }

  const toggleSound = () => {
    const next = !muted
    videoRef.current.muted = next
    setMuted(next)
  }

  const seek = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
    videoRef.current.currentTime = ratio * videoRef.current.duration
  }

  return (
    <div
      className={`showreel-modal ${open ? 'is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Full showreel"
      aria-hidden={!open}
      inert={!open}
      onPointerEnter={() => onCursor('close')}
      onPointerLeave={() => onCursor('hidden')}
      onClick={onClose}
    >
      <video
        ref={videoRef}
        src={`${A}videos/reel-full.mp4`}
        playsInline
        preload="metadata"
        onTimeUpdate={(event) => setProgress(event.currentTarget.duration ? event.currentTarget.currentTime / event.currentTarget.duration : 0)}
        onEnded={() => setPlaying(false)}
      />
      <div className="reel-controls" onClick={(event) => event.stopPropagation()} onPointerEnter={() => onCursor('hidden')} onPointerLeave={() => onCursor('close')}>
        <button onClick={togglePlayback} aria-label={playing ? 'Pause showreel' : 'Play showreel'}>{playing ? <Pause /> : <Play />}</button>
        <button className="reel-progress" onClick={seek} aria-label="Seek showreel"><span style={{ transform: `scaleX(${progress})` }} /></button>
        <button onClick={toggleSound} aria-label={muted ? 'Unmute showreel' : 'Mute showreel'}>{muted ? <VolumeX /> : <Volume2 />}</button>
      </div>
    </div>
  )
}

export function HoverVideoTile({ src, previewSrc, label, title, className = '' }) {
  const previewRef = useRef(null)

  const movePreview = (event) => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    const preview = previewRef.current
    const x = event.clientX - rect.left - preview.offsetWidth / 2
    const y = event.clientY - rect.top - preview.offsetHeight / 2
    if (!preview._xTo) {
      preview._xTo = gsap.quickTo(preview, 'x', { duration: 0.52, ease: 'power3.out' })
      preview._yTo = gsap.quickTo(preview, 'y', { duration: 0.52, ease: 'power3.out' })
    }
    preview._xTo(x)
    preview._yTo(y)
  }

  return (
    <a className={`work-tile ${className}`} href="#work" aria-label={title} onClick={(event) => event.preventDefault()} onPointerMove={movePreview}>
      <video className="autoplay-media tile-background" src={`${A}videos/${src}`} muted playsInline loop autoPlay preload="metadata" />
      <span className="work-logo">{label}</span>
      <div ref={previewRef} className="hover-preview" aria-hidden="true">
        <span className="hover-title">{title}</span>
        <video className="autoplay-media" src={`${A}videos/${previewSrc || src}`} muted playsInline loop autoPlay preload="metadata" />
      </div>
    </a>
  )
}

const split = (text) => [...text].map((char, index) => <span key={`${char}-${index}`} style={{ '--i': index }}>{char === ' ' ? '\u00a0' : char}</span>)

export function KineticContactLink() {
  return (
    <a className="kinetic-link" href="#about" aria-label="Get to know us — About Us">
      <span className="kinetic-line kinetic-primary">{split('Get to know us')}</span>
      <span className="kinetic-line kinetic-secondary">{split('About Us')}</span>
    </a>
  )
}
