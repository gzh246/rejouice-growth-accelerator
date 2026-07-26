import React, { useCallback, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, ArrowDown, Pause, Play } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { ArrowLink, FloatingCursor, HoverVideoTile, KineticContactLink, Preloader, ShowreelModal } from './interactive'
import './styles.css'
import './interactions.css'

gsap.registerPlugin(ScrollTrigger)

const A = '/assets/'

function Header({ onMenu }) {
  return (
    <header className="site-header" aria-label="Primary navigation">
      <a className="brand" href="#top"><span className="brand-growth">The Growth Accelerator</span><span className="brand-logo">REJOUICE</span></a>
      <nav className="desktop-nav" aria-label="Main">
        <a href="#top">Home</a><a href="#work">Work</a><a href="#about">About</a><a href="#services">Services</a><a href="#contact">Contact</a>
      </nav>
      <ArrowLink className="talk desktop-only" href="mailto:hello@rejouice.com">Let's talk</ArrowLink>
      <button className="menu-button mobile-only" onClick={onMenu}>Menu</button>
    </header>
  )
}

function Menu({ open, close }) {
  useEffect(() => {
    document.body.classList.toggle('menu-locked', open)
    const onKey = (event) => event.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => { document.body.classList.remove('menu-locked'); window.removeEventListener('keydown', onKey) }
  }, [open, close])
  if (!open) return null
  return (
    <div className="menu-panel" role="dialog" aria-modal="true" aria-label="Site menu">
      <div className="menu-top"><span>The Growth Accelerator</span><button onClick={close} aria-label="Close menu">Close</button></div>
      <ArrowLink className="menu-talk" href="mailto:hello@rejouice.com">Let's talk</ArrowLink>
      <nav>{['Home','Work','About','Services','Contact'].map((item) => <a key={item} onClick={close} href={`#${item === 'Home' ? 'top' : item.toLowerCase()}`}>{item}</a>)}</nav>
      <div className="menu-meta"><a href="https://instagram.com">Instagram <ArrowUpRight /></a><a href="https://linkedin.com">LinkedIn <ArrowUpRight /></a></div>
    </div>
  )
}

function Hero({ onOpenReel, onCursor }) {
  return (
    <section className="hero-reel" id="top" data-section="hero">
      <div className="hero-stage">
        <div className="hero-intro">
          <div className="hero-word" aria-label="Rejouice">rejouice</div>
          <div className="hero-bottom"><span>Strategy, Design,<br/>Performance.</span><span>Global Creative<br/>&amp; Technology Agency.</span><ArrowDown /></div>
        </div>
        <div className="hero-media">
          <video className="autoplay-media" muted playsInline loop autoPlay preload="metadata" aria-label="REJOUICE showreel preview">
            <source media="(max-width: 767px)" src={`${A}videos/hero-mobile.mp4`} type="video/mp4" />
            <source src={`${A}videos/hero-desktop.mp4`} type="video/mp4" />
          </video>
        </div>
        <button className="showreel-label" onClick={onOpenReel} onPointerEnter={() => onCursor('play')} onPointerLeave={() => onCursor('hidden')}>Showreel</button>
      </div>
    </section>
  )
}

function Highlights() {
  return (
    <section className="featured-works" id="work" data-section="highlights">
      <div className="section-kicker"><span>Highlights</span><ArrowLink href="#about">See the work</ArrowLink></div>
      <div className="work-grid">
        <HoverVideoTile className="work-main" src="highlight-rivian.mp4" label="RIVIAN" title="Case study Rivian" />
        <HoverVideoTile src="highlight-oura.mp4" label="ŌURA" title="Case study Oura Ring" />
        <HoverVideoTile src="highlight-moxion.mp4" label="MOXION" title="Case study Moxion Power" />
      </div>
    </section>
  )
}

const logoFiles = [
  ['Z0cA4ZbqstJ970C3_Rivian_logo_and_wordmark2.svg','Rivian'],
  ['Z0cAzJbqstJ970Cv_Frame1073714686.svg','Oura'],
  ['Z2LneZbqstJ98pKu_Moxion.svg','Moxion'],
  ['Z1r07ZbqstJ98aSL_8VCVCFirm.svg','8VC'],
  ['Z2LlrpbqstJ98pJz_RAPPI.svg','Rappi'],
  ['Z2Lo5ZbqstJ98pLj_HYPERFRAME.svg','Hyperframe'],
  ['Z2HXc5bqstJ98naA_Proof.svg','Proof'],
]

