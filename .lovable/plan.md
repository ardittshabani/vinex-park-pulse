# New homepage hero photo with animation

Use the uploaded aerial render (shopping centre, parking, residential blocks) as the homepage hero background, replacing the masterplan image, and add tasteful motion.

## What changes
- Homepage hero shows the uploaded photo full-screen behind the headline, stats and buttons.
- Animations:
  - Slow "Ken Burns" zoom/drift on the photo (about 20s loop, subtle).
  - Light parallax: photo moves slightly slower than the page on scroll.
  - Headline, text, buttons and stats fade up in sequence (already present, tightened timing).
  - Small animated "scroll down" indicator at the bottom of the hero.
- All motion is switched off for visitors who prefer reduced motion.
- Other pages keep their current heroes.

## Technical details
- Upload image via lovable-assets to `src/assets/catalog/hero-aerial.png.asset.json`; use it in `src/routes/index.tsx`.
- `PageHero`: add optional `animated` prop enabling Ken Burns class, scroll parallax (rAF transform on the img), and scroll cue.
- `styles.css`: add `kenburns` keyframes/utility and scroll-cue bounce, with reduced-motion overrides.
- Add og:image is skipped (asset URL is relative).
