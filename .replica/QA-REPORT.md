# QA report

Validated on 2026-07-26 against the live REJOUICE homepage.

## Outcomes

- Production build: pass.
- Static contract tests: pass.
- Production QA matrix: pass across desktop, mobile, and reduced-motion; zero browser/page errors and zero horizontal overflow.
- Desktop 1440×900: 8607px document height, matching the measured reference; no horizontal overflow.
- Mobile 390×844: 5216px document height, matching the measured reference; no horizontal overflow.
- Section start/height deltas: desktop 0–0.1px; mobile 0–1.3px across the eight main sections.
- Startup sequence: white preloader, sequential slogan activation, curtain exit, and hero/header entrance captured at four timed states.
- Showreel hover: pointer-following Play Reel indicator appears and fully resets on leave.
- Full showreel: local 91.008-second video opens full-viewport; pause/play, 78% seek, mute, Escape close, restart, and scroll lock passed.
- Highlight hover: all three tiles support darkened backgrounds and smooth pointer-following portrait previews; rapid leave clears the preview.
- Arrow links: leading/trailing arrow exchange passed the initial, hovered, and reset cycle.
- Contact CTA: staggered `Get to know us` → `About Us` letter roll and reverse reset passed.
- Lenis desktop wheel smoothing remains synchronized with ScrollTrigger; modal/menu states stop scrolling.
- Mobile Menu: opens as a modal, locks body scroll, closes with Escape, and restores scrolling.
- Mobile showreel: opens from the portrait hero, exposes reachable controls, and closes with Escape.
- Video control: all nine autoplay media elements pause and resume together.
- Reduced motion: preloader, pointer effects, hover previews, and scrubbed motion are removed; all nine autoplay media elements remain paused.
- Runtime media: no external image sources; fonts, logos, images, and video are served locally.
- Browser console: clean after adding the local favicon.

## Visual evidence

Generated captures are stored under `.replica/local/` and `.replica/local-interactions/`; reference captures are stored under `.replica/reference/` and `.replica/reference-interactions/`. These heavy evidence directories are intentionally ignored by Git.

Static-frame comparison reports are generated under `.replica/diff/`. The desktop contact frame changed 2.30% of pixels at threshold 12; the desktop narrative frame changed 9.71%. Dynamic-video frames are reviewed visually rather than treated as deterministic pixel tests.

## Skill findings

Two independent candidate findings were captured in the central workbench for `rebuild-reference-site`:

1. Skip and report hidden or zero-size section nodes during element screenshot capture.
2. Validate capture configuration keys before launching a browser, with actionable suggestions for unknown fields.
