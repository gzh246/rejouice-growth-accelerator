import { describe, expect, it } from 'vitest'
import { readFileSync, statSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const source = readFileSync(resolve(root, 'src/main.jsx'), 'utf8')
const styles = readFileSync(resolve(root, 'src/styles.css'), 'utf8')
const interactive = readFileSync(resolve(root, 'src/interactive.jsx'), 'utf8')
const viteConfig = readFileSync(resolve(root, 'vite.config.js'), 'utf8')
const videos = [
  'hero-desktop.mp4', 'hero-mobile.mp4', 'highlight-rivian.mp4',
  'highlight-oura.mp4', 'highlight-moxion.mp4', 'glance-rivian.mp4',
  'portfolio-loop.mp4',
  'reel-full.mp4',
]

describe('scroll-story contract', () => {
  it('ships every referenced motion asset locally', () => {
    for (const file of videos) {
      expect(statSync(resolve(root, 'public/assets/videos', file)).size).toBeGreaterThan(100_000)
    }
    expect(source).not.toMatch(/<(?:img|source|video)[^>]+https?:\/\//)
  })

  it('keeps accessibility and motion fallbacks explicit', () => {
    expect(source).toContain("prefers-reduced-motion: reduce")
    expect(source).toContain('Pause all videos')
    expect(source).toContain("event.key === 'Escape'")
    expect(styles).toContain('@media (prefers-reduced-motion:reduce)')
    expect(interactive).toContain('Close Reel')
  })

  it('keeps desktop and mobile section geometry encoded', () => {
    expect(styles).toContain('.hero-reel{height:1710px')
    expect(styles).toContain('.hero-reel{height:1604px')
    expect(styles).toContain('.footer-wrapper{height:700px')
  })

  it('keeps the audited route, media, and interaction fixes explicit', () => {
    for (const route of ['/work', '/about', '/services', '/contact', '/legal']) {
      expect(source).toContain(`'${route}'`)
    }
    expect(viteConfig).toContain('response.statusCode = 404')
    expect(source).toContain('IntersectionObserver')
    expect(source).toContain('function GlanceCards')
    expect(source).toContain('function OfficeClocks')
    expect(source).toContain('image="rivian.avif"')
    expect(interactive).toContain('export function HoverMediaTile')
    expect(styles).toContain('text-indent:15.44vw')
  })
})
