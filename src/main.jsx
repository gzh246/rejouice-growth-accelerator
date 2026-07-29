import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, ArrowDown, Pause, Play } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { ArrowLink, FloatingCursor, HoverMediaTile, KineticContactLink, Preloader, ShowreelModal } from './interactive'
import './styles.css'
import './interactions.css'

gsap.registerPlugin(ScrollTrigger)

const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, '')
const sitePath = (path) => `${BASE_PATH}${path}`
const A = `${BASE_PATH}/assets/`
const INSTAGRAM = 'https://www.instagram.com/rejouice.studio/'
const LINKEDIN = 'https://www.linkedin.com/company/rejouice/'
const NAV_ITEMS = [['Home', sitePath('/')], ['Work', sitePath('/work')], ['About', sitePath('/about')], ['Services', sitePath('/services')], ['Contact', sitePath('/contact')]]

function Header({ onMenu }) {
  return (
    <header className="site-header" aria-label="Primary navigation">
      <a className="brand" href={sitePath('/')}><span className="brand-growth">The Growth Accelerator</span><span className="brand-logo">REJOUICE</span></a>
      <nav className="desktop-nav" aria-label="Main">
        {NAV_ITEMS.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
      </nav>
      <ArrowLink className="talk desktop-only" href={sitePath('/contact')}>Let's talk</ArrowLink>
      <button className="menu-button mobile-only" onClick={onMenu} aria-haspopup="dialog">Menu</button>
    </header>
  )
}

function Menu({ open, close }) {
  const closeRef = useRef(null)

  useEffect(() => {
    document.body.classList.toggle('menu-locked', open)
    if (open) closeRef.current?.focus()
    const onKey = (event) => event.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('menu-locked')
      window.removeEventListener('keydown', onKey)
    }
  }, [open, close])

  if (!open) return null
  return (
    <div className="menu-panel" role="dialog" aria-modal="true" aria-label="Site menu">
      <div className="menu-top"><span>The Growth Accelerator</span><button ref={closeRef} onClick={close} aria-label="Close menu">Close</button></div>
      <ArrowLink className="menu-talk" href={sitePath('/contact')}>Let's talk</ArrowLink>
      <nav aria-label="Mobile navigation">{NAV_ITEMS.map(([label, href]) => <a key={href} onClick={close} href={href}>{label}</a>)}</nav>
      <div className="menu-meta"><a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram <ArrowUpRight /></a><a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a></div>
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
          <video className="autoplay-media" muted playsInline loop preload="metadata" aria-label="REJOUICE showreel preview">
            <source media="(max-width: 767px)" src={`${A}videos/hero-mobile.mp4`} type="video/mp4" />
            <source src={`${A}videos/hero-desktop.mp4`} type="video/mp4" />
          </video>
        </div>
        <button className="showreel-label" onClick={onOpenReel} onPointerEnter={() => onCursor('play')} onPointerLeave={() => onCursor('hidden')}>Showreel</button>
      </div>
      <button className="mobile-reel-play" onClick={onOpenReel}><Play aria-hidden="true" /> Play Reel</button>
    </section>
  )
}

function Highlights() {
  return (
    <section className="featured-works" id="work" data-section="highlights">
      <div className="section-kicker"><h2>Highlights</h2><ArrowLink href={sitePath('/work')}>See the work</ArrowLink></div>
      <div className="work-grid">
        <HoverMediaTile className="work-main" image="rivian.avif" preview="highlight-rivian.mp4" label="RIVIAN" title="Case study Rivian" href={sitePath('/work/rivian')} />
        <HoverMediaTile image="oura.avif" preview="highlight-oura.mp4" label="ŌURA" title="Case study Oura Ring" href={sitePath('/work/oura-ring')} />
        <HoverMediaTile image="moxion.avif" preview="highlight-moxion.mp4" label="MOXION" title="Case study Moxion Power" href={sitePath('/work/moxion-power')} />
      </div>
    </section>
  )
}