function LogoStrip() {
  return <section className="logo-strip" aria-label="Selected clients" data-section="logos">{logoFiles.map(([file,name]) => <img key={file} src={`${A}logos/${file}`} alt={name} />)}</section>
}

function Glance() {
  const cards = [
    <div className="glance-card black" key="brands"><p><b>60 brands</b><br/>successfully launched since 2013.</p><strong>MOXION</strong></div>,
    <div className="glance-card image" key="industries"><img src={`${A}images/portfolio.avif`} alt="Industrial design object"/><p>Consumer Goods<br/>Transportation<br/>Hospitality</p></div>,
    <div className="glance-card pale" key="awards"><p>70+ industry-<br/>recognized<br/>awards.</p><strong>awwwards.</strong></div>,
    <div className="glance-card image" key="outcomes"><video className="autoplay-media" src={`${A}videos/glance-rivian.mp4`} muted playsInline loop autoPlay preload="metadata"/><p>Driving 150%<br/>LTV:CAC in average</p></div>,
    <div className="glance-card image" key="expertise"><img src={`${A}images/pergola.avif`} alt="Modern architectural terrace"/><p>E-commerce<br/>10+ years of expertise</p></div>,
    <div className="glance-card black" key="model"><p>2 Engagement Models<br/>Classic / Venture</p><strong>2×</strong></div>,
  ]
  return (
    <section className="background-color__wrapper" id="services" data-section="glance">
      <div className="glance-head"><span>Rejouice at a Glance.</span><a href="mailto:hello@rejouice.com">hello@rejouice.com</a></div>
      <div className="glance-viewport"><div className="glance-rail">{cards}</div></div>
      <div className="approach" id="about">
        <h2>Our approach.</h2>
        <div className="approach-grid">
          <p>A simple philosophy:<br/>quality over quantity.</p>
          <p>We partner with five clients a year to deliver unmatched focus, and impact. Every detail is carefully crafted, every decision strategic, and every outcome transformative.</p>
          <p>Performance &amp; emotion.<br/>You need both.</p>
          <p>We craft brands that become category leaders. These brands aren’t built on products alone. Emotional connection and sustainable growth are the two essentials to get there.</p>
        </div>
      </div>
    </section>
  )
}

function Portfolio() {
  return (
    <section className="home-video" data-section="portfolio">
      <video className="autoplay-media" src={`${A}videos/portfolio-loop.mp4`} muted playsInline loop autoPlay preload="metadata" aria-label="Selected portfolio work" />
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer-wrapper" data-section="footer">
      <div className="footer-title">Do it once. Do it right.</div>
      <div className="footer-columns">
        <div><span>New Business:</span><a href="mailto:hello@rejouice.com">hello@rejouice.com</a></div>
        <nav>{['Home','Work','About','Services','Contact'].map(item => <a key={item} href={`#${item === 'Home' ? 'top' : item.toLowerCase()}`}>{item}</a>)}</nav>
        <div><a href="https://instagram.com">Instagram <ArrowUpRight /></a><a href="https://linkedin.com">LinkedIn <ArrowUpRight /></a></div>
        <div><span>San Diego—USA</span><span>Paris—France</span></div>
        <div><span>Terms of use</span><span>©13—26</span></div>
      </div>
      <form className="newsletter" onSubmit={(event) => event.preventDefault()}><label htmlFor="email">Sign up for our newsletter (No spam)</label><div><input id="email" type="email" placeholder="Email"/><button aria-label="Submit email">→</button></div></form>
    </footer>
  )
}

