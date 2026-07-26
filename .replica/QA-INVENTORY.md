# QA inventory

## Visible claims

- A white preloader reveals “Tomorrow's Brands, Today.™” word by word, then exits as the black hero and wordmark enter.
- The initial viewport reproduces the black REJOUICE hero, oversized wordmark, navigation, positioning labels, and scroll cue.
- Desktop scroll expands the showreel, reveals split narrative copy, composes three asymmetric highlight films, traverses an at-a-glance horizontal story, and reaches the portfolio/contact/footer states.
- Hovering Showreel exposes a smooth pointer-following Play Reel cursor; clicking opens a full-viewport reel with close, pause/play, seek, sound, and Escape behavior.
- Hovering each desktop highlight darkens the background film and exposes a pointer-following portrait preview with its case-study title.
- Arrow links exchange their leading/trailing arrows, and the final CTA changes from “Get to know us” to “About Us” with a staggered letter roll.
- Desktop wheel input uses inertial smoothing while preserving ScrollTrigger states.
- Mobile uses the dedicated portrait reel and a shorter stacked composition instead of desktop pinning.
- The mobile menu opens and closes with visible focus, Escape support, and restored body scrolling.
- Reduced-motion mode removes scrubbed/pinned motion and exposes readable settled states.
- All visible images, videos, logos, and fonts load locally; each autoplaying motion surface can be paused.

## Route, viewport, and state matrix

| Route | Viewport | State | Functional check | Visual evidence |
| --- | --- | --- | --- | --- |
| `/` | 1440x900 | top | Hero wordmark, nav, labels, scroll cue | viewport and full-page capture |
| `/` | 1440x900 | startup 0–2s | Preloader activation, curtain exit, wordmark/header entrance | timed viewport sequence |
| `/` | 1440x900 | hero reel | Reel expands and remains covered | y≈900 capture |
| `/` | 1440x900 pointer | Showreel hover/open | Pointer label follows; modal controls cycle and Escape closes | hover, open, pause, seek, mute captures |
| `/` | 1440x900 | narrative | Tagline and key-value split are readable | y≈1750 and y≈2150 |
| `/` | 1440x900 | highlights | Three project films reach measured asymmetric positions | y≈2700 and y≈3750 |
| `/` | 1440x900 pointer | highlight hover | Background darkens; title and portrait preview follow pointer and reset on leave | left/center/right pointer captures |
| `/` | 1440x900 | glance | Horizontal facts/logo composition responds to vertical scroll | y≈5100 and y≈5850 |
| `/` | 1440x900 | portfolio/contact | Full-width film, CTA and footer remain stable | y≈6420, 7200, 7900 |
| `/` | 1440x900 pointer | contact CTA hover | Copy rolls to About Us and returns on leave | before/hover/reset captures |
| `/` | 390x844 touch | top | Cropped wordmark and mobile Menu visible | viewport capture |
| `/` | 390x844 touch | menu open | Menu opens, links are reachable, close restores page | state capture |
| `/` | 390x844 touch | reel/narrative | Portrait reel and stacked copy remain readable | y≈430 and y≈1640 |
| `/` | 390x844 touch | later sections | Highlights, glance, portfolio and contact stack without overflow | y≈2260–4550 |
| `/` | 1440x900 reduced | all | No scroll pin/scrub dependency; settled content remains accessible | top, section, and scroll-state captures |

## Exploratory checks

- Rapidly reverse scroll through the desktop hero and horizontal story; confirm no pin jump, stale transform, or black/white flash remains after settling.
- Resize across the 768px breakpoint, reload, and verify only the correct desktop or mobile reel is visible and playing.
- Open the mobile menu, use Escape and outside interaction, then continue scrolling to ensure body lock is released.
- Pause and resume motion after scrolling into a later video section; verify every visible video follows the global state.
- Rapidly enter and leave a project tile and Showreel label; confirm no orphan preview or cursor remains.
- Open the full reel, seek near the end, toggle sound and playback, then close with Escape; reopen and confirm it restarts.
- Attempt wheel scrolling while the menu and reel are open; confirm document position remains locked.