const logoFiles = [
  ['Z0cA4ZbqstJ970C3_Rivian_logo_and_wordmark2.svg', 'Rivian'],
  ['Z0cAzJbqstJ970Cv_Frame1073714686.svg', 'Oura'],
  ['Z2LneZbqstJ98pKu_Moxion.svg', 'Moxion'],
  ['Z1r07ZbqstJ98aSL_8VCVCFirm.svg', '8VC'],
  ['Z2LlrpbqstJ98pJz_RAPPI.svg', 'Rappi'],
  ['Z2Lo5ZbqstJ98pLj_HYPERFRAME.svg', 'Hyperframe'],
  ['Z0cAypbqstJ970Cs_Frame1073714684.svg', 'Ovloop'],
  ['Z2HXc5bqstJ98naA_Proof.svg', 'Proof'],
]

function LogoGroup({ clone = false }) {
  return <div className="logo-group" aria-hidden={clone || undefined}>{logoFiles.map(([file, name]) => <img key={`${clone ? 'clone-' : ''}${file}`} src={`${A}logos/${file}`} alt={clone ? '' : name} />)}</div>
}

function LogoStrip() {
  return <section className="logo-strip" aria-label="Selected clients" data-section="logos"><div className="logo-run"><LogoGroup/><LogoGroup clone/></div></section>
}

const brandMarks = [
  'Z2Fmb5bqstJ98mHM_tensr-white.svg', 'Z2GLyZbqstJ98mpr_MOXION.svg', 'Z0ck9pbqstJ970bM_rivian-white.svg',
  'Z2FlEpbqstJ98mFw_hyperframe-white.svg', 'Z2Ae95bqstJ98i6i_oura-logo-white.svg', 'Z2FlV5bqstJ98mF6_rappi-white.svg',
]
const awardMarks = ['Z2AzvpbqstJ98jdY_fwa-logo.svg', 'Z2E1SJbqstJ98lgU_Awwards-logotype-2018.svg', 'Z2FkCZbqstJ98mFM_Behance.svg', 'Z2FkFZbqstJ98mFO_Webby-Awards-Logo1.svg']

function OfficeClocks() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])
  const time = (zone) => new Intl.DateTimeFormat('en-US', { timeZone: zone, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }).format(now)
  return <div className="office-times"><div><span>San Diego, USA</span><time>{time('America/Los_Angeles')}</time></div><div><span>Paris, France</span><time>{time('Europe/Paris')}</time></div></div>
}

function GlanceCards({ clone = false }) {
  const suffix = clone ? '-clone' : ''
  return (
    <>
      <article className="glance-card black brands-card" key={`brands${suffix}`}><p><b>60 brands</b><br/>successfully launched since 2013.</p><div className="brand-marks">{brandMarks.map(file => <img key={file} src={`${A}logos/${file}`} alt="" />)}</div></article>
      <article className="glance-card industry-card" key={`industries${suffix}`}><img src={`${A}images/portfolio.avif`} alt="Oura product visualization"/><p>Technology<br/>Finance<br/>E-commerce<br/>BioTech<br/>Automotive<br/>Healthcare<br/>Real Estate<br/>Fashion<br/>Energy<br/>Retail<br/>Manufacturing<br/>Software<br/>Consumer Goods<br/>Transportation<br/>Hospitality<br/>Defense<br/>Logistics</p></article>
      <article className="glance-card pale awards-card" key={`awards${suffix}`}><p>70+ industry-recognized<br/>awards.</p><div className="award-marks">{awardMarks.map(file => <img key={file} src={`${A}logos/${file}`} alt="" />)}</div></article>
      <article className="glance-card image expertise-card" key={`expertise${suffix}`}><img src={`${A}images/pergola.avif`} alt="Modern architectural terrace"/><p>E-commerce<br/>10+ years of expertise</p></article>
      <article className="glance-card black model-card" key={`model${suffix}`}><p>2 Engagement Models<br/>Classic / Venture</p><ArrowLink href={sitePath('/services')}>Learn more</ArrowLink><strong>2</strong></article>
      <article className="glance-card ratio-card" key={`ratio${suffix}`}><p>Driving 150%<br/>LTV:CAC in average</p><strong>15%</strong></article>
      <article className="glance-card image preorder-card" key={`preorders${suffix}`}><video className="autoplay-media" src={`${A}videos/glance-rivian.mp4`} muted playsInline loop preload="metadata"/><p>Catalyzed ~71,000<br/>pre-orders<br/><small>after brand reveal<br/>(approximately $5.68 billion).</small></p></article>
      <article className="glance-card pale business-card" key={`business${suffix}`}><img src={`${A}images/portfolio.avif`} alt="Oura product visualization"/><p>$5M+ in new business<br/><small>generated within 90 days of launch</small></p><ArrowLink href={sitePath('/work')}>Case Study</ArrowLink></article>
      <article className="glance-card office-card" key={`offices${suffix}`}><p>2 Offices</p><OfficeClocks/></article>
    </>
  )
}

