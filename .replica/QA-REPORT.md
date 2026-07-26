# QA report

Validated on 2026-07-26 against the live REJOUICE homepage.

## Outcomes

- Production build: pass.
- Static contract tests: pass.
- Desktop 1440×900: 8607px document height, matching the measured reference; no horizontal overflow.
- Mobile 390×844: 5216px document height, matching the measured reference; no horizontal overflow.
- Section start/height deltas: desktop 0–0.1px; mobile 0–1.3px across the eight main sections.
- Mobile Menu: opens as a modal, locks body scroll, closes with Escape, and restores scrolling.
- Video control: all five instantiated video elements pause and resume together.
- Reduced motion: media is readable without scrubbed animation and all five video elements remain paused.
- Runtime media: no external image sources; fonts, logos, images, and video are served locally.
- Browser console: clean after adding the local favicon.

## Visual evidence

Generated captures are stored under `.replica/local/`; reference captures are stored under `.replica/reference/`. These heavy evidence directories are intentionally ignored by Git.

Static-frame comparison reports are generated under `.replica/diff/`. The desktop contact frame changed 2.30% of pixels at threshold 12; the desktop narrative frame changed 9.71%. Dynamic-video frames are reviewed visually rather than treated as deterministic pixel tests.

## Skill findings

Two independent candidate findings were captured in the central workbench for `rebuild-reference-site`:

1. Skip and report hidden or zero-size section nodes during element screenshot capture.
2. Validate capture configuration keys before launching a browser, with actionable suggestions for unknown fields.
