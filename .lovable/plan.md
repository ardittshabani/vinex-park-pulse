## Goal

Add a procedural, pure-CSS 3D building visualisation as a hero element on the Residences page. No external 3D libraries, no model files — built entirely with CSS 3D transforms (`transform-style: preserve-3d`, `perspective`, `rotateX/Y`) and animated with Motion (already in stack).

## What the user will see

A stylised 3D massing of the Vinex Park complex — a cluster of stacked rectangular volumes (towers + low-rise blocks around a plaza) rendered with CSS planes, soft gradient "glass" facades, gold edge accents, and a ground plane shadow. The composition:

- Slowly auto-rotates on the Y axis
- Tilts subtly toward the cursor on desktop (mouse parallax)
- Pauses rotation on hover
- Respects `prefers-reduced-motion`
- Fully responsive — scales down to a smaller massing on mobile

## Where it goes

Replace the current image-based `SectionHero` at the top of `src/routes/residences.tsx` (lines 58–63) with a new split hero: text on the left, the 3D scene on the right (stacks vertically on mobile). Keeps the existing eyebrow / title / subtitle copy.

## Files

- **New** `src/components/Building3D.tsx` — the procedural CSS 3D scene. Composed of ~6 building volumes; each volume is 6 div faces positioned with `translateZ` / `rotateY`. Uses design tokens (`--gold`, `--charcoal`, `--cream`) for facade gradients and edges.
- **New** `src/components/ResidencesHero3D.tsx` — wraps `Building3D` with the eyebrow/title/subtitle layout, replacing `SectionHero` on this page only.
- **Edit** `src/routes/residences.tsx` — swap `SectionHero` for `ResidencesHero3D`; drop the now-unused `residencesImg` import.
- **Edit** `src/styles.css` — add a small `@utility` block for `.scene-3d` (perspective + preserve-3d) and `.face-3d` helpers, plus a `building-float` keyframe.

## Technical notes

- All transforms in CSS; React only sets a CSS variable for mouse tilt (`--tilt-x`, `--tilt-y`) via a single `onMouseMove` handler with `requestAnimationFrame` throttling.
- Auto-rotation uses a CSS keyframe animation, paused via `:hover` and `@media (prefers-reduced-motion: reduce)`.
- No new dependencies. Compatible with SSR (no `window` access at module scope).
- Albanian translations for new copy reuse existing keys; no i18n additions needed.

## Out of scope

No Three.js, no GLB/GLTF assets, no changes to `/viewer`, no other pages touched.