function Glance() {
  const railRef = useRef(null)
  const drag = useRef({ active: false, start: 0, origin: 0, x: 0 })

  const onPointerDown = (event) => {
    drag.current = { active: true, start: event.clientX, origin: drag.current.x, x: drag.current.x }
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  const onPointerMove = (event) => {
    if (!drag.current.active) return
    drag.current.x = drag.current.origin + event.clientX - drag.current.start
    gsap.set(railRef.current, { x: drag.current.x })
  }
  const endDrag = () => { drag.current.active = false }

  return (
    <section className="background-color__wrapper" id="services" data-section="glance">
      <div className="glance-head"><h2>Rejouice at a Glance.</h2><a href="mailto:hello@rejouice.com">hello@rejouice.com</a></div>
      <div className="glance-viewport" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={endDrag} onPointerCancel={endDrag}>
        <div className="glance-motion"><div ref={railRef} className="glance-rail"><GlanceCards/><GlanceCards clone/></div></div>
      </div>
      <div className="approach" id="about">
        <h2>Our approach.</h2>
        <div className="approach-grid">
          <h3>A simple philosophy:<br/>quality over quantity.</h3>
          <p>We partner with five clients a year to deliver unmatched focus, and impact. Every detail is carefully crafted, every decision strategic, and every outcome transformative.</p>
          <h3>Performance &amp; emotion.<br/>You need both.</h3>
          <p>We craft brands that become category leaders. These brands aren’t built on products alone. Emotional connection and sustainable growth are the two essentials to get there.</p>
        </div>
      </div>
    </section>
  )
}

function Portfolio() {
  return <section className="home-video" data-section="portfolio"><video className="autoplay-media" src={`${A}videos/portfolio-loop.mp4`} muted playsInline loop preload="metadata" aria-label="Selected portfolio work" /></section>
}

function Footer() {
  return (
    <footer className="footer-wrapper" data-section="footer">
      <div className="footer-title">Do it once. Do it right.</div>
      <div className="footer-columns">
        <div><span>New Business:</span><a href="mailto:hello@rejouice.com">hello@rejouice.com</a></div>
        <nav aria-label="Footer navigation">{NAV_ITEMS.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
        <div><a href={INSTAGRAM} target="_blank" rel="noreferrer">↗ Instagram ↗</a><a href={LINKEDIN} target="_blank" rel="noreferrer">↗ LinkedIn ↗</a></div>
        <div><span>San Diego—USA</span><span>Paris—France</span></div>
        <div><a href={sitePath('/legal')}>Terms of use</a><span>©13—26</span></div>
      </div>
      <form className="newsletter" onSubmit={(event) => event.preventDefault()}><label htmlFor="email">Sign up for our newsletter (No spam)</label><div><input id="email" type="email" placeholder="Email" required/><button aria-label="Submit email">→</button></div></form>
    </footer>
  )
}

const introWords = 'We turn founders’ visions into remarkable brands by combining strategy, design, and performance marketing, all under one roof.'.split(' ')
const serviceWords = 'Explore our services.'.split(' ')

function AnimatedTagline() {
  const words = (items, prefix) => items.map((word, index) => (
    <React.Fragment key={`${prefix}-${word}-${index}`}><span className="tagline-word-shell"><span className="tagline-word">{word}</span></span>{' '}</React.Fragment>
  ))
  return <h2 className="tagline-copy">{words(introWords, 'intro')}<a href={sitePath('/services')}>{words(serviceWords, 'service')}</a></h2>
}

function HomePage() {
  const root = useRef(null)
  const lenisRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [paused, setPaused] = useState(false)
  const [reelOpen, setReelOpen] = useState(false)
  const [cursorMode, setCursorMode] = useState('hidden')
  const reduced = useRef(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const closeReel = useCallback(() => { setReelOpen(false); setCursorMode('hidden') }, [])

  useEffect(() => {
    document.title = 'REJOUICE® | The Growth Accelerator'
    if (reduced.current || window.matchMedia('(pointer: coarse)').matches) return undefined
    const lenis = new Lenis({ autoRaf: false, duration: 1.08, smoothWheel: true, wheelMultiplier: 0.9 })
    const raf = (time) => lenis.raf(time * 1000)
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(raf)
    return () => { gsap.ticker.remove(raf); lenis.destroy(); lenisRef.current = null }
  }, [])

  useEffect(() => {
    if (!lenisRef.current) return
    if (menuOpen || reelOpen) lenisRef.current.stop()
    else lenisRef.current.start()
  }, [menuOpen, reelOpen])

  useEffect(() => {
    const media = [...root.current.querySelectorAll('.autoplay-media')]
    const sync = (video, visible) => {
      if (paused || reduced.current || !visible) video.pause()
      else video.play().catch(() => {})
    }
    const observer = new IntersectionObserver((entries) => entries.forEach(entry => sync(entry.target, entry.isIntersecting)), { rootMargin: '120px 0px', threshold: 0.08 })
    media.forEach(video => observer.observe(video))
    if (paused || reduced.current) media.forEach(video => video.pause())
    return () => observer.disconnect()
  }, [paused])

  useEffect(() => {
    if (reduced.current) return undefined
    const ctx = gsap.context(() => {
      gsap.from('.tagline-word', { yPercent: 108, stagger: 0.022, scrollTrigger: { trigger: '.tagline', start: 'top 8%', end: 'top -8%', scrub: true } })
      gsap.from('.key-value > h2, .key-value > div > p, .key-value > div > a', { yPercent: 35, clipPath: 'inset(0 0 100% 0)', stagger: 0.04, scrollTrigger: { trigger: '.key-value', start: 'top 50%', end: 'top 10%', scrub: true } })
      const mm = gsap.matchMedia()
      mm.add('(min-width: 768px)', () => {
        gsap.from('.work-tile', { y: 80, opacity: 0, stagger: 0.12, scrollTrigger: { trigger: '.featured-works', start: 'top 75%', end: 'top 35%', scrub: true } })
        gsap.set('.hero-media', { opacity: 1, scale: 1, clipPath: 'inset(90% 0% 0% 0%)' })
        gsap.timeline({ scrollTrigger: { trigger: '.hero-reel', start: 'top top', end: '+=900', scrub: 0.7 } })
          .to('.hero-intro', { opacity: 0, duration: 0.25 }, 0)
          .to('.hero-media', { clipPath: 'inset(0% 0% 0% 0%)', duration: 1 }, 0)
          .to('.brand-growth', { autoAlpha: 0, duration: 0.15 }, 0)
          .to('.brand-logo', { autoAlpha: 1, duration: 0.15 }, 0.12)
          .to('.showreel-label', { autoAlpha: 1, duration: 0.4 }, 0.5)
        const motion = document.querySelector('.glance-motion')
        const oneSet = () => document.querySelector('.glance-rail').scrollWidth / 2
        gsap.to(motion, { x: () => -oneSet(), ease: 'none', scrollTrigger: { trigger: '.background-color__wrapper', start: 'top top', end: '+=600', scrub: 0.7, invalidateOnRefresh: true } })
        gsap.fromTo('.home-video video', { clipPath: 'inset(10% 16%)', scale: 0.9 }, { clipPath: 'inset(0% 0%)', scale: 1, scrollTrigger: { trigger: '.home-video', start: 'top 90%', end: 'top 25%', scrub: true } })
      })
      mm.add('(max-width: 767px)', () => {
        gsap.set('.hero-media', { opacity: 1, scale: 1, clipPath: 'inset(100% 0% 0% 0%)' })
        gsap.timeline({ scrollTrigger: { trigger: '.hero-reel', start: 'top top', end: '+=900', scrub: 0.6 } })
          .to('.hero-word', { opacity: 0, duration: 0.28 }, 0)
          .to('.hero-media', { clipPath: 'inset(39% 0% 0% 0%)', duration: 0.48 }, 0)
          .to('.showreel-label', { autoAlpha: 1, duration: 0.2 }, 0.22)
          .to('.hero-media', { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.52 }, 0.48)
          .to('.brand-growth', { autoAlpha: 0, duration: 0.15 }, 0.62)
          .to('.brand-logo', { autoAlpha: 1, duration: 0.15 }, 0.7)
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
      <main className="dark">
        <div className="hero-shell"><Hero onOpenReel={() => { setReelOpen(true); setCursorMode('close') }} onCursor={setCursorMode}/><div className="header-hook"><Header onMenu={() => setMenuOpen(true)} /></div></div>
        <section className="tagline" data-section="tagline"><AnimatedTagline/></section>
        <section className="key-value" data-section="key-value"><h2>Tomorrow’s brands, today.</h2><div><p>Since 2013, we have been recognized globally for helping founders build market-defining brands.</p><p>We partner with five clients a year to give each one the focus and care they deserve.</p><ArrowLink href={sitePath('/services')}>Learn more</ArrowLink></div></section>
        <Highlights/><LogoStrip/><Glance/><Portfolio/>
        <section className="contact__wrapper" id="contact" data-section="contact"><KineticContactLink /></section>
      </main>
      <Footer />
    </div>
  )
}

const routeContent = {
  '/work': { eyebrow: 'Selected work', title: 'Brands built to lead.', copy: 'A decade of category-defining strategy, identity, digital products, and growth systems.', media: ['rivian.avif', 'oura.avif', 'moxion.avif'] },
  '/about': { eyebrow: 'About REJOUICE', title: 'Tomorrow’s brands, today.', copy: 'We are an independent growth accelerator partnering with a small number of ambitious founders each year.' },
  '/services': { eyebrow: 'Our services', title: 'One team. Every lever.', copy: 'Strategy, brand, digital products, campaigns, and performance marketing working under one roof.' },
  '/contact': { eyebrow: 'Start a conversation', title: 'Let’s build what comes next.', copy: 'Tell us where you are going. We will help make the path remarkable.' },
  '/legal': { eyebrow: 'Legal', title: 'Terms of use.', copy: 'Terms governing the use of this website and its content.' },
}

function RoutePage({ route }) {
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => { document.title = `${route.eyebrow} | REJOUICE®` }, [route])
  return (
    <div className="route-page">
      <Header onMenu={() => setMenuOpen(true)}/><Menu open={menuOpen} close={() => setMenuOpen(false)}/>
      <main>
        <p className="route-eyebrow">{route.eyebrow}</p>
        <h1>{route.title}</h1>
        <p className="route-copy">{route.copy}</p>
        {route.media && <div className="route-media">{route.media.map(file => <img key={file} src={`${A}images/${file}`} alt="Selected REJOUICE project"/>)}</div>}
        {route.eyebrow === 'Start a conversation' && <a className="route-email" href="mailto:hello@rejouice.com">hello@rejouice.com</a>}
      </main>
      <Footer/>
    </div>
  )
}

function NotFound() {
  useEffect(() => { document.title = 'Page not found | REJOUICE®' }, [])
  return <div className="route-page not-found"><main><p className="route-eyebrow">404</p><h1>Page not found.</h1><a href={sitePath('/')}>Return home ↗</a></main></div>
}

function RouterApp() {
  const path = useMemo(() => {
    const pathname = BASE_PATH && window.location.pathname.startsWith(BASE_PATH)
      ? window.location.pathname.slice(BASE_PATH.length)
      : window.location.pathname
    return pathname.replace(/\/+$/, '') || '/'
  }, [])
  if (path === '/') return <HomePage/>
  if (routeContent[path]) return <RoutePage route={routeContent[path]}/>
  if (path.startsWith('/work/')) return <RoutePage route={routeContent['/work']}/>
  return <NotFound/>
}

createRoot(document.getElementById('root')).render(<RouterApp />)
