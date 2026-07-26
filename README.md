# REJOUICE scroll-story validation

An isolated cold-start validation project for `rebuild-reference-site`, focused on cinematic scroll behavior, GSAP ScrollTrigger, local video, mobile composition, and reduced motion.

Reference: `https://www.rejouice.com/`

## Run

```powershell
npm install
npm run dev -- --port 4175
```

The page is then available at `http://127.0.0.1:4175/`. No reference-site network requests are required at runtime; the fonts, logos, images, and seven videos are under `public/assets/`.

## Verify

```powershell
npm test
npm run build
```

Automated browser capture configurations live in `.replica/`. Final layout measurements and screenshots are generated into ignored evidence directories.

## Implemented behavior

- Desktop GSAP hero reveal, narrative entrance, highlight-film composition, horizontal glance rail, and portfolio reveal.
- White preloader curtain with sequential slogan activation and coordinated hero/header entrance.
- Lenis inertial scrolling synchronized with GSAP ScrollTrigger on fine-pointer desktops.
- Pointer-following Play Reel cursor and a local 91-second full-screen showreel with custom playback, seek, and sound controls.
- Pointer-following portrait previews on all three highlight films, plus arrow-swap and staggered CTA hover typography.
- Mobile-specific portrait reel, bottom-up hero reveal, vertical storytelling, and large touch menu.
- Global pause/resume for all autoplay video.
- `prefers-reduced-motion` static rendering with every video paused.
- Exact measured section geometry at 1440×900 and 390×844, without horizontal overflow.