function App() {
  const root = useRef(null)
  const lenisRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [paused, setPaused] = useState(false)
  const [reelOpen, setReelOpen] = useState(false)
  const [cursorMode, setCursorMode] = useState('hidden')
  const reduced = useRef(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const closeReel = useCallback(() => { setReelOpen(false); setCursorMode('hidden') }, [])

  useEffect(() => {
    if (reduced.current || window.matchMedia('(pointer: coarse)').matches) return undefined
    const lenis = new Lenis({ autoRaf: false, duration: 1.08, smoothWheel: true, wheelMultiplier: 0.9 })
    const raf = (time) => lenis.raf(time * 1000)
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(raf)
    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    if (!lenisRef.current) return
    if (menuOpen || reelOpen) lenisRef.current.stop()
    else lenisRef.current.start()
  }, [menuOpen, reelOpen])

  useEffect(() => {
    const media = root.current.querySelectorAll('.autoplay-media')
    media.forEach(video => { if (paused || reduced.current) video.pause(); else video.play().catch(() => {}) })
  }, [paused])

  useEffect(() => {
    if (reduced.current) return undefined
    const ctx = gsap.context(() => {
      gsap.from('.tagline-copy', { yPercent: 30, opacity: 0, scrollTrigger: { trigger: '.tagline', start: 'top 80%', end: 'top 45%', scrub: true } })
      const mm = gsap.matchMedia()
      mm.add('(min-width: 768px)', () => {
        gsap.from('.work-tile', { y: 80, opacity: 0, stagger: 0.12, scrollTrigger: { trigger: '.featured-works', start: 'top 75%', end: 'top 35%', scrub: true } })
        gsap.set('.hero-media', { opacity: 1, scale: 1, clipPath: 'inset(90% 0% 0% 0%)' })
        gsap.timeline({ scrollTrigger: { trigger: '.hero-reel', start: 'top top', end: '+=900', scrub: 0.7 } })
          .to('.hero-intro', { opacity: 0, duration: 0.25 }, 0)
          .to('.hero-media', { clipPath: 'inset(0% 0% 0% 0%)', duration: 1 }, 0)
          .to('.brand-growth', { opacity: 0, duration: 0.15 }, 0)
          .to('.brand-logo', { opacity: 1, duration: 0.15 }, 0.12)
          .to('.showreel-label', { opacity: 1, duration: 0.4 }, 0.5)
        const travel = () => Math.max(0, document.querySelector('.glance-rail').scrollWidth - innerWidth + 40)
        gsap.to('.glance-rail', { x: () => -travel(), ease: 'none', scrollTrigger: { trigger: '.background-color__wrapper', start: 'top top', end: '+=600', scrub: 0.7, invalidateOnRefresh: true } })
        gsap.fromTo('.home-video video', { clipPath: 'inset(10% 16%)', scale: 0.9 }, { clipPath: 'inset(0% 0%)', scale: 1, scrollTrigger: { trigger: '.home-video', start: 'top 90%', end: 'top 25%', scrub: true } })
      })
      mm.add('(max-width: 767px)', () => {
        gsap.set('.hero-media', { opacity: 1, scale: 1, clipPath: 'inset(100% 0% 0% 0%)' })
        gsap.timeline({ scrollTrigger: { trigger: '.hero-reel', start: 'top top', end: '+=900', scrub: 0.6 } })
          .to('.hero-word', { opacity: 0, duration: 0.28 }, 0)
          .to('.hero-media', { clipPath: 'inset(39% 0% 0% 0%)', duration: 0.48 }, 0)
          .to('.showreel-label', { opacity: 1, duration: 0.2 }, 0.22)
          .to('.hero-media', { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.52 }, 0.48)
          .to('.brand-growth', { opacity: 0, duration: 0.15 }, 0.62)
          .to('.brand-logo', { opacity: 1, duration: 0.15 }, 0.7)
          .to('.hero-intro', { opacity: 0, duration: 0.3 }, 0.7)
      })
      return () => mm.revert()
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={root} className="page-home">
      <Preloader />
      <FloatingCursor mode={cursorMode} />
      <ShowreelModal open={reelOpen} onClose={closeReel} onCursor={setCursorMode} />
      <button className="media-toggle" onClick={() => setPaused(value => !value)} aria-label={paused ? 'Play all videos' : 'Pause all videos'}>{paused ? <Play/> : <Pause/>}</button>
      <Menu open={menuOpen} close={() => setMenuOpen(false)} />
      <div className="dark">
        <div className="hero-shell"><Hero onOpenReel={() => { setReelOpen(true); setCursorMode('close') }} onCursor={setCursorMode}/><div className="header-hook"><Header onMenu={() => setMenuOpen(true)} /></div></div>
        <section className="tagline" data-section="tagline"><p className="tagline-copy">We turn founders’ visions into remarkable brands by combining strategy, design, and performance marketing, all under one roof. <u>Explore our services.</u></p></section>
        <section className="key-value" data-section="key-value"><p>Tomorrow’s brands, today.</p><div><p>Since 2013, we have been recognized globally for helping founders build market-defining brands.</p><p>We partner with five clients a year to give each one the focus and care they deserve.</p><ArrowLink href="#about">Learn more</ArrowLink></div></section>
        <Highlights />
        <LogoStrip />
        <Glance />
        <Portfolio />
        <section className="contact__wrapper" id="contact" data-section="contact"><KineticContactLink /></section>
      </div>
      <Footer />
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
