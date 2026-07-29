import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'

const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, '')
const A = `${BASE_PATH}/assets/`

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
  const dialogRef = useRef(null)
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
    const focusTimer = window.setTimeout(() => dialogRef.current?.querySelector('button')?.focus({ preventScroll: true }), 80)
    const closeOnEscape = (event) => event.key === 'Escape' && onClose()
    const trapFocus = (event) => {
      if (event.key !== 'Tab') return
      const controls = [...dialogRef.current.querySelectorAll('button')]
      const first = controls[0]
      const last = controls.at(-1)
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', closeOnEscape)
    window.addEventListener('keydown', trapFocus)
    return () => {
      video.pause()
      window.clearTimeout(focusTimer)
      document.body.classList.remove('reel-locked')
      window.removeEventListener('keydown', closeOnEscape)
      window.removeEventListener('keydown', trapFocus)
      document.querySelector('.showreel-label')?.focus({ preventScroll: true })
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
      ref={dialogRef}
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

export function HoverMediaTile({ image, preview, label, title, href, className = '' }) {
  const previewRef = useRef(null)
  const videoRef = useRef(null)
  const frameRef = useRef(0)
  const point = useRef({ x: 0, y: 0, tx: 0, ty: 0 })

  useEffect(() => () => window.cancelAnimationFrame(frameRef.current), [])

  const animate = () => {
    const state = point.current
    state.x += (state.tx - state.x) * 0.16
    state.y += (state.ty - state.y) * 0.16
    if (previewRef.current) previewRef.current.style.transform = `translate3d(${state.x}px, ${state.y}px, 0)`
    if (Math.abs(state.tx - state.x) + Math.abs(state.ty - state.y) > 0.2) frameRef.current = window.requestAnimationFrame(animate)
  }

  const movePreview = (event) => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    const preview = previewRef.current
    point.current.tx = event.clientX - rect.left - preview.offsetWidth / 2
    point.current.ty = event.clientY - rect.top - preview.offsetHeight / 2
    window.cancelAnimationFrame(frameRef.current)
    frameRef.current = window.requestAnimationFrame(animate)
  }

  const enter = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const previewBox = previewRef.current.getBoundingClientRect()
    const x = event.clientX - rect.left - previewBox.width / 2
    const y = event.clientY - rect.top - previewBox.height / 2
    point.current = { x, y, tx: x, ty: y }
    previewRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
    videoRef.current?.play().catch(() => {})
  }

  const leave = () => videoRef.current?.pause()

  return (
    <a className={`work-tile ${className}`} href={href} aria-label={title} onPointerEnter={enter} onPointerLeave={leave} onPointerMove={movePreview}>
      <img className="tile-background" src={`${A}images/${image}`} alt="" />
      <span className="work-logo">{label}</span>
      <div ref={previewRef} className="hover-preview" aria-hidden="true">
        <span className="hover-title">{title}</span>
        <video ref={videoRef} src={`${A}videos/${preview}`} muted playsInline loop preload="metadata" />
      </div>
    </a>
  )
}

const split = (text) => [...text].map((char, index) => <span key={`${char}-${index}`} style={{ '--i': index }}>{char === ' ' ? '\u00a0' : char}</span>)

export function KineticContactLink() {
  return (
    <a className="kinetic-link" href={`${BASE_PATH}/about`} aria-label="Get to know us — About Us">
      <span className="kinetic-line kinetic-primary">{split('Get to know us')}</span>
      <span className="kinetic-line kinetic-secondary">{split('About Us')}</span>
    </a>
  )
}
